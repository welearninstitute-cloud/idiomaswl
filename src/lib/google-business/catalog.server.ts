import 'server-only';
import { BLOG_POSTS } from '@/data/blog';
import { clockLanguageKeys, clockLanguages, clockLessonUrl } from '@/data/clock-lessons/catalog';
import { EXAM_PRACTICE_ROUTES } from '@/data/practica-exams/seo-catalog';

export type Candidate = {
  key: string;
  title: string;
  path: string;
  summary: string;
  category: string;
  date: string | null;
};

// Son propuestas editoriales. Ninguna fecha implica aprobación o envío a Google.
const pilot: Omit<Candidate, 'category'>[] = [
  {
    key: 'ielts_bga', title: 'IELTS en Bucaramanga', date: '2026-12-17T17:30',
    path: '/preparacion-ielts',
    summary: "¿Te piden IELTS y ya tienes fecha límite? Antes de reservar clases, confirma si necesitas Academic o General Training, la banda global y el mínimo por habilidad.\n\nCon WeLearn puedes preparar el examen con tutor por videollamada o consultar disponibilidad presencial en Sotomayor, Bucaramanga. La inscripción al examen se hace por separado.\n\nConsulta el plan de preparación según tu meta y tu fecha.",
  },
  {
    key: 'nivel_radar', title: 'Retomar el inglés', date: '2026-12-22T12:15',
    path: '/nivel-radar',
    summary: "Si entiendes los correos en inglés, pero te pierdes en las llamadas, ¿por dónde empezarías?\n\nCon Nivel Radar, la prueba automática de WeLearn, puedes revisar lectura, escucha, gramática y vocabulario sin pagar ni registrarte. El resultado es orientativo y te ayuda a elegir una habilidad para reforzar.\n\nHaz la prueba y descubre qué practicar primero.",
  },
  {
    key: 'ielts_listening', title: 'IELTS Listening', date: '2027-01-05T17:30',
    path: '/practica/ielts/listening/simulacros',
    summary: "En IELTS Listening, ¿anotas el primer día que escuchas? Prueba este ejemplo.\n\n«The course starts on Tuesday. Sorry, I meant Thursday». Si te preguntan cuándo empieza el curso, la respuesta es Thursday. La pista está en «I meant», que introduce la corrección.\n\nEn WeLearn puedes repetir los audios y trabajar a tu ritmo. Elige una práctica de Listening.",
  },
  {
    key: 'ingles_sede', title: 'Sede de Sotomayor', date: '2027-01-07T12:15',
    path: '/clases-de-ingles-bucaramanga',
    summary: "¿Estudias inglés en Bucaramanga y tu horario de trabajo cambia de una semana a otra?\n\nEn WeLearn puedes consultar cómo combinar clases presenciales en la calle 47 # 29-33, Sotomayor, con sesiones por videollamada. Lleva una meta concreta a clase, como explicar un proyecto o preparar una entrevista.\n\nRevisa las modalidades y pregunta por los horarios disponibles.",
  },
  {
    key: 'ielts_reading', title: 'IELTS Reading', date: '2027-01-12T17:30',
    path: '/practica/ielts/reading/tipos-de-preguntas/true-false-not-given',
    summary: "¿False o Not Given en IELTS Reading? Lee esta frase. «The library opened in 2018». Ahora evalúa esta afirmación. «The library has three floors».\n\nLa respuesta es Not Given. El texto solo indica el año de apertura. Para marcar False necesitarías información que contradiga la afirmación.\n\nPractica esta diferencia con la guía de lectura de WeLearn.",
  },
  {
    key: 'trabajo_bring_up', title: 'Inglés para el trabajo', date: '2027-01-14T12:15',
    path: '/herramientas/vocabulario/ingles/phrasal-verbs/phrasal-verbs-trabajo',
    summary: "¿Cómo propones hablar de un problema en una reunión en inglés?\n\n«Can I bring up an issue?» significa «¿Puedo plantear un problema?». Usa bring up para introducir un tema en la conversación.\n\nExplora la guía de WeLearn y pon a prueba los phrasal verbs que usas en el trabajo.",
  },
  {
    key: 'ielts_version', title: 'Academic o General Training', date: '2027-01-19T17:30',
    path: '/examenes/ielts',
    summary: "¿IELTS Academic o General Training? Revisa la versión exacta que te pide la institución antes de empezar a estudiar.\n\nListening y Speaking son comunes a ambas versiones. Reading y Writing cambian. Si estás preparando una carta y te piden Academic, conviene revisar los materiales que elegiste.\n\nCompara las dos versiones en la guía de WeLearn y encuentra tu ruta de práctica.",
  },
  {
    key: 'aleman_sede', title: 'Alemán en Bucaramanga', date: '2027-01-21T12:15',
    path: '/clases-de-aleman',
    summary: "¿Cómo propones una cita en alemán? Para decir «el lunes a las diez» usa «am Montag um zehn Uhr». Am introduce el día y um indica la hora. ¿Cómo dirías «el martes a las nueve»? «Am Dienstag um neun Uhr».\n\nEn Idiomas WeLearn puedes practicar alemán en Sotomayor, Bucaramanga, o por videollamada.\n\nConsulta los horarios para empezar desde tu nivel.",
  },
  {
    key: 'ielts_acompanamiento', title: 'IELTS con tutor', date: '2027-01-26T17:30',
    path: '/preparacion-ielts',
    summary: "¿Tu simulacro de IELTS te dejó una lista de errores y no sabes cuál corregir primero? Agrúpalos por habilidad. Marca si te faltó tiempo, si entendiste mal una instrucción o si no reconociste una palabra.\n\nUn tutor de WeLearn puede ayudarte a ordenar esa práctica. El diagnóstico con tutor tiene costo. Pregunta por el precio antes de reservar.\n\nConsulta la ruta para tu banda objetivo.",
  },
  {
    key: 'restaurante', title: 'Inglés para viajar', date: '2027-01-28T12:15',
    path: '/herramientas/vocabulario/ingles/phrasal-verbs/phrasal-verbs-restaurante',
    summary: "Vas a cenar con amigos y quieres llamar al restaurante antes de salir. ¿Cómo lo dirías en inglés?\n\n«Let’s call ahead to check if they have a table». Call ahead significa llamar con anticipación.\n\nPractica más expresiones con la guía de inglés para restaurantes de WeLearn.",
  },
];

// Ejercicios editoriales para consultas reales. Las métricas permanecen en Search Console.
const lessons: Omit<Candidate, 'category' | 'date'>[] = [
  {
    key: 'italiano_online_caffe', title: 'Clases de italiano online',
    path: '/clases-de-italiano',
    summary: "¿Buscas clases de italiano online y quieres empezar a hablar desde casa? Imagina que entras a una cafetería en Italia. ¿Qué dirías después de «Buongiorno»?\n\n«Vorrei un caffè, per favore» significa «Quisiera un café, por favor». Cambia «un caffè» por «un tè» y ya sabes pedir dos bebidas.\n\nEn Idiomas WeLearn puedes practicar con un tutor por videollamada desde cualquier ciudad de Colombia o en nuestra sede de Sotomayor, Bucaramanga. Consulta horarios y precios según tu nivel y tu objetivo.",
  },
  {
    key: 'frances_sotomayor_cafe', title: 'Clases de francés en Bucaramanga y online',
    path: '/clases-de-frances',
    summary: "¿Te gustaría empezar clases de francés desde cero en Bucaramanga? Prueba este diálogo para pedir algo en una cafetería.\n\n— Bonjour, je voudrais un croissant, s’il vous plaît.\n— Sur place ou à emporter ?\n\nTe preguntan si vas a comer allí o si lo quieres para llevar. ¿Qué responderías? Di «Sur place» para quedarte o «À emporter» para llevarlo.\n\nEn Idiomas WeLearn puedes practicar con un tutor en Sotomayor o por videollamada. Conoce las clases de francés y consulta la disponibilidad.",
  },
  {
    key: 'ielts_pie_chart_task_1', title: 'Pie chart Task 1 · IELTS Academic',
    path: '/practica/ielts/academic/writing/task1/pie-charts',
    summary: "¿Cómo describir un pie chart en IELTS Academic Writing Task 1 sin repetir porcentajes?\n\nEl 50 % equivale a «one half». En el ejercicio de WeLearn, el alquiler representa el 36 % del gasto y la comida el 22 %. Juntos suman el 58 %. ¿Cómo expresarías esa relación en inglés?\n\n«Rent and food together accounted for more than half of total spending.»\n\nAbre la práctica de Idiomas WeLearn, compara las demás categorías y revisa la respuesta modelo.",
  },
  {
    key: 'coreano_casa', title: 'Clases de coreano desde cero',
    path: '/clases-de-coreano',
    summary: "¿Qué puedes leer en tu primera clase de coreano? Prueba con 집, que significa «casa».\n\nBusca la ㅈ a la izquierda y la vocal ㅣ a la derecha. Juntas forman 지. Cuando añades ㅂ abajo, obtienes 집. El bloque completo se lee como una sola sílaba.\n\nEn Idiomas WeLearn puedes aprender a leer hangul y practicar la pronunciación con un tutor en Sotomayor, Bucaramanga, o por videollamada. Consulta las opciones para empezar desde cero.",
  },
  {
    key: 'frances_futur_proche', title: 'Futur proche en francés',
    path: '/practica/frances/a1/gramatica/futur-proche',
    summary: "¿Cómo le cuentas a un amigo lo que vas a hacer esta noche en francés?\n\n«Je vais étudier ce soir» significa «Voy a estudiar esta noche». Para formar el futur proche, conjuga aller en presente y añade el infinitivo de la acción. Si vas a cocinar, cambia étudier por cuisiner.\n\nAhora inténtalo con «vamos a cocinar». Comprueba cómo cambia el verbo aller en la práctica de francés A1 de Idiomas WeLearn.",
  },
];

// El texto del artículo puede incluir precios o requisitos que dependen de la fecha.
// Solo se proponen actividades asociadas a las guías revisadas. Se vuelven a
// comprobar los destinos contra el mismo listado que construye las rutas del blog.
const blogExercises = new Map([
  ['como-mejorar-el-ingles-hablado', '¿Entiendes lo que te preguntan en inglés, pero te bloqueas al responder? Grábate contando qué hiciste ayer. Escucha la grabación, elige una frase que te costó y repite la historia.'],
  ['ingles-para-entrevistas-de-trabajo-en-multinacionales', '¿Te pidieron un ejemplo de trabajo en equipo en inglés? Elige una situación real y cuenta cuál era tu tarea, qué hiciste y qué cambió. Ensaya tu respuesta a «Tell me about a time you helped a colleague».'],
  ['aprender-dos-idiomas-a-la-vez-es-posible', '¿Estudias dos idiomas al mismo tiempo? Asigna a cada uno una tarea concreta. Por ejemplo, presenta tu proyecto en inglés y pide indicaciones en francés. Al final de la semana, repite ambas tareas sin apuntes.'],
  ['portugues-brasil-vs-portugal-diferencias-para-aprender', '¿Cómo se dice «autobús» en portugués? En Brasil escucharás «ônibus» y en Portugal, «autocarro». Practica pedir la parada que necesitas con la palabra que se usa en tu destino.'],
  ['coreano-pronunciacion-batchim-consonantes-finales', '¿Qué cambia entre «가» y «각»? Observa la consonante ㄱ al pie de la segunda sílaba. En coreano, esa posición final recibe el nombre de batchim. Prueba a reconocerla en «국».'],
  ['ielts-speaking-parte-2-cue-card-como-hablar-2-minutos', 'Si en IELTS Speaking tienes que describir un lugar, apunta tres ideas. ¿Cómo llegaste? ¿Qué recuerdas del ambiente? ¿Por qué volverías? Usa esas preguntas para practicar una respuesta con detalles.'],
  ['ingles-tecnico-para-programadores-y-desarrolladores', '¿Cómo explicas un error en una reunión de trabajo en inglés? Empieza por lo que esperabas y lo que pasó. «I expected a confirmation message, but the page went blank». Luego cuenta cómo reproducirlo.'],
]);

const clockHints = {
  ingles: '«Half past» indica que ya pasó media hora desde las tres.',
  frances: '«Et demie» añade media hora a las tres.',
  aleman: '«Halb vier» indica que falta media hora para las cuatro.',
  italiano: '«E mezza» añade media hora a la hora que acabas de decir.',
  portugues: '«E meia» indica que ya pasaron treinta minutos desde las tres.',
  coreano: 'Busca 시 después del número de la hora y 반 para la media hora.',
  japones: 'El carácter 半 indica la media hora. Localízalo justo después de 時.',
  ruso: '«Половина четвёртого» indica que falta media hora para las cuatro.',
};

const activities = {
  reading: 'Ponlo a prueba con los ejercicios de lectura',
  writing: 'Ensaya tu respuesta con los ejercicios de escritura',
  listening: 'Entrena el oído con los audios',
  speaking: 'Practica en voz alta con los ejercicios de expresión oral',
};

const needsReview = /20\d{2}|\b(?:ETS|oficial\w*|actual\w*|gratis|gratuit\w*|precio\w*|tarifa\w*|costos?|becas?|visas?|academia\w*|garant\w*|migraci\w*)\b|[<>$@]|https?:|\d{7}/i;

export function buildCatalog(): Candidate[] {
  const now = Date.now();
  const items: Candidate[] = pilot.map(item => ({
    ...item,
    category: 'Piloto',
    date: item.date && Date.parse(item.date + ':00-05:00') > now ? item.date : null,
  }));
  for (const lesson of lessons) items.push({ ...lesson, category: 'Búsquedas', date: null });
  const paths = new Set(items.map(item => item.path));

  for (const route of EXAM_PRACTICE_ROUTES) {
    if (route.status !== 'published' || !route.currentExam || paths.has(route.path)) continue;
    if (!/^\/practica\/(ielts|toefl)\/[a-z0-9/-]+$/.test(route.path) || route.path.includes('//')) continue;
    if (needsReview.test(route.path + ' ' + route.title)) continue;
    const key = route.exam + '_' + route.skill + '_' + route.slug;
    if (!/^[a-z0-9_-]{1,80}$/.test(key)) continue;
    // Preferir preguntas que se entienden por sí solas fuera de la página.
    const faq = route.faqs.find(({ question, answer }) =>
      /IELTS|TOEFL|^¿Cómo /.test(question)
      && !needsReview.test(question + ' ' + answer)
      && !/[;:]|\b(?:sino|claim|statements?|features?|informacion|limite|Como)\b|, no /u.test(answer));
    if (!faq) continue;
    const exam = route.exam.toUpperCase();
    const action = activities[route.skill] + ' de WeLearn para ' + exam + '.';
    const summary = [faq.question, faq.answer, action].join('\n\n');
    if (summary.length > 1500) continue;
    items.push({
      key,
      title: route.title,
      category: 'Práctica ' + exam,
      path: route.path,
      summary,
      date: null,
    });
    paths.add(route.path);
  }

  for (const post of BLOG_POSTS) {
    const prompt = blogExercises.get(post.slug);
    if (!prompt || needsReview.test(post.metaTitle || post.title)) continue;
    const published = Date.parse(post.date + 'T00:00:00-05:00');
    if (!Number.isFinite(published) || published > now) continue;
    items.push({
      key: 'blog_' + post.slug, category: 'Blog',
      title: post.metaTitle || post.title,
      path: '/blog/' + post.slug,
      summary: prompt + '\n\nConsulta la guía de WeLearn para seguir practicando.',
      date: null,
    });
  }

  for (const id of clockLanguageKeys) {
    const { name, example } = clockLanguages[id];
    const language = name.toLowerCase();
    items.push({
      key: 'hora_' + id, category: 'La hora',
      title: 'La hora en ' + language, path: clockLessonUrl(id),
      summary: [
        '¿Cómo dices «son las tres y media» en ' + language + '?',
        '«' + example.replace(/[.。]$/, '') + '». ' + clockHints[id],
        'Practica con los relojes de WeLearn y prueba a leer otra hora en voz alta.',
      ].join('\n\n'),
      date: null,
    });
  }
  return items;
}
