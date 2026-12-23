// node --experimental-strip-types --no-warnings --experimental-loader ./tests/ts-paths-loader.mjs --test tests/becas-store.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createApplication, deleteApplication, listApplications, maintainApplications, readDocument, updateApplication } from '../src/lib/becas/store.server.ts';
import { intake, storageMode } from '../src/lib/becas/config.server.ts';
import { prepareFiles } from '../src/lib/becas/store-envelope.server.ts';
import { supabaseStore } from '../src/lib/becas/store-supabase.server.ts';
import { localStore } from '../src/lib/becas/store-local.server.ts';
import { checkNoticeDelivery, sendTestNotice } from '../src/lib/becas/store-notify.server.ts';

const key = randomBytes(32);
const day = 86_400_000;
function fixture() {
  const files = ['residencia', 'boletin1'].map(slot => {
    const bytes = Buffer.from('EJEMPLO-' + slot);
    return { key: slot, mime: 'application/pdf', label: slot, bytes, size: bytes.length };
  });
  const created = Date.now() - 500;
  const record = {
    id: randomUUID(), createdAt: new Date(created).toISOString(),
    expiresAt: new Date(created + 90 * day).toISOString(),
    status: 'Nueva', notes: '', fields: { studentName: 'NOMBRE_FICTICIO' },
    notification: 'pending', consents: ['aceptada'], consentVersion: 'prueba',
    documents: files.map(({ key, mime, label, size }) => ({ key, mime, label, size })),
  };
  return { record, files };
}

async function sandbox(t) {
  const before = process.cwd();
  const temp = await mkdtemp(path.join(before, 'becas-test-'));
  process.chdir(temp);
  const env = process.env;
  process.env = {
    NODE_ENV: 'test', BECA_MODE: 'local',
    BECA_ENCRYPTION_KEY: key.toString('base64'),
  };
  delete process.env.VERCEL;
  delete process.env.VERCEL_ENV;
  t.after(async () => {
    process.env = env;
    process.chdir(before);
    await rm(temp, { recursive: true, force: true });
  });
  return path.join(temp, '.becas-local');
}

test('aislamiento local, alta atómica, revisión, adjuntos y eliminación', async t => {
  const folder = await sandbox(t);
  const offline = t.mock.method(globalThis, 'fetch', async () => { throw new Error('network_forbidden'); });
  const { record, files } = fixture();
  const dir = path.join(folder, record.id);
  const uploads = files.map(doc => ({ ...doc, name: 'NOMBRE_ARCHIVO' }));
  await createApplication({ ...record, documents: uploads }, uploads);
  assert.deepEqual(await listApplications(), [{ ...record, notification: 'local' }]);
  assert.equal((await stat(folder)).mode & 0o777, 0o700);
  for (const name of await readdir(dir)) {
    assert.equal((await stat(path.join(dir, name))).mode & 0o777, 0o600);
    const stored = await readFile(path.join(dir, name), 'utf8');
    assert.doesNotMatch(stored, /NOMBRE_FICTICIO|EJEMPLO-|NOMBRE_ARCHIVO/);
  }
  await assert.rejects(createApplication({ ...record, notes: 'segundo envío' }, files), /beca_duplicate/);
  assert.equal((await listApplications())[0].notes, '');
  const first = files[0];
  assert.deepEqual(await readDocument(record.id, first.key), first);
  assert.equal(await readDocument(record.id, 'boletin2'), null);
  assert.equal(await readDocument(record.id, '../record'), null);
  assert.equal(await readDocument('../carpeta', 'residencia'), null);
  assert.equal(await deleteApplication('..'), false);
  await assert.rejects(updateApplication(record.id, {
    status: 'En revisión', notes: '', fields: { studentName: 'CORRECCIÓN' },
  }), /mismo estudiante/);
  assert.equal(await updateApplication(record.id, {
    status: 'En revisión', notes: 'Aclaración recibida', fields: { studentName: 'CORRECCIÓN' },
    sameIdentityConfirmed: true,
    id: randomUUID(), consents: [], expiresAt: '2099-12-31',
  }), true);
  const [updated] = await listApplications();
  assert.equal(updated.status, 'En revisión');
  assert.equal(updated.fields.studentName, 'CORRECCIÓN');
  assert.ok(Date.parse(updated.identityVerifiedAt) >= Date.parse(record.createdAt));
  assert.deepEqual(updated.consents, record.consents);
  assert.equal(updated.expiresAt, record.expiresAt);
  assert.deepEqual(await readDocument(record.id, first.key), first);
  assert.equal(await deleteApplication(record.id), true);
  assert.equal(await deleteApplication(record.id), false);
  assert.equal(await readDocument(record.id, first.key), null);
  assert.deepEqual(await readdir(folder), []);
  assert.equal(offline.mock.callCount(), 0);
});

test('la lista nunca carga los archivos, y un archivo alterado o intercambiado se rechaza', async t => {
  const root = await sandbox(t);
  const { record, files } = fixture();
  await createApplication(record, files);
  const dir = path.join(root, record.id);
  await writeFile(path.join(dir, 'residencia'), await readFile(path.join(dir, 'boletin1')));
  assert.equal((await listApplications()).length, 1);
  await assert.rejects(readDocument(record.id, 'residencia'));
  process.env.BECA_ENCRYPTION_KEY = randomBytes(32).toString('base64');
  await assert.rejects(listApplications());
  process.env.BECA_ENCRYPTION_KEY = 'invalida';
  await assert.rejects(listApplications(), /beca_key/);
});

test('caducidad automática, bloqueo de registros inválidos y cierre en producción', async t => {
  const root = await sandbox(t);
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() });
  const { record, files } = fixture();
  await assert.rejects(createApplication({ ...record, id: '../datos' }, files), /beca_invalid/);
  await assert.rejects(createApplication(record, files.slice(0, 1)), /beca_invalid/);
  await assert.rejects(createApplication(record, [files[0], files[0]]), /beca_document/);
  await assert.rejects(createApplication({ ...record, expiresAt: '2099-12-31' }, files), /beca_invalid/);
  await createApplication(record, files);
  t.mock.timers.tick(90 * day);
  await maintainApplications();
  assert.deepEqual(await readdir(root), []);
  assert.deepEqual(await listApplications(), []);
  process.env.NODE_ENV = 'production';
  await assert.rejects(listApplications());
});

test('sin aprobación legal no se abre la recepción aunque la configuración esté completa', async t => {
  await sandbox(t);
  const offline = t.mock.method(globalThis, 'fetch', async () => { throw new Error('network_forbidden'); });
  Object.assign(process.env, {
    NODE_ENV: 'production', VERCEL: '1', VERCEL_ENV: 'production', BECA_MODE: 'supabase',
    BECA_OPENS_AT: new Date(Date.now() - day).toISOString(),
    BECA_CLOSES_AT: new Date(Date.now() + day).toISOString(),
    BECA_NOTIFY_FROM: 'from@example.invalid', BECA_NOTIFY_TO: 'to@example.invalid',
    RESEND_API_KEY: 'fake', CRON_SECRET: 'example-internal-secret',
    NEXT_PUBLIC_SUPABASE_URL: 'https://example.invalid', SUPABASE_SECRET_KEY: 'sb_secret_example_test',
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_example_test',
    BECA_REVIEWER_USER_ID: randomUUID(), BECA_POLICY_EFFECTIVE_ON: '2020-01-01',
  });
  assert.equal(storageMode(), 'supabase', 'El panel y la purga siguen operativos al cerrar la recepción');
  assert.deepEqual(intake(), { local: false, open: false, dates: '' });
  const { record, files } = fixture();
  await assert.rejects(createApplication(record, files));
  assert.equal(offline.mock.callCount(), 0);
});

test('Supabase y Resend simulados por completo, fallo de envío y reintento idempotente', async t => {
  await sandbox(t);
  Object.assign(process.env, {
    NEXT_PUBLIC_SUPABASE_URL: 'https://example.invalid',
    SUPABASE_SECRET_KEY: 'sb_secret_example_test',
    RESEND_API_KEY: 'fake',
    BECA_NOTIFY_FROM: 'from@example.invalid', BECA_NOTIFY_TO: 'to@example.invalid',
  });
  const { record, files } = fixture();
  let inserted;
  const emails = [];
  let sent = false;
  const requests = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const endpoint = new URL(url);
    requests.push(endpoint.hostname);
    if (endpoint.hostname === 'api.resend.com') {
      emails.push({ key: new Headers(init.headers).get('Idempotency-Key'), body: init.body });
      return emails.length === 1 ? new Response(null, { status: 503 }) : Response.json({ id: 'fake' });
    }
    if (endpoint.hostname !== 'example.invalid') throw new Error('network_forbidden');
    if (init.method === 'POST') {
      inserted = JSON.parse(init.body);
      return new Response(null, { status: 201 });
    }
    if (init.method === 'DELETE') return new Response(null, { status: 204 });
    if (init.method === 'PATCH' && JSON.parse(init.body).notification === 'sent') {
      sent = true;
      return new Response(null, { status: 204 });
    }
    return Response.json(sent ? [] : [{ id: record.id, notification: 'pending', created_at: record.createdAt }]);
  });
  const db = supabaseStore(key);
  await db.create(record, prepareFiles(key, record, files));
  assert.deepEqual(Object.keys(inserted).sort(), ['boletin1', 'created_at', 'expires_at', 'id', 'notify_after', 'payload', 'residencia']);
  assert.doesNotMatch(JSON.stringify(inserted), /NOMBRE_FICTICIO|EJEMPLO-/);
  assert.equal(sent, false);
  assert.equal(emails.length, 1);
  await db.maintain();
  assert.equal(sent, true);
  await db.maintain();
  assert.equal(emails.length, 2);
  assert.deepEqual(emails[0], emails[1]);
  assert.match(emails[0].key, /^[a-f0-9]{64}$/);
  assert.doesNotMatch(emails[0].body, /NOMBRE_FICTICIO|EJEMPLO-|attachments/);
  assert.ok(!emails[0].body.includes(record.id));
  assert.ok(requests.every(host => ['example.invalid', 'api.resend.com'].includes(host)));
});

test('el acceso simulado a la base selecciona solo el adjunto autorizado y conserva la fecha al corregir', async t => {
  await sandbox(t);
  Object.assign(process.env, {
    NEXT_PUBLIC_SUPABASE_URL: 'https://example.invalid',
    SUPABASE_SECRET_KEY: 'sb_secret_example_test',
  });
  const { record, files } = fixture();
  let row;
  const selections = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const endpoint = new URL(url);
    if (endpoint.hostname !== 'example.invalid') throw new Error('network_forbidden');
    const query = endpoint.searchParams;
    if (init.method === 'POST') {
      row = { ...JSON.parse(init.body), notification: 'sent', revision: randomUUID() };
      return new Response(null, { status: 201 });
    }
    if (init.method === 'DELETE') {
      const result = row ? [{ id: row.id }] : [];
      row = null;
      return Response.json(result);
    }
    if (!row || query.get('id')?.startsWith('gt.')) return Response.json([]);
    if (init.method === 'PATCH') {
      if (query.get('notification') === 'eq.pending') return Response.json([]);
      if (query.get('revision') !== 'eq.' + row.revision) return Response.json([]);
      Object.assign(row, JSON.parse(init.body));
      return Response.json([{ id: row.id }]);
    }
    const columns = query.get('select');
    selections.push(columns);
    return Response.json([Object.fromEntries(columns.split(',').map(projection => {
      const [label, column = label] = projection.split(':');
      return [label, row[column]];
    }))]);
  });
  const db = supabaseStore(key);
  await db.create(record, prepareFiles(key, record, files));
  assert.deepEqual(await db.list(), [{ ...record, notification: 'sent' }]);
  assert.doesNotMatch(selections[0], /boletin|residencia/);
  assert.deepEqual(await db.read(record.id, 'boletin1'), files[1]);
  assert.match(selections[1], /file:boletin1$/);
  assert.equal(await db.read(record.id, 'boletin2'), null);
  assert.equal(await db.read(record.id, '*'), null);
  assert.equal(await db.update(record.id, { status: 'Cerrada', notes: 'Ejemplo' }), true);
  const [updated] = await db.list();
  assert.equal(updated.status, 'Cerrada');
  assert.equal(updated.expiresAt, record.expiresAt);
  assert.equal(updated.notification, 'sent');
  assert.equal(await db.remove(record.id), true);
  assert.deepEqual(await db.list(), []);
});

test('la bitácora confirma la recepción local, detecta sustituciones y desaparece con el expediente', async t => {
  const root = await sandbox(t);
  const offline = t.mock.method(globalThis, 'fetch', async () => { throw new Error('network_forbidden'); });
  const db = await localStore(key);
  const sample = fixture();
  const second = fixture();
  const id = sample.record.id;
  assert.equal(await db.receipt(id), null);
  await createApplication(sample.record, sample.files);
  const timestamp = Date.now();
  const receipt = await db.receipt(id);
  assert.equal(receipt.event, 'local.inbox_received');
  assert.ok(Date.parse(receipt.receivedAt) >= Date.parse(sample.record.createdAt));
  assert.ok(Date.parse(receipt.receivedAt) <= timestamp);
  assert.deepEqual(Object.keys(receipt).sort(), ['event', 'receivedAt']);
  assert.equal((await listApplications())[0].notification, 'local');
  const file = path.join(root, id, 'inbox.receipt');
  const encrypted = await readFile(file, 'utf8');
  assert.doesNotMatch(encrypted, /local\.inbox_received|NOMBRE_FICTICIO|EJEMPLO/);
  await updateApplication(id, { status: 'En revisión', notes: 'Comentario local' });
  assert.equal(await readFile(file, 'utf8'), encrypted);
  assert.deepEqual(await db.receipt(id), receipt);
  await createApplication(second.record, second.files);
  await writeFile(file, await readFile(path.join(root, second.record.id, 'inbox.receipt')));
  await assert.rejects(db.receipt(id));
  await rm(file);
  assert.equal(await db.receipt(id), null, 'No se inventa la evidencia ausente');
  assert.equal(await deleteApplication(second.record.id), true);
  assert.equal(await db.receipt(second.record.id), null);
  assert.equal(offline.mock.callCount(), 0);
});

test('el aviso de prueba exige destinatario confirmado y separa envío de lectura de estado', async t => {
  await sandbox(t);
  Object.assign(process.env, {
    RESEND_API_KEY: 'test-send', BECA_NOTIFY_FROM: 'from@example.invalid', BECA_NOTIFY_TO: 'to@example.invalid',
  });
  const testId = randomUUID();
  const calls = [];
  let event = 'sent';
  const providerId = randomUUID();
  let returnedId = providerId;
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    calls.push({ url, init });
    return Response.json(init.method === 'POST' ? { id: providerId } : { id: returnedId, last_event: event });
  });
  await assert.rejects(sendTestNotice('other@example.invalid', testId));
  await assert.rejects(sendTestNotice('', testId));
  await assert.rejects(sendTestNotice('to@example.invalid', 'arbitrary'));
  await assert.rejects(checkNoticeDelivery(providerId), /beca_delivery_config/);
  assert.equal(calls.length, 0);
  assert.equal(await sendTestNotice('to@example.invalid', testId), providerId);
  const first = calls[0];
  assert.equal(first.url, 'https://api.resend.com/emails');
  assert.equal(first.init.method, 'POST');
  assert.equal(first.init.headers.Authorization, 'Bearer test-send');
  assert.equal(first.init.redirect, 'error');
  assert.equal(first.init.cache, 'no-store');
  const message = JSON.parse(first.init.body);
  assert.deepEqual(Object.keys(message).sort(), ['from', 'subject', 'text', 'to']);
  assert.deepEqual(message.to, ['to@example.invalid']);
  assert.match(message.subject, /Prueba/);
  assert.ok(message.subject.endsWith(testId.slice(0, 8).toUpperCase()));
  assert.doesNotMatch(message.text, /https?:|@|NOMBRE_FICTICIO/);
  process.env.BECA_RESEND_STATUS_KEY = 'test-read';
  await assert.rejects(checkNoticeDelivery('../emails'), /beca_delivery_config/);
  for (const [last, status] of Object.entries({
    sent: 'sent', scheduled: 'sent', delivery_delayed: 'sent', queued: 'sent',
    unknown: 'sent', opened: 'sent', clicked: 'sent', delivered: 'delivered',
    bounced: 'bounced', failed: 'failed', suppressed: 'failed', canceled: 'failed',
    complained: 'complained',
  })) {
    event = last;
    assert.equal(await checkNoticeDelivery(providerId), status);
    const call = calls.at(-1);
    assert.equal(call.url, 'https://api.resend.com/emails/' + providerId);
    assert.equal(call.init.headers.Authorization, 'Bearer test-read');
    assert.equal(call.init.method, 'GET');
    assert.equal(call.init.body, undefined);
    assert.equal(call.init.redirect, 'error');
  }
  returnedId = randomUUID();
  event = 'delivered';
  await assert.rejects(checkNoticeDelivery(providerId), /beca_delivery_response/);
});

// A small, in-memory PostgREST/Resend double. Even the provider status and
// send endpoints are intercepted. All settings are dummy credentials.
async function outbox(t, responseCode = 200) {
  await sandbox(t);
  Object.assign(process.env, {
    NEXT_PUBLIC_SUPABASE_URL: 'https://example.invalid', SUPABASE_SECRET_KEY: 'sb_secret_example_test',
    RESEND_API_KEY: 'test-send', BECA_RESEND_STATUS_KEY: 'test-read',
    BECA_NOTIFY_FROM: 'from@example.invalid', BECA_NOTIFY_TO: 'to@example.invalid',
  });
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() });
  const { record, files } = fixture();
  const row = { notification: 'pending', notify_after: record.createdAt };
  const provider = { id: randomUUID(), event: 'sent', reads: 0, posts: 0, readStatus: 200 };
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const endpoint = new URL(url);
    if (endpoint.hostname === 'api.resend.com') {
      if (init.method === 'POST') {
        provider.posts++;
        return Response.json({ id: provider.id }, { status: responseCode });
      }
      if (init.method !== 'GET' || endpoint.pathname !== '/emails/' + provider.id) throw new Error('unexpected_request');
      provider.reads++;
      return Response.json({
        id: provider.id, last_event: provider.event, to: ['never-save@example.invalid'], text: 'NEVER_SAVE',
      }, { status: provider.readStatus });
    }
    if (endpoint.hostname !== 'example.invalid') throw new Error('network_forbidden');
    if (init.method === 'POST') {
      Object.assign(row, JSON.parse(init.body));
      return new Response(null, { status: 201 });
    }
    if (init.method === 'DELETE') return new Response(null, { status: 204 });
    const query = endpoint.searchParams;
    const phase = query.get('notification');
    if (phase?.startsWith('eq.') && phase !== 'eq.' + row.notification) return Response.json([]);
    if (phase?.startsWith('in.') && !phase.includes(row.notification)) return Response.json([]);
    if (query.has('notify_after') && (!row.notify_after || Date.parse(row.notify_after) > Date.now())) return Response.json([]);
    if (query.get('id')?.startsWith('gt.')) return Response.json([]);
    if (init.method === 'PATCH') Object.assign(row, JSON.parse(init.body));
    const selection = query.get('select');
    if (!selection) return new Response(null, { status: 204 });
    return Response.json([Object.fromEntries(selection.split(',').map(column => [column, row[column]]))]);
  });
  const db = supabaseStore(key);
  await db.create(record, prepareFiles(key, record, files));
  function advance(hours = 1) {
    t.mock.timers.tick(hours * 3_600_000);
    return db.maintain();
  }
  return { provider, row, db, advance };
}

test('el cron separa aceptación, demora, entrega y queja sin reenviar el correo', async t => {
  const { row, provider, advance, db } = await outbox(t);
  assert.equal(row.notification, 'sent');
  assert.equal(row.resend_id, provider.id);
  assert.ok(row.notify_accepted_at);
  assert.equal(provider.reads, 0);
  provider.event = 'delivery_delayed';
  await advance();
  assert.equal(row.notification, 'sent');
  assert.ok(row.notify_checked_at);
  provider.event = 'delivered';
  await advance();
  assert.equal(row.notification, 'delivered');
  const [publicRecord] = await db.list();
  assert.equal(publicRecord.notification, 'delivered');
  assert.ok(!JSON.stringify(publicRecord).includes(provider.id));
  assert.doesNotMatch(JSON.stringify(row), /NEVER_SAVE|never-save@example/);
  provider.event = 'opened';
  await advance(6);
  assert.equal(row.notification, 'delivered');
  provider.event = 'complained';
  await advance(6);
  assert.equal(row.notification, 'complained');
  assert.equal(row.notify_after, null);
  await advance();
  assert.equal(provider.reads, 4);
  assert.equal(provider.posts, 1);
});

test('una consulta de estado fallida no reenvía ni convierte el aviso en entregado', async t => {
  const { row, provider, advance } = await outbox(t);
  delete process.env.BECA_RESEND_STATUS_KEY;
  await advance();
  assert.equal(provider.reads, 0);
  process.env.BECA_RESEND_STATUS_KEY = 'test-read';
  provider.readStatus = 401;
  await assert.rejects(advance(), /beca_notification_pending/);
  assert.equal(row.notification, 'sent');
  provider.readStatus = 200;
  provider.event = 'bounced';
  await advance();
  assert.equal(row.notification, 'bounced');
  assert.equal(row.notify_after, null);
  await advance(24);
  assert.equal(provider.reads, 2);
  assert.equal(provider.posts, 1);
});

test('un rechazo definitivo de Resend deja la postulación guardada sin reintentar el envío', async t => {
  const { row, provider, advance, db } = await outbox(t, 422);
  assert.equal(row.notification, 'failed');
  assert.equal(row.notify_after, null);
  await advance();
  assert.equal((await db.list())[0].notification, 'failed');
  assert.equal(provider.posts, 1);
  assert.equal(provider.reads, 0);
});

test('sin confirmación, una caída prolongada no genera otro envío fuera de la ventana idempotente', async t => {
  const { row, provider, advance } = await outbox(t, 503);
  assert.equal(row.notification, 'pending');
  await advance(24);
  assert.equal(row.notify_after, null);
  assert.equal(row.notification, 'pending');
  assert.equal(provider.posts, 1);
});

test('un aviso aceptado sin confirmación termina las consultas sin reenviar ni acreditar entrega', async t => {
  const { row, provider, advance } = await outbox(t);
  provider.event = 'delivery_delayed';
  await advance(48);
  assert.equal(row.notification, 'sent');
  assert.equal(row.notify_after, null);
  await advance(24);
  assert.equal(provider.posts, 1);
  assert.equal(provider.reads, 1);
});
