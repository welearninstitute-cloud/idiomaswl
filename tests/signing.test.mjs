import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { registerHooks } from 'node:module';
import { beforeEach, test } from 'node:test';

// Use the real server actions and Supabase SDK with in-memory cookies and HTTP.
const mocks = new Map([
  ['next/headers', `
    export const jar = new Map();
    export async function cookies() {
      return {
        get: name => jar.get(name),
        set: (name, value, options) => jar.set(name, {value, ...options}),
        delete: name => jar.delete(name),
      };
    }
    export async function headers() { return new Headers({'user-agent':'fixture'}); }
  `],
  ['@/lib/course-pricing/email.server', `
    export const sent = [];
    export async function sendCourseEmail({ html }) { sent.push(html); }
  `],
  ['@/lib/supabase/server', 'export function createClient() { throw new Error("Not a user request"); }'],
  ['@/lib/xpress-commerce/submission-access.server', 'export function recordXpressSubmissionAccess() { throw new Error("Not a completed submission"); }'],
  ['@/lib/xpress-commerce/access.server', 'export const parseXpressExamSlug = () => null, resolveExamAccessForUser = () => null;'],
]);
registerHooks({ resolve(specifier, context, nextResolve) {
  if (mocks.has(specifier)) return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks.get(specifier)) };
  if (specifier === 'server-only') return nextResolve(new URL('../node_modules/next/dist/compiled/server-only/empty.js', import.meta.url).href, context);
  if (specifier.startsWith('@/')) {
    const extension = /\.(?:json|ts)$/.test(specifier) ? '' : '.ts';
    return nextResolve(new URL('../src/' + specifier.slice(2) + extension, import.meta.url).href, context);
  }
  if (specifier.startsWith('.') && context.parentURL?.includes('/src/') && !/\.(?:[cm]?js|json|ts)$/.test(specifier)) {
    return nextResolve(specifier + '.ts', context);
  }
  return nextResolve(specifier, context);
} });
const { jar } = await import('next/headers');
const { signingKey, examVerificationKey } = await import('../src/lib/signing.server.ts');
const { createExamLeadReceipt, verifyExamLeadReceipt } = await import('../src/lib/exams/lead-receipt.server.ts');
const practice = await import('../src/lib/exams/open-practice.server.ts');
const score = await import('../src/lib/exams/score-access.server.ts');
const { sent } = await import('@/lib/course-pricing/email.server');
const { sendExamEmailCode, confirmExamEmailCode } = await import('../src/lib/actions/verifyExamEmail.ts');
const { saveLead } = await import('../src/lib/actions/saveLead.ts');
const presence = await import('../src/lib/presence.server.ts');
const { createIeltsSubmissionToken, verifyIeltsSubmissionToken } = await import('../src/lib/ielts/submission-token.server.ts');
const { createToeflSubmissionToken, verifyToeflSubmissionToken } = await import('../src/lib/toefl/submission-token.server.ts');
const { createGoetheSubmissionToken, verifyGoetheSubmissionToken } = await import('../src/lib/goethe/submission-token.server.ts');

const id = '12345678-1234-4123-8123-123456789abc';
const email = 'test@fixture.invalid';
const exam = ['ielts', 'set-1'];
const applicationSecret = 'local-app-signing-fixture-'.repeat(2);
const databaseSecret = 'sb_secret_' + 'local-server-fixture'.repeat(2);
const legacy = ['e30', Buffer.from(JSON.stringify({ role: 'service_role' })).toString('base64url'), 'synthetic'].join('.');
const requests = [];
const digest = (key, data) => createHmac('sha256', key).update(data).digest('hex');

beforeEach(t => {
  jar.clear();
  requests.length = 0;
  sent.length = 0;
  t.mock.property(process, 'env', {
    WELEARN_SIGNING_SECRET: applicationSecret,
    EXAM_VERIFICATION_SECRET: '',
    EXAM_PRACTICE_ACCESS: 'open',
    NEXT_PUBLIC_SUPABASE_URL: 'https://fixture.invalid',
    SUPABASE_SECRET_KEY: databaseSecret,
    SUPABASE_SERVICE_ROLE_KEY: legacy,
  });
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    requests.push({ path: new URL(url).pathname, body: options.body ? JSON.parse(options.body) : null });
    return Response.json(requests.at(-1).path.endsWith('/consume_ielts_rate_limit') ? true : id);
  });
});

test('signing keys are purpose-specific and cannot use any configured database credential', () => {
  const purposes = ['lead-receipt', 'exam-score', 'exam-verification', 'ielts-submission', 'goethe-submission',
    'toefl-submission', 'lead-rate', 'whatsapp-rate', 'presence-identity', 'presence-cookie'];
  assert.equal(new Set(purposes.map(name => signingKey(name).toString('hex'))).size, purposes.length);
  for (const name of ['SUPABASE_SECRET_KEY', 'SUPABASE_SERVICE_ROLE_KEY', 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
    'NEXT_PUBLIC_SUPABASE_ANON_KEY', 'SUPABASE_ANON_KEY', 'SUPABASE_PUBLISHABLE_KEY', 'SUPABASE_JWT_SECRET']) {
    const inert = 'synthetic-credential-for-rotation-tests-' + name;
    process.env[name] = inert;
    process.env.WELEARN_SIGNING_SECRET = ' ' + inert;
    assert.equal(signingKey('lead-rate'), null, name);
    process.env.WELEARN_SIGNING_SECRET = applicationSecret;
    process.env.EXAM_VERIFICATION_SECRET = inert;
    assert.equal(examVerificationKey(), null, name);
  }
  for (const value of [legacy, databaseSecret, 'sb_publishable_' + 'fixture'.repeat(6)]) {
    process.env.WELEARN_SIGNING_SECRET = value;
    process.env.EXAM_VERIFICATION_SECRET = value;
    assert.equal(signingKey('lead-rate'), null);
    assert.equal(examVerificationKey(), null);
  }
  process.env.WELEARN_SIGNING_SECRET = 'a'.repeat(31);
  assert.equal(signingKey('lead-rate'), null);
});

test('existing dedicated verification secret preserves the exact email digest and signed cookies', async () => {
  process.env.EXAM_VERIFICATION_SECRET = 'previous-dedicated-fixture';
  assert.equal(practice.examVerificationDigest('lead-email', email),
    digest(process.env.EXAM_VERIFICATION_SECRET, JSON.stringify(['lead-email', email])));
  await practice.grantVerifiedExamEmail(...exam, email);
  await practice.grantOpenExamResult(...exam, email, id);
  process.env.WELEARN_SIGNING_SECRET += '-rotated';
  process.env.SUPABASE_SECRET_KEY += '-rotated';
  assert.equal(await practice.hasVerifiedExamEmail(...exam, email), true);
  assert.equal(await practice.hasOpenExamResult(...exam, email), true);
  assert.equal(await practice.hasOpenExamResult(...exam, 'someone@fixture.invalid'), false);
  assert.equal(await practice.hasOpenExamResult('ielts', 'set-2'), false);
  process.env.EXAM_VERIFICATION_SECRET = legacy;
  assert.equal(await practice.hasVerifiedExamEmail(...exam, email), false);
  assert.equal(await practice.hasOpenExamResult(...exam), false);
  assert.throws(() => practice.examVerificationDigest('lead-email', email));
});

test('email challenge survives database rotation and never consumes quotas when secrets are absent', async () => {
  const input = { exam: exam[0], mockId: exam[1], email };
  assert.equal((await sendExamEmailCode(input)).ok, true);
  assert.equal(sent.length, 1);
  const code = sent[0].match(/<strong>(\d{6})<\/strong>/)[1];
  assert.equal(requests.length, 2);
  delete process.env.WELEARN_SIGNING_SECRET;
  assert.equal((await sendExamEmailCode(input)).ok, false);
  assert.equal((await confirmExamEmailCode({ ...input, code })).ok, false);
  assert.equal(sent.length, 1);
  assert.equal(requests.length, 2);
  process.env.WELEARN_SIGNING_SECRET = applicationSecret;
  delete process.env.SUPABASE_SECRET_KEY;
  assert.equal((await confirmExamEmailCode({ ...input, code })).ok, true);
  assert.equal((await confirmExamEmailCode({ ...input, code })).ok, false);
  assert.equal(await practice.hasVerifiedExamEmail(...exam, email), true);
  assert.equal(requests.length, 4);
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  assert.equal((await sendExamEmailCode(input)).ok, false);
  assert.equal(sent.length, 1);
  assert.equal(requests.length, 4);
});

test('open exam leads, score cookies and rate buckets survive a database key change', async () => {
  const lead = { name: 'Example', email, whatsapp: '+12025550101', examSlug: exam[0], mockId: exam[1],
    source: 'exam-results', contactConsent: true };
  assert.equal((await saveLead(lead)).ok, false);
  assert.equal(requests.length, 0);
  await practice.grantVerifiedExamEmail(...exam, email);
  const result = await saveLead(lead);
  assert.equal(result.ok, true);
  assert.equal(requests[0].path, '/rest/v1/rpc/capture_public_lead');
  assert.match(requests[0].body.p_rate_key, /^[a-f0-9]{64}$/);
  assert.equal(requests[0].body.p_lead.profile_data.email_verified, true);
  assert.equal(jar.get('wl_exam_result_ielts').httpOnly, true);
  assert.equal(jar.get('wl_exam_result_ielts').maxAge, 7200);
  await score.grantExamScoreAccess(id, exam[0]);
  const scoreCookie = jar.get('wl_exam_score_ielts');
  assert.equal(scoreCookie.maxAge, 43200);
  assert.equal(scoreCookie.httpOnly, true);
  assert.match(scoreCookie.value, /^[a-f0-9-]{36}\.[a-f0-9]{64}$/);
  delete process.env.SUPABASE_SECRET_KEY;
  assert.equal(await practice.hasVerifiedExamEmail(...exam, email), true);
  assert.equal(await score.canScoreExamPractice(...exam), true);
  assert.equal(verifyExamLeadReceipt(result.receipt, ...exam), true);
  assert.deepEqual(await saveLead(lead), result);
  assert.equal(requests[1].body.p_rate_key, requests[0].body.p_rate_key);
  await score.grantExamScoreAccess(id, exam[0]);
  assert.deepEqual(jar.get('wl_exam_score_ielts'), scoreCookie);
  const oldReceipt = id + '.' + digest(legacy, 'exam-review-v1:' + id + ':' + exam.join(':'));
  assert.equal(verifyExamLeadReceipt(oldReceipt, ...exam), false);
  process.env.WELEARN_SIGNING_SECRET += '-changed';
  assert.equal(await practice.hasVerifiedExamEmail(...exam, email), false);
  assert.equal(await score.canScoreExamPractice(...exam), false);
  assert.equal(verifyExamLeadReceipt(result.receipt, ...exam), false);
});

test('presence cookies and bot identifiers are independent of database credentials', async () => {
  const cookie = presence.createPresenceCookieValue();
  const [visitor] = cookie.split('.');
  process.env.VERCEL_ENV = 'production';
  const bot = { headers: new Headers({ 'user-agent': 'fixturebot' }), nextUrl: { pathname: '/home' } };
  await presence.recordBotPresence(bot);
  process.env.SUPABASE_SECRET_KEY += '-rotated';
  assert.equal(presence.readPresenceCookieValue(cookie), visitor);
  assert.equal(presence.readPresenceCookieValue(visitor + '.' + digest(legacy, visitor)), null);
  assert.equal(presence.readPresenceCookieValue(visitor + '.' + 'á'.repeat(64)), null);
  await presence.recordBotPresence(bot);
  const rows = requests.filter(request => request.body?.session_key);
  assert.equal(rows.length, 2);
  assert.match(rows[0].body.session_key, /^[a-f0-9]{64}$/);
  assert.equal(rows[1].body.session_key, rows[0].body.session_key);
  process.env.WELEARN_SIGNING_SECRET += '-changed';
  assert.equal(presence.readPresenceCookieValue(cookie), null);
});

test('missing signing configuration cannot authorize an exam or persist an unsigned lead', async t => {
  const receipt = createExamLeadReceipt(id, ...exam);
  const cookie = presence.createPresenceCookieValue();
  await practice.grantOpenExamResult(...exam, email, id);
  delete process.env.WELEARN_SIGNING_SECRET;
  assert.equal(verifyExamLeadReceipt(receipt, ...exam), false);
  assert.throws(() => createExamLeadReceipt(id, ...exam));
  assert.equal(await practice.hasOpenExamResult(...exam), false);
  await assert.rejects(score.grantExamScoreAccess(id, exam[0]));
  assert.equal(presence.isPresenceStorageConfigured(), false);
  assert.equal(presence.createPresenceCookieValue(), null);
  assert.equal(presence.readPresenceCookieValue(cookie), null);
  t.mock.method(console, 'error', () => {});
  assert.equal((await saveLead({ name: 'Example', source: 'contact', whatsapp: '+12025550101' })).ok, false);
  assert.equal(requests.length, 0);
});

for (const [name, create, verify, lifetime] of [
  ['IELTS', createIeltsSubmissionToken, verifyIeltsSubmissionToken, 7200],
  ['TOEFL', createToeflSubmissionToken, verifyToeflSubmissionToken, 7200],
  ['Goethe', createGoetheSubmissionToken, verifyGoetheSubmissionToken, 30 * 86400],
]) {
  test(name + ' submission links retain lifetime and reject invalid signatures', t => {
    const now = 1_800_000_000;
    const clock = t.mock.method(Date, 'now', () => now * 1000);
    const token = create(id);
    const expires = now + lifetime;
    assert.equal(Number(token.split('.')[0]), expires);
    const message = name === 'Goethe' ? id + ':' + expires + ':goethe-a1'
      : (name === 'TOEFL' ? 'toefl:' : '') + id + ':' + expires;
    const oldSignature = createHmac('sha256', legacy).update(message).digest('base64url');
    assert.equal(verify(id, expires + '.' + oldSignature), false);
    process.env.SUPABASE_SECRET_KEY += '-rotated';
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    assert.equal(verify(id, token), true);
    assert.equal(verify(id + 'a', token), false);
    assert.equal(verify(id, token + '.extra'), false);
    clock.mock.mockImplementation(() => (now + lifetime + 1) * 1000);
    assert.equal(verify(id, token), false);
    clock.mock.mockImplementation(() => now * 1000);
    process.env.WELEARN_SIGNING_SECRET += '-changed';
    assert.equal(verify(id, token), false);
    delete process.env.WELEARN_SIGNING_SECRET;
    assert.equal(verify(id, token), false);
    assert.throws(() => create(id));
  });
}

for (const examName of ['Ielts', 'Toefl', 'Goethe']) {
  test(examName + ' refuses to prepare a submission before quota, upload or storage without signing or DB keys', async () => {
    const handler = (await import('../src/lib/' + examName.toLowerCase() + '/submission.server.ts'))['handle' + examName + 'SubmissionRequest'];
    const prepare = () => handler(new Request('https://fixture.invalid/', {
      method: 'POST', body: JSON.stringify({ action: 'prepare', payload: {} }),
    }), 'set-9999');
    assert.equal((await prepare()).status, 404, 'valid configuration reaches mock validation');
    delete process.env.WELEARN_SIGNING_SECRET;
    assert.equal((await prepare()).status, 503);
    process.env.WELEARN_SIGNING_SECRET = legacy;
    assert.equal((await prepare()).status, 503);
    process.env.WELEARN_SIGNING_SECRET = applicationSecret;
    delete process.env.SUPABASE_SECRET_KEY;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    assert.equal((await prepare()).status, 503);
    assert.equal(requests.length, 0);
  });
}
