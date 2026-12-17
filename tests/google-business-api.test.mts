import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import {
  checkGoogle, GoogleError, googleConfigured, readGooglePost, scheduleGoogle, sendingEnabled,
} from '../src/lib/google-business/google.server.ts';

const location = { name: 'locations/456', metadata: { placeId: 'ChIJjWcQ2Q8_aI4RhKQ_cXs85IY' } };
const parent = 'accounts/123/locations/456/localPosts';
const postsUrl = 'https://mybusiness.googleapis.com/v4/' + parent;
const post = { name: parent + '/1234567890123456789', state: 'SCHEDULED' };
const draft = {
  summary: 'Conoce la preparación para IELTS en Bucaramanga.',
  url: 'https://www.idiomaswl.com/preparacion-ielts?utm_source=google',
  scheduledTime: new Date(Date.now() + 86_400_000).toISOString(),
};

type Reply = Response | Error;
function setup(t: TestContext, replies: Reply[]) {
  const env = {
    GBP_CLIENT_ID: 'mock-client', GBP_CLIENT_SECRET: 'mock-secret', GBP_REFRESH_TOKEN: 'mock-refresh',
    GBP_ACCOUNT_ID: '123', GBP_LOCATION_ID: '456', GBP_PUBLISH_ENABLED: 'true',
  };
  for (const [key, value] of Object.entries(env)) {
    const original = process.env[key];
    process.env[key] = value;
    t.after(() => { if (original === undefined) delete process.env[key]; else process.env[key] = original; });
  }
  const calls: { url: string; init: RequestInit }[] = [];
  t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    const reply = replies.shift();
    if (reply instanceof Error) throw reply;
    assert.ok(reply, 'unexpected fetch');
    return reply;
  });
  return calls;
}

const auth = () => Response.json({ access_token: 'mock-token' });
const preflight = () => [auth(), Response.json(location), Response.json({})];
const safeError = (uncertain: boolean) => (error: unknown) => {
  assert.ok(error instanceof GoogleError);
  assert.equal(error.uncertain, uncertain);
  assert.doesNotMatch(error.message, /mock-|sensitive/);
  return true;
};

test('credentials and write authorization are independent and require exact server settings', async t => {
  const calls = setup(t, preflight());
  delete process.env.GBP_PUBLISH_ENABLED;
  assert.equal(googleConfigured(), true);
  assert.equal(sendingEnabled(), false);
  await assert.rejects(scheduleGoogle(draft), safeError(false));
  assert.equal(calls.length, 0);
  await checkGoogle();
  assert.deepEqual(calls.map(c => c.url), [
    'https://oauth2.googleapis.com/token',
    'https://mybusinessbusinessinformation.googleapis.com/v1/locations/456?readMask=name,metadata',
    postsUrl + '?pageSize=1',
  ]);
  assert.equal(calls[0].init.method, 'POST');
  assert.equal((calls[0].init.body as URLSearchParams).get('grant_type'), 'refresh_token');
  assert.ok(calls.slice(1).every(c => !c.init.method && new Headers(c.init.headers).get('Authorization') === 'Bearer mock-token'));
  assert.ok(calls.every(c => c.init.cache === 'no-store' && c.init.redirect === 'error'));
  process.env.GBP_LOCATION_ID = '456/other';
  assert.equal(googleConfigured(), false);
  await assert.rejects(checkGoogle(), safeError(false));
  assert.equal(calls.length, 3);
});

test('create requests use verified target, future scheduling, a single local CTA and no extra properties', async t => {
  const calls = setup(t, [...preflight(), Response.json({ ...post, summary: 'unused' })]);
  const input = { ...draft, media: [], topicType: 'OFFER' };
  assert.deepEqual(await scheduleGoogle(input), post);
  assert.equal(calls.length, 4);
  assert.equal(calls[3].url, postsUrl);
  assert.equal(calls[3].init.method, 'POST');
  assert.deepEqual(JSON.parse(String(calls[3].init.body)), {
    languageCode: 'es', topicType: 'STANDARD', scheduledTime: draft.scheduledTime,
    summary: draft.summary, callToAction: { actionType: 'LEARN_MORE', url: draft.url },
  });
});

test('invalid drafts are rejected before contacting Google', async t => {
  const calls = setup(t, []);
  for (const field of [
    { summary: ' ' }, { summary: 'x'.repeat(1501) }, { scheduledTime: '2020-01-01T00:00:00Z' },
    { scheduledTime: '2099-01-01T00:00:00' }, { url: 'http://www.idiomaswl.com/' },
    { url: 'https://www.idiomaswl.com.example.org' }, { url: 'https://user@www.idiomaswl.com/' },
  ]) await assert.rejects(scheduleGoogle({ ...draft, ...field }), safeError(false));
  assert.equal(calls.length, 0);
});

test('wrong Place ID, expired grant and API errors cannot trigger a write', async t => {
  const calls = setup(t, [
    auth(), Response.json({ name: location.name, metadata: { placeId: 'other' } }),
    Response.json({ error: 'mock-refresh' }, { status: 400 }),
    auth(), Response.json(location), new Response('sensitive', { status: 403 }),
    new Error('mock-token'),
  ]);
  for (let i = 0; i < 4; i++) await assert.rejects(scheduleGoogle(draft), safeError(false));
  assert.equal(calls.length, 7);
  assert.ok(calls.every(c => c.url !== postsUrl));
});

test('create failures are classified for reconciliation, without retries or private details', async t => {
  const cases: [Reply, boolean][] = [
    [new Response('sensitive', { status: 400 }), false],
    [new Response('sensitive', { status: 503 }), true],
    [new Error('sensitive'), true],
    [new Response('not JSON'), true],
    [Response.json({ name: post.name }), true],
    [Response.json({ ...post, name: parent + '/../other' }), true],
  ];
  const calls = setup(t, cases.flatMap(([reply]) => [...preflight(), reply]));
  for (const [, uncertain] of cases) await assert.rejects(scheduleGoogle(draft), safeError(uncertain));
  assert.equal(calls.filter(call => call.url === postsUrl).length, cases.length);
});

test('readback is scoped to one existing post and works when writes are disabled', async t => {
  const live = { ...post, state: 'LIVE' };
  const calls = setup(t, [auth(), Response.json(location), Response.json(live)]);
  process.env.GBP_PUBLISH_ENABLED = 'false';
  for (const name of [post.name.replace('123/', '333/'), post.name.replace('/456/', '/444/'), parent + '/../other']) {
    await assert.rejects(readGooglePost(name), safeError(false));
  }
  assert.equal(calls.length, 0);
  assert.deepEqual(await readGooglePost(post.name), live);
  assert.equal(calls[2].url, postsUrl + '/1234567890123456789');
});
