'use client'

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import {
  ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, CircleCheck, Clock3,
  Headphones, ListChecks, ListMusic, Pause, Play, Target, Volume2,
} from 'lucide-react'
import type { ListeningExercise, ListeningQuestion } from '@/data/practica/ingles-a1-listening'
import { balanceOptions } from '@/data/practica/listening-shuffle'
import { listeningUi } from '@/data/practica/listening-ui'
import type { ListeningPdfKind } from '@/lib/pdf/generateListeningPdf'
import ListeningArt from './ListeningArt'
import ListeningPlayer from './ListeningPlayer'
import PdfDownloadButton from './PdfDownloadButton'
import styles from './ListeningJourney.module.css'

type Stage = 0 | 1 | 2 | 3 | 4 | 5 | 6

function subscribeToEpisodeLocation(onChange: () => void) {
  window.addEventListener('popstate', onChange)
  window.addEventListener('listening-episode', onChange)
  return () => {
    window.removeEventListener('popstate', onChange)
    window.removeEventListener('listening-episode', onChange)
  }
}

function subscribeToProgress(onChange: () => void) {
  window.addEventListener('storage', onChange)
  return () => window.removeEventListener('storage', onChange)
}

function readProgress(key: string) {
  try { return window.localStorage.getItem(key) } catch { return null }
}

function episodeFromLocation() {
  return new URLSearchParams(window.location.search).get('episodio')
}

/** «47 s» para lo corto y «1:03» a partir del minuto, que es como se lee un audio. */
function duracion(seconds: number) {
  return seconds < 60 ? `${seconds} s` : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function answer(question: ListeningQuestion, choice: number | undefined) {
  return choice !== undefined && question.options[choice]?.correct
}

function speak(text: string, lang: string) {
  if (!window.speechSynthesis) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = lang
  utterance.rate = 0.8
  window.speechSynthesis.speak(utterance)
}

export default function ListeningJourney({
  exercises,
  level = 'A1',
  audioBasePath = '/audio/ingles/a1',
  backHref = '/practica/ingles/a1',
  progressKey,
  seriesTitle,
  seriesDescription,
  languageLabel = 'Inglés',
  skillLabel = 'Listening',
  speechLang = 'en-US',
  audioMode = 'mp3',
}: {
  exercises: ListeningExercise[]
  level?: string
  audioBasePath?: string
  backHref?: string
  progressKey?: string
  seriesTitle?: string
  seriesDescription?: string
  /** Nombre del idioma para migas y encabezado (p. ej. "Italiano"). */
  languageLabel?: string
  /** Etiqueta de la destreza en el idioma meta (p. ej. "Ascolto"). */
  skillLabel?: string
  /** BCP-47 para speechSynthesis; sin esto las palabras se leen con acento inglés. */
  speechLang?: string
  /**
   * De dónde sale el audio del ejercicio.
   * - `mp3`: archivo en `audioBasePath` (audio definitivo con voces nativas).
   * - `navegador`: la voz sintética del sistema lee la transcripción turno a turno.
   *   Provisional, para poder revisar el recorrido completo antes de grabar.
   * - `ninguno`: no hay audio; se muestra el aviso y el recorrido queda bloqueado.
   */
  audioMode?: 'mp3' | 'navegador' | 'ninguno'
}) {
  const linkedEpisode = useSyncExternalStore(subscribeToEpisodeLocation, episodeFromLocation, () => null)
  const practice = useRef<HTMLDivElement>(null)
  const start = useRef<HTMLHeadingElement>(null)
  const [detail, setDetail] = useState(0)
  const [unlocked, setUnlocked] = useState(0)
  const [catalogOpen, setCatalogOpen] = useState(false)
  const [stage, setStage] = useState<Stage>(0)
  const [played, setPlayed] = useState(false)
  // La línea que suena ahora. La avisa el reproductor solo cuando cambia; el tiempo exacto
  // se queda dentro de ListeningPlayer para no repintar la página cuatro veces por segundo.
  const [activeLine, setActiveLine] = useState(-1)
  const [gistChoice, setGistChoice] = useState<number>()
  const [detailChoices, setDetailChoices] = useState<Record<number, number>>({})
  const [consolidationChoice, setConsolidationChoice] = useState<number>()
  const [showTranslation, setShowTranslation] = useState(false)
  const [sessionProgress, setSessionProgress] = useState<string[]>([])
  // Modo navegador: la línea que se está leyendo ahora, y si el sistema tiene voz del idioma.
  const [ttsLine, setTtsLine] = useState(-1)
  const [voiceMissing, setVoiceMissing] = useState(false)
  const storageKey = progressKey ?? `wl-listening-${level.toLowerCase()}-progress`
  const saved = useSyncExternalStore(subscribeToProgress, () => readProgress(storageKey), () => null)
  const completed = useMemo(() => {
    let ids: string[] = []
    try {
      const progress = saved && JSON.parse(saved)
      if (Array.isArray(progress)) ids = progress
    } catch { /* Se puede completar la práctica aunque el dato anterior esté dañado. */ }
    return [...new Set([...ids, ...sessionProgress])]
  }, [saved, sessionProgress])
  const ui = listeningUi(speechLang)
  const targetLanguageName = ({ en: 'English', de: 'Deutsch', fr: 'Français', it: 'Italiano', pt: 'Português', ru: 'Русский', ko: '한국어', ja: '日本語' } as Record<string, string>)[speechLang.split('-')[0]] ?? languageLabel

  // Las opciones se reparten aquí para que la respuesta correcta no caiga siempre en la
  // misma letra. Se hace sobre la serie entera, no sobre el ejercicio suelto, porque el
  // equilibrio solo se puede garantizar viendo todas las preguntas a la vez.
  // Ver src/data/practica/listening-shuffle.ts.
  const balanced = useMemo(() => balanceOptions(exercises), [exercises])
  const exercise = useMemo(() => balanced.find(item => item.id === linkedEpisode) ?? balanced[0], [balanced, linkedEpisode])
  const detailScore = exercise.details.filter((question, index) => answer(question, detailChoices[index])).length
  const totalQuestions = 1 + exercise.details.length + 1
  const score = (answer(exercise.gist, gistChoice) ? 1 : 0) + detailScore + (answer(exercise.consolidation, consolidationChoice) ? 1 : 0)
  const audioAvailable = audioMode === 'mp3' && exercise.audioAvailable !== false
  const audioSrc = `${audioBasePath}/${exercise.audioFile ?? `listening-${String(exercise.order).padStart(2, '0')}`}.mp3`
  // Si hay algo que escuchar —mp3 o voz del sistema— el recorrido puede avanzar.
  const canListen = audioMode === 'navegador' ? !voiceMissing : audioAvailable
  const done = completed.includes(exercise.id)
  const question = stage === 1 ? exercise.gist : stage === 2 ? exercise.details[detail] : exercise.consolidation
  const choice = stage === 1 ? gistChoice : stage === 2 ? detailChoices[detail] : consolidationChoice
  const hasTranslations = exercise.transcript.some(line => Boolean(line.es.trim()))

  // Si el sistema no tiene voz del idioma, speechSynthesis lee el texto con la voz por
  // defecto: el hangul o el cirílico salen como ruido. Más vale avisar que reproducir eso.
  useEffect(() => {
    if (audioMode !== 'navegador' || typeof window === 'undefined' || !window.speechSynthesis) return
    const check = () => {
      const prefix = speechLang.split('-')[0]
      setVoiceMissing(!window.speechSynthesis.getVoices().some(voice => voice.lang.startsWith(prefix)))
    }
    check()
    window.speechSynthesis.onvoiceschanged = check
    return () => { window.speechSynthesis.cancel(); window.speechSynthesis.onvoiceschanged = null }
  }, [audioMode, speechLang])

  /** Lee la transcripción turno a turno y va marcando la línea activa. */
  function speakTranscript() {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()
    setPlayed(true)
    const prefix = speechLang.split('-')[0]
    const voice = window.speechSynthesis.getVoices().find(item => item.lang.startsWith(prefix)) ?? null

    exercise.transcript.forEach((line, index) => {
      const utterance = new SpeechSynthesisUtterance(line.en)
      utterance.lang = speechLang
      // Más lento que el habla normal: es comprensión auditiva de nivel inicial.
      utterance.rate = 0.85
      if (voice) utterance.voice = voice
      utterance.onstart = () => setTtsLine(index)
      if (index === exercise.transcript.length - 1) utterance.onend = () => setTtsLine(-1)
      window.speechSynthesis.speak(utterance)
    })
  }

  function selectExercise(id: string) {
    if (id === exercise.id) {
      setCatalogOpen(false)
      start.current?.focus()
      return
    }
    // La voz del navegador sigue hablando aunque se cambie de ejercicio: se corta a mano.
    window.speechSynthesis?.cancel()
    const episodeUrl = new URL(window.location.href)
    episodeUrl.searchParams.set('episodio', id)
    window.history.replaceState(window.history.state, '', episodeUrl)
    window.dispatchEvent(new Event('listening-episode'))
    setCatalogOpen(false)
    setStage(0)
    setUnlocked(0)
    setPlayed(false)
    setActiveLine(-1)
    setTtsLine(-1)
    setGistChoice(undefined)
    setDetail(0)
    setDetailChoices({})
    setConsolidationChoice(undefined)
    setShowTranslation(false)
    requestAnimationFrame(() => start.current?.focus())
  }

  async function downloadPdf(kind: ListeningPdfKind) {
    const { generateListeningPdf } = await import('@/lib/pdf/generateListeningPdf')
    await generateListeningPdf(exercise, {
      kind,
      speechLang,
      level,
      skillLabel,
      practicePath: `${backHref}/escucha`,
      audioPath: audioMode === 'mp3' && audioAvailable ? audioSrc : undefined,
    })
  }

  function visit(next: Stage, index = 0) {
    window.speechSynthesis?.cancel()
    setTtsLine(-1)
    setStage(next)
    setDetail(index)
    setUnlocked(previous => Math.max(previous, next))
    requestAnimationFrame(() => {
      const panel = practice.current
      panel?.querySelector('h2')?.focus({ preventScroll: true })
      if (panel && panel.getBoundingClientRect().top < 75) panel.scrollIntoView({ block: 'start' })
    })
  }

  function choose(index: number) {
    if (stage === 1) setGistChoice(index)
    if (stage === 2) setDetailChoices(current => ({ ...current, [detail]: index }))
    if (stage === 5) setConsolidationChoice(index)
  }

  function nextStage() {
    if (stage === 2 && detail + 1 < exercise.details.length) visit(2, detail + 1)
    else if (stage === 1 && !exercise.details.length) visit(3)
    else if (stage < 6) visit((stage + 1) as Stage)
  }

  function playWord(word: string) {
    practice.current?.querySelector('audio')?.pause()
    speak(word, speechLang)
  }

  function finish() {
    if (!completed.includes(exercise.id)) {
      const next = [...completed, exercise.id]
      setSessionProgress(next)
      try { window.localStorage.setItem(storageKey, JSON.stringify(next)) } catch { /* Sigue disponible en esta sesión. */ }
    }
  }

  // Con voz del navegador la línea se sabe exacta, porque cada turno es una locución propia
  // y avisa al empezar. Con mp3 la deduce el reproductor y la comunica al cambiar.
  const activeSentence = audioMode === 'navegador' ? ttsLine : activeLine

  const titles = [ui.keywords, ui.firstListen, ui.secondListen, ui.discover, ui.guided, ui.consolidate, ui.close]
  const hints = [ui.keywordHelp, ui.firstHelp, ui.detailHelp, ui.discoverHelp, ui.guidedHelp, ui.consolidateHelp]
  const prev = stage === 2 && detail > 0 ? stage : stage - 1
  const stages = ui.stages
  const isQuestion = stage === 1 || stage === 2 || stage === 5
  const nextLabel = stage === 0 ? (played ? stages[1] : ui.ready)
    : stage === 3 ? ui.guided : stage === 4 ? ui.checkLearning : ui.continue

  return (
    <section id="listening-player" className={styles.shell} lang={speechLang}>
      <div className={styles.top}>
        <Link href={backHref} prefetch={false}><ArrowLeft size={16} />{targetLanguageName} {level}</Link>
        <button type="button" className={styles.directory} aria-expanded={catalogOpen}
          aria-controls="listening-episode-list" onClick={() => setCatalogOpen(open => !open)}>
          <ListMusic size={17} />{ui.exercises}<ChevronDown size={15} />
        </button>
        <div className={styles.downloads}>
          <PdfDownloadButton compact label={ui.pdf.questions + ' · PDF'} generate={() => downloadPdf('questions')} />
          {exercise.transcript.length > 0 && (
            <PdfDownloadButton compact label={ui.pdf.transcript + ' · PDF'} generate={() => downloadPdf('transcript')} />
          )}
        </div>
      </div>

      <div id="listening-episode-list" hidden={!catalogOpen} className={styles.catalog}>
        <div className={styles.series}><strong>{seriesTitle ?? skillLabel}</strong>
          <span>{completed.length}/{exercises.length} {ui.completed}</span>
        </div>
        {seriesDescription && <p lang="es">{seriesDescription}</p>}
        <div className={styles.episodes}>
          {exercises.map(item => (
            <button type="button" key={item.id} aria-current={item.id === exercise.id ? 'true' : undefined}
              onClick={() => selectExercise(item.id)}>
              <b>{completed.includes(item.id) ? <Check size={16} aria-label={ui.completed} /> : String(item.order).padStart(2, '0')}</b>
              {item.title}
              <small>{item.audioAvailable === false ? ui.audioPreparing : duracion(item.duration)}</small>
            </button>
          ))}
        </div>
      </div>

      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>{skillLabel} {level} · {ui.episode} {String(exercise.order).padStart(2, '0')}/{exercises.length}</p>
          <h1 ref={start} tabIndex={-1}>{exercise.title}</h1>
          <div className={styles.meta}>
            {seriesTitle && <span><Headphones size={16} />{seriesTitle.split(' · ')[0]}</span>}
            <span><Clock3 size={15} />{duracion(exercise.duration)}</span>
            <span><ListChecks size={17} />{totalQuestions} {ui.pdf.questions}</span>
          </div>
        </div>
        <div className={styles.art}><ListeningArt /></div>
      </header>

      <div className={styles.layout}>
        <div ref={practice} className={styles.practice}>
          {audioMode === 'navegador' && !voiceMissing ? (
            <div className={styles.player}>
              <button className="listen-play" type="button" onClick={speakTranscript}><Play size={18} />{ui.play}</button>
              <button type="button" onClick={() => { window.speechSynthesis?.cancel(); setTtsLine(-1) }}>
                <Pause size={18} />{ui.pause}
              </button>
              <progress max={exercise.transcript.length} value={ttsLine + 1} aria-label={ui.audioPosition} />
            </div>
          ) : audioAvailable ? (
            <ListeningPlayer key={exercise.id} src={audioSrc} fallbackDuration={exercise.duration}
              lines={exercise.transcript.map(line => ({ chars: line.en.length }))}
              onFirstPlay={() => { window.speechSynthesis?.cancel(); setPlayed(true) }}
              onLineChange={setActiveLine} label={exercise.title} ui={ui} />
          ) : <p role="status">{ui.audioPreparing}</p>}

          <section data-stage={stage} className={styles.panel} key={stage + '-' + detail}>
            <p className={styles.counter}>
              {ui.block} {stage + 1} / {stages.length}
              {stage === 2 && <span> · {stages[2]} {detail + 1} / {exercise.details.length}</span>}
            </p>
            <h2 tabIndex={-1}>{titles[stage]}</h2>
            {hints[stage] && <p className={styles.hint}>{hints[stage]}</p>}

            {stage === 0 && <Words words={exercise.keywords} onPlay={playWord} />}

            {isQuestion && <QuestionCard question={question} choice={choice} onChoose={choose} ui={ui} />}

            {(stage === 3 || stage === 4) && (
              <>
                {stage === 3 && hasTranslations && (
                  <button type="button" className={`listen-text-toggle ${styles.translate}`}
                    aria-pressed={showTranslation} onClick={() => setShowTranslation(value => !value)}>
                    <BookOpen size={16} />{showTranslation ? ui.hideTranslation : ui.showTranslation}
                  </button>
                )}
                <Transcript lines={exercise.transcript} active={activeSentence} translated={stage === 3 && showTranslation} />
              </>
            )}

            {stage === 6 && (
              <div className={styles.results}>
                <p role="status"><CircleCheck size={23} /><strong>{score} / {totalQuestions}</strong>
                  {score / totalQuestions >= 0.7 ? ui.readyToMove : ui.listenAgain}
                </p>
                <strong>{ui.remember}</strong>
                <Words words={exercise.keywords.slice(0, 3)} onPlay={playWord} />
              </div>
            )}

            <div className={styles.controls}>
              {stage > 0 && (
                <button className={styles.previous} type="button"
                  aria-label={prev === stage ? stages[stage] + ' ' + detail : stages[prev]}
                  onClick={() => visit(prev as Stage, prev === 2 ? (stage === 2 ? detail - 1 : exercise.details.length - 1) : 0)}>
                  <ArrowLeft size={18} />
                </button>
              )}
              {stage < 6 ? (
                <button type="button" className="listen-primary" onClick={nextStage}
                  disabled={isQuestion && (!canListen || !played || choice === undefined)}>
                  {nextLabel}<ArrowRight size={17} />
                </button>
              ) : (
                <>
                  <button type="button" className="listen-primary" onClick={finish} disabled={done}>
                    <CircleCheck size={17} />{done ? ui.completed : ui.markComplete}
                  </button>
                  {exercise.order < exercises.length && (
                    <button type="button" className="listen-secondary" onClick={() => selectExercise(exercises[exercise.order].id)}>
                      {ui.nextAudio}
                    </button>
                  )}
                </>
              )}
            </div>
          </section>
        </div>

        <aside className={styles.rail}>
          <section className={styles.mission} lang="es">
            <h2><Target size={19} />Al escuchar</h2>
            <p>{exercise.objective}</p>
            {exercise.grammar.length > 0 && <small>{exercise.grammar.join(' · ')}</small>}
          </section>
          <ol aria-label={ui.episode + ' ' + exercise.order} className={styles.steps}>
            {stages.map((label, index) => (
              <li key={label}>
                <button type="button" aria-current={stage === index ? 'step' : undefined}
                  disabled={index > unlocked} onClick={() => visit(index as Stage)} title={label}>
                  <b>{index < stage || (done && stage === 6) ? <Check size={14} /> : index + 1}</b>
                  <span>{label}</span>
                </button>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  )
}

function Words({ words, onPlay }: { words: ListeningExercise['keywords']; onPlay: (word: string) => void }) {
  return (
    <div className={styles.words}>
      {words.map(word => (
        <button type="button" key={word.en} onClick={() => onPlay(word.en)}>
          <Volume2 size={17} /><strong>{word.en}</strong><span lang="es">{word.es}</span>
        </button>
      ))}
    </div>
  )
}

function Transcript({ lines, active, translated }: {
  lines: ListeningExercise['transcript']
  active: number
  translated: boolean
}) {
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const box = list.current
    const line = box?.children.item(active)
    if (!box || !line) return
    const bounds = box.getBoundingClientRect()
    const row = line.getBoundingClientRect()
    if (row.top < bounds.top || row.bottom > bounds.bottom) {
      box.scrollTop += row.top - bounds.top - 12
    }
  }, [active, translated])

  return (
    <div ref={list} className={`listen-transcript ${styles.transcript}`} tabIndex={0}>
      {lines.map((line, index) => (
        <p key={index} aria-current={index === active ? 'true' : undefined}>
          {line.speaker && <strong>{line.speaker}</strong>}
          {line.en}
          {line.romanization && <small>{line.romanization}</small>}
          {translated && line.es && <span lang="es">{line.es}</span>}
        </p>
      ))}
    </div>
  )
}

function QuestionCard({ question, choice, onChoose, ui }: {
  question: ListeningQuestion
  choice?: number
  onChoose: (choice: number) => void
  ui: ReturnType<typeof listeningUi>
}) {
  const selected = choice === undefined ? null : question.options[choice]
  return (
    <div className={styles.question}>
      <h3>{question.prompt}</h3>
      <div className={`listen-options ${styles.options}`}>
        {question.options.map((option, index) => (
          <button type="button" key={option.label} aria-pressed={choice === index}
            data-correct={choice === index ? option.correct : undefined} onClick={() => onChoose(index)}>
            <b>{String.fromCharCode(65 + index)}</b>{option.label}
          </button>
        ))}
      </div>
      {selected && <p role="status" data-correct={selected.correct}>
        <strong>{selected.correct ? ui.correct : ui.tryAgain}</strong> {selected.feedback}
      </p>}
    </div>
  )
}
