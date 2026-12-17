import assert from 'node:assert/strict';
import test from 'node:test';
import { Chess } from '../public/kids/ingles-ajedrez/practica/vendor/chess.js/chess.js';
import {
  groups,
  line,
  spoken,
  positionFor,
  advance,
} from '../public/kids/ingles-ajedrez/practica/principles.js';

const pieces = { p: 'Pawn', n: 'Knight', b: 'Bishop', r: 'Rook', q: 'Queen', k: 'King' };

const initial = new Chess();

function checkBoard(node, game) {
  assert.equal(node.fen, game.fen());
  assert.equal(node.turn, game.turn());
  const live = game.board().flat().filter(Boolean);
  assert.equal(Object.keys(node.board).length, live.length);
  assert.equal(new Set(Object.values(node.board)).size, live.length);
  for (const { type, color, square } of live) {
    const svg = initial.get(node.board[square]);
    assert.deepEqual(svg, { type, color }, square + ' in ' + game.fen());
  }
}

function checkMove(game, san, before) {
  const context = san + ' in ' + game.fen();
  const move = game.move(san, { strict: true });
  assert.equal(move.san, san, context);
  if (before.game === 'italian') assert.equal(move.captured, undefined, context);
  const after = advance(before, san);
  assert.equal(after.previous, before);
  const paths = [[move.from, move.to]];
  const rank = move.color === 'w' ? '1' : '8';
  if (move.isKingsideCastle()) paths.push(['h' + rank, 'f' + rank]);
  if (move.isQueensideCastle()) paths.push(['a' + rank, 'd' + rank]);
  assert.deepEqual(after.paths, paths, context);
  assert.equal(after.captured, before.board[move.to]);
  checkBoard(after, game);
  let piece = pieces[move.piece];
  if (move.captured && move.piece === 'p') piece = move.from[0] + '-pawn';
  const origin = /^R[af][a-h][1-8]$/.test(san) ? ' from ' + move.from : '';
  const action = move.captured ? ' takes ' : ' to ';
  const check = game.isCheckmate() ? ', checkmate' : game.inCheck() ? ', check' : '';
  const label = move.isKingsideCastle()
    ? 'Castle kingside'
    : move.isQueensideCastle()
      ? 'Castle queenside'
      : piece + origin + action + move.to + check;
  assert.equal(spoken(san, move.from), label, context);
}

function checkChoices(group, item, choices) {
  const node = positionFor(item, group);
  assert.ok(Number.isInteger(item.ply) && item.ply >= 0);
  const game = new Chess(node.fen);
  if (node.game === 'italian') {
    assert.ok(item.ply <= line.length);
    const italian = new Chess();
    for (const san of line.slice(0, item.ply)) italian.move(san, { strict: true });
    assert.equal(game.fen(), italian.fen());
  }
  const base = game.fen();
  assert.equal(new Set(choices).size, choices.length);
  for (const san of choices) {
    checkMove(game, san, node);
    game.undo();
    assert.equal(game.fen(), base, 'Undo ' + san + ' before previewing another option');
    checkBoard(node, game);
  }
}

test('the Italian game builds all opening positions with legal moves and English labels', () => {
  const game = new Chess();
  for (const [ply, san] of line.entries()) checkMove(game, san, positionFor({ ply }));
});

const answers = {
  Center: ['d4', 'Yes', 'Nf3', 'No', 'd4'],
  Development: ['Nf3', 'No', 'Bc4', 'Nc3', 'Be3'],
  Castling: ['Nf3', 'Bc4', 'O-O', 'No', 'O-O'],
  Rooks: ['d3', 'Nc3', 'Be3', 'Qd2', 'Qd1'],
  Plans: ['Rac1', 'No', 'Rae1', 'h3', 'Nd5'],
  Tactics: ['Nc7+', 'Nxa8', 'Bb5', 'Yes', 'Bb5+'],
  Material: ['Nxe6', 'b7', 'cxb5', 'Yes', 'Nc3'],
  Sacrifices: ['Rxd7', 'Bxd7+', 'Qb8+', 'Rd8#', 'No'],
};

test('the eight lessons each have four demonstrations and five exercises', () => {
  assert.deepEqual(
    groups.map((group) => group.tab),
    Object.keys(answers),
  );
  for (const group of groups) {
    assert.equal(group.demos.length, 4);
    assert.equal(group.questions.length, 5);
    assert.deepEqual(
      group.questions.map((q) => q.answer),
      answers[group.tab],
    );
  }
});

for (const group of groups) {
  test(`${group.tab}: all previews are legal alternatives from the same position`, () => {
    checkChoices(
      group,
      group,
      group.demos.map(([san]) => san),
    );
    for (const [, label, explanation, translation] of group.demos) {
      assert.ok(label && explanation && translation);
    }
    for (const q of group.questions) {
      assert.match(q.ask, /[?]$/);
      assert.ok(q.phrase && q.hint && q.good && q.es && q.help && q.translation, q.ask);
      if (q.fixed) {
        assert.equal(q.list, undefined, q.ask);
        assert.ok(['Yes', 'No'].includes(q.answer), q.ask);
        checkChoices(group, q, [q.fixed]);
      } else {
        assert.equal(q.list.length, 4, q.ask);
        assert.ok(q.list.includes(q.answer), q.ask);
        checkChoices(group, q, q.list);
      }
    }
  });
}

test('the opening flows into plans with the same position', () => {
  assert.equal(positionFor(groups[3].questions.at(-1)), positionFor(groups[4]));
});

test('the accepted Benko has seven white pawns and six black pawns', () => {
  const material = groups[6];
  const accepted = advance(positionFor(material.questions[3], material), 'Bxa6');
  assert.equal(accepted, positionFor(material.questions[4], material));
  const chess = new Chess(accepted.fen);
  const pawns = chess
    .board()
    .flat()
    .filter((p) => p?.type === 'p');
  assert.equal(pawns.filter((p) => p.color === 'w').length, 7);
  assert.equal(pawns.filter((p) => p.color === 'b').length, 6);
  assert.deepEqual(chess.get('a6'), { color: 'b', type: 'b' });
  assert.deepEqual(chess.get('a8'), { color: 'b', type: 'r' });
  for (const file of ['a', 'b']) {
    assert.deepEqual(
      pawns.filter((p) => p.square[0] === file).map((p) => p.color),
      ['w'],
    );
  }
});

test('the Opera Game has one forced reply, then mate. Removing just the bishop allows both king moves', () => {
  const opera = groups[7];
  const [queen, mate, modified] = opera.questions.slice(-3);
  const before = positionFor(queen, opera);
  const forced = advance(before, queen.answer);
  assert.deepEqual(new Chess(forced.fen).moves(), ['Nxb8']);
  const after = advance(forced, 'Nxb8');
  assert.equal(after, positionFor(mate, opera));
  const game = new Chess(after.fen);
  assert.equal(game.get('d7'), undefined);
  for (const sq of ['d8', 'e7']) assert.ok(game.attackers(sq, 'w').includes('g5'));
  game.remove('g5');
  const study = positionFor(modified, opera);
  assert.equal(game.fen(), study.fen);
  assert.ok(new Chess(advance(after, mate.answer).fen).isCheckmate());
  const check = advance(study, modified.fixed);
  const defense = new Chess(check.fen);
  assert.equal(defense.inCheck(), true);
  assert.deepEqual(defense.moves().sort(), [...modified.replies].sort());
  for (const san of modified.replies) {
    checkMove(defense, san, check);
    defense.undo();
  }
});
