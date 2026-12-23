import { intake } from '@/lib/becas/config.server'
import { LEGAL_VERSION } from '@/lib/becas/legal'
import DecisionRules from '../DecisionRules'
import s from '../becas.module.css'

export const metadata = {
  title: 'Condiciones de las becas escolares | WeLearn',
  robots: { index: false, follow: false },
}
export const dynamic = 'force-dynamic'

export default function ScholarshipTerms() {
  const { local, open, dates } = intake()
  return (
    <main className={s.paper + ' ' + s.termsPage} lang="es-CO">
      <a href="/becas/escolares#condiciones">← Volver a las becas</a>
      <h1>Condiciones de las becas escolares</h1>
      <p>
        {local ? 'Vista previa local · Solo datos ficticios' : open ? 'Convocatoria abierta' : 'Postulaciones cerradas'}
        {' · '}{LEGAL_VERSION}
      </p>
      <DecisionRules dates={dates} standalone />
      <footer>
        <a href="/becas/privacidad">Aviso de privacidad</a>
        {open && <a href="/becas/postulacion">{local ? 'Probar el formulario' : 'Iniciar postulación'} →</a>}
      </footer>
    </main>
  )
}
