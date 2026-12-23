// node --experimental-strip-types --no-warnings --experimental-loader ./tests/ts-paths-loader.mjs --test tests/becas-notification.test.mjs
// Exercise both exported route handlers over HTTP on loopback. No .env file,
// external sockets, persistent records or access to the running demo.
import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { createServer, request } from 'node:http';
import test from 'node:test';
import { GET as maintain } from '../src/app/api/becas/mantenimiento/route.ts';
import { POST as apply } from '../src/app/api/becas/postulaciones/route.ts';
import { example, examples } from '../src/app/becas/postulacion/example.ts';
import { intake } from '../src/lib/becas/config.server.ts';
import { CONSENTS, LEGAL_VERSION } from '../src/lib/becas/legal.ts';
import { noticeFor } from '../src/lib/becas/notice.server.ts';
import { openFile, readRecord } from '../src/lib/becas/store-envelope.server.ts';
import { notificationConfigured, sendApplicationNotice } from '../src/lib/becas/store-notify.server.ts';
import { reference } from '../src/lib/becas/types.ts';

const origin = 'https://www.idiomaswl.com';
const application = '/api/becas/postulaciones';
const maintenance = '/api/becas/mantenimiento';
const hour = 3_600_000;
const from = 'WeLearn <avisos@example.invalid>';
const to = 'inbox@example.invalid';

function configure(t) {
  const previous = process.env;
  const key = randomBytes(32);
  process.env = {
    NODE_ENV: 'production', VERCEL_ENV: 'production', VERCEL: '1', BECA_MODE: 'supabase',
    BECA_ENCRYPTION_KEY: key.toString('base64'), BECA_REVIEWER_USER_ID: randomUUID(),
    NEXT_PUBLIC_SUPABASE_URL: 'https://database.invalid', SUPABASE_SECRET_KEY: 'sb_secret_example_test',
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_example_test',
    BECA_APPROVED_VERSION: LEGAL_VERSION, BECA_POLICY_EFFECTIVE_ON: '2026-01-01',
    BECA_OPENS_AT: '2027-01-02T00:00:00-05:00', BECA_CLOSES_AT: '2027-01-30T00:00:00-05:00',
    BECA_NOTIFY_FROM: from, BECA_NOTIFY_TO: to, RESEND_API_KEY: 'test-send',
    CRON_SECRET: randomUUID(),
  };
  t.after(() => { process.env = previous; });
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse('2027-01-03T12:00:00-05:00') });
  return key;
}

test('Becas · sin un único buzón válido, remitente y clave no se abre ni se envía', async t => {
  configure(t);
  const network = t.mock.method(globalThis, 'fetch', () => { throw Error('network_forbidden'); });
  assert.equal(notificationConfigured(), true);
  assert.equal(intake().open, true, 'La lectura del estado del proveedor es opcional');
  for (const [name, value] of [
    ['BECA_NOTIFY_TO', ''], ['BECA_NOTIFY_TO', to + ',otro@example.invalid'],
    ['BECA_NOTIFY_TO', 'sin-dominio@ejemplo'], ['BECA_NOTIFY_TO', 'nombre <' + to + '>'],
    ['BECA_NOTIFY_FROM', 'sin correo'], ['BECA_NOTIFY_FROM', from + '\r\nCc: otro@example.invalid'],
    ['RESEND_API_KEY', '   '], ['RESEND_API_KEY', 'test-send\n'],
  ]) {
    const previous = process.env[name];
    process.env[name] = value;
    assert.equal(notificationConfigured(), false, name);
    assert.equal(intake().open, false, name);
    await assert.rejects(sendApplicationNotice(randomUUID()), /beca_notification_config/);
    process.env[name] = previous;
  }
  assert.equal(network.mock.callCount(), 0);
});

// A disposable HTTP adapter. The Host and Origin are inputs to sameOrigin(),
// while node:http connects exclusively to 127.0.0.1, with no redirect support.
async function routes(t) {
  const server = createServer(async (req, res) => {
    const input = new Request(origin + req.url, {
      method: req.method, headers: req.headers,
      ...(req.method === 'POST' && { body: req, duplex: 'half' }),
    });
    const result = req.url === application ? await apply(input) : await maintain(input);
    res.writeHead(result.status);
    res.end(Buffer.from(await result.arrayBuffer()));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  async function call(path, form, secret) {
    const headers = { host: new URL(origin).host, origin };
    if (secret) headers.authorization = 'Bearer ' + secret;
    let body;
    if (form) {
      const encoded = new Response(form);
      body = Buffer.from(await encoded.arrayBuffer());
      headers['content-type'] = encoded.headers.get('content-type');
      headers['content-length'] = body.length;
    }
    const req = request({ hostname: '127.0.0.1', port: server.address().port, agent: false,
      path, method: form ? 'POST' : 'GET', headers, signal: AbortSignal.timeout(8_000) });
    req.end(body);
    const [res] = await once(req, 'response');
    let text = '';
    res.setEncoding('utf8');
    for await (const chunk of res) text += chunk;
    return { status: res.statusCode, data: JSON.parse(text) };
  }
  return {
    post: form => call(application, form),
    cron: (secret = process.env.CRON_SECRET) => call(maintenance, null, secret),
  };
}

// Model only the PostgREST statements used by the outbox, including leases.
// Neither the Supabase client nor the Resend integration can reach the network.
function intercept(t) {
  const rows = new Map();
  const accepted = new Map();
  const posts = [];
  const checks = [];
  const failures = [];
  const unexpected = [];
  t.after(() => assert.deepEqual(unexpected, []));
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const { origin, pathname, searchParams: query } = new URL(url);
    if (origin === 'https://api.resend.com') {
      if (init.method === 'POST' && pathname === '/emails') {
        const key = new Headers(init.headers).get('idempotency-key');
        posts.push({ key, message: JSON.parse(init.body), auth: new Headers(init.headers).get('Authorization') });
        const failure = failures.shift();
        if (typeof failure === 'number') return Response.json({}, { status: failure });
        if (!accepted.has(key)) accepted.set(key, randomUUID());
        if (failure === 'lost-response') throw new Error('simulated_timeout');
        return Response.json({ id: accepted.get(key) });
      }
      if (init.method === 'GET' && pathname.startsWith('/emails/')) {
        const id = pathname.split('/').at(-1);
        checks.push({ id, auth: new Headers(init.headers).get('Authorization') });
        return Response.json({ id, last_event: 'delivered' });
      }
    }
    if (origin !== 'https://database.invalid' || pathname !== '/rest/v1/becas_escolares') {
      unexpected.push([origin, pathname]);
      throw Error('network_forbidden');
    }
    if (init.method === 'POST') {
      const row = JSON.parse(init.body);
      if (rows.has(row.id)) return Response.json({ code: '23505' }, { status: 409 });
      rows.set(row.id, { ...row, notification: 'pending' });
      return new Response(null, { status: 201 });
    }
    let matches = [...rows.values()];
    for (const [key, expr] of query) {
      if (['select', 'order', 'limit'].includes(key)) continue;
      const [op, value] = [expr.split('.')[0], expr.slice(expr.indexOf('.') + 1)];
      matches = matches.filter(row => {
        if (op === 'eq') return row[key] === value;
        if (op === 'in') return value.slice(1, -1).split(',').includes(row[key]);
        if (op === 'gt') return row[key] > value;
        if (op === 'lte') return !!row[key] && row[key] <= value;
        throw Error('unexpected_filter');
      });
    }
    if (query.has('order')) matches.sort((a, b) => a.notify_after.localeCompare(b.notify_after));
    if (query.has('limit')) matches = matches.slice(0, Number(query.get('limit')));
    if (init.method === 'PATCH') for (const row of matches) Object.assign(row, JSON.parse(init.body));
    if (init.method === 'DELETE') for (const row of matches) rows.delete(row.id);
    if (!query.has('select')) return new Response(null, { status: 204 });
    const fields = query.get('select').split(',');
    return Response.json(matches.map(row => Object.fromEntries(fields.map(name => [name, row[name]]))));
  });
  return { rows, posts, accepted, checks, failures };
}

async function submission() {
  assert.equal(intake().open, true);
  const id = randomUUID();
  const form = new FormData();
  const { policyDigest } = noticeFor(intake().dates);
  const docs = await examples();
  for (const [field, value] of Object.entries({
    ...example, id, policyDigest, version: LEGAL_VERSION, combined: 'yes', ...docs,
  })) form.set(field, value);
  for (const consent of CONSENTS) form.set(consent.id, 'yes');
  return { form, id, docs };
}

test('Becas · HTTP con dos PDF, aceptación de Resend simulada y entrega por consulta independiente', async t => {
  const key = configure(t);
  const { rows, posts, checks } = intercept(t);
  const { post, cron } = await routes(t);
  const { form, id, docs } = await submission();
  form.delete(CONSENTS[0].id);
  assert.equal((await post(form)).status, 400);
  assert.equal(posts.length, 0);
  assert.equal(rows.size, 0);
  form.set(CONSENTS[0].id, 'yes');
  assert.deepEqual(await post(form), { status: 201, data: { reference: reference(id) } });
  assert.equal((await post(form)).status, 409);
  assert.equal(rows.size, 1);
  const row = rows.get(id);
  assert.equal(row.notification, 'sent');
  const record = readRecord(key, id, row.payload);
  assert.deepEqual(record.fields, example);
  for (const [slot, doc] of Object.entries(docs)) {
    assert.deepEqual(openFile(key, record, slot, row[slot]).bytes, Buffer.from(await doc.arrayBuffer()));
  }
  assert.equal(posts.length, 1);
  assert.match(posts[0].key, /^[a-f0-9]{64}$/);
  assert.equal(posts[0].auth, 'Bearer test-send');
  assert.deepEqual(posts[0].message, {
    from, to: [to], subject: 'WeLearn · Nueva postulación a becas',
    text: 'Hay una nueva postulación a becas. Ingresa al panel privado para revisarla.\n\n' + origin + '/becas/revision',
  }, 'El aviso contiene solo texto fijo. Sin datos del menor, referencia, documentos ni enlaces a expedientes.');
  t.mock.timers.tick(hour);
  assert.equal((await cron('wrong')).status, 403);
  assert.equal((await cron()).status, 200);
  assert.equal(checks.length, 0);
  assert.equal(row.notification, 'sent');
  process.env.BECA_RESEND_STATUS_KEY = 'test-read';
  assert.equal((await cron()).status, 200);
  assert.deepEqual(checks, [{ id: row.resend_id, auth: 'Bearer test-read' }]);
  assert.equal(row.notification, 'delivered');
  assert.equal(posts.length, 1);
});

test('Becas · ante un 429 y una respuesta perdida, la solicitud se conserva sin duplicar el aviso', async t => {
  configure(t);
  const { rows, posts, checks, accepted, failures } = intercept(t);
  const { post, cron } = await routes(t);
  const { form, id } = await submission();
  failures.push(429, 'lost-response');
  assert.equal((await post(form)).status, 201);
  const row = rows.get(id);
  assert.equal(row.notification, 'pending');
  assert.equal(accepted.size, 0);
  await cron();
  assert.equal(posts.length, 1, 'La reserva sigue activa');
  t.mock.timers.tick(hour);
  assert.equal((await cron()).status, 503);
  assert.equal(row.notification, 'pending');
  assert.equal(accepted.size, 1);
  t.mock.timers.tick(hour);
  process.env.BECA_RESEND_STATUS_KEY = 'test-read';
  for (let i = 0; i < 8; i++) {
    const older = randomUUID();
    rows.set(older, { id: older, notification: 'sent', notify_after: row.created_at,
      expires_at: row.expires_at, notify_accepted_at: row.created_at, resend_id: randomUUID() });
  }
  assert.equal((await cron()).status, 200);
  assert.equal(row.notification, 'sent', 'Los envíos pendientes tienen prioridad ante consultas antiguas');
  assert.equal(checks.length, 7, 'Máximo de ocho operaciones en esta ejecución');
  assert.equal(posts.length, 3);
  assert.deepEqual(posts[2], posts[1]);
  assert.deepEqual(posts[1], posts[0]);
  assert.equal(accepted.size, 1);
  assert.equal(row.resend_id, accepted.get(posts[0].key));
});

test('Becas · la pausa bloquea nuevas solicitudes sin detener el reintento o el borrado', async t => {
  configure(t);
  const { rows, posts, accepted, failures } = intercept(t);
  const { post, cron } = await routes(t);
  const first = await submission();
  const second = await submission();
  failures.push(503);
  assert.equal((await post(first.form)).status, 201);
  assert.equal(rows.get(first.id).notification, 'pending');
  process.env.BECA_PAUSED = '1';
  assert.equal((await post(second.form)).status, 403);
  assert.equal(rows.size, 1);
  assert.equal(posts.length, 1);
  t.mock.timers.tick(hour);
  const runs = await Promise.all([cron(), cron()]);
  assert.deepEqual(runs.map(result => result.status), [200, 200]);
  assert.equal(posts.length, 2, 'Solo uno de los procesos debía reintentar el envío');
  assert.equal(accepted.size, 1);
  assert.equal(rows.get(first.id).notification, 'sent');
  t.mock.timers.tick(90 * 24 * hour);
  assert.equal((await cron()).status, 200);
  assert.equal(rows.size, 0);
  assert.equal(posts.length, 2);
});
