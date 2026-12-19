import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Chess } from '../public/kids/ingles-ajedrez/practica/vendor/chess.js/chess.js';
import { acceptsPuzzleMove, choosePuzzle, puzzleMotif, RECENT_MOTIF_LIMIT, RECENT_PUZZLE_LIMIT } from '../public/kids/ingles-ajedrez/practica/puzzle-logic.js';

const parseUci = code => ({ from: code.slice(0, 2), to: code.slice(2, 4), promotion: code[4] || undefined });
const toUci = move => move.from + move.to + (move.promotion || '');

test('each mate puzzle ends in checkmate at its stated depth', () => {
  const positions = new Set();
  for (let level = 1; level <= 5; level++) {
    const rows = JSON.parse(readFileSync(new URL(`../public/kids/ingles-ajedrez/practica/data/mateIn${level}.json`, import.meta.url)));
    for (const { PuzzleId, FEN, Moves } of rows) {
      const game = new Chess(FEN);
      const [setup, ...moves] = Moves.split(' ');
      game.move(parseUci(setup));
      const key = game.fen().split(' ').slice(0, 4).join(' ');
      assert.equal(positions.has(key), false, PuzzleId);
      positions.add(key);
      assert.equal(moves.length, 2 * level - 1, PuzzleId);
      for (const move of moves) game.move(parseUci(move));
      assert.equal(game.isCheckmate(), true, PuzzleId);
    }
  }
  assert.ok(positions.size >= 800);
});

test('every legal alternate checkmate in the mate catalog counts', () => {
  let alternatePositions = 0;
  for (let level = 1; level <= 5; level++) {
    const rows = JSON.parse(readFileSync(new URL(`../public/kids/ingles-ajedrez/practica/data/mateIn${level}.json`, import.meta.url)));
    for (const row of rows) {
      const game = new Chess(row.FEN);
      const moves = row.Moves.split(' ');
      game.move(parseUci(moves[0]));
      for (const [index, expected] of moves.slice(1).entries()) {
        if (index % 2 === 0) {
          const otherMates = game.moves({ verbose: true }).filter(move => move.san.endsWith('#') && toUci(move) !== expected);
          if (otherMates.length) alternatePositions++;
          for (const move of otherMates) {
            const next = new Chess(game.fen());
            next.move(move);
            assert.equal(next.isCheckmate(), true);
            assert.equal(acceptsPuzzleMove(`mateIn${level}`, expected, toUci(move), next.isCheckmate()), true);
          }
        }
        game.move(parseUci(expected));
      }
    }
  }
  assert.ok(alternatePositions >= 70, `expected a substantial set of alternative mates, found ${alternatePositions}`);
  assert.equal(acceptsPuzzleMove('mateIn1', 'a8f8', 'a8b8', false), false);
  assert.equal(acceptsPuzzleMove('fork', 'a8f8', 'f1f8', true), false);
});

test('selection avoids completed, recent, and repeated mate patterns', () => {
  const pool = [
    { category: 'mateIn1', id: 'done', rating: 1200, motif: 'rook' },
    { category: 'mateIn1', id: 'recent', rating: 1200, motif: 'queen' },
    { category: 'mateIn1', id: 'same-pattern', rating: 1200, motif: 'rook' },
    ...['bishop', 'knight', 'pawn', 'back-rank'].map((motif, index) => ({ category: 'mateIn1', id: `fresh-${index}`, rating: 1200, motif })),
  ];
  const picked = choosePuzzle(pool, {
    target: 1200,
    completedIds: ['mateIn1:done'],
    recentIds: ['mateIn1:recent'],
    recentMotifs: ['rook'],
    random: () => 0,
  });
  assert.equal(picked.id, 'fresh-0');
});

test('high Elo keeps a varied pool of the closest available positions', () => {
  const pool = Array.from({ length: 80 }, (_, index) => ({
    category: 'mateIn1', id: `rating-${index}`, rating: 100 + index * 20, motif: `pattern-${index}`,
  }));
  const picked = choosePuzzle(pool, { target: 2200, random: () => 0.999999 });
  assert.ok(picked.rating >= 1060, `expected one of the 32 closest positions, got ${picked.rating}`);
});

test('a long practice session rotates through distinct positions and patterns', () => {
  const rows = JSON.parse(readFileSync(new URL('../public/kids/ingles-ajedrez/practica/data/mateIn1.json', import.meta.url)));
  const pool = rows.map(row => {
    const game = new Chess(row.FEN);
    const moves = row.Moves.split(' ');
    game.move(parseUci(moves[0]));
    const first = game.move(parseUci(moves[1]));
    const king = game.board().flat().find(piece => piece?.type === 'k' && piece.color === game.turn());
    return { category: 'mateIn1', id: row.PuzzleId, rating: row.Rating, motif: puzzleMotif('mateIn1', row.Themes, first.piece, first.piece, king?.square) };
  });
  const ids = [];
  const motifs = [];
  for (let index = 0; index < 20; index++) {
    const next = choosePuzzle(pool, {
      target: 1200,
      recentIds: ids.slice(-RECENT_PUZZLE_LIMIT).map(id => `mateIn1:${id}`),
      recentMotifs: motifs.slice(-RECENT_MOTIF_LIMIT),
      currentId: ids.length ? `mateIn1:${ids.at(-1)}` : '',
      random: () => (index * 0.61803398875) % 1,
    });
    ids.push(next.id);
    motifs.push(next.motif);
  }
  assert.equal(new Set(ids).size, 20);
  assert.ok(new Set(motifs).size >= 12, 'twenty puzzles should show many distinct mating patterns');
});
