import type { Historia, HistoriaLang, StoryQuestion, StoryVoice } from './types';
import type { Guide } from './guides';

type Language = Exclude<HistoriaLang, 'ingles'>;
const settings: Record<Language, [string, string]> = {
  aleman: ['alemán', 'B2'],
  frances: ['francés', 'B2'],
  italiano: ['italiano', 'B2'],
  portugues: ['portugués', 'B2'],
  coreano: ['coreano', 'B1'],
  japones: ['japonés', 'B1'],
  ruso: ['ruso', 'B1'],
};

// El registro aplica balanceHistoria al final. Mantener la respuesta junto
// al enunciado permite revisar los originales sin descifrar índices.
type QuizItem = [question: string, answer: string, firstAlternative: string, secondAlternative: string, thirdAlternative: string, explanation: string];
type Part = { paragraphs: string[]; questions: QuizItem[] };
type Voice = Part & Pick<StoryVoice, 'name' | 'role' | 'sex'>;
type Adaptation = {
  lang: Language;
  title: string;
  slug: string;
  guide: Guide;
  narrator: Part;
  voices: [Voice, Voice, Voice];
  final: QuizItem[];
  vocabulary: Historia['dict'];
  expressions: [string, string][];
};

function questions(items: QuizItem[], type: string): StoryQuestion[] {
  return items.map(([q, answer, a, b, c, explanation]) => ({
    type, q, opts: [answer, a, b, c], correct: 0, explanation,
  }));
}

export function localizedStory(data: Adaptation): Historia {
  const { lang, title, slug, guide, narrator, voices } = data;
  const [language, level] = settings[lang];
  const { icon, color, tagline } = guide;
  const keys = ['a', 'b', 'c'] as const;
  const colors = ['#9d174d', '#1e40af', '#0f766e'];
  const longTitle = `${title} — comprensión en ${language} ${level}`;
  const metaTitle = longTitle.length <= 60 ? longTitle : `${title} — ${language} ${level}`;
  return {
    lang, title, slug, icon, color, level, tagline, metaTitle,
    metaDescription: `${tagline} Practica ${language} ${level} con tres audios.`,
    intro: `${guide.opening} Lee la escena en ${language}, escucha las tres notas de voz y responde 24 preguntas.`,
    narrator: {
      paragraphs: narrator.paragraphs,
      questions: questions(narrator.questions, 'Comprensión lectora'),
      tip: guide.tip,
    },
    voices: voices.map((voice, i) => ({
      ...voice,
      ...guide.prompts[i],
      key: keys[i],
      color: colors[i],
      questions: questions(voice.questions, 'Comprensión oral'),
      write1Hint: `Escribe lo que recuerdes en ${language} o en español. Podrás revisar tu versión al leer la transcripción.`,
      audioSrc: `/audio/historias/${lang}/${slug}/${keys[i]}.mp3`,
    })),
    finalQuestions: questions(data.final, 'Análisis de las versiones'),
    finalIntro: [guide.final],
    dict: data.vocabulary,
    keyLanguage: data.expressions.map(([phrase, meaning]) => ({ phrase, meaning })),
    discussion: { question: guide.question, note: guide.note },
    ui: 'es',
  };
}
