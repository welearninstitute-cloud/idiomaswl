import { isOpenPracticeSet } from '../src/lib/exams/open-practice.ts';
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { EXAMS } from '../src/data/exams.ts';
import { getGoetheA2PracticeMock, getGoetheB1PracticeMock, getMock } from '../src/data/mocks/index.ts';
import { sanitizeExamMock } from '../src/lib/ielts/public-mock.ts';
import { createExamLeadReceipt, verifyExamLeadReceipt } from '../src/lib/exams/lead-receipt.server.ts';
import { readFileSync, statSync } from 'node:fs';
import GOETHE_A1_PUBLIC_VISUALS from '../src/data/mocks/goethe-a1-public-visuals.json' with { type: 'json' };

test('all published exam mocks remove objective keys and review insights before browser delivery', () => {
  let checked = 0;
  for (const exam of Object.values(EXAMS)) {
    for (const listed of exam.mocks) {
      const mock = getMock(exam.slug, listed.id)
        ?? (exam.slug === 'goethe' && listed.id.startsWith('a2-') ? getGoetheA2PracticeMock(listed.id, 'reading') : null)
        ?? (exam.slug === 'goethe' && listed.id.startsWith('b1-') ? getGoetheB1PracticeMock(listed.id, 'reading') : null);
      if (!mock && listed.href) continue; // Separate legacy ICFES runner.
      assert.ok(mock, `${exam.slug}/${listed.id} must resolve`);
      const publicMock = sanitizeExamMock(mock);
      assert.equal(publicMock.sections.length, mock.sections.length);
      for (const section of publicMock.sections) {
        assert.equal('transcript' in section, false, `${exam.slug}/${listed.id} transcript`);
        assert.equal('insights' in section, false, `${exam.slug}/${listed.id} insights`);
        for (const question of section.questions) {
          assert.equal('answer' in question, false, `${exam.slug}/${listed.id}/${question.id} answer`);
          assert.equal('answers' in question, false, `${exam.slug}/${listed.id}/${question.id} answers`);
          if (question.type === 'formgroup') {
            for (const blank of question.blanks) assert.equal('answers' in blank, false, `${question.id} blank`);
          }
          if (question.type === 'wordcomplete') {
            for (const blank of question.blanks) assert.equal('answer' in blank, false, `${question.id} word`);
          }
          if (question.type === 'matching') {
            for (const item of question.items) assert.equal('answer' in item, false, `${question.id} match`);
          }
          if (question.type === 'tablegroup') {
            for (const cell of question.rows.flat()) if (typeof cell !== 'string') assert.equal('answers' in cell, false, `${question.id} table`);
          }
        }
      }
      checked += 1;
    }
  }
  assert.ok(checked >= 100, `expected broad catalog, checked ${checked}`);
});

test('Goethe A1 client visuals carry only example answers', () => {
  for (const [set, content] of Object.entries(GOETHE_A1_PUBLIC_VISUALS)) {
    assert.ok(content.listening1.length > 0, `A1 set ${set} has listening visuals`);
    assert.ok(content.readingAds.length > 0, `A1 set ${set} has reading visuals`);
    const { listeningExample: _example, ...examVisuals } = content;
    assert.equal(/"(?:answer|answers|correct|transcript)"/i.test(JSON.stringify(examVisuals)), false, `A1 set ${set} does not carry scored keys`);
  }
});

test('lead receipts bind a persisted id to the exact exam and set', () => {
  const previous = process.env.WELEARN_SIGNING_SECRET;
  process.env.WELEARN_SIGNING_SECRET = 'local-fixture-only-for-exam-receipts';
  try {
    const receipt = createExamLeadReceipt('12345678-1234-1234-1234-123456789abc', 'cambridge-b2', 'set-3');
    assert.equal(verifyExamLeadReceipt(receipt, 'cambridge-b2', 'set-3'), true);
    assert.equal(verifyExamLeadReceipt(receipt, 'cambridge-b2', 'set-4'), false);
    assert.equal(verifyExamLeadReceipt(receipt, 'toefl', 'set-3'), false);
    assert.equal(verifyExamLeadReceipt(`${receipt.slice(0, -1)}${receipt.endsWith('0') ? '1' : '0'}`, 'cambridge-b2', 'set-3'), false);
  } finally {
    if (previous === undefined) delete process.env.WELEARN_SIGNING_SECRET;
    else process.env.WELEARN_SIGNING_SECRET = previous;
  }
});

test('score access is resolved from the authenticated account and exact exam grant', () => {
  const source = readFileSync('src/lib/exams/score-access.server.ts', 'utf8');
  assert.match(source, /auth\.getUser\(\)/);
  assert.match(source, /user\?\.email_confirmed_at/);
  assert.match(source, /resolveExamAccessForUser\(user\.id, parsedExam\)/);
  assert.match(source, /examCan\(access\.level, 'save-result'\)/);
  assert.doesNotMatch(source.slice(source.indexOf('export async function hasExamScoreAccess')), /cookies\(\)/);
});


test('open practice only includes complete published assessments with locally served media', () => {
  const expectedCounts: Record<string, number> = {
    ielts: 20, toefl: 20, sat: 5, icfes: 20, goethe: 10,
    'cils-celi': 18, 'delf-dalf': 2, topik: 10, 'celpe-bras': 19, 'cambridge-b2': 10,
  };
  for (const [slug, exam] of Object.entries(EXAMS)) {
    const available = exam.mocks.filter(candidate => isOpenPracticeSet(slug, candidate.id));
    assert.equal(available.length, expectedCounts[slug], slug);
    for (const { id } of available) {
      const mock = getMock(slug, id);
      assert.ok(mock, `${slug}/${id}`);
      for (const section of mock.sections) {
        assert.notEqual(section.comingSoon, true, `${slug}/${id} part ${section.part}`);
        const urls = [section.audioUrl, ...section.questions.flatMap(question => 'audioUrl' in question ? [question.audioUrl] : [])].filter((url): url is string => typeof url === 'string' && url.length > 0);
        if (section.skill === 'listening') assert.ok(urls.length, `${slug}/${id} part ${section.part}: no listening stimulus`);
        for (const url of urls) {
          assert.ok(url.startsWith('/'), `${slug}/${id}: unverified remote media`);
          const file = statSync(`public${url.split('?')[0]}`, { throwIfNoEntry: false });
          assert.ok(file?.size, `${slug}/${id}: missing media ${url}`);
        }
      }
    }
  }
  assert.ok(isOpenPracticeSet('icfes', 'welearn-2026-2-55'));
  for (const [exam, id] of [['ielts', 'set-21'], ['goethe', 'a2-1'], ['goethe', 'b2-1'], ['celpe-bras', 'set-1'], ['icfes', 'mock-21'], ['cils-celi', 'cils-c1-4']]) {
    assert.equal(isOpenPracticeSet(exam, id), false, `${exam}/${id}`);
  }
});
