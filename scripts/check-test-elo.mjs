// Ejecutar con node scripts/check-test-elo.mjs. Solo lee los datos locales del juego.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { Chess, SQUARES, validateFen } from '../public/kids/ingles-ajedrez/practica/vendor/chess.js/chess.js'

const base = new URL('../public/kids/ingles-ajedrez/practica/', import.meta.url)
const read = path => JSON.parse(readFileSync(new URL(path, base), 'utf8'))
const bank = read('test-elo/bank.json')
const names = ['Táctica', 'Planes', 'Visión']
const minimum = [30, 30, 45]
const levels = [1, 2, 3, 4, 5]
const positions = new Set()
const ids = new Set()
const uci = move => move.from + move.to + (move.promotion ?? '')

// El primer movimiento de cada problema de Lichess prepara la posición del reto.
const puzzles = new Map()
for (const file of readdirSync(new URL('data/', base)).filter(f => f.endsWith('.json'))) {
  for (const puzzle of read('data/' + file)) puzzles.set(puzzle.PuzzleId, puzzle)
}

function checkTactic({ id, rating, fen, line }) {
  assert(puzzles.has(id), 'No se encuentra el problema de origen ' + id)
  assert(!ids.has(id), 'Problema repetido ' + id)
  ids.add(id)
  const source = puzzles.get(id)
  const [setup, ...solution] = source.Moves.split(' ')
  const board = new Chess(source.FEN)
  board.move(setup)
  assert.equal(board.fen(), fen, 'Posición distinta de la fuente')
  assert.equal(rating, source.Rating, 'Dificultad distinta de la fuente')
  assert.deepEqual(line.map(uci), solution, 'La solución difiere del problema original')
}

function play(board, move) {
  const actual = board.move({ from: move.from, to: move.to, promotion: move.promotion })
  for (const key of ['piece', 'color', 'captured', 'promotion', 'san']) {
    assert.equal(move[key], actual[key], uci(move) + ' tiene un valor incorrecto en ' + key)
  }
  assert.equal(move.after, board.fen().split(' ')[0], 'Tablero incorrecto después de ' + actual.san)
}

function checkChoices({ moves, fen, line }) {
  assert.equal(moves.length, 4)
  assert.equal(new Set(moves.map(uci)).size, 4, 'Opciones repetidas')
  assert.deepEqual(moves[0], line[0], 'La primera opción debe iniciar la solución')
  // Cada opción se previsualiza desde la posición inicial, nunca desde la anterior.
  for (const move of moves) play(new Chess(fen), move)
}

const pieceNames = { n: 'caballo', b: 'alfil', r: 'torre', q: 'dama' }

function checkVision({ level, cells, line, question, prepare }, board) {
  assert(prepare?.trim(), 'Falta la instrucción de memoria')
  assert.equal(cells.length, 4)
  assert.equal(new Set(cells).size, 4, 'Casillas repetidas')
  assert(cells.every(cell => SQUARES.includes(cell)), 'Casilla fuera del tablero')
  assert.equal(line.length, [0, 0, 1, 1, 3][level - 1], 'Secuencia de memoria incorrecta')

  if (level <= 2) {
    const target = board.get(cells[0])
    assert(target && question.includes(pieceNames[target.type]), 'Pieza de memoria equivocada')
    assert.match(question, target.color === 'w' ? /blanc[oa]/ : /negr[oa]/)
    assert.deepEqual(board.findPiece(target), [cells[0]], 'La pieza buscada debe ser única')
    for (const cell of cells.slice(1)) {
      assert.equal(board.get(cell)?.color, level === 1 ? undefined : target.color)
    }
    return
  }

  // En el nivel 5 hay que imaginar dos jugadas antes de buscar la captura.
  if (level === 5) {
    for (const move of line.slice(0, 2)) {
      assert(!move.captured && question.includes(move.to) && question.includes(pieceNames[move.piece]))
      board.move(move)
    }
    assert.equal(line[2].from, line[0].to, 'Debe volver a mover la misma pieza')
  }
  const last = line.at(-1)
  const piece = board.get(last.from)
  assert(question.includes(pieceNames[piece.type]), 'La pregunta indica otra pieza')
  assert.deepEqual(board.findPiece(piece), [last.from], 'Pieza de partida ambigua')
  assert.equal(last.to, cells[0], 'El destino de la solución no es la primera opción')
  for (const cell of cells) assert.equal(board.get(cell)?.color, level === 3 ? undefined : 'b')
  const legal = board.moves({ square: last.from, verbose: true })
  const valid = legal.filter(move => level === 3 ? cells.includes(move.to) : move.captured)
  assert.deepEqual(valid.map(move => move.to), [cells[0]], 'Destino ambiguo o imposible')
}

assert.equal(bank.length, names.length)
for (const [area, rows] of bank.entries()) {
  assert(rows.length >= minimum[area], 'Banco incompleto en ' + names[area])
  const counts = levels.map(level => rows.filter(row => row.level === level).length)
  // Se reserva variedad por nivel para las rutas adaptativas y los reintentos.
  assert(counts.every(count => count >= 5), 'Faltan retos por nivel en ' + names[area])
  for (const [index, row] of rows.entries()) {
    try {
      const { level, fen, line } = row
      assert(levels.includes(level), 'Nivel incorrecto')
      for (const field of ['question', 'hint', 'why']) assert(row[field]?.trim(), 'Falta ' + field)
      const validation = validateFen(fen)
      assert(validation.ok, validation.error)
      const board = new Chess(fen)
      assert.equal(board.turn(), 'w')
      assert(!board.isGameOver(), 'La partida ya terminó')
      assert(!board.isAttacked(board.findPiece({ type: 'k', color: 'b' })[0], 'w'), 'Rey negro en jaque')
      const placement = fen.split(' ')[0]
      assert(!positions.has(placement), 'Posición repetida')
      positions.add(placement)
      assert(Array.isArray(line))
      if (area === 0) checkTactic(row)
      if (area === 2) checkVision(row, new Chess(fen))
      else checkChoices(row)
      for (const move of line) play(board, move)
    } catch (error) {
      throw new Error(names[area] + ' #' + (index + 1) + ' · ' + row.question, { cause: error })
    }
  }
  console.log(names[area], rows.length, 'retos por niveles', counts.join(' / '))
}
console.log('Verificadas', positions.size, 'posiciones únicas, opciones y soluciones.')
