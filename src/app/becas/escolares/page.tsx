import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight, CheckCircle2, FileText, House, MessagesSquare } from 'lucide-react'
import SiteNav from '@/components/SiteNav'
import SiteSkipLink from '@/components/SiteSkipLink'
import { BUSINESS_ID } from '@/components/hub/localBusiness'
import { JsonLd, KidsBreadcrumbs, KidsFaq } from '@/components/kids/KidsShared'
import { LANGUAGES } from '@/lib/becas/types'
import { intake } from '@/lib/becas/config.server'
import {
  AVAILABILITY, CONTINUITY, COVERAGE, DESCRIPTION, FAQ, PICTURE, REQUIREMENTS, SELECTION, TITLE, URL_BECA,
} from '@/lib/becas/program'
import kids from '@/app/(site)/kids/kids.module.css'
import s from '../becas.module.css'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_BECA },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    siteName: 'Idiomas WeLearn',
    url: URL_BECA,
    images: [PICTURE],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [PICTURE] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}
const crumbs = [
  { label: 'Inicio', href: '/' },
  { label: 'Quiénes somos', href: '/quienes-somos' },
  { label: 'Becas escolares' },
]
export default function ScholarshipPage() {
  const { local, open, dates } = intake()
  const status = local
    ? 'Vista previa local. Usa solo datos ficticios.'
    : open
      ? 'Convocatoria abierta.'
      : dates ? 'Postulaciones cerradas.' : 'Postulaciones cerradas. Aún no hay fechas confirmadas.'
  const info = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': URL_BECA + '#page',
        name: TITLE,
        url: URL_BECA,
        description: DESCRIPTION + ' ' + status + ' ' + dates,
        inLanguage: 'es-CO',
        publisher: {
          '@id': BUSINESS_ID,
          '@type': 'Organization',
          name: 'Idiomas WeLearn',
          url: 'https://www.idiomaswl.com/',
        },
        audience: {
          '@type': 'EducationalAudience',
          educationalRole: 'student',
          audienceType: 'Estudiantes de 1.º a 11.º menores de 18 años de estratos 1, 2 y 3',
        },
        spatialCoverage: { '@type': 'Country', name: 'Colombia' },
        breadcrumb: { '@id': URL_BECA + '#bread' },
        mainEntity: { '@id': URL_BECA + '#beca' },
      },
      {
        '@type': 'Grant',
        '@id': URL_BECA + '#beca',
        name: 'WeLearn Becas al Mérito',
        url: URL_BECA,
        description: [DESCRIPTION, COVERAGE, AVAILABILITY, SELECTION, CONTINUITY, status, dates].join(' ').trim(),
        funder: { '@id': BUSINESS_ID },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': URL_BECA + '#bread',
        itemListElement: crumbs.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.label,
          item: c.href ? 'https://www.idiomaswl.com' + c.href : URL_BECA,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': URL_BECA + '#preguntas',
        mainEntity: FAQ.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  }
  const action = open ? (
    <a className={kids.primaryButton} href="/becas/postulacion">
      {local ? 'Probar el formulario' : 'Iniciar postulación'} <ArrowRight size={17} />
    </a>
  ) : null
  return (
    <>
      <SiteSkipLink />
      <SiteNav />
      <main id="main" tabIndex={-1} className={kids.page} lang="es-CO">
        <JsonLd data={info} />
        <section className={kids.hero + ' ' + kids.kidsHomeHero + ' ' + s.hero}>
          <KidsBreadcrumbs items={crumbs} />
          <div className={kids.heroGrid}>
            <div>
              <p className={kids.eyebrow}>WeLearn · Becas al mérito</p>
              <h1>Becas de idiomas para estudiantes de colegio en Colombia</h1>
              <p className={kids.heroLead}>
                Becas completas para estudiantes de estratos 1, 2 y 3 con muy buenas notas y necesidad de apoyo
                económico. Clases en línea en toda Colombia o presenciales en Bucaramanga.
              </p>
              <div className={kids.ctaActions}>
                {action}
                <a className={kids.secondaryButton} href="#requisitos">
                  Ver requisitos
                </a>
              </div>
              <p className={kids.ctaNote}>
                {status} {dates}
              </p>
              <p className={s.eligibility}>
                {open ? 'Postúlate con tu representante legal.' : 'Cuando abra la convocatoria, tu representante legal podrá postularte aquí.'}{' '}
                Cupos sujetos a selección y disponibilidad.{' '}
                <a href="/becas/condiciones">Ver condiciones</a>
              </p>
            </div>
            <figure className={kids.heroFigure}>
              <div className={kids.imageFrame}>
                <Image
                  src={PICTURE.url}
                  alt={PICTURE.alt}
                  fill
                  preload
                  sizes="(max-width: 980px) 100vw, 540px"
                />
              </div>
              <figcaption className={kids.imageCaption}>
                Imagen ilustrativa · Inglés aplicado a la programación
              </figcaption>
            </figure>
          </div>
        </section>
        <div className={s.strip}>
          <div className={kids.wrap}>
            <span>
              <b>100 %</b> de cobertura
            </span>
            <span>
              <b>2</b> modalidades
            </span>
            <span>
              <b>{LANGUAGES.length}</b> idiomas
            </span>
          </div>
        </div>
        <section id="requisitos" className={s.section}>
          <div className={s.split}>
            <header>
              <p className={s.tag}>Requisitos</p>
              <h2>¿Quién puede postularse?</h2>
              <p>
                Nos interesa lo que haces con lo que aprendes. Un proyecto pequeño también puede mostrar tu
                curiosidad, tu esfuerzo y tus ganas de seguir estudiando.
              </p>
            </header>
            <ul>
              {REQUIREMENTS.map(([title, copy]) => (
                <li key={title}>
                  <CheckCircle2 size={22} />
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.languages} id="idiomas">
            <h2>¿Qué idioma quieres aprender?</h2>
            <ul>
              {LANGUAGES.map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
            <p>
              Puedes empezar desde cero. En inglés también puedes elegir programación de videojuegos o ajedrez.
              Los cupos dependen del idioma, la modalidad y los horarios disponibles.
            </p>
          </div>
        </section>
        <section className={s.soft}>
          <div className={s.section}>
            <p className={s.tag}>Antes de empezar</p>
            <h2>{open ? 'Preparen la postulación en familia' : 'Documentos para la próxima convocatoria'}</h2>
            <div className={s.three}>
              <article>
                <House />
                <h3>Residencia</h3>
                <p>
                  Recibo reciente o constancia oficial que indique el estrato y la dirección de la vivienda.
                </p>
              </article>
              <article>
                <FileText />
                <h3>Notas del colegio</h3>
                <p>
                  Constancia verificable de los dos últimos períodos o los boletines correspondientes.
                </p>
              </article>
              <article>
                <MessagesSquare />
                <h3>Tu propia historia</h3>
                <p>
                  ¿Intentaste crear un juego, escribir un cuento o sembrar una huerta? Cuéntanos qué hiciste y
                  qué te gustaría aprender después.
                </p>
              </article>
            </div>
            <p className={s.tip}>
              {open ? 'El representante legal realiza el registro.' : 'Por ahora, no envíen documentos por correo, WhatsApp ni redes sociales.'}{' '}
              Tapen números de identificación y de cuenta, saldos,
              códigos de pago, fotos y datos de terceros. Los documentos se cargan únicamente en el
              formulario.
            </p>
          </div>
        </section>
        <section id="condiciones" className={s.section}>
          <div className={s.split}>
            <header>
              <p className={s.tag}>La beca</p>
              <h2>¿Qué cubre?</h2>
              <p>{COVERAGE}</p>
            </header>
            <div id="permanencia" className={s.essentials}>
              <h3>Cómo elegimos</h3>
              <p>{SELECTION}</p>
              <h3 id="evaluacion">Para conservar la beca</h3>
              <p>{CONTINUITY}</p>
              <a className={s.termsLink} href="/becas/condiciones">
                Ver condiciones de selección y continuidad <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
        <section id="preguntas" className={s.soft}>
          <div className={s.section}>
            <p className={s.tag}>Para las familias</p>
            <h2>Preguntas frecuentes</h2>
            <KidsFaq items={FAQ} />
          </div>
        </section>
        <footer className={s.end}>
          <div className={kids.wrap}>
            <div>
              <h2>Postulación familiar</h2>
              <p>
                {status} {dates}
              </p>
            </div>
            <div className={kids.ctaActions}>
              {action}
              <a href="/becas/privacidad" className={kids.secondaryButton}>
                Aviso de privacidad
              </a>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
