'use client'
import { useState, type FormEvent } from 'react'
import { LockKeyhole } from 'lucide-react'
import s from '../becas.module.css'
export default function LocalAccess() {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBusy(true)
    try {
      const res = await fetch('/api/becas/acceso', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        referrerPolicy: 'same-origin',
        body: JSON.stringify({ code: String(data.get('code')).trim() }),
      })
      if (!res.ok) {
        setError(
          res.status === 429 ? 'Demasiados intentos. Espera diez minutos.' : 'Revisa la clave de prueba.',
        )
        return
      }
      window.location.reload()
    } catch {
      setError('No se pudo acceder. Revisa la conexión.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <main className={s.canvas}>
      <form className={s.box + ' ' + s.access} onSubmit={submit} method="post" autoComplete="off">
        <LockKeyhole size={28} />
        <h1>Bandeja de becas</h1>
        <p>Acceso privado de WeLearn para revisar solicitudes ficticias en este equipo.</p>
        <label className={s.field}>
          Clave local
          <input name="code" required type="password" maxLength={100} autoComplete="off" />
        </label>
        {error && (
          <p role="alert" className={s.err}>
            {error}
          </p>
        )}
        <button className={s.primary} disabled={busy}>
          Entrar a la bandeja
        </button>
        <a href="/becas/escolares">Volver a la convocatoria</a>
      </form>
    </main>
  )
}
