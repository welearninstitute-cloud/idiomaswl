import type { Metadata } from 'next'

import { chessActivities, chessActivityPath, chessEloPath } from '@/data/herramientas/ajedrez'
import ToolMenu from '../ToolMenu'

const url = 'https://www.idiomaswl.com/herramientas/ajedrez'
const title = 'Ajedrez'
const description = 'Estima tu nivel con el test de Elo gratis o practica ajedrez en inglés. Elige mates, tácticas, conceptos, aperturas, gambitos o finales.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', siteName: 'Idiomas WeLearn', locale: 'es_CO' },
}

export default function ChessMenu() {
  return (
    <ToolMenu
      breadcrumb="Ajedrez"
      eyebrow="Test de Elo y entrenamiento"
      title={title}
      intro="Haz el test en uno de nueve idiomas o elige una actividad para jugar en inglés. En Conceptos también tienes ayuda en español."
      columns={3}
      extra={{ href: '/kids/ingles-ajedrez/practica', label: 'Abrir el entrenador completo' }}
      choices={[
        {
          href: chessEloPath,
          code: 'en',
          label: 'Elo Quest',
          name: 'Misión Elo',
          description: 'Estima tu nivel con un test de Elo gratis. Resuelve tácticas, elige planes y pon a prueba tus aperturas y gambitos.',
          detail: '14 a 40 retos · Sin reloj',
          accent: '#007d67',
          illustration: 'fox',
        },
        ...chessActivities.map(({ mode, ...activity }) => ({
          ...activity,
          code: 'en',
          href: chessActivityPath(mode),
        })),
      ]}
    />
  )
}
