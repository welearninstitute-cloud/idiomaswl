// Uso local: node scripts/evaluate-elo-pilot.mjs /ruta/fuera/del/repositorio/piloto.csv
// Evalúa rangos ya emitidos. No ajusta el modelo, escribe archivos ni imprime filas.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const HEADER = 'code,pool,reference,games,provisional,baseLow,baseHigh,extraLow,extraHigh'
const ADAPTIVE_HEADER = 'code,pool,reference,games,provisional,challenges,middle,low,high'
const LENGTHS = ['14', '20', '30', '40']
const POOL = 'lichess-rapid'
const help = `Uso
  node scripts/evaluate-elo-pilot.mjs /ruta/local/piloto.csv
  node scripts/evaluate-elo-pilot.mjs - < /ruta/local/piloto.csv

Usa una muestra independiente, con un intento completo por persona y una sola
versión por archivo. Guarda el CSV fuera del repositorio. Encabezados exactos,
sin comillas. No incluyas nombres ni usuarios. Usa un código aleatorio único.

Prueba adaptativa (v4 o v5, en archivos separados)
${ADAPTIVE_HEADER}

challenges es la cantidad final de retos (14, 20, 30 o 40). Cada variante
completa cuenta como un reto. Copia en middle la estimación mostrada,
en centenas, y en low y high los extremos. Si solo se mostró un perfil, deja
los tres campos vacíos. Un intento abandonado no es una abstención.
overall resume la muestra. byChallenges desglosa según la duración final.
Cada grupo puede reunir niveles distintos. Los resultados por duración son
descriptivos y no miden el efecto de alargar el mismo intento.

Prueba anterior con controles
${HEADER}

Incluye solo sesiones que completaron los 15 retos y los 6 controles sin los
mates opcionales. Copia los dos extremos de cada fase. Déjalos en blanco solo
si el juego se abstuvo en esa fase. base y extra describen cada fase. paired
compara solo personas con ambos rangos. extraMinusBase resta la base a los
resultados con controles. Los cambios de porcentajes se dan en puntos porcentuales.

En ambos formatos
pool debe ser lichess-rapid. reference es la puntuación vigente de rápidas.
games indica el número de partidas puntuadas de ese ritmo, al menos 30.
provisional vale 0 o 1. Las filas provisionales se cuentan y se excluyen.
Los extremos son múltiplos de 50 de 100 a 2600. La cobertura incluye ambos.
La abstención usa todas las personas elegibles de cada grupo. Las demás métricas
usan solo las que recibieron una estimación. El error es la cifra mostrada en v4 o v5
(o el centro del intervalo en la versión anterior) menos la referencia.
bias es la media de ese error. mae y medianAbsoluteError usan su valor absoluto.
Las métricas sin observaciones valen null.`

function check(ok, line, message) {
  if (!ok) throw new Error(`Fila ${line}. ${message}`)
}

function positiveInt(text) {
  return /^[1-9]\d*$/.test(text) && Number.isSafeInteger(Number(text))
}

function interval(low, high, line, phase) {
  if (!low && !high) return null
  check(positiveInt(low) && positiveInt(high), line, `Revisa los dos extremos de ${phase}.`)
  const lo = Number(low)
  const hi = Number(high)
  check(lo >= 100 && lo < hi && lo % 50 === 0 && hi % 50 === 0 && hi <= 2600,
    line, `El rango de ${phase} debe estar en múltiplos de 50 de 100 a 2600, de menor a mayor.`)
  return { lo, hi }
}

function metrics(observations) {
  const n = observations.length
  const mean = fn => n ? observations.reduce((sum, item) => sum + fn(item), 0) / n : null
  const absolute = observations.map(item => Math.abs(item.error)).sort((a, b) => a - b)
  const mid = Math.floor(n / 2)
  return {
    mae: mean(item => Math.abs(item.error)),
    bias: mean(item => item.error),
    medianAbsoluteError: n ? (absolute[mid] + absolute[Math.floor((n - 1) / 2)]) / 2 : null,
    within200Pct: mean(item => Math.abs(item.error) <= 200 ? 100 : 0),
    coveragePct: mean(item => item.covered ? 100 : 0),
    meanWidth: mean(item => item.width),
  }
}

// El recorte del intervalo a 100–2600 puede desplazar su punto medio.
// Solo la versión anterior necesita reconstruirlo a partir de los extremos.
function observation({ lo, hi }, reference, middle = (lo + hi) / 2) {
  return { error: middle - reference, covered: lo <= reference && reference <= hi, width: hi - lo }
}

function phase(sample, eligible) {
  const abstentions = eligible - sample.length
  return {
    estimates: sample.length,
    abstentions,
    abstentionPct: eligible ? 100 * abstentions / eligible : null,
    ...metrics(sample),
  }
}

function adaptiveObservation(middle, low, high, reference, line) {
  const range = interval(low, high, line, 'la prueba adaptativa')
  if (!range && !middle) return null
  const estimate = Number(middle)
  check(range && positiveInt(middle) && estimate % 100 === 0 && range.lo <= estimate && estimate <= range.hi,
    line, 'La estimación debe estar en centenas dentro del rango. Para una abstención deja vacíos los tres campos.')
  return observation(range, reference, estimate)
}

export function evaluatePilot(csv) {
  const lines = csv.replace(/^\uFEFF/, '').replace(/\r?\n$/, '').split(/\r?\n/)
  const adaptive = lines[0] === ADAPTIVE_HEADER
  check(adaptive || lines[0] === HEADER, 1, 'Encabezado incorrecto. Consulta --help.')
  check(lines.length > 1, 2, 'Se requiere al menos una observación.')
  const codes = new Set()
  const byLength = new Map(LENGTHS.map(length => [length, []]))
  const base = [], extra = [], pairedBase = [], pairedExtra = []
  let provisionalCount = 0
  for (let i = 1; i < lines.length; i++) {
    const line = i + 1
    const fields = lines[i].split(',')
    check(fields.length === 9, line, 'Se esperaban nueve campos.')
    const [code, pool, reference, games, provisional, ...result] = fields
    check(/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(code), line, 'Código inválido.')
    const key = code.toUpperCase()
    check(!codes.has(key), line, 'Código duplicado.')
    codes.add(key)
    check(pool === POOL, line, 'La escala debe ser lichess-rapid.')
    check(positiveInt(reference) && Number(reference) < 10000, line, 'Referencia inválida.')
    check(positiveInt(games) && Number(games) >= 30, line, 'Se requieren al menos 30 partidas de rápidas.')
    check(provisional === '0' || provisional === '1', line, 'El indicador provisional debe ser 0 o 1.')
    if (provisional === '1') provisionalCount++
    if (adaptive) {
      const [challenges, middle, low, high] = result
      check(byLength.has(challenges), line, 'Se esperaban 14, 20, 30 o 40 retos.')
      const attempt = adaptiveObservation(middle, low, high, Number(reference), line)
      if (provisional === '0') byLength.get(challenges).push(attempt)
      continue
    }
    const [baseLow, baseHigh, extraLow, extraHigh] = result
    const b = interval(baseLow, baseHigh, line, 'base')
    const e = interval(extraLow, extraHigh, line, 'extra')
    if (provisional === '1') continue
    const first = b && observation(b, Number(reference))
    const second = e && observation(e, Number(reference))
    if (first) base.push(first)
    if (second) extra.push(second)
    if (first && second) {
      pairedBase.push(first)
      pairedExtra.push(second)
    }
  }

  const eligible = codes.size - provisionalCount
  const totals = { pool: POOL, participants: codes.size, excludedProvisional: provisionalCount, eligible }
  if (adaptive) {
    const attempts = [...byLength.values()].flat()
    const byChallenges = Object.fromEntries([...byLength].map(([length, group]) => [
      length, { eligible: group.length, ...phase(group.filter(Boolean), group.length) },
    ]))
    return { ...totals, overall: phase(attempts.filter(Boolean), eligible), byChallenges }
  }

  const n = pairedBase.length
  const before = metrics(pairedBase)
  const after = metrics(pairedExtra)
  const delta = Object.fromEntries(Object.keys(before).map(k => [k, n ? after[k] - before[k] : null]))
  return {
    ...totals,
    base: phase(base, eligible), extra: phase(extra, eligible),
    paired: { n, base: before, extra: after, extraMinusBase: delta },
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2)
  if (args.length !== 1 || args[0] === '--help') {
    console.log(help)
    if (args.length !== 1) process.exitCode = 1
  } else {
    try {
      const report = evaluatePilot(readFileSync(args[0] === '-' ? 0 : args[0], 'utf8'))
      const round = (_, value) => typeof value === 'number' ? Number(value.toFixed(2)) : value
      console.log(JSON.stringify(report, round, 2))
    } catch (error) {
      console.error(error.code ? 'No se pudo leer el CSV local.' : error.message)
      process.exitCode = 1
    }
  }
}
