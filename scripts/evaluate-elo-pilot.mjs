// Uso local: node scripts/evaluate-elo-pilot.mjs /ruta/fuera/del/repositorio/piloto.csv
// Evalúa rangos ya emitidos. No ajusta el modelo, escribe archivos ni imprime filas.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const HEADER = 'code,pool,reference,games,provisional,baseLow,baseHigh,extraLow,extraHigh'
const POOL = 'lichess-rapid'
const help = `Uso
  node scripts/evaluate-elo-pilot.mjs /ruta/local/piloto.csv
  node scripts/evaluate-elo-pilot.mjs - < /ruta/local/piloto.csv

Usa una muestra independiente, con un intento por persona. Incluye solo sesiones
que completaron los 15 retos y los 6 controles de la misma versión del juego.
Para aislar el cambio, no añadas los mates opcionales durante este piloto.
Guarda el CSV fuera del repositorio. Encabezado exacto, sin comillas
${HEADER}

Usa un código aleatorio distinto por participante, sin nombres ni usuarios.
pool debe ser lichess-rapid. reference es la puntuación vigente de rápidas.
games indica el número de partidas puntuadas de ese ritmo, al menos 30.
provisional vale 0 o 1. Las filas provisionales se cuentan y se excluyen.
Copia ambos extremos de cada fase en múltiplos de 50 de 100 a 2600. Deja ambos en blanco solo
si el juego se abstuvo de mostrar un rango. Si faltó completar una fase,
no incluyas el intento en este piloto pareado.

base y extra describen cada fase. La abstención usa todas las personas elegibles.
Los demás cálculos usan las que recibieron un intervalo en la fase correspondiente.
El error firmado es el centro del intervalo menos la referencia. MAE y mediana
usan su valor absoluto. La cobertura incluye ambos extremos. En paired se comparan
solo personas con ambos rangos. extraMinusBase resta la base a los resultados
con controles. Un MAE menor mejora la precisión. Los cambios de porcentajes
se expresan en puntos porcentuales. Las métricas sin observaciones valen null.`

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

function observation({ lo, hi }, reference) {
  return { error: (lo + hi) / 2 - reference, covered: lo <= reference && reference <= hi, width: hi - lo }
}

export function evaluatePilot(csv) {
  const lines = csv.replace(/^\uFEFF/, '').replace(/\r?\n$/, '').split(/\r?\n/)
  check(lines[0] === HEADER, 1, 'Encabezado incorrecto. Consulta --help.')
  check(lines.length > 1, 2, 'Se requiere al menos una observación.')
  const codes = new Set()
  const base = [], extra = [], pairedBase = [], pairedExtra = []
  let provisionalCount = 0
  for (let i = 1; i < lines.length; i++) {
    const line = i + 1
    const fields = lines[i].split(',')
    check(fields.length === 9, line, 'Se esperaban nueve campos.')
    const [code, pool, reference, games, provisional, baseLow, baseHigh, extraLow, extraHigh] = fields
    check(/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(code), line, 'Código inválido.')
    const key = code.toUpperCase()
    check(!codes.has(key), line, 'Código duplicado.')
    codes.add(key)
    check(pool === POOL, line, 'La escala debe ser lichess-rapid.')
    check(positiveInt(reference) && Number(reference) < 10000, line, 'Referencia inválida.')
    check(positiveInt(games) && Number(games) >= 30, line, 'Se requieren al menos 30 partidas de rápidas.')
    check(provisional === '0' || provisional === '1', line, 'El indicador provisional debe ser 0 o 1.')
    const b = interval(baseLow, baseHigh, line, 'base')
    const e = interval(extraLow, extraHigh, line, 'extra')
    if (provisional === '1') {
      provisionalCount++
      continue
    }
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
  function phase(sample) {
    const abstentions = eligible - sample.length
    return {
      estimates: sample.length,
      abstentions,
      abstentionPct: eligible ? 100 * abstentions / eligible : null,
      ...metrics(sample),
    }
  }
  const n = pairedBase.length
  const before = metrics(pairedBase)
  const after = metrics(pairedExtra)
  const delta = Object.fromEntries(Object.keys(before).map(k => [k, n ? after[k] - before[k] : null]))
  return {
    pool: POOL, participants: codes.size, excludedProvisional: provisionalCount, eligible,
    base: phase(base), extra: phase(extra),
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
