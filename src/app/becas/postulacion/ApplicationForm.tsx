'use client'

import { useRef, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, FileCheck2, FileUp, LockKeyhole, X } from 'lucide-react'
import { CHILD_NOTICE, CONSENTS, LEGAL_SECTIONS, LEGAL_VERSION, PRIVACY_BRIEF, PRIVACY_CONTACT, PRIVACY_IDENTITY } from '@/lib/becas/legal'
import {
  DOCUMENTS, FIELDS, LIMITS, MAX_FILE_BYTES, OPTIONS, languageForPathway, type ApplicationFields,
} from '@/lib/becas/types'
import { validateFields } from '@/lib/becas/validate'
import { preparePhoto } from './photos'
import DecisionRules from '../DecisionRules'
import s from '../becas.module.css'

type Slot = keyof typeof DOCUMENTS
type Field = keyof ApplicationFields
type Values = Partial<ApplicationFields>
const steps = ['Permisos', 'Familia', 'Estudiante', 'Documentos', 'Confirmar']
const headings = [
  'Antes de compartir datos',
  'Datos de la familia',
  'Lo que estás aprendiendo',
  'Soportes de la solicitud',
  'Revisen antes de enviar',
]
const mb = (size: number) =>
  size > 0 && size < 10000
    ? Math.ceil(size / 1000) + ' kB'
    : new Intl.NumberFormat('es-CO', { maximumFractionDigits: 2 }).format(size / 1_000_000) + ' MB'
const labels = Object.keys(FIELDS) as Field[]
const studentStart = labels.indexOf('performance')
const familyFields = labels.slice(0, studentStart)
const studentFields = labels.slice(studentStart)
const notices = [
  'Conversemos con el estudiante',
  'Los datos de contacto deben ser del adulto que realiza esta postulación.',
  'Responde con tus propias palabras. Tu representante puede ayudarte a escribir. Evita nombres de compañeros, datos de salud e información de otras personas.',
  'Adjunta archivos legibles en PDF, JPG o PNG. Hasta 4 MB en total. Podemos reducir el tamaño de las fotos en este dispositivo.',
  'Confirmen que los datos de contacto son correctos y que cada documento corresponde al estudiante.',
]

export default function ApplicationForm({ local, dates, policyStatus, policyDigest }: {
  local: boolean; dates: string; policyStatus: string; policyDigest: string
}) {
  const [step, setStep] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [receipt, setReceipt] = useState<{ reference: string; preference: string }>()
  const [values, setValues] = useState<Values>({})
  const language = languageForPathway(values.pathway ?? '').replace(' para extranjeros', '').toLowerCase()
  const [files, setFiles] = useState<Partial<Record<Slot, File>>>({})
  const [combined, setCombined] = useState(false)
  const [checks, setChecks] = useState<Record<string, boolean>>({})
  const familyEntered = useRef(false)
  const [renewal, setRenewal] = useState(false)
  const [demo, setDemo] = useState(false)
  const [decoding, setDecoding] = useState(0)
  const uid = useRef('')
  const trap = useRef<HTMLInputElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const locked = busy || decoding > 0
  const total = Object.values(files).reduce((n, f) => n + f.size, 0)
  const first = CONSENTS.slice(0, 3),
    last = CONSENTS.slice(3)
  function go(n: number) {
    if (step === 4 && n < 4) setChecks((old) => ({ ...old, declaracion: false, condiciones: false }))
    setError('')
    setStep(n)
    requestAnimationFrame(() => {
      window.scrollTo(0, 0)
      heading.current?.focus({ preventScroll: true })
    })
  }
  function fail(msg: string) {
    setError(msg)
    requestAnimationFrame(() => document.getElementById('beca-error')?.focus())
  }
  async function sample() {
    setBusy(true)
    try {
      const { example, examples } = await import('./example')
      const proofs = await examples()
      setValues(example)
      setFiles(proofs)
      setCombined(true)
      setDemo(true)
      setError('')
    } catch {
      fail('No se pudieron cargar los datos de ejemplo. Inténtalo otra vez.')
    } finally {
      setBusy(false)
    }
  }
  function field(key: Field, label = FIELDS[key] as string, hint = '') {
    const choices = (OPTIONS as Record<string, readonly string[]>)[key]
    const max = (LIMITS as Record<string, number>)[key]
    const change = (value: string) => {
      if (familyEntered.current && ['guardianName', 'relationship', 'studentName'].includes(key) && values[key] !== value) {
        familyEntered.current = false
        setChecks({})
        setRenewal(true)
      }
      setValues((v) => ({ ...v, [key]: value }))
      setError('')
    }
    const text = ['project', 'motivation', 'english'].includes(key)
    const contact = key === 'phone' || key === 'email'
    const props = {
      id: 'wl-' + key,
      name: key,
      required: !contact,
      value: values[key] || '',
      'aria-describedby': hint ? 'help-' + key : undefined,
    }
    return (
      <div className={s.field} key={key}>
        <label htmlFor={props.id}>{label}</label>
        {hint && <small id={'help-' + key}>{hint}</small>}
        {choices ? (
          <select {...props} onChange={(e) => change(e.target.value)}>
            <option value="">Selecciona una opción</option>
            {choices.map((x) => (
              <option key={x} value={x}>
                {x}
                {key === 'grade' ? 'º' : ''}
              </option>
            ))}
          </select>
        ) : text ? (
          <>
            <textarea
              {...props}
              rows={key === 'project' ? 4 : 3}
              minLength={10}
              maxLength={max}
              onChange={(e) => change(e.target.value)}
            />
            <small className={s.count}>
              {props.value.length} / {max}
            </small>
          </>
        ) : (
          <input
            {...props}
            minLength={2}
            maxLength={max}
            type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'}
            onChange={(e) => change(e.target.value)}
          />
        )}
      </div>
    )
  }
  function check(c: (typeof CONSENTS)[number]) {
    return (
      <label key={c.id} className={s.check}>
        <input
          type="checkbox"
          name={c.id}
          required
          checked={!!checks[c.id]}
          onChange={(e) => {
            setChecks({ ...checks, [c.id]: e.target.checked })
            setError('')
          }}
        />
        <span>{c.label}</span>
      </label>
    )
  }
  function remove(k: Slot) {
    setFiles((old) => {
      const f = { ...old }
      delete f[k]
      return f
    })
    setError('')
  }
  async function attach(k: Slot, input: File) {
    setDecoding((v) => v + 1)
    try {
      const file = await preparePhoto(input)
      setFiles((old) => ({ ...old, [k]: file }))
      setError('')
    } catch (e) {
      fail(
        e instanceof Error && !(e instanceof DOMException)
          ? e.message
          : 'No pudimos leer la foto. Intenta con otro archivo.',
      )
    } finally {
      setDecoding((v) => v - 1)
    }
  }
  function upload(k: Slot, title: string, help: string) {
    const file = files[k]
    return (
      <section className={s.upload}>
        <h3>{title}</h3>
        <p>{help}</p>
        {file ? (
          <div className={s.file}>
            <FileCheck2 size={23} />
            <span>
              {file.name}
              <small>{Math.ceil(file.size / 1000)} kB</small>
            </span>
            <button type="button" aria-label={'Quitar ' + title} onClick={() => remove(k)} disabled={locked}>
              <X size={18} />
            </button>
          </div>
        ) : (
          <label className={s.drop}>
            <FileUp size={18} />
            Elegir archivo
            <input
              aria-label={title}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              disabled={locked}
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f) void attach(k, f)
                e.target.value = ''
              }}
            />
          </label>
        )}
      </section>
    )
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (locked) return
    if (step === 0 && first.some((c) => !checks[c.id]))
      return fail('Revisa cada autorización antes de avanzar.')
    if (step === 0) setRenewal(false)
    if (step === 1) {
      if (renewal) return go(0)
      if (
        ['guardianName', 'studentName', 'school', 'municipality'].some(
          (key) => (values[key as Field] || '').trim().length < 2,
        )
      )
        return fail('Verifica los nombres, el colegio y el municipio.')
      if (!values.email?.trim() && !values.phone?.trim())
        return fail('Necesitamos un correo o teléfono del representante.')
      if (values.phone && !/^(?:\+?57)?\d{10}$/.test(values.phone.replace(/[\s()-]/g, '')))
        return fail('Revisa el teléfono. Indica 10 dígitos, con o sin +57.')
      if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
        return fail('Revisa el correo de contacto.')
      if (familyFields.some((k) => !['email', 'phone'].includes(k) && !(values[k] || '').trim()))
        return fail('Completa la información de tu familia y colegio.')
      familyEntered.current = true
    }
    if (step === 2) {
      try {
        validateFields(values)
      } catch (e) {
        return fail((e as Error).message)
      }
    }
    if (step === 3) {
      if (!files.residencia || !files.boletin1 || (!combined && !files.boletin2))
        return fail('Faltan soportes. Adjunta una prueba de residencia y las notas de ambos períodos.')
      if (total > MAX_FILE_BYTES)
        return fail('Los archivos superan los 4 MB en total. Cambia uno por una versión más liviana.')
    }
    if (step < 4) {
      go(step + 1)
      return
    }
    if (CONSENTS.some((c) => !checks[c.id])) return fail('Faltan autorizaciones.')
    if (!uid.current) uid.current = crypto.randomUUID()
    setBusy(true)
    try {
      const data = new FormData()
      data.set('id', uid.current)
      data.set('version', LEGAL_VERSION)
      data.set('policyDigest', policyDigest)
      data.set('combined', combined ? 'yes' : 'no')
      data.set('website', trap.current?.value ?? '')
      Object.entries(values).forEach(([key, value]) => data.set(key, value))
      CONSENTS.forEach((c) => data.set(c.id, 'yes'))
      Object.entries(files).forEach(([key, file]) =>
        data.set(
          key,
          file,
          key + '.' + (file.type === 'image/jpeg' ? 'jpg' : file.type === 'image/png' ? 'png' : 'pdf'),
        ),
      )
      const res = await fetch('/api/becas/postulaciones', {
        method: 'POST',
        body: data,
        credentials: 'omit',
        cache: 'no-store',
        referrerPolicy: 'same-origin',
      })
      const result = await res.json().catch(() => null)
      if (!res.ok || !result?.reference)
        return fail(result?.error || 'No se pudo enviar. Verifica los archivos e intenta de nuevo.')
      setValues({})
      setFiles({})
      setChecks({})
      setReceipt({ reference: result.reference, preference: [values.pathway, values.modality].join(' · ') })
      window.scrollTo(0, 0)
    } catch {
      fail('Se perdió la conexión. Conservamos tus respuestas en esta pantalla. Vuelve a intentarlo.')
    } finally {
      setBusy(false)
    }
  }
  if (receipt)
    return (
      <section className={s.box + ' ' + s.access} role="status">
        <CheckCircle2 size={40} />
        <h1>{local ? 'Prueba registrada' : 'Postulación recibida'}</h1>
        <p>Guarda esta referencia para tus consultas.</p>
        <strong className={s.code}>{receipt.reference}</strong>
        <p>{receipt.preference}</p>
        <p>
          {local
            ? 'La solicitud ficticia ya está en tu bandeja local. No se envió ningún correo.'
            : 'La referencia confirma la recepción de tu solicitud. Si se otorga la beca, el representante legal recibirá la confirmación por escrito.'}
        </p>
        {local && (
          <a className={s.primary} href="/becas/revision">
            Abrir bandeja de prueba <ArrowRight size={17} />
          </a>
        )}
        <a href="/becas/escolares">Volver a la convocatoria</a>
      </section>
    )
  const conditions = (
    <details className={s.details}>
      <summary>Requisitos y condiciones de la beca</summary>
      <DecisionRules dates={dates} />
    </details>
  )
  return (
    <div className={s.column}>
      {local && (
        <div className={s.demo}>
          <span>
            <b>Prueba local</b> · Usa solo datos ficticios. Las casillas simulan la autorización.
          </span>
          {step === 0 && !demo && !Object.keys(values).length && (
            <button type="button" onClick={sample} disabled={locked}>
              {busy ? 'Preparando…' : 'Cargar ejemplo'}
            </button>
          )}
          {demo && (
            <span>
              <Check size={15} /> Ejemplo cargado
            </span>
          )}
        </div>
      )}
      <div className={s.top}>
        <p className={s.tag}>Becas al mérito · Paso {step + 1} de 5</p>
        <h1 ref={heading} tabIndex={-1}>
          {headings[step]}
        </h1>
      </div>
      <ol className={s.steps} aria-label="Progreso">
        {steps.map((t, i) => (
          <li key={t} aria-current={i === step ? 'step' : undefined} data-done={i < step}>
            <button type="button" disabled={i >= step || locked} onClick={() => go(i)}>
              {t}
            </button>
          </li>
        ))}
      </ol>
      <form onSubmit={submit} className={s.box} autoComplete="off" method="post" spellCheck={false}>
        <input
          name="website"
          type="text"
          hidden
          ref={trap}
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
        />
        <fieldset disabled={busy} className={s.body} key={step}>
          <legend className={s.sr}>{headings[step]}</legend>
          {renewal && (
            <p className={s.notice} role="status">
              Cambiaste el nombre del estudiante, el representante o su vínculo. Vuelvan a revisar los permisos
              antes de continuar. Comprueben también que los documentos correspondan a esta familia.
            </p>
          )}
          {step === 0 ? (
            <>
              <div className={s.notice}>
                <h3>{notices[0]}</h3>
                <p>{CHILD_NOTICE}</p>
              </div>
              <p>
                El representante legal debe completar esta solicitud con el estudiante. Solo enviaremos
                información cuando confirmen el último paso.
              </p>
              {conditions}
              <div>
                <h3>Aviso de privacidad</h3>
                <p>{policyStatus} Versión {LEGAL_VERSION}.</p>
                <div className={s.copy}>
                  <p>{PRIVACY_IDENTITY}</p>
                  <p>{PRIVACY_CONTACT}</p>
                  <p>{PRIVACY_BRIEF}</p>
                </div>
                <a className={s.link} href="/becas/privacidad" target="_blank" rel="noopener noreferrer">
                  Leer la política completa en otra pestaña ↗
                </a>
              </div>
              <details className={s.details}>
                <summary>Ver el aviso y la política aquí</summary>
                {LEGAL_SECTIONS.map((g) => (
                  <div className={s.copy} key={g.title}>
                    <h3>{g.title}</h3>
                    {g.paragraphs.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </div>
                ))}
              </details>
              {first.map(check)}
            </>
          ) : (
            <p>{notices[step]}</p>
          )}
          {step === 1 && (
            <>
              <h3>Representante legal</h3>
              <div className={s.pair}>
                {field('guardianName', 'Nombre completo')}
                {field('relationship')}
              </div>
              <div>
                <p>Indica al menos una forma de contacto.</p>
                <div className={s.pair}>
                  {field('email', 'Correo electrónico')}
                  {field('phone', 'Teléfono en Colombia')}
                </div>
              </div>
              <h3>Estudiante menor de edad</h3>
              <div className={s.pair}>
                {field('studentName', 'Nombre completo del estudiante')}
                {field('grade')}
              </div>
              {field('school', 'Nombre del colegio')}
              <div className={s.pair}>
                {field('department')}
                {field('municipality', 'Municipio o distrito de residencia')}
              </div>
              {field(
                'stratum',
                'Estrato de la vivienda habitual',
                'Debe coincidir con el recibo o la constancia de la vivienda.',
              )}
            </>
          )}
          {step === 2 && (
            <>
              {field(
                'performance',
                'Desempeño general de los dos últimos períodos',
                'Indica el menor de los dos desempeños según la equivalencia del colegio.',
              )}
              {field(
                'pathway',
                '¿Qué te gustaría estudiar?',
                'Elige el idioma o programa que más te interesa. Puedes empezar desde cero.',
              )}
              {field(
                'modality',
                '¿Cómo prefieres tomar las clases?',
                'Puedes conectarte desde cualquier lugar de Colombia o asistir a la sede de Bucaramanga. Confirma tu preferencia con tu familia.',
              )}
              {field(
                'english',
                language ? '¿Qué haces para aprender ' + language + '?' : '¿Qué haces para aprender idiomas?',
                'Cuenta cómo practicas o qué lograste mejorar. Si aún no estudias este idioma, puedes hablar de otro que estés aprendiendo o de cómo empezarías.',
              )}
              {field(
                'project',
                '¿Qué has intentado crear, aprender o mejorar?',
                'Puede ser una tarea, una idea, un proyecto con compañeros o algo que estás comenzando. ¿Qué hiciste tú?',
              )}
              {field(
                'motivation',
                '¿Qué te gustaría lograr con el idioma?',
                'Escribe una meta concreta. Con unas pocas frases basta.',
              )}
            </>
          )}
          {step === 3 && (
            <>
              <div className={s.notice}>
                <h3>Protejan su información</h3>
                <p>
                  Antes de cargar, cubran de forma permanente números de identificación y de cuenta, saldos,
                  códigos de pago, fotos, información médica y datos de terceros. No adjunten documentos de
                  identidad. Si usas papel, tapa esos datos antes de tomar la foto. En un PDF, comprueba que
                  no puedan recuperarse al seleccionar el texto o quitar una capa.
                </p>
              </div>
              {upload(
                'residencia',
                'Residencia y estrato',
                'Constancia oficial o recibo reciente de servicios con fecha, emisor, dirección y estrato. Si está a nombre de otra persona, oculta su nombre.',
              )}
              <div>
                <h3>Notas de los dos últimos períodos</h3>
                <p>
                  Deben verse el nombre del estudiante, el colegio, el grado, los períodos y los resultados.
                  Basta una constancia verificable con ambos resultados. Las notas de idiomas son opcionales.
                </p>
                <label className={s.check}>
                  <input
                    type="checkbox"
                    checked={combined}
                    disabled={locked}
                    onChange={(e) => {
                      setCombined(e.target.checked)
                      remove('boletin2')
                    }}
                  />
                  <span>Un solo archivo incluye los dos períodos.</span>
                </label>
              </div>
              {upload(
                'boletin1',
                combined ? 'Constancia o boletines consolidados' : 'Primer boletín',
                combined
                  ? 'Adjunta el documento escolar que cubre ambos períodos.'
                  : 'Adjunta el boletín del penúltimo período.',
              )}
              {!combined && upload('boletin2', 'Segundo boletín', 'Adjunta el más reciente.')}
              <p aria-live="polite" className={total > MAX_FILE_BYTES ? s.err : ''}>
                {decoding ? 'Preparando foto…' : 'Total de archivos: ' + mb(total) + ' de 4 MB'}
              </p>
            </>
          )}
          {step === 4 && (
            <>
              {[familyFields, studentFields].map((group, i) => (
                <section className={s.review} key={steps[i + 1]}>
                  <div>
                    <h3>{steps[i + 1]}</h3>
                    <button type="button" onClick={() => go(i + 1)}>
                      Editar
                    </button>
                  </div>
                  <dl>
                    {group.map(
                      (k) =>
                        values[k] && (
                          <div key={k}>
                            <dt>{FIELDS[k]}</dt>
                            <dd>{values[k]}</dd>
                          </div>
                        ),
                    )}
                  </dl>
                </section>
              ))}
              <section className={s.review}>
                <div>
                  <h3>Documentos</h3>
                  <button type="button" onClick={() => go(3)}>
                    Editar
                  </button>
                </div>
                {Object.entries(files).map(([k, f]) => (
                  <p key={k}>
                    {DOCUMENTS[k as Slot]} · {f.name}
                  </p>
                ))}
              </section>
              {conditions}
              {last.map(check)}
              <a
                href="/becas/condiciones"
                target="_blank"
                rel="noopener noreferrer"
                className={s.link}
              >
                Abrir las condiciones en otra pestaña ↗
              </a>
            </>
          )}
        </fieldset>
        {error && (
          <p role="alert" id="beca-error" tabIndex={-1} className={s.err}>
            {error}
          </p>
        )}
        <div className={s.controls}>
          {step > 0 && (
            <button type="button" className={s.back} disabled={locked} onClick={() => go(step - 1)}>
              <ArrowLeft size={16} /> Atrás
            </button>
          )}
          <button type="submit" className={s.primary} disabled={locked}>
            {step === 4 ? (busy ? 'Enviando…' : local ? 'Enviar prueba' : 'Enviar postulación') : renewal && step === 1 ? 'Revisar permisos' : 'Continuar'}{' '}
            <ArrowRight size={17} />
          </button>
        </div>
      </form>
      <p className={s.safe}>
        <LockKeyhole size={15} />{' '}
        {local
          ? 'Prueba privada en este equipo. Sin envíos externos.'
          : 'Datos de uso exclusivo del programa de becas.'}
      </p>
    </div>
  )
}
