import { PORTUGUESE_NUMBER_DICTATION_SETS } from '@/data/practica/portuguese-number-dictation'
import { WELEARN_PDF_BASE_URL } from '@/lib/welearn-pdf-standards'
import { createBrandedDoc } from './brandedDoc'

export const PORTUGUESE_NUMBERS_WORKSHEET = 'portugues-a1/grammar/idiomaswl-numeros-ditado-a1-exercicios.pdf'

export async function portugueseNumbersWorksheet(markData: string) {
  const api = await createBrandedDoc({
    language: 'portugues', letterhead: 'horizontal', title: 'Ditado de números', levelLabel: 'Português brasileiro · A1',
    skillLabel: 'Ditado', sourceUrl: `${WELEARN_PDF_BASE_URL}/practica/portugues/a1/gramatica/numeros-ditado`,
  }, { markData })
  const { doc, state, M, contentW, F, palette } = api
  const label = (text: string, x: number, y: number, size = 9) => {
    F('bold').setTextColor(...palette.NAVY).setFontSize(size).text(api.S(text), x, y)
  }
  const line = (x: number, y: number, length: number) => {
    doc.setDrawColor(...palette.GRAY).setLineWidth(0.16).line(x, y, x + length, y)
  }
  PORTUGUESE_NUMBER_DICTATION_SETS.forEach((set, index) => {
    if (index) api.addPage()
    api.title('Ditado de números', 'PORTUGUÊS BRASILEIRO · A1')
    api.paragraph('Ouça a faixa e anote cada número na ordem em que aparece.')
    state.y += 5
    label('Nome', M, state.y)
    label('Data', M + 123, state.y)
    line(M + 13, state.y + 1, 103)
    line(M + 135, state.y + 1, contentW - 135)
    state.y += 8
    doc.setFillColor(...palette.SOFT).roundedRect(M, state.y, contentW, 10, 1.3, 1.3, 'F')
    label(`Ficha ${set.order} · ${set.range}`, M + 4, state.y + 6.5, 10)
    label(set.modeLabel, M + contentW - 41, state.y + 6.5, 8)
    state.y += 20
    const half = contentW / 2
    set.items.forEach((_, itemIndex) => {
      const x = M + (itemIndex % 2) * half
      const y = state.y + Math.floor(itemIndex / 2) * 13
      label(String(itemIndex + 1).padStart(2, '0'), x, y)
      line(x + 9, y + 1, half - 16)
    })
  })
  return api.toArrayBuffer()
}
