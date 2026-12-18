// Solo ejemplos sintéticos generados en memoria. Ejecutar con node --test scripts/test-elo-pilot.mjs
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import { evaluatePilot } from './evaluate-elo-pilot.mjs'

const header = 'code,pool,reference,games,provisional,baseLow,baseHigh,extraLow,extraHigh'
const complete = 'P1,lichess-rapid,1200,30,0,1000,1400,1300,1500'
const abstains = 'P5,lichess-rapid,1680,30,0,,,,'
const provisional = 'P6,lichess-rapid,1800,32,1,100,2600,200,400'
const sample = [
  header, complete,
  'P2,lichess-rapid,2000,100,0,1300,1900,1800,2200',
  'P3,lichess-rapid,1300,44,0,1300,1500,,',
  'P4,lichess-rapid,1700,96,0,,,1100,1700',
  abstains, provisional,
].join('\n')

test('Compara por separado las fases completas y los pares, sin mezclar abstenciones ni provisionales', () => {
  const r = evaluatePilot(sample)
  assert.equal(r.participants, 6)
  assert.equal(r.excludedProvisional, 1)
  assert.equal(r.eligible, 5)
  assert.deepEqual(r.base, {
    estimates: 3, abstentions: 2, abstentionPct: 40, mae: 500 / 3, bias: -100,
    medianAbsoluteError: 100, within200Pct: 200 / 3, coveragePct: 200 / 3, meanWidth: 400,
  })
  assert.deepEqual(r.extra, { ...r.base, bias: -100 / 3, medianAbsoluteError: 200 })
  assert.equal(r.paired.n, 2)
  assert.deepEqual(r.paired.base, {
    mae: 200, bias: -200, medianAbsoluteError: 200, within200Pct: 50, coveragePct: 50, meanWidth: 500,
  })
  assert.deepEqual(r.paired.extraMinusBase, {
    mae: -100, bias: 300, medianAbsoluteError: -100, within200Pct: 50, coveragePct: 0, meanWidth: -200,
  })
  assert.deepEqual(evaluatePilot('\uFEFF' + sample.replaceAll('\n', '\r\n') + '\r\n'), r)
})

test('No convierte ausencia de datos en error cero', () => {
  const empty = evaluatePilot([header, provisional].join('\n'))
  assert.equal(empty.eligible, 0)
  assert.equal(empty.base.abstentionPct, null)
  const r = evaluatePilot([header, abstains].join('\n'))
  assert.equal(r.base.abstentionPct, 100)
  assert.equal(r.extra.mae, null)
  assert.equal(r.paired.n, 0)
  assert.ok(Object.values(r.paired.extraMinusBase).every(x => x === null))
})

test('Rechaza escalas mezcladas, códigos duplicados, errores de formato y rangos incompletos', () => {
  for (const bad of [
    header, '', 'code\n' + complete, sample + '\n' + complete.replace('P1', 'p1'),
    ...['', complete + ',', complete.replace('P1', 'a@b'), complete.replace('P1', ''),
      complete.replace('lichess-rapid', 'lichess-blitz'), complete.replace('1200', '1e3'),
      complete.replace('1200', '-100'), complete.replace('30,0', '29,0'),
      complete.replace('30,0', '30,2'), complete.replace('1000,1400', '1400,1000'),
      complete.replace('1400', '1401'), complete.replace('1500', '2700'),
      complete.replace('1400', ''), complete.replace('1300', ''), complete.replace('1000', '0'),
    ].map(row => header + '\n' + row),
  ]) assert.throws(() => evaluatePilot(bad), /Fila/)
})

test('La CLI admite entrada estándar y nunca imprime códigos individuales', () => {
  const file = fileURLToPath(new URL('./evaluate-elo-pilot.mjs', import.meta.url))
  const run = input => spawnSync(process.execPath, [file, '-'], { input, encoding: 'utf8' })
  const ok = run(sample)
  assert.equal(ok.status, 0)
  assert.equal(JSON.parse(ok.stdout).base.mae, 166.67)
  assert.doesNotMatch(ok.stdout, /P[1-6]/)
  const bad = run(sample + '\n' + complete)
  assert.equal(bad.status, 1)
  assert.equal(bad.stdout, '')
  assert.match(bad.stderr, /Fila 8/)
  assert.doesNotMatch(bad.stderr, /P1/)
})

test('Los rangos de la versión multilingüe admiten pasos de 50 con los mismos límites', () => {
  const r = evaluatePilot([header, 'X,lichess-rapid,1800,30,0,1550,2050,1600,2000'].join('\n'))
  assert.equal(r.base.meanWidth, 500)
  assert.equal(r.paired.base.mae, 0)
  assert.throws(() => evaluatePilot([header, 'X,lichess-rapid,1800,30,0,50,2050,,'].join('\n')), /Fila/)
})
