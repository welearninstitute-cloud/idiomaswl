import test from 'node:test'
import assert from 'node:assert/strict'
import { randomBytes, randomUUID } from 'node:crypto'
import { JOSE_EMAILS, ZHANNA_EMAILS } from '../src/lib/config/admins.ts'
import { intake, intakeChecks, isScholarshipReviewer, policyStatus, storageMode } from '../src/lib/becas/config.server.ts'
import { CONSENTS, LEGAL_VERSION, RETENTION_DAYS } from '../src/lib/becas/legal.ts'
import { noticeFor } from '../src/lib/becas/notice.server.ts'
import { CYCLE } from '../src/lib/becas/program.ts'

const opens = '2027-01-06T15:00:00-05:00'
const closes = '2027-01-20T18:00:00-05:00'
function configure(t) {
  const original = process.env
  t.after(() => { process.env = original })
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse(opens) })
  t.mock.method(globalThis, 'fetch', async () => assert.fail('Revisión sin red'))
  process.env = {
    VERCEL: '1', VERCEL_ENV: 'production', NODE_ENV: 'production', BECA_MODE: 'supabase',
    NEXT_PUBLIC_SUPABASE_URL: 'https://proyecto.invalid',
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test', SUPABASE_SECRET_KEY: 'sb_secret_test',
    BECA_REVIEWER_USER_ID: randomUUID(), BECA_ENCRYPTION_KEY: randomBytes(32).toString('base64'),
    BECA_NOTIFY_FROM: 'WeLearn <aviso@example.invalid>', BECA_NOTIFY_TO: 'bandeja@example.invalid',
    RESEND_API_KEY: 'test-send', CRON_SECRET: randomBytes(20).toString('hex'),
    BECA_APPROVED_VERSION: LEGAL_VERSION, BECA_POLICY_EFFECTIVE_ON: '2027-01-06',
    BECA_OPENS_AT: opens, BECA_CLOSES_AT: closes,
  }
}

test('Becas · apertura con versión exacta y vigencia colombiana, independiente del calendario de clases', t => {
  configure(t)
  assert.ok(Object.values(intakeChecks().checks).every(Boolean))
  assert.equal(intake().open, true)
  assert.match(intake().dates, /Postulaciones del 6 de enero de 2027/)
  assert.match(policyStatus(), /vigente desde el 6 de enero de 2027/)
  const first = noticeFor(intake().dates)
  assert.ok(first.policyCopy.includes(CYCLE))
  assert.ok(first.policyCopy.includes(policyStatus()))
  assert.ok(first.policyCopy.includes(LEGAL_VERSION))
  assert.ok(CONSENTS.every(item => first.policyCopy.includes(item.label)))
  assert.equal(RETENTION_DAYS,90)
  assert.doesNotMatch(first.policyCopy, /propuesta aún no|borrador local|ficticios|3 meses|6 meses|tres meses|seis meses/i)
  process.env.BECA_POLICY_EFFECTIVE_ON = '2027-01-04'
  assert.notEqual(noticeFor(intake().dates).policyDigest, first.policyDigest)
  t.mock.timers.setTime(Date.parse(closes))
  assert.equal(intake().open, false, 'El final de la ventana no admite nuevos envíos')
  assert.equal(storageMode(), 'supabase')
  assert.match(policyStatus(), /vigente/)
})

test('Becas · configuración incompleta o inconsistente impide recibir datos', t => {
  configure(t)
  for (const [key, bad] of [
    ['VERCEL_ENV','preview'],['VERCEL',''],['NODE_ENV','development'],['BECA_MODE','local'],
    ['BECA_APPROVED_VERSION','becas-2026-12-22-borrador-7'],['BECA_APPROVED_VERSION',''],
    ['BECA_POLICY_EFFECTIVE_ON','2027-01-07'],['BECA_POLICY_EFFECTIVE_ON','2026-02-30'],
    ['BECA_OPENS_AT','2027-01-06T10:00:00'],['BECA_CLOSES_AT','2027-02-31T00:00:00Z'],
    ['BECA_CLOSES_AT',opens],['BECA_CLOSES_AT',''],['BECA_PAUSED','1'],
    ['BECA_REVIEWER_USER_ID',''],['BECA_REVIEWER_USER_ID','correo@example.invalid'],
    ['NEXT_PUBLIC_SUPABASE_URL','http://localhost'], ['NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY','sb_secret_private'],
    ['SUPABASE_SECRET_KEY',''],['CRON_SECRET',''],['BECA_ENCRYPTION_KEY','clave-inválida'],['BECA_NOTIFY_TO',''],
  ]) {
    const before = process.env
    process.env = { ...before, [key]: bad }
    assert.equal(intake().open, false, key)
    process.env = before
  }
  t.mock.timers.setTime(Date.parse(opens) - 1)
  assert.equal(intake().open, false)
})

test('Becas · solo el usuario propietario individual puede revisar, aun durante una pausa', t => {
  configure(t)
  const id = process.env.BECA_REVIEWER_USER_ID
  process.env.BECA_PAUSED = '1'
  const owner = { id, email: JOSE_EMAILS[0] }
  assert.ok(isScholarshipReviewer(owner))
  for (const email of JOSE_EMAILS) assert.ok(!isScholarshipReviewer({ id:randomUUID(), email }))
  for (const email of [...ZHANNA_EMAILS, 'usuario@example.invalid']) assert.ok(!isScholarshipReviewer({ id, email }))
  delete process.env.BECA_APPROVED_VERSION
  assert.ok(isScholarshipReviewer(owner), 'La revisión anterior continúa aunque la nueva política siga sin aprobar')
  delete process.env.BECA_REVIEWER_USER_ID
  assert.ok(!isScholarshipReviewer(owner))
})
