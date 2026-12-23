import type { Application, ApplicationFields, PrivacyClaim } from './types.ts'
import { InvalidApplication } from './validate.ts'

export const identityFields = ['guardianName', 'relationship', 'studentName'] as const

export function changesIdentity(current: Application['fields'], next: ApplicationFields) {
  return identityFields.some(key => current[key] !== next[key])
}

// Date inputs use calendar days in Colombia regardless of the reviewer's location.
const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Bogota' })
export const colombiaDay = (time: number) => day.format(time)
export const reasonLimit = 200

export function validatePrivacyClaim(claim: PrivacyClaim, createdAt: string): PrivacyClaim {
  const { receivedOn, reason } = claim
  if (typeof receivedOn !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(receivedOn) ||
      !Number.isFinite(Date.parse(receivedOn)) || new Date(receivedOn).toISOString().slice(0, 10) !== receivedOn ||
      receivedOn < colombiaDay(Date.parse(createdAt)) || receivedOn > colombiaDay(Date.now())) {
    throw new InvalidApplication('Indica una fecha válida entre la recepción de la postulación y hoy.')
  }
  if (typeof reason !== 'string' || !reason.trim() || reason.length > reasonLimit || reason.includes(String.fromCharCode(0))) {
    throw new InvalidApplication('Indica el motivo del reclamo en un máximo de ' + reasonLimit + ' caracteres.')
  }
  return { receivedOn, reason: reason.trim() }
}

// An open tab can live longer than the record. A 90-day timeout would overflow a browser timer.
export function nextExpiry(entries: Pick<Application, 'expiresAt'>[], now = Date.now()) {
  const next = entries.reduce((value, entry) => Math.min(value, Date.parse(entry.expiresAt)), Infinity)
  return Number.isFinite(next) ? Math.max(0, Math.min(next - now, 2_147_483_647)) : 0
}
