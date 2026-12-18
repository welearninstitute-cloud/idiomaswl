// Solo ejemplos sintéticos generados en memoria. Ejecutar con node --test scripts/test-elo-pilot.mjs
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import { evaluatePilot } from './evaluate-elo-pilot.mjs'

function run(input) {
  const file = fileURLToPath(new URL('./evaluate-elo-pilot.mjs', import.meta.url))
  return spawnSync(process.execPath, [file, '-'], { input, encoding: 'utf8' })
}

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

const adaptiveHeader = 'code,pool,reference,games,provisional,challenges,middle,low,high'
const adaptiveAbstention = 'Q5,lichess-rapid,935,30,0,14,,,'
const adaptiveProvisional = 'Q6,lichess-rapid,1500,84,1,20,1400,1200,1600'
const adaptiveSample = [
  adaptiveHeader,
  'Q1,lichess-rapid,400,30,0,14,200,100,400',
  'Q2,lichess-rapid,1300,51,0,20,1600,1400,1800',
  'Q3,lichess-rapid,1800,84,0,30,1800,1550,2050',
  'Q4,lichess-rapid,2300,80,0,40,2500,2300,2600',
  adaptiveAbstention, adaptiveProvisional,
].join('\n')

test('La prueba adaptativa usa el centro mostrado aunque el rango esté recortado y desglosa por duración', () => {
  const r = evaluatePilot(adaptiveSample)
  assert.equal(r.pool, 'lichess-rapid')
  assert.equal(r.participants, 6)
  assert.equal(r.excludedProvisional, 1)
  assert.equal(r.eligible, 5)
  assert.deepEqual(r.overall, {
    estimates: 4, abstentions: 1, abstentionPct: 20, mae: 175, bias: 75,
    medianAbsoluteError: 200, within200Pct: 75, coveragePct: 75, meanWidth: 375,
  })
  assert.deepEqual(r.byChallenges[14], {
    eligible: 2, estimates: 1, abstentions: 1, abstentionPct: 50, mae: 200, bias: -200,
    medianAbsoluteError: 200, within200Pct: 100, coveragePct: 100, meanWidth: 300,
  })
  assert.equal(r.byChallenges[20].eligible, 1)
  assert.equal(r.byChallenges[20].coveragePct, 0)
  assert.equal(r.byChallenges[30].mae, 0)
  assert.equal(r.byChallenges[40].bias, 200)
  assert.equal(r.byChallenges[40].coveragePct, 100)
  assert.deepEqual(evaluatePilot('\uFEFF' + adaptiveSample.replaceAll('\n', '\r\n') + '\r\n'), r)
})

test('Distingue un grupo adaptativo vacío de uno sin estimaciones', () => {
  const r = evaluatePilot([adaptiveHeader, adaptiveAbstention, adaptiveProvisional].join('\n'))
  assert.equal(r.overall.abstentionPct, 100)
  assert.equal(r.overall.bias, null)
  assert.equal(r.byChallenges[14].eligible, 1)
  assert.equal(r.byChallenges[14].abstentionPct, 100)
  assert.equal(r.byChallenges[14].mae, null)
  assert.equal(r.byChallenges[20].eligible, 0)
  assert.equal(r.byChallenges[20].abstentionPct, null)
  assert.equal(r.byChallenges[40].coveragePct, null)
  const empty = evaluatePilot([adaptiveHeader, adaptiveProvisional].join('\n'))
  assert.equal(empty.eligible, 0)
  assert.equal(empty.overall.abstentionPct, null)
  assert.equal(empty.overall.mae, null)
})

test('Rechaza duraciones no válidas, cifras incompletas y mezclas de versiones o escalas', () => {
  for (const row of [
    complete, adaptiveProvisional.replace('20,1400', '15,1400'),
    adaptiveAbstention.replace('lichess-rapid', 'lichess-blitz'),
    adaptiveAbstention.replace('30,0', '29,0'),
    ...['10,,,', '020,,,', '40,1200,,', '40,,1000,1400', '40,1200,,1400', '40,1200,1000,',
      '14,1250,1000,1400', '20,1e3,750,1250', '20,1400,900,1300', '30,1000,1100,1500',
      '40,2500,2300,2700', '30,1700,1490,1900', '30,1700,1900,1500',
    ].map(result => 'QZ,lichess-rapid,1440,48,0,' + result),
  ]) assert.throws(() => evaluatePilot(adaptiveHeader + '\n' + row), /Fila 2/)
  assert.throws(() => evaluatePilot(adaptiveSample + '\n' + adaptiveAbstention.replace('Q5', 'q5')), /duplicado/)
})

test('La CLI adaptativa imprime solo agregados y oculta códigos incluso al fallar', () => {
  const ok = run(adaptiveSample)
  assert.equal(ok.status, 0)
  assert.deepEqual(JSON.parse(ok.stdout), evaluatePilot(adaptiveSample))
  assert.doesNotMatch(ok.stdout, /Q[1-6]/)
  const bad = run(adaptiveSample + '\n' + adaptiveProvisional)
  assert.equal(bad.status, 1)
  assert.equal(bad.stdout, '')
  assert.match(bad.stderr, /Fila 8/)
  assert.doesNotMatch(bad.stderr, /Q6/)
})
