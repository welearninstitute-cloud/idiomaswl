// Inspection only. Inherit server variables without loading files, printing
// secrets, making network requests, opening intake, or sending mail.
import { intake, intakeChecks } from '../src/lib/becas/config.server.ts'
import { LEGAL_VERSION } from '../src/lib/becas/legal.ts'

const labels = {
  storage: 'Entorno de producción y configuración de Supabase',
  encryption: 'Formato de la clave privada de expedientes',
  reviewer: 'Identificador de la cuenta de revisión',
  notice: 'Remitente, buzón interno y clave de envío',
  maintenance: 'Configuración de la tarea programada',
  policy: 'Versión aprobada y fecha de vigencia',
  window: 'Fechas de postulación posteriores o iguales a la vigencia',
}
const { checks } = intakeChecks()
const current = intake()
console.log('Becas WeLearn · ' + LEGAL_VERSION)
console.log('Inspección de formato. No verifica credenciales, permisos ni servicios externos.')
for (const [name,ok] of Object.entries(checks)) console.log((ok ? '✓ ' : '· Pendiente · ') + labels[name])
console.log(current.local ? 'Simulación en este equipo. No se envían correos.'
  : current.open ? 'Recepción habilitada por la configuración.' : 'Recepción cerrada.')
if (!Object.values(checks).every(Boolean)) process.exitCode = 1
