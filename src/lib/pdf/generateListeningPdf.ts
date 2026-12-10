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

  if (kind === 'questions') {
    api.paragraph(ui.pdf.instructions, { gap: 5 })
    const questions = [exercise.gist, ...exercise.details, exercise.consolidation]
    questions.forEach((question, index) => {
      api.ensure(16)
      api.paragraph(`${index + 1}. ${question.prompt}`, { size: 11, style: 'bold', gap: 1 })
      question.options.forEach((option, optionIndex) => {
        api.paragraph(`${String.fromCharCode(65 + optionIndex)}. ${option.label}`, { indent: 5, gap: 0, lh: 4.6 })
      })
      api.y += 4
    })
  } else {
    for (const line of exercise.transcript) {
      api.ensure(line.romanization && line.es ? 20 : 15)
      api.paragraph(line.speaker ? `${line.speaker}: ${line.en}` : line.en, { size: 11, style: 'bold', gap: 1 })
      if (line.romanization) api.paragraph(line.romanization, { indent: 4, size: 9, style: 'italic', gap: 0 })
      if (line.es) api.paragraph(line.es, { indent: 4, size: 9, color: api.palette.GRAY, gap: 0 })
      api.y += 4
    }
  }

  api.save(pdfFilename(ui.pdf.language, level, 'escucha', exercise.id, kind === 'questions' ? 'preguntas' : 'transcripcion'))
}
