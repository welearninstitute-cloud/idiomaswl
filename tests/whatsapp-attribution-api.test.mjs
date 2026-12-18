import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import test from 'node:test';

// Resolve the app alias in Node; execute the real handler, never call a live service.
registerHooks({ resolve(specifier, context, nextResolve) {
  if (specifier === 'server-only') return nextResolve(new URL('../node_modules/next/dist/compiled/server-only/empty.js', import.meta.url).href, context);
  return nextResolve(specifier.startsWith('@/')
    ? new URL(`../src/${specifier.slice(2)}.ts`, import.meta.url).href : specifier, context);
} });
const { POST } = await import('../src/app/api/whatsapp/attribution/route.ts');
const body = { reference: 'WL-111111111111111111111111', source_page: '/links', landing_page: '/blog/ielts',
  interaction: 'click', utm_source: 'instagram', channel: 'Untrusted client label' };
const request = (value = body, origin = 'https://www.idiomaswl.com') => new Request('https://www.idiomaswl.com/api/whatsapp/attribution', {
  method: 'POST', headers: { Origin: origin, Host: 'www.idiomaswl.com', 'Content-Type': 'application/json' }, body: JSON.stringify(value),
});

test('real HTTP handler rejects hostile/large data and surfaces persistence failures without redirects', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: 1_800_000_000_000 });
  const keys = ['NEXT_PUBLIC_WHATSAPP_ATTRIBUTION_ENABLED', 'NEXT_PUBLIC_SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY',
    'SUPABASE_SECRET_KEY', 'WELEARN_SIGNING_SECRET'];
  const saved = keys.map(key => process.env[key]);
  const originalFetch = globalThis.fetch;
  let calls = 0;
  const rateKeys = [];
  try {
    Object.assign(process.env, { NEXT_PUBLIC_WHATSAPP_ATTRIBUTION_ENABLED: 'true',
      NEXT_PUBLIC_SUPABASE_URL: 'https://local-fixture.invalid', SUPABASE_SECRET_KEY: 'sb_secret_' + 'first-fixture' });
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    delete process.env.WELEARN_SIGNING_SECRET;
    globalThis.fetch = async (_input, init) => {
      calls++;
      const data = JSON.parse(String(init?.body));
      assert.equal(data.p_intent.channel, 'Campaña etiquetada');
      assert.match(data.p_rate_key, /^[a-f0-9]{64}$/);
      rateKeys.push(data.p_rate_key);
      return Response.json(true);
    };
    assert.equal((await POST(request())).status, 503);
    assert.equal(calls, 0);
    process.env.WELEARN_SIGNING_SECRET = 'local-fixture-only-for-whatsapp-attribution';
    assert.equal((await POST(request())).status, 204);
    assert.equal(calls, 1);
    assert.equal((await POST(request(body, 'https://evil.example'))).status, 403);
    assert.equal((await POST(request(body, ''))).status, 403);
    assert.equal((await POST(request({ ...body, source_page: '/dashboard/admin' }))).status, 400);
    assert.equal((await POST(request({ ...body, reference: 'invalid' }))).status, 400);
    assert.equal((await POST(request({ ...body, extra: 'x'.repeat(5000) }))).status, 413);
    assert.equal(calls, 1);
    process.env.SUPABASE_SECRET_KEY = 'sb_secret_' + 'second-fixture';
    assert.equal((await POST(request())).status, 204);
    assert.equal(rateKeys[0], rateKeys[1], 'database rotation must preserve the daily rate bucket');
    process.env.WELEARN_SIGNING_SECRET += '-rotated';
    assert.equal((await POST(request())).status, 204);
    assert.notEqual(rateKeys[1], rateKeys[2]);
    delete process.env.SUPABASE_SECRET_KEY;
    assert.equal((await POST(request())).status, 503);
    assert.equal(calls, 3);
    process.env.SUPABASE_SECRET_KEY = 'sb_secret_' + 'second-fixture';
    globalThis.fetch = async () => Response.json(false);
    assert.equal((await POST(request())).status, 429);
    globalThis.fetch = async () => { throw new Error('Synthetic network failure'); };
    assert.equal((await POST(request())).status, 503);
    process.env.NEXT_PUBLIC_WHATSAPP_ATTRIBUTION_ENABLED = 'false';
    assert.equal((await POST(request())).status, 503);
  } finally {
    globalThis.fetch = originalFetch;
    keys.forEach((key, index) => { if (saved[index] === undefined) delete process.env[key]; else process.env[key] = saved[index]; });
  }
});
