import { SEDE } from '@/components/hub/localBusiness'
import { LANGUAGES } from './types'
import { MIN_ATTENDANCE, MIN_SCORE } from './progress'

export const TITLE = 'Becas de idiomas para escolares en Colombia | WeLearn'
export const DESCRIPTION =
  'Becas completas por mérito y necesidad económica para escolares de estratos 1, 2 y 3. Nueve idiomas en línea en Colombia o presenciales en Bucaramanga.'
export const URL_BECA = 'https://www.idiomaswl.com/becas/escolares'
export const PICTURE = {
  url: '/images/kids/kids-programacion-videojuego.jpg',
  width: 1672,
  height: 941,
  alt: 'Dos estudiantes prueban un videojuego que están programando en un computador.',
}
const list = new Intl.ListFormat('es-CO', { type: 'disjunction' })
const languages = LANGUAGES.map((language) => language.toLowerCase())
export const REQUIREMENTS = [
  [
    'Estudiar en Colombia',
    'Ser menor de 18 años y estar matriculado entre 1.º y 11.º. Puedes participar desde una ciudad, un pueblo o una vereda.',
  ],
  [
    'Necesitar apoyo económico',
    'Vivir en una vivienda de estrato 1, 2 o 3. Tu representante legal debe confirmar la residencia y que tu familia necesita apoyo para cubrir el curso.',
  ],
  [
    'Tener muy buenas notas',
    'Acreditar desempeño general Alto o Superior en los dos últimos períodos, según la escala de tu colegio. También valoramos tu constancia al aprender idiomas.',
  ],
  [
    'Mostrar iniciativa',
    'Cuéntanos algo que intentaste en el colegio o por tu cuenta, qué hiciste cuando se complicó y cómo usarías el idioma. Puedes estar empezando.',
  ],
]
export const COVERAGE =
  'Postularse es gratis. La beca cubre el 100 % del ciclo otorgado. No pagas inscripción, matrícula, diagnóstico, clases con tutor, materiales digitales ni acceso a plataformas obligatorias. No incluye dinero, transporte, equipos ni internet.'
export const AVAILABILITY =
  `Puedes solicitar una beca de ${list.format(languages)}. Hay clases virtuales en toda Colombia y presenciales en Bucaramanga. Los cupos dependen del idioma, la modalidad, los tutores y los horarios disponibles.`
export const SELECTION =
  'Valoramos tus notas, tu esfuerzo por aprender idiomas, tu iniciativa y la necesidad de apoyo económico. Cumplir los requisitos no garantiza un cupo.'
export const CONTINUITY =
  `Cada período requiere al menos un ${MIN_ATTENDANCE} % de asistencia y ${MIN_SCORE}/100 por separado en la prueba oral, la escrita y el trabajo en clase. Hay oportunidad de recuperación. No hay renovación automática.`
export const CYCLE =
  'La duración del ciclo depende de la disponibilidad de tutores y horarios. Antes de aceptar, el representante recibirá por escrito las fechas, el horario, la cantidad y duración de las clases y si habrá constancia de asistencia. La familia puede aceptar o declinar la propuesta sin costo.'
export const TERMS = [COVERAGE, AVAILABILITY, CYCLE, SELECTION, CONTINUITY]

export const DECISION_RULES = [
  [
    'Alcance de las clases',
    'La beca cubre las clases particulares con tutor descritas en la propuesta aceptada. No otorga un título ni un certificado de aptitud ocupacional. La familia no tiene que comprar cursos ni contratar servicios de pago para participar.',
  ],
  [
    'Asignación y renovación',
    'José David Duarte Silva aplica los mismos criterios a todas las familias, sin dar prioridad por ubicación ni por orden de llegada. Puede pedir aclaraciones y dejar cupos sin asignar si no se acreditan los requisitos. La asignación se confirma por escrito al representante legal y cubre solo el ciclo indicado. Para optar a otro se requiere cumplir los mínimos del último período tras la recuperación y que haya convocatoria y cupos.',
  ],
  [
    'Pausa o cierre del programa',
    'WeLearn decide si abre nuevas convocatorias. Si faltan tutores o recursos, o hay riesgos de seguridad, puede pausar o cerrar nuevas admisiones. Informará sobre las solicitudes pendientes. Esta decisión respeta las becas ya otorgadas. Si un imprevisto obliga a interrumpir clases, avisará a las familias y propondrá una reprogramación o alternativa sin costo. La pausa no cancela la beca ni reduce su cobertura.',
  ],
  [
    'Asistencia para continuar',
    'La asistencia se calcula sobre las clases dictadas, excluyendo cancelaciones y ausencias justificadas. Cada reposición cubre una sola falta. Sin clases computables, el resultado queda pendiente. La familia puede aclarar dificultades de conectividad, salud o cuidado.',
  ],
  [
    'Cómo se califican las actividades',
    'Las pruebas oral y escrita asignan 50 puntos a la comprensión y 50 a la expresión. El trabajo en clase es el promedio de dos actividades prácticas. Cada una asigna 40 puntos a resolver la tarea, 40 al uso del idioma y 20 a la revisión del trabajo. Se usan notas enteras y el promedio se compara sin redondear. Solo se evalúa el aprendizaje.',
  ],
  [
    'Apoyo y recuperación',
    'La familia conocerá las fechas y criterios antes del ciclo, con actividades adaptadas a la edad, las necesidades y el nivel del estudiante. No se cambiarán las reglas retroactivamente. Si falta un mínimo, habrá apoyo y una recuperación equivalente por componente o reposición de clases, sin costo. Se conservará la mejor nota. Una prueba pendiente se reprograma y no cuenta como cero.',
  ],
  [
    'Cuándo se revisa la continuidad',
    'Por notas o ausencias reiteradas sin justificación, solo se considerará una suspensión o retiro si el mismo criterio sigue bajo el mínimo en dos períodos consecutivos tras el apoyo y la recuperación en ambos. También puede revisarse la beca por falsedad comprobada en datos decisivos para obtenerla, acoso, amenazas o agresiones graves. No hay retiro automático.',
  ],
  [
    'Decisión y revisión',
    'Antes de suspender o retirar una beca, David explicará los hechos y las pruebas a la familia, resguardando a terceros. Escuchará al estudiante y dará un plazo razonable para responder, aportar pruebas y corregir errores. Ante riesgo inmediato podrá apartarlo temporalmente, avisando al representante y revisando la medida sin demora. Comunicará por escrito la decisión proporcional, su motivo y la duración o fecha de revisión si es temporal.',
  ],
  [
    'Consultas de las familias',
    'Para consultar una postulación o pedir que se revise una calificación o decisión, escribe a info@idiomaswl.com sin adjuntar documentos. Aceptar estas condiciones no implica renunciar a derechos ni limita el acceso a las autoridades competentes.',
  ],
] as const

export const FAQ = [
  {
    question: '¿Cómo puedo estudiar inglés gratis en Colombia si estoy en el colegio?',
    answer:
      'Las becas de inglés son para menores de 18 años de estratos 1, 2 y 3 que necesitan apoyo y tienen desempeño Alto o Superior. Durante la convocatoria, tu representante legal puede postularte con el soporte de residencia y las notas de los dos últimos períodos. Si recibes la beca, puedes estudiar inglés general o inglés aplicado a la programación de videojuegos o al ajedrez.',
  },
  {
    question: '¿Qué otros idiomas puedo estudiar con una beca completa?',
    answer: `Puedes elegir ${list.format(languages.slice(1))}. Todos los idiomas tienen la misma cobertura y los mismos criterios de selección. Puedes empezar desde cero. La disponibilidad varía según el idioma y la modalidad.`,
  },
  {
    question: '¿Puedo participar desde cualquier parte de Colombia?',
    answer:
      'Sí. Las clases virtuales permiten estudiar desde cualquier municipio o vereda, por ejemplo en el Chocó o La Guajira, sin viajar. Necesitas conexión a internet y un dispositivo. Para programar se recomienda computador.',
  },
  {
    question: '¿Dónde son las clases presenciales en Bucaramanga?',
    answer: `En la sede de WeLearn, ${SEDE.streetAddress}, ${SEDE.addressLocality}. Elige «Presencial en Bucaramanga» al postularte. Si también puedes estudiar en línea, marca «Cualquiera de las dos». La asignación depende de los horarios y cupos disponibles.`,
  },
  {
    question: '¿Qué sirve como prueba del estrato si el recibo no está a mi nombre?',
    answer:
      'Puedes usar un recibo reciente de servicios públicos o una constancia oficial de estratificación de la vivienda habitual. Deben verse emisor, fecha, dirección y estrato. El representante confirma que el estudiante vive allí, aunque el titular del recibo sea otra persona. Oculta el nombre de otros titulares y cualquier información ajena a la solicitud.',
  },
  {
    question: '¿Qué pasa si el colegio usa una escala numérica?',
    answer:
      'Adjunta los dos últimos boletines con la equivalencia a la escala nacional. También puedes pedir una sola constancia verificable que indique matrícula, grado, períodos y desempeño. Puedes postularte aunque tu colegio no enseñe el idioma que elegiste.',
  },
  {
    question: '¿Cuánto dura la beca?',
    answer: CYCLE,
  },
  {
    question: '¿Cómo sé si me asignaron una beca?',
    answer:
      'Guarda la referencia que aparece al enviar el formulario. La asignación se confirma por escrito al representante legal, sin pedir pagos ni publicar nombres de estudiantes.',
  },
]
