import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CATALOG_VERSION_2026, CATALOG_VERSION_2027, catalogVersionAt, plansFor,
  parseSelection, selectionDetails, selectionPath, selectionSummary, whatsappLink,
  PLANS, LANGUAGES, ENROLLMENT_FEE_COP, EXAM_PLATFORM_FEE_COP, hasExamObjective,
} from '../src/lib/course-pricing/catalog.ts';

test('one running server crosses into 2027 precisely at midnight in Bogotá', () => {
  const before = new Date('2027-01-01T04:59:59.999Z');
  const after = new Date('2027-01-01T05:00:00.000Z');
  assert.equal(catalogVersionAt(before), CATALOG_VERSION_2026);
  assert.equal(catalogVersionAt(after), CATALOG_VERSION_2027);
  assert.equal(catalogVersionAt(new Date('2027-12-31T23:59:59-05:00')), CATALOG_VERSION_2027);
  assert.throws(() => catalogVersionAt(new Date(NaN)), RangeError);
});

test('tampered and duplicate URL values cannot invent a price, plan or cross-language exam', () => {
  const { selection, corrected } = parseSelection({ idioma: 'coreano', objetivo: 'IELTS Academic', plan: ['diario','esencial'], precio: '1' });
  assert.equal(corrected, true);
  assert.equal(selection.objective, 'general');
  assert.equal(selectionDetails(selection, CATALOG_VERSION_2026).plan.price, 540000);
  assert.equal(selectionDetails(selection, CATALOG_VERSION_2027).plan.price, 590000);
  assert.throws(() => selectionDetails({ ...selection, objective: 'IELTS Academic' }));
});
test('share links round-trip all valid courses and keep personal/marketing parameters out', () => {
  for (const language of LANGUAGES) for (const objective of ['general', ...language.exams]) for (const plan of PLANS) {
    const input = { language: language.id, objective, plan: plan.id, level: 'No sé mi nivel' };
    const url = new URL(selectionPath(input), 'https://www.idiomaswl.com');
    assert.deepEqual(parseSelection(Object.fromEntries(url.searchParams)).selection, input);
    assert.deepEqual([...url.searchParams.keys()], ['idioma','objetivo','plan','nivel']);
  }
});
test('approved prices have four-week units and decrease per session without annual billing', () => {
  assert.deepEqual(plansFor(CATALOG_VERSION_2026).map(p => p.price), [320000,540000,760000,960000,1160000]);
  assert.deepEqual(plansFor(CATALOG_VERSION_2027).map(p => p.price), [350000,590000,830000,1060000,1290000]);
  for (const version of [CATALOG_VERSION_2026, CATALOG_VERSION_2027] as const) {
    let previous = Infinity;
    for (const plan of plansFor(version)) {
      const { selection } = parseSelection({ plan: plan.id });
      const detail = selectionDetails(selection, version);
      assert.equal(detail.plan.price, plan.price);
      assert.equal(detail.classes * 100, detail.sessions * 50);
      assert.equal(detail.classes, plan.weekly * 4);
      assert.ok(plan.price / detail.sessions < previous);
      previous = plan.price / detail.sessions;
    }
  }
});
test('all exam objectives show the one-time platform price, while general language does not', () => {
  assert.equal(ENROLLMENT_FEE_COP,44200);
  assert.equal(EXAM_PLATFORM_FEE_COP,99000);
  for (const language of LANGUAGES) {
    const general={language:language.id,objective:'general',plan:'esencial',level:'No sé mi nivel'};
    assert.equal(hasExamObjective(general),false);
    assert.doesNotMatch(selectionSummary(general, CATALOG_VERSION_2026),/Plataforma de preparación/);
    assert.doesNotMatch(selectionSummary(general, CATALOG_VERSION_2027),/Plataforma de preparación/);
    assert.match(selectionSummary(general, CATALOG_VERSION_2027),/394\.200/);
    for (const objective of language.exams) {
      const exam={...general,objective};
      assert.equal(hasExamObjective(exam),true);
      assert.match(selectionSummary(exam, CATALOG_VERSION_2026),/99\.000/);
      assert.match(selectionSummary(exam, CATALOG_VERSION_2026),/463\.200/);
      assert.match(selectionSummary(exam, CATALOG_VERSION_2027),/99\.000/);
      assert.match(selectionSummary(exam, CATALOG_VERSION_2027),/493\.200/);
    }
  }
});
test('WhatsApp carries the exact reviewed selection and only uses the official recipient', () => {
  const { selection } = parseSelection({ idioma:'frances', objetivo:'DALF', plan:'diario', nivel:'Avanzado' });
  for (const version of [CATALOG_VERSION_2026, CATALOG_VERSION_2027] as const) {
    const url = new URL(whatsappLink(selection, version));
    const summary = selectionSummary(selection, version);
    assert.equal(url.origin + url.pathname, 'https://wa.me/573005004253');
    assert.equal(url.searchParams.get('text'), summary);
    assert.match(summary, version === CATALOG_VERSION_2026 ? /1\.160\.000/ : /1\.290\.000/);
    assert.match(summary, /20 clases en cuatro semanas/);
    assert.match(summary, /Nivel declarado: Avanzado/);
  }
});
