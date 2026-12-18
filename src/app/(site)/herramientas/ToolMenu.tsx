import type { CSSProperties } from 'react'
import Link from 'next/link'

import styles from './herramientas.module.css'
import s from './quizes/QuizesHub.module.css'

interface Choice {
  href: string
  code: string
  label: string
  name: string
  description: string
  detail: string
  accent: string
  illustration?: 'fox'
}

interface ToolMenuProps {
  breadcrumb: string
  eyebrow: string
  title: string
  intro: string
  choices: readonly Choice[]
  columns: 3 | 4
  extra?: { href: string; label: string }
}

export default function ToolMenu({ breadcrumb, eyebrow, title, intro, choices, columns, extra }: ToolMenuProps) {
  return (
    <div className="wlp-page">
      <div className="wlp-shell">
        <nav className="wlp-breadcrumb" aria-label="Migas de pan">
          <Link href="/herramientas" prefetch={false}>Herramientas</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{breadcrumb}</span>
        </nav>
        <header className="wlp-hero wlp-hero--compact">
          <p className="wlp-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="wlp-hero-lead">{intro}</p>
        </header>

        <ul className={`${s.grid} ${styles.choices} ${columns === 3 ? styles.chess : ''}`}>
          {choices.map(({ href, label, code, accent, name, description, detail, illustration }) => (
            <li key={href} className={illustration ? styles[illustration] : undefined}>
              <Link
                href={href}
                prefetch={false}
                className={`wlp-card wlp-card--path ${s.card}`}
                style={{
                  '--wlp-accent': `light-dark(color-mix(in srgb, ${accent} 86%, black), color-mix(in srgb, ${accent} 50%, white))`,
                  borderTopColor: accent,
                } as CSSProperties}
              >
                <span className="wlp-eyebrow wlp-eyebrow--card" lang={code}>{label}</span>
                <h2 className={s.name}>{name}</h2>
                <p className={s.desc}>{description}</p>
                <div className={s.foot}>
                  <span className={s.detail}>{detail}</span>
                  <span className={s.arrow} aria-hidden="true">→</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {extra && (
          <nav aria-label="Más opciones" className="wlp-next">
            <Link href={extra.href} prefetch={false}>{extra.label} →</Link>
          </nav>
        )}
      </div>
    </div>
  )
}
