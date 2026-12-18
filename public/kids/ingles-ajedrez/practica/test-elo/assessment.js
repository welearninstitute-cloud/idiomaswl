// Dos escalas distintas. Las bandas son referencias de diseño de WeLearn.
// Los ratings de los problemas solo sirven para ordenarlos dentro del banco.
function eloBand(rating) {
  return Math.max(0, Math.min(7, Math.floor((rating - 450) / 250)))
}

function measureElo(rounds, extra = [], mates = []) {
  const bands = [550, 900, 1200, 1500, 1850]
  const openBands = [550, 800, 1050, 1300, 1550, 1800, 2050, 2300]
  const weights = [0.5, 0.4, 0.1]
  const groups = [[], [], []]
  for (const {p, skill, answer, hit, repeated, difficulty} of rounds) {
    if (!answer || answer.help || repeated) continue
    // One independent observation for the entire variation, including a miss
    // on its last move. Count alternative final mates as valid guesses.
    const guess = difficulty == null ? 0.25 :
      p.legal.reduce((prob, moves) => prob / moves.length, Math.max(1, p.mates.length))
    groups[skill].push({difficulty: difficulty ?? bands[p.level - 1], hit, guess})
  }
  // No recalcular a mitad de la prueba libre. Retirarse tras una racha buena
  // no debe mejorar el resultado. Cada variante completa vale un único intento.
  if (extra.length === 6 && extra.every(r => r.answer)) {
    for (const {p, hit} of extra) {
      const guess = p.legal.reduce((probability, moves) => probability / moves.length, 1)
      groups[0].push({difficulty: openBands[eloBand(p.rating)], hit, guess})
    }
  }
  // Se puntúa la secuencia entera, nunca su etiqueta ni las aperturas.
  if (mates.length === 3 && mates.every(r => r.answer)) {
    for (const {p, hit} of mates) {
      const guess = p.legal.reduce((prob, moves) => prob / moves.length, Math.max(1, p.mates.length))
      groups[0].push({difficulty: [650, 1000, 1350, 1700, 2050][p.depth - 1], hit, guess})
    }
  }
  const counts = groups.map(items => items.length)
  const n = counts.reduce((sum, x) => sum + x, 0)
  const skip = reason => ({n, counts, range: null, reason})
  if (n < 9 || counts[0] < 3 || counts[1] < 3 || counts[2] < 2) return skip('few')

  // Calcular las tres distribuciones por separado evita que un solo error
  // desplace las tres habilidades a la vez cuando el perfil es desigual.
  function profile(items) {
    let mass = 0, sum = 0, square = 0
    for (let x = 100; x <= 2600; x += 25) {
      let w = Math.exp(-0.5 * ((x - 1050) / 650) ** 2)
      for (const item of items) {
        const p = item.guess + (0.97 - item.guess) / (1 + 10 ** ((item.difficulty - x) / 500))
        w *= item.hit ? p : 1 - p
      }
      mass += w
      sum += w * x
      square += w * x * x
    }
    const mean = sum / mass
    return {mean, variance: square / mass - mean * mean}
  }
  const parts = groups.map(profile)
  if (Math.abs(parts[0].mean - parts[1].mean) > 800) return skip('split')
  // El azar por sí solo puede explicar un resultado muy bajo con cuatro opciones.
  const decisionHits = groups[0].concat(groups[1]).filter(item => item.hit).length
  // Barrera conservadora sobre las oportunidades observadas. No es un
  // contraste de significación para la selección adaptativa de problemas.
  const chance = [1]
  for (const {guess} of groups[0].concat(groups[1])) {
    for (let i = chance.length; i >= 0; i--) {
      chance[i] = (chance[i] || 0) * (1 - guess) + (chance[i - 1] || 0) * guess
    }
  }
  if (chance.slice(decisionHits).reduce((sum, p) => sum + p, 0) >= 0.10) return skip('chance')
  const center = parts.reduce((sum, item, i) => sum + weights[i] * item.mean, 0)
  // El objetivo es la media ponderada de las tres áreas, no una habilidad
  // elegida al azar. Aproximación condicional con perfiles independientes.
  // Su dispersión interna no mide el error frente a ratings de partidas.
  const dispersion = Math.sqrt(parts.reduce((sum, item, i) =>
    sum + weights[i] ** 2 * item.variance, 0))
  const middle = Math.round(center / 100) * 100
  const margin = Math.max(200, Math.ceil((dispersion + Math.abs(center - middle)) / 50) * 50)
  const low = Math.max(100, middle - margin)
  const high = Math.min(2600, middle + margin)
  return {n, counts, middle, margin, range: low + '–' + high, reason: null}
}

// La misma semilla y las mismas respuestas reconstruyen exactamente la ronda.
// Se alternan colores, se priorizan temas distintos y se evitan las posiciones
// del control anterior. El resultado solo sube la dificultad tras una línea completa.
function eloChecks(pool, seed, tacticalHits, answers, avoid = []) {
  let level = Math.max(0, tacticalHits - 1)
  const result = []
  const used = new Set(avoid)
  const topics = new Set()
  for (let i = 0; i < Math.min(answers.length + 1, 6); i++) {
    const side = i % 2 ? 'b' : 'w'
    const available = pool.filter(p => eloBand(p.rating) === level && p.side === side && !used.has(p.id))
    const different = available.filter(p => !topics.has(p.theme))
    const options = different.length ? different : available
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    const p = options[Math.floor((seed / 4294967296) * options.length)]
    if (!p) throw new Error('Faltan posiciones para el control')
    used.add(p.id)
    topics.add(p.theme)
    const answer = answers[i]
    const hit = !!answer && answer.length === p.legal.length &&
      answer.every((move, j) => isEloMove(p, j, move))
    result.push({p, answer, hit, i, level})
    if (hit) level = Math.min(7, level + 1)
  }
  return result
}

function isEloMove(p, j, move) {
  const solution = p.line[j * 2]
  if (!solution || !p.legal[j].includes(move)) return false
  return move === solution.from + solution.to ||
    (j === p.legal.length - 1 && p.mates.includes(move))
}
