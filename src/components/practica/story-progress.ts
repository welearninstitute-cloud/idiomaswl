import type { Historia, StoryQuestion, VoiceKey } from '@/data/practica/historias/types';

export type VoiceStep = 'listen' | 'write1' | 'transcript' | 'compare' | 'quiz';
type Phase = 'intro' | 'narrator' | 'narrator-quiz' | `${VoiceKey}-${VoiceStep}` | 'final-quiz' | 'results';
type Step = { phase: Phase; part: number; index: number; question?: StoryQuestion };

// A question is a step of its own. A single cursor handles next, back, the
// browser's history and restoring a session half way through a quiz.
export function storySteps(story: Historia) {
  const steps: Step[] = [];
  const add = (phase: Phase, part: number, index = 0, question?: StoryQuestion) =>
    steps.push({ phase, part, index, question });
  add('intro', 0);
  add('narrator', 1);
  story.narrator.questions.forEach((q, i) => add('narrator-quiz', 1, i, q));
  story.voices.forEach(({ key, questions }, i) => {
    const part = i + 2;
    add(`${key}-listen`, part);
    add(`${key}-write1`, part);
    add(`${key}-transcript`, part);
    add(`${key}-compare`, part);
    questions.forEach((q, j) => add(`${key}-quiz`, part, j, q));
  });
  const last = story.voices.length + 2;
  story.finalQuestions.forEach((q, i) => add('final-quiz', last, i, q));
  add('results', last + 1);
  return steps;
}

export function storyStorageKey(lang: string, slug: string) {
  return `welearn:story:v1:${lang}:${slug}`;
}

interface Progress {
  run: number;
  position: number;
  furthest: number;
  last: number;
  answers: Record<number, number>;
  drafts: Record<string, string>;
  words: Record<string, string[]>;
  audio: Record<string, number>;
}

const record = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const int = (n: unknown): n is number => typeof n === 'number' && Number.isSafeInteger(n) && n >= 0;

export function validProgress(data: unknown, steps: Step[]): data is Progress {
  if (!record(data) || !int(data.run) || !int(data.position) || !int(data.furthest)
    || data.last !== steps.length - 1 || data.position > data.furthest || data.furthest > data.last
    || !record(data.answers) || !record(data.drafts) || !record(data.words) || !record(data.audio)) return false;
  const answers = data.answers;
  const reached = data.furthest;
  if (Object.keys(answers).some(k => !steps[Number(k)]?.question || String(Number(k)) !== k)) return false;
  return steps.every(({ question }, i) => {
    const value = answers[i];
    if (value === undefined) return !question || i >= reached;
    return i <= reached && !!question && int(value) && value < question.opts.length;
  }) && Object.values(data.drafts).every(s => typeof s === 'string')
    && Object.values(data.words).every(list => Array.isArray(list) && list.every(w => typeof w === 'string'))
    && Object.values(data.audio).every(n => typeof n === 'number' && Number.isFinite(n) && n >= 0);
}

type Status = 'loading' | 'ready' | 'saved' | 'unavailable';
type View = { progress: Progress; status: Status };

// One instance per mounted story. Only the step number and attempt identifier
// enter browser history. Answers and personal drafts stay in local storage.
export function createStorySession(story: Historia) {
  const key = storyStorageKey(story.lang, story.slug);
  const steps = storySteps(story);
  const blank = (run: number): Progress => ({
    run, position: 0, furthest: 0, last: steps.length - 1, answers: {}, drafts: {}, words: {}, audio: {},
  });
  const initial: View = { progress: blank(0), status: 'loading' };
  let view = initial;
  const listeners = new Set<() => void>();
  function publish(progress: Progress, status: Status) {
    view = { progress, status };
    listeners.forEach(cb => cb());
  }

  // Commit in the event itself, including keystrokes. Page close or a link to
  // the catalogue must not race a pending timer, unmount or React effect.
  function save(patch: Partial<Progress>) {
    const progress = { ...view.progress, ...patch };
    try {
      if (progress.furthest === 0) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, JSON.stringify(progress));
    } catch {
      publish(progress, 'unavailable');
      return;
    }
    publish(progress, progress.furthest ? 'saved' : 'ready');
  }

  function mark(position: number, push: boolean) {
    const { run, position: previous } = view.progress;
    const state = { wlStory: { key, run, position, previous: push ? previous : null } };
    try {
      if (push) window.history.pushState(state, '');
      else window.history.replaceState(state, '');
    } catch { /* In-app navigation still works in restricted browsers. */ }
  }

  function restoreHistory(event: PopStateEvent) {
    const entry = event.state?.wlStory;
    const p = view.progress;
    if (entry?.key === key && entry.run === p.run && int(entry.position) && entry.position <= p.furthest) {
      save({ position: entry.position });
    }
  }

  function mount() {
    if (view === initial) {
      const fresh = blank(Date.now());
      try {
        const raw = window.localStorage.getItem(key);
        let restored: unknown;
        try { restored = raw && JSON.parse(raw); } catch { /* Interrupted or obsolete save. */ }
        if (validProgress(restored, steps)) publish(restored, 'saved');
        else publish(fresh, 'ready');
      } catch {
        publish(fresh, 'unavailable');
      }
      const entry = window.history.state?.wlStory;
      if (entry?.key !== key || entry.run !== view.progress.run || entry.position !== view.progress.position) {
        mark(view.progress.position, false);
      }
    }
    window.addEventListener('popstate', restoreHistory);
    return () => window.removeEventListener('popstate', restoreHistory);
  }

  function move(position: number) {
    const p = view.progress;
    if (!int(position) || position > p.last || position === p.position || position > p.furthest + 1) return;
    if (position > p.furthest && steps[p.position].question && p.answers[p.position] === undefined) return;
    mark(position, position > p.position);
    save({ position, furthest: Math.max(position, p.furthest) });
  }
  function back() {
    const { run, position } = view.progress;
    const entry = window.history.state?.wlStory;
    if (entry?.key === key && entry.run === run && entry.previous === position - 1) {
      window.history.back();
    } else move(position - 1);
  }

  return {
    steps, mount, back,
    subscribe(cb: () => void) { listeners.add(cb); return () => { listeners.delete(cb); }; },
    getSnapshot: () => view,
    getServerSnapshot: () => initial,
    next: () => move(view.progress.position + 1),
    review: (index: number) => { if (index <= view.progress.furthest) move(index); },
    restart() {
      save(blank(Math.max(Date.now(), view.progress.run + 1)));
      mark(0, false);
    },
    choose(option: number) {
      const { position, answers } = view.progress;
      const q = steps[position].question;
      if (q && answers[position] === undefined && int(option) && option < q.opts.length)
        save({ answers: { ...answers, [position]: option } });
    },
    write(phase: string, text: string) {
      save({ drafts: { ...view.progress.drafts, [phase]: text } });
    },
    toggle(group: string, word: string) {
      const { words } = view.progress;
      const list = words[group] || [];
      save({ words: { ...words, [group]: list.includes(word) ? list.filter(w => w !== word) : [...list, word] } });
    },
    rememberAudio(run: number, phase: string, seconds: number) {
      const p = view.progress;
      if (p.run !== run || !Number.isFinite(seconds) || seconds < 0 || seconds === (p.audio[phase] ?? 0)) return;
      save({ audio: { ...p.audio, [phase]: seconds } });
    },
  };
}
