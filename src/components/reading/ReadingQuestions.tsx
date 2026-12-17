'use client'

import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react'
import type { ReadingExercise, ReadingQuestion, TutorLocale } from '@/lib/reading/types'
import { localized } from '@/lib/reading/validate'
import ui from './lesson.module.css'

export type StoredAnswer = string | boolean | string[]
type Option = NonNullable<ReadingQuestion['options']>[number]

export function answersMatch(question: ReadingQuestion, value: StoredAnswer) {
  const key = question.answer
  if (Array.isArray(key) && Array.isArray(value)) {
    return key.length === value.length && value.every((id, index) => id === key[index])
  }
  return question.answer === value
}

function optionValue(question: ReadingQuestion, option: Option) {
  // Legacy English uses booleans. IDs such as vrai and faux must stay strings.
  return typeof question.answer === 'boolean' ? option.id === 'true' : option.id
}

const COPY = {
  es: {
    question: 'Pregunta', of: 'de', previous: 'Pregunta anterior', next: 'Siguiente pregunta', write: 'Ir a Tu turno',
    order: 'Elige las frases en orden. Toca una frase numerada para quitarla.',
    check: 'Comprobar', change: 'Cambia tu respuesta', correct: 'Respuesta correcta', evidence: 'Evidencia', hint: 'Pista',
  },
  en: {
    question: 'Question', of: 'of', previous: 'Previous question', next: 'Next question', write: 'Your turn',
    order: 'Choose the sentences in order. Select a numbered sentence again to remove it.',
    check: 'Check answer', change: 'Change your answer', correct: 'Correct answer', evidence: 'Evidence', hint: 'Hint',
  },
}

interface Props {
  locale: TutorLocale
  questions: ReadingExercise['questions']
  options: Map<string, Option[]>
  answers: Record<string, StoredAnswer>
  onAnswer: (question: ReadingQuestion, answer: StoredAnswer) => void
  onFinish: () => void
}

export function ReadingQuestions({ locale, questions, options, answers, onAnswer, onFinish }: Props) {
  const [index, setIndex] = useState(0)
  const [drafts, setDrafts] = useState<Record<string, { value?: StoredAnswer; tries: number; hint: boolean }>>({})
  const heading = useRef<HTMLHeadingElement>(null)
  const copy = COPY[locale]
  const q = questions[index]
  const { value: draft, tries = 0, hint: showHint = false } = drafts[q.id] ?? {}
  const choices = options.get(q.id) ?? []
  const answered = answers[q.id] !== undefined
  const current = answered ? answers[q.id] : draft
  const sequence = Array.isArray(current) ? current : []
  const ordering = q.type === 'ordering'
  const ready = ordering ? sequence.length === choices.length : current !== undefined
  const correct = answered && current !== undefined && answersMatch(q, current)
  const answerKey = q.answer
  const orderedAnswer = Array.isArray(answerKey)
    ? answerKey.map(id => choices.find(item => item.id === id)?.text).join(' → ')
    : undefined

  function pick(option: Option) {
    const value = ordering
      ? sequence.includes(option.id) ? sequence.filter(id => id !== option.id) : [...sequence, option.id]
      : optionValue(q, option)
    setDrafts({ ...drafts, [q.id]: { value, tries, hint: false } })
  }

  function check() {
    if (!ready || showHint || answered || current === undefined) return
    if (answersMatch(q, current) || tries + 1 >= (q.maxAttempts ?? 1)) {
      onAnswer(q, current)
    } else {
      setDrafts({ ...drafts, [q.id]: { value: current, tries: tries + 1, hint: true } })
    }
  }

  function go(next: number) {
    if (next >= questions.length) { onFinish(); return }
    setIndex(next)
    heading.current?.focus({ preventScroll: true })
    if (heading.current && heading.current.getBoundingClientRect().top < 90) {
      heading.current.scrollIntoView({ block: 'start' })
    }
  }

  return (
    <section aria-labelledby="reading-question">
      <p className={ui.counter}>{copy.question} {index + 1} {copy.of} {questions.length}</p>
      <h2 ref={heading} id="reading-question" tabIndex={-1} aria-live="polite">
        {q.prompt}
        {q.prompt === 'Is this detail stated in the text?' && <q> {q.evidence}</q>}
      </h2>
      {ordering && <p className={ui.orderHelp}>{copy.order}</p>}
      <div className={ui.options}>
        {choices.map((option, position) => {
          const rank = sequence.indexOf(option.id)
          const value = optionValue(q, option)
          const selected = ordering ? rank >= 0 : current === value
          const right = Array.isArray(answerKey) ? answerKey[rank] === option.id : answerKey === value
          return (
            <button type="button" key={option.id} aria-pressed={selected} disabled={answered}
              onClick={() => pick(option)} data-status={answered && right ? 'right' : (answered || showHint && !ordering) && selected ? 'wrong' : undefined}>
              <b>{ordering ? rank >= 0 ? rank + 1 : '–' : String.fromCharCode(65 + position)}</b>
              <span>{option.text}</span>
              {answered && right && <Check size={17} aria-label={copy.correct} />}
              {answered && !right && selected && <X size={17} />}
            </button>
          )
        })}
      </div>
      <div role="status" className={ui.feedback}>
        {showHint && <p><strong>{copy.hint} · </strong>{localized(q.feedback.strategy, locale)}</p>}
        {answered && <>
          <p data-correct={correct}>{localized(correct ? q.feedback.correct : q.feedback.incorrect, locale)}</p>
          <p><strong>{orderedAnswer ? copy.correct : copy.evidence} · </strong>{orderedAnswer ?? q.evidence}</p>
        </>}
      </div>
      <div className={ui.controls}>
        <button type="button" className={ui.previous} disabled={!index} onClick={() => go(index - 1)} aria-label={copy.previous}>
          <ArrowLeft size={18} />
        </button>
        {answered
          ? <button type="button" className={ui.primary} onClick={() => go(index + 1)}>
              {index + 1 === questions.length ? copy.write : copy.next} <ArrowRight size={17} />
            </button>
          : <button type="button" className={ui.primary} disabled={!ready || showHint} onClick={check}>
              {showHint ? copy.change : copy.check}
            </button>}
      </div>
    </section>
  )
}
