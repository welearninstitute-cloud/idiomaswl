import type { ApplicationFields } from '@/lib/becas/types'

export const example: ApplicationFields = {
  guardianName: 'Representante de ejemplo',
  relationship: 'Madre',
  email: 'familia@example.invalid',
  phone: '',
  studentName: 'Daniela Ejemplo',
  grade: '8',
  school: 'Colegio de ejemplo',
  department: 'Chocó',
  municipality: 'Quibdó',
  stratum: '2',
  performance: 'Superior',
  pathway: 'Francés',
  modality: 'Virtual en Colombia',
  english: 'Mi colegio no ofrece francés. Aprendí a saludar y a contar con canciones. Cada semana anoto cinco palabras y las uso con mis compañeros.',
  project:
    'Con dos compañeros hice un juego de preguntas sobre los ríos de mi región. Cuando una respuesta se repetía, probamos las tarjetas una por una hasta corregir el error.',
  motivation: 'Quiero traducir las tarjetas de nuestro juego al francés y enseñarles a jugar a estudiantes de otros países.',
}

export async function examples() {
  const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib')
  async function sample(title: string, lines: string[]) {
    const pdf = await PDFDocument.create()
    const page = pdf.addPage([510, 340])
    const font = await pdf.embedFont(StandardFonts.Helvetica)
    ;['MUESTRA FICTICIA     /     SIN VALIDEZ', title, ...lines].forEach((text, i) => {
      page.drawText(text, {
        x: 36,
        y: 292 - i * 43,
        font,
        size: i === 1 ? 19 : 12,
        color: i === 0 ? rgb(0.76, 0.13, 0.2) : rgb(0.07, 0.12, 0.32),
      })
    })
    return new File([new Uint8Array(await pdf.save())], title + '.pdf', { type: 'application/pdf' })
  }
  return {
    residencia: await sample('Soporte de vivienda simulado', [
      'Vivienda ficticia, Quibdó, Chocó',
      'Estrato 2',
      'Solo para comprobar la carga de un archivo.',
    ]),
    boletin1: await sample('Reporte escolar simulado', [
      'Daniela Ejemplo | Grado 8 | Colegio de ejemplo',
      'Primer período: Superior.',
      'Segundo período: Superior.',
      'Sin datos ni certificaciones reales.',
    ]),
  }
}
