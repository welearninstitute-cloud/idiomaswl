import type { ChatLabLanguage } from './chatlab-languages';
import type { savedChatLab } from './chatlab-progress.server';

type LanguageId = ChatLabLanguage['id'];
type Outcome = 'first' | 'corrected' | 'pending' | 'unresolved';
type Option = 0 | 1 | 2;

export interface ClassStats {
  attempted: number;
  first: number;
  wrong: number;
  corrected: number;
  pending: number;
  unresolved: number;
}

export interface ClassStudent {
  id: string;
  name: string;
  email: string;
}

export interface ClassSection extends ClassStats {
  id: string;
  turns: number;
  total: number;
  privatePending: boolean;
  // Only the first answer and overall outcome. Omit story choices and retry history.
  results: [id: string, turn: number, choice: Option, outcome: Outcome][];
}

export interface ClassRun extends ClassStats {
  studentId: string;
  language: LanguageId;
  savedAt: string;
  activeSection: string | null;
  missions: number;
  turns: number;
  sections: ClassSection[];
}

export interface ChatLabClass {
  students: ClassStudent[];
  runs: ClassRun[];
  invalid: number;
}

export interface ClassExercise extends ClassStats {
  language: LanguageId;
  id: string;
  sectionId: string;
  turn: number;
  // First picks in pack order (correct, distractor 1, distractor 2), never UI order.
  options: [number, number, number];
  misses: [studentId: string, choice: 1 | 2, outcome: Outcome][];
}

export interface ClassSummary extends ClassStats {
  students: number;
  missions: number;
  turns: number;
  exercises: ClassExercise[];
}

function emptyStats(): ClassStats {
  return { attempted: 0, first: 0, wrong: 0, corrected: 0, pending: 0, unresolved: 0 };
}

function count(stats: ClassStats, outcome: Outcome) {
  stats.attempted++;
  stats[outcome]++;
  if (outcome !== 'first') stats.wrong++;
}

type Room = 'office' | 'girls';
type ValidatedSnapshot = {
  groups: Record<Room, { round: number; answers: Record<string, Option[]> }>;
  chats: Record<string, Option[][]>;
};
type ValidatedCursor = { active: string; room: Room | ''; dm: string };

// Only call on the server with savedChatLab's validated result. Project just
// the fields needed to recompute arbitrary filters without shipping a snapshot.
export function classRun(
  studentId: string,
  language: LanguageId,
  saved: NonNullable<ReturnType<typeof savedChatLab>>,
): ClassRun {
  const { savedAt, missions, turns } = saved;
  const { groups, chats } = saved.snapshot as ValidatedSnapshot;
  const cursor = saved.cursor as ValidatedCursor | undefined;
  const run: ClassRun = {
    studentId, language, savedAt, missions, turns, sections: [], ...emptyStats(),
    activeSection: cursor ? cursor.active : null,
  };

  function section(id: string, total: number): ClassSection {
    const entry = { id, total, turns: 0, privatePending: false, results: [], ...emptyStats() };
    run.sections.push(entry);
    return entry;
  }

  function score(entry: ClassSection, id: string, turn: number, picks: Option[], privateChat: boolean) {
    // A second error in a personal chat reveals the solution. In a group
    // there is still one more try, and a free decision is never an exercise.
    const outcome = picks[0] === 0 ? 'first'
      : picks.at(-1) === 0 ? 'corrected'
      : privateChat && picks.length === 2 ? 'unresolved' : 'pending';
    entry.results.push([id, turn, picks[0], outcome]);
    count(entry, outcome);
    count(run, outcome);
    if (outcome !== 'pending') entry.turns++;
  }

  for (const room of ['office', 'girls'] as const) {
    const { round, answers } = groups[room];
    for (let i = 0; i <= round; i++) {
      const id = `${room}-${i + 1}`;
      if (cursor?.room === room && i === round) run.activeSection = id;
      // ChatLab v4 packs encode eight consecutive clips per mission. Only
      // slots 0, 5 and 6 are graded. Slots 2–4 are alternative private paths.
      const clip = (slot: number) => (room === 'office' ? 'off_' : 'grl_') + String.fromCharCode(97 + i * 8 + slot);
      if (!answers[clip(0)]) continue;
      const entry = section(id, 5);
      score(entry, clip(0), 1, answers[clip(0)], false);
      const decision = answers[clip(1)];
      if (decision) {
        entry.turns++;
        const dm = clip(2 + decision[0]);
        entry.privatePending = !answers[dm];
        if (cursor?.dm === dm) run.activeSection = id;
      }
      if (answers[clip(5)]) score(entry, clip(5), 3, answers[clip(5)], false);
      if (answers[clip(6)]) score(entry, clip(6), 4, answers[clip(6)], false);
      if (answers[clip(7)]) entry.turns++;
    }
  }
  for (const [id, rows] of Object.entries(chats)) {
    if (!rows.length) continue;
    const entry = section(id, 15);
    rows.forEach((picks, index) => score(entry, id + (index + 1), index + 1, picks, true));
  }
  return run;
}

// The DB maintains one run per student and language. A learner can play in
// several languages, so headcounts are distinct and exercise keys include locale.
export function summarizeClass(runs: readonly ClassRun[], sectionId?: string): ClassSummary {
  const stats = emptyStats();
  const students = new Set<string>();
  const exercises = new Map<string, ClassExercise>();
  let missions = 0, turns = 0;
  for (const run of runs) {
    const { language, studentId } = run;
    if (!sectionId) students.add(studentId);
    for (const section of run.sections) {
      if (sectionId && section.id !== sectionId) continue;
      students.add(studentId);
      turns += section.turns;
      if (section.total === 5 && section.turns === section.total) missions++;
      for (const [id, turn, choice, outcome] of section.results) {
        const key = language + '/' + id;
        let item = exercises.get(key);
        if (!item) {
          item = {
            language, id, sectionId: section.id, turn, options: [0, 0, 0],
            misses: [], ...emptyStats(),
          };
          exercises.set(key, item);
        }
        item.options[choice]++;
        if (choice !== 0) item.misses.push([studentId, choice, outcome]);
        count(item, outcome);
        count(stats, outcome);
      }
    }
  }
  return {
    ...stats, students: students.size, missions, turns,
    exercises: [...exercises.values()].sort((a, b) => b.wrong - a.wrong || b.pending - a.pending || b.unresolved - a.unresolved),
  };
}
