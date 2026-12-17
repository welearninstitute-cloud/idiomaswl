import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { BLOG_POSTS } from '../src/data/blog.ts';
import { clockLanguageKeys, clockLanguages, clockLessonUrl } from '../src/data/clock-lessons/catalog.ts';
import frenchA1 from '../src/data/grammar/frances/a1/index.ts';
import { EXAMS } from '../src/data/exams.ts';
import { EXAM_PRACTICE_ROUTES } from '../src/data/practica-exams/seo-catalog.ts';
import { buildCatalog } from '../src/lib/google-business/catalog.server.ts';

const start = Date.parse('2026-12-16T17:00:00Z');
const exists = (file: string) => existsSync(new URL('../' + file, import.meta.url));

test('las diez ideas iniciales conservan la hora de Bogotá y caducan sin programarse', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: start });
  const initial = buildCatalog();
  assert.equal(initial.filter(item => item.category === 'Piloto').length, 10);
  assert.ok(initial.slice(0, 10).every(item => item.category === 'Piloto' && item.date));
  assert.ok(initial.slice(10).every(item => item.date === null));
  assert.equal(initial[0].date, '2026-12-17T17:30');
  t.mock.timers.setTime(Date.parse('2026-12-17T22:30:00Z'));
  const next = buildCatalog();
  assert.equal(next[0].date, null);
  assert.equal(next[1].date, '2026-12-22T12:15');
  t.mock.timers.setTime(Date.parse('2027-02-01T00:00:00Z'));
  assert.ok(buildCatalog().every(item => item.date === null));
});

test('cada idea tiene una clave estable, texto editable y destino interno existente', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: start });
  const items = buildCatalog();
  assert.deepEqual(items, buildCatalog());
  assert.equal(new Set(items.map(item => item.key)).size, items.length);
  assert.equal(new Set(items.map(item => item.summary)).size, items.length);
  const dynamic = new Set([
    ...Object.keys(EXAMS).map(slug => '/examenes/' + slug),
    ...BLOG_POSTS.map(post => '/blog/' + post.slug),
    ...clockLanguageKeys.map(clockLessonUrl),
    ...frenchA1.map(topic => '/practica/frances/a1/gramatica/' + topic.slug),
  ]);
  for (const item of items) {
    assert.match(item.key, /^[a-z0-9_-]{1,80}$/);
    assert.ok(item.title.trim() && item.category.trim());
    assert.match(item.path, /^\/[a-z0-9_-]+(?:\/[a-z0-9_-]+)*$/);
    assert.ok(dynamic.has(item.path) || exists('src/app/(site)' + item.path + '/page.tsx')
      || exists('public' + item.path + '/index.html'), item.path);
    assert.ok(item.summary.trim() && item.summary.length <= 1500);
    assert.doesNotMatch(item.summary, /https?:|[<>]|\b(academia|gratis|gratuit\w*|uno a uno|1:1)\b/i);
  }
});

test('los ejercicios de examen usan preguntas reales de páginas publicadas y vigentes', () => {
  const practice = buildCatalog().filter(item => item.category.startsWith('Práctica '));
  assert.ok(practice.some(item => item.category === 'Práctica IELTS'));
  assert.ok(practice.some(item => item.category === 'Práctica TOEFL'));
  for (const item of practice) {
    const source = EXAM_PRACTICE_ROUTES.find(route => route.path === item.path);
    assert.ok(source && source.currentExam && source.status === 'published');
    assert.ok(source.faqs.some(faq => item.summary.startsWith(faq.question + '\n\n' + faq.answer)));
    assert.doesNotMatch(item.path + ' ' + item.summary, /20\d\d|integrated-writing|oficial|precio|garant/i);
  }
});

test('las guías se incorporan desde la fecha de publicación y los relojes usan su ejemplo real', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: start });
  const items = buildCatalog();
  const articles = items.filter(item => item.category === 'Blog');
  assert.ok(articles.length >= 7);
  const source = BLOG_POSTS.find(post => '/blog/' + post.slug === articles[0].path);
  assert.ok(source);
  t.mock.timers.setTime(Date.parse(source.date + 'T00:00:00-05:00') - 1);
  assert.ok(!buildCatalog().some(item => item.path === articles[0].path));
  for (const id of clockLanguageKeys) {
    const lesson = items.find(item => item.path === clockLessonUrl(id));
    assert.ok(lesson?.summary.includes(clockLanguages[id].example.replace(/[.。]$/, '')));
  }
});

test('las búsquedas priorizan texto literal y luego temas afines con acentos o palabras intermedias', async () => {
  const { findProposals } = await import('../src/lib/google-business/matching.ts');
  const catalog = buildCatalog();
  assert.equal(findProposals(catalog, 'IELTS en Bucaramanga')[0].key, 'ielts_bga');
  assert.equal(findProposals(catalog, 'como se dice la hora en aleman')[0].key, 'hora_aleman');
  assert.equal(findProposals(catalog, 'practicar dibujo arquitectónico en acuarela').length, 0);
  assert.equal(findProposals(catalog, 'clases de italiano online')[0].key, 'italiano_online_caffe');
  assert.equal(findProposals(catalog, 'clase de coreano')[0].key, 'coreano_casa');
  assert.equal(findProposals(catalog, 'futur proche')[0].key, 'frances_futur_proche');
  assert.equal(findProposals(catalog, 'clases de swahili online').length, 0);
  assert.equal(findProposals(catalog, ''), catalog);
});

test('los enlaces de campaña conservan el destino y una etiqueta por pieza al abrir WhatsApp', async () => {
  const { captureSource, parseIntent } = await import('../src/lib/whatsapp/attribution.ts');
  const { trackedLink } = await import('../src/lib/google-business/posts.ts');
  for (const item of buildCatalog()) {
    const source = captureSource(new URL(trackedLink(item.key, item.path)), '');
    const intent = parseIntent({ ...source, reference: 'WL-' + 'F'.repeat(24), interaction: 'click', source_page: item.path });
    assert.equal(intent?.utm_campaign, 'welearn_gbp_piloto');
    assert.equal(intent?.utm_content, item.key);
    assert.equal(intent?.landing_page, item.path);
  }
});
