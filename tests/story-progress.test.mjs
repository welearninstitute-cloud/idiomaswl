import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createStorySession, storySteps, storyStorageKey, validProgress,
} from '../src/components/practica/story-progress.ts';

function story(count = 3) {
  const questions = n => Array.from({ length: n }, (_, i) => ({
    opts: ['A', 'B', 'C', 'D'], correct: i % 4,
  }));
  return {
    lang: 'ingles', slug: 'sample',
    narrator: { questions: questions(4) },
    voices: ['a', 'b', 'c'].slice(0, count).map(key => ({ key, questions: questions(5) })),
    finalQuestions: questions(5),
  };
}

// Each open replaces the mounted lesson, but keeps browser history and storage.
function browser(t) {
  const saved = new Map();
  const entries = [null];
  let cursor = 0;
  const win = new EventTarget();
  function visit(index) {
    if (index < 0 || index >= entries.length) return;
    cursor = index;
    win.dispatchEvent(Object.assign(new Event('popstate'), { state: entries[cursor] }));
  }
  win.history = {
    get state() { return entries[cursor]; },
    replaceState(state) { entries[cursor] = state; },
    pushState(state) { entries.splice(++cursor, entries.length, state); },
    back() { visit(cursor - 1); },
    forward() { visit(cursor + 1); },
  };
  win.localStorage = {
    getItem: key => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value),
    removeItem: key => saved.delete(key),
  };
  const original = globalThis.window;
  globalThis.window = win;
  let unmount;
  t.after(() => {
    unmount?.();
    if (original === undefined) delete globalThis.window;
    else globalThis.window = original;
  });
  function open(data = story()) {
    unmount?.();
    const session = createStorySession(data);
    unmount = session.mount();
    return session;
  }
  return { open, saved, win };
}

const progress = session => session.getSnapshot().progress;

// Advance a fresh session through the public API, including required questions.
function reach(session, phase) {
  const end = session.steps.findIndex(step => step.phase === phase);
  assert.notEqual(end, -1);
  for (const step of session.steps.slice(0, end)) {
    if (step.question) session.choose(step.question.correct);
    if (step.phase.endsWith('-write1') || step.phase.endsWith('-transcript')) {
      session.write(step.phase, 'My summary');
    }
    session.next();
  }
  assert.equal(progress(session).position, end);
}

for (const [count, total] of [[2, 19], [3, 24]]) {
  test(`${count} voices give ${total} questions, each with a separate place to resume`, () => {
    const data = story(count);
    const steps = storySteps(data);
    assert.equal(steps.filter(s => s.question).length, total);
    assert.deepEqual(steps.slice(0, 2).map(s => s.phase), ['intro', 'narrator']);
    for (const [i, voice] of data.voices.entries()) {
      const part = steps.filter(s => s.part === i + 2);
      assert.deepEqual(part.slice(0, 4).map(s => s.phase),
        ['listen', 'write1', 'transcript', 'compare'].map(step => `${voice.key}-${step}`));
      assert.deepEqual(part.slice(4).map(s => s.question), voice.questions);
      assert.deepEqual(part.slice(4).map(s => s.index), [0, 1, 2, 3, 4]);
    }
    assert.equal(steps.at(-2).phase, 'final-quiz');
    assert.equal(steps.at(-2).part, count + 2);
    assert.equal(steps.at(-1).phase, 'results');
  });
}

test('back, forward and reload preserve the current question and the first choice', t => {
  const { open, win } = browser(t);
  const s = open();
  reach(s, 'narrator-quiz');
  const first = progress(s).position;
  for (const invalid of [-1, 4, 0.5, NaN]) s.choose(invalid);
  s.next();
  s.review(first + 1);
  assert.equal(progress(s).position, first);
  s.choose(3);
  s.next();
  s.choose(0);
  s.back();
  assert.equal(progress(s).position, first);
  s.choose(0);
  assert.deepEqual(progress(s).answers, { [first]: 3, [first + 1]: 0 });
  win.history.forward();
  const restored = open();
  assert.equal(progress(restored).position, first + 1);
  assert.equal(progress(restored).answers[first], 3);
  win.history.back();
  assert.equal(progress(restored).position, first);
  assert.equal(progress(s).position, first + 1, 'unmounted session does not follow history');
  assert.equal(progress(restored).furthest, first + 1);
});

test('closing mid-draft restores both summaries, vocabulary and separate audio positions', t => {
  const { open, win } = browser(t);
  const s = open();
  reach(s, 'a-listen');
  const { run } = progress(s);
  s.rememberAudio(run, 'a-listen', 19.8);
  s.next();
  s.write('a-write1', 'My first impression');
  s.next();
  s.rememberAudio(run, 'a-transcript', 8.3);
  s.rememberAudio(run, 'a-transcript', -1);
  s.rememberAudio(run, 'a-transcript', Infinity);
  s.toggle('a', 'lease');
  s.toggle('a', 'rent');
  s.toggle('a', 'lease');
  s.write('a-transcript', 'El arriendo cuesta…');
  assert.doesNotMatch(JSON.stringify(win.history.state), /impression|arriendo|rent|answers/);
  const restored = open();
  assert.equal(restored.getSnapshot().status, 'saved');
  assert.deepEqual(progress(restored).drafts, {
    'a-write1': 'My first impression', 'a-transcript': 'El arriendo cuesta…',
  });
  assert.deepEqual(progress(restored).audio, { 'a-listen': 19.8, 'a-transcript': 8.3 });
  assert.deepEqual(progress(restored).words, { a: ['rent'] });
  assert.equal(progress(restored).position, progress(s).position);
});

test('completed results survive review and cannot earn extra points', t => {
  const { open } = browser(t);
  const s = open();
  reach(s, 'results');
  const { last, answers } = progress(s);
  assert.equal(Object.keys(answers).length, 24);
  const restored = open();
  assert.equal(progress(restored).position, last);
  restored.review(last - 1);
  restored.choose(2);
  restored.next();
  assert.deepEqual(progress(restored).answers, answers);
  assert.equal(progress(restored).position, last);
});

test('restart clears only this story and ignores delayed audio or history from the old attempt', t => {
  const { open, saved, win } = browser(t);
  const data = story();
  for (const other of [{ ...data, lang: 'frances' }, { ...data, slug: 'another' }]) {
    const session = open(other);
    assert.equal(session.getSnapshot().status, 'ready');
    session.next();
  }
  const others = new Map(saved);
  const s = open(data);
  reach(s, 'a-listen');
  const oldEntry = win.history.state;
  const { run } = progress(s);
  s.toggle('a', 'rent');
  s.rememberAudio(run, 'a-listen', 10);
  s.next();
  s.write('a-write1', 'Erase me');
  t.mock.method(Date, 'now', () => run);
  s.restart();
  s.rememberAudio(run, 'a-listen', 11);
  assert.deepEqual(saved, others);
  assert.equal(s.getSnapshot().status, 'ready');
  assert.notEqual(progress(s).run, run);
  assert.equal(progress(s).furthest, 0);
  assert.deepEqual(progress(s).audio, {});
  assert.deepEqual(progress(s).drafts, {});
  assert.deepEqual(progress(s).words, {});
  assert.deepEqual(progress(s).answers, {});
  reach(s, 'a-transcript');
  const previous = progress(s).position;
  win.dispatchEvent(Object.assign(new Event('popstate'), { state: oldEntry }));
  assert.equal(progress(s).position, previous);
});

test('blocked storage keeps navigation usable in memory without claiming a save', t => {
  const { open, win } = browser(t);
  Object.defineProperty(win, 'localStorage', { get() { throw new Error('Storage blocked'); } });
  const s = open();
  assert.equal(s.getSnapshot().status, 'unavailable');
  reach(s, 'a-write1');
  s.write('a-write1', 'Temporary');
  s.back();
  assert.equal(s.steps[progress(s).position].phase, 'a-listen');
  assert.equal(progress(s).drafts['a-write1'], 'Temporary');
  assert.equal(s.getSnapshot().status, 'unavailable');
});

test('a failed write keeps the latest draft and the next successful edit saves it', t => {
  const { open, win } = browser(t);
  const s = open();
  reach(s, 'a-write1');
  const failure = t.mock.method(win.localStorage, 'setItem', () => { throw new Error('Quota exceeded'); });
  s.write('a-write1', 'Keep this');
  assert.equal(s.getSnapshot().status, 'unavailable');
  failure.mock.restore();
  s.toggle('a', 'lease');
  assert.equal(s.getSnapshot().status, 'saved');
  assert.equal(progress(open()).drafts['a-write1'], 'Keep this');
});

test('corrupt, incomplete and obsolete saves cannot unlock later questions', t => {
  const { open, saved } = browser(t);
  const data = story();
  const key = storyStorageKey(data.lang, data.slug);
  const s = open(data);
  reach(s, 'a-listen');
  const good = progress(s);
  assert.ok(validProgress(good, s.steps));
  assert.equal(validProgress(good, storySteps(story(2))), false);
  const invalid = [
    { position: good.furthest + 1 }, { furthest: good.last + 1 }, { answers: {} },
    { answers: { ...good.answers, 2: 4 } }, { answers: { ...good.answers, 999: 0 } },
    { answers: { ...good.answers, '02': 0 } }, { drafts: { a: 7 } },
    { words: { a: [null] } }, { audio: { 'a-listen': -5 } },
  ];
  for (const raw of ['{', 'null', ...invalid.map(patch => JSON.stringify({ ...good, ...patch }))]) {
    saved.set(key, raw);
    const restored = open(data);
    assert.equal(restored.getSnapshot().status, 'ready');
    assert.equal(progress(restored).position, 0);
  }
});
