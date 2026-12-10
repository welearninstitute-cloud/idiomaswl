import { createBrandedDoc, type BrandedDoc } from '@/lib/pdf/brandedDoc'
import { pdfFilename } from '@/lib/pdf/languages'
import { LANGUAGE_NAMES, languageSlug, readingExercisePath } from '@/lib/reading/routes'
import type { CefrLevel, ReadingExercise, TutorLocale } from '@/lib/reading/types'
import { getReadingWorksheetQuestions, type WorksheetQuestion } from '@/lib/reading/worksheet-questions'
import { WELEARN_PDF_BASE_URL } from '@/lib/welearn-pdf-standards'

const inferenceInstructions: Record<CefrLevel, string> = {
  A0: 'Underline one clue that helped you.',
  A1: 'Underline one clue that helped you.',
  A2: 'Use one clue from the text to explain your answer.',
  B1: 'Explain your answer and refer to a specific detail from the text.',
  B2: 'Support your inference with two details from the text.',
  C1: 'Explain how two details work together to support your inference.',
  C2: 'Justify your inference with two details and address another plausible interpretation.',
}

function questionLayout(api: BrandedDoc, question: WorksheetQuestion, number: number) {
  const { doc, F, S, contentW } = api
  const countLines = (text: string, fontSize: number, indent = 0) => {
    F(fontSize === 11 ? 'bold' : 'normal').setFontSize(fontSize)
    return doc.splitTextToSize(S(text), contentW - indent).length
  }
  const prompt = `${number}. ${question.prompt}`
  const options = question.options.map((option, index) => `${String.fromCharCode(65 + index)}. ${option}`)
  const promptHeight = countLines(prompt, 11) * 5.4 + 2
  const optionsHeight = options.reduce((height, option) => height + countLines(option, 10, 6) * 4.8 + 1.1, 0)
  return { prompt, options, height: promptHeight + optionsHeight }
}

function printQuestion(api: BrandedDoc, layout: ReturnType<typeof questionLayout>) {
  const { ensure, paragraph } = api
  ensure(layout.height)
  paragraph(layout.prompt, { size: 11, style: 'bold', lh: 5.4, gap: 2 })
  layout.options.forEach((option) => paragraph(option, { size: 10, indent: 6, lh: 4.8, gap: 1.1 }))
  api.y += 4
}

export async function generateReadingPdf(exercise: ReadingExercise, locale: TutorLocale = 'es') {
  const [choiceOne, choiceTwo, inference] = await getReadingWorksheetQuestions(exercise)
  const { language, level, slug } = exercise
  const idioma = languageSlug('es', language)
  const readingTitle = exercise.content.title[locale] ?? exercise.content.title.en ?? exercise.content.title.es ?? slug
  const levelLabel = `${LANGUAGE_NAMES.en[language]} ${level.cefr}`
  const api = await createBrandedDoc({
    language: idioma,
    letterhead: 'horizontal',
    levelLabel,
    skillLabel: 'Reading',
    title: readingTitle,
    subject: 'Reading passage and English comprehension questions',
    sourceUrl: `${WELEARN_PDF_BASE_URL}${readingExercisePath(locale, language, level.cefr, slug)}`,
  })
  const { addPage, doc, ensure, heading, M, palette, paragraph, title } = api

  title(readingTitle, `Reading passage · ${levelLabel}`)
  paragraph('Name: ______________________________    Date: ________________', {
    size: 9.5, color: palette.GRAY, gap: 6,
  })

  for (const block of exercise.content.targetText.trim().split(/\n\s*\n/u)) {
    if (block.trim()) paragraph(block.trim(), { size: 11, lh: 5.4, gap: 3.5 })
  }

  // A short passage can be printed double-sided with its worksheet on the back.
  // Longer passages keep their natural flow and start the questions on a new page.
  addPage()
  heading('Reading comprehension', { size: 18, gapTop: 1 })
  paragraph(readingTitle, { size: 10, color: palette.GRAY, gap: 6 })

  heading('Multiple choice')
  paragraph('Choose one answer for each question.', { size: 9.5, color: palette.GRAY, gap: 3 })
  printQuestion(api, questionLayout(api, choiceOne, 1))
  printQuestion(api, questionLayout(api, choiceTwo, 2))

  const inferenceLayout = questionLayout(api, inference, 3)
  const lineCount = level.cefr === 'A0' || level.cefr === 'A1' ? 2 : 3
  ensure(inferenceLayout.height + 34 + lineCount * 7)
  heading('Inference')
  printQuestion(api, inferenceLayout)
  paragraph(inferenceInstructions[level.cefr], { size: 9.5, color: palette.GRAY })
  for (let line = 0; line < lineCount; line++) {
    ensure(7)
    doc.setDrawColor(...palette.SOFT).setLineWidth(0.35).line(M, api.y + 2, M + api.contentW, api.y + 2)
    api.y += 7
  }

  api.save(pdfFilename(idioma, level.cefr, 'lectura', slug))
}
