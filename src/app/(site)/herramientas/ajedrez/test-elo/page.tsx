import type { Metadata } from 'next'
import Link from 'next/link'

import { chessActivityPath, chessEloPath } from '@/data/herramientas/ajedrez'
import EloFrame from './EloFrame'
import styles from './test-elo.module.css'

const base = 'https://www.idiomaswl.com'
const url = `${base}${chessEloPath}`
const title = 'Test de Elo de ajedrez gratis | ¿Qué nivel tengo?'
const description = 'Estima tu nivel de ajedrez con 15 retos de táctica, juego posicional y visión a ciegas. Prueba también seis posiciones libres. Gratis, sin reloj ni registro.'
const image = {
  url: `${base}/images/test-elo-ajedrez.png`,
  width: 1200,
  height: 630,
  alt: 'Misión Elo, test de ajedrez de WeLearn',
}

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', siteName: 'Idiomas WeLearn', locale: 'es_CO', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
}

const breadcrumbs = [
  { name: 'Herramientas', href: '/herramientas' },
  { name: 'Ajedrez', href: '/herramientas/ajedrez' },
  { name: 'Test de Elo', href: chessEloPath },
]

const questions = [
  {
    question: '¿El resultado equivale a mi Elo FIDE, de Chess.com o de Lichess?',
    answer: 'No. El test se basa en cómo resuelves ejercicios. Tu puntuación en cada plataforma depende de los resultados de tus partidas. No hay una conversión directa entre estas escalas.',
  },
  {
    question: '¿Qué pasa si me equivoco o uso una pista?',
    answer: 'Cada habilidad tiene cinco niveles. Si aciertas, subes un nivel en esa habilidad hasta llegar al quinto. Si fallas, el siguiente reto de ese tipo mantiene la dificultad. Las pistas y volver a mirar el tablero te permiten ganar estrellas y avanzar. Ese reto queda fuera del cálculo, igual que una posición repetida de la ronda anterior.',
  },
  {
    question: '¿Por qué a veces no aparece un rango de Elo?',
    answer: 'Necesitas nueve retos sin ayuda ni repeticiones como mínimo, con al menos tres de táctica, tres de posición y dos de memoria. Si el resultado se puede explicar por el azar o hay una diferencia muy grande entre táctica y posición, verás tu perfil por habilidad sin una cifra global.',
  },
  {
    question: '¿Para qué sirven las seis posiciones libres?',
    answer: 'Juegas tres veces con blancas y tres con negras, sin opciones ni pistas. Tu rival responde y debes completar la secuencia. Al terminar las seis, el test revisa tu resultado táctico. Una secuencia cuenta como un solo reto, aunque tenga varias jugadas.',
  },
  {
    question: '¿Pueden hacer el test los niños que todavía no hablan inglés?',
    answer: 'Sí. Las preguntas y explicaciones están en español. En táctica y juego posicional puedes leer las jugadas en español o en inglés. No hay límite de tiempo.',
  },
  {
    question: '¿Puedo repetir el test sin crear una cuenta?',
    answer: 'Sí. El progreso se guarda solo en este navegador y puedes volver a jugar. Para seguir tu avance, fíjate en qué retos resuelves sin pistas después de practicar.',
  },
]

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
      inLanguage: 'es',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map(({ name, href }, index) => ({
          '@type': 'ListItem', position: index + 1, name, item: `${base}${href}`,
        })),
      },
      mainEntity: { '@id': `${url}#test` },
      hasPart: { '@id': `${url}#preguntas` },
    },
    {
      '@type': 'WebApplication',
      '@id': `${url}#test`,
      name: 'Misión Elo',
      alternateName: 'Test de Elo de ajedrez',
      url,
      description,
      inLanguage: 'es',
      applicationCategory: 'EducationalApplication',
      browserRequirements: 'Requiere JavaScript',
      isAccessibleForFree: true,
      provider: { '@type': 'Organization', '@id': `${base}/#organization`, name: 'Idiomas WeLearn', url: base },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#preguntas`,
      inLanguage: 'es',
      mainEntity: questions.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
}

export default function ChessEloTest() {
  return (
    <div className={`wlp-page ${styles.page}`} data-active-practice="true">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <div className="wlp-shell">
        <nav className="wlp-breadcrumb" aria-label="Migas de pan">
          {breadcrumbs.map(({ href, name }) => href === chessEloPath ? (
            <span key={href} aria-current="page">{name}</span>
          ) : (
            <span key={href}><Link href={href} prefetch={false}>{name}</Link> <span aria-hidden="true">/</span></span>
          ))}
        </nav>
        <header className={`wlp-hero wlp-hero--compact ${styles.header}`}>
          <h1>Test de Elo de ajedrez</h1>
          <p>Resuelve 15 retos para estimar tu rango de Elo. Gratis, sin registro y sin reloj.</p>
        </header>

        <div id="test" style={{ scrollMarginTop: '5rem' }}>
          <EloFrame />
        </div>

        <section className={styles.guide}>
          <h2>¿Cómo saber cuánto Elo tengo en ajedrez?</h2>
          <p>
            Si juegas torneos válidos para Elo FIDE, busca tu nombre en la <a href="https://ratings.fide.com/">lista oficial de la FIDE</a>.
            Si juegas en línea, consulta tu perfil y elige el ritmo de juego. Para hacerte una idea de tu nivel
            sin haber jugado torneos, <a href="#test">haz el test de Elo gratis</a> y revisa tu rango orientativo.
          </p>

          <h3>Cómo se estima tu nivel</h3>
          <p>
            El test elige 15 retos de un banco de 100. Resuelves cinco por habilidad, con cuatro opciones en
            cada uno. Para el rango de práctica se tienen en cuenta los aciertos y errores sin ayuda y la dificultad de cada reto. Cada habilidad se estima por separado y se combina con estos pesos provisionales.
          </p>
          <dl className={styles.skills}>
            <div>
              <dt>Táctica <span>50 %</span></dt>
              <dd>Encuentra una jugada que gane material o termine la partida.</dd>
            </div>
            <div>
              <dt>Juego posicional <span>40 %</span></dt>
              <dd>Elige un plan para mejorar tus piezas o controlar el centro.</dd>
            </div>
            <div>
              <dt>Visión a ciegas <span>10 %</span></dt>
              <dd>Imagina las casillas y los movimientos sin mirar el tablero.</dd>
            </div>
          </dl>
          <h3>¿Puedes encontrar la jugada sin ver las opciones?</h3>
          <p>
            Al terminar los 15 retos, puedes jugar seis posiciones de un segundo banco de 96 problemas.
            Mueve tus piezas con blancas y negras y calcula cómo respondería el rival.
            Verás el rango inicial y el resultado revisado cuando haya suficiente información.
          </p>
          <h3>¿Qué significa mi resultado?</h3>
          <p>
            Dos personas con los mismos aciertos pueden obtener rangos diferentes. El test da más peso a
            la táctica y excluye los retos resueltos con pistas. Si encuentras un mate y luego olvidas
            dónde estaba el caballo, subirás en táctica y seguirás en el mismo nivel de memoria.
          </p>
          <p>
            Usa el resultado para decidir qué practicar. La escala aún no se ha calibrado con resultados
            de jugadores y no predice tu Elo oficial. Cada comunidad tiene su propio
            {' '}<a href="https://lichess.org/page/rating-systems">sistema de puntuación</a>.
          </p>
          <p className={styles.source}>
            Las posiciones tácticas proceden de la <a href="https://database.lichess.org/#puzzles">base de problemas de Lichess</a> (CC0).
          </p>
        </section>

        <section className={styles.guide} id="preguntas">
          <h2>Preguntas frecuentes</h2>
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>

        <nav className="wlp-next" aria-label="Seguir practicando ajedrez">
          <Link href={chessActivityPath('principles')} prefetch={false}>Estudiar conceptos →</Link>
          <Link href={chessActivityPath('mate')} prefetch={false}>Resolver mates →</Link>
          <Link href={chessActivityPath('tactic')} prefetch={false}>Practicar tácticas →</Link>
        </nav>
      </div>
    </div>
  )
}
