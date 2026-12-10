import type { ListeningExercise } from '@/data/practica/ingles-a1-listening'
import { listeningUi } from '@/data/practica/listening-ui'
import { WELEARN_PDF_BASE_URL } from '@/lib/welearn-pdf-standards'
import { createBrandedDoc, type BrandedDoc } from './brandedDoc'
import { pdfFilename } from './languages'

export type ListeningPdfKind = 'questions' | 'transcript'

type ListeningPdfOptions = {
  kind: ListeningPdfKind
  speechLang: string
  level: string
  skillLabel: string
  practicePath: string
  audioPath?: string
}

type ParagraphFormat = NonNullable<Parameters<BrandedDoc['paragraph']>[1]>
type ListeningParagraph = { text: string; format?: ParagraphFormat }
type ListeningBlock = { paragraphs: ListeningParagraph[]; gap: number }

const BODY_SCALES = [1.35, 1.2, 1.08, 1]

function questionBlocks(exercise: ListeningExercise, instructions: string): ListeningBlock[] {
  const questions = [exercise.gist, ...exercise.details, exercise.consolidation]
  return [
    { paragraphs: [{ text: instructions, format: { gap: 5 } }], gap: 0 },
    ...questions.map((question, index): ListeningBlock => ({
      paragraphs: [
        { text: `${index + 1}. ${question.prompt}`, format: { size: 11, style: 'bold', gap: 1 } },
        ...question.options.map((option, optionIndex) => ({
          text: `${String.fromCharCode(65 + optionIndex)}. ${option.label}`,
          format: { indent: 5, gap: 0, lh: 4.6 },
        })),
      ],
      gap: 4,
    })),
  ]
}

function transcriptBlocks(exercise: ListeningExercise, translationColor: ParagraphFormat['color']): ListeningBlock[] {
  return exercise.transcript.map(line => {
    const paragraphs: ListeningParagraph[] = [{
      text: line.speaker ? `${line.speaker}: ${line.en}` : line.en,
      format: { size: 11, style: 'bold', gap: 1 },
    }]
    if (line.romanization) paragraphs.push({
      text: line.romanization,
      format: { indent: 4, size: 9, style: 'italic', gap: 0 },
    })
    if (line.es) paragraphs.push({
      text: line.es,
      format: { indent: 4, size: 9, color: translationColor, gap: 0 },
    })
    return { paragraphs, gap: 4 }
  })
}

function measureBlocks(api: BrandedDoc, blocks: ListeningBlock[], scale: number) {
  return blocks.map(block => {
    let height = 0
    const paragraphs = block.paragraphs.map(({ text, format = {} }) => {
      const size = (format.size ?? 10) * scale
      const lh = (format.lh ?? 4.9) * scale
      const gap = (format.gap ?? 2.4) * scale
      api.F(format.style ?? 'normal').setFontSize(size)
      const lines = api.doc.splitTextToSize(api.S(text), api.contentW - (format.indent ?? 0)) as string[]
      height += lines.length * lh + gap
      return { text, format: { ...format, size, lh, gap } }
    })
    return { paragraphs, height, gap: block.gap * scale }
  })
}

function writeContent(api: BrandedDoc, blocks: ListeningBlock[], bodyBottom: number) {
  const available = bodyBottom - api.y
  let layout = measureBlocks(api, blocks, 1)
  for (const scale of BODY_SCALES) {
    const measured = scale === 1 ? layout : measureBlocks(api, blocks, scale)
    if (measured.reduce((height, block) => height + block.height + block.gap, 0) <= available) {
      layout = measured
      break
    }
  }

  const fullPageHeight = bodyBottom - api.tableMargin.top
  for (const block of layout) {
    if (block.height <= fullPageHeight) api.ensure(block.height)
    for (const { text, format } of block.paragraphs) api.paragraph(text, format)
    api.y += block.gap
  }
}

function writeNotes(api: BrandedDoc, label: string, bodyBottom: number) {
  if (api.doc.getNumberOfPages() !== 1) return
  const lineSpacing = 8
  const lines = Math.min(4, Math.floor((bodyBottom - api.y - 16) / lineSpacing))
  if (lines < 2) return

  api.heading(label, { size: 11, gapTop: 4, rule: false })
  api.doc.setDrawColor(...api.palette.GRAY).setLineWidth(0.13)
  for (let line = 1; line <= lines; line++) {
    const y = api.y + line * lineSpacing
    api.doc.line(api.M, y, api.M + api.contentW, y)
  }
}

function writeAudioLink(api: BrandedDoc, label: string, audioUrl: string) {
  api.ensure(8)
  api.F('bold').setFontSize(10).setTextColor(...api.palette.NAVY)
  api.doc.textWithLink(api.S(label), api.M, api.y, { url: audioUrl })
  api.y += 9
}

export async function generateListeningPdf(exercise: ListeningExercise, options: ListeningPdfOptions) {
  const { kind, speechLang, level, skillLabel, practicePath, audioPath } = options
  const ui = listeningUi(speechLang)
  const label = ui.pdf[kind]
  const sourceUrl = new URL(practicePath, WELEARN_PDF_BASE_URL)
  sourceUrl.searchParams.set('episodio', exercise.id)
  const api = await createBrandedDoc({
    language: ui.pdf.language,
    letterhead: 'horizontal',
    levelLabel: `${skillLabel} ${level}`,
    skillLabel: label,
    title: `${exercise.title} · ${label}`,
    sourceUrl: sourceUrl.href,
  })

  api.title(exercise.title, `${skillLabel} ${level} · ${ui.episode} ${exercise.order}`)
  api.heading(label, { gapTop: 0 })
  if (audioPath) writeAudioLink(api, ui.pdf.audio, new URL(audioPath, WELEARN_PDF_BASE_URL).href)

  const bodyBottom = api.pageH - api.tableMargin.bottom
  const blocks = kind === 'questions'
    ? questionBlocks(exercise, ui.pdf.instructions)
    : transcriptBlocks(exercise, api.palette.GRAY)
  writeContent(api, blocks, bodyBottom)
  writeNotes(api, ui.pdf.notes, bodyBottom)

  api.save(pdfFilename(ui.pdf.language, level, 'escucha', exercise.id, kind === 'questions' ? 'preguntas' : 'transcripcion'))
}
