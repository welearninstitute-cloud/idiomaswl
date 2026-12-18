import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { registerHooks } from 'node:module';
import { beforeEach, test } from 'node:test';

import { assertCredentialPolicy } from '../config/credential-policy.ts';
import { containsSupabaseSecret } from '../scripts/check-supabase-keys.mjs';
import { createClient as createBrowserClient } from '../src/lib/supabase/client.ts';
import { publicSupabaseConfig } from '../src/lib/supabase/public-config.ts';

// Only replace Next's request-local cookies. Exercise the real clients and fetch wrappers.
registerHooks({ resolve(specifier, context, nextResolve) {
  if (specifier === 'server-only') return { shortCircuit: true, url: 'data:text/javascript,export{}' };
  if (specifier === 'next/headers') return { shortCircuit: true, url: 'data:text/javascript,' +
    encodeURIComponent('export const cookies = async () => ({getAll: () => [], set() {}})') };
  if (specifier.startsWith('@/')) return nextResolve(new URL('../src/' + specifier.slice(2) + '.ts', import.meta.url).href, context);
  if (specifier.startsWith('.') && context.parentURL?.includes('/src/') && !specifier.endsWith('.ts')) {
    return nextResolve(specifier + '.ts', context);
  }
  return nextResolve(specifier, context);
} });
const { createAdminClient, isSupabaseAdminConfigured } = await import('../src/lib/supabase/admin.ts');
const { createClient: createServerClient } = await import('../src/lib/supabase/server.ts');
const { isIcfesPersistenceEnabled } = await import('../src/lib/icfes/product-config.server.ts');
const { persistWompiCheckoutStarted } = await import('../src/lib/wompi/persistence.ts');

const random = () => randomBytes(36).toString('base64url');
const encode = data => Buffer.from(JSON.stringify(data)).toString('base64url');
const token = role => [encode({alg: 'HS256'}), encode({role}), random()].join('.');
const server = 'sb_secret_' + random();
const browser = 'sb_publishable_' + random();
const user = token('authenticated');
const legacy = { NEXT_PUBLIC_SUPABASE_ANON_KEY: token('anon'), SUPABASE_SERVICE_ROLE_KEY: token('service_role') };
const modern = { NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: browser, SUPABASE_SECRET_KEY: server };
const origin = 'https://mock.invalid';
const production = { ...modern, NEXT_PUBLIC_SUPABASE_URL: origin, VERCEL_ENV: 'production', WELEARN_SIGNING_SECRET: random() };
const checkout = { reference: 'local', environment: 'sandbox', details: { planId: 'fixture', amountInCents: 100 } };

const calls = [];
beforeEach(t => {
  const env = { ...legacy, ...modern, NEXT_PUBLIC_SUPABASE_URL: origin, ICFES_PERSISTENCE_ENABLED: 'true' };
  for (const [key, value] of Object.entries(env)) {
    const old = process.env[key];
    t.after(() => { if (old === undefined) delete process.env[key]; else process.env[key] = old; });
    process.env[key] = ' ' + value + ' ';
  }
  process.env.ICFES_PERSISTENCE_ENABLED = 'true';
  calls.length = 0;
  t.mock.method(globalThis, 'fetch', async (input, init) => {
    const url = new URL(input instanceof Request ? input.url : input);
    assert.equal(url.origin, origin);
    const headers = new Headers(init?.headers);
    if ([server, legacy.SUPABASE_SERVICE_ROLE_KEY].includes(headers.get('apikey'))) {
      assert.equal(init.redirect, 'error');
    }
    calls.push([headers.get('apikey'), headers.get('authorization')]);
    return Response.json(url.pathname === '/auth/v1/user' ? { id: 'fixture' } : []);
  });
});

for (const mode of ['modern', 'overlap', 'legacy']) {
  test(mode + ' credentials across browser, SSR, auth, storage, Google queue, ICFES and Wompi', async () => {
    if (mode === 'legacy') for (const name of Object.keys(modern)) delete process.env[name];
    if (mode === 'modern') for (const name of Object.keys(legacy)) delete process.env[name];
    const pub = mode === 'legacy' ? legacy.NEXT_PUBLIC_SUPABASE_ANON_KEY : browser;
    const priv = mode === 'legacy' ? legacy.SUPABASE_SERVICE_ROLE_KEY : server;
    const expected = key => [key, mode === 'legacy' ? 'Bearer ' + key : null];
    assert.equal(isIcfesPersistenceEnabled(), true);
    const client = createBrowserClient();
    assert.equal((await client.from('catalog').select('id')).error, null);
    const ssr = await createServerClient();
    assert.equal((await ssr.from('catalog').select('id')).error, null);
    assert.equal((await ssr.auth.getUser(user)).data.user.id, 'fixture');
    const admin = createAdminClient();
    assert.equal((await admin.from('google_business_posts').select('id')).error, null);
    assert.equal((await admin.storage.listBuckets()).error, null);
    assert.equal(await persistWompiCheckoutStarted(checkout), 'saved');
    assert.deepEqual(calls, [expected(pub), expected(pub), [pub, 'Bearer ' + user],
      expected(priv), expected(priv), expected(priv)]);
  });
}

test('missing configuration skips optional persistence without any requests', async () => {
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  assert.equal(createBrowserClient(), null);
  assert.equal(isSupabaseAdminConfigured(), false);
  assert.equal(isIcfesPersistenceEnabled(), false);
  assert.equal(await persistWompiCheckoutStarted(checkout), 'skipped');
  assert.throws(createAdminClient);
  await assert.rejects(createServerClient);
  assert.equal(calls.length, 0);
});

test('rejects unsafe database URLs before creating a client', () => {
  for (const url of ['http://mock.invalid', 'https://ignored@mock.invalid', 'https://mock.invalid/?secret']) {
    process.env.NEXT_PUBLIC_SUPABASE_URL = url;
    assert.equal(isSupabaseAdminConfigured(), false);
    assert.equal(createBrowserClient(), null);
    assert.throws(createAdminClient);
  }
  assert.equal(calls.length, 0);
});

test('swapped keys fail without falling back to legacy keys or echoing values', () => {
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = server;
  process.env.SUPABASE_SECRET_KEY = browser;
  assert.throws(publicSupabaseConfig, e => !e.message.includes(server));
  assert.throws(createAdminClient, e => !e.message.includes(browser));
  assert.equal(isSupabaseAdminConfigured(), false);
  assert.equal(calls.length, 0);
});

test('production requires modern credentials and a separate signing key before bundling', () => {
  assert.doesNotThrow(() => assertCredentialPolicy({}));
  assert.doesNotThrow(() => assertCredentialPolicy(legacy));
  assert.doesNotThrow(() => assertCredentialPolicy({ ...production, ...legacy }));
  for (const name of Object.keys(production).filter(name => name !== 'VERCEL_ENV')) {
    assert.throws(() => assertCredentialPolicy({ ...production, ...legacy, [name]: '' }));
  }
  for (const wrong of [
    { WELEARN_SIGNING_SECRET: 'short' },
    { WELEARN_SIGNING_SECRET: server },
    { WELEARN_SIGNING_SECRET: legacy.SUPABASE_SERVICE_ROLE_KEY },
    { EXAM_VERIFICATION_SECRET: browser },
    { NEXT_PUBLIC_SUPABASE_ANON_KEY: legacy.SUPABASE_SERVICE_ROLE_KEY },
    { NEXT_PUBLIC_UNUSED: production.WELEARN_SIGNING_SECRET },
    { NEXT_PUBLIC_ANALYTICS: 'abc' + server },
    { NEXT_PUBLIC_SUPABASE_URL: 'http://mock.invalid' },
  ]) {
    assert.throws(() => assertCredentialPolicy({ ...production, ...wrong }),
      e => ![server, browser, production.WELEARN_SIGNING_SECRET, legacy.SUPABASE_SERVICE_ROLE_KEY]
        .some(key => e.message.includes(key)));
  }
});

test('source scan detects private keys and JWTs, ignoring public keys and session tokens', () => {
  for (const key of [server, legacy.SUPABASE_SERVICE_ROLE_KEY]) {
    assert.equal(containsSupabaseSecret("const key = '" + key + "'"), true);
  }
  for (const key of [browser, legacy.NEXT_PUBLIC_SUPABASE_ANON_KEY, user, 'SUPABASE_SECRET_KEY']) {
    assert.equal(containsSupabaseSecret(key), false);
  }
});
