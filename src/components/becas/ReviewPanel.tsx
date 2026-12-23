'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ArrowLeft, Award, Bell, BookOpenCheck, Check, ChevronRight, Download, FileText, Inbox, LockKeyhole,
  LogOut, PencilLine, RefreshCw, Save, Search, ShieldCheck, Trash2, X,
} from 'lucide-react'
import {
  FIELDS, LANGUAGES, LIMITS, MODALITIES, OPTIONS, REVIEW_STATUSES, languageForPathway, reference,
  type Application, type ApplicationFields, type DocumentMeta, type PrivacyClaim, type ReviewChange, type ReviewStatus,
} from '@/lib/becas/types'
import { changesIdentity, colombiaDay, identityFields, nextExpiry, reasonLimit, validatePrivacyClaim } from '@/lib/becas/review'
import { validateFields } from '@/lib/becas/validate'
import { useNewApplications } from './useNewApplications'
import s from './ReviewPanel.module.css'

const API = '/api/becas/revision'
const noModality = 'Sin modalidad registrada'
const notifications: Record<Application['notification'], string> = {
  local: 'Solicitud recibida en esta bandeja de prueba. No se envió un correo.',
  pending: 'Aviso pendiente. El servicio de correo aún no ha confirmado la aceptación.',
  sent: 'Resend aceptó el aviso. Falta confirmar la entrega.',
  delivered: 'El servidor de destino aceptó el aviso. Esto no confirma su lectura.',
  bounced: 'El servidor de destino devolvió el aviso.',
  failed: 'El envío falló, se canceló o se bloqueó.',
  complained: 'El destinatario marcó el aviso como correo no deseado.',
}
const requestOptions: RequestInit = { cache: 'no-store', redirect: 'error', referrerPolicy: 'same-origin' }
const dateTime = new Intl.DateTimeFormat('es-CO', {
  timeZone: 'America/Bogota', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit',
})
const fold = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
const errorMessage = (error: unknown) => error instanceof Error && !(error instanceof TypeError)
  ? error.message : 'No se completó la operación. Revisa la conexión y vuelve a intentarlo.'

async function request(url: string, options?: RequestInit) {
  const response = await fetch(url, { ...requestOptions, ...options })
  if (response.status === 401 || response.status === 403) {
    window.location.reload()
    throw new Error('La sesión terminó. Vuelve a ingresar.')
  }
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.error || 'No fue posible completar la operación. Actualiza la bandeja.')
  }
  return response
}

function Status({ value }: { value: ReviewStatus }) {
  return <span className={s.status} data-status={value}>{value}</span>
}

function Field({ name, value }: { name: keyof ApplicationFields; value: string }) {
  const props = { name, defaultValue: value, required: name !== 'email' && name !== 'phone' }
  const options = OPTIONS[name as keyof typeof OPTIONS] as readonly string[] | undefined
  const maxLength = LIMITS[name as keyof typeof LIMITS]
  const long = name === 'english' || name === 'project' || name === 'motivation'
  return (
    <label className={long ? s.wide : undefined}>
      {FIELDS[name]}
      {options ? <select key={value} {...props}>
        {name === 'modality' && !value && <option value="" disabled>{noModality}</option>}
        {options.map(item => <option key={item}>{item}</option>)}
      </select>
        : long ? <textarea {...props} rows={3} minLength={10} maxLength={maxLength} />
        : <input {...props} maxLength={maxLength} type={name === 'email' ? 'email' : name === 'phone' ? 'tel' : 'text'} />}
    </label>
  )
}

function Detail({ entry, back, onSave, onRemove }: {
  entry: Application; back: () => void; onSave: (next: Application) => void; onRemove: () => void
}) {
  const [status, setStatus] = useState(entry.status)
  const [notes, setNotes] = useState(entry.notes)
  const [claim, setClaim] = useState<PrivacyClaim | undefined>(entry.privacyClaim)
  const [today, setToday] = useState(() => colombiaDay(Date.now()))
  const [needsCheck, setNeedsCheck] = useState(false)
  const [verified, setVerified] = useState(false)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const [message, setMessage] = useState('')
  const [modalError, setModalError] = useState('')
  const [downloadError, setDownloadError] = useState('')
  const edit = useRef<HTMLDialogElement>(null)
  const remove = useRef<HTMLDialogElement>(null)
  const { fields: f } = entry
  const code = reference(entry.id)
  const url = API + '/' + encodeURIComponent(entry.id)
  const claimChanged = claim?.reason !== entry.privacyClaim?.reason || claim?.receivedOn !== entry.privacyClaim?.receivedOn
  const changed = notes !== entry.notes || status !== entry.status || claimChanged

  async function save(fields?: ApplicationFields) {
    if (busy) return
    setBusy(true)
    setProblem('')
    setModalError('')
    setMessage('')
    try {
      const change: ReviewChange = fields
        ? { fields, status: entry.status, notes: entry.notes, sameIdentityConfirmed: verified }
        : { status, notes: notes.trim() }
      if (!fields && claimChanged) {
        change.privacyClaim = claim ? validatePrivacyClaim(claim, entry.createdAt) : null
        if (!claim && !window.confirm('¿Ya respondiste y resolviste el reclamo? Al guardar se retirará la marca y su motivo.')) return
      }
      await request(url, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(change) })
      const next = { ...entry, status: change.status, notes: change.notes, fields: fields ?? f }
      if (change.privacyClaim !== undefined) {
        next.privacyClaim = change.privacyClaim ?? undefined
        setClaim(next.privacyClaim)
      }
      if (!fields) setNotes(change.notes)
      onSave(next)
      edit.current?.close()
      setMessage(fields ? 'Datos rectificados.' : 'Revisión guardada.')
    } catch (error) {
      if (fields) setModalError(errorMessage(error))
      else setProblem(errorMessage(error))
    } finally { setBusy(false) }
  }

  function rectify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const fields = validateFields(Object.fromEntries(new FormData(event.currentTarget)))
      if (changesIdentity(f, fields) && !verified) {
        setNeedsCheck(true)
        setModalError('Confirma la identidad y la representación antes de guardar.')
        return
      }
      void save(fields)
    } catch (error) { setModalError(errorMessage(error)) }
  }

  async function erase() {
    if (busy) return
    setBusy(true)
    setModalError('')
    try {
      await request(url, { method: 'DELETE' })
      remove.current?.close()
      onRemove()
    } catch (error) {
      setModalError(errorMessage(error))
    } finally { setBusy(false) }
  }

  async function download(file: DocumentMeta) {
    if (busy) return
    setBusy(true)
    setDownloadError('')
    try {
      const response = await request(url + '/' + encodeURIComponent(file.key))
      const blob = await response.blob()
      if (nextExpiry([entry]) === 0) return
      const extension = ({ 'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png' })[file.mime]
      if (!extension || blob.size !== file.size) throw new Error('No se pudo comprobar el documento.')
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = code + '-' + file.key + '.' + extension
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(link.href), 30_000)
    } catch (error) { setDownloadError(errorMessage(error)) } finally { setBusy(false) }
  }

  return (
    <>
      <button className={s.back} disabled={busy} onClick={() => {
        if (!changed || window.confirm('¿Volver a la bandeja y descartar los cambios sin guardar?')) back()
      }}><ArrowLeft size={17} /> Volver a postulaciones</button>
      <div className={s.heading}>
        <div><p className={s.kicker}>{code} · Recibida el {dateTime.format(new Date(entry.createdAt))}</p>
          <h1>{f.studentName}</h1><p>{f.pathway} · {f.modality || noModality}</p>
        </div>
        <Status value={entry.status} />
      </div>
      <div className={s.columns}>
        <div className={s.stack}>
          <section className={s.card}>
            <div className={s.between}>
              <h2>Datos de la postulación</h2>
              <button className={s.link} disabled={busy} onClick={() => {
                setModalError('')
                setVerified(false)
                setNeedsCheck(false)
                edit.current?.querySelector('form')?.reset()
                edit.current?.showModal()
              }}>
                <PencilLine size={15} /> Rectificar
              </button>
            </div>
            <dl className={s.facts}>
              <div><dt>Colegio</dt><dd>{f.school}</dd></div>
              <div><dt>Grado y desempeño</dt><dd>{f.grade}° · {f.performance}</dd></div>
              <div><dt>Residencia</dt><dd>{f.municipality}, {f.department}</dd></div>
              <div><dt>Estrato declarado</dt><dd>{f.stratum}</dd></div>
              <div><dt>Representante legal</dt><dd>{f.guardianName} · {f.relationship}</dd></div>
              <div><dt>Contacto del representante</dt><dd>{[f.email, f.phone].filter(Boolean).join(' · ')}</dd></div>
            </dl>
          </section>
          <section className={s.card}>
            <h2>En palabras del estudiante</h2>
            {(['project', 'motivation', 'english'] as const).map(key =>
              <div className={s.answer} key={key}><h3>{FIELDS[key]}</h3><p>{f[key]}</p></div>)}
          </section>
          <section className={s.card}>
            <h2>Documentos de soporte</h2>
            <p>Comprueba la residencia y el rendimiento escolar. Elimina cada copia descargada al terminar.</p>
            {entry.documents.map(file => (
              <button className={s.document} key={file.key} disabled={busy} onClick={() => download(file)}>
                <FileText size={19} /><span>{file.label}<small>{file.mime.split('/')[1].toUpperCase()} · {Math.max(1, Math.round(file.size / 1000))} kB</small></span>
                <Download size={18} aria-label="Descargar" />
              </button>
            ))}
            {downloadError && <p className={s.error} role="alert">{downloadError}</p>}
          </section>
          <details className={s.card}>
            <summary><ShieldCheck size={18} /> Autorizaciones del representante</summary>
            <p>Versión {entry.consentVersion} · {dateTime.format(new Date(entry.createdAt))}</p>
            {entry.authorization && <p>Declaración original de {entry.authorization.guardianName} · {entry.authorization.relationship}</p>}
            {entry.authorization?.studentName && <p>Estudiante al autorizar · {entry.authorization.studentName}</p>}
            {entry.consents.map(text => <p className={s.consent} key={text}><Check size={16} />{text}</p>)}
            {entry.authorization?.policyCopy && (
              <details>
                <summary>Consultar el texto aceptado</summary>
                <p className={s.policyCopy}>{entry.authorization.policyCopy}</p>
              </details>
            )}
          </details>
        </div>
        <aside className={s.stack}>
          <section className={s.card}>
            <h2>Revisión privada</h2>
            <p>El cambio de estado es interno. La familia no recibe un mensaje automático.</p>
            <label>Estado
              <select disabled={busy} value={status} onChange={e => { setStatus(e.target.value as ReviewStatus); setMessage('') }}>
                {REVIEW_STATUSES.map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>Notas privadas
              <textarea autoComplete="off" spellCheck={false} rows={5} maxLength={1000} placeholder="Anota qué verificaste y qué falta por confirmar." disabled={busy} value={notes}
                onChange={e => { setNotes(e.target.value); setMessage('') }} />
            </label>
            <label className={s.check}>
              <input type="checkbox" checked={!!claim} disabled={busy} onChange={e => {
                setClaim(e.target.checked ? entry.privacyClaim ?? { receivedOn: colombiaDay(Date.now()), reason: '' } : undefined)
                setMessage('')
              }} />
              Reclamo en trámite
            </label>
            {claim ? <>
              <label>Fecha de recepción del reclamo
                <input type="date" disabled={busy} value={claim.receivedOn}
                  min={colombiaDay(Date.parse(entry.createdAt))} max={today} onFocus={() => setToday(colombiaDay(Date.now()))}
                  onChange={e => { setClaim({ ...claim, receivedOn: e.target.value }); setMessage('') }} />
              </label>
              <label>Motivo del reclamo
                <textarea disabled={busy} value={claim.reason} rows={2} maxLength={reasonLimit} autoComplete="off"
                  spellCheck={false} placeholder="Ej. Solicitud de corrección del municipio."
                  onChange={e => { setClaim({ ...claim, reason: e.target.value }); setMessage('') }} />
              </label>
              <small>Incluye solo lo necesario. Quita la marca al resolver el reclamo y guarda la revisión.</small>
            </> : entry.privacyClaim && <small>La marca se retirará cuando guardes la revisión.</small>}
            <button className={s.primary} disabled={busy || !changed} onClick={() => save()}><Save size={16}/>Guardar revisión</button>
            {message && <p className={s.success} role="status">{message}</p>}
            {problem && <p className={s.error} role="alert">{problem}</p>}
          </section>
          <section className={s.card}>
            <h2>Privacidad</h2>
            <p>El expediente vence el {dateTime.format(new Date(entry.expiresAt))}.</p>
            <p className={s.notice}><Bell size={15} />{notifications[entry.notification]}</p>
            <button className={s.danger} disabled={busy} onClick={() => { setModalError(''); remove.current?.showModal() }}><Trash2 size={16}/>Eliminar expediente</button>
          </section>
        </aside>
      </div>
      <dialog ref={remove} className={s.dialog} aria-labelledby="delete-title" onCancel={e => { if (busy) e.preventDefault() }}>
        <h2 id="delete-title">¿Eliminar el expediente {code}?</h2>
        <p>Se borrarán la solicitud de {f.studentName}, sus documentos, las autorizaciones y las notas privadas. Esta acción es irreversible.</p>
        {modalError && <p className={s.error} role="alert">{modalError}</p>}
        <div className={s.actions}>
          <button className={s.secondary} disabled={busy} onClick={() => remove.current?.close()}>Cancelar</button>
          <button className={s.destructive} disabled={busy} onClick={erase}>Eliminar definitivamente</button>
        </div>
      </dialog>
      <dialog ref={edit} className={s.dialog + ' ' + s.edit} aria-labelledby="edit-title" onCancel={e => { if (busy) e.preventDefault() }}>
        <form onSubmit={rectify} autoComplete="off" spellCheck={false} onChange={event => {
          if (!identityFields.some(key => key === event.target.getAttribute('name'))) return
          const form = new FormData(event.currentTarget)
          setNeedsCheck(identityFields.some(key => form.get(key)?.toString().trim() !== f[key]))
          setVerified(false)
          setModalError('')
        }}>
          <div className={s.between}><h2 id="edit-title">Rectificar datos</h2>
            <button disabled={busy} type="button" className={s.link} aria-label="Cerrar" onClick={() => edit.current?.close()}><X size={19}/></button>
          </div>
          <p>Confirma el cambio con el representante legal. Conserva al menos un medio de contacto y mantén las respuestas del estudiante en sus propias palabras.</p>
          {!f.modality && <p>Esta solicitud es anterior a la pregunta de modalidad. Confirma la preferencia con la familia antes de modificar los datos.</p>}
          <div className={s.formGrid}>
            {(Object.keys(FIELDS) as Array<keyof ApplicationFields>).map(key => <Field key={key} name={key} value={f[key] ?? ''} />)}
          </div>
          {needsCheck && <label className={s.check}>
            <input type="checkbox" required checked={verified} disabled={busy}
              onChange={e => { setVerified(e.target.checked); setModalError('') }} />
            Verifiqué por un canal privado que se trata del mismo estudiante y del mismo representante legal, con facultades vigentes. La corrección conserva la autorización original.
          </label>}
          {modalError && <p className={s.error} role="alert">{modalError}</p>}
          <div className={s.actions}>
            <button type="button" className={s.secondary} disabled={busy} onClick={() => edit.current?.close()}>Cancelar</button>
            <button className={s.primary} disabled={busy}>Guardar rectificación</button>
          </div>
        </form>
      </dialog>
    </>
  )
}

export default function ReviewPanel({ local }: { local: boolean }) {
  const [entries, setEntries] = useState<Application[]>([])
  const [selected, setSelected] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')
  const [language, setLanguage] = useState('')
  const [modality, setModality] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const active = entries.find(item => item.id === selected)
  const unread = entries.filter(item => item.status === 'Nueva').length
  const visible = entries.filter(({ fields, id, status }) =>
    (!filter || status === filter) &&
    (!language || languageForPathway(fields.pathway) === language) &&
    (!modality || (fields.modality || noModality) === modality) &&
    fold([reference(id), fields.studentName, fields.municipality, fields.department, fields.school, fields.pathway, fields.modality].join(' ')).includes(fold(search)),
  )

  function resetFilters() {
    setFilter('')
    setSearch('')
    setLanguage('')
    setModality('')
  }

  function refresh() {
    setLoading(true)
    setError('')
    setMessage('')
    void load()
  }

  async function load(signal?: AbortSignal) {
    try {
      const response = await request(API, { signal })
      const { applications, policies = {} }: { applications: Application[]; policies?: Record<string, string> } = await response.json()
      for (const { authorization } of applications) {
        if (authorization) authorization.policyCopy = policies[authorization.policyDigest]
      }
      if (!signal?.aborted) {
        const now = Date.now()
        setEntries(applications.filter(item => Date.parse(item.expiresAt) > now)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
      }
    } catch (e) {
      if (!signal?.aborted) setError(errorMessage(e))
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()
    void load(controller.signal)
    function resume(event: PageTransitionEvent) {
      if (event.persisted) window.location.reload()
    }
    window.addEventListener('pageshow', resume)
    return () => {
      controller.abort()
      window.removeEventListener('pageshow', resume)
    }
  }, [])

  useEffect(() => {
    if (!entries.length) return
    let timer: number
    function expire() {
      window.clearTimeout(timer)
      const now = Date.now()
      const remaining = entries.filter(item => Date.parse(item.expiresAt) > now)
      if (remaining.length === entries.length) {
        timer = window.setTimeout(expire, nextExpiry(entries, now))
        return
      }
      setEntries(current => current.filter(item => Date.parse(item.expiresAt) > now))
      setSearch('')
      if (selected && !remaining.some(item => item.id === selected)) {
        setSelected('')
        setMessage('El expediente venció y se retiró de la bandeja.')
      }
    }
    timer = window.setTimeout(expire, nextExpiry(entries))
    document.addEventListener('visibilitychange', expire)
    window.addEventListener('focus', expire)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', expire)
      window.removeEventListener('focus', expire)
    }
  }, [entries, selected])

  // Do not replace in-progress notes with a background update.
  useNewApplications(!active && !loading && !error, count => {
    if (count !== unread) refresh()
  }, false)

  async function logout() {
    try {
      await request('/api/becas/acceso', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ logout: true }) })
      window.location.reload()
    } catch (e) { setError(errorMessage(e)) }
  }

  function open(id: string) {
    setSelected(id)
    setMessage('')
    setError('')
    window.scrollTo(0, 0)
  }

  return (
    <div className={s.page}>
      <header className={s.bar}>
        <div className={s.wrap}>
          {!local && <a href="/dashboard/admin" className={s.home}><ArrowLeft size={16}/> Administración</a>}
          <div className={s.brand}><Award size={23}/> WeLearn <span>· Becas</span></div>
          <span className={s.access}><LockKeyhole size={14}/>{local ? 'Prueba local' : 'Acceso privado'}</span>
          {local && <button className={s.logout} onClick={logout} aria-label="Cerrar sesión local"><LogOut size={16}/><span>Cerrar sesión local</span></button>}
        </div>
      </header>
      <main className={s.wrap}>
        {error && <p className={s.error} role="alert">{error}</p>}
        {active ? (
          <Detail key={active.id} entry={active} back={() => open('')}
            onSave={next => setEntries(current => current.map(item => item.id === next.id ? next : item))}
            onRemove={() => {
              setEntries(current => current.filter(item => item.id !== active.id))
              open('')
              setMessage('Se eliminó el expediente ' + reference(active.id) + '.')
            }}
          />
        ) : (
          <>
            <div className={s.heading}>
              <div>
                <p className={s.kicker}>Administración · Becas escolares</p>
                <h1>Postulaciones</h1>
                <p>{local ? 'Solo datos ficticios. Los avisos se quedan en esta bandeja.' : 'Solo David puede revisar las solicitudes y sus documentos.'}</p>
              </div>
              <div className={s.tools}>
                <a className={s.secondary} href="/becas/revision?evaluacion=1">
                  <BookOpenCheck size={16}/> Evaluar continuidad
                </a>
                <button className={s.secondary} onClick={() => refresh()} disabled={loading}>
                  <RefreshCw size={16}/>{loading ? 'Actualizando…' : 'Actualizar'}
                </button>
              </div>
            </div>
            {message && <p className={s.success} role="status">{message}</p>}
            <section className={s.inbox} aria-label="Bandeja de postulaciones" aria-busy={loading}>
              <div className={s.filters}>
                <button className={s.bell} aria-pressed={filter === 'Nueva'} onClick={() => {
                  resetFilters()
                  if (filter !== 'Nueva') setFilter('Nueva')
                }}>
                  <Bell size={16}/><span aria-live="polite">{unread} {unread === 1 ? 'nueva' : 'nuevas'}</span>
                </button>
                <label className={s.search}><Search size={16}/>
                  <input type="search" autoComplete="off" spellCheck={false} aria-label="Buscar por nombre, código, lugar, colegio o programa" placeholder="Nombre, código, lugar, colegio o programa" value={search} onChange={e => setSearch(e.target.value)} />
                </label>
                <select aria-label="Filtrar por estado" value={filter} onChange={e => setFilter(e.target.value)}>
                  <option value="">Todos los estados</option>
                  {REVIEW_STATUSES.map(status => <option key={status}>{status}</option>)}
                </select>
                <select aria-label="Filtrar por idioma" value={language} onChange={e => setLanguage(e.target.value)}>
                  <option value="">Todos los idiomas</option>
                  {LANGUAGES.map(item => <option key={item}>{item}</option>)}
                </select>
                <select aria-label="Filtrar por modalidad" value={modality} onChange={e => setModality(e.target.value)}>
                  <option value="">Todas las modalidades</option>
                  {MODALITIES.map(item => <option key={item}>{item}</option>)}
                  {entries.some(item => !item.fields.modality) && <option>{noModality}</option>}
                </select>
              </div>
              {visible.length ? (
                <>
                  <div className={s.labels} aria-hidden="true">
                    <span>Estudiante</span><span>Procedencia</span><span>Programa y modalidad</span><span>Recibida</span><span>Estado</span>
                  </div>
                  {visible.map(({ id, fields, createdAt, status, privacyClaim }) => (
                    <button key={id} className={s.row} disabled={loading} onClick={() => open(id)}>
                      <span><strong>{fields.studentName}</strong><small>{reference(id)} · Grado {fields.grade}°</small>
                        {privacyClaim && <small className={s.claim}>Reclamo en trámite</small>}
                      </span>
                      <span>{fields.municipality}<small>{fields.department}</small></span>
                      <span>{fields.pathway}<small>{fields.modality || noModality}</small></span>
                      <time dateTime={createdAt}>{dateTime.format(new Date(createdAt))}</time>
                      <Status value={status} />
                      <ChevronRight size={18} />
                    </button>
                  ))}
                  <div className={s.total} role="status">{visible.length} de {entries.length} {entries.length === 1 ? 'postulación' : 'postulaciones'} · Hora de Colombia</div>
                </>
              ) : (
                <div className={s.empty} role="status">
                  <Inbox size={35}/>
                  <h2>{loading ? 'Consultando la bandeja…' : error ? 'Bandeja no disponible' : entries.length ? 'No hay coincidencias' : 'Aún no hay postulaciones'}</h2>
                  {entries.length ? <button className={s.link} onClick={resetFilters}>Quitar filtros</button>
                    : !loading && !error && <p>Cuando una familia complete el formulario, verás su solicitud aquí.</p>}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  )
}
