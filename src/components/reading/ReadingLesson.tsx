'use client'

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { readingArt } from '@/lib/reading/art'
import { ReadingQuestions, answersMatch, type StoredAnswer } from './ReadingQuestions'
import ui from './lesson.module.css'
import {
  AlignLeft, ArrowLeft, ArrowRight, BookOpen, BookOpenText, CheckCircle2, ChevronDown, CircleHelp,
  Clock, ListChecks, Maximize, Mic, Minimize, Pause, PenLine, RotateCcw, Target, Volume2,
} from 'lucide-react'
import { ReadingRecorder } from './ReadingRecorder'
import { ReadingAiFeedback } from './ReadingAiFeedback'
import { ReadingWritingSubmission } from './ReadingWritingSubmission'
import { ReadingPilotDirectory, type ReadingPilotLink } from './ReadingPilotDirectory'
import { GERMAN_A1_READING_TASK_ID } from '@/lib/writing-feedback-shared'
import { normalizeReadingLookup, tokenizeReadingText } from '@/lib/reading/adapters'
import { LANGUAGE_NAMES, languageSlug, readingHubPath } from '@/lib/reading/routes'
import { localized } from '@/lib/reading/validate'
import PdfDownloadButton from '@/components/practica/PdfDownloadButton'
import { canRenderPdf } from '@/lib/pdf/languages'
import type { ReadingExercise, ReadingQuestion, TutorLocale } from '@/lib/reading/types'
import styles from './reading.module.css'

declare global {
  interface Window { dataLayer?: Array<Record<string, unknown>> }
}

const COPY = {
  es: {
    back: 'Todas las lecturas', preview: 'Vista editorial · no indexable', words: 'palabras',
    skill: 'Lectura', of: 'de', progress: 'Actividades de lectura',
    characters: 'caracteres', questions: 'preguntas',
    download: 'Descargar PDF', listenStart: 'Escuchar el inicio', record: 'Grabar mi lectura',
    quiz: 'Preguntas', write: 'Tu turno', index: 'Índice', focus: 'Solo texto', guide: 'Mostrar la guía',
    goCheck: 'Ir a las preguntas', goResult: 'Ver mi resultado',
    nextReading: 'Siguiente lectura',
    mission: 'Al leer', vocabulary: 'Vocabulario', smaller: 'Reducir letra', larger: 'Aumentar letra',
    markRead: 'Marcar como leído', readDone: 'Texto leído', listen: 'Escuchar la lectura', pausePlayback: 'Pausar',
    use: 'Usa el idioma', unscored: 'Esta producción no cambia tu puntaje ni se envía a analítica.',
    result: 'Tu resultado', answered: 'preguntas respondidas', correct: 'correctas', retry: 'Reintentar', success: '¡Buen trabajo!', keepGoing: 'Sigue practicando',
    finishPrompt: 'Responde todas las preguntas para ver tu resultado completo.',
    practised: 'Lo que practicaste', commonError: 'Ayuda para hispanohablantes', cultural: 'Nota cultural', faq: 'Preguntas frecuentes',
    faqLevel: '¿Qué nivel tiene esta lectura?', faqHelp: '¿Las ayudas revelan la respuesta?',
    faqHelpAnswer: 'No. Las glosas explican vocabulario, pero las respuestas solo aparecen después de tu intento.',
    reviewRequired: 'Este borrador necesita revisión lingüística y pedagógica humana antes de publicarse.',
  },
  en: {
    back: 'All readings', preview: 'Editorial preview · not indexable', words: 'words',
    skill: 'Reading', of: 'of', progress: 'Reading activities',
    characters: 'characters', questions: 'questions',
    download: 'Download PDF', listenStart: 'Listen to the start', record: 'Record my reading',
    quiz: 'Questions', write: 'Your turn', index: 'Contents', focus: 'Text only', guide: 'Show guide',
    goCheck: 'Go to questions', goResult: 'See my result',
    nextReading: 'Next reading',
    mission: 'As you read', vocabulary: 'Vocabulary', smaller: 'Smaller text', larger: 'Larger text',
    markRead: 'Mark as read', readDone: 'Text read', listen: 'Listen to the reading', pausePlayback: 'Pause',
    use: 'Use the language', unscored: 'This response does not affect your score and is not sent to analytics.',
    result: 'Your result', answered: 'questions answered', correct: 'correct', retry: 'Try again', success: 'Great work!', keepGoing: 'Keep practising',
    finishPrompt: 'Answer every question to see your full result.',
    practised: 'What you practised', commonError: 'Support for Spanish speakers', cultural: 'Cultural note', faq: 'Frequently asked questions',
    faqLevel: 'What level is this reading?', faqHelp: 'Do the support tools reveal the answer?',
    faqHelpAnswer: 'No. Glosses explain vocabulary, but answers only appear after your attempt.',
    reviewRequired: 'This draft needs human language and pedagogy review before publication.',
  },
} as const

const SKILL_LABELS: Record<TutorLocale, Record<ReadingQuestion['skill'], string>> = {
  es: { global: 'Idea global', detail: 'Detalle', vocabulary: 'Vocabulario', inference: 'Inferencia', organization: 'Organización', reference: 'Referencia', purpose: 'Propósito', tone: 'Tono' },
  en: { global: 'Main idea', detail: 'Detail', vocabulary: 'Vocabulary', inference: 'Inference', organization: 'Organization', reference: 'Reference', purpose: 'Purpose', tone: 'Tone' },
}

type Mode = 'read' | 'quiz' | 'write' | 'result'

function currentTimeMs() {
  return Date.now()
}

function hashSeed(value: string) {
  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function shuffled<T>(items: T[], seed: number) {
  const result = [...items]
  let state = seed || 1
  function random() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1))
    ;[result[index], result[target]] = [result[target], result[index]]
  }
  return result
}

function track(event: string, exercise: ReadingExercise, sessionId: string, startedAt: number, extra: Record<string, unknown> = {}) {
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({
    event,
    reading_session_id: sessionId,
    reading_language: exercise.language,
    reading_level: exercise.level.cefr,
    reading_exercise_id: exercise.id,
    reading_content_status: exercise.status,
    reading_is_preview: exercise.status !== 'published',
    reading_elapsed_seconds: Math.max(0, Math.round((Date.now() - startedAt) / 1000)),
    ...extra,
  })
}

export function ReadingLesson({
  exercise, locale: routeLocale, siblings = [], pilotLinks = [], continuation, paragraphs, length,
}: {
  exercise: ReadingExercise
  locale: TutorLocale
  siblings?: { id: string; title: string; href: string }[]
  paragraphs: string[]
  length: number
  pilotLinks?: ReadingPilotLink[]
  continuation?: string
}) {
  const advanced = exercise.schemaVersion === '1.2.0'
  const locale = advanced ? 'en' : routeLocale
  const copy = COPY[locale]
  const [mode, setMode] = useState<Mode>('read')
  const [size, setSize] = useState(20)
  const [focus, setFocus] = useState(false)
  const [audioError, setAudioError] = useState(false)
  const [round, setRound] = useState(0)
  const bar = useRef<HTMLDivElement>(null)
  const onlyText = focus && mode === 'read'
  const es = locale === 'es'
  const [catalogOpen, setCatalogOpen] = useState(false)
  const [answers, setAnswers] = useState<Record<string, StoredAnswer>>({})
  const [readComplete, setReadComplete] = useState(false)
  const [audioPlaying, setAudioPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const [activeGloss, setActiveGloss] = useState<{ surface: string; key: string } | null>(null)
  const [production, setProduction] = useState('')
  const [shuffleSeed, setShuffleSeed] = useState<number | null>(null)
  const sessionId = useRef('')
  const startedAt = useRef(0)
  const impressionTracked = useRef(false)
  const completionTracked = useRef(false)
  const glossOpenCount = useRef(0)
  const uniqueGlosses = useRef(new Set<string>())
  const glossarySurfaces = useMemo(() => exercise.content.vocabulary.map((item) => item.surface), [exercise])
  const tokens = useMemo(() => paragraphs.map(p => tokenizeReadingText(p, exercise.language, glossarySurfaces)),
    [exercise.language, paragraphs, glossarySurfaces])
  const examples = useMemo(() => {
    const samples = new Map<string, string>()
    const segmenter = new Intl.Segmenter(exercise.language, { granularity: 'sentence' })
    for (const paragraph of paragraphs) {
      for (const { segment } of segmenter.segment(paragraph)) {
        const line = normalizeReadingLookup(segment)
        for (const surface of glossarySurfaces) {
          if (!samples.has(surface) && line.includes(normalizeReadingLookup(surface))) samples.set(surface, segment.trim())
        }
      }
      if (samples.size === glossarySurfaces.length) break
    }
    return samples
  }, [exercise.language, paragraphs, glossarySurfaces])
  const vocabulary = useMemo(() => new Map(exercise.content.vocabulary.map((item) => [normalizeReadingLookup(item.surface), item])), [exercise])
  const shuffledOptions = useMemo(() => {
    if (shuffleSeed === null) return new Map<string, NonNullable<ReadingQuestion['options']>>()
    const choiceQuestions = exercise.questions.filter((question) => question.type !== 'ordering' && (question.options?.length ?? 0) > 1)
    const positionCount = Math.max(1, ...choiceQuestions.map((question) => question.options?.length ?? 0))
    const balancedPositions = shuffled(choiceQuestions.map((_, index) => index % positionCount), shuffleSeed ^ hashSeed(exercise.id))
    if (balancedPositions.length === 6 && balancedPositions.slice(0, 3).every((position, index) => position === balancedPositions[index + 3])) {
      ;[balancedPositions[3], balancedPositions[4]] = [balancedPositions[4], balancedPositions[3]]
    }
    return new Map(exercise.questions.map((question) => {
      let options = shuffled(question.options ?? [], shuffleSeed ^ hashSeed(question.id))
      if (question.type === 'ordering' && Array.isArray(question.answer) && options.length > 1) {
        const ids = options.map((option) => option.id)
        if (ids.join('|') === question.answer.join('|')) options = [...options.slice(1), options[0]]
      } else if (options.length > 1 && (typeof question.answer === 'string' || typeof question.answer === 'boolean')) {
        const answerId = typeof question.answer === 'boolean' ? String(question.answer) : question.answer
        const answerIndex = options.findIndex((option) => option.id === answerId)
        if (answerIndex >= 0) {
          const [answerOption] = options.splice(answerIndex, 1)
          const choiceIndex = choiceQuestions.indexOf(question)
          const targetIndex = balancedPositions[choiceIndex] % (options.length + 1)
          options.splice(targetIndex, 0, answerOption)
        }
      }
      return [question.id, options]
    }))
  }, [exercise.id, exercise.questions, shuffleSeed])
  const answeredCount = Object.keys(answers).length
  const score = exercise.questions.filter((question) => {
    const value = answers[question.id]
    return value !== undefined && answersMatch(question, value)
  }).length
  const complete = answeredCount === exercise.questions.length
  const wordCount = production.trim() ? (exercise.language === 'ja' && advanced ? Array.from(production.trim().replace(/\s+/gu, '')).length : production.trim().split(/\s+/u).length) : 0

  useEffect(() => {
    if (impressionTracked.current) return
    impressionTracked.current = true
    startedAt.current = currentTimeMs()
    sessionId.current = globalThis.crypto?.randomUUID?.() ?? `${exercise.id}-${Date.now()}`
    setShuffleSeed(hashSeed(sessionId.current))
    track('reading_view', exercise, sessionId.current, startedAt.current, { tutor_locale: locale, reading_genre: exercise.classification.genre })
  }, [exercise, locale])

  function trackEvent(event: string, extra: Record<string, unknown> = {}) {
    track(event, exercise, sessionId.current || `${exercise.id}-pending`, startedAt.current, { tutor_locale: locale, ...extra })
  }

  function answerQuestion(question: ReadingQuestion, answer: StoredAnswer) {
    const correct = answersMatch(question, answer)
    const nextAnswers = { ...answers, [question.id]: answer }
    setAnswers(nextAnswers)
    trackEvent('reading_question_answer', { reading_question_id: question.id, reading_skill: question.skill, reading_is_correct: correct })
    if (!correct) trackEvent('reading_error', { reading_question_id: question.id, reading_skill: question.skill })

    const isNowComplete = Object.keys(nextAnswers).length === exercise.questions.length
    if (isNowComplete && !completionTracked.current) {
      completionTracked.current = true
      const finalScore = exercise.questions.filter((item) => {
        const value = nextAnswers[item.id]
        return value !== undefined && answersMatch(item, value)
      }).length
      trackEvent('reading_complete', {
        reading_score: finalScore,
        reading_score_percent: Math.round((finalScore / exercise.questions.length) * 100),
        reading_error_count: exercise.questions.length - finalScore,
        reading_question_count: exercise.questions.length,
        reading_gloss_open_count: glossOpenCount.current,
        reading_unique_gloss_count: uniqueGlosses.current.size,
        reading_text_marked_read: readComplete,
      })
    }
  }

  function toggleGloss(surface: string, lemma: string, key: string) {
    const isOpening = activeGloss?.key !== key
    setActiveGloss(isOpening ? { surface, key } : null)
    if (!isOpening) return
    glossOpenCount.current += 1
    uniqueGlosses.current.add(lemma)
    trackEvent('reading_gloss_open', {
      reading_gloss_lemma: lemma,
      reading_gloss_open_count: glossOpenCount.current,
      reading_unique_gloss_count: uniqueGlosses.current.size,
    })
  }

  function reset() {
    setAnswers({})
    setReadComplete(false)
    setActiveGloss(null)
    setProduction('')
    completionTracked.current = false
    glossOpenCount.current = 0
    uniqueGlosses.current.clear()
    startedAt.current = currentTimeMs()
    setRound(previous => previous + 1)
    setShuffleSeed(hashSeed(sessionId.current + startedAt.current))
    audioRef.current?.pause()
    if (audioRef.current) audioRef.current.currentTime = 0
    changeMode('read')
    trackEvent('reading_retry')
  }

  function changeMode(next: Mode) {
    setMode(next)
    setActiveGloss(null)
    if (next === 'result') audioRef.current?.pause()
    if (bar.current && bar.current.getBoundingClientRect().top < 72) {
      bar.current.scrollIntoView({ block: 'start' })
    }
  }

  async function playAudio() {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) { audio.pause(); return }
    setAudioError(false)
    audio.playbackRate = exercise.audio?.defaultRate ?? 1
    try {
      await audio.play()
      trackEvent('reading_audio_played')
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setAudioError(true)
    }
  }

  const hubHref = readingHubPath(routeLocale, exercise.language, exercise.level.cefr)
  const currentIndex = Math.max(0, siblings.findIndex((item) => item.id === exercise.id))
  const nextSibling = siblings[currentIndex + 1]
  const textUnit = exercise.language === 'ja' ? copy.characters : exercise.language === 'ko' ? 'eojeol' : copy.words

  const title = localized(exercise.content.title, locale)
  const audioLabel = continuation ? copy.listenStart : copy.listen
  const tabs = [
    { id: 'read', label: copy.skill, Icon: BookOpen },
    { id: 'quiz', label: copy.quiz, Icon: ListChecks },
    { id: 'write', label: copy.write, Icon: PenLine },
  ] as const
  return (
    <article className={ui.lesson} lang={locale} onKeyDown={event => {
      if (event.key === 'Escape') { setActiveGloss(null); setCatalogOpen(false); setFocus(false) }
    }}>
      <div className={ui.top}>
        <Link className={ui.back} href={hubHref} prefetch={false} aria-label={copy.back}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{LANGUAGE_NAMES[locale][exercise.language]} {exercise.level.cefr}</span>
        </Link>
        {siblings.length > 1 && (
          <button type="button" className={ui.indexButton} aria-expanded={catalogOpen} aria-controls="reading-sibling-list" onClick={() => setCatalogOpen(open => !open)}>
            {copy.index} <ChevronDown size={15} aria-hidden="true" />
          </button>
        )}
        {exercise.status === 'published' && canRenderPdf(languageSlug('es', exercise.language)) && (
          <div className={ui.download}>
            <PdfDownloadButton
              label={copy.download} compact
              generate={async () => {
                const { generateReadingPdf } = await import('@/lib/pdf/generateReadingPdf')
                await generateReadingPdf(exercise, locale, continuation, { number: currentIndex + 1, total: siblings.length })
              }}
            />
          </div>
        )}
      </div>
      <nav id="reading-sibling-list" className={ui.index} aria-label={copy.back} hidden={!catalogOpen}>
        {siblings.map((item, index) => (
          <Link key={item.id} href={item.href} prefetch={false} onClick={() => setCatalogOpen(false)} aria-current={item.id === exercise.id ? 'page' : undefined}>
            <span>{String(index + 1).padStart(2, '0')}</span>{item.title}
          </Link>
        ))}
      </nav>
      <header className={ui.hero}>
        <div className={ui.heading}>
          <p className={ui.eyebrow}>{copy.skill} {String(currentIndex + 1).padStart(2, '0')} {copy.of} {siblings.length || 1}</p>
          <h1>{title}</h1>
        </div>
        <Image className={ui.art} alt="" src={readingArt(exercise)} width={420} height={204} unoptimized loading="eager" />
        <div className={ui.meta}>
          <span><AlignLeft size={15} /> {length} {textUnit}</span>
          <span><Clock size={15} /> {exercise.content.estimatedMinutes} min</span>
          <span><ListChecks size={15} /> {exercise.questions.length} {copy.questions}</span>
          {exercise.status !== 'published' && <span>{copy.preview}</span>}
        </div>
      </header>

      <div ref={bar} className={ui.bar}>
        <nav aria-label={copy.progress} className={ui.tabs}>
          {tabs.map(({ id, label, Icon }) => (
            <button type="button" key={id} aria-pressed={mode === id} onClick={() => changeMode(id)}>
              <Icon size={17} aria-hidden="true" /> {label}
            </button>
          ))}
          {mode === 'result' && <span aria-current="page">{copy.result}</span>}
        </nav>
        <div className={ui.tools} hidden={mode === 'result'}>
          {exercise.audio && (
            <>
              <audio ref={audioRef} src={exercise.audio.src} preload="none" onPlay={() => setAudioPlaying(true)} onPause={() => setAudioPlaying(false)} onEnded={() => setAudioPlaying(false)} />
              <button type="button" className={ui.listen} onClick={playAudio}>
                {audioPlaying ? <Pause size={17} /> : <Volume2 size={17} />}
                {audioPlaying ? copy.pausePlayback : audioLabel}
              </button>
            </>
          )}
          <button type="button" onClick={() => setSize(size - 2)} disabled={size <= 16} aria-label={copy.smaller}>A−</button>
          <button type="button" onClick={() => setSize(size + 2)} disabled={size >= 28} aria-label={copy.larger}>A+</button>
          {mode === 'read' && (
            <button type="button" aria-pressed={focus} aria-label={copy.focus} title={focus ? copy.guide : copy.focus}
              onClick={() => { setFocus(!focus); setActiveGloss(null) }}>
              {onlyText ? <Minimize size={16} /> : <Maximize size={16} />}
            </button>
          )}
        </div>
      </div>
      {audioError && <p role="alert">{es ? 'No se pudo reproducir el audio.' : 'Audio could not be played.'}</p>}
      <div className={ui.layout} hidden={mode === 'result'} data-focus={onlyText} data-study={mode !== 'read'}>
        <div className={ui.textSide}>
          <div className={ui.passage} data-reading-passage="" lang={exercise.language} style={{ '--reader-size': size + 'px' } as CSSProperties}>
            {tokens.map((line, paragraphIndex) => (
              <p key={paragraphIndex}>{line.map((token, index) => {
                const entry = vocabulary.get(token.lookup)
                if (onlyText || !entry) return token.raw
                const key = paragraphIndex + '-' + index
                const open = activeGloss?.key === key
                return (
                  <span key={key}>
                    <button type="button" className={ui.word} aria-expanded={open} onClick={() => toggleGloss(entry.surface, entry.lemma, key)}>{token.raw}</button>
                    {open && <span className={ui.translation} lang={locale} role="status">{localized(entry.glosses, locale)}{entry.reading && <em lang={exercise.language}> · {entry.reading}</em>}</span>}
                  </span>
                )
              })}</p>
            ))}
          </div>
          <div className={ui.actions} hidden={mode !== 'read'}>
            <button type="button" className={ui.primary} onClick={() => changeMode('quiz')}>{copy.goCheck}<ArrowRight size={17} /></button>
            <button type="button" className={ui.mark} disabled={readComplete} onClick={() => { setReadComplete(true); trackEvent('reading_text_marked_read') }}>
              <CheckCircle2 size={16} /> {readComplete ? copy.readDone : copy.markRead}
            </button>
          </div>
        </div>
        <aside className={ui.guide} hidden={mode !== 'read' || onlyText}>
          <div className={ui.goal}>
            <h2><Target size={19} aria-hidden="true" />{copy.mission}</h2>
            <p>{localized(exercise.content.mission, locale)}</p>
          </div>
          <div className={ui.dictionary}>
            <h2><BookOpenText size={19} aria-hidden="true" />{copy.vocabulary}</h2>
            {exercise.content.vocabulary.map((item, index) => {
              const open = activeGloss?.surface === item.surface
              const example = examples.get(item.surface)
              return (
                <div key={item.surface}>
                  <button type="button" className={ui.term} aria-expanded={open} onClick={() => toggleGloss(item.surface, item.lemma, open ? activeGloss.key : 'term-' + index)}>
                    <strong lang={exercise.language}>{item.surface}</strong>
                    <span>{localized(item.glosses, locale)}</span>
                    <ChevronDown size={15} />
                  </button>
                  {open && <div className={ui.example} lang={exercise.language}>
                    {item.reading && <em>{item.reading}</em>}
                    {example ?? item.lemma}
                  </div>}
                </div>
              )
            })}
          </div>
        </aside>
        <div className={ui.exercise} hidden={mode !== 'quiz'}>
          {shuffleSeed !== null && (
            <ReadingQuestions key={round} questions={exercise.questions} locale={locale}
              options={shuffledOptions} answers={answers} onAnswer={answerQuestion} onFinish={() => changeMode('write')} />
          )}
        </div>
        <section className={ui.exercise} aria-labelledby="production-task" hidden={mode !== 'write'}>
          <h2 id="production-task">{copy.use}</h2>
          <label className={styles.productionLabel} htmlFor="reading-production">{localized(exercise.production.prompt, locale)}</label>
          <textarea id="reading-production" lang={exercise.language} className={styles.productionText} value={production} onChange={(event) => setProduction(event.target.value)} rows={5} placeholder={exercise.production.hints.join(' · ')} />
          <div className={styles.productionMeta}><span>{wordCount} / {exercise.production.maxWords} {exercise.language === 'ja' && advanced ? 'characters' : copy.words}</span><span>{copy.unscored}</span></div>
          <ReadingAiFeedback text={production} assignment={{
            taskId: exercise.id,
            title: localized(exercise.content.title, locale),
            language: ({ en: 'inglés', fr: 'francés', it: 'italiano', de: 'alemán', ru: 'ruso', ja: 'japonés', ko: 'coreano', pt: 'portugués' } as Record<string, string>)[exercise.language] ?? exercise.language,
            level: exercise.level.cefr,
            prompt: localized(exercise.production.prompt, locale),
            sourceText: paragraphs.join('\n\n'),
            objectives: exercise.content.objectives.map(item => localized(item, locale)),
            focus: exercise.content.grammarFocus ?? [],
            ...(advanced ? { feedbackLanguage: exercise.language } : {}),
          }} locale={locale} freeReview={advanced} requirements={exercise.id === GERMAN_A1_READING_TASK_ID ? {
            minWords: 25, maxWords: 60, minSentences: 5, maxSentences: 7, maxCharacters: 700,
          } : exercise.language === 'ja' && advanced ? { minCharacters: exercise.production.minWords, maxCharacters: exercise.production.maxWords } : { minWords: exercise.production.minWords, maxWords: exercise.production.maxWords }} />
          {advanced && <ReadingWritingSubmission exercise={exercise} text={production} />}

          <button type="button" className={ui.primary} onClick={() => changeMode('result')}>{copy.goResult}<ArrowRight size={17} /></button>
        </section>
      </div>

      <details className={ui.recorder}>
        <summary><Mic size={16} /> {copy.record}<ChevronDown size={15} /></summary>
        <ReadingRecorder exerciseId={exercise.id} locale={locale} />
      </details>
      <section className={ui.results} hidden={mode !== 'result'} aria-labelledby="reading-result">
        <h2 id="reading-result">{copy.result}</h2>
        <div className={styles.resultGrid}>
          <div
            className={styles.scoreRing}
            aria-label={`${score} ${copy.correct}`}
            style={{ '--score-pct': `${exercise.questions.length ? Math.round((score / exercise.questions.length) * 100) : 0}%` } as CSSProperties}
          ><strong>{score}/{exercise.questions.length}</strong><span>{copy.correct}</span></div>
          <div className={styles.resultCopy}>
            <h3>{complete ? (score >= Math.ceil(exercise.questions.length * 0.8) ? copy.success : copy.keepGoing) : `${answeredCount}/${exercise.questions.length} ${copy.answered}`}</h3>
            <p>{complete ? localized(exercise.leveling.targetCanDo, locale) : copy.finishPrompt}</p>
            <button type="button" className={styles.secondaryButton} onClick={reset}><RotateCcw size={16} /> {copy.retry}</button>
          </div>
          <div className={styles.skillBars}>
            {Array.from(new Set(exercise.questions.map(item => item.skill))).map((skill) => {
              const skillQuestions = exercise.questions.filter((question) => question.skill === skill)
              if (!skillQuestions.length) return null
              const skillCorrect = skillQuestions.filter((question) => answers[question.id] !== undefined && answersMatch(question, answers[question.id])).length
              const percent = Math.round((skillCorrect / skillQuestions.length) * 100)
              return <div key={skill}><span>{SKILL_LABELS[locale][skill]}</span><div><i style={{ width: `${percent}%` }} /></div><strong>{percent}%</strong></div>
            })}
          </div>
        </div>
        <section className={styles.supportContent}>
          <div><h2>{copy.practised}</h2><ul>{exercise.content.objectives.map((objective) => <li key={localized(objective, locale)}>{localized(objective, locale)}</li>)}</ul></div>
          {exercise.content.spanishSpeakerNote && <div><h2>{copy.commonError}</h2><p>{localized(exercise.content.spanishSpeakerNote, locale)}</p></div>}
          {exercise.content.culturalNote && <div><h2>{copy.cultural}</h2><p>{localized(exercise.content.culturalNote, locale)}</p></div>}
          <div>
            <h2>{copy.faq}</h2>
            <details><summary>{copy.faqLevel}</summary><p>{exercise.level.cefr}. {exercise.level.mappingDisclaimer && localized(exercise.level.mappingDisclaimer, locale)}</p></details>
            <details><summary>{copy.faqHelp}</summary><p>{copy.faqHelpAnswer}</p></details>
          </div>
        </section>

        {exercise.status !== 'published' && <aside className={styles.reviewNotice}><CircleHelp size={18} /><span>{copy.reviewRequired}</span></aside>}
        <div className={styles.lessonFooterLinks}>
          <Link className={styles.nextLink} href={hubHref} prefetch={false}>{copy.back}<ArrowRight size={17} /></Link>
          {nextSibling && (
            <Link className={styles.nextLink} prefetch={false} href={nextSibling.href}>
              {copy.nextReading}<ArrowRight size={17} />
            </Link>
          )}
        </div>
      </section>
      {advanced && <ReadingPilotDirectory links={pilotLinks} currentLanguage={exercise.language} currentLevel={exercise.level.cefr} />}
    </article>
  )
}
