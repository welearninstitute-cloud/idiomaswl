import type { Metadata } from 'next'

import { chessActivities, chessActivityPath } from '@/data/herramientas/ajedrez'
import ToolMenu from '../ToolMenu'

const url = 'https://www.idiomaswl.com/herramientas/ajedrez'
const title = 'Práctica de ajedrez'
const description = 'Practica ajedrez en inglés con un tablero interactivo. Elige mates, tácticas, conceptos, aperturas, gambitos o finales.'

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
      intro="Elige qué quieres practicar. El tablero y las pistas están en inglés. Si estás empezando, en Conceptos puedes explorar cada jugada con ayuda en español."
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
