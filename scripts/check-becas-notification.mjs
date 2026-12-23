// No automatic sends. A test UUID belongs to ONE authorized attempt, separate from all application IDs.
import { checkNoticeDelivery, sendTestNotice } from '../src/lib/becas/store-notify.server.ts'

const [action, target, testId] = process.argv.slice(2)
try {
  if (action === '--send-test-to' && target && testId && process.argv.length === 5) {
    const id = await sendTestNotice(target, testId)
    console.log('Resend aceptó la prueba ' + testId.slice(0, 8).toUpperCase() + '. Falta comprobar la entrega.')
    console.log('--status ' + id)
  } else if (action === '--status' && target && process.argv.length === 4) {
    console.log(await checkNoticeDelivery(target))
  } else {
    console.log('Usa --status <ID de Resend> o --send-test-to <buzón autorizado> <UUID v4 de la prueba>.')
    process.exitCode = 2
  }
} catch (error) {
  console.error(/^beca_[a-z_0-9]+$/.test(error?.message) ? error.message : 'No se pudo confirmar la operación.')
  process.exitCode = 1
}
