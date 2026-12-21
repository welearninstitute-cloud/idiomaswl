import 'server-only';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { openGuide } from '@/lib/chatlab/guide-cipher';

export type Category = 'Phrasal verb' | 'Modismo' | 'Coloquial' | 'Forma reducida' | 'Expresión' | 'Vocabulario' | 'Gramática';

// Keys match the group and episode number, then the clip in the v4 packs.
// Traps follow the original choices[1] and choices[2], independent of display order.
// Turns 2 and 5 are free decisions. Their teaching notes explore the consequences.
type TurnNote = {
  focus: string;
  explain: string;
  ask: string;
  answer: string;
  traps?: [string, string];
};

type Lesson = {
  title: string;
  objective: string;
  warmup: string;
  practice: string;
  model: string;
  turns: Record<string, TurnNote>;
};

type TeachingMaterial = {
  general: Record<string, Lesson>;
  french: Record<string, Lesson>;
  teacherLexicon: Record<string, Record<string, [string, Category, string, string][]>>;
};

let material: TeachingMaterial | undefined;

// Loaded only by the verified admin routes and the offline editorial tool.
// Cache the static teaching notes, never identities or student submissions.
function teachingMaterial(): TeachingMaterial {
  if (material) return material;
  const data = readFileSync(join(process.cwd(), 'private/chatlab-missions/teaching.json.enc'));
  material = JSON.parse(openGuide('teaching.json', data).toString('utf8')) as TeachingMaterial;
  return material;
}

export function lessonsFor(locale: string) {
  const { general, french } = teachingMaterial();
  return locale === 'fr-FR' ? french : general;
}

export function wordsFor(locale: string, section: string) {
  return teachingMaterial().teacherLexicon[locale]?.[section] ?? [];
}
