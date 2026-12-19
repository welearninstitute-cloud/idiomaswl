'use client';

import styles from './classroom.module.css';

export default function ErrorPage() {
  return <div className={styles.page}><div className={styles.wrap} role="alert">
    <h1>No se pudo cargar ChatLab</h1>
    <p>Vuelve a intentar la consulta para ver el progreso completo.</p>
    <button className={styles.primary} onClick={() => location.reload()}>Volver a intentar</button>
    <a className={styles.back} href="/dashboard/admin">Volver al panel</a>
  </div></div>;
}
