// Control de jugadas libres de Misión Elo. Los problemas locales proceden de
// https://database.lichess.org/#puzzles (CC0). El rating es del problema.
// node scripts/build-elo-control.mjs comprueba el banco sin modificar archivos.
// node scripts/build-elo-control.mjs --write regenera solo test-elo/control.json.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { Chess } from '../public/kids/ingles-ajedrez/practica/vendor/chess.js/chess.js'

const base = new URL('../public/kids/ingles-ajedrez/practica/', import.meta.url)
const output = new URL('test-elo/control.json', base)
const read = path => JSON.parse(readFileSync(new URL(path, base), 'utf8'))
const placement = fen => fen.split(' ')[0]
const main = read('test-elo/bank.json').flat()
const ids = new Set(main.map(p => p.id).filter(Boolean))
const positions = new Set(main.flatMap(p => [
  placement(p.fen), ...p.line.map(m => m.after), ...(p.moves ?? []).map(m => m.after),
]))

// Seis posiciones por color y tramo. En el extremo inferior predominan los
// mates en una y los ataques dobles. En los demás se alternan más motivos.
const quotas = [5, 3, 2, 2, 2, 2, 1, 1]
const perSide = 6
const bandSize = 250
const first = 450
const motifs = [
  'interference', 'intermezzo', 'deflection', 'clearance', 'attraction', 'discoveredAttack',
  'sacrifice', 'pin', 'fork', 'skewer', 'hangingPiece', 'trappedPiece', 'endgame',
]

const pool = new Map()
for (const file of readdirSync(new URL('data/', base)).filter(f => f.endsWith('.json')).sort()) {
  for (const row of read('data/' + file)) {
    if (pool.has(row.PuzzleId) || ids.has(row.PuzzleId)) continue
    const { Rating, RatingDeviation, NbPlays, Popularity, FEN, Moves, Themes } = row
    if (Rating < first || Rating >= first + quotas.length * bandSize) continue
    if (RatingDeviation > 100 || Popularity < 72 || NbPlays < 90) continue
    const tags = Themes.split(' ')
    if (tags.includes('equality')) continue
    const mate = tags.find(tag => /^mateIn[123]$/.test(tag))
    const theme = mate ?? motifs.find(tag => tags.includes(tag))
    const moves = Moves.split(' ')
    if (!theme || ![2, 4, 6].includes(moves.length) || moves.some(m => m.length !== 4)) continue
    const side = FEN.split(' ')[1] === 'w' ? 'b' : 'w'
    const band = Math.floor((Rating - first) / bandSize)
    // Prioridad editorial para elegir entre problemas del mismo tramo.
    // La cantidad de intentos se comprime para que no domine la selección.
    const quality = Popularity - RatingDeviation + 9 * Math.log10(NbPlays)
    pool.set(row.PuzzleId, { row, side, band, theme, mate: Boolean(mate), quality, moves })
  }
}

function build({ row, moves, side, theme, mate }) {
  const { PuzzleId: id, FEN, Rating: rating, RatingDeviation: rd } = row
  const board = new Chess(FEN)
  const [setup, ...solution] = moves
  board.move(setup)
  const fen = board.fen()
  const visited = new Set([placement(fen)])
  if (positions.has(placement(fen))) return
  assert.equal(board.turn(), side)
  const line = [], legal = []
  let mates = []
  for (const [i, uci] of solution.entries()) {
    if (board.isGameOver()) return
    const last = i === solution.length - 1
    if (board.turn() === side) {
      const options = board.moves({ verbose: true })
      // La vista previa mueve una pieza por toque. Si alguna alternativa
      // requiere una acción especial, se omite el problema completo.
      if (options.length < 3 || options.some(m => m.promotion || m.isEnPassant()
          || m.isKingsideCastle() || m.isQueensideCastle())) return
      legal.push(options.map(m => m.lan).sort())
      assert(legal.at(-1).includes(uci), id + ' tiene una solución ilegal')
      const wins = options.filter(m => m.san.endsWith('#')).map(m => m.lan)
      if (wins.length && (!last || !mate)) return
      if (last) mates = wins.sort()
    }
    const m = board.move(uci)
    if (m.isEnPassant() || m.isKingsideCastle() || m.isQueensideCastle()) return
    const after = placement(board.fen())
    if (positions.has(after) || visited.has(after)) return
    visited.add(after)
    const { from, to, piece, color, san, captured } = m
    line.push({ from, to, piece, color, san, after, ...(captured && { captured }) })
  }
  if (board.isCheckmate() !== mate || board.isDraw()) return
  if (mate) assert(mates.includes(solution.at(-1)), 'Mate esperado en ' + id)
  assert.equal(legal.length, (line.length + 1) / 2)
  for (const position of visited) positions.add(position)
  return { id, fen, rating, rd, theme, side, line, legal, mates }
}

const bank = []
for (const [band, mates] of quotas.entries()) {
  for (const side of ['w', 'b']) {
    const candidates = [...pool.values()].filter(p => p.side === side && p.band === band)
    const chosen = []
    for (let slot = 0; slot < perSide; slot++) {
      const target = first + (band + (slot + 0.5) / perSide) * bandSize
      // Mezclar mates y otros objetivos a lo largo del tramo.
      const mate = Math.round((slot + 1) * mates / perSide) > Math.round(slot * mates / perSide)
      const ranked = candidates.filter(p => p.mate === mate && !ids.has(p.row.PuzzleId)).map(p => {
        const repeats = chosen.filter(q => q.theme === p.theme).length
        const priority = p.quality - Math.abs(p.row.Rating - target) / 6 - 22 * repeats
        return { p, priority }
      }).sort((a, b) => b.priority - a.priority)
      for (const { p } of ranked) {
        const puzzle = build(p)
        if (!puzzle) continue
        ids.add(puzzle.id)
        chosen.push(puzzle)
        break
      }
      assert.equal(chosen.length, slot + 1, 'Faltan problemas en la franja ' + band + ' para ' + side)
    }
    bank.push(...chosen)
  }
}
bank.sort((a, b) => a.rating - b.rating)
assert.equal(bank.length, quotas.length * perSide * 2)
const args = process.argv.slice(2)
assert(args.length === 0 || (args.length === 1 && args[0] === '--write'), 'Solo se admite --write')
if (args.length) writeFileSync(output, '[\n' + bank.map(p => JSON.stringify(p)).join(',\n') + '\n]\n')
assert.deepEqual(read('test-elo/control.json'), bank, 'control.json no coincide con las fuentes locales')
console.log('Verificados', bank.length, 'problemas únicos de', bank[0].rating, 'a', bank.at(-1).rating)
console.log(bank.length / 2, 'por color,', bank.filter(p => p.mates.length).length, 'mates y',
  new Set(bank.map(p => p.theme)).size, 'motivos')
