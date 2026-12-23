import { LEGAL_SECTIONS, LEGAL_VERSION, CHILD_NOTICE } from '@/lib/becas/legal'
import { policyStatus, storageMode } from '@/lib/becas/config.server'
import s from '../becas.module.css'
export const dynamic = 'force-dynamic'
export const metadata = {
  title: 'Privacidad de las becas escolares | WeLearn',
  robots: { index: false, follow: false },
}
export default function PrivacyPage() {
  return (
    <main className={s.paper} lang="es-CO">
      <a href="/becas/escolares">← Becas escolares de WeLearn</a>
      <h1>Aviso y política de privacidad</h1>
      <p>WeLearn · Becas al mérito · {LEGAL_VERSION}</p>
      <p>{policyStatus()}</p>
      {storageMode() === 'local' && <p>Vista previa local. Usa solo datos ficticios.</p>}
      <section className={s.notice}>
        <h2>Para el estudiante</h2>
        <p>{CHILD_NOTICE}</p>
      </section>
      {LEGAL_SECTIONS.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          {group.paragraphs.map((copy) => (
            <p key={copy}>{copy}</p>
          ))}
        </section>
      ))}
    </main>
  )
}
