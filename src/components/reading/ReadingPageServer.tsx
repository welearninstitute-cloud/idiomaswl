import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { readingParagraphs, readingWordCount } from '@/lib/reading/layout'
import { ReadingHub } from './ReadingHub'
import { ReadingLesson } from './ReadingLesson'
import type { ReadingPilotLink } from './ReadingPilotDirectory'
import { ReadingStructuredData } from './ReadingStructuredData'
import { getReadingExtension } from '@/data/reading/worksheet-extensions'
import { availableExercises, findReadingExercise, findReadingHubExercises } from '@/lib/reading/catalog'
import {
  LANGUAGE_NAMES,
  languageSlug,
  readingAlternates,
  readingExerciseLocalePaths,
  readingExercisePath,
  readingHubLocalePaths,
  readingHubPath,
  resolveLanguageSlug,
} from '@/lib/reading/routes'
import { localized } from '@/lib/reading/validate'
import type { CefrLevel, ReadingExercise, ReadingLanguage, TutorLocale } from '@/lib/reading/types'
import styles from './reading.module.css'

function parseLevel(raw: string): CefrLevel | null {
  const level = raw.toUpperCase()
  return ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(level) ? level as CefrLevel : null
}

export function readingStaticParams(locale: TutorLocale) {
  return availableExercises(locale)
    .map((exercise) => ({
      language: languageSlug(locale, exercise.language),
      level: exercise.level.cefr.toLowerCase(),
      slug: exercise.slug,
    }))
}

export function readingHubStaticParams(locale: TutorLocale) {
  const unique = new Map<string, { language: string; level: string }>()
  for (const exercise of availableExercises(locale)) {
    const entry = { language: languageSlug(locale, exercise.language), level: exercise.level.cefr.toLowerCase() }
    unique.set(`${entry.language}-${entry.level}`, entry)
  }
  return [...unique.values()]
}

function resolveRoute(locale: TutorLocale, languageParam: string, levelParam: string) {
  const language = resolveLanguageSlug(locale, languageParam)
  const level = parseLevel(levelParam)
  if (!language || !level) notFound()
  return { language, level }
}

export function buildExerciseMetadata(exercise: ReadingExercise, locale: TutorLocale): Metadata {
  const canonical = readingExercisePath(locale, exercise.language, exercise.level.cefr, exercise.slug)
  const publishable = exercise.status === 'published' && exercise.seo.indexable
  return {
    title: localized(exercise.seo.title, locale),
    description: localized(exercise.seo.description, locale),
    alternates: { canonical, languages: readingAlternates(readingExerciseLocalePaths(exercise)) },
    robots: { index: publishable, follow: true },
    openGraph: {
      type: 'article',
      url: canonical,
      locale: locale === 'es' ? 'es_CO' : 'en_US',
      title: localized(exercise.seo.title, locale),
      description: localized(exercise.seo.description, locale),
      modifiedTime: exercise.seo.lastModified,
    },
  }
}

export function buildHubMetadata(locale: TutorLocale, language: ReadingLanguage, level: CefrLevel, exercises: ReadingExercise[]): Metadata {
  const displayLocale = ['B2', 'C1', 'C2'].includes(level) ? 'en' : locale
  const languageName = LANGUAGE_NAMES[displayLocale][language]
  const canonical = readingHubPath(locale, language, level)
  const availableLocales = (['es', 'en'] as const).filter(
    (candidate) => findReadingHubExercises(candidate, language, level).some(
      (exercise) => exercise.status === 'published' && exercise.seo.indexable
    )
  )
  const languages = readingAlternates(readingHubLocalePaths(availableLocales, language, level))
  const indexable = exercises.some((exercise) => exercise.status === 'published' && exercise.seo.indexable)
  const title = displayLocale === 'es' ? `Lecturas de ${languageName} ${level} con preguntas | WeLearn` : `${level} ${languageName} readings with questions | WeLearn`
  const description = displayLocale === 'es'
    ? `Practica lectura en ${languageName} ${level} con textos breves, vocabulario, preguntas y feedback basado en evidencia.`
    : `Practise ${level} ${languageName} reading with short texts, vocabulary, questions, and evidence-based feedback.`
  return {
    title,
    description,
    alternates: { canonical, languages },
    robots: { index: indexable, follow: true },
    openGraph: { type: 'website', url: canonical, locale: locale === 'es' ? 'es_CO' : 'en_US', title, description },
  }
}

export function resolveExerciseForRoute(locale: TutorLocale, languageParam: string, levelParam: string, slug: string) {
  const { language, level } = resolveRoute(locale, languageParam, levelParam)
  const exercise = findReadingExercise(locale, language, level, slug)
  if (!exercise) notFound()
  return exercise
}

export function resolveHubForRoute(locale: TutorLocale, languageParam: string, levelParam: string) {
  const { language, level } = resolveRoute(locale, languageParam, levelParam)
  const exercises = findReadingHubExercises(locale, language, level)
  if (!exercises.length) notFound()
  return { language, level, exercises }
}

export function ExercisePage({ exercise, locale }: { exercise: ReadingExercise; locale: TutorLocale }) {
  // Only the title and route are needed for the switcher. Do not serialize other lessons' questions.
  const siblings = findReadingHubExercises(locale, exercise.language, exercise.level.cefr).map(item => ({
    id: item.id,
    title: localized(item.content.title, locale),
    href: readingExercisePath(locale, item.language, item.level.cefr, item.slug),
  }))
  const advanced = ['B2', 'C1', 'C2'].includes(exercise.level.cefr)
  const pilotLinks = advanced ? readingPilotLinks() : []
  const continuation = exercise.status === 'published' ? getReadingExtension(exercise.language, exercise.id) : undefined
  return (
    <section className={styles.lessonPage}>
      <div className={styles.readingRoot}>
        <ReadingStructuredData exercise={exercise} locale={locale} />
        <ReadingLesson
          key={exercise.id} exercise={exercise} locale={locale} siblings={siblings} pilotLinks={pilotLinks}
          continuation={continuation} paragraphs={readingParagraphs(exercise, continuation)}
          length={readingWordCount(exercise, continuation)}
        />
      </div>
    </section>
  )
}

export function HubPage({ locale, language, level, exercises }: { locale: TutorLocale; language: ReadingLanguage; level: CefrLevel; exercises: ReadingExercise[] }) {
  const advanced = ['B2', 'C1', 'C2'].includes(level)
  return (
    <section className="wl-section">
      <div className={`wrap ${styles.readingRoot} ${advanced ? styles.premiumRoot : ''}`}>
        <ReadingHub locale={locale} language={language} level={level} exercises={exercises} pilotLinks={advanced ? readingPilotLinks() : []} />
      </div>
    </section>
  )
}

function readingPilotLinks(): ReadingPilotLink[] {
  const groups = new Map<string, ReadingPilotLink>()
  for (const exercise of availableExercises('en').filter((item) => item.schemaVersion === '1.2.0')) {
    const key = `${exercise.language}/${exercise.level.cefr}`
    const existing = groups.get(key)
    if (existing) existing.count++
    else groups.set(key, {
      language: exercise.language,
      level: exercise.level.cefr,
      count: 1,
      href: readingHubPath('en', exercise.language, exercise.level.cefr),
    })
  }
  return [...groups.values()]
}
