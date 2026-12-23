// Opt-in. Start the local demo on 127.0.0.1:3217, then run from the project root:
// BECA_HTTP_TEST=local node --experimental-strip-types --no-warnings --experimental-loader ./tests/ts-paths-loader.mjs --test tests/becas-integration.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { request } from 'node:http';
import { PDFDocument } from 'pdf-lib';
import sharp from 'sharp';
import { CHILD_NOTICE, CONSENTS, LEGAL_VERSION, PRIVACY_BRIEF } from '../src/lib/becas/legal.ts';
import { noticeFor } from '../src/lib/becas/notice.server.ts';
import { DECISION_RULES } from '../src/lib/becas/program.ts';
import { localStore } from '../src/lib/becas/store-local.server.ts';
import { encryptionKey } from '../src/lib/becas/store-envelope.server.ts';
import { colombiaDay } from '../src/lib/becas/review.ts';
import { PATHWAYS, MODALITIES, MAX_FILE_BYTES, reference } from '../src/lib/becas/types.ts';

const local = 'http://127.0.0.1:3217';
const upload = '/postulaciones';
const review = '/revision';

// No configurable URL, proxy, redirects or forwarding of the admin cookie.
async function http(path, { method = 'GET', cookie, body, origin = true, reviewPage = false } = {}) {
  const headers = {};
  if (cookie) headers.cookie = cookie;
  if (origin) headers.origin = local;
  let bytes;
  if (body !== undefined) {
    const entity = new Response(body instanceof FormData ? body : JSON.stringify(body));
    headers['content-type'] = body instanceof FormData ? entity.headers.get('content-type') : 'application/json';
    bytes = Buffer.from(await entity.arrayBuffer());
    headers['content-length'] = bytes.length;
  }
  return new Promise((resolve, reject) => {
    const req = request({
      hostname: '127.0.0.1', port: 3217, method, path: (reviewPage ? '/becas' : '/api/becas') + path,
      agent: false, headers, signal: AbortSignal.timeout(45_000),
    }, res => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('error', reject);
      res.on('end', () => resolve({
        status: res.statusCode, headers: res.headers, bytes: Buffer.concat(chunks),
      }));
    });
    req.on('error', reject);
    req.end(bytes);
  });
}

async function pdf(title) {
  const doc = await PDFDocument.create();
  const page = doc.addPage([400, 240]);
  page.drawText('EJEMPLO FICTICIO - SIN VALIDEZ', { x: 20, y: 180, size: 14 });
  page.drawText(title, { x: 20, y: 120, size: 14 });
  return Buffer.from(await doc.save());
}

test('Becas · registro, soportes y revisión HTTP solo en la demostración local', {
  skip: process.env.BECA_HTTP_TEST !== 'local' && 'Requiere BECA_HTTP_TEST=local',
}, async () => {
  process.loadEnvFile('.env.local');
  assert.ok(!process.env.VERCEL && !process.env.VERCEL_ENV &&
    (!process.env.NODE_ENV || ['development', 'test'].includes(process.env.NODE_ENV)) &&
    process.env.BECA_MODE === 'local' && process.env.BECA_LOCAL_CODE?.length >= 16,
  'Solo se permite el entorno local de desarrollo de becas.');

  assert.equal((await http(review)).status, 403, 'Lista restringida');
  const session = await http('/acceso', { method: 'POST', body: { code: process.env.BECA_LOCAL_CODE } });
  assert.equal(session.status, 200, 'Acceso a la demostración');
  const auth = session.headers['set-cookie']?.find(value => value.startsWith('wl-becas-local='));
  assert.ok(auth && /HttpOnly/i.test(auth) && /SameSite=strict/i.test(auth), 'Sesión local privada');
  const cookie = auth.split(';')[0];
  async function list() {
    const result = await http(review, { cookie });
    assert.equal(result.status, 200);
    const { applications } = JSON.parse(result.bytes.toString());
    assert.ok(Array.isArray(applications));
    return applications;
  }

  const anonPage = await http(review, { reviewPage: true });
  const authedPage = await http(review, { reviewPage: true, cookie });
  assert.equal(anonPage.status,200);
  assert.ok(anonPage.bytes.includes('Clave local'));
  assert.ok(!anonPage.bytes.includes('Bandeja de postulaciones'));
  assert.equal(authedPage.status,200);
  assert.ok(authedPage.bytes.includes('Bandeja de postulaciones'));
  const grades = '/revision?evaluacion=1';
  const locked = await http(grades, { reviewPage:true });
  const worksheet = await http(grades, { reviewPage:true, cookie });
  assert.ok(authedPage.bytes.includes('/becas/revision?evaluacion=1'));
  assert.ok(locked.bytes.includes('Clave local') && !locked.bytes.includes('Clases dictadas'));
  assert.equal(worksheet.status, 200);
  assert.ok(worksheet.bytes.includes('Clases dictadas') && worksheet.bytes.includes('Prueba escrita'));
  assert.ok(!worksheet.bytes.includes('Bandeja de postulaciones'));
  for(const page of [anonPage,authedPage,locked,worksheet]){
    assert.match(page.headers['cache-control'],/no-store/);
    assert.match(page.headers['x-robots-tag'],/noindex/);
    assert.ok(!page.bytes.includes('googletagmanager.com'));
    assert.ok(!page.bytes.includes(process.env.BECA_LOCAL_CODE));
  }

  const notice = noticeFor('');
  const log = await localStore(encryptionKey());
  const badge = async () => {
    const result = await http(review + '?count=1', { cookie });
    assert.equal(result.status, 200);
    const data = JSON.parse(result.bytes.toString());
    assert.deepEqual(Object.keys(data), ['count']);
    return data.count;
  };
  assert.equal((await http(review + '?count=1')).status, 403);
  const before = await badge();
  const prior = new Set((await list()).map(item => item.id));
  const attempted = new Set();
  const marker = 'Ejemplo HTTP ' + randomUUID();
  const fields = {
    guardianName: 'Representante de prueba', relationship: 'Madre', email: 'ejemplo@example.invalid',
    phone: '', studentName: marker, grade: '8', school: 'Colegio de ejemplo',
    department: 'Chocó', municipality: 'Quibdó', stratum: '2', performance: 'Superior',
    english: 'Practico leyendo textos y anotando vocabulario.', pathway: 'Japonés',
    modality: 'Virtual en Colombia',
    project: 'Construí un juego de memoria en clase.', motivation: 'Quiero explicar sus reglas en japonés.',
  };
  const receipt = await pdf('Residencia y estrato - ejemplo');
  const report = await pdf('Constancia de dos periodos - ejemplo');
  const putPdf = (form, name, data) => form.set(name, new Blob([data], { type: 'application/pdf' }), name + '.pdf');

  function submission() {
    const id = randomUUID();
    assert.ok(!prior.has(id) && !attempted.has(id));
    attempted.add(id);
    const form = new FormData();
    for (const [name, value] of Object.entries({ ...fields, id, version: LEGAL_VERSION, policyDigest: notice.policyDigest, combined: 'yes' })) {
      form.set(name, value);
    }
    for (const { id: key } of CONSENTS) form.set(key, 'yes');
    putPdf(form, 'residencia', receipt);
    putPdf(form, 'boletin1', report);
    return form;
  }

  // Padding before startxref keeps all object offsets and the trailer intact.
  function reportForTotal(size) {
    const start = report.lastIndexOf('startxref');
    assert.ok(start > 0);
    return Buffer.concat([report.subarray(0, start), Buffer.alloc(size - report.length - receipt.length, 32),
      report.subarray(start)]);
  }

  const submit = (body, origin = true) => http(upload, { method: 'POST', body, origin });
  const owned = item => attempted.has(item.id) && !prior.has(item.id) && item.fields.studentName === marker;
  try {
    assert.equal((await submit(submission(), false)).status, 403, 'Se rechaza el envío sin origen');
    const unsigned = submission();
    for (const { id } of CONSENTS) unsigned.delete(id);
    const consent = await submit(unsigned);
    assert.equal(consent.status, 400);
    assert.ok(JSON.parse(consent.bytes.toString()).error.includes('autorizaciones'));

    const noTerms = submission();
    noTerms.delete('condiciones');
    assert.equal((await submit(noTerms)).status, 400, 'Los permisos de privacidad no sustituyen las condiciones');
    const oldTerms = submission();
    oldTerms.set('version', 'becas-2026-12-22-borrador-6');
    assert.equal((await submit(oldTerms)).status, 400, 'Rechaza el borrador anterior a la simplificación de condiciones');

    const stale = submission();
    stale.set('policyDigest', noticeFor('Otro periodo de inscripción').policyDigest);
    assert.equal((await submit(stale)).status, 400, 'Rechaza el formulario de otra convocatoria');
    const noVersion = submission();
    noVersion.delete('policyDigest');
    assert.equal((await submit(noVersion)).status, 400, 'Exige la versión exacta del aviso');
    const noModality = submission();
    noModality.delete('modality');
    const incomplete = await submit(noModality);
    assert.equal(incomplete.status, 400);
    assert.match(JSON.parse(incomplete.bytes.toString()).error, /modalidad/i);

    for (const [key, badInput] of [['stratum', '4'], ['performance', 'Básico'], ['pathway', 'Otro']]) {
      const form = submission();
      form.set(key, badInput);
      assert.equal((await submit(form)).status, 400, key);
    }
    const oversized = submission();
    putPdf(oversized, 'boletin1', reportForTotal(MAX_FILE_BYTES + 1));
    const tooLarge = await submit(oversized);
    assert.equal(tooLarge.status, 400);
    assert.match(JSON.parse(tooLarge.bytes.toString()).error, /4 MB/);
    const invalid = submission();
    putPdf(invalid, 'residencia', Buffer.from('Documento que no es PDF'));
    const rejected = await submit(invalid);
    assert.equal(rejected.status, 400);
    assert.ok(JSON.parse(rejected.bytes.toString()).error.includes('Residencia'));
    assert.equal((await list()).filter(owned).length, 0);

    const valid = submission();
    const id = valid.get('id');
    const result = await submit(valid);
    assert.equal(result.status, 201, 'Registro completo con dos PDF');
    assert.deepEqual(JSON.parse(result.bytes.toString()), { reference: reference(id) });
    const record = (await list()).find(item => item.id === id && owned(item));
    assert.ok(record);
    assert.equal(record.status, 'Nueva');
    assert.equal(record.notification, 'local');
    assert.equal(await badge(), before + 1, 'El contador del panel refleja la nueva solicitud');
    const logged = await log.receipt(id);
    assert.equal(logged?.event, 'local.inbox_received');
    assert.equal((await submit(valid)).status, 409, 'No duplica registro ni aviso al reintentar');
    assert.equal(await badge(), before + 1);
    assert.deepEqual(await log.receipt(id), logged);
    assert.deepEqual(record.fields, fields);
    assert.equal(Date.parse(record.expiresAt) - Date.parse(record.createdAt), 90 * 86_400_000);
    assert.equal(record.consentVersion, LEGAL_VERSION);
    assert.equal(record.authorization.guardianName, fields.guardianName);
    assert.equal(record.authorization.studentName, fields.studentName);
    assert.equal(record.authorization.policyDigest, notice.policyDigest);
    assert.ok(!record.authorization.policyCopy);
    const archived = async () => JSON.parse((await http(review, { cookie })).bytes.toString())
      .policies[notice.policyDigest];
    const copy = await archived();
    assert.equal(copy, notice.policyCopy);
    assert.ok(copy.includes(CHILD_NOTICE) && copy.includes(PRIVACY_BRIEF));
    assert.match(copy, /máximo de 90 días calendario/);
    assert.doesNotMatch(copy, /(?:6|seis) meses|plazo propuesto/i);
    assert.match(copy, /100 % del ciclo/);
    for (const [title, body] of DECISION_RULES) {
      assert.ok(copy.includes(title + '\n\n' + body), 'Se conserva la regla «' + title + '»');
    }
    assert.ok(record.consents.some(text => text.includes('90 % de asistencia') && text.includes('80/100 en cada componente') &&
      text.includes('recuperación') && text.includes('suspensión y retiro de la beca')));
    assert.match(copy, /90 % de asistencia/);
    assert.match(copy, /80\/100 en cada componente/);
    assert.match(copy, /dos períodos consecutivos/);
    assert.ok(CONSENTS.every(({ label }) => copy.includes(label)));
    assert.ok(!copy.includes(marker) && !copy.includes(fields.email));
    assert.deepEqual(record.consents, CONSENTS.map(entry => entry.label));
    assert.equal(record.documents.length, 2);
    assert.ok(record.documents.every(doc => !('bytes' in doc) && !('name' in doc)));
    const entry = review + '/' + id;
    assert.equal((await http(entry + '/residencia')).status, 403, 'Descarga restringida');
    for (const [slot, expected] of [['residencia', receipt], ['boletin1', report]]) {
      const attachment = await http(entry + '/' + slot, { cookie });
      assert.equal(attachment.status, 200);
      assert.equal(attachment.headers['content-type'], 'application/pdf');
      assert.match(attachment.headers['content-disposition'], /^attachment;/);
      assert.match(attachment.headers['cache-control'], /no-store/);
      assert.ok(attachment.bytes.equals(expected), 'PDF descargado idéntico');
    }
    const update = { status: 'En revisión', notes: 'Prueba interna de revisión.',
      fields: {...fields,guardianName: 'Nombre rectificado de ejemplo', modality: 'Presencial en Bucaramanga'} };
    const patch = async body => (await http(entry, { method: 'PATCH', body, cookie })).status;
    const current = async () => (await list()).find(item => item.id === id && owned(item));
    for (const change of [{ studentName: 'Cambio de prueba' }, { relationship: 'Padre' }, { guardianName: 'Cambio de prueba' }]) {
      assert.equal(await patch({ ...update, fields: { ...fields, ...change } }), 400);
    }
    assert.equal(await patch({ ...update, sameIdentityConfirmed: 'true' }), 400);
    assert.deepEqual((await current()).fields, fields);
    const claim = { receivedOn: colombiaDay(Date.now()), reason: 'Corrección de nombre' };
    const reviewOnly = { status: 'Nueva', notes: '' };
    for (const privacyClaim of [{ ...claim, receivedOn: '2099-01-01' }, { ...claim, reason: '  ' }, {}, false]) {
      assert.equal(await patch({ ...reviewOnly, privacyClaim }), 400);
    }
    assert.equal(await patch({ ...reviewOnly, privacyClaim: claim }), 200);
    assert.deepEqual((await current()).privacyClaim, claim);
    assert.equal(await badge(), before + 1, 'El reclamo es independiente de la evaluación.');
    update.sameIdentityConfirmed = true;
    assert.equal((await http(entry, { method: 'PATCH', body: update, cookie })).status, 200);
    const changed = (await list()).find(item => item.id === id && owned(item));
    assert.equal(changed?.status, update.status);
    assert.equal(changed?.notes, update.notes);
    assert.equal(changed?.expiresAt, record.expiresAt);
    assert.equal(changed?.fields.guardianName, update.fields.guardianName);
    assert.equal(changed?.fields.modality, update.fields.modality);
    assert.deepEqual(changed?.authorization,record.authorization);
    assert.ok(Date.parse(changed.identityVerifiedAt) >= Date.parse(record.createdAt));
    assert.deepEqual(changed.privacyClaim, claim);
    assert.equal(await patch({ status: update.status, notes: update.notes, privacyClaim: null }), 200);
    const resolved = await current();
    assert.equal(resolved.privacyClaim, undefined);
    assert.equal(resolved.status, update.status);
    assert.equal(resolved.expiresAt, record.expiresAt);
    assert.equal(resolved.identityVerifiedAt, changed.identityVerifiedAt);
    assert.deepEqual(resolved.authorization, record.authorization);
    assert.equal(await archived(), copy);
    assert.equal(await badge(), before);
    assert.deepEqual(await log.receipt(id), logged);

    const photos = submission();
    photos.set('combined', 'no');
    photos.set('department', 'La Guajira');
    photos.set('municipality', 'Riohacha');
    photos.set('pathway', 'Español para extranjeros');
    photos.set('modality', 'Cualquiera de las dos');
    for (const [slot, format, background] of [['boletin1', 'png', '#eeeded'], ['boletin2', 'jpeg', '#335588']]) {
      const bytes = await sharp({ create: { width: 120, height: 80, channels: 3, background } })
        .withExif({ IFD0: { Artist: 'Ejemplo de prueba' } }).toFormat(format).toBuffer();
      photos.set(slot, new Blob([bytes], { type: 'image/' + format }), slot + '.' + format);
    }
    assert.equal((await submit(photos)).status, 201, 'Registro con soportes en PNG y JPEG');
    const pictureRecord = (await list()).find(item => item.id === photos.get('id') && owned(item));
    assert.equal(pictureRecord?.documents.length, 3);
    assert.equal(pictureRecord?.fields.pathway, 'Español para extranjeros');
    assert.equal(pictureRecord?.fields.modality, 'Cualquiera de las dos');
    for (const key of ['boletin1', 'boletin2']) {
      const photo = await http(review + '/' + pictureRecord.id + '/' + key, { cookie });
      assert.equal(photo.status, 200);
      const meta = await sharp(photo.bytes).metadata();
      assert.equal(meta.format, 'jpeg');
      assert.ok(!meta.exif, 'Se retiraron los metadatos');
    }
    const remaining = PATHWAYS.filter(path => ![fields.pathway, pictureRecord.fields.pathway].includes(path));
    for (const [index, program] of remaining.entries()) {
      const form = submission();
      const modality = MODALITIES[(index + 1) % MODALITIES.length];
      form.set('modality', modality);
      if (index === 0) putPdf(form, 'boletin1', reportForTotal(MAX_FILE_BYTES));
      form.set('department', 'Santander');
      form.set('municipality', 'Bucaramanga');
      form.set('pathway', program);
      form.set('motivation', 'Quiero explicar mi proyecto en este idioma.');
      const response = await submit(form);
      assert.equal(response.status, 201, program);
      const saved = (await list()).find(item => item.id === form.get('id') && owned(item));
      if (index === 0) {
        assert.equal(saved.documents.reduce((sum, file) => sum + file.size, 0), MAX_FILE_BYTES);
        const file = await http(review + '/' + saved.id + '/boletin1', { cookie });
        assert.equal(file.status, 200);
        assert.ok(file.bytes.equals(reportForTotal(MAX_FILE_BYTES)));
      }
      assert.equal(saved?.fields?.modality, modality);
      assert.equal(saved?.fields?.pathway, program);
      assert.equal((await log.receipt(form.get('id')))?.event, 'local.inbox_received');
    }
    assert.equal((await list()).filter(owned).length, PATHWAYS.length);
    assert.equal(await badge(), before + PATHWAYS.length - 1, 'Solo se cuentan las nuevas');
  } finally {
    const ours = (await list()).filter(owned);
    for (const item of ours) {
      const target = review + '/' + item.id;
      assert.equal((await http(target, { cookie, method: 'DELETE' })).status, 200, 'Se eliminó la solicitud de prueba');
      assert.equal(await log.receipt(item.id), null);
      assert.equal((await http(target + '/residencia', { cookie })).status, 404, 'El documento ya no está disponible');
    }
    assert.equal((await list()).filter(owned).length, 0);
    assert.equal(await badge(), before);
  }
});
