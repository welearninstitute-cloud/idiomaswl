import { ArrowRight, ChevronRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { CSSProperties } from 'react'

import { chessActivities, chessActivityPath, chessEloPath } from '@/data/herramientas/ajedrez'
import styles from './menu.module.css'

const url = 'https://www.idiomaswl.com/herramientas/ajedrez'
const title = 'Ajedrez'
const description = 'Estima tu nivel con el test de Elo gratis o practica ajedrez en inglés. Elige mates, tácticas, conceptos, aperturas, gambitos o finales.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', siteName: 'Idiomas WeLearn', locale: 'es_CO' },
}

type Activity = typeof chessActivities[number]['mode']

// Small diagrams stay decorative. The names and instructions are always text.
function ActivityArt({ mode }: { mode: Activity }) {
  const pawn = (
    <g>
      <path d="M-9 32q7-9 5-18a8 8 0 1 1 8 0q-2 9 5 18Z" />
      <path d="M-6 16H6" />
      <rect x="-12" y="31" width="24" height="6" rx="2" />
    </g>
  )
  const art = {
    mate: (
      <>
        <path d="M32 9v13m-6-8h12" fill="none" />
        <path d="M18 47c-2-12-9-11-8-21 1-9 14-11 22-2 8-9 21-7 22 2 1 10-6 9-8 21Z" />
        <path d="M32 24q-5 7 0 16 5-9 0-16Z" stroke="none" fill="#89b6ff" />
        <rect x="15" y="45" width="34" height="8" rx="3" fill="#92c0ff" />
        <path d="m44 9 6-5m1 9 6-1" fill="none" />
      </>
    ),
    tactic: (
      <>
        <path fill="#62cbab" d="m38 11 12 8 5 13-4-1 3 13-17 5-10-31Z" />
        <path d="M17 46q1-11 12-14l3-7-10 6-6 6-7-6 14-16 4-8 6 6 7-5-1 8c13 9 2 18 9 30Z" />
        <path d="M13 30h.3m11-10h.3" strokeWidth="3.5" />
        <rect x="13" y="45" width="39" height="8" rx="3" fill="#62cbab" />
      </>
    ),
    principles: (
      <>
        <path fill="#ff96a7" d="M8 17h48v34q-17-3-24 2-7-5-24-2Z" />
        <path d="M32 50q-6-7-20-5V12q14-2 20 5 6-7 20-5v33q-14-2-20 5Zm0 0V17" />
        <path d="m17 24 9 2m-9 7 8 2" stroke="#a0485f" />
        <g transform="translate(42 21) scale(.42)" strokeWidth="4.5" fill="#ff96a7">{pawn}</g>
      </>
    ),
    opening: (
      <>
        <g transform="translate(23 16)">{pawn}</g>
        <path d="M44 44V13m-9 9 9-9 9 9" fill="none" strokeWidth="4" />
        <path d="M43 51h2" strokeWidth="5" />
      </>
    ),
    gambit: (
      <>
        <g transform="translate(40 10) rotate(14)" fill="#bdacff">{pawn}</g>
        <g transform="translate(22 17)">{pawn}</g>
        <path d="m12 8 3 4M6 16l4 1" />
      </>
    ),
    endgame: (
      <>
        <path d="M14 51V10q9-5 19 0 10 5 19 0v23q-9 5-19 0-10-5-19 0" />
        <path d="M15 11q4-2 8-2v10q-3-1-8 2Zm8 8q5 0 10 3v10q-5-3-10-3Zm10-8q5 3 10 3v10q-5 0-10-2Zm10 13q5 0 8-2v10q-4 2-8 2Z" stroke="none" fill="#19425e" />
        <path d="M9 52h44" />
        <g transform="translate(39 28) scale(.65)" strokeWidth="3.2" fill="#86d8df">{pawn}</g>
      </>
    ),
  }

  return (
    <svg className={styles.art} viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="32" cy="54" rx="22" ry="4" opacity=".16" fill="currentColor" />
      <g stroke="#172d50" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" fill="#fffefa">
        {art[mode]}
      </g>
    </svg>
  )
}

function Mascot() {
  return (
    <div className={styles.mascot} aria-hidden="true">
      <div className={styles.fox} />
      <svg viewBox="0 0 300 200" fill="none">
        <path d="M13 121q34-15 55 4m163 26q35 3 51-14" stroke="#168374" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />
        <g stroke="#be720e" fill="#ffcf47" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M45 48l12 12 17-4-7 16 9 14-17-1-10 14-4-17-16-5 14-9Z" />
          <path d="m238 91 8-13 6 14 15 3-12 10 2 15-13-8-14 6 4-15-10-11Z" />
        </g>
        <path d="m243 38 3 10 9 3-9 2-3 11-3-11-10-2 10-3Zm-174 96 3 14 13 3-13 3-3 14-3-14-14-3 14-3Z" fill="#fff" />
      </svg>
    </div>
  )
}

export default function ChessMenu() {
  return (
    <div className={`wlp-page ${styles.page}`} data-chess-page="">
      <div className="wlp-shell">
        <nav className="wlp-breadcrumb" aria-label="Migas de pan">
          <Link href="/herramientas" prefetch={false}>Herramientas</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <header className={styles.header}>
          <div>
            <p className={styles.label}>Test de Elo y entrenamiento</p>
            <h1>{title}</h1>
            <p className={styles.intro}>Haz el test en uno de nueve idiomas o elige una actividad para jugar en inglés. En Conceptos también tienes ayuda en español.</p>
          </div>
          <Link href="/kids/ingles-ajedrez/practica" prefetch={false}>
            Abrir el entrenador completo <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </header>
        <ul className={styles.grid}>
          <li className={styles.featured}>
            <Link href={chessEloPath} prefetch={false} className={`wlp-card ${styles.card} ${styles.quest}`}>
              <div>
                <span className={styles.label} lang="en">Elo Quest</span>
                <h2>Misión Elo</h2>
                <p>Estima tu nivel con un test de Elo gratis. Resuelve tácticas, elige planes y pon a prueba tus aperturas y gambitos.</p>
                <span className={styles.cta}>14 a 40 retos · Sin reloj <ArrowRight size={18} aria-hidden="true" /></span>
              </div>
              <Mascot />
            </Link>
          </li>
          {chessActivities.map(({ mode, accent, label, name, description, detail }) => (
            <li key={mode}>
              <Link
                href={chessActivityPath(mode)}
                prefetch={false}
                className={`wlp-card ${styles.card}`}
                style={{ '--activity': accent } as CSSProperties}
              >
                <div className={styles.heading}>
                  <ActivityArt mode={mode} />
                  <div>
                    <span className={styles.label} lang="en">{label}</span>
                    <h2>{name}</h2>
                  </div>
                </div>
                <p>{description}</p>
                <span className={styles.detail}>{detail}<ChevronRight size={19} aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
