import type { Metadata } from 'next'

import { chessActivities, chessActivityPath } from '@/data/herramientas/ajedrez'
import { EloCard } from './ChessCards'
import ToolMenu from '../ToolMenu'

const url = 'https://www.idiomaswl.com/herramientas/ajedrez'
const title = 'Práctica de ajedrez'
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
      eyebrow="Inglés · ajedrez interactivo"
      title={title}
      intro="Descubre tu nivel o elige una actividad para practicar en inglés. En Conceptos también tienes ayuda en español."
      featured={<EloCard />}
      columns={3}
      extra={{ href: '/kids/ingles-ajedrez/practica', label: 'Abrir el entrenador completo' }}
      choices={chessActivities.map(({ mode, ...activity }) => ({
        ...activity,
        code: 'en',
        href: chessActivityPath(mode),
      }))}
    />
  )
}
