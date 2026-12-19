import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import test from 'node:test';
import { ALL_ADMIN_EMAILS } from '../src/lib/config/admins.ts';
import { CHATLAB_LANGUAGES } from '../src/lib/student-dashboard/chatlab-languages.ts';
import { classRun, summarizeClass } from '../src/lib/student-dashboard/chatlab-class.ts';

// Supply a local identity and mock HTTP below. Keep the real admin guard,
// Supabase query builder, snapshot validator and dashboard projection.
const session = 'data:text/javascript,' + encodeURIComponent(`
  let user;
  export function signIn(value) { user = value }
  export function createClient() { return { auth: { getUser: () => ({ data: { user } }) } } }
`);
registerHooks({ resolve(specifier, context, next) {
  if (specifier === 'server-only') return { shortCircuit: true, url: 'data:text/javascript,export{}' };
  if (specifier === '@/lib/supabase/server') return { shortCircuit: true, url: session };
  if (specifier.startsWith('@/')) return next(new URL('../src/' + specifier.slice(2) + '.ts', import.meta.url).href, context);
  if (specifier.startsWith('./chatlab-')) return next(specifier + '.ts', context);
  return next(specifier, context);
} });
const { signIn } = await import(session);
const { savedChatLab } = await import('../src/lib/student-dashboard/chatlab-progress.server.ts');
const { loadChatLabClass } = await import('../src/lib/student-dashboard/chatlab-class.server.ts');

const english = CHATLAB_LANGUAGES[0];
const contacts = ['mia', 'zoe', 'eli', 'ivy', 'jay', 'ben', 'sam', 'dan', 'leo', 'gus', 'ray'];
const date = '2026-12-19T15:00:00.000Z';
function snapshot(language = english) {
  return {
    v: 1, pack: language.pack,
    groups: { office: { round: 0, answers: {} }, girls: { round: 0, answers: {} } },
    chats: Object.fromEntries(contacts.map(id => [id, []])),
    open: ['ivy', 'gus'], mail: [],
  };
}
function row(snapshot, cursor) {
  return { last_stage: JSON.stringify({ snapshot, cursor }), completed_at: date };
}
function project(id, snap, cursor) {
  const language = CHATLAB_LANGUAGES.find(item => item.pack === snap.pack);
  const saved = savedChatLab(row(snap, cursor), language);
  assert.ok(saved);
  const run = classRun(id, language.id, saved);
  for (const key of ['turns', 'missions', 'attempted', 'first']) assert.equal(run[key], saved[key]);
  return run;
}

test('one wrong answer before the first completed turn is visible, including language and option', () => {
  const runs = CHATLAB_LANGUAGES.map(language => {
    const snap = snapshot(language);
    snap.groups.office.answers.off_a = [1];
    return project('one', snap, { active: 'ivy', room: 'office', dm: '', focus: '' });
  });
  const summary = summarizeClass(runs, 'office-1');
  assert.equal(runs[0].activeSection, 'office-1');
  assert.equal(summary.students, 1);
  assert.equal(summary.turns, 0);
  assert.equal(summary.pending, 8);
  assert.deepEqual(summary.exercises.map(ex => ex.language), CHATLAB_LANGUAGES.map(language => language.id));
  assert.deepEqual(summary.exercises[0].options, [0, 1, 0]);
  assert.equal(summarizeClass(runs, 'girls-1').students, 0);
});

test('a private follow-up blocks a group mission without treating its decision as wrong', () => {
  const snap = snapshot();
  snap.groups.girls.answers = { grl_a: [1, 2, 0], grl_b: [1] };
  const run = project('one', snap, { active: 'zoe', room: '', dm: 'grl_d', focus: '' });
  assert.equal(run.activeSection, 'girls-1');
  assert.equal(run.turns, 2);
  assert.equal(run.sections[0].privatePending, true);
  assert.equal(run.attempted, 1);
  assert.equal(run.corrected, 1);
  assert.equal(run.pending, 0);
  snap.groups.girls.answers.grl_d = [2];
  snap.groups.girls.answers.grl_f = [2, 1];
  snap.open.push('mia');
  const resumed = project('one', snap);
  assert.equal(resumed.sections[0].privatePending, false);
  assert.equal(resumed.turns, 2);
  assert.equal(resumed.pending, 1);
  assert.equal(resumed.wrong, 2);
  assert.equal(summarizeClass([resumed]).exercises[0].turn, 3);
});

test('a personal chat can reveal a solution, with retries and story decisions excluded from counts', () => {
  const snap = snapshot();
  snap.chats.ivy = [[1, 1], [0], [2, 0], [2]];
  snap.mail = [['offer_ben', 2]];
  const run = project('one', snap, { active: 'ivy', room: '', dm: '', focus: '' });
  assert.equal(run.activeSection, 'ivy');
  assert.deepEqual([run.attempted, run.first, run.wrong, run.unresolved, run.corrected, run.pending], [4, 1, 3, 1, 1, 1]);
  assert.deepEqual([run.sections[0].turns, run.sections[0].total], [3, 15]);
  const { exercises } = summarizeClass([run], 'ivy');
  assert.equal(exercises.length, 4);
  assert.equal(exercises.find(ex => ex.id === 'ivy1').unresolved, 1);
  assert.deepEqual(exercises.find(ex => ex.id === 'ivy3').options, [0, 0, 1]);
  assert.doesNotMatch(JSON.stringify(run), /cursor|snapshot|offer_ben|last_stage/);
});

test('all six missions in the v4 packs map to unique clips and match the individual score', () => {
  const snap = snapshot();
  snap.open = contacts;
  for (const [room, prefix] of [['office', 'off_'], ['girls', 'grl_']]) {
    const group = snap.groups[room];
    group.round = 2;
    for (let index = 0; index < 3; index++) {
      const key = slot => prefix + String.fromCharCode(97 + 8 * index + slot);
      group.answers[key(0)] = [2, 0];
      group.answers[key(1)] = [index];
      group.answers[key(2 + index)] = [2];
      group.answers[key(5)] = [0];
      group.answers[key(6)] = [1, 2, 0];
      group.answers[key(7)] = [2];
    }
  }
  const run = project('one', snap, { active: 'ivy', room: 'girls', dm: '', focus: '' });
  assert.equal(run.activeSection, 'girls-3');
  const summary = summarizeClass([run]);
  assert.deepEqual([summary.turns, summary.missions, summary.attempted, summary.first, summary.corrected], [30, 6, 18, 6, 12]);
  assert.equal(summary.exercises.length, 18);
  const section = summarizeClass([run], 'office-2');
  assert.equal(section.missions, 1);
  assert.deepEqual(section.exercises.map(ex => ex.id).sort(), ['off_i', 'off_n', 'off_o']);
});

test('ranking counts distinct learners per exercise, separating retries and first-answer distractors', () => {
  const runs = [[1, 0], [0], [2, 1, 0], [2]].map((picks, index) => {
    const snap = snapshot();
    snap.groups.office.answers = { off_a: picks };
    snap.groups.girls.answers = { grl_a: index === 0 ? [2] : [0] };
    return project(String(index), snap);
  });
  const summary = summarizeClass(runs);
  assert.equal(summary.students, 4);
  assert.equal(summary.attempted, 8);
  assert.equal(summary.wrong, 4);
  assert.deepEqual(summary.exercises[0], {
    id: 'off_a', sectionId: 'office-1', language: english.id, turn: 1,
    options: [1, 1, 2], misses: [['0', 1, 'corrected'], ['2', 2, 'corrected'], ['3', 2, 'pending']],
    attempted: 4, first: 1, wrong: 3, corrected: 2, pending: 1, unresolved: 0,
  });
  assert.equal(summarizeClass(runs, 'girls-1').wrong, 1);
});

test('only verified admins can read paginated class data, including learners without saves', async t => {
  const env = { NEXT_PUBLIC_SUPABASE_URL: 'https://local-fixture.invalid', SUPABASE_SECRET_KEY: 'sb_secret_' + 'local-fixture' };
  for (const [key, value] of Object.entries(env)) {
    const old = process.env[key];
    process.env[key] = value;
    t.after(() => { if (old === undefined) delete process.env[key]; else process.env[key] = old; });
  }
  const tables = {
    profiles: [
      { id: 'a', full_name: 'Ale', email: 'a@example.org' },
      { id: 'b', full_name: null, email: 'b@example.org' },
      { id: 'c', full_name: 'Carolina', email: 'c@example.org' },
    ],
    user_progress: [
      { id: 1, user_id: 'a', step_id: english.id, ...row(snapshot()) },
      { id: 2, user_id: 'b', step_id: english.id, last_stage: '{bad', completed_at: date },
      { id: 3, user_id: 'staff', step_id: english.id, ...row(snapshot()) },
      { id: 4, user_id: 'a', step_id: CHATLAB_LANGUAGES[1].id, ...row(snapshot(CHATLAB_LANGUAGES[1])) },
    ],
  };
  const calls = [];
  let fail = false;
  t.mock.method(globalThis, 'fetch', async input => {
    const url = new URL(input instanceof Request ? input.url : input);
    const table = url.pathname.split('/').at(-1);
    const params = url.searchParams;
    calls.push(table);
    assert.equal(url.origin, env.NEXT_PUBLIC_SUPABASE_URL);
    assert.equal(params.get('order'), 'id.asc');
    if (table === 'profiles') assert.equal(params.get('role'), 'eq.user');
    else {
      assert.equal(params.get('course_slug'), 'eq.chatlab');
      assert.equal(params.get('step_id'), 'in.(' + CHATLAB_LANGUAGES.map(item => item.id).join(',') + ')');
    }
    const after = params.get('id')?.slice(3);
    if (fail && after) return Response.json({ message: 'Failed' }, { status: 400 });
    const remaining = tables[table].filter(entry => !after || entry.id > after);
    return Response.json(remaining.slice(0, 2), { headers: { 'content-range': '0-1/' + remaining.length } });
  });
  signIn({ email: 'other@example.org', email_confirmed_at: date });
  assert.equal(await loadChatLabClass(), null);
  signIn({ email: ALL_ADMIN_EMAILS[0], email_confirmed_at: null });
  assert.equal(await loadChatLabClass(), null);
  assert.deepEqual(calls, []);
  signIn({ email: ALL_ADMIN_EMAILS[0], email_confirmed_at: date });
  const data = await loadChatLabClass();
  assert.deepEqual(calls, ['profiles', 'profiles', 'user_progress', 'user_progress']);
  assert.deepEqual(data.students.map(student => student.name), ['Ale', 'b@example.org', 'Carolina']);
  assert.deepEqual(data.runs.map(run => run.studentId), ['a', 'a']);
  assert.equal(data.invalid, 1);
  fail = true;
  await assert.rejects(loadChatLabClass(), /No se pudo cargar/);
});
