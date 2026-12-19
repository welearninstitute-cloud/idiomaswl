import { Chess } from './vendor/chess.js/chess.js';
import { analysisLessons, materialLesson, sacrificeLesson } from './principles-study.js?v=20261216b';

const labels = ['A', 'B', 'C', 'D'];
const names = { N: 'Knight', B: 'Bishop', R: 'Rook', K: 'King', Q: 'Queen' };
const line = 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 Nc3 O-O Be3 Bb6 Qd2 h6'.split(' ');
const games = {
  italian: { moves: line },
  benko: { title: 'Benko Gambit', moves: 'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6'.split(' ') },
  opera: {
    title: 'The Opera Game · Paris, 1858',
    moves:
      'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#'.split(
        ' ',
      ),
  },
  withoutBishop: {
    title: 'Study · No bishop on g5',
    fen: '4kb1r/p2n1ppp/4q3/4p3/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16',
    moves: 'Qb8+ Nxb8 Rd8+'.split(' '),
  },
};

// Give each piece a persistent SVG, including when a captured piece returns on undo.
const roots = new Map();
function initialPosition(game) {
  if (roots.has(game)) return roots.get(game);
  const chess = new Chess(games[game]?.fen ?? (games[game] ? undefined : game));
  const origins = new Chess().board().flat().filter(Boolean);
  const board = {};
  for (const { color, type, square } of chess.board().flat().filter(Boolean)) {
    const index = origins.findIndex((p) => p.type === type && p.color === color);
    if (index === -1) throw Error('Missing piece for ' + square);
    board[square] = origins.splice(index, 1)[0].square;
  }
  const root = { game, board, turn: chess.turn(), fen: chess.fen(), ply: 0, branches: new Map() };
  roots.set(game, root);
  return root;
}

function advance(before, san) {
  if (before.branches.has(san)) return before.branches.get(san);
  const chess = new Chess(before.fen);
  const move = chess.move(san, { strict: true });
  const paths = [[move.from, move.to]];
  const rank = move.color === 'w' ? '1' : '8';
  if (move.isKingsideCastle()) paths.push(['h' + rank, 'f' + rank]);
  if (move.isQueensideCastle()) paths.push(['a' + rank, 'd' + rank]);
  const board = { ...before.board };
  const capturedSquare = move.isEnPassant() ? move.to[0] + move.from[1] : move.to;
  const captured = board[capturedSquare];
  delete board[capturedSquare];
  for (const [from, to] of paths) {
    board[to] = board[from];
    delete board[from];
  }
  const after = {
    game: before.game,
    turn: chess.turn(),
    fen: chess.fen(),
    ply: before.ply + 1,
    previous: before,
    board,
    paths,
    captured,
    mate: chess.isCheckmate(),
    san,
    branches: new Map(),
  };
  before.branches.set(san, after);
  return after;
}

function positionFor(item, group = item) {
  const game = item.fen ?? item.game ?? group.fen ?? group.game ?? 'italian';
  let current = initialPosition(game);
  for (let ply = 0; ply < item.ply; ply++) current = advance(current, games[game].moves[ply]);
  return current;
}

function spoken(san, from) {
  if (san === 'O-O') return 'Castle kingside';
  if (san === 'O-O-O') return 'Castle queenside';
  const bare = san.replace(/[+#]$/, '');
  const check = san.endsWith('#') ? ', checkmate' : san.endsWith('+') ? ', check' : '';
  const piece = names[san[0]];
  const origin = piece && bare.slice(1, -2).replace('x', '') ? ' from ' + from : '';
  const subject = piece ? piece + origin : bare.includes('x') ? san[0] + '-pawn' : 'Pawn';
  return subject + (bare.includes('x') ? ' takes ' : ' to ') + bare.slice(-2) + check;
}

function notation(base) {
  const game = games[base.game];
  if (!game) return 'Practice position';
  const offset = game.fen ? 2 * (Number(game.fen.split(' ')[5]) - 1) : 0;
  const moves = game.moves
    .slice(0, base.ply)
    .map((san, i) => (i % 2 ? '' : (offset + i) / 2 + 1 + '.') + san);
  if (!game.title) return base.ply ? 'After ' + moves.join(' ') : '';
  return [game.title, moves.slice(-6 - (moves.length % 2)).join(' ')].filter(Boolean).join(' · ');
}

const groups = [
  {
    tab: 'Center',
    title: 'Control the center',
    legend: 'Center',
    ply: 0,
    lead: 'The center is made up of four squares. You can occupy one by moving onto it or control it by attacking it from another square.',
    mini: 'Why the center matters',
    note: 'Central control gives your pieces room to move and limits your opponent’s choices. Try the four examples and watch the gold box.',
    es: 'Ocupar es poner una pieza en una casilla. Controlar es poder capturar allí. Prueba los ejemplos y observa el recuadro dorado.',
    demos: [
      [
        'e4',
        'Occupy a square',
        'The pawn lands on e4 and attacks d5. One move influences two central squares.',
        'El peón ocupa e4 y ataca d5. Con una jugada influye en dos casillas centrales.',
      ],
      [
        'Nf3',
        'Control from outside',
        'The knight stays outside the gold box. From f3 it attacks d4 and e5.',
        'El caballo queda fuera del recuadro, pero desde f3 ataca d4 y e5.',
      ],
      [
        'c4',
        'Use a pawn from the side',
        'A pawn captures diagonally. From c4, it controls d5 without standing in the center.',
        'El peón captura en diagonal. Desde c4 controla d5 sin ocupar el centro.',
      ],
      [
        'a4',
        'Compare a flank move',
        'The pawn attacks b5. That may help on the queenside, but it leaves the center untouched.',
        'El peón ataca b5. Puede ayudar en el flanco de dama, pero no influye directamente en el centro.',
      ],
    ],
    questions: [
      {
        ply: 0,
        ask: 'Which move puts a pawn in the center?',
        list: ['Nc3', 'd4', 'c4', 'h4'],
        answer: 'd4',
        es: '¿Qué jugada coloca un peón dentro del centro?',
        phrase: 'I’d play ___ because my pawn lands on ___.',
        good: 'I’d play d4 because my pawn occupies a central square and attacks e5.',
        translation: 'El peón se sitúa en d4 y ataca e5.',
        hint: 'Look at the landing square. It must be inside the gold box.',
        help: 'Fíjate en la casilla de llegada, dentro del recuadro.',
      },
      {
        ply: 0,
        ask: 'Does c4 control a central square?',
        fixed: 'c4',
        answer: 'Yes',
        es: '¿Controla el peón de c4 alguna casilla central?',
        phrase: 'The pawn on c4 attacks ___.',
        good: 'Yes. The pawn on c4 controls d5 from outside the center.',
        translation: 'Sí. Desde c4, el peón controla d5.',
        hint: 'Follow the pawn’s two forward diagonals from c4.',
        help: 'Mira las dos diagonales del peón hacia adelante.',
      },
      {
        ply: 0,
        ask: 'Which move attacks both d4 and e5?',
        list: ['Nh3', 'a4', 'Nf3', 'Nc3'],
        answer: 'Nf3',
        es: '¿Qué jugada ataca a la vez d4 y e5?',
        phrase: 'From ___, my knight attacks both squares.',
        good: 'Knight to f3. From f3, my knight attacks both d4 and e5.',
        translation: 'Desde f3 el caballo controla d4 y e5.',
        hint: 'Look for an L-shaped jump to each of the two squares.',
        help: 'Busca dos saltos en L, uno a d4 y otro a e5.',
      },
      {
        ply: 0,
        ask: 'Is a4 a good first move for immediate control of the center?',
        fixed: 'a4',
        answer: 'No',
        es: '¿Es a4 una buena primera jugada para controlar el centro de inmediato?',
        phrase: 'For this goal, I think a4 is ___ because ___.',
        good: 'No. The pawn attacks b5, outside the center. It might be useful later on the queenside.',
        translation: 'No para este objetivo. El peón ataca b5 y podría ser útil en otro momento.',
        hint: 'Follow the pawn’s diagonal from a4 and compare its target with the gold box.',
        help: 'Compara la diagonal del peón con el recuadro.',
      },
      {
        ply: 2,
        ask: 'Which pawn move occupies the center and attacks the black pawn on e5?',
        list: ['a4', 'd3', 'f4', 'd4'],
        answer: 'd4',
        es: '¿Qué avance ocupa el centro y a la vez ataca el peón negro de e5?',
        phrase: 'My pawn lands on ___ and attacks ___.',
        good: 'Pawn to d4. My pawn occupies d4 and attacks e5. The pawn on f4 would attack e5 from outside.',
        translation: 'd4 ocupa el centro y ataca e5. Desde f4 también se atacaría e5, pero desde fuera.',
        hint: 'Check both conditions. The pawn must land inside the box and attack e5 diagonally.',
        help: 'El peón debe quedar dentro del recuadro y atacar e5 en diagonal.',
      },
    ],
  },
  {
    tab: 'Development',
    title: 'Develop your pieces',
    legend: 'Minor pieces',
    ply: 4,
    lead: 'Developing a piece means bringing it from its starting square into play. In the opening, look for useful squares for your knights and bishops.',
    mini: 'From the back rank into play',
    note: 'The knight on f3 is already active. The gold frames show the three minor pieces still waiting to move.',
    es: 'Desarrollar es sacar una pieza de su casilla inicial para que participe en el juego. El caballo de f3 ya salió. Quedan tres piezas menores por desarrollar.',
    demos: [
      [
        'Nc3',
        'Develop a knight',
        'The knight leaves b1. From c3 it protects e4 and controls d5.',
        'El caballo sale de b1, defiende e4 y controla d5.',
      ],
      [
        'Bc4',
        'Develop a bishop',
        'The bishop leaves f1 and points at f7 along the diagonal c4–d5–e6–f7.',
        'El alfil sale de f1 y apunta a f7 por la diagonal c4–d5–e6–f7.',
      ],
      [
        'd3',
        'Open a path',
        'The pawn moves out of the bishop’s way. The bishop on c1 can now come out, but it hasn’t moved yet.',
        'El avance abre paso al alfil de c1. Ayuda a desarrollarlo, aunque sigue en c1.',
      ],
      [
        'h4',
        'Compare a pawn move',
        'The h-pawn advances. The same three minor pieces are still on the back rank.',
        'El peón de h avanza. Las mismas tres piezas menores siguen en la primera fila.',
      ],
    ],
    questions: [
      {
        ply: 2,
        ask: 'Which move develops a knight and attacks the pawn on e5?',
        list: ['Nf3', 'Bc4', 'Nc3', 'h4'],
        answer: 'Nf3',
        es: '¿Qué jugada desarrolla un caballo y ataca el peón de e5?',
        phrase: 'I’d play knight to ___ to attack ___.',
        good: 'I’d play knight to f3. It brings my knight into play and attacks e5.',
        translation: 'Nf3 activa el caballo y ataca e5.',
        hint: 'Both knights can come out. Check which one can reach e5 on its next move.',
        help: 'Mira cuál caballo podría saltar a e5 en su próxima jugada.',
      },
      {
        ply: 4,
        ask: 'Does d3 develop the bishop on c1?',
        fixed: 'd3',
        answer: 'No',
        es: '¿La jugada d3 desarrolla el alfil de c1?',
        phrase: 'After d3, the bishop on c1 ___.',
        good: 'No. It opens a path for the bishop, but the bishop is still on c1.',
        translation: 'No. Abre una diagonal, pero el alfil sigue en c1.',
        hint: 'Check the bishop’s square after the pawn moves.',
        help: 'Mira dónde quedó el alfil después del avance.',
      },
      {
        ply: 4,
        ask: 'Which move develops a bishop and attacks f7?',
        list: ['h3', 'Be2', 'Bc4', 'Nc3'],
        answer: 'Bc4',
        es: '¿Qué jugada desarrolla un alfil y ataca f7?',
        phrase: 'My bishop attacks f7 from ___.',
        good: 'Bishop to c4. From c4, the bishop attacks f7 along a diagonal.',
        translation: 'El alfil de c4 ataca f7 por la diagonal.',
        hint: 'Trace the diagonal from f7 through e6 and d5.',
        help: 'Sigue la diagonal que va desde f7 hacia e6 y d5.',
      },
      {
        ply: 6,
        ask: 'Which move develops a new minor piece and protects e4?',
        list: ['a3', 'd3', 'Bb3', 'Nc3'],
        answer: 'Nc3',
        es: '¿Qué jugada desarrolla otra pieza menor y defiende e4?',
        phrase: 'I’d bring out my ___ to protect e4.',
        good: 'Knight to c3. My knight leaves b1 and defends e4. The move d3 also defends e4, but it moves a pawn.',
        translation: 'Nc3 desarrolla el caballo y defiende e4. d3 defiende e4 con un peón.',
        hint: 'Look for a knight or bishop that hasn’t moved yet.',
        help: 'Busca un caballo o un alfil que siga en su casilla de inicio.',
      },
      {
        ply: 12,
        ask: 'Which move develops White’s last undeveloped minor piece?',
        list: ['Nd5', 'Be3', 'Bb3', 'h3'],
        answer: 'Be3',
        es: '¿Qué jugada desarrolla la última pieza menor que aún está en su casilla inicial?',
        phrase: 'The last piece I need to develop is my ___.',
        good: 'Bishop to e3. Both knights and the other bishop were already in play.',
        translation: 'Be3 activa el alfil de c1. Los dos caballos y el otro alfil ya estaban en juego.',
        hint: 'Find the knight or bishop that is still on the first rank.',
        help: 'Busca qué pieza menor sigue en la primera fila.',
      },
    ],
  },
  {
    tab: 'Castling',
    title: 'Castle to protect your king',
    legend: 'Castling path',
    ply: 6,
    lead: 'Castling moves your king and rook in one turn. On the kingside, the king moves two squares toward the rook. The rook lands next to it on the other side.',
    mini: 'When castling is legal',
    note: 'Neither piece may have moved. The squares between them must be empty. The king cannot start in check, pass through check or end in check.',
    es: 'Ni el rey ni la torre pueden haberse movido. No puede haber piezas entre ambos. El rey no puede estar en jaque, cruzar una casilla atacada ni terminar en jaque.',
    demos: [
      [
        'O-O',
        'Castle in one move',
        'The king moves from e1 to g1, behind its pawns. The rook moves from h1 to f1.',
        'El rey va de e1 a g1 y queda detrás de sus peones. La torre va de h1 a f1.',
      ],
      [
        'Kf1',
        'Move only the king',
        'The king takes one step. Once the king has moved on its own, it can no longer castle on either side.',
        'El rey se movió por su cuenta. Ya no podrá enrocar hacia ningún lado.',
      ],
      [
        'Rf1',
        'Move only the rook',
        'The rook reaches f1 alone. Even if it returns to h1 later, White cannot castle with that rook.',
        'La torre se movió sola. Aunque vuelva a h1, las blancas ya no pueden enrocar con ella.',
      ],
      [
        'd3',
        'Keep the option open',
        'Moving this pawn leaves the king and rook in place. White keeps the right to castle.',
        'El avance no mueve al rey ni a la torre. Las blancas conservan el derecho al enroque.',
      ],
    ],
    questions: [
      {
        ply: 2,
        ask: 'Which move clears g1 for kingside castling?',
        list: ['Bc4', 'Nc3', 'Nf3', 'd3'],
        answer: 'Nf3',
        es: '¿Qué jugada deja libre g1 para el enroque corto?',
        phrase: 'I need to move my ___ off g1.',
        good: 'Knight to f3. Now g1 is clear. The bishop is still on f1.',
        translation: 'El caballo sale de g1. Todavía hay que liberar f1.',
        hint: 'Find the piece that starts on g1.',
        help: 'Identifica la pieza que está en g1 antes de mover.',
      },
      {
        ply: 4,
        ask: 'Which move clears the last square between the king and the rook on h1?',
        list: ['d3', 'Bc4', 'h3', 'Nc3'],
        answer: 'Bc4',
        es: '¿Qué jugada libera la última casilla entre el rey y la torre de h1?',
        phrase: 'After ___, both f1 and g1 are clear.',
        good: 'Bishop to c4. The bishop leaves f1, so both f1 and g1 are empty.',
        translation: 'El alfil sale de f1. Ahora f1 y g1 quedan libres.',
        hint: 'Look at the two squares between e1 and h1. Only one is still occupied.',
        help: 'Entre e1 y h1 solo queda una casilla ocupada.',
      },
      {
        ply: 6,
        ask: 'Which move puts the king on g1 and the rook on f1 in one turn?',
        list: ['Kf1', 'Rf1', 'h3', 'O-O'],
        answer: 'O-O',
        es: '¿Qué jugada lleva el rey a g1 y la torre a f1 en un solo turno?',
        phrase: 'I’d castle to put my king on ___ and my rook on ___.',
        good: 'I’d castle kingside. The king goes to g1 and the rook goes to f1.',
        translation: 'En el enroque corto, el rey va a g1 y la torre a f1.',
        hint: 'Both pieces have to move during the same turn.',
        help: 'Deben moverse las dos piezas en el mismo turno.',
      },
      {
        ply: 6,
        ask: 'After Rf1, could White still castle with that rook if it returned to h1?',
        fixed: 'Rf1',
        answer: 'No',
        es: 'Tras Rf1, ¿se podría enrocar con esa torre si volviera a h1?',
        phrase: 'Moving the rook means I ___ castle with it later.',
        good: 'No. A rook that has already moved cannot take part in castling, even if it returns home.',
        translation: 'No. Volver a h1 no recupera el derecho a enrocar con esa torre.',
        hint: 'The rule depends on the rook’s history as well as its current square.',
        help: 'Importa si la torre ya se movió, además de dónde está ahora.',
      },
      {
        ply: 11,
        ask: 'Which move castles Black kingside?',
        list: ['O-O', 'Kf8', 'Rf8', 'a6'],
        answer: 'O-O',
        es: 'Juegan las negras. ¿Qué jugada realiza el enroque corto?',
        phrase: 'Black’s king goes to ___ and the rook goes to ___.',
        good: 'Black castles kingside. The king moves to g8 and the rook moves to f8.',
        translation: 'En el enroque corto de las negras, el rey llega a g8 y la torre a f8.',
        hint: 'Look at the top of the board. The king and the rook must move together.',
        help: 'Mira la octava fila. El rey y la torre deben moverse juntos.',
      },
    ],
  },
  {
    tab: 'Rooks',
    title: 'Connect your rooks',
    legend: 'Rook line',
    ply: 14,
    lead: 'Two rooks are connected when they share a rank or file with no piece between them. Each rook then protects the other.',
    mini: 'Look along the first rank',
    note: 'The rooks are on a1 and f1. The queen on d1 blocks their line. Move her to see the rooks protect each other.',
    es: 'Dos torres se conectan cuando están en la misma fila o columna sin piezas entre ellas. La dama de d1 bloquea la línea entre a1 y f1.',
    demos: [
      [
        'Qd2',
        'Clear the line',
        'The queen leaves d1. Follow the blue line from a1 to f1. Each rook now protects the other.',
        'La dama despeja d1 y las torres ya se defienden entre sí. Sigue la línea azul.',
      ],
      [
        'Qe2',
        'Try another route',
        'The queen can also move to e2. Her destination is different, but d1 is clear again.',
        'La dama también puede ir a e2. Lo importante es que libera d1.',
      ],
      [
        'Re1',
        'Bring a rook closer',
        'The rook moves closer, but the queen on d1 still blocks the line from a1 to e1.',
        'La torre se acerca, pero la dama de d1 sigue entre las dos torres.',
      ],
      [
        'h3',
        'Leave a blocker',
        'Moving the h-pawn leaves the queen between the rooks. They still can’t protect each other.',
        'Avanzar el peón de h no quita la dama de en medio. Las torres siguen separadas.',
      ],
    ],
    questions: [
      {
        ply: 8,
        ask: 'Which move opens a path for the bishop on c1 to reach e3 later?',
        list: ['b3', 'd3', 'Nc3', 'h3'],
        answer: 'd3',
        es: '¿Qué jugada abre el camino para que el alfil de c1 pueda llegar a e3 después?',
        phrase: 'Moving my pawn clears ___ for the bishop.',
        good: 'Pawn to d3. The pawn leaves d2, opening the diagonal from c1 to e3.',
        translation: 'd3 despeja d2 y abre la diagonal c1–d2–e3.',
        hint: 'Trace the diagonal from c1 to e3 and find the pawn in the way.',
        help: 'Sigue la diagonal c1–d2–e3 y ubica el peón que la bloquea.',
      },
      {
        ply: 10,
        ask: 'Which move clears b1 and controls d5?',
        list: ['a3', 'h3', 'Nc3', 'Re1'],
        answer: 'Nc3',
        es: '¿Qué jugada deja libre b1 y controla d5?',
        phrase: 'My ___ leaves b1 and attacks ___.',
        good: 'Knight to c3. It clears b1 for the rook and controls d5.',
        translation: 'El caballo libera b1 para la torre y controla d5 desde c3.',
        hint: 'Look immediately to the right of the rook on a1.',
        help: 'Fíjate en la pieza que está justo al lado de la torre de a1.',
      },
      {
        ply: 12,
        ask: 'Which move leaves just the queen between the two rooks?',
        list: ['Be3', 'Nd5', 'a3', 'b3'],
        answer: 'Be3',
        es: '¿Qué jugada deja solo a la dama entre las dos torres?',
        phrase: 'After ___, only my queen blocks the rooks.',
        good: 'Bishop to e3. Now only the queen on d1 stands between the rooks.',
        translation: 'El alfil de c1 va a e3. Solo queda la dama de d1 entre las torres.',
        hint: 'Find the two pieces between a1 and f1. Keep the queen where she is.',
        help: 'Mira las dos piezas entre las torres. La dama debe quedarse en d1.',
      },
      {
        ply: 14,
        ask: 'Which move connects the rooks on a1 and f1?',
        list: ['h3', 'a3', 'Bb3', 'Qd2'],
        answer: 'Qd2',
        es: '¿Qué jugada conecta las torres de a1 y f1?',
        phrase: 'My rooks are connected because ___.',
        good: 'Queen to d2. My rooks protect each other because b1, c1, d1 and e1 are clear.',
        translation: 'La dama va a d2. Las torres se protegen porque b1, c1, d1 y e1 están libres.',
        hint: 'Look for the last piece blocking the first rank between the rooks.',
        help: 'Busca la última pieza que interrumpe la línea entre las torres.',
      },
      {
        ply: 16,
        ask: 'Which move breaks the connection between the rooks?',
        list: ['Rad1', 'Qd1', 'Bb3', 'h3'],
        answer: 'Qd1',
        es: '¿Qué jugada rompe la conexión entre las torres?',
        phrase: 'After ___, the ___ blocks the line between my rooks.',
        good: 'Queen to d1. The queen now blocks the line between the rooks. Moving the a1 rook to d1 would keep them connected.',
        translation:
          'La dama en d1 interrumpe la línea. Si la torre de a1 fuera a d1, las dos seguirían conectadas.',
        hint: 'Moving a rook closer can keep the line clear. Look for a piece that gets between the rooks.',
        help: 'Que se acerquen las torres no rompe la conexión. Busca una pieza que se interponga.',
      },
    ],
  },
  ...analysisLessons,
  materialLesson,
  sacrificeLesson,
];

export { groups, line, spoken, positionFor, advance };

const progressKey = 'matecraft.opening-principles.v1';
export function initPrinciples(requestedLesson) {
  const root = document.getElementById('openings-play-16');
  if (!root || root.childElementCount) return;
  root.innerHTML = `<div class="op-wrap">
    <div class="op-top">
      <div class="op-brand"><span class="op-logo" aria-hidden="true"></span>CHESS IN ENGLISH<span class="op-count"></span></div>
      <button type="button" class="op-help" lang="es" aria-pressed="false" aria-label="Ayuda en español"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h13M8.5 2v3M12 5C11 11 7 15 3 17M5 9c1.5 3 4 5 6 6M13 22l4.5-12L22 22M15 18h5"/></svg>Ayuda</button>
    </div>
    <nav class="op-units" aria-label="Chess lessons"></nav>
    <div class="op-work">
      <div class="op-main">
        <div class="op-intro"><h2 class="op-title"></h2><p class="op-lede"></p></div>
        <h3 class="op-prompt" aria-live="polite"></h3>
        <p class="op-demo" hidden></p>
        <div class="op-options" role="group" aria-label="Choices"></div>
        <div class="op-note" aria-live="polite" aria-atomic="true">
          <div class="op-dancer" aria-hidden="true"></div><strong class="op-tag"></strong><p class="op-detail"></p>
        </div>
        <p class="op-trans" lang="es" hidden></p>
        <div class="op-replies" role="group" aria-label="Try Black’s replies" hidden></div>
      </div>
      <figure class="op-boardarea">
        <div class="op-frame">
          <div class="op-board" role="img" aria-label="Starting position, White at the bottom">
            <div class="op-grid" aria-hidden="true"></div>
            <div class="op-center"></div>
            <div class="op-markers"></div>
          </div>
        </div>
        <figcaption class="op-meta">
          <div class="op-legend">
            <span class="op-focus"><i class="op-box"></i><span class="op-what">Center</span></span>
            <span class="op-key" hidden><i class="op-ring"></i><span class="op-targetname">Key squares</span></span>
          </div>
          <button type="button" class="op-replay" aria-label="Replay move" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5v6h6M3.4 10A9 9 0 1 1 5 18"/></svg><span>Replay</span></button>
          <span class="op-white">White to move</span>
        </figcaption>
        <p class="op-position"></p>
      </figure>
    </div>
    <div class="op-foot">
      <div class="op-stage">
        <button type="button" class="op-back" aria-label="Previous exercise" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg></button>
        <span class="op-counter"></span><div class="op-steps" aria-hidden="true"></div>
      </div>
      <button type="button" class="op-primary"><span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></button>
    </div>
    <div class="op-sr" aria-live="polite"></div>
  </div>`;
  const pick = (selector) => root.querySelector('.op-' + selector);
  const board = pick('board'),
    markers = pick('markers'),
    options = pick('options'),
    next = pick('primary');
  const files = 'abcdefgh',
    home = 'rnbqkbnr';
  const parts = {
    p: '<path d="M14 36c.5-6.7 5.8-8 6.1-13.7a7.7 7.7 0 1 1 7.8 0C28.2 28 33.5 29.3 34 36Z"/><path class="op-line" d="M19.8 23.7h8.4"/>',
    r: '<path d="M12 36l4.2-5V19.4L11 16V7h6v5h4V7h6v5h4V7h6v9l-5.2 3.4V31l4.2 5Z"/><path class="op-line" d="M13 16.2h22M17.7 20h12.6M16 31h16"/>',
    n: '<path d="M12 36c2.2-6.5 10.8-7.9 11.8-16.1l-5.4 4-3.6.5-3.1 3.2-5-4.3L11 15l5.1-4.7 2-6.4 5.8 4C34 8.3 40.3 20.6 37 36Z"/><path class="op-line" d="M26.8 11.8C32.7 14 35 22 34 30.5M9.7 23l1.4-.8"/><circle cx="17.6" cy="15.6" r="1.6" fill="var(--detail)" stroke="none"/>',
    b: '<circle cx="24" cy="6.7" r="3.1"/><path d="M13 36c.6-3 5-4.8 4.2-9.2C10.7 21.6 15.8 14.9 24 9c8.2 5.9 13.3 12.6 6.8 17.8-.8 4.4 3.6 6.2 4.2 9.2Z"/><path class="op-line" d="M18.6 14.2l7.6 8M17.7 27.3h12.6M17.7 30h12.6"/>',
    q: '<path d="M12 36l3.8-6.8L8 13l10 9 6-14 6 14 10-9-7.8 16.2L36 36Z"/><circle cx="8" cy="12" r="3"/><circle cx="24" cy="7" r="3"/><circle cx="40" cy="12" r="3"/><path class="op-line" d="M15.2 26Q24 23 32.8 26M16 29Q24 26 32 29M16 32h16"/>',
    k: '<path d="M24 3v11M19.5 7h9" style="stroke-width:3"/><path d="M12 36l3-7C3 17 11 10.2 19.6 15.8L24 12l4.4 3.8C37 10.2 45 17 33 29l3 7Z"/><path class="op-line" d="M20 17q4 4 4 9 0-5 4-9M15 28q9-3 18 0M15 31.2q9-2.4 18 0"/>',
  };
  const base =
    '<path d="M12.7 35.2h22.6q3.4.2 4.1 6.4H8.6q.7-6.2 4.1-6.4Z"/><path class="op-shadow" d="M10.4 40.6l.6-1.9h26l.6 1.9Z"/>';
  const make = (type, cls, parent) => {
    const el = document.createElement(type);
    el.className = 'op-' + cls;
    parent.appendChild(el);
    return el;
  };
  const xy = (square) => [files.indexOf(square[0]), 8 - Number(square[1])];
  const position = (square) => {
    const [x, y] = xy(square);
    return 'translate(' + x * 100 + '%,' + y * 100 + '%)';
  };
  const grid = pick('grid');
  const pieces = {};
  for (let i = 0; i < 8; i++) {
    // Grid tracks keep alternating tiles flush at fractional viewport sizes.
    for (let j = 0; j < 8; j++) {
      if ((i + j) % 2) make('i', 'dark', grid).style.gridArea = (i + 1) + ' / ' + (j + 1);
    }
    const f = make('span', 'axis op-file', board),
      r = make('span', 'axis op-rank', board);
    f.style.left = i * 12.5 + '%';
    r.style.top = i * 12.5 + '%';
    f.textContent = files[i];
    r.textContent = String(8 - i);
    for (const rank of [8, 7, 2, 1]) {
      const origin = files[i] + rank,
        type = rank === 2 || rank === 7 ? 'p' : home[i];
      const pc = make('div', 'piece' + (rank > 2 ? ' op-black' : ''), board);
      pc.setAttribute('aria-hidden', 'true');
      pc.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true">' + parts[type] + base + '</svg>';
      pc.style.transform = position(origin);
      pieces[origin] = pc;
    }
  }

  const glyph = (path) => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + path + '"/></svg>';
  const replayIcon = glyph('M3 5v6h6M3.4 10A9 9 0 1 1 5 18'),
    playIcon = glyph('M7 4 19 12 7 20Z');
  let unit = 0,
    step = 0,
    chosen = null,
    checked = false,
    spanish = false,
    reply = null;
  const group = () => groups[unit],
    quiz = () => (step ? group().questions[step - 1] : group());
  const choices = () => (step ? quiz().list || ['Yes', 'No'] : group().demos.map((item) => item[0]));
  const correct = () => step > 0 && checked && chosen === quiz().answer;
  const shown = () => quiz().fixed || chosen;
  const side = (base) => (base.turn === 'b' ? 'Black' : 'White');
  const starting = () => positionFor(quiz(), group());
  function displayMove(san) {
    return quiz().hideCheck && !correct() ? san.replace(/[+#]$/, '') : san;
  }
  function readMove(san) {
    return spoken(displayMove(san), advance(starting(), san).paths[0][0]);
  }
  const total = groups.reduce((sum, group) => sum + group.questions.length, 0);
  const endUnit = () => step === group().questions.length;
  const endCourse = () => endUnit() && unit === groups.length - 1;
  const tabbar = pick('units');
  groups.forEach((g, i) => {
    const tab = make('button', 'unit', tabbar);
    tab.type = 'button';
    tab.innerHTML = '<span>0' + (i + 1) + '</span>' + g.tab;
    tab.setAttribute('aria-label', 'Lesson ' + (i + 1) + ', ' + g.title);
    tab.addEventListener('click', () => go(i, 0));
  });
  function mark(square, cls) {
    const el = make('div', cls, markers),
      [x, y] = xy(square);
    el.style.left = x * 12.5 + '%';
    el.style.top = y * 12.5 + '%';
    return el;
  }
  function band(from, to) {
    const box = mark(from, 'band');
    box.style.width = (xy(to)[0] - xy(from)[0] + 1) * 12.5 + '%';
  }
  function squareOf(pos, id) {
    return Object.keys(pos).find((s) => pos[s] === id);
  }
  function rookInfo(pos) {
    const a = squareOf(pos, 'a1'),
      b = squareOf(pos, 'h1');
    const blockers = Object.keys(pos).filter((s) => s[1] === '1' && s[0] > a[0] && s[0] < b[0]);
    return { a, b, blockers };
  }
  const targetMap = {
    e4: ['d5', 'f5'],
    d4: ['e5', 'c5'],
    d3: ['e4', 'c4'],
    c4: ['b5', 'd5'],
    a4: ['b5'],
    h4: ['g5'],
    f4: ['e5', 'g5'],
    Nf3: ['d4', 'e5'],
    Nc3: ['e4', 'd5'],
    Nh3: ['f4', 'g5'],
    Bc4: ['f7'],
  };
  let current = null,
    running = false,
    forceReplay = false,
    mateLanding = null,
    lifted = null;
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  function confirmedMate() {
    if (!correct()) return null;
    const result = advance(starting(), shown());
    return result.mate ? result : null;
  }
  function paint() {
    markers.replaceChildren();
    pick('center').hidden = unit !== 0;
    const base = starting(),
      active = shown(),
      pos = current.board;
    const focus = quiz().focus || [];
    pick('focus').hidden = unit >= 4 && !focus.length;
    pick('what').textContent = quiz().legend ?? (step && unit >= 4 ? 'Focus' : group().legend);
    const reveal = !step || checked;
    const desc = [
      notation(base) || 'Starting position',
      side(base) + (active ? ' plays ' + readMove(active) : ' to move'),
    ];
    if (reply) desc.push('Black plays ' + spoken(reply));
    if (active) {
      for (const [from, to] of current.paths) {
        mark(from, 'square');
        mark(to, 'square op-end');
      }
    }
    if (unit === 0) {
      if (!step && !active) for (const sq of ['d4', 'e4', 'd5', 'e5']) mark(sq, 'cellname').textContent = sq;
      desc.push('Central squares d4, e4, d5 and e5');
    } else if (unit === 1) {
      for (const id of ['b1', 'c1', 'f1', 'g1']) {
        if (pos[id] === id) mark(id, 'spot');
      }
      pick('what').textContent = 'Still at home';
    } else if (unit === 2) {
      const rank = base.turn === 'b' ? '8' : '1';
      band('e' + rank, 'h' + rank);
    } else if (unit === 3) {
      const { a, b, blockers } = rookInfo(pos);
      band(a, b);
      if (reveal) {
        for (const sq of blockers) mark(sq, 'spot');
        if (!blockers.length) {
          const ray = mark(a, 'sight');
          ray.style.top = '93.75%';
          ray.style.left = (xy(a)[0] + 0.8) * 12.5 + '%';
          ray.style.width = (xy(b)[0] - xy(a)[0] - 0.6) * 12.5 + '%';
          desc.push('The rooks are connected');
        } else desc.push('Pieces between the rooks on ' + blockers.join(', '));
      }
    }
    for (const square of focus) mark(square, 'spot');
    let targets = [];
    if (reveal && active) {
      if (unit >= 4 && !reply) targets = quiz().targets?.[active] || [];
      if (unit <= 1) targets = targetMap[active] || [];
      if (unit === 1 && active === 'd3') targets = ['d2', 'e3'];
      if (unit === 3 && active === 'd3') targets = ['d2', 'e3'];
      if (unit === 3 && active === 'Nc3') targets = ['d5'];
    }
    for (const s of targets) mark(s, pos[s] ? 'target op-onpiece' : 'target');
    pick('key').hidden = targets.length === 0;
    pick('targetname').textContent =
      active === 'd3' && (unit === 1 || unit === 3) ? 'Bishop’s path' : 'Key squares';
    if (targets.length) desc.push('Highlighted squares ' + targets.join(' and '));
    board.setAttribute('aria-label', desc.join('. '));
    pick('sr').textContent = desc.join('. ');
  }
  function loadBase(base) {
    for (const piece of Object.values(pieces)) piece.hidden = true;
    for (const [sq, id] of Object.entries(base.board)) {
      pieces[id].hidden = false;
      pieces[id].style.transform = position(sq);
    }
    current = base;
  }
  // Each keyframe is relative to one square, so resizing mid-flight keeps
  // both pieces of a castle aligned with the board.
  function pathFrames(from, to, rook, mate, reverse, raised) {
    const start = xy(from),
      end = xy(to);
    const at = (t, rise, scale, offset) => {
      const x = start[0] + t * (end[0] - start[0]);
      const y = start[1] + t * (end[1] - start[1]) - rise;
      return {
        transform: `translate(${x * 100}%,${y * 100}%) scale(${scale})`,
        filter: `drop-shadow(0 ${Math.abs(rise) * 16}px ${Math.min(6, Math.abs(rise) * 20)}px rgb(8 26 51 / ${rise ? 0.26 : 0}))`,
        offset,
      };
    };
    // The rook crosses the king on the inside of the board, even when
    // rewinding a queenside castle from Black's side.
    const crest = rook ? (start[1] === 0 ? -1 : 1) : mate ? 0.62 : 0.22;
    const frames = [
      at(0, raised ? 0.1 : 0, 1, 0),
      at(0.02, rook ? crest * 0.21 : 0.13, 1.08, 0.17),
      at(0.47, crest, mate ? 1.17 : 1.09, 0.48),
      at(rook ? 0.81 : 0.94, rook ? crest : mate ? 0.49 : 0.12, mate ? 1.15 : 1.06, 0.74),
      at(1, 0, 1, 1),
    ];
    return reverse ? frames.reverse().map((f) => ({ ...f, offset: 1 - f.offset })) : frames;
  }
  async function glide(after, reverse) {
    const before = after.previous;
    const captured = pieces[after.captured];
    const mate = !reverse && mateLanding === after;
    const animate = !motionPreference.matches && !!board.animate && !root.hidden;
    const duration = reverse ? 235 : mate ? 530 : 370;
    const effects = [];
    if (captured && reverse) captured.hidden = false;
    if (animate && captured) {
      const fade = [{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }];
      effects.push(captured.animate(fade, { duration, direction: reverse ? 'reverse' : 'normal', fill: 'both' }));
    }
    for (const [i, [from, to]] of after.paths.entries()) {
      const piece = pieces[before.board[from]];
      piece.style.transform = position(reverse ? from : to);
      if (animate) {
        piece.style.zIndex = String(7 - i);
        piece.dataset.chessFlight = mate ? 'mate' : 'move';
        const frames = pathFrames(from, to, i === 1, mate, reverse, piece === lifted);
        effects.push(
          piece.animate(frames, {
            duration,
            fill: 'both',
            easing: mate ? 'linear' : 'cubic-bezier(.26,.08,.23,1)',
          }),
        );
      }
    }
    lifted = null;
    if (effects.length) {
      const finish = () => effects.forEach((effect) => effect.finish());
      motionPreference.addEventListener?.('change', finish);
      await Promise.allSettled(effects.map((effect) => effect.finished));
      motionPreference.removeEventListener?.('change', finish);
      for (const effect of effects) effect.cancel();
      for (const [from] of after.paths) {
        const piece = pieces[before.board[from]];
        piece.style.zIndex = '';
        delete piece.dataset.chessFlight;
      }
    }
    if (captured && !reverse) captured.hidden = true;
    current = reverse ? before : after;
    if (mate && mateLanding === current) {
      mateLanding = null;
      if (animate && !root.hidden && !motionPreference.matches) {
        const svg = (id) => pieces[id].firstElementChild;
        window.WeLearnMotion?.impact({
          board,
          frame: pick('frame'),
          target: svg(current.board[current.paths[0][1]]),
          pieces: Object.values(current.board).map(svg),
        });
      }
    }
  }
  // Re-read the requested branch after every animation so rapid taps cannot
  // leave an extra piece or undo a capture in a different position.
  async function runBoard() {
    if (running) return;
    running = true;
    try {
      while (true) {
        const base = starting();
        const first = shown() ? advance(base, shown()) : base;
        const desired = reply ? advance(first, reply) : first;
        // The preview may have finished before “Check answer”. Replay
        // the move with its full landing only after the learner commits.
        if (current === desired && mateLanding === current) forceReplay = true;
        if (current === desired && !forceReplay) break;
        markers.replaceChildren();
        pick('key').hidden = true;
        if (
          current &&
          (forceReplay || (current !== first && (current.previous === base || current.previous === first)))
        ) {
          forceReplay = forceReplay && current.previous === first && first !== base;
          await glide(current, true);
        } else if (current === base) {
          await glide(first, false);
        } else if (current === first) {
          await glide(desired, false);
        } else {
          // Animate short continuations of the same game between questions.
          let next = base;
          while (next.previous && next.previous !== current && base.ply - next.ply < 3) next = next.previous;
          if (current && next.previous === current) await glide(next, false);
          else loadBase(base);
        }
      }
      paint();
    } finally {
      running = false;
    }
  }

  function liftChoice(key) {
    if (running || current !== starting() || quiz().fixed) return;
    const from = advance(current, key).paths[0][0];
    const piece = pieces[current.board[from]];
    if (!piece.hasAttribute('data-lifted')) window.WeLearnMotion?.lift(board, piece);
  }
  function lowerChoice() {
    if (board.querySelector('[data-lifted]')) window.WeLearnMotion?.clear(board);
  }
  function preview(replay = false) {
    const key = shown();
    lifted = board.querySelector('[data-lifted]');
    window.WeLearnMotion?.clear(board);
    mateLanding = replay ? confirmedMate() : null;
    forceReplay = !!(replay && key && !running && current !== starting());
    pick('replay').hidden = !key;
    pick('white').hidden = !!key;
    pick('white').textContent = side(starting()) + ' to move';
    pick('white').dataset.turn = starting().turn;
    pick('replay').querySelector('span').textContent = key ? 'Replay ' + displayMove(key) : 'Replay';
    pick('replay').setAttribute('aria-label', key ? 'Replay ' + readMove(key) : 'Replay');
    // The footer can sit a full screen below d8 on a small phone.
    if (replay) pick('frame').scrollIntoView({ block: 'nearest', behavior: motionPreference.matches ? 'instant' : 'smooth' });
    runBoard();
  }

  function save() {
    try {
      localStorage.setItem(progressKey, JSON.stringify({ unit, step, chosen, checked, spanish }));
    } catch {
      /* Keep the lesson usable without browser storage. */
    }
  }
  function notes() {
    const q = quiz();
    let title,
      detail,
      aux = q.es,
      kind = '';
    if (!step) {
      const example = q.demos.find((ex) => ex[0] === chosen);
      title = example ? example[1] : q.mini;
      detail = example ? example[2] : q.note;
      if (example) aux = example[3];
    } else if (!checked) {
      title = 'Say it in English';
      detail = q.phrase;
    } else if (correct()) {
      title = endCourse()
        ? 'That’s right · Final exercise'
        : endUnit()
          ? 'That’s right · Lesson complete'
          : 'That’s right';
      detail = q.good;
      aux = q.translation;
      kind = 'correct';
    } else {
      kind = 'wrong';
      title = 'Take another look';
      detail = q.hint;
      aux = q.help;
    }
    pick('note').dataset.kind = kind;
    pick('tag').textContent = title;
    pick('detail').textContent = detail;
    pick('trans').hidden = !spanish;
    pick('trans').textContent = aux;
    pick('help').setAttribute('aria-pressed', String(spanish));
  }
  function renderState(replay = false) {
    if (!correct()) window.WeLearnDance?.clear(pick('dancer'));
    for (const button of options.children) {
      const selected = button.dataset.key === chosen;
      button.setAttribute('aria-pressed', String(selected));
      if (step && !quiz().fixed) {
        const key = button.dataset.key;
        button.querySelector('.op-notation').textContent = displayMove(key);
        button.querySelector('.op-route').textContent = readMove(key);
        button.setAttribute(
          'aria-label',
          labels[button.dataset.index] + ', ' + displayMove(key) + ', ' + readMove(key),
        );
      }
      const icon = button.querySelector('.op-icon');
      if (icon) icon.innerHTML = selected ? replayIcon : playIcon;
    }
    const q = quiz();
    const replies = pick('replies');
    replies.hidden = !correct() || !q.replies;
    if (q.fixed) pick('demo').textContent = displayMove(q.fixed) + ' · ' + readMove(q.fixed);

    next.disabled = !!step && !chosen;
    next.querySelector('span').textContent = !step
      ? 'Start practice'
      : !checked
        ? 'Check answer'
        : !correct()
          ? 'Try again'
          : endCourse()
            ? 'Review lessons'
            : endUnit()
              ? 'Next lesson'
              : 'Next question';
    pick('counter').textContent = step
      ? 'Practice ' + step + ' / ' + group().questions.length
      : 'Lesson ' + (unit + 1) + ' / ' + groups.length;
    pick('back').hidden = step === 0 && unit === 0;
    pick('steps').innerHTML = (step ? group().questions : groups)
      .map((v, i) => '<span class="' + (i < (step || unit + 1) ? 'op-lit' : '') + '"></span>')
      .join('');
    notes();
    preview(replay);
  }
  function select(key) {
    reply = null;
    markReply();
    const again = chosen === key;
    if (!again) {
      chosen = key;
      checked = false;
    }
    renderState(again && !quiz().fixed);
    save();
  }
  function markReply() {
    for (const button of pick('replies').children) {
      button.setAttribute('aria-pressed', String(reply === button.dataset.reply));
    }
  }
  function draw() {
    const q = quiz(),
      g = group();
    for (let i = 0; i < groups.length; i++)
      tabbar.children[i].setAttribute('aria-pressed', String(i === unit));
    const offset = groups.slice(0, unit).reduce((sum, g) => sum + g.questions.length, 0);
    const range = offset + 1 + '–' + (offset + g.questions.length);
    pick('count').textContent = step
      ? 'Exercise ' + (offset + step) + ' / ' + total
      : 'Exercises ' + range + ' / ' + total;
    pick('title').textContent = g.title;
    pick('lede').hidden = !!step;
    pick('lede').textContent = step ? '' : g.lead;
    pick('center').hidden = unit !== 0;
    pick('prompt').textContent = step ? q.ask : 'Explore the examples';
    pick('demo').hidden = !q.fixed;
    pick('position').textContent = notation(starting());
    pick('position').hidden = !pick('position').textContent;
    pick('replies').replaceChildren();
    for (const san of q.replies || []) {
      const button = make('button', 'reply', pick('replies'));
      button.type = 'button';
      button.dataset.reply = san;
      button.textContent = san + ' · ' + spoken(san);
      button.addEventListener('click', () => {
        reply = reply === san ? null : san;
        markReply();
        preview();
      });
    }
    markReply();
    options.classList.toggle('op-pair', !!q.fixed);
    options.replaceChildren();
    choices().forEach((key, i) => {
      const b = make('button', 'opt' + (q.fixed ? ' op-yn' : ''), options);
      b.type = 'button';
      b.dataset.key = key;
      b.dataset.index = i;
      if (q.fixed) {
        b.textContent = key;
      } else {
        const words = step
          ? '<span class="op-notation"></span><span class="op-route"></span>'
          : '<span class="op-exname">' +
            g.demos[i][1] +
            '</span><span class="op-route"><span class="op-san">' +
            key +
            '</span> · ' +
            readMove(key) +
            '</span>';
        b.innerHTML =
          '<span class="op-letter">' +
          (step ? labels[i] : i + 1) +
          '</span><span class="op-wording">' +
          words +
          '</span><span class="op-icon"></span>';
        if (!step) b.setAttribute('aria-label', g.demos[i][1] + ', ' + key + ', ' + readMove(key));
      }
      b.addEventListener('pointerdown', () => liftChoice(key));
      b.addEventListener('focus', () => {
        if (b.matches(':focus-visible')) liftChoice(key);
      });
      b.addEventListener('pointercancel', lowerChoice);
      b.addEventListener('pointerleave', lowerChoice);
      b.addEventListener('blur', lowerChoice);
      b.addEventListener('click', () => select(key));
    });
    renderState();
  }
  function go(newUnit, index) {
    reply = null;
    unit = newUnit;
    step = index;
    chosen = null;
    checked = false;
    draw();
    save();
    pick(step ? 'prompt' : 'title').scrollIntoView({ block: 'nearest' });
  }
  next.addEventListener('click', () => {
    if (!step) {
      go(unit, 1);
      return;
    }
    if (!chosen) return;
    if (!checked) {
      checked = true;
      renderState(Boolean(confirmedMate()));
      if (correct()) {
        const piece = shown()?.[0]?.toLowerCase();
        window.WeLearnDance?.play(pick('dancer'), ['n','b','q'].includes(piece) ? piece : 'nbq'[(step-1)%3]);
      }
      save();
      return;
    }
    if (correct()) {
      if (endUnit()) go((unit + 1) % groups.length, 0);
      else go(unit, step + 1);
      return;
    }
    chosen = null;
    checked = false;
    renderState();
    save();
  });
  pick('back').addEventListener('click', () =>
    step ? go(unit, step - 1) : go(unit - 1, groups[unit - 1].questions.length),
  );
  pick('help').addEventListener('click', () => {
    spanish = !spanish;
    notes();
    save();
  });
  pick('replay').addEventListener('click', () => {
    reply = null;
    markReply();
    preview(true);
  });

  function restore() {
    try {
      const data = JSON.parse(localStorage.getItem(progressKey) || 'null');
      if (
        !data ||
        !Number.isInteger(data.unit) ||
        !groups[data.unit] ||
        !Number.isInteger(data.step) ||
        data.step < 0 ||
        data.step > groups[data.unit].questions.length
      )
        return;
      unit = data.unit;
      step = data.step;
      chosen = choices().includes(data.chosen) ? data.chosen : null;
      checked = !!(step && chosen && data.checked);
      spanish = !!data.spanish;
    } catch {
      /* Start fresh if storage is unavailable or malformed. */
    }
  }
  restore();
  const entry = Number(requestedLesson) - 1;
  if (Number.isInteger(entry) && groups[entry]) go(entry, 0);
  else draw();
}
