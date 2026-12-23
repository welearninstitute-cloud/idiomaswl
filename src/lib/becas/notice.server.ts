import 'server-only'
import { createHash } from 'node:crypto'
import { policyStatus } from './config.server.ts'
import {
  CHILD_NOTICE,
  CONSENTS,
  LEGAL_SECTIONS,
  LEGAL_VERSION,
  PRIVACY_BRIEF,
  PRIVACY_CONTACT,
  PRIVACY_IDENTITY,
} from './legal.ts'
import { DECISION_RULES, REQUIREMENTS, TERMS } from './program.ts'

// Use the same strings as the family form. No applicant data belongs in this copy.
// Include the intake dates so that changing the window invalidates an older open form.
export function noticeFor(dates: string) {
  const policyCopy = [
    'WeLearn · Becas al mérito · ' + LEGAL_VERSION,
    dates,
    policyStatus(),
    'Para el estudiante',
    CHILD_NOTICE,
    'Requisitos y condiciones de la beca',
    ...REQUIREMENTS.map(([title, body]) => title + '. ' + body),
    ...TERMS,
    ...DECISION_RULES.flatMap(([title, body]) => [title, body]),
    'Aviso de privacidad',
    PRIVACY_IDENTITY,
    PRIVACY_CONTACT,
    PRIVACY_BRIEF,
    ...LEGAL_SECTIONS.flatMap(({ title, paragraphs }) => [title, ...paragraphs]),
    'Declaraciones del representante legal',
    ...CONSENTS.map(({ label }, i) => i + 1 + '. ' + label),
  ]
    .filter(Boolean)
    .join('\n\n')
  return { policyCopy, policyDigest: createHash('sha256').update(policyCopy).digest('hex') }
}
