'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

import { chessActivityPath, chessEloPath } from '@/data/herramientas/ajedrez'
import { eloTitle, guides, type EloLanguage } from './copy'
import EloFrame from './EloFrame'
import styles from './test-elo.module.css'

const activities = ['principles', 'mate', 'tactic', 'opening', 'gambit', 'endgame'] as const
const paths = ['/herramientas', '/herramientas/ajedrez', chessEloPath]
const weights = [50, 40, 10]

export default function EloPage() {
  const [language, setLanguage] = useState<EloLanguage>('en')
  const copy = guides[language]

  useEffect(() => {
    const initial = document.title
    const title = eloTitle(language)
    if (initial === title) return
    document.title = title
    return () => {
      if (document.title === title) document.title = initial
    }
  }, [language])

  return (
    <div className={`wlp-page ${styles.page}`} data-active-practice="true" data-chess-page="" lang={language === 'pt' ? 'pt-BR' : language}>
      <div className="wlp-shell">
        <nav className="wlp-breadcrumb" aria-label={copy.trail}>
          {paths.map((href, index) => href === chessEloPath ? (
            <span key={href} aria-current="page">{copy.crumbs[index]}</span>
          ) : (
            <span key={href}>
              <Link href={href} prefetch={false}>{copy.crumbs[index]}</Link> <span aria-hidden="true">/</span>
            </span>
          ))}
        </nav>
        <header className={`wlp-hero wlp-hero--compact ${styles.header}`}>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
        </header>

        <div id="test" style={{ scrollMarginTop: '5rem' }}>
          <EloFrame title={`${copy.app} · ${copy.title}`} onLanguage={setLanguage} />
        </div>

        <section className={styles.guide}>
          <h2>{copy.rating}</h2>
          <p>{copy.lookup}</p>
          <p>
            <a href="https://ratings.fide.com/">{copy.references[0]}</a>
            {' · '}<a href="https://lichess.org/page/rating-systems">{copy.references[1]}</a>
            {' · '}<a href="#test">{copy.app}</a>
          </p>
          <h3>{copy.method}</h3>
          <p>{copy.scoring}</p>
          <dl className={styles.skills}>
            {copy.skills.map(([skill, instruction], index) => (
              <div key={skill}>
                <dt>{skill} <span>{weights[index]} %</span></dt>
                <dd>{instruction}</dd>
              </div>
            ))}
          </dl>
          <p>{copy.result}</p>
          <p className={styles.source}>
            <a href="https://database.lichess.org/#puzzles">{copy.references[2]}</a> (CC0)
          </p>
        </section>

        <section className={styles.guide} id="preguntas">
          <h2>{copy.faq}</h2>
          {copy.questions.map(([question, answer], index) => (
            <details key={guides.en.questions[index][0]}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>

        <nav className="wlp-next" aria-label={copy.more}>
          {activities.map((mode, index) => (
            <Link key={mode} href={chessActivityPath(mode)} prefetch={false}>{copy.links[index]} →</Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
