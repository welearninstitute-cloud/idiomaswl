import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';

import { inspectDiagnosticSupabase } from '../scripts/lib/diagnostic-supabase-inspection.mjs';
import {
  createScriptAdmin,
  supabaseAdminConfig,
  supabaseApiKeyHeaders,
  supabaseDiagnosticPublicKey,
  supabaseFetch,
  supabaseOrigin,
} from '../scripts/lib/supabase-admin.mjs';

const origin = 'https://project.example.test';
const secret = 'sb_secret_example';
const publishable = 'sb_publishable_example';
const legacy = role => `dummy.${Buffer.from(JSON.stringify({ role })).toString('base64url')}.dummy`;
const serverEnv = {
  NEXT_PUBLIC_SUPABASE_URL: ` ${origin}/ `,
  SUPABASE_SECRET_KEY: ` ${secret} `,
  SUPABASE_SERVICE_ROLE_KEY: legacy('service_role'),
};
const publicEnv = {
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: ` ${publishable} `,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: legacy('anon'),
};

test('scripts prefer modern keys and keep legacy roles available when modern settings are blank', () => {
  assert.deepEqual(supabaseAdminConfig(serverEnv), { endpoint: origin, adminKey: secret });
  assert.equal(supabaseDiagnosticPublicKey(publicEnv), publishable);
  assert.equal(supabaseAdminConfig({ ...serverEnv, SUPABASE_SECRET_KEY: ' ' }).adminKey, legacy('service_role'));
  assert.equal(supabaseDiagnosticPublicKey({ ...publicEnv, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: ' ' }), legacy('anon'));
  assert.equal(supabaseDiagnosticPublicKey({ SUPABASE_PUBLISHABLE_KEY: publishable }), publishable);
});

test('scripts reject missing, malformed or reversed credentials without echoing them or trying older keys', () => {
  for (const key of [publishable, legacy('anon'), legacy('authenticated'), 'bad.key.value', 'invalid\nkey']) {
    assert.throws(() => supabaseAdminConfig({ ...serverEnv, SUPABASE_SECRET_KEY: key }),
      error => error.message.includes('SUPABASE_SECRET_KEY') && !error.message.includes(key));
  }
  for (const key of [secret, legacy('service_role')]) {
    assert.throws(() => supabaseDiagnosticPublicKey({ ...publicEnv, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: key }),
      error => error.message.includes('PUBLISHABLE_KEY') && !error.message.includes(key));
  }
  assert.throws(() => supabaseApiKeyHeaders(publishable, secret), /token de usuario/);
  assert.throws(() => supabaseAdminConfig({ NEXT_PUBLIC_SUPABASE_URL: origin }), /SUPABASE_SECRET_KEY/);
  assert.throws(() => supabaseAdminConfig({ SUPABASE_SECRET_KEY: secret }), /NEXT_PUBLIC_SUPABASE_URL/);
});

test('only an explicit HTTPS origin or a local HTTP instance is accepted', () => {
  assert.equal(supabaseOrigin('http://127.0.0.1:54321/'), 'http://127.0.0.1:54321');
  for (const value of ['http://project.example.test', 'ftp://localhost', `${origin}/?key=${secret}`,
    `https://${secret}@project.example.test`, secret]) {
    assert.throws(() => supabaseOrigin(value),
      error => error.message.includes('NEXT_PUBLIC_SUPABASE_URL') && !error.message.includes(secret));
  }
});

for (const modern of [true, false]) {
  test(`SDK scripts authenticate REST and Storage with ${modern ? 'opaque' : 'legacy'} keys`, async () => {
    const requests = [];
    const env = { ...serverEnv, SUPABASE_SECRET_KEY: modern ? secret : '' };
    const { client } = createScriptAdmin(env, async (url, init) => {
      requests.push({ url: String(url), init });
      return Response.json([]);
    });
    assert.equal((await client.from('lessons').select('id')).error, null);
    assert.equal((await client.storage.listBuckets()).error, null);
    assert.equal((await client.storage.from('bucket').upload('audio.mp3', new Uint8Array([1]))).error, null);
    assert.equal(requests.length, 3);
    for (const { url, init } of requests) {
      assert.equal(new URL(url).origin, origin);
      assert.equal(init.redirect, 'error');
      assert.equal(init.headers.get('apikey'), modern ? secret : legacy('service_role'));
      assert.equal(init.headers.get('authorization'), modern ? null : `Bearer ${legacy('service_role')}`);
    }
    const session = `Bearer ${legacy('authenticated')}`;
    const result = await client.from('lessons').select('id').setHeader('Authorization', session);
    assert.equal(result.error, null);
    assert.equal(requests.at(-1).init.headers.get('authorization'), session);
  });
}

test('transport errors and diagnostic receipts never reflect credentials from the response', async () => {
  const request = supabaseFetch(async () => { throw new Error(secret); });
  await assert.rejects(request(origin), error => !String(error).includes(secret) && !error.cause);
  const receipt = await inspectDiagnosticSupabase({
    endpoint: origin, adminKey: secret, publicKey: publishable, expectedMigration: 'migration.sql',
    fetchImpl: async () => Response.json({ code: secret, message: publishable }, { status: 403 }),
  });
  assert.equal(receipt.decision, 'HOLD');
  assert.doesNotMatch(JSON.stringify(receipt), /sb_secret_|sb_publishable_/);
});

test('utility entry points fail before any request if the server key is missing', () => {
  for (const script of ['seed-korean-day1', 'upload-cycle-audio', 'list-storage',
    'audit-ielts-submission-batches', 'inspect-diagnostic-supabase', 'upload-diagnostic-legacy-audio']) {
    const result = spawnSync(process.execPath, [
      '--input-type=module', '--eval',
      `globalThis.fetch = () => process.exit(3); await import('./scripts/${script}.mjs');`,
      '--', 'script', '--execute',
    ], { cwd: new URL('../', import.meta.url), env: { NEXT_PUBLIC_SUPABASE_URL: origin }, encoding: 'utf8' });
    assert.equal(result.status, 1, script);
    assert.match(result.stderr, /SUPABASE_SECRET_KEY/, script);
  }
});
