'use client'

import { useState } from 'react'
import { ArrowLeft, Award, BookOpenCheck, Download, LockKeyhole, RotateCcw } from 'lucide-react'
import { LEGAL_VERSION } from '@/lib/becas/legal'
import {
  CRITERIA,
  INPUTS,
  MIN_ATTENDANCE,
  MIN_SCORE,
  RECOVERY,
  comparePeriods,
  evaluatePeriod,
  type Criterion,
  type InputKey,
  type PeriodInputs,
  type PeriodResult,
} from '@/lib/becas/progress'
import s from './ReviewPanel.module.css'
import e from './EvaluationPanel.module.css'

const labels = {
  invalid: 'Revisa las cifras',
  incomplete: 'Datos pendientes',
  recovery: 'Recuperación pendiente',
  support: 'Necesita apoyo',
  met: 'Cumple los mínimos',
}
const attendanceKeys = ['taught', 'attended', 'excused'] as const
const gradeKeys = ['oral', 'written', 'task1', 'task2'] as const
const related = {
  taught: 'madeUp',
  attended: 'madeUp',
  excused: 'madeUp',
  oral: 'oralRetry',
  written: 'writtenRetry',
  task1: 'classRetry',
  task2: 'classRetry',
} as const
const number = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 4 })
const minimum = (key: Criterion) => (key === 'attendance' ? MIN_ATTENDANCE : MIN_SCORE)
const score = (key: Criterion, value: number) => number.format(value) + (key === 'attendance' ? ' %' : '/100')
const example: PeriodInputs = {
  taught: '11',
  attended: '8',
  excused: '1',
  madeUp: '1',
  oral: '76',
  oralRetry: '84',
  written: '88',
  task1: '78',
  task2: '82',
}

function Period({
  title,
  input,
  setInput,
  result,
}: {
  title: string
  input: PeriodInputs
  setInput: (values: PeriodInputs) => void
  result: PeriodResult
}) {
  const initial = evaluatePeriod({
    taught: input.taught,
    attended: input.attended,
    excused: input.excused,
    oral: input.oral,
    written: input.written,
    task1: input.task1,
    task2: input.task2,
  })
  function field(key: InputKey) {
    return (
      <label key={key}>
        {INPUTS[key]}
        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          placeholder="—"
          value={input[key] ?? ''}
          onChange={(event) => {
            const value = event.currentTarget.value
            if (value === input[key]) return
            const next = { ...input, [key]: value }
            if (key in related) delete next[related[key as keyof typeof related]]
            setInput(next)
          }}
        />
      </label>
    )
  }

  return (
    <fieldset className={s.card + ' ' + e.period}>
      <legend className={e.sr}>{title}</legend>
      <div className={s.between}>
        <h2>{title}</h2>
        <span className={e.badge} data-result={result.status}>
          {labels[result.status]}
        </span>
      </div>
      <h3>Asistencia · mínimo {MIN_ATTENDANCE} %</h3>
      <p>
        Excluye las clases canceladas. Registra las reposiciones aparte. Escribe 0 si no hubo ausencias
        justificadas.
      </p>
      <div className={e.attendance}>{attendanceKeys.map(field)}</div>
      <h3>Calificaciones · mínimo {MIN_SCORE}/100 por componente</h3>
      <p>
        Usa enteros de 0 a 100. El promedio de las dos actividades da la nota de clase. Deja en blanco las
        pruebas pendientes.
      </p>
      <div className={e.grades}>{gradeKeys.map(field)}</div>
      {initial.below.length > 0 && (
        <div className={e.retry}>
          <h3>Recuperación y reposición</h3>
          <p>
            Completa solo después del apoyo. Se conserva la mejor nota. Si terminó el plazo sin reposiciones,
            indica 0 en faltas repuestas.
          </p>
          <div className={e.grades}>{initial.below.map((key) => field(RECOVERY[key]))}</div>
        </div>
      )}
      {result.error && (
        <p className={s.error} role="alert">
          {result.error}
        </p>
      )}
      {!result.error && input.taught && Number(input.taught) === Number(input.excused) && (
        <p>Faltan clases computables. Todavía no se puede valorar la asistencia.</p>
      )}
      {result.metrics.length > 0 && (
        <dl className={e.results}>
          {result.metrics.map(({ key, base, value, met, pending }) => (
            <div key={key}>
              <dt>{CRITERIA[key]}</dt>
              <dd>
                {base !== value && <span>{score(key, base)} → </span>}
                <strong>{score(key, value)}</strong>
                <span className={e.badge} data-result={met ? 'met' : 'support'}>
                  {met ? 'Cumple' : pending ? 'Pendiente' : 'Bajo el mínimo'}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      )}
    </fieldset>
  )
}

function periodText(title: string, input: PeriodInputs, result: PeriodResult) {
  return [
    title + ' · ' + labels[result.status],
    ...(Object.keys(INPUTS) as InputKey[])
      .filter((key) => input[key] !== undefined && input[key] !== '')
      .map((key) => INPUTS[key] + ' = ' + input[key]),
    ...result.metrics.map(
      ({ key, value, met }) =>
        CRITERIA[key] +
        ' · ' +
        score(key, value) +
        ' · mínimo ' +
        score(key, minimum(key)) +
        (met ? ' · Cumple' : ' · Bajo el mínimo'),
    ),
  ].join('\n')
}

export default function EvaluationPanel({ local }: { local: boolean }) {
  const [current, setCurrent] = useState<PeriodInputs>({})
  const [previous, setPrevious] = useState<PeriodInputs>({})
  const [compare, setCompare] = useState(false)
  const now = evaluatePeriod(current)
  const before = compare ? evaluatePeriod(previous) : undefined
  const repeated = comparePeriods(now, before)
  const ready = [now, ...(before ? [before] : [])].every((r) => r.status === 'met' || r.status === 'support')
  const populated = Object.values(current).some(Boolean) || Object.values(previous).some(Boolean)
  const message = [now, before].some((r) => r?.status === 'invalid')
    ? 'Corrige los valores señalados antes de interpretar el resultado.'
    : [now, before].some((r) => r?.status === 'incomplete')
      ? 'Completa las clases y las notas de cada período. Ningún campo en blanco se cuenta como cero.'
      : !ready
        ? 'Hay recuperaciones o reposiciones pendientes. Acuerda las fechas y el apoyo con la familia.'
        : now.status === 'met'
          ? 'El estudiante cumple los cuatro mínimos del período actual. La renovación depende también de la convocatoria y los cupos.'
          : repeated.length
            ? 'El mismo criterio siguió bajo el mínimo en ambos períodos (' +
              repeated.map((k) => CRITERIA[k]).join(', ') +
              '). Verifica las evidencias, las oportunidades de mejora y la versión del estudiante y su familia antes de decidir.'
            : 'Refuerza las áreas pendientes. Estos datos no acreditan la misma dificultad en dos períodos consecutivos.'

  function download() {
    if (!ready) return
    const report = [
      'Idiomas WeLearn · Seguimiento de becas · ' + LEGAL_VERSION,
      local ? 'Simulación con datos ficticios' : 'Resumen de cálculo sin identificación',
      ...(before ? [periodText('Período anterior', previous, before)] : []),
      periodText('Período actual', current, now),
      message,
      'Este resumen no prueba las actividades realizadas ni decide la continuidad de la beca.',
    ].join('\n\n')
    const url = URL.createObjectURL(new Blob([report], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'WeLearn-resumen-evaluacion.txt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className={s.page}>
      <header className={s.bar}>
        <div className={s.wrap}>
          <div className={s.brand}>
            <Award size={23} /> WeLearn <span>· Becas</span>
          </div>
          <span className={s.access}>
            <LockKeyhole size={14} />
            {local ? 'Prueba local' : 'Acceso privado'}
          </span>
        </div>
      </header>
      <main className={s.wrap}>
        <a href="/becas/revision" className={s.back}>
          <ArrowLeft size={16} /> Volver a postulaciones
        </a>
        <div className={s.heading}>
          <div>
            <p className={s.kicker}>Seguimiento académico</p>
            <h1>Evaluar continuidad</h1>
            <p>
              {local && 'Usa solo datos ficticios. '}El cálculo se hace en esta pestaña. No se guarda en la
              postulación ni se envía a nadie.
            </p>
          </div>
          <div className={s.tools}>
            {local && !populated && (
              <button className={s.secondary} onClick={() => setCurrent(example)}>
                Cargar ejemplo
              </button>
            )}
            <button
              className={s.secondary}
              disabled={!populated && !compare}
              onClick={() => {
                setCurrent({})
                setPrevious({})
                setCompare(false)
              }}
            >
              <RotateCcw size={16} /> Limpiar datos
            </button>
          </div>
        </div>
        <div className={s.columns}>
          <div className={s.stack}>
            <Period title="Período actual" input={current} setInput={setCurrent} result={now} />
            <button className={s.secondary} aria-expanded={compare} onClick={() => setCompare(!compare)}>
              {compare ? 'Evaluar solo el período actual' : 'Comparar con el período anterior'}
            </button>
            {before && (
              <Period title="Período anterior" input={previous} setInput={setPrevious} result={before} />
            )}
          </div>
          <aside className={e.sidebar}>
            <section className={s.card} aria-live="polite">
              <h2>{repeated.length ? 'Revisión individual' : 'Siguiente paso'}</h2>
              <p>{message}</p>
              <button className={s.primary} onClick={download} disabled={!ready}>
                <Download size={16} /> Descargar resumen
              </button>
              <small>Archivo de texto sin nombres. Ninguna nota cambia la beca automáticamente.</small>
            </section>
            <div className={s.card}>
              <h2>Cómo calificar</h2>
              <p>Oral y escrita · 50 puntos por comprensión y 50 por expresión en cada prueba.</p>
              <p>
                En cada actividad de clase · 40 por la tarea, 40 por el uso del idioma y 20 por la revisión
                después de recibir comentarios.
              </p>
              <p>
                Utiliza las rúbricas anunciadas para el ciclo. La conducta y el diagnóstico inicial se tratan
                aparte.
              </p>
              <a
                className={s.link}
                href="/becas/condiciones#evaluacion"
                target="_blank"
                rel="noopener noreferrer"
              >
                <BookOpenCheck size={16} /> Leer las condiciones
              </a>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
