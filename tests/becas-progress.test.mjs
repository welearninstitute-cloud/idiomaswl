import assert from 'node:assert/strict'
import test from 'node:test'
import {
  MIN_ATTENDANCE, MIN_SCORE, evaluatePeriod, comparePeriods,
} from '../src/lib/becas/progress.ts'

const pass = String(MIN_SCORE)
const low = String(MIN_SCORE - 1)
const base = {
  taught: '100', attended: String(MIN_ATTENDANCE), excused: '0',
  oral: pass, written: pass, task1: pass, task2: pass,
}
const period = (changes = {}) => evaluatePeriod({ ...base, ...changes })

test('Becas · alcanzar cada mínimo exacto cumple los criterios del periodo', () => {
  const result = period()
  assert.equal(result.status, 'met')
  assert.deepEqual(result.below, [])
  assert.equal(period({ task1: low, task2: String(MIN_SCORE + 1) }).status, 'met')
})

test('Becas · un dato pendiente o ninguna clase computable impide emitir un resultado', () => {
  for (const field of Object.keys(base)) {
    const input = { ...base }
    delete input[field]
    assert.equal(evaluatePeriod(input).status, 'incomplete', field)
    assert.equal(period({ [field]: '' }).status, 'incomplete', field)
  }
  assert.equal(period({ taught: '0', attended: '0' }).status, 'incomplete')
  assert.equal(period({ taught: '8', excused: '8', attended: '0' }).status, 'incomplete')
  assert.equal(period({ oral: '0' }).status, 'recovery')
})

test('Becas · se rechazan notas imposibles y dobles conteos de clases', () => {
  for (const changes of [
    { oral: '-1' }, { written: '101' }, { task1: '5.5' }, { task2: 'abc' },
    { written: low, writtenRetry: '110' }, { oral: low, oralRetry: '-1' },
    { attended: '5.5' }, { excused: '-1' }, { taught: '8', attended: '9' },
    { taught: '8', attended: '6', excused: '3' },
    { taught: '8', attended: '2', excused: '3', madeUp: '4' },
  ]) assert.equal(period(changes).status, 'invalid', JSON.stringify(changes))
})

test('Becas · las ausencias justificadas se excluyen y cada reposición cuenta una sola vez', () => {
  const absence = { attended: String(MIN_ATTENDANCE - 1) }
  assert.equal(period(absence).status, 'recovery')
  assert.equal(period({ taught: '1000', attended: String(10 * MIN_ATTENDANCE - 1) }).status, 'recovery')
  assert.equal(period({ ...absence, madeUp: '1' }).status, 'met')
  assert.equal(period({ taught: '8', excused: '6', attended: '2' }).status, 'met')
  const missed = period({ ...absence, madeUp: '0' })
  assert.equal(missed.status, 'support')
  assert.deepEqual(missed.below, ['attendance'])
})

test('Becas · se evalúa cada componente sin redondear la media de las actividades', () => {
  const high = { attended: '100', oral: '100', written: '100', task1: '100', task2: '100' }
  for (const changes of [{ oral: low }, { written: low }, { task1: low, task2: pass }]) {
    assert.equal(period({ ...high, ...changes }).status, 'recovery')
  }
  const result = period({ ...high, task1: low, task2: pass, classRetry: '0' })
  assert.equal(result.status, 'support')
  assert.deepEqual(result.below, ['classwork'])
  assert.equal(result.metrics.find(metric => metric.key === 'classwork').value, MIN_SCORE - 0.5)
})

test('Becas · una recuperación mejora su componente y no compensa pruebas pendientes', () => {
  const initial = { oral: low, written: low, task1: low, task2: low }
  const partial = { ...initial, oralRetry: '100', classRetry: pass }
  assert.equal(period(partial).status, 'recovery')
  const remaining = period({ ...partial, writtenRetry: '0' })
  assert.equal(remaining.status, 'support')
  assert.deepEqual(remaining.below, ['written'])
  assert.equal(remaining.metrics.find(metric => metric.key === 'oral').value, 100)
  assert.equal(remaining.metrics.find(metric => metric.key === 'written').value, MIN_SCORE - 1)
  assert.equal(period({ ...partial, writtenRetry: pass }).status, 'met')
})

test('Becas · la revisión de dos periodos exige la misma dificultad tras recuperar', () => {
  const oral = { oral: low, oralRetry: low }
  const written = { written: low, writtenRetry: low }
  const first = period(oral)
  const second = period(written)
  const both = period({ ...oral, ...written })
  assert.equal(first.status, 'support')
  assert.equal(second.status, 'support')
  assert.deepEqual(comparePeriods(second, first), [])
  assert.deepEqual(comparePeriods(both, first), ['oral'])
  assert.deepEqual(comparePeriods(second, both), ['written'])
})

test('Becas · sin dos periodos completos con apoyo pendiente no se marca reincidencia', () => {
  const support = period({ written: low, writtenRetry: low })
  assert.deepEqual(comparePeriods(support), [])
  for (const other of [
    period(), period({ oral: '' }), period({ attended: '-1' }), period({ written: low }),
  ]) {
    assert.deepEqual(comparePeriods(support, other), [])
    assert.deepEqual(comparePeriods(other, support), [])
  }
})
