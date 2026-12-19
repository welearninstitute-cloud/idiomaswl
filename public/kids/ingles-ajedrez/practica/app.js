import { Chess } from './vendor/chess.js/chess.js';
import { Chessboard, COLOR, BORDER_TYPE, INPUT_EVENT_TYPE } from './vendor/cm-chessboard/src/Chessboard.js';
import { OPENING_FAMILIES, OPENING_LINES } from './openings.js?v=20261203';
import { followsOpeningPrefix, normalizeOpeningSample, openingGuide, openingReplySteps, replyCount } from './opening-replies.js';
import { PUBLIC_OPENING_SAMPLE } from './opening-stats.js';
import { GAMBIT_FAMILIES, GAMBIT_LEVELS, GAMBIT_LINES } from './gambits.js';
import { initPrinciples } from './principles.js?v=20261219d';
import { acceptsPuzzleMove, choosePuzzle, puzzleMotif, RECENT_MOTIF_LIMIT, RECENT_PUZZLE_LIMIT } from './puzzle-logic.js';

const configs = {
  mateIn1: { label: 'Mate in 1', kind: 'mate', description: 'Find the move that leaves the king no escape.' },
  mateIn2: { label: 'Mate in 2', kind: 'mate', description: 'Calculate your first move and the opponent’s defense.' },
  mateIn3: { label: 'Mate in 3', kind: 'mate', description: 'Build a complete checkmate net.' },
  mateIn4: { label: 'Mate in 4', kind: 'mate', description: 'Stay accurate through a longer sequence.' },
  mateIn5: { label: 'Mate in 5', kind: 'mate', description: 'Calculate five moves without losing your plan.' },
  fork: { label: 'Fork', kind: 'tactic', description: 'Attack two targets with one move.' },
  intermezzo: { label: 'In-between move', kind: 'tactic', description: 'Find a stronger move before recapturing.' },
  pin: { label: 'Pin', kind: 'tactic', description: 'Exploit a piece that cannot move freely.' },
  deflection: { label: 'Deflection', kind: 'tactic', description: 'Pull a defender away from its task.' },
  attraction: { label: 'Attraction', kind: 'tactic', description: 'Draw an opposing piece to a vulnerable square.' },
  clearance: { label: 'Clearance', kind: 'tactic', description: 'Clear a line for another piece.' },
  discoveredAttack: { label: 'Discovered attack', kind: 'tactic', description: 'Reveal an attack from a piece behind another.' },
  interference: { label: 'Interference', kind: 'tactic', description: 'Break the defenders’ coordination.' },
  sacrifice: { label: 'Sacrifice', kind: 'tactic', description: 'Give up material for a concrete advantage.' },
  endgame: { label: 'Endgame technique', kind: 'endgame', description: 'Turn a material advantage into a win.' },
};
const routeStarts = { mate: 'mateIn1', tactic: 'fork', endgame: 'endgame' };
const fallbackRows = {
  mateIn2: [{ PuzzleId: '00sHx', FEN: 'q3k1nr/1pp1nQpp/3p4/1P2p3/4P3/B1PP1b2/B5PP/5K2 b k - 0 17', Moves: 'e8d7 a2e6 d7d8 f7f8', Rating: 1760, Themes: 'mate mateIn2 middlegame short' }],
};
const STORAGE_KEY = 'matecraft-progress-v4';
const OPENING_SAMPLE_KEY = 'matecraft-opening-sample-v1';
const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const defaults = { elo: 1200, solved: 0, streak: 0, xp: 0, mistakes: 0, perRoute: {}, completedIds: [], recentPuzzleIds: [], recentMateMotifs: [], openingCompleted: [], openingMistakes: 0, openingGuided: true, gambitCompleted: [], gambitMistakes: 0, lastDate: '', lastRoute: 'mateIn1', lastMode: 'mate', lastFamily: 'italian', lastOpening: 'italian-quiet', lastOpeningByFamily: {}, lastGambitLevel: 'starter', lastGambitFamily: 'queen', lastGambitLine: 'gambit-queen-accepted' };
const $ = id => document.getElementById(id);
const feedback = $('feedback');
const motion = window.WeLearnMotion;
const board = new Chessboard($('board'), {
  position: START_FEN, orientation: COLOR.white, responsive: true,
  assetsUrl: './vendor/cm-chessboard/assets/',
  style: { cssClass: 'green', showCoordinates: true, borderType: BORDER_TYPE.frame, animationDuration: 220 },
});

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      ...defaults, ...saved,
      perRoute: { ...defaults.perRoute, ...(saved.perRoute || {}) },
      completedIds: Array.isArray(saved.completedIds) ? saved.completedIds : [],
      recentPuzzleIds: Array.isArray(saved.recentPuzzleIds) ? saved.recentPuzzleIds.filter(value => typeof value === 'string').slice(-RECENT_PUZZLE_LIMIT) : [],
      recentMateMotifs: Array.isArray(saved.recentMateMotifs) ? saved.recentMateMotifs.filter(value => typeof value === 'string').slice(-RECENT_MOTIF_LIMIT) : [],
      openingCompleted: Array.isArray(saved.openingCompleted) ? saved.openingCompleted : [],
      lastOpeningByFamily: { ...(saved.lastOpeningByFamily ?? {}) },
      gambitCompleted: Array.isArray(saved.gambitCompleted) ? saved.gambitCompleted : [],
    };
  } catch { return { ...defaults, perRoute: {}, completedIds: [], openingCompleted: [], gambitCompleted: [] }; }
}
function readOpeningSample() {
  try {
    return normalizeOpeningSample(JSON.parse(localStorage.getItem(OPENING_SAMPLE_KEY) || 'null'));
  } catch { return null; }
}
let progress = readProgress();
const practiceModes = ['mate', 'tactic', 'principles', 'opening', 'gambit', 'endgame'];
const directMode = document.documentElement.dataset.activity;
// In the embedded trainer, the shareable URL belongs to the enclosing Next page.
const practiceWindow = window.frameElement ? window.parent : window;
const savedMode = () => practiceModes.includes(progress.lastMode) ? progress.lastMode : 'mate';
let mode = directMode || (practiceWindow.location.hash === '#principles' ? 'principles' : savedMode());
let family = OPENING_FAMILIES[progress.lastFamily] ? progress.lastFamily : 'italian';
let gambitLevel = GAMBIT_LEVELS.some(level => level.id === progress.lastGambitLevel) ? progress.lastGambitLevel : 'starter';
let activePool = configs[progress.lastRoute] ? progress.lastRoute : 'mateIn1';
let current = null;
let currentOpening = null;
let game = null;
let step = 0;
let openingPly = 0;
let openingFromStart = false;
let personalOpeningSample = readOpeningSample();
let activeIndex = 0;
let busy = true;
let soundOn = false;
let pendingTimer = null;
let boardSetupVersion = 0;
let pieceFallbackTimer = null;
let rejectedByValidator = false;
let visualToken = 0;
const visualTimers = new Set();
const pools = {};
const isRepertoireMode = () => mode === 'opening' || mode === 'gambit';
const repertoireFamilies = () => mode === 'gambit' ? GAMBIT_FAMILIES : OPENING_FAMILIES;
const repertoireLines = () => mode === 'gambit' ? gambitLines : openingLines;
const completedVariations = () => mode === 'gambit' ? progress.gambitCompleted : progress.openingCompleted;

function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch { /* Practice still works if the browser blocks storage. */ }
  updateStats();
}
function localDate() {
  const date = new Date();
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}
function updateStats() {
  const attempts = progress.solved + progress.mistakes;
  $('precisionValue').textContent = (attempts ? Math.round(progress.solved / attempts * 100) : 0) + '%';
  $('precisionDelta').textContent = attempts ? progress.mistakes + ' mistakes' : 'Ready to start';
  $('solvedValue').textContent = progress.solved;
  $('solvedDelta').textContent = progress.completedIds.length + ' saved';
  $('streakValue').textContent = progress.streak;
  $('eloValue').textContent = progress.elo;
  $('xpValue').textContent = progress.xp + ' XP';
  const next = Math.min(100, (progress.solved % 10) * 10 || (progress.solved ? 100 : 0));
  $('progressBar').style.width = next + '%';
  $('progressTitle').textContent = progress.solved ? 'Level ' + (Math.floor(progress.solved / 10) + 1) + ': keep going.' : 'Your next challenge grows with you.';
  $('progressText').textContent = 'Target Elo ' + progress.elo + ' · difficulty ' + Math.round(adaptiveTarget(activePool)) + '. Progress saved on this device.';
  document.querySelectorAll('.elo-choice').forEach(button => button.classList.toggle('active', Number(button.dataset.elo) === Number(progress.elo)));
  updateOpeningStatus();
}
function toast(message) {
  const element = $('toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(window.matecraftToastTimer);
  window.matecraftToastTimer = setTimeout(() => element.classList.remove('show'), 2800);
}
function setFeedback(message, kind = '') {
  feedback.textContent = message;
  feedback.className = 'feedback' + (kind ? ' ' + kind : '');
}
function parseUci(code) {
  return { from: code.slice(0, 2), to: code.slice(2, 4), promotion: code[4] || undefined };
}
function uci(move) {
  return move.from + move.to + (move.promotion || '');
}
function normalize(row, key) {
  const rawFen = row.FEN || row.fen;
  const rawMoves = String(row.Moves || row.moves || '').trim().split(/\s+/);
  if (!rawFen || rawMoves.length < 2) return null;
  try {
    const before = new Chess(rawFen);
    const setup = before.move(parseUci(rawMoves[0]));
    const displayFen = before.fen();
    const verify = new Chess(displayFen);
    let firstMove;
    let finalMove;
    for (const code of rawMoves.slice(1)) {
      const played = verify.move(parseUci(code));
      if (!firstMove) firstMove = played;
      finalMove = played;
    }
    // The first ply sets up the puzzle. A mate in N requires N player moves.
    if (key.startsWith('mateIn') && (rawMoves.length !== 2 * Number(key.slice(6)) || !verify.isCheckmate())) return null;
    const themes = row.Themes || row.themes || '';
    const matedKing = verify.board().flat().find(piece => piece?.type === 'k' && piece.color === verify.turn());
    return { setup, id: row.PuzzleId || row.id, fen: displayFen, solution: rawMoves.slice(1), rating: Number(row.Rating || row.rating || 1200), themes, category: key, motif: puzzleMotif(key, themes, firstMove?.piece, finalMove?.piece, matedKing?.square), hint: hintFor(key, rawMoves[1]), completed: false };
  } catch { return null; }
}
function hintFor(key, first) {
  const square = first ? first.slice(0, 2) : '';
  if (key.startsWith('mate')) return 'Look for the king’s escape squares first. The combination starts on ' + square + '.';
  const hints = {
    fork: 'Look for one move that creates two separate threats.', intermezzo: 'Before recapturing, look for a stronger check, capture, or threat.',
    pin: 'Look at the valuable piece behind the defender.', deflection: 'Find the piece guarding the critical square.',
    attraction: 'Draw an opposing piece to a square where your next move works.', clearance: 'One of your pieces is blocking a useful line.',
    discoveredAttack: 'Move the front piece and notice the line it opens.', interference: 'Cut the connection between two defenders.',
    sacrifice: 'Give up material with a purpose: open a line or remove a defender.',
  };
  return hints[key] || 'Restrict the opposing king and improve your pieces first.';
}
async function fetchPool(key) {
  try {
    const response = await fetch('data/' + key + '.json');
    if (!response.ok) throw new Error('Could not load ' + key);
    const rows = await response.json();
    pools[key] = rows.map(row => normalize(row, key)).filter(Boolean);
  } catch { pools[key] = []; }
  if (!pools[key].length) pools[key] = (fallbackRows[key] || []).map(row => normalize(row, key)).filter(Boolean);
  return pools[key].length;
}
function adaptiveTarget(key) {
  return Number(progress.elo) + Math.min(500, (progress.perRoute[key] || 0) * 12);
}
function chooseAdaptive(key) {
  const pool = pools[key] || [];
  return choosePuzzle(pool, {
    target: adaptiveTarget(key),
    completedIds: progress.completedIds,
    recentIds: progress.recentPuzzleIds,
    recentMotifs: key.startsWith('mateIn') ? progress.recentMateMotifs : [],
    currentId: current?.category === key ? `${key}:${current.id}` : '',
  });
}
function rememberPuzzle(item) {
  const key = `${item.category}:${item.id}`;
  if (progress.recentPuzzleIds.at(-1) !== key) {
    progress.recentPuzzleIds = [...progress.recentPuzzleIds, key].slice(-RECENT_PUZZLE_LIMIT);
    if (item.category.startsWith('mateIn')) {
      progress.recentMateMotifs = [...progress.recentMateMotifs, item.motif].slice(-RECENT_MOTIF_LIMIT);
    }
  }
}
let reviewIndex = -1;
let line = [];
let lastDancer = 0;
function dropEffects() {
  window.WeLearnTactics?.clear($('motifBoard'));
  window.WeLearnDance?.clear($('victoryPiece'));
}
function celebrateMove(piece) {
  const character = ['n','b','q'].includes(piece) ? piece : 'nbq'[lastDancer++ % 3];
  window.WeLearnDance?.play($('victoryPiece'), character);
}
function clearTimer() {
  dropEffects();
  reviewIndex = -1;
  line = [];
  $('showSolution').hidden = true;
  $('reviewControls').hidden = true;
  $('keyMove').hidden = true;
  $('hintBtn').hidden = false;
  $('moveInput').hidden = false;
  hidePromotion();
  boardSetupVersion++;
  motion?.clear($('board'));
  if (pendingTimer !== null) clearTimeout(pendingTimer);
  pendingTimer = null;
  clearVisualFeedback();
}
// The board redraws its SVG groups on resize. A slow sprite can also replace
// the temporary Unicode piece after the player has already selected it.
const selectedPieceObserver = new MutationObserver(() => {
  const square = $('boardOverlay').querySelector('.selected-square')?.dataset.square;
  if (!square) return;
  const piece = displayedPiece(square);
  if (piece && !piece.hasAttribute('data-lifted')) motion?.lift($('board'), piece, true);
});
function clearMoveGuides() {
  selectedPieceObserver.disconnect();
  if ($('boardFrame').classList.contains('hinting')) motion?.clear($('board'));
  $('boardOverlay').replaceChildren();
  $('boardFrame').classList.remove('hinting');
}
function clearOpeningArrows() {
  $('openingArrows').replaceChildren();
}
function showMoveGuides(square) {
  clearMoveGuides();
  if (!game || !square) return;
  const orientation = board.getOrientation();
  const selected = document.createElement('span');
  const selectedFile = square.charCodeAt(0) - 97;
  const selectedRank = Number(square[1]);
  selected.className = 'selected-square';
  selected.dataset.square = square;
  selected.style.left = (orientation === COLOR.white ? selectedFile : 7 - selectedFile) * 12.5 + '%';
  selected.style.top = (orientation === COLOR.white ? 8 - selectedRank : selectedRank - 1) * 12.5 + '%';
  $('boardOverlay').appendChild(selected);
  for (const move of game.moves({ square, verbose: true })) {
    const file = move.to.charCodeAt(0) - 97;
    const rank = Number(move.to[1]);
    const column = orientation === COLOR.white ? file : 7 - file;
    const row = orientation === COLOR.white ? 8 - rank : rank - 1;
    const marker = document.createElement('span');
    marker.className = 'move-guide' + (move.captured || move.flags?.includes('e') ? ' capture' : '');
    marker.style.left = column * 12.5 + '%';
    marker.style.top = row * 12.5 + '%';
    $('boardOverlay').appendChild(marker);
  }
  $('boardFrame').classList.add('hinting');
  motion?.lift($('board'), displayedPiece(square));
  selectedPieceObserver.observe($('board').querySelector('svg .pieces'), { childList: true });
  selectedPieceObserver.observe($('boardPiecesFallback'), { childList: true });
}
const fallbackGlyphs = { K:'♔', Q:'♕', R:'♖', B:'♗', N:'♘', P:'♙', k:'♚', q:'♛', r:'♜', b:'♝', n:'♞', p:'♟' };
function spriteReady() {
  const piece = document.querySelector('#board svg use.piece');
  if (!piece) return false;
  try {
    const box = piece.getBBox();
    return box.width > 0 && box.height > 0;
  } catch { return false; }
}
function renderPieceFallback(fen) {
  const host = $('boardPiecesFallback');
  host.replaceChildren();
  const orientation = board.getOrientation();
  const rows = fen.split(' ')[0].split('/');
  rows.forEach((row, rowIndex) => {
    let file = 0;
    for (const symbol of row) {
      if (/\d/.test(symbol)) { file += Number(symbol); continue; }
      const piece = document.createElement('span');
      piece.className = 'unicode-piece ' + (symbol === symbol.toUpperCase() ? 'white' : 'black');
      piece.dataset.square = String.fromCharCode(97 + file) + (8 - rowIndex);
      piece.textContent = fallbackGlyphs[symbol] || '';
      piece.style.left = (orientation === COLOR.white ? file : 7 - file) * 12.5 + '%';
      piece.style.top = (orientation === COLOR.white ? rowIndex : 7 - rowIndex) * 12.5 + '%';
      host.appendChild(piece);
      file++;
    }
  });
  host.classList.add('visible');
}
const pieceNames = { k:'king', q:'queen', r:'rook', b:'bishop', n:'knight', p:'pawn' };
function reconcilePieceLayer(fen) {
  const position = game.board().flat().filter(Boolean);
  const label = ['w', 'b'].map(color => {
    const list = position.filter(p => p.color === color).map(p => pieceNames[p.type] + ' ' + p.square);
    return (color === 'w' ? 'White: ' : 'Black: ') + list.join(', ');
  }).join('. ');
  $('board').querySelector('svg.cm-chessboard')?.setAttribute('aria-label', label);
  clearTimeout(pieceFallbackTimer);
  const hideFallback = () => {
    if (!spriteReady()) return false;
    $('boardPiecesFallback').classList.remove('visible');
    $('boardPiecesFallback').replaceChildren();
    return true;
  };
  if (hideFallback()) return;
  renderPieceFallback(fen);
  pieceFallbackTimer = setTimeout(() => {
    if (!hideFallback()) pieceFallbackTimer = setTimeout(hideFallback, 1300);
  }, 700);
}
function displayedPieces() {
  const fallback = $('boardPiecesFallback');
  return fallback.classList.contains('visible') ? fallback.querySelectorAll('.unicode-piece')
    : $('board').querySelectorAll('.pieces g[data-square]');
}
function displayedPiece(square) {
  return Array.from(displayedPieces()).find(node => node.dataset.square === square);
}

// Let cm-chessboard commit the pointer input first. Apply the full legal FEN
// (including castling, promotion or en passant) before animating the final SVG.
function showPlayedMove(move) {
  const fen = game.fen(), version = boardSetupVersion;
  const dragged = !!document.querySelector('.cm-chessboard-draggable-piece');
  const mate = game.isCheckmate();
  const king = mate && game.board().flat().find(p => p?.type === 'k' && p.color === game.turn());
  const currentMove = () => version === boardSetupVersion && game?.fen() === fen;
  motion?.clear($('board'));
  queueMicrotask(async () => {
    if (!currentMove()) return;
    await board.setPosition(fen, false);
    if (!currentMove()) return;
    reconcilePieceLayer(fen);
    const target = displayedPiece(move.to);
    if (mate) $('boardFrame').scrollIntoView({ block:'nearest', behavior:'instant' });
    const stop = () => { if (mate && currentMove()) flashBoard('mate', king?.square); };
    if (!motion || !target || (dragged && !mate)) { stop(); return; }
    // The 4% coordinates on each side are not part of the playable squares.
    const step = $('boardOverlay').getBoundingClientRect().width / 8 * (board.getOrientation() === COLOR.white ? 1 : -1);
    const fileDelta = move.from.charCodeAt(0) - move.to.charCodeAt(0);
    const short = move.to[0] === 'g';
    const castle = move.piece === 'k' && Math.abs(fileDelta) === 2;
    target.parentNode.appendChild(target);
    motion.move({
      board: $('board'), frame: $('boardFrame'), target, pieces: displayedPieces(),
      dx: dragged ? 0 : fileDelta * step, dy: dragged ? 0 : (move.to[1] - move.from[1]) * step,
      rook: castle && displayedPiece((short ? 'f' : 'd') + move.to[1]),
      rookDx: (short ? 2 : -3) * step, mate, onLand: stop
    });
  });
}
function clearVisualFeedback() {
  visualToken++;
  for (const timer of visualTimers) clearTimeout(timer);
  visualTimers.clear();
  const frame = $('boardFrame');
  frame.classList.remove('correct', 'wrong', 'mate');
  document.querySelectorAll('#board .piece-refuse, #board .king-fall').forEach(piece => piece.classList.remove('piece-refuse', 'king-fall'));
}
function queueVisual(callback, delay) {
  const token = visualToken;
  const timer = setTimeout(() => {
    visualTimers.delete(timer);
    if (token === visualToken) callback();
  }, delay);
  visualTimers.add(timer);
}
function animatePiece(square, effect) {
  if (!/^[a-h][1-8]$/.test(square || '')) return;
  const fallback = $('boardPiecesFallback');
  const piece = (fallback.classList.contains('visible') && fallback.querySelector(`[data-square="${square}"]`))
    || document.querySelector(`#board svg .pieces g[data-square="${square}"] use.piece`);
  if (piece) piece.classList.add(effect);
}
function flashBoard(kind, square = '') {
  clearVisualFeedback();
  const frame = $('boardFrame');
  const delay = kind === 'correct' ? 260 : 0;
  queueVisual(() => {
    frame.classList.add(kind);
    if (kind === 'mate') animatePiece(square, 'king-fall');
  }, delay);
  if (kind === 'wrong') queueVisual(() => animatePiece(square, 'piece-refuse'), 70);
  queueVisual(() => {
    frame.classList.remove(kind);
    if (kind !== 'mate') document.querySelectorAll('#board .piece-refuse').forEach(piece => piece.classList.remove('piece-refuse'));
  }, delay + (kind === 'mate' ? 900 : 650));
}
function setInput() {
  board.disableMoveInput();
  if (!isRepertoireMode() && current) {
    $('showSolution').hidden = reviewIndex >= 0;
    $('showSolution').disabled = busy && !current.completed;
    $('showSolution').textContent = current.completed ? 'Review solution' : 'Show solution';
  }
  $('hintBtn').disabled = busy;
  const canMove = game && !busy && (isRepertoireMode() ? currentOpening : current);
  if (canMove) board.enableMoveInput(onMove, game.turn() === 'w' ? COLOR.white : COLOR.black);
  const select = $('moveSelect');
  select.replaceChildren();
  const placeholder = document.createElement('option');
  placeholder.value = '';
  let inputLabel = 'Wait for your turn';
  if (canMove) inputLabel = 'Choose a legal move';
  else if (isRepertoireMode() && currentOpening && openingPly >= currentOpening.moves.length) inputLabel = 'Variation complete';
  else if (!isRepertoireMode() && current?.completed) inputLabel = 'Puzzle complete';
  placeholder.textContent = inputLabel;
  select.appendChild(placeholder);
  if (canMove) {
    for (const move of game.moves({ verbose: true })) {
      const option = document.createElement('option');
      option.value = uci(move);
      // Keep legal choices neutral until the player commits to a move.
      option.textContent = move.san.replace(/[+#]$/, '') + ' · ' + move.from + ' to ' + move.to;
      select.appendChild(option);
    }
  }
  select.disabled = !canMove;
  $('playMoveBtn').disabled = !canMove;
}
function renderPuzzleLine() {
  const line = $('moveLine');
  line.replaceChildren();
  if (current.alternateMate && current.completed) {
    const chip = document.createElement('span');
    chip.className = 'move-chip current';
    chip.textContent = '✓ Another checkmate';
    line.appendChild(chip);
    return;
  }
  const length = Math.min(current.solution.length, 12);
  for (let index = 0; index < length; index++) {
    const chip = document.createElement('span');
    chip.className = 'move-chip' + (index === step ? ' current' : '');
    chip.textContent = index < step ? '✓' : '?';
    line.appendChild(chip);
  }
}
function renderPuzzle() {
  if (!current) return;
  const cfg = configs[current.category];
  const player = game.turn() === 'w' ? 'White' : 'Black';
  $('puzzleEyebrow').textContent = cfg.label + ' · puzzle ' + (activeIndex + 1) + ' of ' + pools[activePool].length;
  $('puzzleTitle').textContent = cfg.kind === 'mate' ? 'Find ' + cfg.label.toLowerCase() : cfg.kind === 'tactic' ? 'Find the idea: ' + cfg.label : 'Convert the advantage';
  $('puzzleDescription').textContent = cfg.description;
  $('difficultyTag').textContent = 'ELO ' + current.rating;
  $('lessonTitle').textContent = cfg.kind === 'mate' ? 'How do you complete the checkmate net?' : cfg.kind === 'tactic' ? 'Which tactic changes the position?' : 'What is the endgame plan?';
  $('lessonDescription').textContent = cfg.kind === 'mate'
    ? 'Check the escape squares. Can the king take your piece or block the check?'
    : cfg.kind === 'tactic' ? 'Look for checks, captures and threats. What would your opponent play next?'
    : 'Compare both kings and the passed pawns before you move.';
  $('turnText').textContent = 'Your turn · ' + player;
  $('turnHint').textContent = 'The opponent replies automatically after your correct move.';
  $('nextBtn').textContent = 'Next puzzle';
  // The board queues turns separately and rejects concurrent turns. Drain any
  // previous turn first, then allow input only for the latest requested puzzle.
  const version = boardSetupVersion;
  const orientation = game.turn() === 'w' ? COLOR.white : COLOR.black;
  const fen = current.fen;
  busy = true;
  setInput();
  setFeedback('Setting up the board…');
  renderPuzzleLine();
  updateStats();
  renderRouteList();
  board.setPosition(fen, false).then(() => {
    if (version === boardSetupVersion && board.getOrientation() !== orientation) {
      return board.setOrientation(orientation);
    }
  }).then(() => {
    if (version !== boardSetupVersion) return;
    reconcilePieceLayer(fen);
    busy = false;
    setFeedback('Move a piece on the board or choose a legal move.');
    setInput();
  });
}
function loadPuzzle(key, index = 0, adaptive = false) {
  clearTimer();
  clearMoveGuides();
  activePool = key;
  progress.lastRoute = key;
  progress.lastMode = mode;
  const pool = pools[key] || [];
  if (!pool.length) {
    saveProgress();
    current = null;
    busy = true;
    setInput();
    setFeedback('These puzzles are still loading. Try another category in a moment.');
    $('poolSummary').textContent = 'Loading ' + configs[key].label + ' puzzles…';
    return;
  }
  const selected = adaptive ? chooseAdaptive(key) : pool[index % pool.length];
  rememberPuzzle(selected);
  saveProgress();
  activeIndex = pool.indexOf(selected);
  current = { ...selected, completed: false, alternateMate: false };
  // Generate verified moves on a separate board. Reviews never call
  // playPuzzleMove or recordPuzzleCompletion and cannot award XP.
  const replay = new Chess(current.fen);
  line = current.solution.map(code => replay.move(parseUci(code)));
  game = new Chess(current.fen);
  step = 0;
  $('poolSummary').textContent = pool.length + ' puzzles ready · ' + configs[key].label + ' · difficulty ' + Math.round(adaptiveTarget(key));
  renderPuzzle();
}
function tacticContext(index, move) {
  return {
    kind: index % 2 === 0 && mode === 'tactic' ? current.category : 'move',
    from: move.from, to: move.to, before: move.before, after: move.after,
    antecedent: line[index - 2], previous: index ? line[index - 1] : current.setup,
    following: line[index + 1], continuation: line[index + 2],
  };
}
function keyPly() {
  if (mode !== 'tactic') return -1;
  return line.findIndex((move,i) => i % 2 === 0 && window.WeLearnTactics?.geometry(tacticContext(i,move)));
}
function motifNote(info) {
  if (!info) return '';
  const square = role => info.marks.find(mark => mark.role === role)?.square;
  const [a,b] = info.lines;
  switch (info.kind) {
    case 'fork': return a.from + ' attacks both ' + a.to + ' and ' + b.to + '.';
    case 'pin': return a.to + ' is pinned to ' + b.to + ' by the piece on ' + a.from + '.';
    case 'interference': return 'The piece on ' + square('cut') + ' breaks the line from ' + a.from + ' to ' + a.to + '.';
    case 'discoveredAttack': return a.style === 'ray' ? a.from + ' now attacks ' + a.to + ' through ' + square('vacated') + '.' : 'Two pieces moved out of the way.';
    case 'attraction': return 'The offer on ' + square('offer') + ' draws a piece in.';
    case 'sacrifice': return 'You offer material on ' + square('offer') + '.';
    case 'clearance': return 'Moving away opens up ' + square('vacated') + '.';
    case 'deflection': return 'Watch the defender on ' + square('anchor') + '.';
    case 'intermezzo': return 'The recapture on ' + square('anchor') + ' can wait.';
    default: return '';
  }
}
function illustrate(index, move, review = false) {
  const mate = move.san.endsWith('#');
  if (mode !== 'tactic' && (!review || mate)) return null;
  return window.WeLearnTactics?.show($('motifBoard'), {
    ...tacticContext(index, move), flipped: board.getOrientation() === COLOR.black,
    delay: mate ? 1420 : 260, trace: !mate,
  });
}
function reviewMove(index) {
  if (!current || !line[index] || isRepertoireMode() || (busy && reviewIndex<0 && !current.completed)) return;
  boardSetupVersion++;
  reviewIndex = index;
  busy = true;
  clearMoveGuides();
  hidePromotion();
  clearVisualFeedback();
  dropEffects();
  motion?.clear($('board'));
  const move = line[index];
  game = new Chess(move.after);
  setInput();
  $('hintBtn').hidden = true;
  $('moveInput').hidden = true;
  $('reviewControls').hidden = false;
  $('prevPly').disabled = index === 0;
  $('nextPly').disabled = index === line.length - 1;
  $('turnText').textContent = 'Solution · ' + (index+1) + ' / ' + line.length;
  $('turnHint').textContent = current.completed ? 'Review the line or try a new puzzle.' : 'Practice only. Restart to solve it yourself.';
  $('moveLine').replaceChildren();
  const info = illustrate(index, move, true);
  const key = keyPly();
  $('keyMove').hidden = key < 0 || !!info;
  if (key >= 0) $('keyMove').textContent = 'See the tactic · ' + line[key].san;
  const notation = (move.color==='w' ? 'White' : 'Black') + ' · ' + move.san + ' · ' + move.from + ' → ' + move.to;
  setFeedback(notation + (info ? ' · ' + motifNote(info) : ''));
  showPlayedMove(move);
}
function recordPuzzleCompletion() {
  const key = current.category + ':' + current.id;
  if (progress.completedIds.includes(key)) return;
  progress.completedIds.push(key);
  progress.solved++;
  progress.perRoute[current.category] = (progress.perRoute[current.category] || 0) + 1;
  progress.xp += current.category.startsWith('mate') ? 180 : 140;
  const date = localDate();
  if (progress.lastDate !== date) {
    progress.streak += 1;
    progress.lastDate = date;
  }
  saveProgress();
}
function finishPuzzle(alternateMate = false) {
  if (current.completed) return;
  current.completed = true;
  current.alternateMate = alternateMate;
  busy = true;
  recordPuzzleCompletion();
  $('hintBtn').hidden = true;
  $('moveInput').hidden = true;
  celebrateMove(line[step % 2 ? step-1 : step-2]?.piece);
  const checkmate = game.isCheckmate();
  if (!checkmate) flashBoard('correct');
  $('turnText').textContent = 'Puzzle complete';
  $('turnHint').textContent = 'Choose Next puzzle to keep practicing.';
  setFeedback(alternateMate ? 'Checkmate! Your different mating move counts too.' : checkmate ? 'Checkmate! You closed every escape square.' : 'Correct! You found the main line.', 'ok');
  renderPuzzleLine();
  setInput();
  toast(configs[current.category].label + ' solved');
}
function autoPuzzleReply(annotated) {
  if (step >= current.solution.length) { finishPuzzle(); return; }
  busy = true;
  setInput();
  pendingTimer = setTimeout(() => {
    pendingTimer = null;
    try {
      window.WeLearnTactics?.clear($('motifBoard'));
      const reply = game.move(parseUci(current.solution[step]));
      step++;
      showPlayedMove(reply);
      if (step >= current.solution.length) finishPuzzle();
      else {
        busy = false;
        setFeedback('The opponent replied. Calculate again from the new position.', 'ok');
        renderPuzzleLine();
        setInput();
      }
    } catch {
      busy = false;
      setFeedback('This line could not be completed. Try the next puzzle.', 'bad');
      setInput();
    }
  }, annotated && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1750 : 520);
}
function playPuzzleMove(from, to, promotion = 'q') {
  let move;
  try { move = game.move({ from, to, promotion }); } catch { move = null; }
  if (!move) {
    progress.mistakes++;
    saveProgress();
    flashBoard('wrong', from);
    setFeedback('That move is not legal in this position.', 'bad');
    return false;
  }
  const played = uci(move);
  const checkmate = game.isCheckmate();
  if (!acceptsPuzzleMove(current.category, current.solution[step], played, checkmate)) {
    game.undo();
    progress.mistakes++;
    saveProgress();
    flashBoard('wrong', from);
    setFeedback('That move is legal, but it misses this puzzle’s main idea. Try another move.', 'bad');
    return false;
  }
  const alternateMate = checkmate && played !== current.solution[step];
  if (alternateMate) line.splice(step,line.length-step,move);
  const annotated = illustrate(step,move);
  step++;
  showPlayedMove(move);
  playTone();
  if (checkmate || step >= current.solution.length) finishPuzzle(alternateMate);
  else {
    flashBoard('correct');
    setFeedback(annotated ? 'Good! ' + motifNote(annotated) : 'Good. Now anticipate the opponent’s reply…', 'ok');
    renderPuzzleLine();
    autoPuzzleReply(annotated);
  }
  return true;
}
function validateRepertoireLines(lines, families) {
  return lines.filter(line => {
    try {
      const check = new Chess();
      if (!line.moves.length || !families[line.family]) return false;
      for (const san of line.moves) check.move(san);
      return check.turn() !== families[line.family].side;
    } catch { return false; }
  });
}
const openingLines = validateRepertoireLines(OPENING_LINES, OPENING_FAMILIES);
const gambitLines = validateRepertoireLines(GAMBIT_LINES, GAMBIT_FAMILIES);
function linesForFamily() { return repertoireLines().filter(line => line.family === family); }
function openingSample() { return personalOpeningSample ?? PUBLIC_OPENING_SAMPLE; }
function visibleOpeningLines() {
  const lines = linesForFamily();
  if (mode !== 'opening' || !currentOpening) return lines;
  const step = openingReplySteps(family, currentOpening.moves).at(-1);
  const prefix = step?.choices.find(choice => choice.move === step.selected)?.prefix;
  return lines.filter(line => followsOpeningPrefix(line, prefix));
}
const percentFormat = new Intl.NumberFormat('en', {
  style: 'percent', maximumFractionDigits: 1,
});
const replyPercent = ({count, total}) => percentFormat.format(count / total);
const gameCount = new Intl.NumberFormat('en');
function renderOpeningReplies() {
  if (mode !== 'opening' || !currentOpening) return;
  const sample = openingSample();
  const source = sample.label + ' · ' + gameCount.format(sample.games) + ' games · ' + sample.period;
  $('openingSourceLabel').textContent = 'Reply counts from ' + sample.label;
  $('openingSampleSource').textContent = source;
  $('openingSampleClear').hidden = !personalOpeningSample;
  const path = openingReplySteps(family, currentOpening.moves);
  const host = $('replySteps');
  host.replaceChildren();
  const lines = linesForFamily();
  for (const [index, step] of path.entries()) {
    const wrap = document.createElement('div');
    wrap.className = 'reply-step';
    const label = document.createElement('label');
    const select = document.createElement('select');
    select.id = 'openingReply' + index;
    label.htmlFor = select.id;
    label.textContent = step.title;
    const count = move => replyCount(sample, step.position, move);
    const choices = step.choices.filter(choice => lines.some(line => followsOpeningPrefix(line, choice.prefix)));
    choices.sort((a, b) => (count(b.move)?.count ?? 0) - (count(a.move)?.count ?? 0));
    for (const choice of choices) {
      const stats = count(choice.move);
      const option = document.createElement('option');
      option.value = choice.move;
      option.textContent = choice.move + ' · ' + choice.label + (stats ? ' · ' + replyPercent(stats) : '');
      select.appendChild(option);
    }
    const recorded = sample.positions[step.position];
    if (recorded) {
      const available = new Set(choices.map(choice => choice.move));
      const remaining = Object.entries(recorded.moves).filter(([move]) => !available.has(move));
      if (remaining.length) {
        const group = document.createElement('optgroup');
        group.label = 'Other recorded replies without a lesson';
        group.disabled = true;
        for (const [move, n] of remaining.sort((a, b) => b[1] - a[1])) {
          const option = document.createElement('option');
          option.textContent = move + ' · ' + replyPercent({count: n, total: recorded.total});
          group.appendChild(option);
        }
        select.appendChild(group);
      }
    }
    select.value = step.selected;
    const frequency = document.createElement('p');
    frequency.id = select.id + 'Count';
    select.setAttribute('aria-describedby', frequency.id);
    const stats = count(step.selected);
    frequency.textContent = stats
      ? gameCount.format(stats.count) + ' of ' + gameCount.format(stats.total) + ' games from this position'
      : 'No games in this sample reached this position.';
    select.addEventListener('change', () => {
      const choice = choices.find(item => item.move === select.value);
      const line = choice && lines.find(item => followsOpeningPrefix(item, choice.prefix));
      if (line) {
        startOpening(line.id);
        $(select.id)?.focus();
      }
    });
    wrap.append(label, select, frequency);
    host.appendChild(wrap);
  }
}
function updateOpeningStatus() {
  const status = $('openingStatus');
  if (!status) return;
  const count = linesForFamily().filter(line => completedVariations().includes(line.id)).length;
  status.textContent = count + ' of ' + linesForFamily().length + ' variations practiced · progress on this device';
}
function renderRepertoireIntro() {
  const families = repertoireFamilies();
  const details = families[family];
  $('repertoireEyebrow').textContent = mode === 'gambit' ? 'Gambits by level' : 'Guided repertoire';
  $('openingFamilyTitle').textContent = details.name;
  $('openingFamilyDescription').textContent = details.description;
  const category = $('repertoireCategory');
  category.hidden = !details.category;
  category.textContent = details.category || '';
  $('openingNote').textContent = mode === 'gambit'
    ? 'Moves use international algebraic notation. Levels are a suggested learning order, not an Elo rating. You play the named side; the opponent replies automatically.'
    : 'These are the plans covered by the opponent reply you selected above. Move names use international algebraic notation.';
  $('repertoireLibraryTitle').textContent = mode === 'gambit' ? 'Choose a rival response' : 'Plans for this reply';
  $('repertoireLibraryDescription').textContent = mode === 'gambit'
    ? 'Pick a variation and play your moves. Your opponent responds automatically.'
    : 'Choose a plan, then follow the guide on the board.';
  const levels = $('gambitLevels');
  levels.hidden = mode !== 'gambit';
  const levelDescription = $('gambitLevelDescription');
  levelDescription.hidden = mode !== 'gambit';
  levelDescription.textContent = mode === 'gambit' ? GAMBIT_LEVELS.find(level => level.id === gambitLevel).description : '';
  levels.replaceChildren();
  if (mode === 'gambit') for (const level of GAMBIT_LEVELS) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.gambitLevel = level.id;
    button.className = level.id === gambitLevel ? 'active' : '';
    button.setAttribute('aria-pressed', String(level.id === gambitLevel));
    button.textContent = level.name;
    button.title = level.description;
    button.addEventListener('click', () => {
      if (gambitLevel === level.id) return;
      gambitLevel = level.id;
      progress.lastGambitLevel = gambitLevel;
      family = Object.keys(GAMBIT_FAMILIES).find(key => GAMBIT_FAMILIES[key].level === gambitLevel);
      progress.lastGambitFamily = family;
      progress.lastGambitLine = linesForFamily()[0]?.id || '';
      saveProgress();
      renderRepertoireIntro();
      startOpening(progress.lastGambitLine);
    });
    levels.appendChild(button);
  }
  const picker = $('familyPicker');
  picker.replaceChildren();
  for (const [key, item] of Object.entries(families)) {
    if (mode === 'gambit' && item.level !== gambitLevel) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.family = key;
    button.className = key === family ? 'active' : '';
    button.setAttribute('aria-pressed', String(key === family));
    button.textContent = (item.shortName || item.name) + ' · ' + (item.side === 'w' ? 'White' : 'Black');
    button.addEventListener('click', () => {
      if (family === key) return;
      family = key;
      if (mode === 'gambit') {
        progress.lastGambitFamily = family;
        progress.lastGambitLine = linesForFamily()[0]?.id || '';
      } else {
        progress.lastFamily = family;
        progress.lastOpening = progress.lastOpeningByFamily[family] ?? linesForFamily()[0]?.id ?? '';
      }
      saveProgress();
      renderRepertoireIntro();
      startOpening(mode === 'gambit' ? progress.lastGambitLine : progress.lastOpening);
    });
    picker.appendChild(button);
  }
}
function renderOpeningList() {
  const container = $('openingList');
  const picker = $('openingPicker');
  container.replaceChildren();
  picker.replaceChildren();
  for (const line of visibleOpeningLines()) {
    const option = document.createElement('option');
    option.value = line.id;
    option.textContent = mode === 'opening' ? line.name : line.trigger + ' · ' + line.name;
    picker.appendChild(option);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'opening-button' + (currentOpening && line.id === currentOpening.id ? ' active' : '');
    button.dataset.opening = line.id;
    button.setAttribute('aria-pressed', currentOpening && line.id === currentOpening.id ? 'true' : 'false');
    const strong = document.createElement('strong');
    strong.textContent = line.name + (completedVariations().includes(line.id) ? ' ✓' : '');
    const small = document.createElement('small');
    small.textContent = [line.character, line.trigger, 'play ' + line.reply].filter(Boolean).join(' · ');
    button.append(strong, small);
    button.addEventListener('click', () => startOpening(line.id));
    container.appendChild(button);
  }
  if (currentOpening) picker.value = currentOpening.id;
  updateOpeningStatus();
}
function renderOpeningLine() {
  const container = $('moveLine');
  container.replaceChildren();
  for (let index = 0; index < currentOpening.moves.length; index++) {
    const chip = document.createElement('span');
    chip.className = 'move-chip' + (index === openingPly ? ' current' : '');
    const prefix = index % 2 === 0 ? Math.floor(index / 2) + 1 + '.' : Math.floor(index / 2) + 1 + '...';
    chip.textContent = prefix + (index < openingPly ? currentOpening.moves[index] : '?');
    container.appendChild(chip);
  }
}
function lastOpponentMove() {
  const side = repertoireFamilies()[family].side;
  for (let index = openingPly - 1; index >= 0; index--) {
    if ((index % 2 === 0 ? 'w' : 'b') !== side) {
      const prefix = index % 2 === 0 ? Math.floor(index / 2) + 1 + '.' : Math.floor(index / 2) + 1 + '...';
      return prefix + currentOpening.moves[index];
    }
  }
  return '';
}
function openingArrow(from, to, type) {
  const white = repertoireFamilies()[family].side === 'w';
  const center = square => {
    const file = square.charCodeAt(0) - 97;
    const rank = Number(square[1]);
    return { x: (white ? file : 7 - file) + .5, y: (white ? 8 - rank : rank - 1) + .5 };
  };
  const start = center(from);
  const end = center(to);
  const distance = Math.hypot(end.x - start.x, end.y - start.y);
  const dx = (end.x - start.x) / distance;
  const dy = (end.y - start.y) / distance;
  const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  arrow.setAttribute('x1', start.x + dx * .22);
  arrow.setAttribute('y1', start.y + dy * .22);
  arrow.setAttribute('x2', end.x - dx * .12);
  arrow.setAttribute('y2', end.y - dy * .12);
  arrow.setAttribute('class', type);
  arrow.setAttribute('data-move', from + to);
  arrow.setAttribute('marker-end', type === 'warning' ? 'url(#guideRedArrow)' : 'url(#guideGreenArrow)');
  $('openingArrows').appendChild(arrow);
}
function coachText(element, label, message) {
  element.replaceChildren();
  element.hidden = !message;
  if (!message) return;
  const strong = document.createElement('strong');
  strong.textContent = label;
  element.append(strong, ' ' + message);
}
function renderOpeningCoach(showOnce = false) {
  clearOpeningArrows();
  const coach = $('openingCoach');
  coach.hidden = mode !== 'opening' || !currentOpening;
  if (coach.hidden) return;
  const expected = currentOpening.moves[openingPly];
  const guide = openingGuide(currentOpening, openingPly);
  const guided = progress.openingGuided !== false;
  const showGuide = guided || showOnce;
  const ready = !busy && Boolean(expected);
  const toggle = $('openingGuideToggle');
  toggle.setAttribute('aria-pressed', String(guided));
  toggle.textContent = guided ? 'Guide on' : 'Guide off';
  toggle.title = 'Toggle arrows and move explanations';
  const start = $('openingStart');
  start.textContent = openingFromStart ? 'Jump to key move' : 'Replay from move 1';
  start.hidden = guide.focus === 0;
  coachText($('openingRisk'), 'Watch for', guide.risk);
  const sample = openingSample();
  const lastMove = currentOpening.moves[openingPly - 1];
  const previousPosition = currentOpening.moves.slice(0, openingPly - 1).join(' ');
  const stats = ready && lastMove && replyCount(sample, previousPosition, lastMove);
  coachText($('openingFrequency'), 'In ' + sample.label,
    stats ? lastOpponentMove() + ' appeared in ' + gameCount.format(stats.count) + ' of ' + gameCount.format(stats.total) +
      ' games here (' + replyPercent(stats) + ').' : '');
  const alternatives = $('openingAlternatives');
  alternatives.replaceChildren();
  coachText($('openingDecision'), showGuide ? 'Play ' + expected + '.' : 'Your turn.',
    ready ? (showGuide ? currentOpening.ideas[openingPly] || currentOpening.plan : 'Choose a move, or show a hint.') : '');
  $('openingArrowLegend').hidden = !ready || !showGuide || !guide.threat;
  if (!ready || !showGuide) return;
  const move = game.moves({verbose: true}).find(item => item.san === expected);
  if (guide.threat) openingArrow(...guide.threat, 'warning');
  if (move) openingArrow(move.from, move.to, 'recommendation');

  const prefix = currentOpening.moves.slice(0, openingPly).join(' ');
  const plans = visibleOpeningLines().filter(line => line.moves[openingPly] && line.moves[openingPly] !== expected &&
    followsOpeningPrefix(line, prefix));
  if (!plans.length) return;
  const label = document.createElement('p');
  label.textContent = 'Other plans';
  alternatives.appendChild(label);
  for (const line of plans) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = line.moves[openingPly] + ' · ' + line.name;
    const ply = openingPly;
    button.addEventListener('click', () => startOpening(line.id, {ply}));
    alternatives.appendChild(button);
  }
}
function renderOpening() {
  if (!currentOpening) return;
  const details = repertoireFamilies()[family];
  const expected = currentOpening.moves[openingPly];
  $('puzzleEyebrow').textContent = (currentOpening.character || details.name) + ' · ' + currentOpening.trigger;
  $('puzzleTitle').textContent = currentOpening.name;
  $('puzzleDescription').textContent = currentOpening.plan;
  $('difficultyTag').textContent = (mode === 'gambit' ? GAMBIT_LEVELS.find(level => level.id === gambitLevel).name + ' · ' : '') + (details.side === 'w' ? 'White' : 'Black');
  $('lessonTitle').textContent = expected
    ? (mode === 'opening' && lastOpponentMove() ? 'Respond to ' + lastOpponentMove() : lastOpponentMove() ? 'After ' + lastOpponentMove() + ', what do you play?' : 'How do you start the line?')
    : 'Variation completed';
  $('lessonDescription').hidden = mode === 'opening';
  $('lessonDescription').textContent = currentOpening.plan;
  $('turnText').textContent = expected ? (busy ? 'Opponent’s turn' : 'Your turn · ' + (details.side === 'w' ? 'White' : 'Black')) : 'Line complete';
  $('turnHint').textContent = mode === 'opening'
    ? (busy ? 'Follow the position as it changes.' : 'Move a piece on the board or use the legal move menu.')
    : currentOpening.trigger + ': ' + currentOpening.reply + '.';
  $('nextBtn').textContent = 'Next variation';
  renderOpeningLine();
  setInput();
  renderOpeningCoach();
}
function finishOpening() {
  busy = true;
  const firstTime = !completedVariations().includes(currentOpening.id);
  if (firstTime) {
    completedVariations().push(currentOpening.id);
    saveProgress();
  }
  renderOpening();
  renderOpeningList();
  flashBoard('correct');
  setFeedback('Well done! You completed ' + currentOpening.name + '. ' + currentOpening.plan, 'ok');
  const player = repertoireFamilies()[family].side;
  const last = game.history({verbose:true}).reverse().find(move => move.color === player);
  if (last) celebrateMove(last.piece);
  toast(firstTime ? 'Variation saved' : 'Variation reviewed');
}
function advanceOpening() {
  if (!currentOpening || !isRepertoireMode()) return;
  if (openingPly >= currentOpening.moves.length) { finishOpening(); return; }
  const ownTurn = game.turn() === repertoireFamilies()[family].side;
  if (ownTurn) {
    busy = false;
    renderOpening();
    return;
  }
  busy = true;
  renderOpening();
  pendingTimer = setTimeout(() => {
    pendingTimer = null;
    if (!isRepertoireMode() || !currentOpening) return;
    try {
      const move = game.move(currentOpening.moves[openingPly]);
      openingPly++;
      showPlayedMove(move);
      setFeedback('The opponent played ' + move.san + '. Think about your response.');
      advanceOpening();
    } catch {
      busy = true;
      setFeedback('This variation could not load. Choose another one.', 'bad');
      setInput();
    }
  }, 420);
}
function startOpening(id, {fromStart = false, ply} = {}) {
  clearTimer();
  clearMoveGuides();
  const line = repertoireLines().find(item => item.id === id && item.family === family) || linesForFamily()[0];
  if (!line) {
    setFeedback('No variations are available for this opening.', 'bad');
    return;
  }
  currentOpening = line;
  current = null;
  game = new Chess();
  openingFromStart = mode === 'opening' && fromStart;
  openingPly = mode === 'opening' && !openingFromStart ? ply ?? openingGuide(line, 0).focus : 0;
  for (const move of line.moves.slice(0, openingPly)) game.move(move);
  busy = true;
  if (mode === 'gambit') {
    progress.lastGambitLine = line.id;
    progress.lastGambitFamily = family;
    progress.lastGambitLevel = gambitLevel;
  } else {
    progress.lastOpening = line.id;
    progress.lastFamily = family;
    progress.lastOpeningByFamily[family] = line.id;
  }
  progress.lastMode = mode;
  saveProgress();
  const orientation = repertoireFamilies()[family].side === 'w' ? COLOR.white : COLOR.black;
  const version = boardSetupVersion;
  const fen = game.fen();
  renderOpeningReplies();
  renderOpeningList();
  renderOpening();
  setFeedback('Setting up this variation…');
  board.setPosition(fen, false).then(() => {
    if (version === boardSetupVersion && board.getOrientation() !== orientation) {
      return board.setOrientation(orientation);
    }
  }).then(() => {
    if (version !== boardSetupVersion) return;
    reconcilePieceLayer(fen);
    setFeedback(openingPly > 0 ? 'Position ready.' : 'Start the line. Your opponent will reply automatically.');
    advanceOpening();
  });
}
function playOpeningMove(from, to, promotion = 'q') {
  const expected = currentOpening.moves[openingPly];
  let move;
  try { move = game.move({ from, to, promotion }); } catch { move = null; }
  if (!move) {
    flashBoard('wrong', from);
    setFeedback('That move is not legal. Choose a marked square or use the move menu.', 'bad');
    return false;
  }
  if (move.san !== expected) {
    game.undo();
    if (mode === 'gambit') progress.gambitMistakes++;
    else progress.openingMistakes++;
    saveProgress();
    flashBoard('wrong', from);
    const idea = currentOpening.ideas[openingPly] || currentOpening.plan;
    setFeedback('In this variation, play ' + expected + '. ' + idea, 'bad');
    return false;
  }
  const idea = currentOpening.ideas[openingPly] || currentOpening.plan;
  openingPly++;
  showPlayedMove(move);
  playTone();
  flashBoard('correct');
  setFeedback('Good: ' + move.san + '. ' + idea, 'ok');
  if (openingPly >= currentOpening.moves.length) finishOpening();
  else advanceOpening();
  return true;
}
// The board has no way to encode an underpromotion in a pair of squares.
const promotionPanel = $('promotionPanel');
function hidePromotion() {
  promotionPanel.hidden = true;
  $('board').inert = false;
}
function askPromotion(from, to) {
  const side = game.turn();
  const choices = promotionPanel.querySelectorAll('button[value]');
  promotionPanel.dataset.from = from;
  promotionPanel.dataset.to = to;
  for (const choice of choices) {
    const piece = side === 'w' ? choice.value.toUpperCase() : choice.value;
    choice.querySelector('span').textContent = fallbackGlyphs[piece];
  }
  $('board').inert = true;
  promotionPanel.hidden = false;
  // Pointer down on the destination would otherwise take focus back from the panel.
  requestAnimationFrame(() => {
    if (!promotionPanel.hidden) choices[0].focus({ preventScroll: true });
  });
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !promotionPanel.hidden) hidePromotion();
});
promotionPanel.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || promotionPanel.hidden) return;
  hidePromotion();
  if (busy || !button.value) return;
  const { from, to } = promotionPanel.dataset;
  if (isRepertoireMode()) playOpeningMove(from, to, button.value);
  else playPuzzleMove(from, to, button.value);
});
function onMove(event) {
  if (event.type === INPUT_EVENT_TYPE.moveInputStarted) {
    rejectedByValidator = false;
    const selectable = !busy && game && game.get(event.squareFrom)?.color === game.turn();
    if (selectable) showMoveGuides(event.squareFrom);
    return !!selectable;
  }
  if (event.type === INPUT_EVENT_TYPE.moveInputCanceled || event.type === INPUT_EVENT_TYPE.moveInputFinished) {
    clearMoveGuides();
    if (event.type === INPUT_EVENT_TYPE.moveInputFinished && !event.legalMove && !rejectedByValidator) {
      flashBoard('wrong', event.squareFrom);
      setFeedback('That piece cannot move there. Look at the marked squares and try again.', 'bad');
    }
    rejectedByValidator = false;
    return true;
  }
  if (event.type !== INPUT_EVENT_TYPE.validateMoveInput || busy) return false;
  if (game.get(event.squareTo)?.color === game.turn()) return false;
  event.animate = false;
  clearMoveGuides();
  const { squareFrom, squareTo } = event;
  if (!event.promotion && game.get(squareFrom)?.type === 'p' && /[18]$/.test(squareTo) &&
      game.moves({ square: squareFrom, verbose: true }).some(move => move.to === squareTo && move.promotion)) {
    rejectedByValidator = true;
    askPromotion(squareFrom, squareTo);
    return false;
  }
  const accepted = isRepertoireMode()
    ? playOpeningMove(event.squareFrom, event.squareTo, event.promotion || 'q')
    : playPuzzleMove(event.squareFrom, event.squareTo, event.promotion || 'q');
  rejectedByValidator = !accepted;
  return accepted;
}
function renderRouteList() {
  const titles = { mate: ['Choose your checkmate level', 'Start with mate in 1 and move up at your own pace.'], tactic: ['Choose a tactic', 'Each pattern teaches a different idea.'], endgame: ['Practice endgames', 'Convert your advantage with precision.'] };
  if (!titles[mode]) return;
  $('routeTitle').textContent = titles[mode][0];
  $('routeDescription').textContent = titles[mode][1];
  const container = $('routeList');
  container.replaceChildren();
  for (const [key, cfg] of Object.entries(configs)) {
    if (cfg.kind !== mode) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'route-button' + (key === activePool ? ' active' : '');
    button.dataset.route = key;
    button.setAttribute('aria-pressed', key === activePool ? 'true' : 'false');
    const strong = document.createElement('strong');
    strong.textContent = cfg.label;
    const small = document.createElement('small');
    small.textContent = (pools[key] ? pools[key].length : '…') + ' puzzles · ' + cfg.description;
    button.append(strong, small);
    button.addEventListener('click', () => loadPuzzle(key, 0, true));
    container.appendChild(button);
  }
}
function setMode(nextMode) {
  if (!practiceModes.includes(nextMode) || (directMode && nextMode !== directMode)) return;
  clearTimer();
  clearMoveGuides();
  clearOpeningArrows();
  mode = nextMode;
  document.querySelector('.app').dataset.practiceMode = mode;
  if (mode === 'opening') family = OPENING_FAMILIES[progress.lastFamily] ? progress.lastFamily : 'italian';
  if (mode === 'gambit') {
    gambitLevel = GAMBIT_LEVELS.some(level => level.id === progress.lastGambitLevel) ? progress.lastGambitLevel : 'starter';
    family = GAMBIT_FAMILIES[progress.lastGambitFamily]?.level === gambitLevel
      ? progress.lastGambitFamily
      : Object.keys(GAMBIT_FAMILIES).find(key => GAMBIT_FAMILIES[key].level === gambitLevel);
  }
  document.querySelectorAll('[data-mode]').forEach(button => {
    const selected = button.dataset.mode === mode;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  const principles = mode === 'principles';
  $('openings-play-16').hidden = !principles;
  document.querySelector('.layout').hidden = principles;
  document.querySelector('.hero').hidden = principles;
  document.querySelector('.top-actions').hidden = principles;
  const repertoire = isRepertoireMode();
  $('puzzleStats').hidden = repertoire || principles;
  $('eloPanel').hidden = repertoire || principles;
  $('openingIntro').hidden = !repertoire;
  if (principles) {
    busy = true;
    board.disableMoveInput();
    const url = new URL(practiceWindow.location.href);
    initPrinciples(url.searchParams.get('lesson'));
    if (url.searchParams.has('lesson')) {
      url.searchParams.delete('lesson');
      practiceWindow.history.replaceState(practiceWindow.history.state, '', url);
    }
    return;
  }
  progress.lastMode = mode;
  saveProgress();
  if (!poolLoad && (!directMode || !repertoire)) poolLoad = loadPuzzlePools();
  $('openingExplorer').hidden = mode !== 'opening';
  $('openingBoardLink').hidden = mode !== 'opening';
  $('openingPickerLabel').textContent = mode === 'opening' ? 'Your plan' : 'Variation';
  $('openingCoach').hidden = mode !== 'opening';
  $('lessonDescription').hidden = mode === 'opening';
  $('puzzleLibrary').hidden = repertoire;
  $('openingLibrary').hidden = !repertoire;
  $('sessionBtn').textContent = repertoire ? 'Another variation' : 'New session';
  if (repertoire) {
    renderRepertoireIntro();
    startOpening(mode === 'gambit' ? progress.lastGambitLine : progress.lastOpeningByFamily[family] ?? progress.lastOpening);
  } else {
    const route = configs[activePool] && configs[activePool].kind === mode ? activePool : routeStarts[mode];
    activePool = route;
    renderRouteList();
    loadPuzzle(route, 0, true);
  }
}
function next() {
  if (isRepertoireMode()) {
    const visible = visibleOpeningLines();
    const lines = visible.length > 1 ? visible : linesForFamily();
    const index = lines.findIndex(line => line.id === currentOpening?.id);
    if (lines.length) startOpening(lines[(index + 1) % lines.length].id);
  } else if (pools[activePool]?.length) {
    loadPuzzle(activePool, 0, true);
  }
}
function reset() {
  if (isRepertoireMode()) startOpening(currentOpening?.id, {fromStart: openingFromStart});
  else if (current) loadPuzzle(activePool, activeIndex);
}
function playTone() {
  if (!soundOn) return;
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    const audio = new Context();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = 520;
    gain.gain.value = 0.04;
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.08);
    oscillator.onended = () => audio.close();
  } catch { /* Sound is optional. */ }
}
// The classic trainer can switch activities, while a direct link only uses its own pools.
let poolLoad;
async function loadPuzzlePools() {
  const keys = Object.keys(configs).filter(key => !directMode || configs[key].kind === directMode);
  const counts = await Promise.all(keys.map(fetchPool));
  if (routeStarts[mode] && !current) loadPuzzle(activePool, 0, true);
  renderRouteList();
  if (counts.every(count => count === 0)) {
    $('poolSummary').textContent = 'The puzzles could not load. Check your connection and reload the page.';
  }
}
$('showSolution').addEventListener('click', () => reviewMove(current?.completed ? 0 : step));
$('keyMove').addEventListener('click', () => reviewMove(keyPly()));
$('prevPly').addEventListener('click', () => reviewMove(reviewIndex - 1));
$('repeatPly').addEventListener('click', () => reviewMove(reviewIndex));
$('nextPly').addEventListener('click', () => reviewMove(reviewIndex + 1));
$('hintBtn').addEventListener('click', () => {
  if (isRepertoireMode() && currentOpening && !busy) {
    const expected = currentOpening.moves[openingPly];
    setFeedback('Try ' + expected + '. ' + (currentOpening.ideas[openingPly] || currentOpening.plan));
    if (mode === 'opening') renderOpeningCoach(true);
  } else if (current && !isRepertoireMode()) setFeedback(current.hint);
});
$('nextBtn').addEventListener('click', next);
$('resetBtn').addEventListener('click', reset);
$('sessionBtn').addEventListener('click', () => {
  if (isRepertoireMode()) next();
  else if (pools[activePool]?.length) loadPuzzle(activePool, 0, true);
});
$('playMoveBtn').addEventListener('click', () => {
  if (busy || !$('moveSelect').value) return;
  clearMoveGuides();
  hidePromotion();
  const move = parseUci($('moveSelect').value);
  if (isRepertoireMode()) playOpeningMove(move.from, move.to, move.promotion || 'q');
  else playPuzzleMove(move.from, move.to, move.promotion || 'q');
});
$('moveSelect').addEventListener('change', event => {
  hidePromotion();
  clearMoveGuides();
  if (!busy && event.target.value) showMoveGuides(parseUci(event.target.value).from);
});
$('moveSelect').addEventListener('keydown', event => {
  if (event.key === 'Enter') { event.preventDefault(); $('playMoveBtn').click(); }
});
$('soundBtn').addEventListener('click', () => {
  soundOn = !soundOn;
  $('soundBtn').textContent = soundOn ? 'Sound: on' : 'Sound: off';
  toast(soundOn ? 'Sound on' : 'Sound off');
});
$('profileBtn').addEventListener('click', () => toast(progress.solved + ' puzzles, ' + progress.openingCompleted.length + ' opening and ' + progress.gambitCompleted.length + ' gambit variations saved on this device'));
if (!directMode) document.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.mode;
  const url = new URL(practiceWindow.location.href);
  if (selected === 'principles' || url.hash === '#principles') {
    url.hash = selected === 'principles' ? 'principles' : '';
    practiceWindow.history.replaceState(practiceWindow.history.state, '', url);
  }
  setMode(selected);
}));
if (!directMode) practiceWindow.addEventListener('hashchange', () => {
  if (practiceWindow.location.hash === '#principles') setMode('principles');
  else if (mode === 'principles') setMode(savedMode());
});
$('openingPicker').addEventListener('change', event => startOpening(event.currentTarget.value));
$('openingGuideToggle').addEventListener('click', () => {
  progress.openingGuided = progress.openingGuided === false;
  saveProgress();
  renderOpeningCoach();
});
$('openingStart').addEventListener('click', () => startOpening(currentOpening.id, {fromStart: !openingFromStart}));
$('openingBoardLink').addEventListener('click', () => {
  if (directMode) $('activityOptions').open = false;
  $('puzzleTitle').focus({preventScroll: true});
  $('practiceBoard').scrollIntoView({block: 'start'});
});
$('openingSampleFile').addEventListener('change', async event => {
  const input = event.currentTarget;
  const file = input.files?.[0];
  if (!file) return;
  input.value = '';
  try {
    if (file.size > 128_000) throw new Error('File too large');
    const sample = normalizeOpeningSample(JSON.parse(await file.text()));
    if (!sample) throw new Error('Invalid opening sample');
    personalOpeningSample = sample;
    try { localStorage.setItem(OPENING_SAMPLE_KEY, JSON.stringify(sample)); } catch { /* Keep it for this tab. */ }
    $('openingSampleMessage').textContent = 'Using ' + sample.label + ' for reply counts.';
    renderOpeningReplies();
    renderOpeningCoach();
  } catch {
    $('openingSampleMessage').textContent = 'Could not read this file. Choose a valid opening replies JSON file.';
  }
});
$('openingSampleClear').addEventListener('click', () => {
  personalOpeningSample = null;
  try { localStorage.removeItem(OPENING_SAMPLE_KEY); } catch { /* The current tab still resets. */ }
  $('openingSampleMessage').textContent = 'Using the public Lichess sample.';
  renderOpeningReplies();
  renderOpeningCoach();
});
document.querySelectorAll('.elo-choice').forEach(button => button.addEventListener('click', () => {
  progress.elo = Number(button.dataset.elo);
  saveProgress();
  if (routeStarts[mode]) loadPuzzle(activePool, 0, true);
}));
window.addEventListener('unhandledrejection', () => setFeedback('This session could not finish. Reload the page to try again.', 'bad'));
if (directMode && directMode !== 'principles') {
  const panel = $('activityOptions');
  const actions = document.querySelector('.top-actions');
  actions.prepend($('sessionBtn'));
  panel.append(actions);
  if (isRepertoireMode()) {
    $('activitySummary').textContent = directMode === 'opening' ? 'Choose an opening and replies' : 'Choose a gambit and level';
    panel.append($('openingIntro'));
  } else {
    panel.append($('puzzleStats'), $('eloPanel'));
  }
  panel.hidden = false;
}
setMode(mode);
