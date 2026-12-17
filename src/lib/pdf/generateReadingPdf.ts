import { createBrandedDoc, type BrandedDoc } from '@/lib/pdf/brandedDoc'
import { pdfFilename, scriptFontDe } from '@/lib/pdf/languages'
import { readingArt } from '@/lib/reading/art'
import { readingParagraphs, readingWordCount } from '@/lib/reading/layout'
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

const ink = '#14265D'
const accent = '#194FC1'
const muted = '#425475'
type Position = { number: number; total: number }
type Question = WorksheetQuestion & { ordering?: boolean; inference?: boolean }

// The café worksheet uses the same five activities as the interactive sample.
// Its original inference about the sandwich is explicit in the combined story.
// The new inference sits next to the note lines on the passage page.
const cafeId = 'en-a1-my-morning-at-the-cafe'
const cafeInference = 'Do you think Emma will eat dinner alone? Underline one clue.'

async function studentQuestions(exercise: ReadingExercise, cafe: boolean): Promise<Question[]> {
  const [first, second, inference] = await getReadingWorksheetQuestions(exercise)
  if (!cafe) return [first, second, { ...inference, inference: true }]

  const order = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [0, 1], [1, 2, 0]]
  return exercise.questions.map(({ id, prompt, options = [], type }, i) => ({
    id, prompt, ordering: type === 'ordering',
    options: order[i].map(index => options[index].text),
  }))
}

// The page already uses this static image. A missing illustration must not
// prevent the student from printing the passage or answering its questions.
async function illustration(exercise: ReadingExercise) {
  try {
    const response = await fetch(readingArt(exercise), { cache: 'force-cache' })
    if (response.ok) return new Uint8Array(await response.arrayBuffer())
  } catch { /* Print with a full-width title. */ }
}

function bottom(api: BrandedDoc) {
  return api.pageH - api.tableMargin.bottom - 1
}

function rule({ doc, M, contentW }: BrandedDoc, y: number) {
  doc.setDrawColor('#C4D0E8').setLineWidth(0.21).line(M, y, M + contentW, y)
}

function eyebrow({ doc, M, y }: BrandedDoc, text: string) {
  doc.setFont('courier', 'bold').setFontSize(10.5).setTextColor('#BE203A')
    .text(text.toUpperCase(), M, y, { charSpace: 0.14 })
}

function writingLines(api: BrandedDoc, count: number, gap: number) {
  for (let i = 0; i < count && api.y + gap <= bottom(api); i++) {
    api.y += gap
    rule(api, api.y)
  }
}

function writingLabel({ doc, F, M, y }: BrandedDoc, title: string) {
  doc.setDrawColor(accent).setLineWidth(0.45)
  doc.lines([[0.4, -1.5], [3.1, -3.1], [1.1, 1.1], [-3.1, 3.1], [-1.5, 0.4]], M, y)
  doc.line(M + 2.5, y, M + 4.7, y)
  F('bold').setTextColor(ink).setFontSize(14).text(title, M + 7, y)
}

function metadata(api: BrandedDoc, details: string[], width: number, start: number) {
  const { doc, F, M } = api
  F().setFontSize(10).setTextColor(muted)
  const spans = details.map(detail => doc.getTextWidth(detail))
  if (spans.reduce((sum, n) => sum + n + 13, -6) > width) api.y = Math.max(start + 31, api.y)
  doc.setDrawColor(accent).setLineWidth(0.34)
  let x = M
  const y = api.y - 1.4
  details.forEach((detail, i) => {
    if (i === 0) {
      doc.lines([[2.1, 0.4], [2.1, -0.4], [0, 3.4], [-2.1, 0.4], [-2.1, -0.4], [0, -3.4]], x, y - 1.9)
      doc.line(x + 2.1, y - 1.5, x + 2.1, y + 1.9)
    } else if (i === 1) {
      doc.circle(x + 2, y, 2).lines([[0, 1.2], [0.9, 0.6]], x + 2, y - 1.2)
    } else {
      doc.roundedRect(x, y - 1.9, 3.8, 3.8, 0.6, 0.6)
      doc.lines([[0.7, 0.7], [1.5, -1.6]], x + 0.8, y)
    }
    doc.text(detail, x + 6, api.y)
    x += spans[i] + 13
  })
}

function header(api: BrandedDoc, exercise: ReadingExercise, title: string, label: string,
  details: string[], art?: Uint8Array) {
  const { contentW, doc, S, M, F } = api
  const right = M + contentW
  const start = api.y
  let width = contentW
  if (art) {
    try {
      doc.addImage(art, 'PNG', right - 65, start - 7.5, 65, 65 * 204 / 420, 'reading-art', 'FAST')
      width -= 69
    } catch { /* Continue if the image could not be decoded. */ }
  }
  eyebrow(api, label)
  F('bold').setTextColor(ink)
  let size = 26
  const linesForTitle = () => doc.setFontSize(size).splitTextToSize(S(title), width) as string[]
  while (size > 17 && linesForTitle().length > (size > 22 ? 1 : 2)) size--
  const lines = linesForTitle()
  api.y += 12
  for (const line of lines) {
    doc.text(line, M, api.y)
    api.y += size * 0.4
  }
  metadata(api, details, width, start)
  api.y = Math.max(start + 29, api.y + 6.5)
  rule(api, api.y)
  api.y += 9
  F('bold').setFontSize(10.5).setTextColor(muted)
  doc.text('Name', M, api.y).text('Date', M + 113, api.y)
  doc.setDrawColor('#8397BB').line(M + 14, api.y + 0.6, M + 104, api.y + 0.6)
    .line(M + 125, api.y + 0.6, right, api.y + 0.6)
  api.y += 12
  const mission = exercise.content.mission.en ?? exercise.content.mission.es
  if (mission) {
    doc.setDrawColor(accent).setLineWidth(0.53)
    for (const radius of [2.6, 1.5, 0.4]) doc.circle(M + 2.7, api.y - 1.5, radius)
    api.paragraph(mission, { indent: 8, lh: 5.4, gap: 7, style: 'bold', size: 11.5, color: [25, 79, 193] })
  }
}

function passage(api: BrandedDoc, paragraphs: string[], note?: string) {
  const { doc, contentW, M, F, S } = api
  if (api.familia === 'helvetica') doc.setFont('times', 'normal')
  else F()
  doc.setTextColor('#17284E')
  // Use the largest comfortable type that keeps the number of pages down.
  // A long passage can thus fill its last page instead of leaving a few lines.
  const profiles = [
    { size: 16, lh: 8.7, gap: 4.2 },
    { size: 14, lh: 7.5, gap: 3.8 },
    { size: 12.5, lh: 6.4, gap: 3.2 },
    { size: 11.5, lh: 5.6, gap: 2.7 },
    { size: 11, lh: 5.4, gap: 2.4 },
  ]
  const layouts = profiles.map(({ size, lh, gap }) => {
    doc.setFontSize(size)
    const rows: { text: string; y: number; page: number }[] = []
    let page = 0
    let y = api.y
    for (const text of paragraphs) {
      // Leave room to bring a stranded Japanese stop back to its line.
      const japanese = /[。、！？]/u.test(text)
      const width = contentW - (japanese ? size * 0.36 : 1)
      const lines = doc.splitTextToSize(S(text), width) as string[]
      if (japanese) {
        for (let i = 1; i < lines.length; i++) {
          if (/^[。、！？」』）]/u.test(lines[i])) {
            lines[i - 1] += lines[i][0]
            lines[i] = lines[i].slice(1)
          }
        }
      }
      // Count actual page breaks, keeping two lines together at both ends.
      lines.forEach((line, i) => {
        if (!line) return
        const left = lines.length - i
        const fit = Math.floor((bottom(api) - y) / lh) + 1
        if (fit < Math.min(left, 2) || (fit === 2 && left === 3)) {
          page++
          y = api.tableMargin.top
        }
        rows.push({ text: line, page, y })
        y += lh
      })
      y += gap
    }
    if (note && y + 26 > bottom(api)) page++
    return { size, rows, page, y }
  })
  const layout = layouts.reduce((best, item) => item.page < best.page ? item : best)
  doc.setFontSize(layout.size)
  for (const line of layout.rows) {
    if (doc.getNumberOfPages() < line.page + 1) api.addPage()
    doc.text(line.text, M, line.y)
  }
  api.y = layout.y
  if (note || bottom(api) - api.y >= 26) {
    api.ensure(26)
    api.y += 3
    writingLabel(api, 'My notes')
    if (note) F().setFontSize(10.5).setTextColor(muted).text(note, M + 35, api.y)
    writingLines(api, 7, 8.4)
  }
}

function worksheet(api: BrandedDoc, exercise: ReadingExercise, title: string, label: string, questions: Question[]) {
  const { M, contentW, doc, S, F } = api
  const right = M + contentW
  api.addPage()
  eyebrow(api, label)
  api.y += 12
  F('bold').setFontSize(26).setTextColor(ink).text('Check your understanding', M, api.y)
  api.y += 8
  const instruction = questions.some(q => q.ordering)
    ? 'Circle one answer for each of the first four questions.'
    : 'Circle one answer for each multiple-choice question.'
  F().setFontSize(10.5).setTextColor(muted)
  const available = contentW - doc.getTextWidth(instruction) - 5
  if (F('bold').getTextWidth(S(title)) > available) {
    api.paragraph(title, { size: 10.5, style: 'bold', color: [25, 79, 193], lh: 5, gap: 1 })
  } else doc.setTextColor(accent).text(S(title), M, api.y)
  F().setFontSize(10.5).setTextColor(muted).text(instruction, right, api.y, { align: 'right' })
  api.y += 6

  // Put short choices side by side. For longer translations, wrap each
  // choice indented below the question and keep the group on one page.
  const left = M + 10
  const usable = contentW - 12
  function layout(q: Question, size: number) {
    const prompt = F('bold').setFontSize(size + 1.5).splitTextToSize(S(q.prompt), usable) as string[]
    const options = q.options.map(text => S(text))
    F().setFontSize(size)
    const starts = options.length <= 3
      ? [0, 0.295, 0.685, 1]
      : options.map((_, i) => i / options.length).concat(1)
    const row = !q.ordering && options.every((text, i) =>
      doc.getTextWidth(text) < usable * (starts[i + 1] - starts[i]) - 8)
    const choices = options.map(text => doc.splitTextToSize(text, usable - 9) as string[])
    const lines = row ? Number(choices.length > 0) : choices.reduce((count, choice) => count + choice.length, 0)
    const lineHeight = size * 0.49
    const space = size > 11 ? 1.2 : 0.65
    const height = 10 + prompt.length * (lineHeight + 1) + lines * lineHeight + (row ? 0 : choices.length * space)
    return { prompt, choices, row, starts, space, height, lineHeight, size }
  }
  const roomy = questions.map(q => layout(q, 11.5))
  const inference = questions.some(q => q.inference)
  const reserve = inference ? 74 : 49
  const layouts = roomy.reduce((n, item) => n + item.height, api.y) + reserve <= bottom(api)
    ? roomy
    : questions.map(q => layout(q, 10.5))
  layouts.forEach(({ prompt, choices, row, starts, space, height, lineHeight, size }, i) => {
    const q = questions[i]
    api.ensure(height + (q.inference ? 26 : 0))
    rule(api, api.y)
    api.y += 8.7
    doc.setFont('courier', 'bold').setFontSize(13).setTextColor(accent).text(String(i + 1).padStart(2, '0'), M, api.y)
    if (q.ordering) F().setFontSize(10.5).setTextColor(muted).text('Write 1, 2 or 3 in each box.', right, api.y, { align: 'right' })
    F('bold').setFontSize(size + 1.5).setTextColor(ink)
    for (const line of prompt) {
      doc.text(line, left, api.y)
      api.y += lineHeight + 1
    }
    choices.forEach((choice, j) => {
      const x = left + (row ? starts[j] * usable : 0)
      if (q.ordering) doc.setDrawColor('#748AB5').setLineWidth(0.3).roundedRect(x, api.y - 4, 5.2, 5.2, 0.6, 0.6)
      else F('bold').setFontSize(size - 0.5).setTextColor(accent).text(String.fromCharCode(65 + j), x, api.y)
      F().setFontSize(size).setTextColor(ink)
      for (const line of choice) {
        doc.text(line, x + (q.ordering ? 9 : 6), api.y)
        if (!row) api.y += lineHeight
      }
      if (!row) api.y += space
    })
    if (row && choices.length) api.y += lineHeight
    api.y += 1
    if (q.inference) {
      api.paragraph(inferenceInstructions[exercise.level.cefr], { size: 10.5, indent: 10, lh: 5, gap: 0, color: api.palette.GRAY })
      writingLines(api, bottom(api) - api.y > 87 ? 4 : 2, 7.5)
      api.y += 5
    }
  })

  const { prompt, minWords, maxWords } = exercise.production
  const task = prompt.en ?? prompt.es
  if (!task) return
  const unit = exercise.language === 'ja' ? 'characters' : exercise.language === 'ko' ? 'eojeol' : 'words'
  // Some advanced prompts already specify a narrower target in the language of study.
  const range = /\d{2}/u.test(task) ? '' : minWords + ' to ' + maxWords + ' ' + unit
  const width = range ? contentW - F('bold').setFontSize(10.5).getTextWidth(range) - 6 : contentW
  const lines = F().setFontSize(11.5).splitTextToSize(S(task), width) as string[]
  api.ensure(13 + lines.length * 5.6 + 3 * 7.5)
  rule(api, api.y)
  api.y += 9
  writingLabel(api, 'Your turn')
  api.y += 8
  if (range) F('bold').setFontSize(10.5).setTextColor(accent).text(range, right, api.y, { align: 'right' })
  F().setFontSize(11.5).setTextColor(ink)
  for (const line of lines) {
    doc.text(line, M, api.y)
    api.y += 5.6
  }
  api.y -= 4
  writingLines(api, 24, 7.5)
}

export async function generateReadingPdf(exercise: ReadingExercise, locale: TutorLocale = 'es', continuation?: string, position?: Position) {
  const { language, level, slug, content } = exercise
  const idioma = languageSlug('es', language)
  const title = content.title[locale] ?? content.title.en ?? content.title.es ?? slug
  const levelLabel = LANGUAGE_NAMES.en[language] + ' ' + level.cefr
  const label = levelLabel + '  /  READING' + (position && position.total > 0
    ? ' ' + String(position.number).padStart(2, '0') + ' OF ' + position.total : '')
  const cafe = exercise.id === cafeId && Boolean(continuation?.trim())
  const [questions, art, api] = await Promise.all([
    studentQuestions(exercise, cafe),
    illustration(exercise),
    createBrandedDoc({
      language: idioma,
      letterhead: 'horizontal',
      levelLabel,
      skillLabel: 'Reading',
      title,
      subject: 'Reading passage, English comprehension questions and writing practice',
      sourceUrl: WELEARN_PDF_BASE_URL + readingExercisePath(locale, language, level.cefr, slug),
    }),
  ])
  // Never issue an empty worksheet if a required script font failed to load.
  if (scriptFontDe(idioma) && api.familia === 'helvetica') throw new Error('Reading font unavailable')
  const unit = language === 'ja' ? 'characters' : language === 'ko' ? 'eojeol' : 'words'
  header(api, exercise, title, label, [
    readingWordCount(exercise, continuation) + ' ' + unit, content.estimatedMinutes + ' min', questions.length + ' questions',
  ], art)
  passage(api, readingParagraphs(exercise, continuation), cafe ? cafeInference : undefined)
  worksheet(api, exercise, title, label, questions)
  api.save(pdfFilename(idioma, level.cefr, 'lectura', slug))
}
