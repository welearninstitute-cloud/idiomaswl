export const REVIEW_STATUSES = [
  'Nueva',
  'En revisión',
  'Falta información',
  'Preseleccionada',
  'Cerrada',
] as const
export type ReviewStatus = (typeof REVIEW_STATUSES)[number]

export const DEPARTMENTS = [
  'Amazonas',
  'Antioquia',
  'Arauca',
  'Atlántico',
  'Bogotá D.C.',
  'Bolívar',
  'Boyacá',
  'Caldas',
  'Caquetá',
  'Casanare',
  'Cauca',
  'Cesar',
  'Chocó',
  'Córdoba',
  'Cundinamarca',
  'Guainía',
  'Guaviare',
  'Huila',
  'La Guajira',
  'Magdalena',
  'Meta',
  'Nariño',
  'Norte de Santander',
  'Putumayo',
  'Quindío',
  'Risaralda',
  'San Andrés, Providencia y Santa Catalina',
  'Santander',
  'Sucre',
  'Tolima',
  'Valle del Cauca',
  'Vaupés',
  'Vichada',
] as const
export const GRADES = Array.from({ length: 11 }, (_, i) => String(i + 1))
const OTHER_LANGUAGES = [
  'Francés',
  'Alemán',
  'Italiano',
  'Portugués',
  'Coreano',
  'Japonés',
  'Ruso',
  'Español para extranjeros',
] as const
export const LANGUAGES = ['Inglés', ...OTHER_LANGUAGES] as const
export const PATHWAYS = [
  'Inglés general',
  'Inglés y programación de videojuegos',
  'Inglés y ajedrez',
  ...OTHER_LANGUAGES,
] as const
export const languageForPathway = (pathway: string) => pathway.startsWith('Inglés ') ? 'Inglés' : pathway
export const MODALITIES = [
  'Virtual en Colombia',
  'Presencial en Bucaramanga',
  'Cualquiera de las dos',
] as const
export const PERFORMANCES = ['Alto', 'Superior'] as const
export const RELATIONSHIPS = ['Madre', 'Padre', 'Otro representante legal'] as const
export const STRATA = ['1', '2', '3'] as const
export const FIELDS = {
  guardianName: 'Nombre del representante legal',
  relationship: 'Relación con el estudiante',
  email: 'Correo del representante',
  phone: 'Teléfono del representante',
  studentName: 'Nombre del estudiante',
  grade: 'Grado',
  school: 'Institución educativa',
  department: 'Departamento o distrito',
  municipality: 'Municipio o distrito',
  stratum: 'Estrato de la vivienda',
  performance: 'Desempeño general',
  pathway: 'Idioma o programa',
  modality: 'Modalidad preferida',
  // Preserve the original key for applications submitted under the previous notice.
  english: 'Esfuerzo en el aprendizaje de idiomas',
  project: 'Iniciativa del estudiante',
  motivation: 'Meta con el idioma',
} as const
export type ApplicationFields = Record<keyof typeof FIELDS, string>
export const OPTIONS = {
  relationship: RELATIONSHIPS,
  department: DEPARTMENTS,
  grade: GRADES,
  stratum: STRATA,
  performance: PERFORMANCES,
  pathway: PATHWAYS,
  modality: MODALITIES,
} as const
export const LIMITS = {
  guardianName: 100,
  email: 160,
  phone: 20,
  studentName: 100,
  school: 140,
  municipality: 80,
  english: 450,
  project: 800,
  motivation: 500,
} as const
export const MAX_FILE_BYTES = 4_000_000
export const DOCUMENTS = {
  residencia: 'Residencia y estrato',
  boletin1: 'Boletín o constancia de notas',
  boletin2: 'Segundo boletín',
} as const
export const MIMES = ['image/jpeg', 'image/png', 'application/pdf'] as const
export type DocumentMeta = { key: string; mime: string; size: number; label: string }
export type Upload = DocumentMeta & { bytes: Buffer }
export type PrivacyClaim = { receivedOn: string; reason: string }
export type Application = {
  id: string
  createdAt: string
  expiresAt: string
  status: ReviewStatus
  notes: string
  notification: 'local' | 'pending' | 'sent' | 'delivered' | 'bounced' | 'failed' | 'complained'
  // Older applications did not ask for a modality. New submissions always require it.
  fields: Omit<ApplicationFields, 'modality'> & { modality?: string }
  // Applications filed before the student was included in the snapshot keep their original evidence.
  authorization?: { studentName?: string; guardianName: string; relationship: string; policyDigest: string; policyCopy?: string }
  identityVerifiedAt?: string
  privacyClaim?: PrivacyClaim
  consentVersion: string
  consents: string[]
  documents: DocumentMeta[]
}
export type ReviewChange = {
  status: ReviewStatus
  notes: string
  fields?: ApplicationFields
  sameIdentityConfirmed?: boolean
  // Omit to preserve the current marker. An explicit null resolves it.
  privacyClaim?: PrivacyClaim | null
}
export const reference = (id: string) => 'WL-' + id.slice(0, 8).toUpperCase()
