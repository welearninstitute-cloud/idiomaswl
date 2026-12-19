import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { lessonsFor } from '@/data/practica/chatlab-lessons';
import { teacherLexicon, type Category } from '@/data/practica/chatlab-lexicon';
import type { ChatLabClass } from '@/lib/student-dashboard/chatlab-class';
import { findSection, languages, normalize, type Locale } from './shared';

type Pair = [string, string];
type Word = [string, string, string];
interface Speech {
  line: string; term: string; meaning: string; plain: string;
}
interface GroupTurn extends Speech {
  who: string; clip: string; lead?: Pair[];
  choices: { say: string; by: string; reply: string; private?: GroupTurn }[];
}
interface Pack {
  locale: Locale;
  version: string;
  stories: {
    id: string; name: string; title: string; role: string;
    turns: (Speech & { answers: Pair[]; repair: Pair[] })[];
  }[];
  groups: { id: string; name: string; episodes: { title: string; goal: string; turns: GroupTurn[] }[] }[];
  study: {
    photos: Record<string, string>;
    guides: Record<string, {
      lines: Record<string, string>;
      episodes: { context: string; vocab: Word[]; privateVocab?: Record<string, Word>; review: Pair[] }[];
    }>;
  };
  audio: Record<string, { src: string }>;
  portraits: Record<string, string>;
}

// Only the static catalog is shared between requests. Never cache a class or its answers.
const files: Record<Locale, string> = {
  'en-US': 'index', 'pt-BR': 'pt', 'fr-FR': 'fr', 'de-DE': 'de',
  'it-IT': 'it', 'ja-JP': 'ja', 'ko-KR': 'ko', 'ru-RU': 'ru',
};
const packs = new Map<Locale, Promise<Pack>>();
function getPack(locale: Locale) {
  const cached = packs.get(locale);
  if (cached) return cached;
  const name = files[locale] + '.html';
  const task = readFile(path.join(process.cwd(), 'public/chatlab/v4', name), 'utf8').then(html => {
    // Parse only the authored JSON, never execute the HTML or a student's report.
    const json = html.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)?.[1];
    const pack: Pack | undefined = json && JSON.parse(json);
    if (!pack || pack.locale !== locale || pack.version !== languages.find(l => l.id === locale)?.pack)
      throw new Error('La guía no coincide con esta versión de ChatLab.');
    return pack;
  }).catch(error => { packs.delete(locale); throw error; });
  packs.set(locale, task);
  return task;
}

// Compact labels for the error list. Load the transcript only upon opening its guide.
export async function errorLabels(data: ChatLabClass) {
  const requested = new Map<Locale, Set<string>>();
  for (const run of data.runs) {
    for (const section of run.sections) {
      for (const [clip, , choice] of section.results) {
        if (!choice) continue;
        if (!requested.has(run.language)) requested.set(run.language, new Set());
        requested.get(run.language)!.add(clip);
      }
    }
  }
  const labels: Record<string, {term: string; options: string[]; focus?: string}> = {};
  await Promise.all([...requested].map(async ([locale, clips]) => {
    const pack = await getPack(locale);
    for (const group of pack.groups) group.episodes.forEach((episode, index) => {
      const notes = lessonsFor(locale)[group.id + (index + 1)].turns;
      for (const t of episode.turns) {
        if (clips.has(t.clip)) labels[locale + '/' + t.clip] = {
          term: t.term, focus: notes[t.clip].focus, options: t.choices.map(c => c.say),
        };
      }
    });
    for (const story of pack.stories) story.turns.forEach((t, i) => {
      const id = story.id + (i + 1);
      if (clips.has(id)) labels[locale + '/' + id] = { term: t.term, options: t.answers.map(a => a[0]) };
    });
  }));
  return labels;
}

const asset = (src: string) => '/chatlab/v4/' + src;
type Note = ReturnType<typeof lessonsFor>[string]['turns'][string];
interface Choice {
  say: string; reply: string; speaker: string; branch?: GuideTurn;
}
export interface GuideTurn extends Speech {
  id: string; speaker: string; portrait: string; audio: string; lead: Pair[];
  scored: boolean; choices: Choice[]; repair?: Choice[]; note?: Note;
}
interface Lexeme {
  term: string; category: Category; meaning: string; detail: string; example?: string; turn?: number;
}
export interface Guide {
  locale: Locale; section: string; title: string; thread: string; context: string;
  image: string; goal?: string; turns: GuideTurn[]; translations: Record<string, string>;
  review: Pair[]; vocab: Lexeme[];
  lesson?: Omit<ReturnType<typeof lessonsFor>[string], 'turns'>;
}

function words(guide: Guide, glossary: Word[]) {
  const dictionary = new Map<string, Lexeme>();
  for (const [term, category, meaning, example] of teacherLexicon[guide.locale]?.[guide.section] ?? []) {
    dictionary.set(normalize(term), { term, category, meaning, example, detail: '' });
  }
  for (const [term, meaning, detail] of glossary) {
    const key = normalize(term);
    const existing = dictionary.get(key);
    if (existing) existing.detail = detail;
    else dictionary.set(key, { term, category: 'Vocabulario', meaning, detail });
  }
  const messages = guide.turns.map((t, i) => {
    const terms = [t, ...t.choices.flatMap(c => c.branch ? [c.branch] : [])];
    for (const { term, meaning } of terms) {
      const key = normalize(term);
      if (!dictionary.has(key)) dictionary.set(key, {
        term, category: 'Expresión', meaning, detail: '', turn: i + 1,
      });
    }
    return normalize(terms.flatMap(x => [x.line, ...x.lead.map(p => p[1]),
      ...x.choices.flatMap(c => [c.say, c.reply])]).join('\n'));
  });
  for (const [key, word] of dictionary) {
    // French contracts «de + les» into «des», as in «des trois finalistes».
    const contracted = guide.locale === 'fr-FR' && key.startsWith('les ') ? 'des ' + key.slice(4) : '';
    const i = messages.findIndex(line => line.includes(key) || (contracted && line.includes(contracted)));
    if (i >= 0 && !word.turn) word.turn = i + 1;
  }
  return [...dictionary.values()];
}

export async function teachingGuide(locale: Locale, section: string): Promise<Guide | null> {
  if (!findSection(section)) return null;
  const pack = await getPack(locale);
  const speaker = (id: string) => pack.stories.find(story => story.id === id)!.name;
  const guide: Guide = {
    locale, section, title: '', thread: '', context: '', image: '', turns: [],
    vocab: [], review: [], translations: {},
  };
  function speech(t: Speech, id: string, who: string) {
    return {
      id, line: t.line, plain: t.plain, meaning: t.meaning, term: t.term, speaker: speaker(who),
      portrait: asset(pack.portraits[who]), audio: asset(pack.audio[id].src),
    };
  }
  const story = pack.stories.find(s => s.id === section);
  if (story) {
    guide.title = story.title;
    guide.thread = story.name + ' · ' + story.role;
    guide.image = asset(pack.portraits[story.id]);
    const answer = ([say, reply]: Pair) => ({ say, reply, speaker: story.name });
    guide.turns = story.turns.map((t, i) => ({
      ...speech(t, story.id + (i + 1), story.id), lead: [], scored: true,
      choices: t.answers.map(answer), repair: t.repair.map(answer),
    }));
    guide.vocab = words(guide, []);
    return guide;
  }
  const [room, number] = section.split('-');
  const group = pack.groups.find(g => g.id === room)!;
  const episode = group.episodes[Number(number) - 1];
  const { lines, episodes } = pack.study.guides[room];
  const study = episodes[Number(number) - 1];
  const { turns: notes, ...lesson } = lessonsFor(locale)[room + number];
  guide.lesson = lesson;
  guide.title = episode.title;
  guide.thread = group.name + ' · Misión ' + number;
  guide.context = study.context;
  guide.goal = episode.goal;
  // Later episodes move to a new setting. The French friends follow a separate storyline.
  const nativeIllustration = room === 'office'
    ? number === '1' && (locale === 'en-US' || locale === 'pt-BR')
    : number === (locale === 'fr-FR' ? '1' : '3');
  const artwork = locale === 'fr-FR' && room === 'girls' ? 'fr-' + section : section;
  guide.image = asset(nativeIllustration ? pack.study.photos[room] : 'assets/scene-' + artwork + '.jpg');
  guide.review = study.review;
  function translate(text: string) {
    if (lines[text]) guide.translations[text] = lines[text];
    return text;
  }
  function groupTurn(t: GroupTurn, scored: boolean): GuideTurn {
    translate(t.line);
    return {
      ...speech(t, t.clip, t.who), scored, note: notes[t.clip],
      lead: (t.lead ?? []).map(([id, text]) => [speaker(id), translate(text)]),
      choices: t.choices.map(c => ({
        say: translate(c.say), speaker: speaker(c.by), reply: translate(c.reply),
        branch: c.private && groupTurn(c.private, false),
      })),
    };
  }
  guide.turns = episode.turns.map((t, i) => groupTurn(t, i !== 1 && i !== 4));
  guide.vocab = words(guide, [...study.vocab, ...Object.values(study.privateVocab ?? {})]);
  return guide;
}
