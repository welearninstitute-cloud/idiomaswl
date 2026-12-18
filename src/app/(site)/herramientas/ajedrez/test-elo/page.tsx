import type { Metadata } from 'next'
import { chessEloPath } from '@/data/herramientas/ajedrez'
import EloPage from './EloPage'
import { eloTitle, guides } from './copy'

const base = 'https://www.idiomaswl.com'
const url = `${base}${chessEloPath}`
const title = eloTitle('en')
const description = 'Estimate your chess Elo for free in 14 to 40 adaptive challenges. Solve tactics, choose plans and play openings and gambits in nine languages.'
const image = {
  url: `${base}/images/kids/kids-ajedrez-docente.jpg`,
  width: 1536,
  height: 1024,
  alt: 'Two students and a tutor analyzing a position on a chessboard',
}

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', siteName: 'Idiomas WeLearn', locale: 'en_US', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
}

// The indexed version always uses the same English copy as the first render.
// Changing the language in the game is a local preference on this canonical URL.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': url,
      url,
      name: title,
      description,
      image: image.url,
      inLanguage: 'en',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: ['/herramientas', '/herramientas/ajedrez', chessEloPath].map((href, index) => ({
          '@type': 'ListItem', position: index + 1, name: guides.en.crumbs[index], item: `${base}${href}`,
        })),
      },
      mainEntity: { '@id': `${url}#test` },
      hasPart: { '@id': `${url}#preguntas` },
    },
    {
      '@type': 'WebApplication',
      '@id': `${url}#test`,
      name: guides.en.app,
      alternateName: Object.values(guides).flatMap(guide => [guide.app, guide.title]).filter(name => name !== guides.en.app),
      url,
      description,
      inLanguage: Object.keys(guides),
      applicationCategory: 'EducationalApplication',
      browserRequirements: 'Requires JavaScript',
      isAccessibleForFree: true,
      provider: { '@type': 'Organization', '@id': `${base}/#organization`, name: 'Idiomas WeLearn', url: base },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#preguntas`,
      inLanguage: 'en',
      mainEntity: guides.en.questions.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
}

export default function ChessEloTest() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <EloPage />
    </>
  )
}
