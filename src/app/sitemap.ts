import { clockHub, clockLanguageKeys, clockLessonUrl } from '@/data/clock-lessons/catalog';
import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/blog';
import { EXAMS } from '@/data/exams';
import { SAT_GUIDE_SLUGS } from '@/data/satGuides';
import { grammarRegistry } from '@/data/grammar/registry';
import { EXAM_PRACTICE_ROUTES } from '@/data/practica-exams/seo-catalog';
import { publishedReadingExercises } from '@/lib/reading/catalog';
import { readingAlternates, readingExerciseLocalePaths, readingHubLocalePaths } from '@/lib/reading/routes';
import { SIMULACROS } from '@/data/mocks/icfes-simulacros';
import { GUIDED_MOCK_IDS, GUIDED_WORKBOOK_IDS } from '@/data/icfes/guided-registry';
import { getVocabLevels } from '@/data/practica/vocabulario/registry';
import { HISTORIA_LANG_KEYS, getHistorias } from '@/data/practica/historias';
import {
  ROLEPLAY_SETS,
  accompaniedSpeakingPath,
  roleplayRolePath,
  roleplayScenarioPath,
  roleplayToolkitPath,
  soloSpeakingPath,
  speakingPath,
} from '@/data/practica/habla-acompanado';
import { IDIOMAS_PUBLICADOS } from '@/data/fonetica/idiomas';
import { EXAM_PODCASTS } from '@/data/practica/exam-podcast-catalog';
import { QUIZ_LANGUAGES } from '@/data/practica/quiz-language-catalog';
import { PRONOUN_QUESTS } from '@/data/practica/pronoun-quest-registry';
import { PARAPHRASE_TECHNIQUES } from '@/app/(site)/practica/ielts/academic/writing/task2/paraphrasing/paraphrasing-data';
import { VOCAB_FUNCTIONS } from '@/app/(site)/practica/ielts/academic/writing/task2/academic-vocabulary/vocabulary-data';
import { TRANSFERABLE_SKILLS } from '@/app/(site)/practica/ielts/academic/writing/task2/habilidades/skills-data';
import { VOCAB_UNITS } from '@/app/(site)/practica/ielts/academic/writing/vocabulario/vocabulary-index';
import { SPANISH_GUIDES, SPANISH_HUB } from '@/data/spanish-colombia';
import { spanishAlternates, spanishLocales, spanishUrl } from '@/data/spanish-experience';
import {
  PHRASAL_VERB_SEO_PAGES,
  PHRASAL_VERBS_BASE_PATH,
} from '@/data/herramientas/vocabulario';
import { grammarVisualUrl } from '@/lib/grammar-visual';
import { chessActivities, chessActivityPath, chessEloPath } from '@/data/herramientas/ajedrez';
import { LANGUAGES as CONJUGATOR_LANGUAGES } from '@/lib/conjugador/shared';

// www es el dominio canónico (idiomaswl.com hace 307 → www.idiomaswl.com).
// Las URLs del sitemap deben ser las canónicas finales, no redirecciones.
const BASE = 'https://www.idiomaswl.com';

// Fuente única para hubs, rutas indexables y validación de gramática publicada.
// No mantener listas manuales de temas en cada consumidor.
const GRAMMAR_ENTRIES = Object.entries(grammarRegistry).flatMap(([lang, levels]) =>
  Object.entries(levels).flatMap(([level, topics]) =>
    topics.map((topic) => ({ lang, level, topic }))
  )
);
const PRACTICE_LANGUAGES = Object.keys(grammarRegistry);

// Se deriva de EXAMS, no se escribe a mano. Esta lista era manual y se quedó sin
// `sat` cuando se publicó el examen: el hub existía, compilaba y se veía, pero
// Google no lo tenía en el sitemap. Un catálogo con dos fuentes acaba siempre así.
const EXAM_SLUGS = Object.keys(EXAMS).filter((slug) => EXAMS[slug].available);

const PUBLISHED_EXAM_PRACTICE_ROUTES = EXAM_PRACTICE_ROUTES.filter((route) => route.status === 'published');

export default function sitemap(): MetadataRoute.Sitemap {
  const publishedReadings = publishedReadingExercises();
  const readingHubs = new Set(publishedReadings.flatMap(({ language, level, tutorLocales }) =>
    readingHubLocalePaths(tutorLocales, language, level.cefr).map(({ path }) => path)
  ));

  return [
    { url: `${BASE}/becas/escolares`, changeFrequency: 'monthly', priority: 0.6 },
    // ── Core pages ─────────────────────────────────────────────────────────────
    { url: BASE, changeFrequency: 'monthly', priority: 1    },
    { url: `${BASE}/metodo`, changeFrequency: 'monthly', priority: 0.9  },
    { url: `${BASE}/leccion`, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BASE}/practica`, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BASE}${clockHub}`, changeFrequency: 'monthly', priority: 0.76 },
    ...clockLanguageKeys.filter(language => language !== 'aleman').map(language => ({ url: `${BASE}${clockLessonUrl(language)}`, changeFrequency: 'monthly' as const, priority: 0.72 })),
    { url: `${BASE}/podcasts`, changeFrequency: 'monthly', priority: 0.82 },
    { url: `${BASE}/nivel-radar`, changeFrequency: 'weekly',  priority: 0.95 },

    // ── Herramientas gratuitas ────────────────────────────────────────────────
    // Una URL por idioma a propósito: «transcripción fonética inglés» y «cómo se
    // pronuncia en coreano» son búsquedas distintas y no comparten página.
    // Los idiomas salen del registro, no de una lista a mano: así añadir uno no puede
    // dejarlo fuera del sitemap.
    { url: `${BASE}/herramientas`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/herramientas/conjugador`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/herramientas/ajedrez`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}${chessEloPath}`, changeFrequency: 'monthly', priority: 0.75, images: [`${BASE}/images/kids/kids-ajedrez-docente.jpg`] },
    ...chessActivities.map(({ mode }) => ({
      url: `${BASE}${chessActivityPath(mode)}`, changeFrequency: 'monthly' as const, priority: 0.7,
    })),
    { url: `${BASE}/conjugador`, changeFrequency: 'monthly', priority: 0.75 },
    ...Object.keys(CONJUGATOR_LANGUAGES).map((language) => ({
      url: `${BASE}/conjugador/${language}`, changeFrequency: 'monthly' as const, priority: 0.75,
    })),
    { url: `${BASE}/herramientas/vocabulario`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/herramientas/vocabulario/ingles`, changeFrequency: 'monthly', priority: 0.82 },
    {
      url: `${BASE}${PHRASAL_VERBS_BASE_PATH}`,
      changeFrequency: 'monthly',
      priority: 0.86,
      images: [`${BASE}${PHRASAL_VERBS_BASE_PATH}/assets/seo/phrasal-verbs-esenciales-welearn.png`],
    },
    ...PHRASAL_VERB_SEO_PAGES.map((page) => ({
      url: `${BASE}${PHRASAL_VERBS_BASE_PATH}/${page.slug}`,
      changeFrequency: 'monthly' as const,
      priority: page.slug === 'explorar' || page.slug === 'phrasal-verbs-esenciales' ? 0.8 : 0.76,
      images: [`${BASE}${PHRASAL_VERBS_BASE_PATH}/assets/seo/${page.image}`],
    })),
    { url: `${BASE}/herramientas/quizes`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/herramientas/quizes/pronombres`, changeFrequency: 'monthly', priority: 0.73 },
    ...QUIZ_LANGUAGES.flatMap((language) => [
      {
        url: `${BASE}/herramientas/quizes/idiomas/${language.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.73,
      },
      {
        url: `${BASE}/herramientas/quizes/${language.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.72,
      },
    ]),
    ...PRONOUN_QUESTS.map((quest) => ({
      url: `${BASE}/herramientas/quizes/pronombres/${quest.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.72,
    })),
    { url: `${BASE}/herramientas/transcripcion-fonetica`, changeFrequency: 'monthly', priority: 0.75 },
    ...IDIOMAS_PUBLICADOS.map((idioma) => ({
      url: `${BASE}/herramientas/transcripcion-fonetica/${idioma.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),

    { url: `${BASE}/precios`, changeFrequency: 'monthly', priority: 0.7  },

    // ── High-intent landing pages ──────────────────────────────────────────────
    { url: `${BASE}/clases-de-idiomas`, changeFrequency: 'monthly', priority: 0.93 },
    ...spanishLocales.flatMap(locale => ([
      { url: spanishUrl(locale, 'hub'), changeFrequency: 'monthly' as const, priority: locale === 'en' ? 0.83 : 0.8, alternates: { languages: spanishAlternates('hub') } },
      { url: spanishUrl(locale, 'classes'), changeFrequency: 'monthly' as const, priority: locale === 'en' ? 0.83 : 0.8, alternates: { languages: spanishAlternates('classes') } },
    ])),
    ...SPANISH_GUIDES.map(({ slug }) => ({ url: `${BASE}${SPANISH_HUB}/${slug}`, changeFrequency: 'monthly' as const, priority: 0.72 })),
    { url: `${BASE}/clases-de-ingles`, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${BASE}/preparacion-ielts`, changeFrequency: 'monthly', priority: 0.84 },
    { url: `${BASE}/preparacion-toefl`, changeFrequency: 'monthly', priority: 0.84 },
    {
      url: `${BASE}/kids`,
      lastModified: '2026-12-01',
      changeFrequency: 'weekly',
      priority: 0.93,
      images: [`${BASE}/images/kids/kids-hero-colaboracion.jpg`],
    },
    {
      url: `${BASE}/kids/ingles-programacion-videojuegos`,
      lastModified: '2026-12-01',
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [`${BASE}/images/kids/kids-programacion-videojuego.jpg`],
    },
    {
      url: `${BASE}/kids/ingles-ajedrez`,
      lastModified: '2026-12-01',
      changeFrequency: 'monthly',
      priority: 0.86,
      images: [`${BASE}/images/kids/kids-ajedrez-docente.jpg`],
    },
    { url: `${BASE}/clases-de-coreano`, changeFrequency: 'monthly', priority: 0.92 },
    { url: `${BASE}/clases-de-frances`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${BASE}/clases-de-aleman`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${BASE}/clases-de-italiano`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/clases-de-portugues`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/clases-de-ruso`, changeFrequency: 'monthly', priority: 0.82 },
    { url: `${BASE}/quienes-somos`, changeFrequency: 'monthly', priority: 0.80 },
    { url: `${BASE}/clases-de-japones`, changeFrequency: 'monthly', priority: 0.82 },
    // La landing comercial responde a intención de tutoría. El hub de simulacros
    // recibe la prioridad principal más abajo para no convertir ambas URLs en duplicados.
    { url: `${BASE}/preparacion-icfes`, changeFrequency: 'monthly', priority: 0.84 },
    { url: `${BASE}/miembro-fundador`, changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BASE}/clases-de-ingles-bucaramanga`, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${BASE}/aprende-coreano/palabras-compuestas`, changeFrequency: 'monthly', priority: 0.82 },

    // ── Exams ──────────────────────────────────────────────────────────────────
    { url: `${BASE}/examenes`, changeFrequency: 'weekly',  priority: 0.9  },
    ...EXAM_SLUGS.map((slug) => ({
      url: `${BASE}/examenes/${slug}`,
      changeFrequency: slug === 'icfes' ? 'weekly' as const : 'monthly' as const,
      priority: slug === 'icfes' ? 0.93 : 0.75,
    })),
    // Cada episodio vive dentro de su examen y tiene contenido editorial propio.
    // El catálogo es la única fuente para el índice /podcasts, los hubs y el sitemap.
    ...EXAM_PODCASTS.map((episode) => ({
      url: `${BASE}${episode.href}`,
      changeFrequency: 'monthly' as const,
      priority: 0.78,
    })),
    // Espinazo del superhub de SAT — ver docs/sat-superhub-plan.md
    ...SAT_GUIDE_SLUGS.map((slug) => ({
      url: `${BASE}/examenes/sat/guia/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),

    // ── Blog ───────────────────────────────────────────────────────────────────
    { url: `${BASE}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    ...BLOG_POSTS.map(post => ({
      url: `${BASE}/blog/${post.slug}`,
      lastModified: new Date(post.updatedDate ?? post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),

    // ── Practice — language hubs ───────────────────────────────────────────────
    ...PRACTICE_LANGUAGES.map((lang) => ({
      url: `${BASE}/practica/${lang}`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    {
      url: `${BASE}/practica/ingles/recursos`,
      changeFrequency: 'monthly' as const,
      priority: 0.82,
      images: [
        `${BASE}/images/ingles/recursos/100-verbos-irregulares-ingles.png`,
        `${BASE}/images/ingles/recursos/100-adjetivos-ingles-opuestos.png`,
        `${BASE}/images/ingles/recursos/50-phrasal-verbs-esenciales.png`,
        `${BASE}/images/ingles/recursos/60-combinaciones-preposiciones-ingles.png`,
        `${BASE}/images/ingles/recursos/40-conectores-ingles.png`,
      ],
    },

    // ── Practice — level pages ────────────────────────────────────────────────
    ...PRACTICE_LANGUAGES.flatMap((lang) =>
      Object.keys(grammarRegistry[lang]).map((level) => ({ lang, level }))
    ).map(({ lang, level }) => ({
      url: `${BASE}/practica/${lang}/${level}`,
      changeFrequency: 'weekly' as const,
      priority: 0.75,
    })),

    // ── Practice — skill pages ────────────────────────────────────────────────
    // `escucha` existe para los 8 idiomas × 3 niveles (24 páginas verificadas en disco).
    // `vocabulario` entra más abajo. La escritura laboral B2–C2 tiene 24 páginas
    // publicadas; las otras destrezas se incluyen mediante sus registros propios.
    ...PRACTICE_LANGUAGES.flatMap((lang) =>
      Object.keys(grammarRegistry[lang]).flatMap((level) => [
        { lang, level, skill: 'gramatica' },
        ...(['b2', 'c1', 'c2'].includes(level) ? [{ lang, level, skill: 'escritura' }] : []),
        ...(['a1', 'a2', 'b1'].includes(level) ? [{ lang, level, skill: 'escucha' }] : []),
      ])
    ).map(({ lang, level, skill }) => ({
      url: `${BASE}/practica/${lang}/${level}/${skill}`,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),

    // ── Practice — Habla acompañada ─────────────────────────────────────────
    // Cada rol tiene URL propia a propósito: dos personas abren dos pantallas y ninguna
    // recibe los datos ocultos de la otra. Sets, rutas y slugs salen del registro vivo.
    ...ROLEPLAY_SETS.flatMap((set) => [
      { url: `${BASE}${speakingPath(set.language, set.level)}`, changeFrequency: 'monthly' as const, priority: 0.74 },
      { url: `${BASE}${soloSpeakingPath(set.language, set.level)}`, changeFrequency: 'monthly' as const, priority: 0.68 },
      { url: `${BASE}${accompaniedSpeakingPath(set.language, set.level)}`, changeFrequency: 'monthly' as const, priority: 0.76 },
      { url: `${BASE}${roleplayToolkitPath(set.language, set.level)}`, changeFrequency: 'monthly' as const, priority: 0.64 },
      ...set.scenarios.flatMap((scenario) => [
        {
          url: `${BASE}${roleplayScenarioPath(scenario)}`,
          changeFrequency: 'monthly' as const,
          priority: 0.72,
        },
        ...scenario.roles.map((role) => ({
          url: `${BASE}${roleplayRolePath(scenario, role.id)}`,
          changeFrequency: 'monthly' as const,
          priority: 0.66,
        })),
      ]),
    ]),

    // ── Practice — grammar topics (one indexable URL per topic) ──────────────
    ...GRAMMAR_ENTRIES.map(({ lang, level, topic }) => ({
      url: `${BASE}/practica/${lang}/${level}/gramatica/${topic.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.72,
      images: [grammarVisualUrl(lang, level, topic.slug)],
    })),

    // ── Practice — vocabulary, hub + one URL per themed block ─────────────────
    // Solo los niveles del registro, que son los que han pasado su Puerta 2. Un nivel a
    // medias no entra aquí ni lleva `noindex` en la ruta: sencillamente no está escrito.
    ...getVocabLevels().flatMap((nivel) => [
      {
        url: `${BASE}/practica/${nivel.lang}/${nivel.nivel}/vocabulario`,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      },
      ...nivel.bloques.map((bloque) => ({
        url: `${BASE}/practica/${nivel.lang}/${nivel.nivel}/vocabulario/${bloque.id}`,
        changeFrequency: 'monthly' as const,
        priority: 0.72,
      })),
    ]),

    // ── Reading engine — only human-reviewed, published exercises ───────────
    ...publishedReadings.flatMap((exercise) => {
      const localePaths = readingExerciseLocalePaths(exercise);
      const lastModified = new Date(exercise.seo.lastModified);
      const alternates = {
        languages: Object.fromEntries(
          Object.entries(readingAlternates(localePaths)).map(([locale, path]) => [locale, `${BASE}${path}`])
        ),
      };
      return localePaths.map(({ locale, path }) => ({
        url: `${BASE}${path}`,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: locale === 'es' ? 0.72 : 0.7,
        alternates,
      }));
    }),
    ...[...readingHubs].map((path) => ({
      url: `${BASE}${path}`,
      changeFrequency: 'monthly' as const,
      priority: 0.68,
    })),

    // ── Practice — Historias: comprensión integrada en los 8 idiomas ─────────
    // Derivado del registro, no una lista a mano: al añadir una historia entra
    // aquí sola. El hub de cada idioma va antes que sus historias.
    ...HISTORIA_LANG_KEYS.flatMap((lang) => [
      { url: `${BASE}/practica/${lang}/historias`, changeFrequency: 'monthly' as const, priority: 0.74 },
      ...getHistorias(lang).map((h) => ({
        url: `${BASE}/practica/${lang}/historias/${h.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.72,
      })),
    ]),

    // ── Practice — ICFES Saber 11 ────────────────────────────────────────────
    // Este clúster enseña habilidades; /examenes/icfes concentra la intención
    // "simulacro ICFES inglés" y enlaza hacia estas experiencias cuando corresponde.
    { url: `${BASE}/practica/icfes-saber-11`, changeFrequency: 'weekly'  as const, priority: 0.82 },
    { url: `${BASE}/practica/icfes-saber-11/diagnostico`, changeFrequency: 'weekly'  as const, priority: 0.82 },
    { url: `${BASE}/practica/icfes-saber-11/plan-de-estudio`, changeFrequency: 'monthly' as const, priority: 0.8  },
    { url: `${BASE}/practica/icfes-saber-11/simulacro-guiado`, changeFrequency: 'monthly' as const, priority: 0.84 },
    ...GUIDED_MOCK_IDS.map((mockId) => ({ url: `${BASE}/examenes/icfes/practica/${mockId}/guiado`, changeFrequency: 'monthly' as const, priority: 0.76 })),
    { url: `${BASE}/practica/icfes-saber-11/pregunta-del-dia`, changeFrequency: 'daily'   as const, priority: 0.78 },
    ...(['parte-1', 'parte-2', 'parte-3', 'parte-4', 'parte-5', 'parte-6', 'parte-7'] as const).map((part) => ({
      url: `${BASE}/practica/icfes-saber-11/${part}`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    { url: `${BASE}/practica/icfes-saber-11/examenes`, changeFrequency: 'weekly'  as const, priority: 0.78 },
    ...SIMULACROS.filter((exam) => exam.assessment === 'saber-11').map((exam) => ({ url: `${BASE}/practica/icfes-saber-11/examenes/${exam.id}`, changeFrequency: 'monthly' as const, priority: 0.72 })),
    ...GUIDED_WORKBOOK_IDS.map((examId) => ({ url: `${BASE}/practica/icfes-saber-11/examenes/${examId}/guiado`, changeFrequency: 'monthly' as const, priority: 0.78 })),
    { url: `${BASE}/practica/icfes-saber-11/vocabulario`, changeFrequency: 'weekly'  as const, priority: 0.82 },
    { url: `${BASE}/practica/icfes-saber-11/gramatica-conjunciones`, changeFrequency: 'weekly'  as const, priority: 0.82 },
    { url: `${BASE}/practica/icfes-saber-11/sinonimos-inferencia`, changeFrequency: 'weekly'  as const, priority: 0.82 },

    // ── Practice — IELTS ──────────────────────────────────────────────────────
    { url: `${BASE}/practica/ielts`, changeFrequency: 'weekly'  as const, priority: 0.85 },
    { url: `${BASE}/practica/ielts/listening`, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${BASE}/practica/ielts/listening/simulacros`, changeFrequency: 'weekly' as const, priority: 0.78 },
    { url: `${BASE}/practica/ielts/general-training`, changeFrequency: 'weekly'  as const, priority: 0.78 },
    { url: `${BASE}/practica/ielts/general-training/reading`, changeFrequency: 'monthly' as const, priority: 0.67 },
    { url: `${BASE}/practica/ielts/general-training/writing/task1`, changeFrequency: 'monthly' as const, priority: 0.66 },
    { url: `${BASE}/practica/ielts/general-training/writing/task2`, changeFrequency: 'monthly' as const, priority: 0.66 },
    { url: `${BASE}/practica/ielts/reading`, changeFrequency: 'weekly'  as const, priority: 0.78 },
    { url: `${BASE}/practica/ielts/reading/mixed-practice`, changeFrequency: 'weekly'  as const, priority: 0.75 },
    { url: `${BASE}/practica/ielts/reading/tipos-de-preguntas`, changeFrequency: 'weekly'  as const, priority: 0.76 },
    { url: `${BASE}/practica/ielts/reading/habilidades`, changeFrequency: 'weekly'  as const, priority: 0.74 },
    { url: `${BASE}/practica/ielts/academic`, changeFrequency: 'weekly'  as const, priority: 0.8  },
    { url: `${BASE}/practica/ielts/academic/writing`, changeFrequency: 'weekly'  as const, priority: 0.75 },
    { url: `${BASE}/practica/ielts/academic/writing/rubrica`, changeFrequency: 'monthly' as const, priority: 0.68 },
    { url: `${BASE}/practica/ielts/academic/writing/task1`, changeFrequency: 'monthly' as const, priority: 0.7  },
    { url: `${BASE}/practica/ielts/academic/writing/task2`, changeFrequency: 'monthly' as const, priority: 0.7  },
    ...(['introduccion', 'overview', 'body-1', 'body-2', 'tendencias', 'comparaciones', 'procesos', 'mapas', 'vocabulario', 'tarea-completa', 'graficos-lineales', 'graficos-de-barras', 'pie-charts', 'tablas'] as const).map((s) => ({
      url: `${BASE}/practica/ielts/academic/writing/task1/${s}`,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),
    { url: `${BASE}/recursos/ielts-writing-task-1-introduccion-pdf`, changeFrequency: 'monthly' as const, priority: 0.78 },
    // Una URL por familia de conectores. Cada una responde a una búsqueda distinta
    // —«conectores de contraste en inglés», «conectores de causa y efecto»— que en una sola
    // página larga competirían entre sí.
    ...(['addition', 'contrast', 'cause-and-effect', 'examples', 'concession', 'comparison', 'conclusion', 'condition', 'correlative'] as const).map((f) => ({
      url: `${BASE}/practica/ielts/academic/writing/task2/linking-language/${f}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...(['analisis-pregunta', 'tipo-ensayo', 'introduccion', 'body-1', 'body-2', 'parrafos-cuerpo', 'linking-language', 'conclusion', 'revision-final', 'tarea-completa', 'opinion', 'discussion', 'advantages-disadvantages', 'problem-solution', 'direct-question', 'model-answers'] as const).map((s) => ({
      url: `${BASE}/practica/ielts/academic/writing/task2/${s}`,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),
    // Estos cuatro clústeres están publicados y protegidos por check:ielts-task2. Sus rutas
    // salen de los mismos registros que generan las páginas, no de una segunda lista manual.
    { url: `${BASE}/practica/ielts/academic/writing/task2/paraphrasing`, changeFrequency: 'monthly', priority: 0.66 },
    ...PARAPHRASE_TECHNIQUES.map((technique) => ({
      url: `${BASE}/practica/ielts/academic/writing/task2/paraphrasing/${technique.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.62,
    })),
    { url: `${BASE}/practica/ielts/academic/writing/task2/academic-vocabulary`, changeFrequency: 'monthly', priority: 0.66 },
    ...VOCAB_FUNCTIONS.map((vocabFunction) => ({
      url: `${BASE}/practica/ielts/academic/writing/task2/academic-vocabulary/${vocabFunction.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.62,
    })),
    ...TRANSFERABLE_SKILLS.map((skill) => ({
      url: `${BASE}/practica/ielts/academic/writing/task2/habilidades/${skill.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.62,
    })),
    { url: `${BASE}/practica/ielts/academic/writing/vocabulario`, changeFrequency: 'monthly', priority: 0.66 },
    ...VOCAB_UNITS.map((unit) => ({
      url: `${BASE}/practica/ielts/academic/writing/vocabulario/${unit.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.62,
    })),
    ...PUBLISHED_EXAM_PRACTICE_ROUTES.map((route) => ({
      url: `${BASE}${route.path}`,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),

    // ── Practice — TOEFL ──────────────────────────────────────────────────────
    { url: `${BASE}/practica/toefl`, changeFrequency: 'weekly'  as const, priority: 0.84 },
    { url: `${BASE}/practica/toefl/ejercicios`, changeFrequency: 'weekly' as const, priority: 0.82 },
    { url: `${BASE}/practica/toefl/reading`, changeFrequency: 'weekly'  as const, priority: 0.78 },
    { url: `${BASE}/practica/toefl/reading/tipos-de-preguntas`, changeFrequency: 'weekly'  as const, priority: 0.76 },
    { url: `${BASE}/practica/toefl/listening`, changeFrequency: 'weekly'  as const, priority: 0.78 },
    { url: `${BASE}/practica/toefl/listening/simulacros`, changeFrequency: 'weekly' as const, priority: 0.76 },
    { url: `${BASE}/practica/toefl/writing`, changeFrequency: 'weekly'  as const, priority: 0.78 },
    { url: `${BASE}/practica/toefl/speaking`, changeFrequency: 'weekly'  as const, priority: 0.78 },
    { url: `${BASE}/practica/toefl/writing/model-answers`, changeFrequency: 'monthly' as const, priority: 0.68 },
    { url: `${BASE}/practica/toefl/writing/rubrica`, changeFrequency: 'monthly' as const, priority: 0.68 },
    { url: `${BASE}/practica/toefl/writing/grammar-for-writing`, changeFrequency: 'monthly' as const, priority: 0.68 },
    { url: `${BASE}/practica/toefl/writing/academic-discussion/banco-de-prompts`, changeFrequency: 'monthly' as const, priority: 0.69 },
    { url: `${BASE}/practica/toefl/writing/write-an-email/banco-de-prompts`, changeFrequency: 'monthly' as const, priority: 0.69 },

    { url: `${BASE}/practica/korean-speaking-1`, changeFrequency: 'monthly' as const, priority: 0.7 },
  ];
}
