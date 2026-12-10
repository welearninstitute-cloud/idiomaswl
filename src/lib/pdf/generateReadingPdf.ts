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

type ParagraphSpacing = { size: number; lh: number; gap: number; indent?: number; style?: 'bold' }
type QuestionSpacing = { prompt: ParagraphSpacing; option: ParagraphSpacing; gap: number }

const roomyQuestions: QuestionSpacing = {
  prompt: { size: 12, lh: 6.1, gap: 3, style: 'bold' },
  option: { size: 11.5, lh: 5.7, gap: 1.7, indent: 6 },
  gap: 7,
}

const compactQuestions: QuestionSpacing = {
  prompt: { size: 11, lh: 5.4, gap: 2, style: 'bold' },
  option: { size: 10.5, lh: 5, gap: 1.1, indent: 6 },
  gap: 4,
}

function paragraphHeight(api: BrandedDoc, text: string, spacing: ParagraphSpacing) {
  const { doc, F, S, contentW } = api
  F(spacing.style ?? 'normal').setFontSize(spacing.size)
  const lines = doc.splitTextToSize(S(text), contentW - (spacing.indent ?? 0)) as string[]
  return lines.length * spacing.lh + spacing.gap
}

function questionLayout(api: BrandedDoc, question: WorksheetQuestion, number: number, spacing: QuestionSpacing) {
  const prompt = `${number}. ${question.prompt}`
  const options = question.options.map((option, index) => `${String.fromCharCode(65 + index)}. ${option}`)
  const promptHeight = paragraphHeight(api, prompt, spacing.prompt)
  const optionsHeight = options.reduce((height, option) => height + paragraphHeight(api, option, spacing.option), 0)
  return { prompt, options, spacing, height: promptHeight + optionsHeight + spacing.gap }
}

function printQuestion(api: BrandedDoc, { prompt, options, spacing, height }: ReturnType<typeof questionLayout>) {
  api.ensure(height)
  api.paragraph(prompt, spacing.prompt)
  options.forEach((option) => api.paragraph(option, spacing.option))
  api.y += spacing.gap
}

function printWritingLines(api: BrandedDoc, maxLines: number, lineSpacing: number) {
  const { contentW, doc, M, pageH, palette, tableMargin } = api
  const room = pageH - tableMargin.bottom - api.y - 3
  const lineCount = Math.min(maxLines, Math.floor(room / lineSpacing))
  const rule = palette.GRAY.map((channel) => Math.round(255 * 0.64 + channel * 0.36))
  doc.setDrawColor(...rule).setLineWidth(0.24)
  for (let line = 1; line <= lineCount; line++) {
    const y = api.y + line * lineSpacing
    doc.line(M, y, M + contentW, y)
  }
  api.y += Math.max(0, lineCount) * lineSpacing
}

export async function generateReadingPdf(exercise: ReadingExercise, locale: TutorLocale = 'es', continuation?: string) {
  const questions = await getReadingWorksheetQuestions(exercise)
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
  const { addPage, ensure, heading, palette, paragraph, title } = api
  const pageBottom = api.pageH - api.tableMargin.bottom

  title(readingTitle, `Reading passage · ${levelLabel}`)
  paragraph('Name: ______________________________    Date: ________________', {
    size: 9.5, color: palette.GRAY, gap: 6,
  })

  const toBlocks = (text: string) => text.split(/\n\s*\n/u).map((block) => block.trim()).filter(Boolean)
  const mainBlocks = toBlocks(exercise.content.targetText)
  const continuationBlocks = continuation ? toBlocks(continuation) : []
  const largeText = { size: 13, lh: 7.1, gap: 4.8 }
  const standardText = { size: 11, lh: 5.4, gap: 3.5 }
  const continuationHeadingHeight = continuationBlocks.length ? 15 : 0
  const largerPassageHeight = [...mainBlocks, ...continuationBlocks].reduce(
    (height, block) => height + paragraphHeight(api, block, largeText), continuationHeadingHeight,
  )
  const passageSpacing = largerPassageHeight <= pageBottom - api.y - 4 ? largeText : standardText
  for (const block of mainBlocks) paragraph(block, passageSpacing)
  if (continuationBlocks.length) {
    ensure(continuationHeadingHeight + passageSpacing.lh * 2)
    heading('Read a little more', { size: 13, gapTop: 6 })
    for (const block of continuationBlocks) paragraph(block, passageSpacing)
  }
  // Add enough room to take notes without pushing the questions onto another sheet.
  if (api.doc.getNumberOfPages() === 1 && pageBottom - api.y >= 84) {
    heading('Reading notes', { size: 14, gapTop: 13 })
    paragraph('Write one detail to remember and any new words.', { size: 10.5, color: palette.GRAY, lh: 5.5, gap: 7 })
    printWritingLines(api, 8, 11)
  }

  // A short passage can be printed double-sided with its worksheet on the back.
  // Longer passages keep their natural flow and start the questions on a new page.
  addPage()
  heading('Reading comprehension', { size: 18, gapTop: 1 })
  paragraph(readingTitle, { size: 10.5, color: palette.GRAY, gap: 8 })

  heading('Multiple choice', { size: 14 })
  const choiceInstruction = continuationBlocks.length
    ? 'Choose one answer for each question. Use the main passage.'
    : 'Choose one answer for each question.'
  paragraph(choiceInstruction, { size: 10.5, color: palette.GRAY, lh: 5.5, gap: 4 })

  const inferenceInstruction = inferenceInstructions[level.cefr]
  const instructionStyle = { size: 10.5, lh: 5.5, gap: 4 }
  const instructionHeight = paragraphHeight(api, inferenceInstruction, instructionStyle)
  const inferenceHeadingHeight = 15 // The heading has a 5 mm top gap and an 8.6 mm baseline advance.
  const writingLineSpacing = 10
  const roomy = questions.map((question, index) => questionLayout(api, question, index + 1, roomyQuestions))
  const totalHeight = roomy.reduce((height, question) => height + question.height, 0) + inferenceHeadingHeight + instructionHeight
  const layouts = totalHeight + 4 * writingLineSpacing + 3 <= pageBottom - api.y
    ? roomy
    : questions.map((question, index) => questionLayout(api, question, index + 1, compactQuestions))

  const [first, second, inference] = layouts
  printQuestion(api, first)
  printQuestion(api, second)
  ensure(inference.height + inferenceHeadingHeight + instructionHeight + 2 * writingLineSpacing + 3)
  heading('Inference', { size: 14, gapTop: 5 })
  printQuestion(api, inference)
  paragraph(inferenceInstruction, { ...instructionStyle, color: palette.GRAY })
  const maxInferenceLines = level.cefr === 'A0' || level.cefr === 'A1' ? 5 : 6
  printWritingLines(api, maxInferenceLines, writingLineSpacing)

  api.save(pdfFilename(idioma, level.cefr, 'lectura', slug))
}
