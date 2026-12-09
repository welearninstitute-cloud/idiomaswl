import type { SpeakingPhrase } from '@/components/practica/SpeakingPractice'
import type { WorkplaceCase } from '@/components/practica/writing-workplace/WorkplaceWritingExperience'
import type { MockSection } from '@/data/mocks/types'
import { WELEARN_PDF_BASE_URL } from '@/lib/welearn-pdf-standards'
import { createBrandedDoc, type BrandedDoc } from './brandedDoc'

type Phrase = Pick<SpeakingPhrase, 'id' | 'phrase' | 'es'>

function responseLines(api: BrandedDoc, count: number, gap = 7) {
  const { doc, state, M, contentW, palette } = api
  api.ensure(count * gap)
  doc.setDrawColor(...palette.GRAY).setLineWidth(0.16)
  for (let line = 0; line < count; line++) {
    doc.line(M, state.y, M + contentW, state.y)
    state.y += gap
  }
}

export async function generateCelpeTaskPdf(section: MockSection, mockId: string) {
  const question = section.questions.find(question => question.type === 'write')
  if (!question || !section.passage || section.part !== 3) {
    throw new Error('Tarefa 3 indisponível para impressão.')
  }
  const api = await createBrandedDoc({
    language: 'portugues', letterhead: 'horizontal', exam: 'celpe-bras', levelLabel: 'Celpe-Bras',
    skillLabel: 'Produção escrita', title: 'Tarefa 3 · Produção escrita',
    sourceUrl: `${WELEARN_PDF_BASE_URL}/examenes/celpe-bras/practica/${mockId}`,
  })
  const [readingTitle, ...reading] = section.passage.split(/\n\n+/u)
  api.title('Tarefa 3 · Produção escrita', 'CELPE-BRAS · SIMULADO 2')
  api.paragraph(section.instructions)
  api.heading(readingTitle)
  reading.forEach(text => api.paragraph(text, { size: 10.6, lh: 5.1 }))
  api.callout('Sua tarefa', question.text)
  api.heading('Planejamento')
  responseLines(api, 5, 6)
  api.addPage()
  api.title('Tarefa 3 · Redação')
  api.paragraph(`Mínimo indicado nesta prática · ${question.minWords} palavras.`)
  api.state.y += 6
  responseLines(api, 24)
  api.save('welearn-celpe-bras-set-2-tarefa-3.pdf')
}

export async function generateFrenchSpeakingPdf(phrases: readonly Phrase[]) {
  const ids = [1, 2, 4, 5, 8, 15]
  const selected = ids.map(id => phrases.find(phrase => phrase.id === id))
  if (selected.some(phrase => !phrase)) throw new Error('French A1 speaking phrases are incomplete.')
  const api = await createBrandedDoc({
    language: 'frances', letterhead: 'horizontal', levelLabel: 'Français A1',
    skillLabel: 'Expression orale', title: 'Faire connaissance',
    sourceUrl: `${WELEARN_PDF_BASE_URL}/practica/frances/a1/habla`,
  })
  api.title('Faire connaissance', 'EXPRESSION ORALE · FRANÇAIS A1')
  api.paragraph('Saluda, preséntate y pide que repitan si no entiendes.')
  const autoTable = (await import('jspdf-autotable')).default
  autoTable(api.doc, {
    startY: api.state.y, margin: api.tableMargin,
    head: [['Français', 'Español']],
    body: selected.flatMap(phrase => phrase ? [[api.S(phrase.phrase), api.S(phrase.es)]] : []),
    styles: { font: api.familia, fontSize: 10, cellPadding: 3, textColor: api.palette.INK },
    headStyles: { fillColor: api.palette.SOFT, textColor: api.palette.NAVY },
    alternateRowStyles: { fillColor: api.palette.SOFT },
  })
  api.state.y = api.doc.lastAutoTable.finalY + 5
  api.heading('À toi de parler')
  api.paragraph('1. Lee cada frase y repítela en voz alta tres veces.')
  api.paragraph('2. Con otra persona, saluda y preséntate. Pídele que repita su nombre y despídete.')
  api.paragraph('3. Cambien de papel. Repitan la conversación con otros nombres.')
  api.callout('Si te pierdes', 'Pouvez-vous répéter ?')
  api.heading('Mis palabras de apoyo')
  responseLines(api, 4)
  api.save('welearn-frances-a1-faire-connaissance.pdf')
}

export async function generateItalianWritingPdf(exercise: Pick<WorkplaceCase, 'title' | 'teaser' | 'email' | 'document' | 'task'>) {
  const api = await createBrandedDoc({
    language: 'italiano', letterhead: 'horizontal', levelLabel: 'Italiano B2',
    skillLabel: 'Scrittura', title: exercise.title,
    sourceUrl: `${WELEARN_PDF_BASE_URL}/practica/italiano/b2/escritura`,
  })
  api.title(exercise.title, 'SCRITTURA · ITALIANO B2')
  api.paragraph(exercise.teaser)
  api.callout(exercise.email.subject, exercise.email.body)
  api.heading(exercise.document.title)
  api.paragraph(exercise.document.intro)
  const autoTable = (await import('jspdf-autotable')).default
  autoTable(api.doc, {
    startY: api.state.y, margin: api.tableMargin,
    head: [['Quando', 'Che cosa sappiamo']],
    body: exercise.document.facts.map(fact => [api.S(fact.time), api.S(fact.text)]),
    styles: { font: api.familia, fontSize: 9.6, cellPadding: 2.7, textColor: api.palette.INK },
    headStyles: { fillColor: api.palette.SOFT, textColor: api.palette.NAVY },
    alternateRowStyles: { fillColor: api.palette.SOFT },
  })
  api.state.y = api.doc.lastAutoTable.finalY + 5
  api.callout('Il tuo compito', `${exercise.task.prompt} ${exercise.task.wordGuide}`)
  api.addPage()
  api.title('Rispondi a Marta')
  api.paragraph(exercise.task.wordGuide)
  api.paragraph('Oggetto _________________________________________________')
  api.state.y += 5
  responseLines(api, 22)
  api.save('welearn-italiano-b2-scrittura-rispondi-a-marta.pdf')
}
