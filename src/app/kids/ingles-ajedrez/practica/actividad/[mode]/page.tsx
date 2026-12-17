import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import DocumentLanguage from '@/components/spanish/DocumentLanguage'
import { chessActivities, chessActivityPath } from '@/data/herramientas/ajedrez'
import styles from '../../page.module.css'

type Props = { params: Promise<{ mode: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return chessActivities.map(({ mode }) => ({ mode }))
}

async function readActivity(params: Props['params']) {
  const { mode } = await params
  const activity = chessActivities.find((item) => item.mode === mode)
  if (!activity) notFound()
  return activity
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const activity = await readActivity(params)
  const title = `${activity.label} | Chess Practice in English`
  const url = 'https://www.idiomaswl.com' + chessActivityPath(activity.mode)
  return {
    title,
    description: activity.description,
    alternates: { canonical: url },
    openGraph: { title, description: activity.description, url, type: 'website', locale: 'en_US' },
  }
}

export default async function ChessActivityPage({ params }: Props) {
  const { mode, label } = await readActivity(params)
  return (
    <main className={styles.page} lang="en">
      <DocumentLanguage lang="en" />
      <div className={styles.topbar}>
        <Link className={styles.backLink} href="/herramientas/ajedrez" prefetch={false} lang="es">
          ← Cambiar actividad
        </Link>
        <h1 className={styles.activityTitle}>{label}</h1>
      </div>
      <iframe
        className={styles.frame}
        suppressHydrationWarning
        src={`/kids/ingles-ajedrez/practica/index.html?v=20261216c&mode=${mode}`}
        title={`Matecraft · ${label}`}
        allow="fullscreen"
      />
    </main>
  )
}
