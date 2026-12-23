import { FIELDS, LIMITS, OPTIONS, type ApplicationFields } from './types.ts'

export class InvalidApplication extends Error {}
export function validateFields(data: unknown): ApplicationFields {
  if (!data || typeof data !== 'object' || Array.isArray(data))
    throw new InvalidApplication('Faltan los datos de la solicitud.')
  const record = data as Record<string, unknown>
  const fields = {} as ApplicationFields
  for (const key of Object.keys(FIELDS) as (keyof ApplicationFields)[]) {
    const raw = record[key]
    const value = typeof raw === 'string' ? raw.trim() : ''
    const max = (LIMITS as Record<string, number>)[key] ?? 90
    const options = (OPTIONS as Record<string, readonly string[]>)[key]
    const min = options ? 1 : ['project', 'motivation', 'english'].includes(key) ? 10 : 2
    const label = FIELDS[key]
    if (
      (!['phone', 'email'].includes(key) && value.length < min) ||
      value.length > max ||
      (options && !options.includes(value)) ||
      value.includes(String.fromCharCode(0))
    ) {
      throw new InvalidApplication('Revisa el campo «' + label + '».')
    }
    fields[key] = value
  }
  if (!fields.email && !fields.phone)
    throw new InvalidApplication('Escribe un correo o teléfono del representante.')
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    throw new InvalidApplication('Revisa el correo del representante.')
  if (fields.phone && !/^(?:\+?57)?\d{10}$/.test(fields.phone.replace(/[\s()-]/g, '')))
    throw new InvalidApplication('El teléfono debe tener 10 dígitos. Puedes incluir +57.')
  return fields
}
