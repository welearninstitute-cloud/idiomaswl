import test from 'node:test'
import assert from 'node:assert/strict'
import { reviewed } from '../src/lib/becas/store-envelope.server.ts'
import { colombiaDay, nextExpiry } from '../src/lib/becas/review.ts'
import { InvalidApplication } from '../src/lib/becas/validate.ts'
import { example } from '../src/app/becas/postulacion/example.ts'

const authorization = { guardianName: example.guardianName, studentName: example.studentName, relationship: example.relationship }
const createdAt = '2024-01-15T00:00:00.000Z'
const record = { fields: example, authorization, createdAt, status: 'Nueva', notes: '', expiresAt: '2024-04-14T00:00:00.000Z' }
const review = { status: 'En revisión', notes: 'Revisión de ejemplo' }

test('Becas · solo una declaración explícita del revisor permite corregir identificadores personales', () => {
  for (const correction of [{ studentName: 'Daniela Ejemplo A' }, { guardianName: 'Ejemplo B' }, { relationship: 'Padre' }]) {
    const fields = { ...example, ...correction }
    for (const value of [undefined, false, 1, 'true']) {
      assert.throws(() => reviewed(record, { ...review, fields, sameIdentityConfirmed: value }), InvalidApplication)
    }
    const updated = reviewed(record, { ...review, fields, sameIdentityConfirmed: true, authorization: {}, expiresAt: '2099-01-01' })
    assert.ok(updated.identityVerifiedAt)
    assert.equal(updated.sameIdentityConfirmed, undefined)
    assert.deepEqual(updated.authorization, authorization)
    assert.equal(updated.expiresAt, record.expiresAt)
    assert.throws(() => reviewed(updated, { ...review, fields: example }), InvalidApplication)
  }
  const other = reviewed(record, { ...review, fields: { ...example, municipality: 'Municipio de ejemplo' } })
  assert.equal(other.identityVerifiedAt, undefined)
})

test('Becas · la marca de reclamo conserva la fecha de Colombia y sobrevive a una revisión normal', () => {
  const claim = { receivedOn: '2024-01-14', reason: 'Rectificación del grado' }
  assert.equal(colombiaDay(Date.parse(createdAt)), claim.receivedOn)
  for (const bad of [{ reason: '' }, { reason: 'x'.repeat(201) }, { receivedOn: '2024-01-13' },
    { receivedOn: '2024-02-31' }, { receivedOn: '2099-01-15' }, { receivedOn: createdAt }]) {
    assert.throws(() => reviewed(record, { ...review, privacyClaim: { ...claim, ...bad } }), InvalidApplication)
  }
  const marked = reviewed(record, { ...review, privacyClaim: { ...claim, extra: 'no conservar' } })
  const closed = reviewed(marked, { ...review, status: 'Cerrada' })
  assert.deepEqual(closed.privacyClaim, claim)
  const resolved = reviewed(closed, { ...review, status: 'Cerrada', privacyClaim: null })
  assert.ok(!('privacyClaim' in resolved))
  assert.equal(resolved.status, 'Cerrada')
  assert.equal(resolved.expiresAt, record.expiresAt)
})

test('Becas · la bandeja programa el próximo vencimiento sin desbordar el temporizador', () => {
  const now = Date.parse(createdAt)
  const first = { expiresAt: new Date(now + 5000).toISOString() }
  assert.equal(nextExpiry([record], now), 2_147_483_647)
  assert.equal(nextExpiry([record, first], now), 5000)
  assert.equal(nextExpiry([first], now + 5000), 0)
  assert.equal(nextExpiry([first], now + 8000), 0)
  assert.equal(nextExpiry([{ expiresAt: 'fecha inválida' }], now), 0)
})
