// Los problemas de mate proceden del banco local de Lichess (CC0).
// Los demás ejercicios son secuencias pedagógicas. La línea de apertura
// solicitada solo sirve para practicar el orden de las jugadas.
import { Chess } from '../public/kids/ingles-ajedrez/practica/vendor/chess.js/chess.js'
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const root = new URL('../public/kids/ingles-ajedrez/practica/', import.meta.url)
const read = name => JSON.parse(readFileSync(new URL(name, root), 'utf8'))
const output = new URL('test-elo/skills.js', root)
const setup = line => {
  const b = new Chess()
  if (line) for (const m of line.split(' ')) b.move(m)
  return b.fen()
}
function sequence(fen, moves, mate = false, diagram = false) {
  const b = new Chess(fen), side = b.turn(), line = [], legal = []
  let mates = []
  for (const [i, move] of moves.entries()) {
    const options = b.moves({ verbose: true })
    if (i % 2 && mate && moves.length > 2) assert.equal(options.length, 1, 'La respuesta debe ser forzada')
    if (i % 2 === 0 && !diagram) {
      assert(!options.some(m => m.promotion || m.isEnPassant() || m.isKingsideCastle() || m.isQueensideCastle()))
      legal.push(options.map(m => m.lan))
      mates = options.filter(m => m.san.endsWith('#')).map(m => m.lan)
      if (i < moves.length - 1) assert.equal(mates.length, 0)
    }
    const { from, to, piece, color, san, captured } = b.move(move)
    line.push({ from, to, piece, color, san, captured, after: b.fen().split(' ')[0] })
  }
  assert.equal(b.isCheckmate(), mate)
  return { fen, side, line, legal, mates }
}

const examples = [
  ['3q3k/8/8/4N3/8/8/8/6K1 w - - 0 1', ['Nf7+'], 0],
  ['7k/4q3/8/8/8/8/4B3/4RK2 w - - 0 1', ['Bb5'], 1],
  ['4k3/8/2n5/8/2B5/8/8/6K1 w - - 0 1', ['Bb5'], 2],
  [setup('f3 e5'), ['g4', 'Qh4#'], 1],
  [setup('e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7'), ['Qb8+', 'Nxb8', 'Rd8#'], 0],
].map(([fen, moves, key], i) => ({ ...sequence(fen, moves, i >= 3, true), key }))
const openings = [
  ['', 'e4 e5 Nf3 Nc6 Bc4'],
  ['e4', 'c6 d4 d5 e5 Bf5'],
  ['e4', 'e6 d4 d5 e5 c5'],
  ['e4 c5 Nf3 d6 d4', 'cxd4 Nxd4 Nf6 Nc3 g6'],
].map(([prefix, moves]) => ({ ...sequence(setup(prefix), moves.split(' ')), prefix }))
const selected = [
  ['008LD', '00bSy', '007fJ', '013fd', '00ems'],
  ['01QTc', '00yTd', '005nD', '01244', '00J1Y'],
  ['05wGX', '02gWm', '01pl8', '05swu', '034yb'],
  ['qeP68', '8dZpc', 'Vt4vz', 'UsdpB', 'B2dCN'],
  ['QRnPK', 'gY1jI', 'xU8M6', 'kFMjN', '6gs6q'],
]
const seen = new Set([...read('test-elo/bank.json').flat(), ...read('test-elo/control.json')].map(p => p.fen.split(' ')[0]))
const ladders = selected.map((ids, i) => {
  const bank = read('data/mateIn' + (i + 1) + '.json')
  return ids.map(id => {
    const row = bank.find(p => p.PuzzleId === id)
    const [start, ...moves] = row.Moves.split(' ')
    const board = new Chess(row.FEN)
    board.move(start)
    const puzzle = sequence(board.fen(), moves, true)
    assert.equal(puzzle.legal.length, i + 1)
    const key = puzzle.fen.split(' ')[0]
    assert(!seen.has(key))
    seen.add(key)
    return { ...puzzle, id, depth: i + 1 }
  })
})
const code = 'const eloSkills = ' + JSON.stringify({ examples, openings, ladders }) + '\n'
if (process.argv[2] === '--write') writeFileSync(output, code)
else assert.equal(readFileSync(output, 'utf8'), code)
console.log('Verified 5 diagrams, 4 opening lines and 25 mating lines with forced replies.')
