import Link from 'next/link'
import { chessEloPath } from '@/data/herramientas/ajedrez'
import styles from '../herramientas.module.css'

export function EloCard() {
  return (
    <Link className={styles.featured} href={chessEloPath} prefetch={false}>
      <span className={styles.fox} aria-hidden="true" />
      <div>
        <span className={styles.kicker}>14 a 40 retos · Sin reloj</span>
        <h2>Misión Elo</h2>
        <p>Estima tu nivel en nueve idiomas. Resuelve tácticas, elige planes y pon a prueba tus aperturas y gambitos.</p>
        <strong>Hacer el test de Elo gratis <span aria-hidden="true">→</span></strong>
      </div>
    </Link>
  )
}

export function ChessCards() {
  return (
    <section className={styles.chessCards} aria-label="Ajedrez interactivo">
      <EloCard />
      <Link className={`${styles.featured} ${styles.training}`} href="/herramientas/ajedrez" prefetch={false}>
        <span className={styles.knight} aria-hidden="true">♞</span>
        <div>
          <span className={styles.kicker}>6 actividades · En inglés</span>
          <h2>Práctica de ajedrez</h2>
          <p>Entrena con mates, tácticas, conceptos, aperturas, gambitos y finales.</p>
          <strong>Elegir actividad <span aria-hidden="true">→</span></strong>
        </div>
      </Link>
    </section>
  )
}
