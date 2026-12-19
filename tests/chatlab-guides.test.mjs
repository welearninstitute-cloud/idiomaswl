// Run from the repository root with Node 24 --test tests/chatlab-*.test.mjs
import { registerHooks } from 'node:module';
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, statSync } from 'node:fs';
import { ALL_ADMIN_EMAILS } from '../src/lib/config/admins.ts';

const adminPath = '../src/app/(site)/dashboard/admin/chatlab/';
const fake = 'data:text/javascript,' + encodeURIComponent(`
  let user;
  export function signIn(value) { user = value }
  export function createClient() { return { auth: { getUser: () => ({ data: { user } }) } } }
`);
registerHooks({ resolve(name, context, next) {
  if (name === 'server-only') return { shortCircuit: true, url: 'data:text/javascript,export{}' };
  if (name === '@/lib/supabase/server') return { shortCircuit: true, url: fake };
  if (name.startsWith('@/')) return next(new URL('../src/' + name.slice(2) + '.ts', import.meta.url).href, context);
  if (name === './shared' || name === '../shared' || name === '../material.server') return next(name + '.ts', context);
  return next(name, context);
} });
const { signIn } = await import(fake);
const { languages, sections, normalize, guideHandouts } = await import(adminPath + 'shared.ts');
const { teachingGuide, errorLabels } = await import(adminPath + 'material.server.ts');
const { GET } = await import(adminPath + 'guia/route.ts');
const { GET: handout } = await import(adminPath + 'handout/route.ts');

function asset(src) {
  assert.match(src, /^\/chatlab\/v4\/assets\//);
  assert.ok(statSync('public' + src).size > 0);
}

for (const { id } of languages) {
  test(id + ' · group keys, translations, vocabulary, private follow-ups, audio and pictures', async () => {
    let scored = 0;
    const clips = new Set();
    const scenes = new Set();
    for (const section of sections) {
      const guide = await teachingGuide(id, section.id);
      assert.equal(guide.locale, id);
      assert.equal(guide.turns.length, section.group ? 5 : 15);
      asset(guide.image);
      if (section.group) {
        assert.ok(guide.goal && guide.vocab.every(w => w.turn >= 1 && w.turn <= 5));
        assert.ok(!scenes.has(guide.image), guide.image);
        scenes.add(guide.image);
        assert.ok(guide.context && guide.review.length && guide.lesson.objective && guide.lesson.practice);
        assert.equal(guide.turns[1].choices.filter(c => c.branch).length, 3);
        assert.ok(guide.vocab.filter(w => w.example).length >= 3);
      }
      const all = guide.turns.flatMap(t => [t, ...t.choices.flatMap(c => c.branch ? [c.branch] : [])]);
      for (const t of all) {
        assert.ok(!clips.has(t.id));
        clips.add(t.id);
        if (t.scored) scored++;
        assert.ok(t.line && t.term && t.meaning && t.plain && t.speaker);
        asset(t.portrait);
        asset(t.audio);
        assert.equal(t.choices.length, 3);
        if (section.group) {
          if (t.scored) assert.equal(t.note.traps.length, 2);
          else assert.equal(t.note?.traps, undefined);
          for (const line of [t.line, ...t.lead.map(pair => pair[1]), ...t.choices.flatMap(c => [c.say, c.reply])]) {
            assert.ok(guide.translations[line], line);
          }
        } else assert.equal(t.repair.length, 3);
      }
      assert.equal(new Set(guide.vocab.map(w => normalize(w.term))).size, guide.vocab.length);
      for (const word of guide.vocab) {
        assert.ok(word.meaning && word.category);
        if (word.turn) assert.ok(guide.turns[word.turn - 1]);
      }
    }
    assert.equal(clips.size, 213);
    assert.equal(scored, 183);
  });
}

test('the class sees the correct prompt and option labels, including French-specific lessons', async () => {
  const labels = await errorLabels({ runs: [
    { language: 'en-US', sections: [{ results: [['off_a', 1, 2], ['off_f', 3, 0], ['mia1', 1, 1]] }] },
    { language: 'fr-FR', sections: [{ results: [['off_a', 1, 1]] }] },
  ] });
  assert.equal(labels['en-US/off_a'].term, 'Run it by me');
  assert.equal(labels['en-US/off_f'], undefined);
  assert.equal(labels['en-US/mia1'].options.length, 3);
  assert.notEqual(labels['fr-FR/off_a'].term, labels['en-US/off_a'].term);
  const guide = await teachingGuide('en-US', 'office-1');
  assert.deepEqual(guide.turns[0].choices.map(c => c.say), labels['en-US/off_a'].options);
  assert.ok(guide.vocab.some(w => w.term === 'Run it by me' && w.category === 'Phrasal verb'));
  assert.ok(guide.vocab.some(w => w.term === 'pitch' && w.example));
  assert.equal((await teachingGuide('fr-FR', 'girls-2')).lesson.title, 'Las tazas en el concierto');
});

test('guide is restricted to verified admins, valid languages and known sections', async () => {
  const load = (query = 'lang=en-US&section=office-1') => GET(new Request('http://localhost/dashboard/admin/chatlab/guia?' + query));
  assert.equal((await load()).status, 404);
  signIn({ email: 'student@example.test', email_confirmed_at: '2026-12-01' });
  assert.equal((await load()).status, 404);
  signIn({ email: ALL_ADMIN_EMAILS[0], email_confirmed_at: '2026-12-01' });
  const result = await load();
  assert.equal(result.status, 200);
  assert.match(result.headers.get('cache-control'), /no-store/);
  for (const query of ['lang=unknown&section=mia', 'lang=fr-FR&lang=ja-JP&section=office-1', 'section=__proto__', 'section=office-4', 'section=dan&section=ben']) {
    assert.equal((await load(query)).status, 404);
  }
});

test('mission handouts require verified admins and an exact selection from the catalog', async t => {
  t.after(() => signIn(null));
  const load = query => handout(new Request('http://localhost/dashboard/admin/chatlab/handout?' + query));
  const full = 'lang=pt-BR&section=girls-3&edition=docente';
  for (const identity of [null, { email: 'student@example.test', email_confirmed_at: '2026-12-01' }, { email: ALL_ADMIN_EMAILS[0] }]) {
    signIn(identity);
    for (const query of ['edition=estudiante', 'edition=docente', full, 'lang=ja-JP&section=office-2&edition=estudiante']) {
      const response = await load(query);
      assert.equal(response.status, 404);
      assert.equal(response.headers.get('cache-control'), 'private, no-store');
    }
  }
  signIn({ email: ALL_ADMIN_EMAILS[0], email_confirmed_at: '2026-12-01' });
  for (const query of [
    '', 'edition=__proto__', 'edition=../docente', 'edition=docente&edition=estudiante',
    'edition=docente&section=girls-1', 'edition=estudiante&lang=de-DE', 'lang=en-US&section=office-1',
    full + '&file=otro', full + '&edition=estudiante', full + '&section=office-1', full + '&lang=en-US',
    full.replace('pt-BR', 'pt'), full.replace('pt-BR', 'unknown'), full.replace('girls-3', '../office-1'),
    full.replace('girls-3', 'girls-4'), full.replace('girls-3', 'mia'), full.replace('docente', 'Docente'),
  ]) {
    assert.equal((await load(query)).status, 404, query);
  }
});

test('the loaded guide offers both PDFs for groups only, never when projecting', async () => {
  assert.deepEqual(guideHandouts(null, false), []);
  for (const language of languages) for (const section of sections) {
    const guide = await teachingGuide(language.id, section.id);
    assert.deepEqual(guideHandouts(guide, true), []);
    const expected = section.group ? ['estudiante', 'docente'].map(edition => ({
      edition,
      href: `/dashboard/admin/chatlab/handout?lang=${language.id}&section=${section.id}&edition=${edition}`,
    })) : [];
    assert.deepEqual(guideHandouts(guide, false), expected);
  }
});

test('all 96 mission downloads and both pilot links serve the matching private files', async t => {
  signIn({ email: ALL_ADMIN_EMAILS[0], email_confirmed_at: '2026-12-01' });
  t.after(() => signIn(null));
  const files = new Set();
  for (const language of languages) for (const section of sections) {
    const guide = await teachingGuide(language.id, section.id);
    for (const { edition, href } of guideHandouts(guide, false)) {
      const response = await handout(new Request('http://localhost' + href));
      const code = language.id.split('-')[0].toUpperCase();
      const filename = `ChatLab-${code}-${section.id}-${edition === 'docente' ? 'Docente' : 'Estudiante'}.pdf`;
      assert.equal(response.status, 200, filename);
      assert.equal(response.headers.get('cache-control'), 'private, no-store');
      assert.equal(response.headers.get('content-type'), 'application/pdf');
      assert.equal(response.headers.get('content-disposition'), 'attachment; filename="' + filename + '"');
      const pdf = Buffer.from(await response.arrayBuffer());
      assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
      assert.equal(response.headers.get('content-length'), String(pdf.length));
      assert.ok(pdf.equals(readFileSync('private/chatlab-missions/' + filename)), filename);
      files.add(filename);
      if (language.id === 'en-US' && section.id === 'office-1') {
        const pilot = await handout(new Request('http://localhost/dashboard/admin/chatlab/handout?edition=' + edition));
        assert.ok(pdf.equals(Buffer.from(await pilot.arrayBuffer())));
      }
    }
  }
  assert.equal(files.size, 96);
});
