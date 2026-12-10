import type { ReadingExercise, ReadingLanguage, ReadingQuestion } from './types'
import { WORKSHEET_INFERENCE_EN } from '@/data/reading/worksheet-inference-en'

export type WorksheetQuestion = {
  id: string
  prompt: string
  options: string[]
}

type ReadingWorksheetQuestions = [WorksheetQuestion, WorksheetQuestion, WorksheetQuestion]

type WorksheetTranslations = Record<string, WorksheetQuestion[]>

const worksheetTranslationsByLanguage: Record<Exclude<ReadingLanguage, 'en'>, () => Promise<WorksheetTranslations>> = {
  de: async () => (await import('@/data/reading/worksheet-questions-en/de.json')).default,
  fr: async () => (await import('@/data/reading/worksheet-questions-en/fr.json')).default,
  it: async () => (await import('@/data/reading/worksheet-questions-en/it.json')).default,
  ja: async () => (await import('@/data/reading/worksheet-questions-en/ja.json')).default,
  ko: async () => (await import('@/data/reading/worksheet-questions-en/ko.json')).default,
  pt: async () => (await import('@/data/reading/worksheet-questions-en/pt.json')).default,
  ru: async () => (await import('@/data/reading/worksheet-questions-en/ru.json')).default,
}

function hasChoice(question: ReadingQuestion) {
  return question.options && question.options.length > 1 &&
    question.options.some(({ id }) => id === question.answer)
}

function hasSequence(question: ReadingQuestion) {
  return question.type === 'ordering' && question.options && question.options.length > 1 &&
    Array.isArray(question.answer) && question.answer.length === question.options.length
}

function toWorksheetQuestion(question: ReadingQuestion): WorksheetQuestion {
  return {
    id: question.id,
    prompt: hasSequence(question) ? 'Which of these steps came first in the text?' : question.prompt,
    options: question.options?.map(({ text }) => text) ?? [],
  }
}

function mixOptions(question: WorksheetQuestion, exerciseId: string): WorksheetQuestion {
  if (question.options.length < 2) return question
  // Some source catalogs always put the right option first for a given skill.
  // A stable rotation keeps the PDF printable and avoids reproducing that bias.
  let hash = 2166136261
  for (const char of `${exerciseId}/${question.id}`) {
    hash = Math.imul(hash ^ char.charCodeAt(0), 16777619)
  }
  const shift = (hash >>> 0) % question.options.length
  return { ...question, options: [...question.options.slice(shift), ...question.options.slice(0, shift)] }
}

/** Use authored options at the original CEFR level. Current English readings
 * already have English questions, so only the other languages need a download. */
export async function getReadingWorksheetQuestions(exercise: ReadingExercise): Promise<ReadingWorksheetQuestions> {
  if (exercise.language !== 'en') {
    const translations = await worksheetTranslationsByLanguage[exercise.language]()
    const rows = translations[exercise.id]
    if (!rows || rows.length !== 3) {
      throw new Error('English worksheet questions are missing for this reading.')
    }
    return [mixOptions(rows[0], exercise.id), mixOptions(rows[1], exercise.id), mixOptions(rows[2], exercise.id)]
  }

  const choices = exercise.questions.filter(hasChoice).filter(({ skill }) => skill !== 'inference')
  const first = choices.find(({ skill }) => skill === 'global') ?? choices[0]
  const second = choices.find((question) => question !== first && question.skill === 'detail')
    ?? choices.find((question) => question !== first)
    ?? exercise.questions.find(hasSequence)
  const inference = exercise.questions.find(({ skill }) => skill === 'inference')
  const openInference = WORKSHEET_INFERENCE_EN[exercise.id]
  if (!first || !second || (!inference && !openInference)) {
    throw new Error('English worksheet questions are missing for this reading.')
  }

  return [
    mixOptions(toWorksheetQuestion(first), exercise.id),
    mixOptions(toWorksheetQuestion(second), exercise.id),
    inference ? mixOptions(toWorksheetQuestion(inference), exercise.id) : { id: 'worksheet-inference', prompt: openInference, options: [] },
  ]
}
