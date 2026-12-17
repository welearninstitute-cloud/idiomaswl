import type { Metadata } from 'next'

import { QUIZ_LANGUAGES, QUIZ_LANGUAGE_BY_SLUG } from '@/data/practica/quiz-language-catalog'
import { verbCount } from '@/lib/conjugador/catalog'
import { conjugatorPath, LANGUAGES, type Language } from '@/lib/conjugador/shared'
import ToolMenu from '../ToolMenu'

const url = 'https://www.idiomaswl.com/herramientas/conjugador'
const title = 'Conjugador de verbos por idioma'
const description = 'Elige entre inglés, italiano, francés, portugués, alemán, ruso, japonés y coreano para consultar tiempos y formas verbales.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', siteName: 'Idiomas WeLearn', locale: 'es_CO' },
}

// Conservar el orden y los colores de Quizes, incluyendo todos los idiomas del conjugador.
const order = QUIZ_LANGUAGES.map(({ slug }) => slug)
const languages = (Object.keys(LANGUAGES) as Language[]).sort((a, b) => order.indexOf(a) - order.indexOf(b))

export default function ConjugatorMenu() {
  return (
    <ToolMenu
      breadcrumb="Conjugador de verbos"
      eyebrow="Gramática · formas verbales"
      title={title}
      intro="Elige un idioma para consultar los tiempos y modos de un verbo. Puedes buscar el infinitivo o escribir una forma conjugada, como «went» para encontrar «go»."
      columns={4}
      choices={languages.map((language) => {
        const lang = LANGUAGES[language]
        const card = QUIZ_LANGUAGE_BY_SLUG.get(language)
        return {
          href: conjugatorPath(language),
          label: card?.targetName ?? lang.label,
          code: lang.code,
          accent: card?.accent ?? '#2563eb',
          name: lang.label,
          description: lang.description,
          detail: `${verbCount(language).toLocaleString('es-CO')} fichas`,
        }
      })}
      extra={{ href: conjugatorPath(), label: 'Abrir el conjugador general' }}
    />
  )
}
