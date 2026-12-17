import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GoogleError } from '../src/lib/google-business/google.server.ts';
import { bogotaTime, imageBrief, parseTime, trackedLink } from '../src/lib/google-business/posts.ts';
import { Conflict, type RecordPost } from '../src/lib/google-business/store.server.ts';
import { operate, type Edit } from '../src/lib/google-business/workflow.server.ts';

const key = 'ielts_bga';
const localTime = '2096-02-29T23:45';
const scheduledTime = '2096-03-01T04:45:00.000Z';
const source = { key, title: 'IELTS', path: '/preparacion-ielts', category: 'Piloto', summary: 'Propuesta', date: null };
const save = { key, op: 'save', revision: 0, text: '  Texto revisado  ', localTime } as const;
const approve = { key, op: 'approve', revision: 1 } as const;
const schedule = { key, op: 'schedule', revision: 2, confirmed: true } as const;
const manual = { key, op: 'manual', revision: 1, confirmed: true } as const;
const name = 'accounts/1/locations/2/localPosts/3';

function fixture() {
  let row: RecordPost | undefined;
  const db: Parameters<typeof operate>[2] = {
    async get(id, revision) {
      if (!row || row.source_key !== id || row.revision !== revision) throw new Conflict('Cambió la versión.');
      return { ...row };
    },
    async add(post) {
      if (row) throw new Conflict('Ya existe.');
      row = { ...post, revision: 1, status: 'draft', last_error: null, google_name: null, updated_at: new Date().toISOString() };
      return { ...row };
    },
    async change(before, patch) {
      if (!row || before.source_key !== row.source_key || before.revision !== row.revision || before.status !== row.status) {
        throw new Conflict('Versión en conflicto.');
      }
      row = { ...row, ...patch, revision: row.revision + 1, updated_at: new Date().toISOString() };
      return { ...row };
    },
  };
  const sent: unknown[] = [];
  const reads: string[] = [];
  const api: NonNullable<Parameters<typeof operate>[3]> = {
    sendingEnabled: () => true,
    async scheduleGoogle(post) {
      sent.push(post);
      return { name, state: 'SCHEDULED' };
    },
    async readGooglePost(id) {
      reads.push(id);
      return { name: id, state: 'LIVE' };
    },
  };
  const run = (input: Edit, catalog = [source]) => operate(input, catalog, db, api);
  return { run, api, db, sent, reads, current: () => row };
}

async function approved() {
  const f = fixture();
  assert.equal((await f.run(save)).post?.status, 'draft');
  assert.equal((await f.run(approve)).post?.status, 'approved');
  return f;
}

test('Bogotá dates round-trip across UTC midnight and drafts need a future date for approval', async () => {
  assert.equal(parseTime(localTime), scheduledTime);
  assert.equal(bogotaTime(scheduledTime), localTime);
  for (const invalid of ['2097-02-29T12:00', '2099-03-30T24:00', '2099-01-01', '2099-01-01T11:00Z']) {
    assert.equal((await fixture().run({ ...save, localTime: invalid })).error, true);
  }
  for (const time of ['', '2000-01-01T00:00']) {
    const f = fixture();
    assert.equal((await f.run({ ...save, localTime: time })).post?.status, 'draft');
    assert.ok((await f.run(approve)).error);
  }
});

test('stale saves, unapproved sends, editing approved text and bypassing confirmation are refused', async () => {
  const { run, api, sent, current } = fixture();
  await run(save);
  assert.ok((await run(save)).error);
  assert.ok((await run({ ...schedule, revision: 1 })).error);
  await run(approve);
  assert.ok((await run({ ...save, revision: 2 })).error);
  assert.ok((await run({ ...schedule, confirmed: false } as unknown as Edit)).error);
  assert.ok((await run(schedule, [{ ...source, path: '/cambio' }])).error);
  api.sendingEnabled = () => false;
  assert.ok((await run(schedule)).error);
  assert.equal(current()?.status, 'approved');
  assert.equal((await run({ op: 'reopen', key, revision: 2 })).post?.status, 'draft');
  assert.ok((await run({ ...save, revision: 2 })).error);
  assert.equal((await run({ ...save, revision: 3, text: 'Cambio' })).post?.summary, 'Cambio');
  assert.equal(sent.length, 0);
});

test('concurrent submissions reserve one write, derive the approved payload and sync by hidden Google ID', async () => {
  const { run, current, reads, sent } = await approved();
  const tampered = { ...schedule, text: 'Cambio', url: 'https://example.org', scheduledTime: '2000-01-01' };
  const results = await Promise.all([run(tampered), run(tampered)]);
  assert.equal(results.filter(r => r.error).length, 1);
  assert.equal(results.find(r => r.post)?.post?.status, 'scheduled');
  const url = 'https://www.idiomaswl.com/preparacion-ielts?utm_source=google&utm_medium=organic&utm_campaign=welearn_gbp_piloto&utm_content=ielts_bga';
  assert.deepEqual(sent, [{ summary: 'Texto revisado', url, scheduledTime }]);
  assert.throws(() => trackedLink(key, '//other.site'));
  assert.equal(current()?.google_name, name);
  const updated = await run({ key, op: 'refresh', revision: 4 });
  assert.deepEqual(reads, [name]);
  assert.equal(updated.post?.status, 'live');
  assert.ok(updated.post && !('google_name' in updated.post));
  assert.ok((await run({ ...schedule, revision: 5 })).error);
  assert.equal(sent.length, 1);
});

test('definite failures retain approval, ambiguous results block retries and redact raw exceptions', async () => {
  for (const cause of [new GoogleError('Revisa la cuota.', false), new GoogleError('Sin respuesta.'), new Error('private')]) {
    const { api, run } = await approved();
    let calls = 0;
    api.scheduleGoogle = async () => { calls++; throw cause; };
    const res = await run(schedule);
    assert.ok(res.error);
    assert.doesNotMatch(JSON.stringify(res), /private/);
    if (cause instanceof GoogleError && !cause.uncertain) {
      assert.equal(res.post?.status, 'approved');
      assert.equal(res.post?.last_error, cause.message);
    } else {
      assert.equal(res.post?.status, 'uncertain');
      assert.ok((await run({ ...schedule, revision: 4 })).error);
    }
    assert.equal(calls, 1);
  }
});

test('a lost database acknowledgement after Google accepts the post cannot trigger another send', async () => {
  const { run, db, sent, current } = await approved();
  const change = db.change;
  db.change = async (before, patch) => {
    if (patch.google_name) throw new Error('Timeout');
    return change(before, patch);
  };
  const response = await run(schedule);
  assert.ok(response.error);
  assert.match(response.message, /Google/);
  assert.equal(current()?.status, 'sending');
  assert.ok((await run({ ...schedule, revision: 3 })).error);
  assert.equal(sent.length, 1);
});

test('a manual record needs a confirmed saved revision, works without a date or API, and cannot be resent', async () => {
  const { run, current, api, sent, reads } = fixture();
  api.sendingEnabled = () => false;
  assert.ok((await run({ ...manual, revision: 0 })).error);
  await run({ ...save, localTime: '' });
  assert.ok((await run({ ...manual, confirmed: false } as unknown as Edit)).error);
  assert.ok((await run({ ...manual, confirmed: 'true' } as unknown as Edit)).error);
  assert.ok((await run(manual, [{ ...source, path: '/cambio' }])).error);
  assert.equal(current()?.status, 'draft');
  const result = await run(manual);
  assert.equal(result.post?.status, 'manual');
  assert.equal(result.post?.scheduled_at, null);
  assert.equal(result.post?.updated_at, current()?.updated_at);
  assert.equal(result.post?.revision, 2);
  assert.equal(current()?.google_name, null);
  assert.ok(result.post && !('google_name' in result.post) && !('updated_by' in result.post));

  api.sendingEnabled = () => true;
  for (const edit of [save, approve, schedule, manual, { key, op: 'refresh' }, { key, op: 'reopen' }] as const) {
    assert.ok((await run({ ...edit, revision: 2 })).error);
  }
  assert.equal(current()?.revision, 2);
  assert.deepEqual([sent, reads], [[], []]);
});

test('a manual confirmation releases the approved time and competes atomically with scheduling', async () => {
  const { run, sent, current } = await approved();
  assert.ok((await run(manual)).error);
  const [record, pending] = await Promise.all([run({ ...manual, revision: 2 }), run(schedule)]);
  assert.equal(record.post?.status, 'manual');
  assert.equal(current()?.scheduled_at, null);
  assert.ok(pending.error);
  assert.equal(sent.length, 0);

  const other = await approved();
  const [scheduled, late] = await Promise.all([other.run(schedule), other.run({ ...manual, revision: 2 })]);
  assert.equal(scheduled.post?.status, 'scheduled');
  assert.ok(late.error);
  assert.ok((await other.run({ ...manual, revision: 4 })).error);
  assert.equal(other.current()?.google_name, name);
  assert.equal(other.sent.length, 1);
});

test('las indicaciones de imagen conservan tildes, ejemplo y firma sin datos de cuenta', () => {
  const text = imageBrief('Clases de francés', '  Sur place ou à emporter ?  ');
  assert.match(text, /Idiomas WeLearn/);
  assert.match(text, /Clases de francés/);
  assert.ok(text.endsWith('Sur place ou à emporter ?'));
  assert.doesNotMatch(text, /utm_|https?:|GBP_|SUPABASE/);
});
