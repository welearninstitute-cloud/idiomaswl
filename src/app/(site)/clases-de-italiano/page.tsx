import LanguageResourceLinks from '@/components/hub/LanguageResourceLinks';
import type { Metadata } from 'next';
import Link from 'next/link';
import FoundersBand from '@/components/hub/FoundersBand';
import { LanguageClassActions, LanguageClassReviews, LanguageClassStart } from '@/components/hub/LanguageClassCommerce';
import LocalBand from '@/components/hub/LocalBand';
import { localBusinessNode, davidNode, zhannaNode, courseInstances } from '@/components/hub/localBusiness';
import PracticeBand from '@/components/hub/PracticeBand';
import s from './page.module.css';

const WA = '573005004253';
const WA_GENERAL = encodeURIComponent('Hola, vi la página de clases de italiano en WeLearn. Quiero contarles mi objetivo y conocer la ruta, el tutor, la modalidad y el precio.');
const WA_CILS    = encodeURIComponent('Hola, quiero prepararme para el examen CILS o CELI con WeLearn. ¿Cuándo puedo empezar?');

export const metadata: Metadata = {
  title: 'Clases de italiano en Bucaramanga y online — CILS y CELI',
  description:
    'Clases de italiano en Bucaramanga y online. Prepara el B1 de ciudadanía italiana, CILS o CELI con tutor y plan según tu nivel.',
  keywords: [
    'clases de italiano Bucaramanga',
    'clases particulares de italiano Bucaramanga',
    'curso de italiano Bucaramanga',
    'profesor de italiano Bucaramanga',
    'italiano para ciudadanía italiana',
    'examen B1 italiano ciudadanía',
    'preparación CILS Colombia',
    'preparación CELI Colombia',
    'clases de italiano online Colombia',
    'aprender italiano desde cero',
    'consulado de Italia Bucaramanga',
    'WeLearn italiano',
  ],
  openGraph: {
    title: 'Clases de Italiano en Bucaramanga y Online — B1 de Ciudadanía',
    description:
      'Italiano presencial en Bucaramanga y online en toda Colombia. Preparación del B1 de ciudadanía, CILS y CELI con tutor asignado.',
    url: 'https://www.idiomaswl.com/clases-de-italiano',
  },
  alternates: { canonical: 'https://www.idiomaswl.com/clases-de-italiano' },
};

const faqJsonLd = (faqs: ReadonlyArray<{ q: string; a: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: a,
    },
  })),
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Course',
      name: 'Italiano con el método WeLearn',
      description: 'Aprende italiano desde cero hasta CILS/CELI C2. Preparación para ciudadanía italiana, estudios y trabajo en Italia.',
      provider: { '@type': 'Organization', name: 'Idiomas WeLearn', url: 'https://www.idiomaswl.com' },
      hasCourseInstance: courseInstances('Italiano', 'it'),
    },
    localBusinessNode(
      'Clases particulares de idiomas con sede en Bucaramanga y atención online para toda Colombia. Italiano con preparación CILS y CELI, incluida la ruta B1 para la ciudadanía italiana, además de inglés, francés, coreano, alemán y portugués.'
    ),
    davidNode(
      'Políglota activo en ocho idiomas. El italiano fue el segundo que aprendió, justo después del inglés, y es el que mejor demuestra cuánta ventaja da partir del español.'
    ),
    zhannaNode(
      'Co-fundadora y directora académica de WeLearn, formada en Francia e Inglaterra. Lidera el diseño curricular y la preparación de certificaciones oficiales de italiano.',
      ['es', 'en', 'fr']
    ),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://www.idiomaswl.com' },
        { '@type': 'ListItem', position: 2, name: 'Clases de Italiano', item: 'https://www.idiomaswl.com/clases-de-italiano' },
      ],
    },
  ],
};

const WHY_CARDS = [
  { icon: '🎯', title: 'Diagnóstico de pago', desc: 'Evaluamos tu nivel real, entendemos tu objetivo (ciudadanía, CILS, viaje o trabajo) y diseñamos tu plan personalizado.' },
  { icon: '🇮🇹', title: 'Tutor especializado', desc: 'Docentes con experiencia en CILS/CELI y en enseñanza del italiano a hispanohablantes.' },
  { icon: '🗣️', title: 'Énfasis en la fluidez', desc: 'Pronunciación, entonación y confianza para hablar desde la primera semana. El italiano se aprende hablando.' },
  { icon: '✅', title: 'Preparación CILS y CELI', desc: 'Practica con tareas del examen y del nivel que te piden. Tu tutor te ayuda a reconocer qué habilidad necesita más trabajo.' },
];

const LEVELS = [
  {
    tag: 'A1 – A2',
    title: 'Italiano básico',
    desc: 'Saludos, presentación, verbi del quotidiano, artículos, presente indicativo. Conversaciones de turismo y vida cotidiana. El A2 es el punto de despegue para viajes.',
    time: '3–5 meses',
  },
  {
    tag: 'B1 – B2',
    title: 'Italiano funcional',
    desc: 'Congiuntivo, condizionale y vocabulario laboral y cultural. Para practicar B1, busca CILS UNO o CELI 2. Para B2, CILS DUE o CELI 3.',
    time: '7–14 meses',
  },
  {
    tag: 'C1 – C2',
    title: 'Italiano avanzado',
    desc: 'Italiano académico, debates, escritura formal y análisis de textos en italiano. Para profesores, traductores y profesionales que trabajan directamente con Italia.',
    time: '14–22 meses',
  },
];

const EXAMS = [
  {
    name: 'CILS',
    range: 'A1 · A2 · UNO (B1) · DUE (B2) · TRE (C1) · QUATTRO (C2)',
    desc: 'La Universidad para Extranjeros de Siena expide la Certificazione di Italiano come Lingua Straniera. Para el CILS UNO B1 general, prepara las cinco habilidades.',
    skills: ['Ascolto', 'Lettura', 'Analisi', 'Scrittura', 'Parlato'],
  },
  {
    name: 'CELI',
    range: 'Impatto (A1) · 1 (A2) · 2 (B1) · 3 (B2) · 4 (C1) · 5 (C2)',
    desc: 'La Universidad para Extranjeros de Perugia expide el Certificato di Conoscenza della Lingua Italiana. Consulta el modelo del CELI general de tu nivel para conocer las tareas.',
    skills: ['Ascolto', 'Lettura', 'Scrittura', 'Parlato'],
  },
];

const FAQS = [
  { q: '¿Necesito saber italiano para empezar?', a: 'No. Empezamos desde A1 absoluto. El italiano es el idioma más cercano al español — progresarás más rápido de lo que esperas.' },
  { q: '¿Para qué sirve el CILS?', a: 'El CILS acredita tu nivel de italiano. Si lo necesitas para un programa de estudios o un trámite, confirma qué nivel y qué versión admite la institución que recibirá tu certificado.' },
  { q: '¿Qué nivel necesito para la ciudadanía italiana?', a: 'Para la ciudadanía por matrimonio, el Instituto Italiano de Cultura de Bogotá indica un mínimo B1. Consulta con la autoridad que lleva tu expediente los requisitos y las posibles excepciones para tu caso.' },
  { q: '¿Cuánto tiempo toma llegar al CILS B2?', a: 'Depende de tu nivel actual y de las horas que puedas dedicar cada semana. Empieza por resolver tareas del CILS DUE B2 y revisa con tu tutor en qué habilidades necesitas más tiempo.' },
  { q: '¿Cuál es la diferencia entre CILS y CELI?', a: 'Siena expide el CILS y Perugia el CELI. Ambos cubren los niveles A1 a C2, pero sus tareas y criterios de evaluación son distintos. CILS UNO y CELI 2 corresponden al B1 general.' },
  { q: '¿El examen B1 de italiano para la ciudadanía se puede hacer online?', a: 'Puedes prepararte por videollamada. Antes de inscribirte en el examen oficial, confirma con el centro autorizado la modalidad, la sede y los documentos que debes presentar.' },
  { q: '¿Dónde puedo presentar el CILS o el CELI en Colombia?', a: 'El directorio de Siena incluye centros CILS en Bogotá y Barranquilla. Para el CELI, consulta el directorio de Perugia. Confirma con cada centro la disponibilidad de tu nivel y convocatoria.' },
  { q: '¿Cuánto se demora el resultado del CILS B1?', a: 'Consulta los plazos de evaluación y de entrega del diploma con la sede. Si necesitas el certificado antes de una fecha concreta, confirma qué comprobante admite la institución que te lo pide.' },
  { q: '¿Cuánto tiempo toma llegar a B1 en italiano si ya hablo español?', a: 'Entre 6 y 12 meses estudiando de 3 a 5 horas por semana. Es más rápido que la referencia general del MCER porque compartes gramática y buena parte del vocabulario con el italiano.' },
  { q: '¿Dónde puedo estudiar italiano en Bucaramanga?', a: 'En Idiomas WeLearn, en la Calle 47 # 29-33, barrio Sotomayor. Damos clases presenciales en Bucaramanga, Floridablanca, Girón y Piedecuesta, y online al resto del país. Varias universidades de la ciudad tienen cursos de italiano, pero suelen quedarse en niveles iniciales y estar dirigidos a su propia comunidad; nosotros llevamos hasta el B1 de ciudadanía y más allá. El diagnóstico inicial es de pago: escríbenos al 300 500 4253.' },
  { q: '¿Hay consulado de Italia en Bucaramanga?', a: 'Sí. Italia tiene un consulado honorario en Bucaramanga cuya jurisdicción cubre Santander, Norte de Santander y Arauca, y atiende con cita previa. Ojo con la confusión más común: el consulado gestiona el trámite, pero el examen de italiano no se presenta ahí ni en la ciudad — para eso hay que viajar, normalmente a Bogotá.' },
  { q: '¿Puedo presentar el examen B1 de italiano en Bucaramanga?', a: 'El directorio de Siena incluye centros CILS en Bogotá y Barranquilla. Comprueba la convocatoria antes de hacer planes de viaje. En Bucaramanga puedes preparar el examen con un tutor.' },
  { q: '¿Todavía existe el examen corto de "B1 Ciudadanía" en Bogotá?', a: 'El Istituto Italiano di Cultura de Bogotá informa que dejó de ofrecer la versión específica B1 Ciudadanía. Su convocatoria de B1 corresponde al CILS estándar, que evalúa cinco habilidades.' },
  { q: '¿Necesito certificar italiano si voy por ciudadanía por descendencia?', a: 'Pide a la autoridad que lleva tu expediente que confirme qué documentos necesitas según tu situación. Antes de pagar el examen, verifica si debes acreditar el idioma, qué certificado aceptan y qué nivel exigen.' },
  { q: '¿Cuánto cuestan las clases de italiano en Bucaramanga?', a: 'Depende de la intensidad semanal y de si tomas clases sueltas o un paquete de horas, porque el valor por hora baja a mayor volumen. El diagnóstico inicial es de pago y ahí definimos objetivo, nivel y frecuencia para darte el precio exacto de tu caso.' },
];

const BLOG_POSTS = [
  { cat: 'Italiano', color: '#009246', title: 'Estudiar en Italia: costos, nivel de italiano y cómo aplicar', slug: 'italiano-para-estudiar-en-italia-costos-y-requisitos' },
  { cat: 'Italiano', color: '#009246', title: 'Ciudadanía italiana: el requisito de italiano B1 explicado', slug: 'ciudadania-italiana-italiano-b1-requisito' },
  { cat: 'Italiano', color: '#009246', title: 'CILS y CELI: la guía completa para certificar tu italiano desde Colombia', slug: 'cils-celi-certificacion-italiano-colombia' },
  { cat: 'Italiano', color: '#009246', title: 'Italiano de cero a B2: cuánto tiempo toma y cómo estudiarlo', slug: 'italiano-de-cero-a-b2-cuanto-tiempo-y-como-estudiarlo' },
  { cat: 'Italiano', color: '#009246', title: 'Italiano B1 para ciudadanía italiana: examen y proceso completo', slug: 'italiano-para-ciudadania-italiana-nivel-b1' },
  { cat: 'Italiano', color: '#009246', title: 'Trabajar en Italia: visas y nivel de italiano por sector', slug: 'italiano-trabajar-en-italia-visas-y-nivel-requerido' },
  { cat: 'Italiano', color: '#009246', title: 'Aprender italiano con música y películas: método práctico', slug: 'aprender-italiano-con-musica-y-peliculas' },
];

const WaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.528 5.852L.057 23.273c-.083.311.202.596.513.513l5.421-1.471A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.89 0-3.663-.497-5.197-1.367l-.373-.216-3.216.873.873-3.216-.216-.373A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

export default function ClasesDeItalianoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }} />
      <main className={s.page}>

        {/* HERO */}
        <section className={s.hero}>
          <div className={s.heroInner}>
            <div className={s.heroText}>
              <div className={s.heroPhrase}>Ciao!</div>
              <p className={s.eyebrow}>Italiano en Bucaramanga y online · WeLearn</p>
              <h1 className={s.h1}>
                Clases de italiano<br />
                <span className={s.accent}>en Bucaramanga y online.</span>
              </h1>
              <p className={s.heroSub}>
                Estudia presencialmente en nuestra sede de Sotomayor, Bucaramanga, o por videollamada
                desde cualquier ciudad. Un tutor te acompaña desde tu nivel actual para conversar en italiano
                o preparar el B1 de ciudadanía, CILS y CELI según tu objetivo.
              </p>
              <LanguageClassActions
                language="italiano"
                whatsappHref={`https://wa.me/${WA}?text=${WA_GENERAL}`}
                tracking="italiano-hero"
              />
              <p className={s.heroCondition}>La orientación inicial por chat es gratis. La clase y el diagnóstico con tutor son pagos; conoce el precio antes de agendar.</p>
            </div>

            <div className={s.heroVisual}>
              <div className={s.heroCard}>
                <span className={s.heroCardFlag}>🇮🇹</span>
                <p className={s.heroCardTitle}>CILS · CELI</p>
                <p className={s.heroCardSub}>Certificaciones de las universidades para extranjeros de Siena y Perugia</p>
                <div className={s.levelBadges}>
                  {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(l => <span key={l} className={s.levelBadge}>{l}</span>)}
                </div>
              </div>
              <div className={s.heroCard}>
                <p className={s.heroCardTitle}>¿Por qué italiano?</p>
                <p className={s.heroCardSub}>
                  • Conversar en viajes y reuniones de trabajo<br />
                  • Estudiar en una universidad italiana<br />
                  • Preparar el certificado de idioma que te pidan<br />
                  • Leer y comentar obras italianas en su idioma original
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className={s.proofStrip}>
          <span className={s.proofItem}><strong>Presencial en Bucaramanga</strong> · Sotomayor</span>
          <span className={s.proofDivider} />
          <span className={s.proofItem}><strong>Online</strong> · toda Colombia y el mundo</span>
          <span className={s.proofDivider} />
          <span className={s.proofItem}><strong>Diagnóstico</strong> con tutor</span>
          <span className={s.proofDivider} />
          <span className={s.proofItem}><strong>B1 de ciudadanía · CILS y CELI</strong></span>
        </div>

        <LanguageClassStart
          language="italiano"
          practice={{ href: '/practica/italiano', label: 'Practicar italiano' }}
          exam={{ href: '/examenes/cils-celi', label: 'Ver simulacros CILS' }}
        />
        <LanguageResourceLinks language="italiano" />

        {/* ══════════════ FUNDADORES ══════════════ */}
        <FoundersBand
          accent="#009246"
          title="Una ruta de italiano creada por dos políglotas."
          intro="Los fundadores diseñan el método y la ruta; un tutor asignado acompaña tu aprendizaje según tu objetivo."
          davidLine="Habla ocho idiomas. El italiano fue el segundo que aprendió, justo después del inglés — y es el que mejor demuestra cuánta ventaja te da ya hablar español."
          zhannaLine="Co-fundadora y directora académica de WeLearn, formada en Francia e Inglaterra. Diseña las rutas de certificación y controla que la preparación CILS y CELI corresponda a lo que el examen realmente evalúa."
          zhannaTags={['Lingüista titulada · Co-fundadora', 'Preparación CILS / CELI', 'Diseño curricular']}
        />

        {/* WHY */}
        <section className={s.section}>
          <div className={s.wrap}>
            <p className={s.sectionEyebrow}>Por qué WeLearn</p>
            <h2 className={s.h2}>No es un curso. Es un método.</h2>
            <p className={s.sectionSub}>Diseñamos el camino completo desde tu nivel actual hasta tu objetivo — sea el CILS B1 para ciudadanía o el C2 para trabajo profesional.</p>
            <div className={s.whyGrid}>
              {WHY_CARDS.map(c => (
                <div key={c.title} className={s.whyCard}>
                  <div className={s.whyIcon}>{c.icon}</div>
                  <p className={s.whyTitle}>{c.title}</p>
                  <p className={s.whyDesc}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LEVELS */}
        <section className={s.section} style={{ paddingTop: 0 }}>
          <div className={s.wrap}>
            <p className={s.sectionEyebrow}>Niveles</p>
            <h2 className={s.h2}>Desde cero hasta C2</h2>
            <p className={s.sectionSub}>Cada nivel tiene objetivos claros. Sabes exactamente qué aprendes y para qué sirve.</p>
            <div className={s.levelsGrid}>
              {LEVELS.map(l => (
                <div key={l.tag} className={s.levelCard}>
                  <span className={s.levelTag}>{l.tag}</span>
                  <p className={s.levelTitle}>{l.title}</p>
                  <p className={s.levelDesc}>{l.desc}</p>
                  <p className={s.levelTime}>⏱ {l.time}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXAMS */}
        <section id="preparacion-cils-celi" className={s.sectionDark} style={{ scrollMarginTop: '5rem' }}>
          <div className={s.wrap}>
            <p className={s.sectionEyebrow}>Certificaciones</p>
            <h2 className={s.h2}>CILS y CELI de A1 a C2</h2>
            <p className={s.sectionSub}>Compara las equivalencias de los exámenes generales. Antes de elegir, confirma qué certificado y nivel acepta la institución que te lo solicita.</p>
            <div className={s.examGrid}>
              {EXAMS.map(e => (
                <div key={e.name} className={s.examCard}>
                  <p className={s.examName}>{e.name}</p>
                  <p className={s.examRange}>{e.range}</p>
                  <p className={s.examDesc}>{e.desc}</p>
                  <div className={s.examSkills}>{e.skills.map(sk => <span key={sk}>{sk}</span>)}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
              <a href={`https://wa.me/${WA}?text=${WA_CILS}`} target="_blank" rel="noopener noreferrer" className={s.waBtnLight}>
                <WaIcon /> Preparar mi CILS ahora →
              </a>
            </div>
          </div>
        </section>

        {/* ══════════════ BUCARAMANGA (SEO LOCAL) ══════════════ */}
        <LocalBand
          accent="#009246"
          idioma="italiano"
          intro="Aprende italiano con tutor y una ruta para conversación, ciudadanía o preparación CILS y CELI. Si estás en la ciudad o en el área metropolitana puedes estudiar italiano presencialmente con nosotros; si prefieres no desplazarte —o vives en otra ciudad— la misma clase, con el mismo profesor y el mismo plan, se hace por videollamada."
          presencial="Clases cara a cara para quienes rinden más con el profesor al lado. Especialmente útil si vas por el B1 de ciudadanía: la prueba oral es la que más se falla y la que menos se puede improvisar."
          waText="Hola, estoy en Bucaramanga y quiero saber sobre las clases de italiano presenciales. ¿Cómo funcionan?"
        />

        {/* ══════════════ CIUDADANÍA DESDE SANTANDER (SEO LOCAL + AEO) ══════════════ */}
        <section className={s.sectionDark}>
          <div className={s.wrap}>
            <p className={s.sectionEyebrow}>Santander y el trámite italiano</p>
            <h2 className={s.h2}>Cómo preparar tu examen de italiano desde Bucaramanga</h2>
            <p className={s.sectionSub}>
              Si necesitas acreditar el idioma, confirma primero los requisitos de tu trámite y la sede
              del examen. Así podrás organizar la preparación y, si corresponde, el viaje.
            </p>
            <div className={s.levelsGrid}>
              <div className={s.levelCard}>
                <span className={s.levelTag}>El trámite</span>
                <p className={s.levelTitle}>El consulado sí está aquí</p>
                <p className={s.levelDesc}>
                  Italia tiene un consulado honorario en Bucaramanga cuya jurisdicción cubre
                  Santander, Norte de Santander y Arauca. Atiende con cita previa, así que el
                  calendario del trámite no lo pones tú.
                </p>
              </div>
              <div className={s.levelCard}>
                <span className={s.levelTag}>El examen</span>
                <p className={s.levelTitle}>Confirma la sede</p>
                <p className={s.levelDesc}>
                  Consulta el directorio del certificado que necesitas. Pregunta al centro por el nivel,
                  el cierre de inscripciones y la fecha en que podrás consultar los resultados.
                </p>
              </div>
              <div className={s.levelCard}>
                <span className={s.levelTag}>La preparación</span>
                <p className={s.levelTitle}>Eso sí lo resolvemos acá</p>
                <p className={s.levelDesc}>
                  Prepara el CILS UNO B1 en Bucaramanga. Practica la escucha, la lectura, el análisis de
                  estructuras, la escritura y la expresión oral con tu tutor.
                </p>
              </div>
            </div>
            <p className={s.sectionSub} style={{ marginTop: '2.5rem' }}>
              <strong>Si solicitas la ciudadanía por descendencia,</strong> confirma con el consulado
              si necesitas acreditar el idioma antes de inscribirte. En WeLearn te ayudamos a preparar el examen.
            </p>
          </div>
        </section>

        {/* ══════════════ DÓNDE Y CUÁNDO (SEO/AEO) ══════════════ */}
        <section className={s.section}>
          <div className={s.wrap}>
            <p className={s.sectionEyebrow}>Dónde y cuándo</p>
            <h2 className={s.h2}>Dónde se presenta el examen de italiano en Colombia</h2>
            <p className={s.sectionSub}>
              La convocatoria depende del certificado y del centro. Antes de reservar el viaje,
              confirma la sede, la fecha y los documentos que debes presentar.
            </p>
            <div className={s.levelsGrid}>
              <div className={s.levelCard}>
                <span className={s.levelTag}>CILS</span>
                <p className={s.levelTitle}>Bogotá y Barranquilla</p>
                <p className={s.levelDesc}>
                  El <a href="https://cils.unistrasi.it/1/180/140/COLOMBIA.htm">directorio de Siena</a> incluye
                  centros en ambas ciudades. Pregunta al centro si ofrece tu nivel en la próxima convocatoria.
                </p>
              </div>
              <div className={s.levelCard}>
                <span className={s.levelTag}>PLIDA</span>
                <p className={s.levelTitle}>Bogotá, Medellín y Cartagena</p>
                <p className={s.levelDesc}>
                  El PLIDA lo administra la Società Dante Alighieri, con comités en Bogotá y
                  Cartagena, y se presenta también en Medellín a través del centro de exámenes de
                  la Universidad EAFIT. Es la alternativa si no te sirve el calendario del CILS.
                </p>
              </div>
              <div className={s.levelCard}>
                <span className={s.levelTag}>Santander</span>
                <p className={s.levelTitle}>Opciones para el CELI</p>
                <p className={s.levelDesc}>
                  Si vives en Santander, revisa las <a href="https://cvcl.unistrapg.it/pagine/iscrizione-esami-celi-000">indicaciones
                  de Perugia</a> para encontrar una sede y confirmar la disponibilidad del CELI.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════ EL B1 CIUDADANÍA YA NO EXISTE EN BOGOTÁ (AEO diferencial) ══════════════ */}
        <section className={s.sectionDark}>
          <div className={s.wrap}>
            <p className={s.sectionEyebrow}>El B1 en Bogotá</p>
            <h2 className={s.h2}>Qué versión del CILS B1 ofrece el Instituto Italiano de Cultura</h2>
            <p className={s.sectionSub}>
              El <a href="https://iicbogota.esteri.it/es/lingua-e-cultura/certificazioni/">Instituto Italiano de Cultura de Bogotá</a> informa
              que dejó de ofrecer el B1 Ciudadanía. En su calendario figura el CILS B1 estándar.
            </p>
            <div className={s.levelsGrid}>
              <div className={s.levelCard}>
                <span className={s.levelTag}>Antes</span>
                <p className={s.levelTitle}>El examen corto de ciudadanía</p>
                <p className={s.levelDesc}>
                  Esta modalidad se diseñó para acreditar el idioma en trámites de ciudadanía.
                  Si tu material menciona esta versión, comprueba qué tareas debes practicar para la convocatoria actual.
                </p>
              </div>
              <div className={s.levelCard}>
                <span className={s.levelTag}>Ahora</span>
                <p className={s.levelTitle}>El CILS B1 completo</p>
                <p className={s.levelDesc}>
                  Prepara las cinco habilidades. Siena exige alcanzar el mínimo en cada una.
                  Revisa tus resultados por separado para decidir qué practicar a continuación.
                </p>
              </div>
              <div className={s.levelCard}>
                <span className={s.levelTag}>Qué significa</span>
                <p className={s.levelTitle}>Practica con una tarea de muestra</p>
                <p className={s.levelDesc}>
                  Lee un mensaje que propone una cita. Escribe una respuesta para cambiar la hora y,
                  después, grábate explicando el cambio en voz alta.
                </p>
              </div>
            </div>
            <p className={s.sectionSub} style={{ marginTop: '2rem', fontSize: '0.9rem' }}>
              Consulta la convocatoria antes de pagar. La duración, las tareas y los criterios de evaluación
              dependen del examen y la versión que elijas.
            </p>
          </div>
        </section>

        {/* ══════════════ PRACTICA GRATIS ══════════════ */}
        <PracticeBand
          accent="#009246"
          title="Todo lo que puedes practicar gratis desde hoy"
          sub="No tienes que esperar a matricularte. Explora las cinco habilidades, los simulacros del CILS y el diagnóstico de nivel; crea una cuenta gratis al comenzar."
          cards={[
            { href: '/practica/italiano/a1/gramatica', title: 'Gramática A1 · A2 · B1', desc: 'Artículos, género, presente, passato prossimo y congiuntivo. Ejercicios interactivos con corrección al instante.' },
            { href: '/practica/italiano/a1/vocabulario', title: 'Vocabulario con audio', desc: 'Palabras de alta frecuencia con audio nativo — el italiano que de verdad se habla en Italia.' },
            { href: '/practica/italiano/a1/escucha', title: 'Comprensión auditiva', desc: 'Audio a velocidad real con preguntas de comprensión, la prueba que más sorprende a quien viene del español.' },
            { href: '/practica/italiano/a1/lectura', title: 'Comprensión lectora', desc: 'Textos auténticos con preguntas al estilo del examen, para entrenar lectura rápida y detalle.' },
            { href: '/practica/italiano/a1/escritura', title: 'Escritura integrada', desc: 'Lee, prepara vocabulario y escribe una respuesta real — con modelo de nivel para comparar la tuya.' },
            { href: '/practica/italiano/a1/habla', title: 'Expresión oral', desc: 'Frases y estructuras para hablar desde el primer día. Clave para la prueba oral del B1 de ciudadanía.' },
            { href: '/herramientas/quizes/italiano', title: 'Quiz de tiempos verbales', desc: 'Elige los tiempos y completa seis niveles. La corrección aparece únicamente al terminar cada nivel.' },
            { href: '/practica/italiano/b1', title: 'Nivel B1 completo', desc: 'Refuerza la gramática, la escucha, la lectura y la escritura con ejemplos de nivel intermedio.' },
            { href: '/examenes/cils-celi', title: 'Simulacros CILS y guía CELI', desc: 'Compara los niveles de ambas certificaciones y practica las habilidades del CILS.' },
            { href: '/nivel-radar', title: 'Descubre tu nivel real', desc: 'Si no sabes por dónde empezar, el diagnóstico de nivel te ubica en el MCER antes de la primera clase.' },
          ]}
        />

        <LanguageClassReviews language="italiano" />

        {/* FAQ */}
        <section className={s.sectionDark}>
          <div className={s.wrap}>
            <p className={s.sectionEyebrow}>Preguntas frecuentes</p>
            <h2 className={s.h2}>Resolvemos tus dudas</h2>
            <div className={s.faqList}>
              {FAQS.map(f => (
                <details key={f.q} className={s.faqItem}>
                  <summary className={s.faqQ}>{f.q}</summary>
                  <p className={s.faqA}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* BLOG */}
        <section className={s.section}>
          <div className={s.wrap}>
            <p className={s.sectionEyebrow}>Del blog WeLearn</p>
            <h2 className={s.h2}>Aprende antes de empezar</h2>
            <div className={s.blogGrid}>
              {BLOG_POSTS.map(p => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className={s.blogCard}>
                  <p className={s.blogCat} style={{ color: p.color }}>{p.cat}</p>
                  <p className={s.blogTitle}>{p.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className={s.ctaSection}>
          <div className={s.ctaBox}>
            <p className={s.ctaPhrase}>Iniziamo!</p>
            <h2 className={s.ctaTitle}>Tu diagnóstico de italiano<br /><span className={s.accent}>es una sesión paga.</span></h2>
            <p className={s.ctaSub}>Diagnosticamos tu nivel, definimos tu objetivo y te mostramos exactamente cómo llegar al CILS que necesitas.</p>
            <LanguageClassActions
              language="italiano"
              whatsappHref={`https://wa.me/${WA}?text=${WA_GENERAL}`}
              tracking="italiano-final"
              placement="final"
            />
          </div>
        </section>

      </main>
    </>
  );
}
