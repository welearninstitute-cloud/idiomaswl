// node --experimental-strip-types --no-warnings --experimental-loader ./tests/ts-paths-loader.mjs --test tests/becas-access.test.mjs
import assert from 'node:assert/strict'
import { randomBytes, randomUUID } from 'node:crypto'
import { registerHooks } from 'node:module'
import test from 'node:test'
import { JOSE_EMAILS, ZHANNA_EMAILS } from '../src/lib/config/admins.ts'
import { prepareFiles, sealRecord } from '../src/lib/becas/store-envelope.server.ts'

// Inject a request context and Auth response. Keep the real admin and reviewer
// checks, route handlers, Supabase queries and document encryption.
const session = 'data:text/javascript,' + encodeURIComponent(`
  let host, user
  export function signIn(value, domain) { user = value; host = domain }
  export const headers = () => new Headers({ host })
  export const cookies = () => ({ get: () => undefined })
  export const createClient = () => ({ auth: { getUser: () => ({ data: { user } }) } })
`)
const hooks = registerHooks({ resolve(name, context, next) {
  if (name === 'next/headers' || name === '@/lib/supabase/server') return { url: session, shortCircuit: true }
  return next(name, context)
} })
const { signIn } = await import(session)
const { GET: list } = await import('../src/app/api/becas/revision/route.ts')
const { GET: read } = await import('../src/app/api/becas/revision/[id]/[key]/route.ts')
const { PATCH, DELETE } = await import('../src/app/api/becas/revision/[id]/route.ts')
hooks.deregister()

test('Becas · solo la identidad verificada designada puede consultar, descargar, editar y borrar', async t => {
  const id = randomUUID()
  const key = randomBytes(32)
  const owner = { email: JOSE_EMAILS[1], id: randomUUID(), email_confirmed_at: new Date().toISOString() }
  const host = 'www.idiomaswl.com'
  const previous = process.env
  t.after(() => { process.env = previous })
  const config = {
    NODE_ENV: 'production', VERCEL: '1', VERCEL_ENV: 'production', BECA_MODE: 'supabase', BECA_PAUSED: '1',
    BECA_REVIEWER_USER_ID: owner.id, BECA_ENCRYPTION_KEY: key.toString('base64'),
    NEXT_PUBLIC_SUPABASE_URL: 'https://db.invalid', SUPABASE_SECRET_KEY: 'sb_secret_test',
  }
  const offline = t.mock.method(globalThis, 'fetch', () => assert.fail('No se debe consultar la base'))
  async function operations(user, settings = {}, domain = host) {
    process.env = { ...config, ...settings }
    signIn(user, domain)
    const url = 'https://' + domain + '/api/becas/revision'
    const context = key => ({ params: Promise.resolve({ id, key }) })
    const body = JSON.stringify({ status: 'En revisión', notes: '' })
    const headers = { host: domain, origin: 'https://' + domain, 'content-length': String(Buffer.byteLength(body)) }
    return Promise.all([
      list(new Request(url)), list(new Request(url + '?count=1')),
      ...slots.map(slot => read(new Request(url + '/' + id + '/' + slot), context(slot))),
      PATCH(new Request(url + '/' + id, { method: 'PATCH', headers, body }), context()),
      DELETE(new Request(url + '/' + id, { method: 'DELETE', headers }), context()),
    ])
  }
  const slots = ['residencia', 'boletin1', 'boletin2']
  const rejected = [
    [null], [{ ...owner, email_confirmed_at: null }], [{ ...owner, email: 'student@example.invalid' }],
    [{ ...owner, email: ZHANNA_EMAILS[0] }], [{ ...owner, id: randomUUID(), email: ZHANNA_EMAILS[0] }],
    ...JOSE_EMAILS.map(email => [{ ...owner, email, id: randomUUID() }]),
    [owner, {}, 'localhost'], [owner, { VERCEL_ENV: 'preview' }],
    [owner, { BECA_MODE: 'local' }], [owner, { BECA_REVIEWER_USER_ID: '' }],
  ]
  for (const scenario of rejected) {
    for (const result of await operations(...scenario)) assert.equal(result.status, 403)
  }
  assert.equal(offline.mock.callCount(), 0)

  // A valid reviewer can work even while intake has no dates. Simulate only
  // the database responses, without loading .env or making network requests.
  const files = slots.map((key, i) => ({ key, label: key, mime: 'application/pdf', bytes: Buffer.alloc(3, i + 1), size: 3 }))
  const record = {
    id, status: 'Nueva', fields: {}, createdAt: new Date().toISOString(), expiresAt: new Date(Date.now() + 86400000).toISOString(),
    documents: files.map(({ key, label, mime, size }) => ({ key, label, mime, size })),
  }
  const documents = prepareFiles(key, record, files)
  const row = { id, revision: randomUUID(), notification: 'pending', payload: sealRecord(key, record) }
  offline.mock.mockImplementation((input, init) => {
    const url = new URL(input)
    assert.equal(url.origin + url.pathname, 'https://db.invalid/rest/v1/becas_escolares')
    if (init.method === 'PATCH' || init.method === 'DELETE') return Response.json([{ id }])
    assert.equal(init.method, 'GET')
    if (url.searchParams.get('id') === 'gt.' + id) return Response.json([])
    const slot = url.searchParams.get('select').split('file:')[1]
    return Response.json([slot ? { ...row, file: documents[slot] } : row])
  })
  const results = await operations(owner)
  for (const response of results) assert.equal(response.status, 200)
  assert.equal((await results[0].json()).applications[0].id, id)
  assert.deepEqual(await results[1].json(), { count: 1 })
  for (const [i, file] of files.entries()) {
    const response = results[2 + i]
    assert.equal(response.headers.get('cache-control'), 'private, no-store')
    assert.match(response.headers.get('content-disposition'), /^attachment;/)
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), file.bytes)
  }
})
