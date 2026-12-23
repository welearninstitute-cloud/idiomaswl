import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import { intake, policyStatus } from '@/lib/becas/config.server'
import { noticeFor } from '@/lib/becas/notice.server'
import Form from './ApplicationForm'
import s from '../becas.module.css'
export const metadata = {
  title: 'Postulación a becas escolares | WeLearn',
  robots: { index: false, follow: false },
}
export const dynamic = 'force-dynamic'
export default function Register() {
  const { open, local, dates } = intake()
  return (
    <main className={s.canvas} lang="es-CO">
      <header className={s.formBar}>
        <div>
          <a href="/becas/escolares">
            <Image src="/images/welearn-wordmark-transparent-v2.png" width={123} height={44} alt="WeLearn" />
          </a>
          <a href="/becas/escolares">
            <ArrowLeft size={16} /> Convocatoria
          </a>
        </div>
      </header>
      {open ? (
        <Form policyStatus={policyStatus()} local={local} dates={dates} policyDigest={noticeFor(dates).policyDigest} />
      ) : (
        <section className={s.paper}>
          <h1>Postulaciones cerradas</h1>
          <p>{dates || 'Aún no hay fechas confirmadas. Cuando abra la convocatoria, encontrarás el formulario aquí.'}</p>
          <p>No envíes boletines ni recibos por correo, WhatsApp o redes sociales.</p>
          <a href="/becas/condiciones">Consultar las condiciones de las becas</a>
          <p><a href="/becas/privacidad">Privacidad y derechos de las familias</a></p>
        </section>
      )}
    </main>
  )
}
