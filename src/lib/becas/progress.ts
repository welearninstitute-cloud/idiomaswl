// Approved thresholds for this call only. A change to the criteria requires a new version of the terms.
export const MIN_ATTENDANCE = 90
export const MIN_SCORE = 80

export const CRITERIA = {
  attendance: 'Asistencia',
  oral: 'Prueba oral',
  written: 'Prueba escrita',
  classwork: 'Trabajo en clase',
} as const

export const INPUTS = {
  taught: 'Clases dictadas',
  attended: 'Clases asistidas',
  excused: 'Ausencias justificadas',
  oral: 'Prueba oral',
  written: 'Prueba escrita',
  task1: 'Actividad 1',
  task2: 'Actividad 2',
  madeUp: 'Faltas repuestas',
  oralRetry: 'Recuperación oral',
  writtenRetry: 'Recuperación escrita',
  classRetry: 'Recuperación de clase',
} as const
export const RECOVERY = {
  attendance: 'madeUp',
  oral: 'oralRetry',
  written: 'writtenRetry',
  classwork: 'classRetry',
} as const

export type Criterion = keyof typeof CRITERIA
export type InputKey = keyof typeof INPUTS
export type PeriodInputs = Partial<Record<InputKey, string>>
type Status = 'invalid' | 'incomplete' | 'recovery' | 'support' | 'met'
type Metric = { key: Criterion; base: number; value: number; met: boolean; pending: boolean }
export type PeriodResult = {
  status: Status
  error?: string
  metrics: Metric[]
  below: Criterion[]
}

function unavailable(error?: string): PeriodResult {
  return { status: error ? 'invalid' : 'incomplete', error, metrics: [], below: [] }
}

// Raw counts and integer grades only. Empty fields are always pending, never a zero.
export function evaluatePeriod(input: PeriodInputs): PeriodResult {
  const n: Partial<Record<InputKey, number>> = {}
  for (const key of Object.keys(INPUTS) as InputKey[]) {
    const raw = input[key]?.trim()
    if (!raw) continue
    const count = ['taught', 'attended', 'excused', 'madeUp'].includes(key)
    const max = count ? 9999 : 100
    if (!/^\d+$/.test(raw) || Number(raw) > max)
      return unavailable(INPUTS[key] + ' debe ser un número entero de 0 a ' + max + '.')
    n[key] = Number(raw)
  }

  const { taught, attended, excused, madeUp, oral, written, task1, task2 } = n
  if (taught == null || attended == null || excused == null) return unavailable()
  if (attended + excused > taught)
    return unavailable('Las asistencias y las ausencias justificadas superan las clases dictadas.')
  const due = taught - excused
  if ((madeUp ?? 0) > due - attended)
    return unavailable('Solo puedes reponer las clases pendientes, sin contar dos veces la misma sesión.')
  if (!due || oral == null || written == null || task1 == null || task2 == null) return unavailable()

  const counted = attended + (madeUp ?? 0)
  const attendance: Metric = {
    key: 'attendance',
    base: (100 * attended) / due,
    value: (100 * counted) / due,
    met: 100 * counted >= MIN_ATTENDANCE * due,
    pending: 100 * attended < MIN_ATTENDANCE * due && madeUp == null,
  }
  function grade(key: Exclude<Criterion, 'attendance'>, base: number): Metric {
    const retry = n[RECOVERY[key]]
    const value = base < MIN_SCORE && retry != null ? Math.max(retry, base) : base
    return { key, base, value, met: value >= MIN_SCORE, pending: base < MIN_SCORE && retry == null }
  }

  const metrics = [
    attendance,
    grade('oral', oral),
    grade('written', written),
    grade('classwork', (task1 + task2) / 2),
  ]
  const below = metrics.filter((m) => !m.met).map((m) => m.key)
  return {
    metrics,
    below,
    status: metrics.some((m) => m.pending) ? 'recovery' : below.length ? 'support' : 'met',
  }
}

// Identify repeated shortfalls only. A person still needs to verify dates, support and evidence.
export function comparePeriods(current: PeriodResult, previous?: PeriodResult): Criterion[] {
  if (current.status !== 'support' || previous?.status !== 'support') return []
  return current.below.filter((key) => previous.below.includes(key))
}
