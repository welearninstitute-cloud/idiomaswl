export interface BlogPost {
  slug: string;
  /** Titular del artículo. Se pinta como <h1>, donde no hay límite de ancho. */
  title: string;
  /** Entradilla del artículo. Se pinta en la portada y en la cabecera del post. */
  description: string;
  /**
   * Título y descripción para el resultado de búsqueda, cuando el titular del
   * artículo no cabe en los ~60 / ~155 caracteres que muestra Google.
   *
   * Si se dejan vacíos, `title` y `description` se ajustan solos (ver
   * `src/lib/seo-snippet.ts`), lo cual evita que salgan cortados pero pierde
   * matices. Vale la pena escribirlos a mano en los artículos que ya reciben
   * impresiones: ahí cada punto de CTR es tráfico real.
   */
  metaTitle?: string;
  metaDescription?: string;
  date: string; // ISO format
  updatedDate?: string;
  readTime: number; // minutes
  category: string;
  tags: string[];
  coverImage?: string;
  body: string; // HTML string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'como-sacar-band-7-en-ielts',
    title: 'Cómo sacar Band 7 en el IELTS: guía práctica para hispanohablantes',
    description:
      'Todo lo que necesitas saber para alcanzar Band 7 en el IELTS: qué mide cada sección, cuánto tiempo necesitas y el plan de estudio semana a semana.',
    metaTitle: 'Cómo sacar Band 7 en el IELTS: guía para hispanohablantes',
    metaDescription:
      'Qué mide cada sección del IELTS, cuánto tiempo necesitas de verdad y el plan de estudio semana a semana para llegar a Band 7.',
    date: '2026-05-01',
    updatedDate: '2026-05-30',
    readTime: 9,
    category: 'IELTS',
    tags: ['IELTS', 'inglés', 'exámenes internacionales', 'Band 7', 'preparación'],
    body: `
<h2>¿Por qué Band 7?</h2>
<p>Band 7 es el puntaje mínimo que exigen la mayoría de programas de maestría en universidades anglófonas, procesos migratorios de Canadá y Australia, y empleos corporativos de nivel medio-alto. Es el umbral entre "puedo comunicarme en inglés" y "domino el inglés para entornos profesionales".</p>
<p>La buena noticia: con una preparación estructurada de 10 a 14 semanas, un estudiante con nivel B1 sólido puede alcanzarlo. La mala: sin estructura, la mayoría repite el examen dos o tres veces y pierde cientos de dólares.</p>

<h2>Qué mide el IELTS y cómo se califica</h2>
<p>El IELTS Academic tiene cuatro secciones, cada una con puntaje de 0 a 9:</p>
<ul>
  <li><strong>Listening (40 min)</strong> — 40 preguntas sobre 4 grabaciones de dificultad creciente.</li>
  <li><strong>Reading (60 min)</strong> — 3 textos académicos, 40 preguntas. Sección más temida por hispanohablantes.</li>
  <li><strong>Writing (60 min)</strong> — Task 1: describe un gráfico en 150 palabras. Task 2: ensayo argumentativo de 250 palabras.</li>
  <li><strong>Speaking (11-14 min)</strong> — Entrevista cara a cara dividida en tres partes.</li>
</ul>
<p>El Band final es el promedio redondeado al 0.5 más cercano. Para obtener 7.0 overall necesitas que tu promedio sea ≥ 6.75.</p>

<h2>Las secciones que deciden tu puntaje</h2>
<h3>Writing: el cuello de botella</h3>
<p>Writing es la sección donde la mayoría de hispanohablantes se estanca entre Band 5.5 y 6.5. Los evaluadores la califican con cuatro criterios:</p>
<ol>
  <li><strong>Task Achievement</strong> — ¿respondiste lo que pedía la pregunta?</li>
  <li><strong>Coherence &amp; Cohesion</strong> — ¿las ideas fluyen con lógica?</li>
  <li><strong>Lexical Resource</strong> — ¿usas vocabulario variado y preciso?</li>
  <li><strong>Grammatical Range &amp; Accuracy</strong> — ¿variedad de estructuras sin errores?</li>
</ol>
<p>El error más común: escribir mucho sin responder directamente la pregunta. Band 7 en Writing exige una tesis clara, párrafos con idea central + desarrollo + ejemplo y conclusión que retoma la posición, no solo resume.</p>

<h3>Reading: velocidad + estrategia</h3>
<p>Tienes 60 minutos para leer ~2.700 palabras y responder 40 preguntas. No leerás todo; aprenderás a escanear y a localizar respuestas sin leer cada palabra. Los tipos de preguntas más difíciles para hispanohablantes son:</p>
<ul>
  <li><strong>Matching Headings</strong> — confunden porque los párrafos tienen ideas múltiples.</li>
  <li><strong>True / False / Not Given</strong> — "Not Given" no significa "False"; exige que la información simplemente no aparezca.</li>
</ul>

<h2>Plan de estudio de 12 semanas hacia Band 7</h2>
<p>Este plan asume 1 hora diaria entre semana y 2 horas el fin de semana (≈ 9 horas semanales).</p>

<h3>Semanas 1–3: diagnóstico y fundamentos</h3>
<ul>
  <li>Realiza un simulacro completo sin preparación para identificar tus secciones más débiles.</li>
  <li>Escucha 20 minutos de inglés académico diario (TED Talks, BBC Learning English).</li>
  <li>Lee un artículo en inglés de nivel académico cada día y resume la idea central en 2 oraciones.</li>
</ul>

<h3>Semanas 4–7: ataque a las debilidades</h3>
<ul>
  <li>Practica Writing Task 2 diario: escribe el ensayo en 40 minutos, luego analiza con modelo de respuesta.</li>
  <li>Completa 2 secciones de Reading por semana con análisis de errores.</li>
  <li>Amplía vocabulario académico (Academic Word List, familias de palabras).</li>
  <li>Graba tus respuestas de Speaking y escúchalas para identificar patrones de error.</li>
</ul>

<h3>Semanas 8–11: simulacros completos y ajuste fino</h3>
<ul>
  <li>Un simulacro completo cada 5 días, en condiciones de examen real.</li>
  <li>Después de cada simulacro, 2 días de análisis y trabajo sobre errores específicos.</li>
  <li>Practica Writing Task 1 (gráficos) que suele descuidarse.</li>
</ul>

<h3>Semana 12: afinamiento y logística</h3>
<ul>
  <li>No hagas nada nuevo. Repasa los modelos de respuesta que más te sirvieron.</li>
  <li>Confirma el centro de examen, los documentos requeridos y el horario.</li>
  <li>Duerme bien los 3 días previos.</li>
</ul>

<h2>Recursos gratuitos que realmente funcionan</h2>
<ul>
  <li><strong>IELTS Liz (ieltsliz.com)</strong> — Estrategias por sección con ejemplos reales de Band 7-9.</li>
  <li><strong>BBC Learning English</strong> — Pronunciación y vocabulario académico en contexto.</li>
  <li><strong>British Council IELTS</strong> — Simulacros oficiales gratuitos de práctica.</li>
  <li><strong>Simulacros WeLearn</strong> — Banco de preguntas en español con retroalimentación por sección.</li>
</ul>

<h2>Los 5 errores que arruinan un Band 7</h2>
<ol>
  <li><strong>Presentarse sin haber hecho simulacros cronometrados.</strong> El tiempo es el factor más subestimado.</li>
  <li><strong>Memorizar respuestas de Writing.</strong> Los evaluadores reconocen ensayos memorizados y bajan la nota.</li>
  <li><strong>Ignorar Speaking hasta la última semana.</strong> Es la sección que más se beneficia de práctica constante.</li>
  <li><strong>Estudiar vocabulario en listas sin contexto.</strong> El cerebro recuerda palabras en oraciones, no aisladas.</li>
  <li><strong>No analizar los errores de los simulacros.</strong> Repetir sin entender por qué te equivocas no mejora el puntaje.</li>
</ol>

<h2>¿Cuándo es momento de tomar clases?</h2>
<p>El autodidacta puede llegar a Band 6.5 con recursos gratuitos y disciplina. Para dar el salto de 6.5 a 7.0 (o de 7.0 a 7.5), el cuello de botella suele ser Writing y Speaking — y ahí un tutor que da retroalimentación real sobre tus textos y grabaciones marca la diferencia.</p>
<p>La razón: los errores que te tienen estancado en 6.5 suelen ser puntos ciegos que tú no ves porque llevas semanas mirando el mismo tipo de respuesta. Un evaluador externo los ve en segundos. Si estás en esa etapa, puedes <a href="/clases-de-ingles">conocer cómo trabajamos el IELTS en WeLearn</a> o hacer un simulacro gratuito para ver dónde estás exactamente.</p>
<p>Lee también: <a href="/blog/como-prepararse-para-el-ielts-en-3-meses">Cómo prepararse para el IELTS en 3 meses: plan semana a semana</a>, <a href="/blog/ielts-reading-estrategias-para-band-7">IELTS Reading: estrategias para alcanzar Band 7</a> y <a href="/blog/ielts-speaking-como-preparar-las-3-partes">IELTS Speaking: cómo preparar las 3 partes</a>.</p>
    `,
  },

  {
    slug: 'puntaje-icfes-ingles-niveles-y-como-mejorar',
    title: 'Cuántos puntos necesitas en inglés del ICFES y cómo subirlos',
    description:
      'Qué mide el componente de inglés del ICFES Saber 11, cuál es el puntaje que piden las universidades colombianas y el plan de estudio más eficiente para subir de nivel.',
    metaTitle: 'Cuántos puntos necesitas en inglés del ICFES',
    metaDescription:
      'Qué mide el inglés del ICFES Saber 11, qué puntaje piden las universidades colombianas y el plan más corto para subir de nivel.',
    date: '2026-05-08',
    updatedDate: '2026-09-08',
    readTime: 7,
    category: 'ICFES',
    tags: ['ICFES', 'Saber 11', 'inglés', 'Colombia', 'universidades', 'B1'],
    body: `
<h2>El inglés en el ICFES Saber 11: lo que evalúa realmente</h2>
<p>El componente de inglés del ICFES Saber 11 evalúa comprensión lectora y uso del idioma en contextos comunicativos reales. No mide gramática aislada ni traducción: mide si puedes leer un texto en inglés y entenderlo, y si conoces las estructuras lingüísticas en contexto.</p>
<p>El examen se divide en dos grandes bloques:</p>
<ul>
  <li><strong>Comprensión lectora (aprox. 60%)</strong> — Textos informativos, argumentativos y narrativos. Preguntas de idea principal, vocabulario en contexto, inferencia y propósito del autor.</li>
  <li><strong>Uso del idioma (aprox. 40%)</strong> — Gramática funcional, conectores lógicos, coherencia textual y léxico en contexto.</li>
</ul>
<p>La aplicación estándar Saber 11 2026-2 incluye <strong>55 preguntas de inglés</strong> en la segunda sesión. El ICFES asigna 4 horas y 30 minutos a la sesión completa, no un tiempo independiente para este componente.</p>

<h2>La escala de puntajes y lo que significa cada nivel</h2>
<p>El ICFES usa una escala del 0 al 100 para el componente de inglés, alineada con el MCER (Marco Común Europeo de Referencia):</p>
<ul>
  <li><strong>0 – 36 → Pre A1</strong>: Todavía no alcanza el desempeño descrito para A1.</li>
  <li><strong>37 – 57 → Nivel A1</strong>: Comprende palabras y expresiones muy frecuentes en contextos sencillos.</li>
  <li><strong>58 – 70 → Nivel A2</strong>: Comprende información directa en textos breves y cotidianos.</li>
  <li><strong>71 – 100 → Nivel B1</strong>: Comprende textos sobre temas conocidos y reconoce información explícita e implícita.</li>
</ul>
<p><strong>B1 es el nivel más alto que reporta actualmente Saber 11.</strong> El examen no asigna B2, C1 ni C2, incluso cuando el puntaje se acerca a 100.</p>

<h2>¿Qué puntaje piden las universidades colombianas?</h2>
<p>No existe un puntaje de inglés que garantice admisión en todas las universidades. Cada institución, programa y convocatoria decide si usa el puntaje global, el resultado por prueba o un requisito adicional.</p>
<ul>
  <li><strong>Para una admisión:</strong> revisa la tabla y la ponderación del programa exacto al que vas a aplicar.</li>
  <li><strong>Para una beca:</strong> confirma si exige puntaje global, resultado de inglés o una certificación distinta.</li>
  <li><strong>Para medir tu avance:</strong> usa los rangos Pre A1–B1 como referencia descriptiva, no como una promesa de ingreso.</li>
</ul>

<h2>Los errores más frecuentes de los estudiantes colombianos</h2>
<h3>Error 1: estudiar gramática fuera de contexto</h3>
<p>Muchos colegios enseñan inglés como si fuera un ejercicio de matemáticas: reglas + ejercicios mecánicos. El ICFES mide comprensión, no reglas. Alguien que ha leído mucho en inglés, aunque no sepa nombrar los tiempos verbales, tendrá mejor puntaje que quien memorizó paradigmas gramaticales sin usarlos.</p>

<h3>Error 2: no leer en inglés regularmente</h3>
<p>La comprensión lectora no se entrena con simulacros solos. Se construye con hábito de lectura. Veinte minutos diarios de lectura en inglés (noticias, artículos, Wikipedia en inglés sobre temas de interés) equivalen a meses de clases pasivas.</p>

<h3>Error 3: estudiar solo en las semanas previas al examen</h3>
<p>El inglés es una habilidad acumulativa. Tres meses de trabajo constante producen mucho más que tres semanas intensivas.</p>

<h2>Plan de 12 semanas para avanzar hacia el siguiente nivel reportado</h2>

<h3>Semanas 1–4: construcción de base</h3>
<ul>
  <li><strong>Lectura diaria</strong>: 15 minutos de artículos en inglés nivel apropiado. No uses el diccionario para cada palabra; intenta deducir el significado del contexto.</li>
  <li><strong>Vocabulario</strong>: Anki o cualquier app de flashcards con 10 palabras nuevas diarias. Enfócate en vocabulario académico frecuente en el ICFES: <em>however, therefore, according to, despite, whereas, consequently, nevertheless</em>.</li>
  <li><strong>Simulacro diagnóstico</strong>: en la semana 2, haz un simulacro completo para identificar tus patrones de error.</li>
</ul>

<h3>Semanas 5–9: práctica intensiva por tipo de pregunta</h3>
<ul>
  <li>Dos simulacros semanales (no completos, sino por sección).</li>
  <li>Por cada error, identifica: ¿fue vocabulario? ¿fue comprensión de la estructura de la pregunta? ¿fue velocidad de lectura?</li>
  <li>Practica especialmente las preguntas de "No aplica" o "Idea principal" — las más discriminantes.</li>
</ul>

<h3>Semanas 10–12: simulacros completos y consolidación</h3>
<ul>
  <li>Un simulacro completo cada 5 días en condiciones cronometradas.</li>
  <li>Revisión de errores acumulados y repaso de vocabulario más difícil.</li>
  <li>La semana previa al examen: no incorpores material nuevo. Refuerza lo que ya sabes.</li>
</ul>

<h2>Recursos específicos para el ICFES inglés</h2>
<ul>
  <li><strong>Simulacros ICFES oficiales</strong>: el ICFES publica cuadernillos de exámenes anteriores en su página oficial.</li>
  <li><strong>Newsela (newsela.com)</strong>: artículos de noticias reales adaptados por nivel de lectura. Ideal para construir velocidad lectora.</li>
  <li><strong><a href="/examenes/icfes">Simulacros ICFES Inglés en WeLearn</a></strong>: 31 recursos únicos entre prácticas propias, bancos históricos atribuidos y un simulacro guiado de 55 preguntas.</li>
</ul>

<h2>¿Vale la pena tomar clases de preparación ICFES inglés?</h2>
<p>Depende de dónde estás. Si estás en A2 y quieres acercarte al rango B1, el estudio autónomo con buenos recursos puede funcionar si tienes disciplina. Si tienes menos de 8 semanas o no entiendes por qué repites los mismos errores, un tutor que analice tu proceso puede ahorrarte tiempo. Conoce cómo funciona nuestra <a href="/preparacion-icfes">preparación para el inglés del ICFES</a> con prácticas y retroalimentación.</p>
<p>Lee también: <a href="/blog/icfes-saber-11-niveles-ingles-guia-completa">Puntaje inglés ICFES Saber 11: qué significan los niveles y cómo subir tu puntaje</a> y <a href="/blog/niveles-de-ingles-a1-a2-b1-b2-c1-c2">Niveles de inglés A1–C2: qué significa cada uno y para qué sirve</a>.</p>
    `,
  },

  {
    slug: 'aprender-coreano-desde-cero-guia-colombia',
    title: 'Aprender coreano desde cero en Colombia: la guía completa para 2026',
    description:
      'Todo lo que necesitas saber para comenzar a aprender coreano en Colombia: alfabeto, recursos gratuitos, examen TOPIK y por qué cada vez más colombianos estudian este idioma.',
    metaTitle: 'Aprender coreano desde cero en Colombia: guía 2026',
    metaDescription:
      'Por dónde empezar con el coreano en Colombia: el alfabeto, recursos gratuitos, cómo encaja el TOPIK y cuánto se tarda en cada etapa.',
    date: '2026-05-15',
    updatedDate: '2026-05-30',
    readTime: 11,
    category: 'Coreano',
    tags: ['coreano', 'Hangul', 'TOPIK', 'K-pop', 'Korea', 'Colombia', 'aprender idiomas'],
    body: `
<h2>¿Por qué coreano y por qué ahora?</h2>
<p>Colombia tiene hoy una de las comunidades de fans del contenido coreano más activas de América Latina. K-dramas, K-pop y webtoons no son solo entretenimiento: son la puerta de entrada a uno de los idiomas con mayor demanda laboral en el mundo.</p>
<p>Las razones para aprender coreano en 2026 van mucho más allá del entretenimiento:</p>
<ul>
  <li><strong>Turismo y residencia en Corea del Sur</strong>: más de 400 vuelos directos entre Latinoamérica y Corea del Sur se han sumado en la última década. El coreano básico transforma completamente la experiencia.</li>
  <li><strong>Trabajo en empresas coreanas</strong>: Samsung, LG, Hyundai y Lotte tienen operaciones en Colombia. El coreano es un diferenciador real en el mercado laboral.</li>
  <li><strong>Becas y estudios en Corea</strong>: la Beca GKS (Government Korean Scholarship) cubre matrícula, alojamiento y manutención para extranjeros. El requisito mínimo es TOPIK II Nivel 3.</li>
  <li><strong>Traducción y locución K-content</strong>: hay una demanda creciente de hispanohablantes que entiendan coreano para trabajar en subtitulado y localización.</li>
</ul>

<h2>El Hangul: la sorpresa agradable del coreano</h2>
<p>La mayoría de personas que nunca han estudiado coreano asume que el alfabeto coreano es similar al chino —miles de caracteres imposibles de memorizar. Es el primer gran malentendido.</p>
<p>El Hangul (한글) es un alfabeto <em>silábico</em> creado en el siglo XV con un principio de diseño extraordinario: los símbolos imitan la posición de la boca y la lengua al pronunciar cada sonido. Tiene <strong>14 consonantes y 10 vocales base</strong>.</p>
<p>Con 10 a 15 horas de práctica enfocada, cualquier adulto puede aprender a leer y escribir Hangul con fluidez. No entiende lo que está leyendo todavía —pero puede pronunciarlo. Esto es enormemente motivante y diferencia al coreano de otros idiomas asiáticos con sistemas de escritura mucho más complejos.</p>

<h2>¿Es difícil el coreano para hispanohablantes?</h2>
<p>Honestamente: sí, más que el inglés o el portugués. Pero menos de lo que parece desde afuera.</p>
<p>Los principales desafíos son:</p>
<ul>
  <li><strong>Orden de palabras inverso (SOV)</strong>: en español decimos "Yo como manzana" (SVO); en coreano dicen "나는 사과를 먹어요" (Yo manzana como). El verbo va al final. Requiere reentrenar el oído y el cerebro.</li>
  <li><strong>Partículas gramaticales</strong>: el coreano usa partículas (como 은/는, 이/가, 을/를) para marcar la función de cada palabra en la oración. Es un concepto nuevo para hispanohablantes.</li>
  <li><strong>Sistema de honoríficos</strong>: el coreano tiene niveles formales e informales que cambian la terminación de cada verbo. Intimidante al principio, pero hay solo 2-3 niveles que usarás el 95% del tiempo.</li>
  <li><strong>Pronunciación</strong>: algunos sonidos no existen en español (ㅡ, ㅓ, ㅏ, la distinción entre consonantes tensas y aspiradas). Son superables con práctica de escucha.</li>
</ul>
<p>Lo que facilita el aprendizaje: la gramática coreana es <em>muy regular</em>. Una vez que aprendes un patrón verbal, aplica casi sin excepciones. Y el Hangul hace que la pronunciación sea predecible desde el principio.</p>

<h2>Ruta de aprendizaje: de cero al TOPIK I en 6 meses</h2>
<p>Esta ruta asume 45 minutos diarios de estudio consistente.</p>

<h3>Mes 1: el Hangul y las bases</h3>
<ul>
  <li>Aprende todas las letras del Hangul (consonantes, vocales, consonantes dobles, diptongos). Target: 2 semanas.</li>
  <li>Practica lectura en voz alta con textos simples aunque no entiendas aún.</li>
  <li>Aprende las primeras 100 palabras más frecuentes del coreano cotidiano.</li>
  <li>Aprende a presentarte: 안녕하세요 (Annyeonghaseyo), 저는 ___예요, 만나서 반가워요.</li>
</ul>

<h3>Meses 2–3: gramática fundamental</h3>
<ul>
  <li>Partículas básicas: 은/는 (tema), 이/가 (sujeto), 을/를 (objeto), 에/에서 (lugar).</li>
  <li>Conjugación presente formal (-아요/어요), pasado (-았어요/었어요), futuro (-ㄹ/을 거예요).</li>
  <li>Números nativos coreanos vs. números sino-coreanos (para horas vs. cantidades).</li>
  <li>Expresiones cotidianas: querer, poder, tener que, ir, venir.</li>
</ul>

<h3>Meses 4–5: vocabulario temático y escucha</h3>
<ul>
  <li>Expande vocabulario por temas: familia, comida, transporte, trabajo, cuerpo, tiempo.</li>
  <li>Empieza a escuchar K-dramas con subtítulos en coreano (no en español) para entrenamiento de escucha real.</li>
  <li>Encuentra un intercambio de idiomas (tandem) con hablante nativo. Hay comunidades activas en Discord y HelloTalk.</li>
</ul>

<h3>Mes 6: preparación TOPIK I</h3>
<ul>
  <li>El TOPIK I tiene dos secciones: Listening y Reading. No hay Writing.</li>
  <li>Practica con exámenes oficiales anteriores (disponibles gratis en el sitio oficial del TOPIK).</li>
  <li>Nivel 1: puntaje 80+ en ambas secciones. Nivel 2: puntaje 140+.</li>
</ul>

<h2>El examen TOPIK: qué es y para qué sirve</h2>
<p>El TOPIK (Test of Proficiency in Korean) es el examen oficial del Ministerio de Educación de Corea del Sur para no nativos. Se divide en:</p>
<ul>
  <li><strong>TOPIK I</strong>: niveles 1 y 2, para principiantes e intermedios bajos. Solo Listening y Reading.</li>
  <li><strong>TOPIK II</strong>: niveles 3 al 6, desde intermedio hasta avanzado. Incluye Writing.</li>
</ul>
<p>¿Para qué lo necesitas?</p>
<ul>
  <li>Nivel 2: requisito de algunas visas de trabajo en Corea.</li>
  <li>Nivel 3: requisito mínimo para la Beca GKS y para entrar a programas universitarios en Korea.</li>
  <li>Nivel 4: para empleos en empresas coreanas que exigen competencia profesional.</li>
  <li>Nivel 5-6: para trabajo académico o gubernamental en Corea.</li>
</ul>
<p>En Colombia, el TOPIK se presenta generalmente una vez al año en Bogotá (sede Alliance Française o similar). Vale la pena estar pendiente de las convocatorias del NIIED (National Institute for International Education).</p>

<h2>Recursos gratuitos para empezar hoy</h2>
<ul>
  <li><strong>Talk To Me In Korean (talktomeinkorean.com)</strong>: el mejor recurso gratuito estructurado en inglés. Tiene hasta nivel 10 con lecciones de gramática, vocabulario y cultura.</li>
  <li><strong>Duolingo</strong>: útil para los primeros 2 meses de Hangul y vocabulario básico. No suficiente para llegar al TOPIK.</li>
  <li><strong>Anki + mazo Evita</strong>: mazo de vocabulario coreano por frecuencia. Las primeras 1.000 palabras te dan cobertura del 85% del vocabulario conversacional.</li>
  <li><strong>Netflix + Language Reactor</strong>: K-dramas con subtítulos en coreano, inglés y español simultáneos. Aprendizaje en contexto real.</li>
  <li><strong>Clases WeLearn</strong>: método estructurado de 17 pasos diseñado específicamente para hispanohablantes con énfasis en el TOPIK.</li>
</ul>

<h2>El factor motivación: cómo mantenerte constante</h2>
<p>El coreano tarda entre 1.000 y 1.500 horas para alcanzar fluidez conversacional (clasificado por el FSI como idioma de Categoría IV para angloparlantes; para hispanohablantes es similar). Son entre 2 y 4 años con estudio diario moderado.</p>
<p>Lo que separa a los estudiantes que llegan del TOPIK II a los que abandonan en el mes 3 no es talento lingüístico: es la conexión con el idioma. Los que más avanzan son los que tienen una razón personal fuerte —una serie, un viaje planeado, un amigo coreano, un sueño de estudiar allá.</p>
<p>Encuentra tu razón. El idioma vendrá solo si la razón es real. Si quieres empezar con estructura desde el primer día, conoce nuestro <a href="/clases-de-coreano">método de coreano para hispanohablantes</a> — diseñado específicamente para este camino.</p>
<p>Lee también: <a href="/blog/clases-de-coreano-online-colombia">Clases de coreano online en Colombia: guía para elegir bien</a>, <a href="/blog/topik-1-preparacion-guia-para-principiantes">TOPIK I: cómo prepararlo desde cero y pasar al primer intento</a> y <a href="/blog/beca-gks-corea-del-sur-para-colombianos">Beca GKS de Corea del Sur para colombianos: requisitos y rol del TOPIK</a>.</p>
    `,
  },

  {
    slug: 'toefl-ibt-preparacion-guia-completa',
    title: 'TOEFL iBT: guía de preparación desde cero para colombianos',
    description:
      'Guía del TOEFL iBT vigente desde enero de 2026: tareas, escala de 1 a 6, diferencias con IELTS y plan de estudio de diez semanas.',
    metaTitle: 'TOEFL iBT: guía de preparación desde cero',
    metaDescription:
      'Estructura TOEFL 2026, escala de 1 a 6, diferencias con IELTS y un plan de estudio de diez semanas para las cuatro secciones.',
    date: '2026-05-20',
    updatedDate: '2026-08-21',
    readTime: 8,
    category: 'TOEFL',
    tags: ['TOEFL iBT', 'inglés', 'exámenes internacionales', 'Estados Unidos', 'universidad', 'preparación'],
    body: `
<p><strong>Actualización del 21 de agosto de 2026.</strong> Esta guía ya refleja el TOEFL iBT vigente desde el 21 de enero de 2026: nuevas tareas, Reading y Listening adaptativos y escala principal de 1 a 6. Durante la transición, ETS también reporta un equivalente total de 0 a 120.</p>
<h2>¿Qué es el TOEFL iBT y para qué sirve?</h2>
<p>El TOEFL iBT (Test of English as a Foreign Language, Internet-Based Test) es una prueba de inglés académico utilizada por instituciones educativas de numerosos países. Su aceptación y el resultado exigido dependen de cada universidad, facultad y programa.</p>
<p>Las principales razones para tomar el TOEFL:</p>
<ul>
  <li><strong>Admisión universitaria</strong>: muchas instituciones aceptan TOEFL, pero debes confirmar la versión, la banda total y cualquier mínimo por sección.</li>
  <li><strong>Becas y programas de intercambio</strong>: la convocatoria determina qué examen y qué resultado acepta.</li>
  <li><strong>Másteres y doctorados</strong>: un mismo campus puede fijar requisitos distintos por facultad.</li>
  <li><strong>Objetivos profesionales</strong>: algunos empleadores o entidades lo aceptan como evidencia de inglés; no debe asumirse que sirve para un trámite migratorio.</li>
</ul>

<h2>Estructura del TOEFL iBT desde enero de 2026</h2>
<p>El TOEFL iBT tarda aproximadamente <strong>dos horas incluyendo instrucciones</strong> y mantiene cuatro secciones en orden fijo:</p>
<ul>
  <li><strong>Reading (30 minutos base, 50 ítems)</strong> — Complete the Words, Read in Daily Life y Read an Academic Passage. Es adaptativo por módulos.</li>
  <li><strong>Listening (29 minutos base, 47 ítems)</strong> — Choose a Response, Conversation, Announcement y Academic Talk. También es adaptativo.</li>
  <li><strong>Writing (23 minutos, 12 ítems)</strong> — Build a Sentence, Write an Email y Write for an Academic Discussion.</li>
  <li><strong>Speaking (8 minutos, 11 ítems)</strong> — Listen and Repeat y Take an Interview. Las respuestas se graban.</li>
</ul>
<p>El puntaje principal es una banda de 1 a 6 para cada sección y para el resultado global. Reading y Listening pueden variar en tiempo e ítems porque el examen se adapta; las cifras anteriores son la estructura base publicada por ETS.</p>

<h2>¿Qué resultado necesitas?</h2>
<p>No existe un mínimo universal. ETS informa el resultado principal en una escala de <strong>1 a 6</strong> y, durante la transición, añade un equivalente global de 0 a 120. Consulta la página oficial del programa y revisa cuatro datos: banda total, mínimos por sección, versión aceptada y fecha máxima de validez. Si el requisito aún está publicado sobre 120, usa la tabla de equivalencia de ETS y confirma por escrito con admisiones.</p>

<h2>TOEFL vs IELTS: ¿cuál elegir?</h2>
<p>Esta es la pregunta que más recibe David en WeLearn. La respuesta honesta: depende de tu destino y tu perfil.</p>
<ul>
  <li><strong>Considera TOEFL</strong> si tu institución lo acepta y te sientes cómodo con una experiencia digital y Speaking grabado.</li>
  <li><strong>Considera IELTS</strong> si tu institución lo acepta y prefieres el Speaking con examinador humano.</li>
  <li><strong>Antes de pagar</strong>: confirma prueba, versión, resultado, modalidad y vigencia en la página oficial de tu programa.</li>
</ul>
<p>Diferencia clave de formato: en el TOEFL, Speaking se hace frente a un micrófono en solitario; en el IELTS, es una entrevista en vivo. Para algunos hispanohablantes, hablar solo a una pantalla resulta más difícil que con un interlocutor real.</p>

<h2>Los 3 errores más comunes en el TOEFL</h2>
<h3>Error 1: subestimar la sección de Listening</h3>
<p>Listening ya no es una colección de conferencias largas. Mezcla intervenciones muy breves con conversaciones, anuncios y charlas académicas. Auditar la sección mirando solo el primer clip lleva a una conclusión falsa sobre su dificultad.</p>
<p>La solución: entrena cada familia por separado. En Choose a Response practica intención y pragmática; en Conversation, Announcement y Academic Talk registra idea principal, cambios y ejemplos.</p>

<h3>Error 2: no practicar Speaking en voz alta</h3>
<p>El mayor problema de muchos hispanohablantes en Speaking es intentar usar la estrategia del formato anterior. Listen and Repeat exige conservar con precisión un mensaje oído; Take an Interview exige responder con claridad y desarrollo espontáneo. Las plantillas para las antiguas tareas integradas ya no son la ruta principal.</p>

<h3>Error 3: preparar las tareas anteriores de Writing</h3>
<p>Integrated Writing dejó de ser una tarea principal del TOEFL actualizado. La sección vigente combina reconstrucción gramatical, un email situado y una discusión académica. Practicar síntesis sigue siendo útil, pero no debe desplazar las tres tareas actuales.</p>

<h2>Plan de estudio de 10 semanas para tu banda objetivo</h2>
<h3>Semanas 1-2: diagnóstico y estructura</h3>
<ul>
  <li>Simulacro completo oficial (ETS ofrece uno gratuito en toefl.org).</li>
  <li>Identifica tu sección más débil.</li>
  <li>Empieza a escuchar 20 minutos diarios de inglés académico.</li>
</ul>
<h3>Semanas 3-5: ataque por sección</h3>
<ul>
  <li>Reading: alterna Complete the Words, textos de vida diaria y pasajes académicos. Clasifica cada error por tarea.</li>
  <li>Listening: practica clips breves y audios desarrollados; no uses una sola estrategia de notas para los cuatro tipos.</li>
  <li>Speaking: combina repetición exacta y respuestas de entrevista. Escucha cada grabación y escoge un solo objetivo de mejora.</li>
  <li>Writing: rota Build a Sentence, Write an Email y Academic Discussion dentro del tiempo actual.</li>
</ul>
<h3>Semanas 6-9: simulacros completos</h3>
<ul>
  <li>Uno o dos simulacros completos por semana en condiciones cronometradas reales.</li>
  <li>Análisis detallado de errores. No avances sin entender por qué te equivocaste.</li>
</ul>
<h3>Semana 10: consolidación</h3>
<ul>
  <li>Repaso de los modelos de respuesta de Writing que te funcionaron.</li>
  <li>Práctica de Speaking cronometrado.</li>
  <li>Nada nuevo. Confirma la logística del examen.</li>
</ul>

<h2>Recursos gratuitos recomendados</h2>
<ul>
  <li><strong>ETS.org</strong>: simulacros y materiales oficiales. La fuente más confiable.</li>
  <li><strong>TOEFL TestReady</strong>: un examen oficial gratuito con puntuación y feedback automatizado.</li>
  <li><strong><a href="/practica/toefl">Mapa TOEFL 2026 de WeLearn</a></strong>: práctica por tarea para las cuatro secciones.</li>
  <li><strong><a href="/examenes/toefl">20 simulacros WeLearn</a></strong>: recorridos originales de formato fijo para comparar tus intentos; no son pruebas oficiales ni adaptativas.</li>
</ul>
<p>Si buscas preparación guiada con tutor, puedes revisar cómo funciona nuestro programa de <a href="/clases-de-ingles">preparación para exámenes internacionales de inglés</a>.</p>
<p>Lee también: <a href="/blog/ielts-vs-toefl-cual-tomar-en-colombia">IELTS vs TOEFL en Colombia: ¿cuál es mejor para tu objetivo?</a> y <a href="/blog/toefl-ibt-estrategias-por-seccion">TOEFL iBT: estrategias por sección para subir el puntaje</a>.</p>
    `,
  },

  {
    slug: 'topik-1-preparacion-guia-para-principiantes',
    title: 'TOPIK I: cómo prepararlo desde cero y pasar al primer intento',
    description:
      'Guía completa del TOPIK I para hispanohablantes: qué evalúa, cómo se califica, materiales gratuitos y plan de estudio de 8 semanas para obtener el nivel 1 o 2.',
    metaTitle: 'TOPIK I: cómo prepararlo desde cero y aprobar',
    metaDescription:
      'Qué evalúa el TOPIK I, cómo se califica, qué materiales gratuitos sirven y un plan de ocho semanas para alcanzar el nivel 1 o 2.',
    date: '2026-05-22',
    updatedDate: '2026-10-24',
    readTime: 7,
    category: 'Coreano',
    tags: ['TOPIK', 'TOPIK I', 'coreano', 'examen coreano', 'Korea', 'certificación', 'principiantes'],
    body: `
<h2>¿Qué es el TOPIK I y por qué hacerlo?</h2>
<p>El TOPIK I (Test of Proficiency in Korean, nivel principiante-intermedio) es la certificación oficial de coreano del gobierno de Corea del Sur. Lo aplica el NIIED (National Institute for International Education) y se presenta en más de 70 países, incluyendo Colombia.</p>
<p>El TOPIK I cubre los niveles 1 y 2 del TOPIK (equivalentes aproximados a A1-A2 del MCER). No incluye escritura: solo Listening y Reading.</p>
<p>¿Para qué sirve tenerlo?</p>
<ul>
  <li><strong>Demostrar conocimiento certificado de coreano</strong> en tu CV o portafolio profesional.</li>
  <li><strong>Requisito previo para el TOPIK II</strong>: muchos aspirantes al Nivel 3 (necesario para becas GKS y universidades coreanas) empiezan demostrando con el I que tienen base sólida.</li>
  <li><strong>Aplicar a visas de trabajo básicas en Corea</strong>: algunos procesos aceptan TOPIK Nivel 2.</li>
  <li><strong>Motivación y estructura personal</strong>: preparar un examen real impone disciplina que el aprendizaje sin objetivo no tiene.</li>
</ul>

<h2>Estructura del TOPIK I</h2>
<p>El examen dura 100 minutos y tiene dos secciones:</p>
<ul>
  <li><strong>Listening (듣기) — 30 minutos, 30 preguntas</strong>: diálogos cortos, anuncios y conversaciones en coreano. Las grabaciones son claras y el vocabulario es cotidiano.</li>
  <li><strong>Reading (읽기) — 40 minutos, 40 preguntas</strong>: frases cortas, letreros, instrucciones sencillas, emails y textos breves. No requiere leer textos largos.</li>
</ul>
<p>El puntaje total va de 0 a 200 puntos:</p>
<ul>
  <li><strong>Nivel 1</strong>: 80 a 139 puntos. Puede comunicarse en coreano en situaciones básicas cotidianas.</li>
  <li><strong>Nivel 2</strong>: 140 a 200 puntos. Puede entender y comunicarse en contextos familiares y rutinarios con vocabulario ampliado.</li>
</ul>
<p>No existe puntaje de corte por sección: el total es lo que determina tu nivel.</p>

<h2>Vocabulario que necesitas para el TOPIK I</h2>
<p>Para el Nivel 1 necesitas dominar aproximadamente <strong>800 palabras</strong>. Para el Nivel 2, alrededor de <strong>1.500 a 2.000</strong>. Estas son las categorías prioritarias:</p>
<ul>
  <li>Saludos y presentaciones (안녕하세요, 감사합니다, 죄송합니다).</li>
  <li>Lugares (학교, 은행, 병원, 식당, 지하철).</li>
  <li>Tiempos y fechas (오늘, 어제, 내일, 월, 화, 수, 목, 금).</li>
  <li>Verbos cotidianos (가다, 오다, 먹다, 마시다, 사다, 공부하다).</li>
  <li>Números (sino-coreanos para cantidades y fechas, nativos para horas).</li>
  <li>Transporte, comida, tiempo atmosférico, trabajo básico.</li>
</ul>
<p>Un mazo de Anki con las 800 palabras más frecuentes del coreano cotidiano te cubre el Nivel 1. Para el Nivel 2 necesitas ampliar con vocabulario temático.</p>

<h2>Gramática esencial para el TOPIK I</h2>
<p>El TOPIK I no evalúa gramática en forma aislada, pero la gramática impregna todas las preguntas de lectura y escucha. Los patrones indispensables son:</p>
<ul>
  <li>Estructura SOV y partículas básicas: 은/는, 이/가, 을/를, 에, 에서, 와/과, 하고.</li>
  <li>Conjugación presente formal (-아요/어요) e informal (-아/어).</li>
  <li>Pasado (-았/었어요) y futuro (-ㄹ/을 거예요).</li>
  <li>Negación (안 + verbo, 못 + verbo).</li>
  <li>Expresiones de deseo (싶다), capacidad (수 있다/없다) y necesidad (해야 하다).</li>
  <li>Conectores básicos: 그리고, 그런데, 그래서, 하지만.</li>
</ul>

<h2>Plan de estudio de 8 semanas para TOPIK I Nivel 2</h2>
<h3>Semanas 1-2: Hangul + vocabulario de emergencia</h3>
<ul>
  <li>Si aún no dominas el Hangul: dedica la primera semana a leerlo y escribirlo con fluidez.</li>
  <li>Empieza con las primeras 200 palabras de frecuencia más alta.</li>
  <li>Escucha coreano cotidiano 15 minutos diarios (K-dramas para principiantes, Peppa Pig en coreano, etc.).</li>
</ul>
<h3>Semanas 3-5: gramática y vocabulario temático</h3>
<ul>
  <li>Estudia los patrones gramaticales del Nivel 1-2 de Talk to Me in Korean (lecciones gratuitas en su web).</li>
  <li>Amplía el vocabulario por temas: lugares, comida, transporte, salud.</li>
  <li>Practica dictado: escucha y escribe lo que entiendes. Mejora el Listening y el Hangul simultáneamente.</li>
</ul>
<h3>Semanas 6-7: simulacros TOPIK I</h3>
<ul>
  <li>Descarga exámenes anteriores del sitio oficial del TOPIK (topik.go.kr).</li>
  <li>Haz los últimos 3 exámenes completos en condiciones cronometradas.</li>
  <li>Analiza errores por tipo de pregunta (comprensión de conversaciones, comprensión de letreros, comprensión de textos cortos).</li>
</ul>
<h3>Semana 8: refuerzo y logística</h3>
<ul>
  <li>Repasa el vocabulario con el que más erraste.</li>
  <li>Practica las estrategias de eliminación en Reading.</li>
  <li>Confirma la sede del examen, documentos y horarios con semanas de anticipación (los cupos se agotan).</li>
</ul>
<p>Para comprobar qué partes de lectura necesitas reforzar, puedes hacer la <a href="/examenes/topik/practica/set-1">práctica TOPIK I automática y gratuita</a>. Su resultado es orientativo. Si prefieres revisar errores y organizar una ruta con una persona, mira cómo funcionan las <a href="/clases-de-coreano">clases de coreano con tutor</a>; la sesión con tutor es paga y te informamos el precio antes de agendar.</p>

<h2>¿Dónde se presenta el TOPIK en Colombia?</h2>
<p>El TOPIK en Colombia generalmente se presenta en Bogotá, en la embajada de Corea o en alianza con universidades con departamento de estudios coreanos. Las convocatorias se abren una o dos veces por año. Sigue la página del NIIED y del Centro Cultural Coreano para las fechas.</p>
<p>Importante: inscríbete temprano. Los cupos en Colombia son limitados y suelen agotarse en días.</p>

<h2>¿Es el TOPIK I asequible para alguien que estudia solo?</h2>
<p>Sí — es uno de los exámenes de idiomas más asequibles de preparar de forma autónoma, por dos razones:</p>
<ol>
  <li>El material oficial está completamente disponible gratis en topik.go.kr (todos los exámenes anteriores con respuestas).</li>
  <li>El vocabulario y la gramática del Nivel 1-2 son limitados y sistemáticos. No hay ambigüedades.</li>
</ol>
<p>El mayor reto no es el contenido: es la constancia. El coreano requiere práctica diaria. Veinte días de estudio intensivo no reemplazan seis meses de trabajo regular. Si quieres un plan estructurado con tutor desde el primer día, conoce nuestras <a href="/clases-de-coreano">clases de coreano con preparación TOPIK</a> incluida.</p>
<p>Lee también: <a href="/blog/topik-i-vs-topik-ii-diferencias">TOPIK I vs TOPIK II: diferencias clave y cuál presentar según tu nivel</a> y <a href="/blog/aprender-coreano-desde-cero-guia-colombia">Aprender coreano desde cero en Colombia: la guía completa para 2026</a>.</p>
    `,
  },
  {
    slug: 'ielts-vs-toefl-cual-tomar-en-colombia',
    title: 'IELTS vs TOEFL en Colombia: ¿cuál es mejor para tu objetivo?',
    description:
      'Comparación completa entre IELTS y TOEFL iBT: diferencias de formato, puntajes, reconocimiento en universidades y cuál elegir según tu meta (migración, maestría o trabajo).',
    date: '2026-05-26',
    updatedDate: '2026-08-21',
    readTime: 8,
    category: 'IELTS',
    tags: ['IELTS', 'TOEFL', 'inglés', 'exámenes internacionales', 'migración', 'Colombia', 'comparación'],
    body: `
<p><strong>Actualización del 21 de agosto de 2026.</strong> La comparación ya usa el TOEFL vigente desde enero de 2026: Reading y Listening adaptativos, nuevas tareas de Speaking y Writing y escala principal de 1 a 6.</p>
<h2>La pregunta que todos hacen primero</h2>
<p>Cada semana, decenas de colombianos buscan la misma respuesta: "¿IELTS o TOEFL?". Ambos exámenes certifican competencia en inglés para contextos académicos y profesionales. Pero no son intercambiables: su formato, su costo, su reconocimiento y sus exigencias técnicas son significativamente diferentes.</p>
<p>Esta guía te da la respuesta directa según tu objetivo específico.</p>

<h2>Diferencias fundamentales de formato</h2>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Aspecto</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">IELTS Academic</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">TOEFL iBT</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Duración total</td>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">2 h 45 min</td>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">~2 horas con instrucciones</td>
    </tr>
    <tr>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Speaking</td>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Cara a cara con examinador</td>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Frente al computador (grabado)</td>
    </tr>
    <tr>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Escala de puntaje</td>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">0–9 (bandas)</td>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">1–6; equivalente 0–120 en transición</td>
    </tr>
    <tr>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Validez</td>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">2 años</td>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">2 años</td>
    </tr>
    <tr>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Costo aproximado en Colombia</td>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Consultar tarifa oficial al reservar</td>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">ETS muestra la tarifa al elegir Colombia</td>
    </tr>
    <tr>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Sede en Colombia</td>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Bogotá, Medellín, Cali, Barranquilla, Bucaramanga</td>
      <td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">La agenda ETS muestra sedes y fechas disponibles</td>
    </tr>
  </tbody>
</table>

<h2>¿Cuál elegir según tu objetivo?</h2>
<h3>Si quieres emigrar a Canadá, Australia o UK</h3>
<p>No elijas por popularidad. Cada programa migratorio publica una lista cerrada de pruebas, versiones y resultados aceptados, y esa lista puede cambiar. Abre primero el sitio oficial del gobierno correspondiente y confirma si necesitas IELTS General Training u otra prueba específica; una aceptación universitaria del TOEFL no implica aceptación migratoria.</p>

<h3>Si quieres hacer una maestría en EE.UU. o Canadá</h3>
<p>Revisa la página oficial del programa. Si acepta TOEFL iBT e IELTS Academic, compara el formato y el resultado requerido antes de decidir. Una beca puede fijar condiciones diferentes a las de la universidad.</p>

<h3>Si quieres hacer una maestría en Europa o Australia</h3>
<p>Comprueba qué prueba y modalidad acepta el programa. IELTS Academic aparece con frecuencia, pero no debe asumirse sin revisar la convocatoria concreta.</p>

<h3>Si vas a trabajar en una empresa multinacional en Colombia</h3>
<p>Pregunta primero a recursos humanos si realmente exige una certificación y cuál. Si acepta ambas, elige según el formato y la disponibilidad; muchas empresas evalúan el inglés directamente en la entrevista.</p>

<h2>La gran diferencia práctica: el Speaking</h2>
<p>Aquí está la diferencia que cambia el desempeño de la mayoría de candidatos:</p>
<ul>
  <li><strong>IELTS Speaking</strong>: entrevista de 11-14 minutos con un examinador humano en persona. Más natural para personas que se sienten cómodas conversando. Muchos lo encuentran menos intimidante porque es como una conversación.</li>
  <li><strong>TOEFL Speaking</strong>: 11 intervenciones en unos 8 minutos, repartidas entre Listen and Repeat y Take an Interview. Hablas hacia un micrófono y las respuestas se graban.</li>
</ul>
<p><strong>Si hablar en inglés con personas te resulta más fácil que hablar solo:</strong> elige IELTS.<br />
<strong>Si el nerviosismo frente a un humano te bloquea:</strong> elige TOEFL.</p>

<h2>¿Cuál es más difícil?</h2>
<p>No hay un consenso absoluto. Depende de tus fortalezas:</p>
<ul>
  <li>Reading y Listening del TOEFL son adaptativos; en IELTS todos reciben el mismo recorrido de una versión determinada.</li>
  <li>El Writing del IELTS Task 1 (describir un gráfico) no tiene equivalente en el TOEFL y puede sorprender a quienes no se preparan para él.</li>
  <li>El TOEFL 2026 mezcla tareas breves y situadas —palabras incompletas, mensajes, respuestas pragmáticas, emails y entrevistas— que no deben prepararse con el mapa anterior.</li>
</ul>

<h2>Los cinco datos que debes confirmar</h2>
<ul>
  <li>Nombre y versión exacta de la prueba aceptada.</li>
  <li>Resultado total y cualquier mínimo por sección.</li>
  <li>Modalidad permitida: centro, computador o desde casa.</li>
  <li>Vigencia máxima y fecha límite de envío.</li>
  <li>Si la beca, visa y universidad aplican requisitos distintos.</li>
</ul>

<h2>Mi recomendación final</h2>
<p>Si tienes un objetivo específico: sigue al destino, no al examen. Revisa los requisitos de la universidad o el programa migratorio al que aplicas y usa el puntaje que piden.</p>
<p>Si todavía no tienes un destino definido, espera antes de pagar un examen oficial. Empieza por un diagnóstico, reduce tu lista de destinos y presenta la prueba que acepten todos o la mayoría de tus programas reales.</p>
<p>En cualquier caso, la preparación estructurada hace la diferencia. Puedes ver cómo abordamos ambos exámenes en nuestro programa de <a href="/clases-de-ingles">preparación para certificaciones de inglés</a>, o hacer un <a href="/examenes">simulacro gratuito de IELTS o TOEFL</a> para saber dónde estás ahora.</p>
<p>Lee también: <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS: guía práctica para hispanohablantes</a> y <a href="/blog/cuanto-cuesta-el-ielts-en-colombia-2026">¿Cuánto cuesta el IELTS en Colombia en 2026?</a>.</p>
    `,
  },
  {
    slug: 'ingles-para-trabajar-en-empresas-multinacionales',
    title: 'Inglés para trabajar en empresas multinacionales en Colombia: nivel, certificaciones y cómo lograrlo',
    description:
      'Qué nivel de inglés exigen Samsung, Deloitte, Accenture y otras multinacionales en Colombia, qué certificaciones tienen más peso y el plan realista para llegar ahí.',
    metaTitle: 'Inglés para multinacionales en Colombia: qué nivel piden',
    metaDescription:
      'Qué nivel exigen Samsung, Deloitte, Accenture y otras multinacionales en Colombia, qué certificaciones pesan más y el plan para llegar.',
    date: '2026-05-28',
    updatedDate: '2026-05-30',
    readTime: 8,
    category: 'IELTS',
    tags: ['inglés profesional', 'multinacionales', 'Colombia', 'IELTS', 'B2', 'trabajo', 'carrera'],
    body: `
<h2>La realidad del inglés en el mercado laboral colombiano</h2>
<p>Colombia tiene hoy más de 800 empresas multinacionales con operaciones activas, concentradas en Bogotá, Medellín, Cali y Bucaramanga. Samsung, Deloitte, Accenture, Nestlé, P&G, KPMG, Siemens, Amazon, Oracle y decenas más tienen equipos locales que trabajan en inglés a diario — con clientes, proveedores y colegas internacionales.</p>
<p>El problema: la mayoría de los profesionales colombianos subestiman el nivel real que se exige y sobreestiman el que tienen.</p>
<p>Según el EF English Proficiency Index, Colombia ocupa consistentemente posiciones en el nivel "Bajo" entre los países latinoamericanos evaluados. El resultado: el inglés se ha convertido en uno de los filtros más efectivos para acceder a los salarios más altos del mercado laboral formal.</p>

<h2>¿Qué nivel de inglés exigen realmente las multinacionales?</h2>
<p>La respuesta varía según el área y el nivel de seniority, pero estos son los estándares más comunes:</p>
<ul>
  <li><strong>Roles de entrada (Junior / Analista)</strong>: B1 funcional — leer documentos en inglés, escribir emails simples, entender instrucciones en inglés. El mínimo para muchos filtros de HR.</li>
  <li><strong>Roles de ejecución (Semi-senior / Consultor)</strong>: B2 sólido — reuniones en inglés con nativos, reportes en inglés, presentaciones a clientes internacionales. El nivel real de trabajo diario.</li>
  <li><strong>Roles de liderazgo (Senior / Manager / Director)</strong>: C1 — negociación, presentaciones ejecutivas, comunicación con C-level internacional. Aquí la fluidez sin esfuerzo se vuelve no negociable.</li>
</ul>
<p>El B2 es el umbral crítico. Es donde se concentra la mayor parte del mercado: suficiente para hacer el trabajo real, suficiente para no quedar fuera de una promoción, suficiente para que un recruiter no rechace tu perfil en los primeros treinta segundos.</p>

<h2>¿Qué certificaciones tienen más peso?</h2>
<p>En el entorno corporativo colombiano, las certificaciones de inglés funcionan de dos maneras: como filtro de entrada en los procesos de selección, y como credencial en el CV que abre conversaciones.</p>

<h3>IELTS Academic o IELTS General Training</h3>
<p>Es la certificación más reconocida globalmente y, por tanto, la que más abre puertas en multinacionales con operaciones en Europa, Asia y Oceanía (Nestlé, Unilever, SAP, Siemens). Un Band 7.0 equivale a C1 en el MCER y es señal clara de dominio profesional. Band 6.5 corresponde a B2 avanzado.</p>

<h3>TOEFL iBT</h3>
<p>Preferido por empresas con sede en EE.UU. (IBM, Oracle, Amazon, Accenture). Un puntaje de 90+ en el TOEFL iBT señala B2-C1. Si el destino de tu carrera es trabajar con clientes o socios norteamericanos, el TOEFL tiene más peso que el IELTS en ese contexto específico.</p>

<h3>Cambridge B2 First (FCE) o Cambridge C1 Advanced (CAE)</h3>
<p>Certificaciones del British Council altamente reconocidas en el sector financiero (banca, consultoría, seguros) y en industrias con fuerte presencia europea. No tienen fecha de vencimiento —son certificaciones permanentes, lo cual las hace convenientes para poner en el CV.</p>

<h3>¿Y el inglés "sin certificación"?</h3>
<p>En roles de entrada, muchas empresas hacen una prueba interna (Versant, ILEC Test, o una entrevista en inglés) en lugar de exigir certificación. Pero para roles de liderazgo y para procesos de selección competitivos, una certificación internacional elimina la ambigüedad —es una credencial verificable que ahorra tiempo al evaluador.</p>

<h2>Las habilidades que más diferencian en el entorno corporativo</h2>
<p>El inglés profesional no es solo gramática avanzada. Las áreas que más distinguen a los candidatos con experiencia corporativa son:</p>

<h3>Reuniones en inglés (Meetings English)</h3>
<p>Saber cómo tomar la palabra sin interrumpir abruptamente (<em>"If I may add..."</em>, <em>"Building on what you said..."</em>), cómo reformular lo que entendiste (<em>"So what you're saying is..."</em>) y cómo hacer preguntas de clarificación (<em>"Could you elaborate on...?"</em>) — estas micro-habilidades son invisibles en el aula pero determinantes en una reunión real con un cliente de Frankfurt o Chicago.</p>

<h3>Email profesional</h3>
<p>El email de trabajo tiene un registro muy específico: directo, cortés, orientado a la acción. Los errores más comunes de hispanohablantes son la traducción literal del español (demasiado formal y largo) y el uso excesivo de fórmulas de cortesía que en inglés suenan arcaicas. Un email bien escrito en inglés dice en tres líneas lo que el interlocutor necesita saber y qué acción se espera de él.</p>

<h3>Presentaciones y storytelling</h3>
<p>En inglés corporativo, las presentaciones siguen estructuras muy específicas (Situation–Complication–Resolution, o la estructura STAR para reportes de gestión). Saber armar y ejecutar estas estructuras en inglés es lo que diferencia a quien "se defiende en inglés" de quien realmente comunica.</p>

<h2>Plan realista para pasar de B1 a B2 trabajando</h2>
<p>Este es el escenario más común: profesional con inglés de colegio o universidad, puede leer y entender, pero se bloquea al hablar o escribir. Con una carga laboral de 8-10 horas diarias, el plan tiene que ser eficiente.</p>

<h3>Primeros 30 días: inmersión pasiva + diagnóstico</h3>
<ul>
  <li>Cambia el idioma de tu teléfono, laptop y aplicaciones de trabajo al inglés. Fricción diaria sin costo de tiempo.</li>
  <li>Escucha podcasts de tu industria en inglés durante el desplazamiento diario (Lex Fridman, HBR IdeaCast, McKinsey Global Institute). El oído se adapta más rápido cuando el contenido es relevante.</li>
  <li>Haz una prueba de nivel gratuita para saber dónde estás exactamente: B1 alto, B2 bajo, etc.</li>
</ul>

<h3>Meses 2–4: trabajo activo en producción</h3>
<ul>
  <li><strong>Escribe un párrafo en inglés cada día</strong>: resumen de la reunión del día, opinión sobre un artículo de tu industria, descripción de un proceso. El escribir regularmente consolida la gramática más que cualquier ejercicio descontextualizado.</li>
  <li><strong>Una clase de conversación guiada por semana</strong>: el bloqueo al hablar se resuelve hablando, no estudiando gramática. Cuarenta y cinco minutos semanales con un tutor que corrija en tiempo real avanzan más que dos horas de app.</li>
  <li><strong>Simulacros de presentaciones</strong>: practica en voz alta las presentaciones que harás en el trabajo, primero en español, luego en inglés.</li>
</ul>

<h3>Meses 5–6: certificación</h3>
<ul>
  <li>Con B2 consolidado, 6-8 semanas de preparación específica para el IELTS o TOEFL son suficientes para obtener una certificación que lo demuestre.</li>
  <li>La certificación no es el objetivo: el inglés funcional lo es. La certificación es la demostración verificable.</li>
</ul>

<h2>El ROI del inglés profesional en Colombia</h2>
<p>Los datos son concretos: según estudios del mercado laboral colombiano, un profesional con nivel B2 certificado gana en promedio entre 30% y 60% más que uno con el mismo perfil técnico pero sin inglés funcional, en sectores como consultoría, tecnología, banca y manufactura. En roles con reporte a matrices internacionales, la brecha es aún mayor.</p>
<p>No es un beneficio abstracto: el inglés en el entorno corporativo colombiano es una habilidad con retorno financiero directo y medible.</p>

<h2>Por dónde empezar</h2>
<p>Si ya estás en B1 y tu objetivo es llegar a B2 con orientación al mundo profesional, la ruta más eficiente combina trabajo en producción (hablar y escribir) con retroalimentación real de un tutor — no solo apps ni cursos grabados.</p>
<p>En WeLearn trabajamos inglés profesional con enfoque en el entorno corporativo latinoamericano: reuniones, presentaciones, emails y preparación para IELTS o TOEFL si lo necesitas. Puedes <a href="/clases-de-ingles">conocer cómo funcionan las clases de inglés</a> o hacer un <a href="/examenes">simulacro gratuito de IELTS</a> para ver tu nivel actual antes de decidir cualquier cosa.</p>
<p>Lee también: <a href="/blog/niveles-de-ingles-a1-a2-b1-b2-c1-c2">Niveles de inglés A1–C2: qué significa cada uno y para qué sirve</a> y <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS: guía práctica para hispanohablantes</a>.</p>
    `,
  },
  {
    slug: 'beca-gks-corea-del-sur-para-colombianos',
    title: 'Beca GKS de Corea del Sur para colombianos: requisitos, cómo aplicar y el rol del TOPIK',
    description:
      'Todo lo que necesitas saber sobre la Beca GKS del gobierno coreano: quién puede aplicar, qué cubre, qué nivel de TOPIK se requiere y cómo aumentar tus probabilidades desde Colombia.',
    date: '2026-05-29',
    readTime: 9,
    category: 'Coreano',
    tags: ['beca GKS', 'estudiar en Corea', 'TOPIK', 'coreano', 'Colombia', 'beca gobierno coreano', 'NIIED'],
    body: `
<h2>¿Qué es la Beca GKS y por qué importa?</h2>
<p>La Beca GKS (Global Korea Scholarship), también conocida como Beca KGSP, es el programa de becas del gobierno de Corea del Sur para estudiantes extranjeros. Es administrada por el NIIED (National Institute for International Education) bajo el Ministerio de Educación de Corea y es, sin duda, una de las becas más completas para estudiar en Asia.</p>
<p>Cada año, Colombia tiene un cupo asignado de becas a través de dos canales: la vía Embajada (Embassy Track) y la vía Universidad (University Track). Los colombianos que logran esta beca acceden a estudios en universidades coreanas de primer nivel —SKY (Seoul National University, Korea University, Yonsei University), KAIST, POSTECH y muchas más— con gastos casi completamente cubiertos.</p>

<h2>¿Qué cubre la Beca GKS?</h2>
<p>Esta es la razón por la que la GKS es tan buscada. A diferencia de becas parciales, la GKS cubre prácticamente todo:</p>
<ul>
  <li><strong>Tiquete de avión</strong>: ida a Corea al inicio del programa y regreso al terminar.</li>
  <li><strong>Matrícula completa</strong>: todos los semestres del programa de posgrado (maestría: 2 años, doctorado: 3 años) o pregrado (4 años).</li>
  <li><strong>Mensualidad de manutención</strong>: entre 900.000 y 1.100.000 won coreanos mensuales (equivalente a aproximadamente $600–750 USD). Cubre alojamiento y comida básica.</li>
  <li><strong>Seguro médico</strong>: cobertura durante toda la estadía.</li>
  <li><strong>Programa de coreano</strong>: un año de clases de idioma coreano antes del inicio del programa académico. La mayoría de becarios llegan sin coreano y aprenden durante este año preparatorio.</li>
  <li><strong>Beneficio adicional</strong>: si llegas con TOPIK Nivel 5 o superior, recibes un bono económico extra durante el año de idioma.</li>
</ul>
<p>Para un colombiano, esto significa estudiar gratis en una de las mejores universidades de Asia, con mensualidad incluida, en un país con altísima calidad de vida y seguridad. El valor de la beca por año supera los 30.000 USD.</p>

<h2>Requisitos para aplicar desde Colombia</h2>
<p>Los requisitos varían ligeramente según el nivel (pregrado vs. posgrado) y el track (Embajada vs. Universidad), pero los puntos comunes son:</p>

<h3>Requisitos generales</h3>
<ul>
  <li><strong>Nacionalidad</strong>: colombiana (no puedes tener ciudadanía coreana).</li>
  <li><strong>Edad</strong>: para pregrado, menor de 25 años al momento de la aplicación. Para posgrado, menor de 40 años.</li>
  <li><strong>Promedio académico</strong>: GPA mínimo de 2.64 sobre 4.0 (equivalente a aproximadamente 3.5 sobre 5 en Colombia). En la práctica, los seleccionados tienen promedios mucho más altos.</li>
  <li><strong>Salud</strong>: certificado médico oficial.</li>
  <li><strong>No ser ciudadano coreano</strong>: ni el solicitante ni sus padres.</li>
</ul>

<h3>Requisitos de idioma</h3>
<p>Este es el punto donde muchos colombianos tienen dudas. La respuesta directa: <strong>no es obligatorio llegar con coreano</strong>. El programa incluye un año de inmersión en coreano antes del programa académico.</p>
<p>Sin embargo:</p>
<ul>
  <li>Si presentas TOPIK Nivel 3 o superior al aplicar, aumentas significativamente tu perfil competitivo frente a otros candidatos.</li>
  <li>Si presentas TOPIK Nivel 5 o superior, recibes el bono adicional durante el año de idioma y puedes omitir el año preparatorio si el programa lo permite.</li>
  <li>No tener TOPIK no elimina tu candidatura, pero en un proceso altamente competitivo, tenerlo (incluso nivel 1 o 2) diferencia tu expediente.</li>
</ul>
<p>El requisito de inglés varía: algunas universidades exigen TOEFL 80+ o IELTS 6.0+ para los programas dictados en inglés. Para programas en coreano, el inglés es opcional.</p>

<h2>Los dos tracks de aplicación: Embassy vs. University</h2>
<h3>Embassy Track (Vía Embajada)</h3>
<p>La aplicación va directamente a través de la Embajada de Corea en Bogotá. El NIIED asigna a Colombia un número de cupos anual (generalmente entre 10 y 20 para todos los niveles). Tú postulas a la Embajada indicando tres universidades de preferencia, y si eres seleccionado, el NIIED asigna la universidad.</p>
<p><strong>Ventaja</strong>: puedes aplicar sin contacto previo con ninguna universidad coreana.<br />
<strong>Desventaja</strong>: la competencia es muy alta y la asignación de universidad no está garantizada.</p>

<h3>University Track (Vía Universidad)</h3>
<p>Contactas directamente con la universidad coreana que te interesa, que tiene cupos GKS propios asignados por el NIIED. Aplicas primero a la universidad, y si ella te selecciona, procesa tu beca con el NIIED.</p>
<p><strong>Ventaja</strong>: te asegura la universidad específica que quieres; el proceso es más directo con los departamentos.<br />
<strong>Desventaja</strong>: requiere contacto proactivo con la universidad y, en muchos casos, cartas de recomendación de profesores del departamento.</p>

<h2>Calendario aproximado del proceso</h2>
<p>Las fechas varían año a año, pero el ciclo general es:</p>
<ul>
  <li><strong>Septiembre – Octubre</strong>: el NIIED publica la convocatoria para el año siguiente. La Embajada de Corea en Colombia anuncia los detalles locales.</li>
  <li><strong>Octubre – Enero</strong>: período de aplicación. Reúnes y envías toda la documentación.</li>
  <li><strong>Febrero – Abril</strong>: evaluación de expedientes, entrevistas (en algunos casos).</li>
  <li><strong>Mayo – Junio</strong>: anuncio de seleccionados preliminares.</li>
  <li><strong>Agosto – Septiembre</strong>: llegada a Corea, inicio del año de idioma.</li>
</ul>
<p><strong>Importante</strong>: el TOPIK se presenta una o dos veces al año en Colombia (generalmente en abril y octubre). Si quieres tener TOPIK Nivel 3 para la próxima convocatoria, necesitas empezar a prepararte con suficiente anticipación.</p>

<h2>¿Cuán competitivo es el proceso?</h2>
<p>Muy. En el Embassy Track, los cupos para Colombia suelen ser escasos frente a la cantidad de aplicantes. Un perfil competitivo típico de seleccionado colombiano tiene:</p>
<ul>
  <li>GPA de 4.3/5.0 o superior.</li>
  <li>Experiencia de investigación o práctica relevante para el área de estudio.</li>
  <li>Al menos TOPIK Nivel 2 (Nivel 3 es mejor).</li>
  <li>Carta de motivación específica y precisa sobre el plan de estudios en Corea.</li>
  <li>Cartas de recomendación de profesores que conocen el trabajo del estudiante.</li>
  <li>Propuesta de investigación clara (para posgrado).</li>
</ul>

<h2>El rol del coreano en tu candidatura</h2>
<p>El punto que más subestiman los aplicantes colombianos: aprender coreano antes de aplicar no es solo una ventaja competitiva — es una señal al comité evaluador de que el compromiso es real.</p>
<p>Un evaluador del NIIED que lee dos expedientes similares en contenido académico, pero uno tiene TOPIK Nivel 2 y el otro no tiene ninguna evidencia de haber estudiado coreano, tiene un criterio de diferenciación muy claro: el que estudió coreano demuestra que planificó, se preparó y tiene conexión genuina con Corea.</p>
<p>Llegar con TOPIK Nivel 3 es aún más poderoso: significa que puedes comunicarte en coreano cotidiano, que el año de idioma será de consolidación y no de construcción desde cero, y que tu integración en la universidad será más efectiva.</p>

<h2>Por dónde empezar si quieres aplicar a la GKS</h2>
<ol>
  <li><strong>Define tu área de estudio</strong>: la GKS cubre casi todas las disciplinas. La carta de motivación y la propuesta deben ser específicas — no basta con "quiero estudiar en Corea".</li>
  <li><strong>Revisa las universidades que te interesan</strong>: el NIIED publica la lista de universidades participantes. Muchas tienen programas en inglés además de en coreano.</li>
  <li><strong>Empieza el coreano ahora</strong>: si la convocatoria es en octubre y hoy es mayo, tienes 5 meses para alcanzar TOPIK Nivel 1 o 2. Con preparación constante y un método estructurado, es completamente alcanzable.</li>
  <li><strong>Sigue a la Embajada de Corea en Colombia</strong>: en sus redes y sitio web anuncian las convocatorias con todos los detalles locales.</li>
  <li><strong>Prepara el inglés si el programa lo requiere</strong>: algunos programas son en inglés y exigen TOEFL o IELTS. Prepara los dos certificados en paralelo si puedes.</li>
</ol>

<h2>El camino empieza ahora</h2>
<p>La Beca GKS no es un sueño inalcanzable para colombianos. Es un proceso planificado. Y el coreano es el elemento que más puedes controlar desde hoy: no depende de tu historial académico pasado ni de tus cartas de recomendación — depende de que empieces a estudiarlo con método.</p>
<p>Si tu meta es llegar al TOPIK Nivel 3 para la próxima convocatoria GKS, necesitas un plan de 8 a 12 meses. Puedes <a href="/clases-de-coreano">conocer cómo funciona nuestro método de coreano</a> — diseñado específicamente para hispanohablantes con objetivos concretos como el TOPIK — o leer primero nuestra <a href="/blog/aprender-coreano-desde-cero-guia-colombia">guía completa para aprender coreano desde cero en Colombia</a>.</p>
<p>Lee también: <a href="/blog/topik-1-preparacion-guia-para-principiantes">TOPIK I: cómo prepararlo desde cero y pasar al primer intento</a> y <a href="/blog/topik-i-vs-topik-ii-diferencias">TOPIK I vs TOPIK II: diferencias clave y cuál presentar según tu nivel</a>.</p>
    `,
  },
  {
    slug: 'aprender-idiomas-con-series-y-peliculas',
    title: 'Cómo aprender idiomas con series y películas: lo que funciona y lo que no',
    description:
      'La guía honesta sobre aprender idiomas con Netflix y K-dramas: qué funciona según la lingüística, cómo estructurar la práctica y por qué hacerlo sin método no da resultados.',
    metaTitle: 'Aprender idiomas con series: qué funciona y qué no',
    metaDescription:
      'Qué dice la lingüística sobre aprender con Netflix y K-dramas, cómo estructurar la práctica y por qué sin método no da resultado.',
    date: '2026-05-29',
    readTime: 7,
    category: 'Coreano',
    tags: ['aprender idiomas', 'Netflix', 'K-dramas', 'input comprensible', 'inmersión', 'coreano', 'inglés'],
    body: `
<h2>El mito y la realidad de aprender con series</h2>
<p>Hay dos versiones de esta historia. La primera: "Me volví fluido en japonés viendo anime". La segunda: "Llevo dos años viendo K-dramas y todavía no entiendo nada". Ambas son reales, y la diferencia no está en las series — está en cómo las usas.</p>
<p>La investigación en adquisición de segundas lenguas tiene una respuesta clara: la exposición pasiva a contenido en el idioma objetivo produce resultados limitados por sí sola. La exposición <em>activa</em>, estructurada y comprensible, produce resultados extraordinarios. La serie o película es el material — no el método.</p>

<h2>Por qué el cerebro aprende idiomas con contenido audiovisual</h2>
<p>La teoría del input comprensible de Stephen Krashen, refinada por décadas de investigación posterior, establece que el idioma se adquiere cuando entendemos mensajes ligeramente por encima de nuestro nivel actual (i+1: comprensible, pero con algo nuevo). Las series crean las condiciones perfectas para esto:</p>
<ul>
  <li><strong>Contexto visual enriquecido</strong>: el lenguaje corporal, las expresiones faciales y los objetos en pantalla dan pistas del significado que no existen en el texto escrito.</li>
  <li><strong>Variedad de registros</strong>: las series mezclan lenguaje formal e informal, coloquial y técnico, dialectos y acentos.</li>
  <li><strong>Repetición contextualizada</strong>: los mismos personajes usan las mismas frases en múltiples episodios. La exposición repetida sin memorización forzada es la condición ideal para la adquisición.</li>
  <li><strong>Motivación intrínseca</strong>: si te engancha el drama, sigues. El interés genuino sostiene las horas de exposición necesarias para aprender.</li>
</ul>

<h2>Lo que sí funciona: el método activo con series</h2>
<h3>1. Subtítulos en el idioma que estás aprendiendo (no en español)</h3>
<p>Este es el cambio más importante y el más difícil de hacer. Los subtítulos en español te hacen leer español mientras escuchas el idioma objetivo — el cerebro toma el camino fácil y no procesa el idioma de la pantalla.</p>
<p>Los subtítulos en el idioma que aprendes obligan al cerebro a conectar el audio con el texto en ese idioma. Al principio es incómodo; en semanas, el oído empieza a separar sonidos y reconocer palabras.</p>
<p>Progresión recomendada: subtítulos en español (para entender el contenido) → subtítulos en el idioma objetivo → sin subtítulos.</p>

<h3>2. La pausa activa</h3>
<p>Cuando escuchas una frase interesante — una expresión que no conocías, una estructura que notas por primera vez — pausa. Repite en voz alta. Busca el significado si no lo intuyes. Escribe la frase en tu cuaderno o app de notas. Continúa.</p>
<p>No necesitas pausar en cada frase desconocida (eso haría la experiencia miserable). Escoge las que te resulten especialmente útiles o recurrentes.</p>

<h3>3. Shadowing</h3>
<p>Pausa en una línea de diálogo que te guste. Repite imitando exactamente la entonación, velocidad y ritmo del personaje — no solo las palabras. Este ejercicio, llamado shadowing, es uno de los métodos más efectivos para mejorar la pronunciación y la fluidez porque activa la memoria muscular del habla.</p>

<h3>4. El episodio doble</h3>
<p>Ve el mismo episodio dos veces seguidas. En el primer visionado: subtítulos en el idioma objetivo, disfruta la historia. En el segundo visionado: sin subtítulos, enfócate en el audio. La segunda vuelta es sorprendentemente diferente — entiendes mucho más porque ya conoces el contexto.</p>

<h3>5. Language Reactor (extensión Chrome)</h3>
<p>Esta extensión gratuita para Chrome convierte Netflix y YouTube en una herramienta de aprendizaje: muestra los subtítulos en dos idiomas simultáneamente, permite pausar al hacer clic en cualquier palabra para ver su definición, y guarda el vocabulario nuevo automáticamente para revisión posterior. Es el puente perfecto entre el entretenimiento pasivo y el aprendizaje activo.</p>

<h2>Lo que no funciona</h2>
<h3>Ver en español con audio original</h3>
<p>Si el audio es en español (doblado), no estás aprendiendo el idioma objetivo. Si el audio está en el idioma y los subtítulos en español, el cerebro lee español y el input del idioma objetivo queda en segundo plano. Parece útil — no lo es.</p>

<h3>Ver sin ningún nivel base</h3>
<p>Si tu nivel de coreano es cero, ver un K-drama sin ninguna base te enseñará muy poco. El input comprensible requiere que tengas al menos un nivel mínimo (A1) para que el cerebro pueda "anclar" el nuevo vocabulario a algo conocido. Las series son potentes a partir del nivel A2.</p>

<h3>Ver horas seguidas sin aplicar lo aprendido</h3>
<p>Cuatro horas de serie el fin de semana sin producción durante la semana produce resultados mínimos. El idioma se consolida cuando <em>usas</em> lo que aprendiste: conversación, escritura, notas en el idioma. Las series deben ser el insumo, no el único actividad.</p>

<h2>Las mejores series para aprender idiomas</h2>
<h3>Para aprender coreano</h3>
<ul>
  <li><strong>My Mister (나의 아저씨)</strong>: diálogos lentos y naturales, vocabulario cotidiano, sin jerga excesiva. Ideal para principiantes intermedios.</li>
  <li><strong>Reply 1988 (응답하라 1988)</strong>: lenguaje informal, coloquial, natural. Excelente para practicar el registro cotidiano.</li>
  <li><strong>Goblin (도깨비)</strong>: mezcla de lenguaje formal e informal. Vocabulario rico sin ser académico.</li>
  <li><strong>Running Man (YouTube)</strong>: para escucha de coreano conversacional rápido y coloquial.</li>
</ul>

<h3>Para aprender inglés</h3>
<ul>
  <li><strong>The Crown</strong>: inglés claro, articulado, con vocabulario rico y formal. Excelente para preparar IELTS.</li>
  <li><strong>Friends</strong>: inglés americano cotidiano, velocidad moderada, expresiones muy frecuentes. Clásico del aprendizaje.</li>
  <li><strong>Suits</strong>: inglés de negocios y legal. Perfecto para profesionales que necesitan inglés corporativo.</li>
  <li><strong>Breaking Bad</strong>: inglés americano variado, desde coloquial hasta técnico. Para nivel intermedio-avanzado.</li>
</ul>

<h3>Para aprender alemán</h3>
<ul>
  <li><strong>Dark (Dark)</strong>: alemán estándar, bien articulado, vocabulario variado. Tiene subtítulos oficiales de Netflix en alemán.</li>
  <li><strong>Babylon Berlin</strong>: alemán histórico con lenguaje colorido. Para nivel intermedio.</li>
</ul>

<h2>La integración con un método estructurado</h2>
<p>Las series funcionan como complemento, no como reemplazo, de un método estructurado. El rol de cada uno es claro:</p>
<ul>
  <li><strong>El método</strong> te da la gramática, el vocabulario base y la producción activa (hablar y escribir).</li>
  <li><strong>Las series</strong> te dan la exposición masiva, el oído para la pronunciación y la motivación para continuar.</li>
</ul>
<p>Los estudiantes que más avanzan hacen ambas cosas. Después de las clases, practican con material real — series, música, podcasts, libros. Las series sin clases producen comprensión pasiva. Las clases sin series producen conocimiento sin naturalidad. La combinación produce fluidez real.</p>
<p>Si quieres empezar con el coreano usando este método combinado, puedes revisar nuestro <a href="/clases-de-coreano">programa de coreano WeLearn</a> — diseñado específicamente para hispanohablantes que aprenden de contenido coreano. Para inglés con preparación para certificaciones, nuestro <a href="/clases-de-ingles">programa de inglés con IELTS y TOEFL</a> combina clases con práctica con material auténtico.</p>
<p>Lee también: <a href="/blog/como-aprender-un-idioma-mas-rapido">Cómo aprender un idioma más rápido: los 7 principios que separan a los poliglotas</a> y <a href="/blog/como-mejorar-el-ingles-hablado">Por qué te bloqueas al hablar inglés y cómo superarlo</a>.</p>
    `,
  },
  {
    slug: 'niveles-de-ingles-a1-a2-b1-b2-c1-c2',
    title: 'Niveles de inglés A1, A2, B1, B2, C1 y C2: qué significa cada uno y para qué sirve',
    description:
      'Guía completa del Marco Común Europeo de Referencia (MCER): qué evalúa cada nivel, cómo saber en cuál estás y qué certificaciones corresponden a cada banda.',
    date: '2026-05-29',
    readTime: 7,
    category: 'IELTS',
    tags: ['niveles de inglés', 'MCER', 'B2', 'C1', 'IELTS', 'TOEFL', 'certificación', 'Colombia'],
    body: `
<h2>El sistema que todos usan pero pocos entienden bien</h2>
<p>Cuando alguien te dice "tengo inglés B2", ¿sabes exactamente qué puede hacer en inglés? ¿Y cuándo una oferta de trabajo dice "inglés C1 requerido", qué significa en la práctica?</p>
<p>El MCER (Marco Común Europeo de Referencia para las lenguas), desarrollado por el Consejo de Europa, es el estándar universal para describir el dominio de un idioma. Lo usan universidades, empleadores, programas migratorios y organismos de certificación en todo el mundo. Saber exactamente qué implica cada nivel no es solo académico: tiene consecuencias directas en qué puertas se abren y cuáles no.</p>

<h2>Los 6 niveles y qué puede hacer quien los tiene</h2>

<h3>A1 — Principiante</h3>
<p>Puede presentarse, saludar, hacer preguntas simples sobre temas familiares (nombre, edad, ciudad). Entiende frases muy cortas y habituales sobre necesidades básicas. En inglés: puede ordenar un café, preguntar dónde está el baño, decir su nombre y de dónde es.</p>
<p><strong>Para qué sirve</strong>: nada profesional ni académico. Es el punto de partida.</p>

<h3>A2 — Básico</h3>
<p>Puede comunicarse en situaciones cotidianas simples: compras, información personal, la vida diaria. Entiende frases directas sobre temas que le son familiares. Puede escribir mensajes cortos y sencillos.</p>
<p><strong>Para qué sirve</strong>: turismo muy básico. En Colombia, es el nivel promedio del ICFES Saber 11. No es suficiente para ningún requisito académico o laboral internacional.</p>

<h3>B1 — Intermedio</h3>
<p>Puede entender los puntos principales de textos en inglés estándar sobre temas conocidos (trabajo, escuela, tiempo libre). Puede describir experiencias, sueños y ambiciones, dar razones y explicaciones brevemente. Puede manejarse en la mayoría de situaciones de viaje.</p>
<p><strong>Para qué sirve</strong>: comunicación funcional en inglés. Es una base útil para preparar el componente de inglés del ICFES, cuya escala reportada llega hasta B1.</p>

<h3>B2 — Intermedio alto</h3>
<p>Puede entender textos complejos sobre temas concretos y abstractos. Se comunica con fluidez y espontaneidad en interacciones con hablantes nativos. Puede producir textos claros y detallados sobre muchos temas y explicar un punto de vista.</p>
<p><strong>Para qué sirve</strong>: permite desenvolverse con mayor independencia en contextos académicos y laborales. B2 puede certificarse mediante instrumentos aceptados por cada institución; el ICFES Saber 11 no reporta B2 y su escala termina en B1.</p>

<h3>C1 — Avanzado</h3>
<p>Puede entender textos largos y exigentes, y reconocer su sentido implícito. Se expresa de forma espontánea, fluida y precisa, distinguiendo matices de significado incluso en situaciones complejas. Produce textos claros, bien estructurados y detallados sobre temas complejos.</p>
<p><strong>Para qué sirve</strong>: trabajo en inglés como lingua franca en entornos altamente exigentes (consultoría internacional, academia, C-level multinacional). Equivalent a IELTS 7.0–8.0 o TOEFL 95–110. Necesario para la mayoría de programas de maestría en universidades top anglófonas.</p>

<h3>C2 — Maestría / Dominio pleno</h3>
<p>Puede entender con facilidad prácticamente todo lo que lee u oye. Resume información de diferentes fuentes de forma coherente. Se expresa espontáneamente con mucha fluidez y precisión, diferenciando matices de significado en situaciones complejas.</p>
<p><strong>Para qué sirve</strong>: trabajo académico de alto nivel en inglés, docencia en inglés, traducción profesional. Equivale a IELTS 8.5–9.0 o TOEFL 110–120. Es el nivel de un hablante casi nativo.</p>

<h2>¿Cómo saber en qué nivel estás?</h2>
<p>La única forma confiable de saber tu nivel real es un test bien calibrado. Hay cuatro opciones según tu objetivo:</p>
<ol>
  <li><strong>Test interno WeLearn</strong>: si quieres una evaluación con retroalimentación de un tutor, la clase de diagnóstico de pago te da una evaluación honesta de tu nivel en 45 minutos.</li>
  <li><strong>Simulacro oficial</strong>: Cambridge tiene tests gratuitos de ubicación. El ETS (TOEFL) tiene una prueba de práctica. Son menos precisos para niveles medios-altos.</li>
  <li><strong>Examen oficial</strong>: IELTS, TOEFL, Cambridge First (B2) o Cambridge Advanced (C1) son los más reconocidos y dan un resultado certificado, verificable y válido por 2 años (IELTS/TOEFL) o de forma permanente (Cambridge).</li>
  <li><strong>Test en línea gratuito</strong>: British Council, EF English Level Test. Dan una idea general pero no son verificables.</li>
</ol>

<h2>La tabla de equivalencias entre niveles y exámenes</h2>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">MCER</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">IELTS</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">TOEFL iBT</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Cambridge</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">A1</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">—</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">—</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">—</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">A2</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">—</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">—</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">—</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">B1</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">4.0 – 5.0</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">42 – 71</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">PET / B1 Preliminary</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">B2</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">5.5 – 6.5</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">72 – 94</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">FCE / B2 First</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">C1</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">7.0 – 8.0</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">95 – 110</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">CAE / C1 Advanced</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">C2</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">8.5 – 9.0</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">110 – 120</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">CPE / C2 Proficiency</td></tr>
  </tbody>
</table>

<h2>El nivel que más importa en Colombia: B2</h2>
<p>Si tuviéramos que elegir un único nivel como el umbral que transforma las opciones profesionales y académicas de un colombiano, es el B2.</p>
<p>¿Por qué B2 y no C1 o C2?</p>
<ul>
  <li>La mayoría de requisitos laborales en multinacionales con sede en Colombia exigen B2 como mínimo funcional (no solo para "comunicarse" sino para trabajar realmente en inglés).</li>
  <li>Las mejores universidades colombianas y la mayoría de programas de maestría en Latinoamérica piden B2 para admisión.</li>
  <li>IELTS Band 6.0–6.5 (equivalente B2) es el mínimo para la mayoría de visas de trabajo y estudio en el mundo angloparlante.</li>
  <li>El B2 es alcanzable: desde un B1 sólido, 6 a 12 meses de preparación estructurada con tutor son suficientes para la mayoría de personas.</li>
</ul>
<p>El C1 es el nivel que diferencia al bilingüe del avanzado — es el objetivo de quien quiere trabajar en una empresa global donde el inglés es el idioma de reuniones, reportes y negociaciones. Es un año o dos adicionales de trabajo desde el B2.</p>

<h2>¿Cómo pasar de tu nivel actual al siguiente?</h2>
<p>La ruta más eficiente depende de dónde estás:</p>
<ul>
  <li><strong>A2 → B1</strong>: 6–9 meses con exposición diaria (lectura, audio) + clases semanales. Base gramatical y vocabulario de alta frecuencia.</li>
  <li><strong>B1 → B2</strong>: 9–12 meses. Aquí la brecha se ensancha: necesitas producción activa (hablar y escribir), no solo comprensión. Un tutor que da retroalimentación real acelera significativamente este paso.</li>
  <li><strong>B2 → C1</strong>: 12–18 meses. Matices, vocabulario académico, fluidez sin esfuerzo. Preparación para exámenes como IELTS 7.0+ o TOEFL 95+.</li>
</ul>
<p>Si ya sabes tu nivel y quieres un plan concreto para subir al siguiente, puedes <a href="/clases-de-ingles">conocer cómo funcionan las clases de inglés en WeLearn</a> — el primer paso es una clase de diagnóstico de pago donde evaluamos tu nivel real y diseñamos el plan. También puedes hacer un <a href="/examenes">simulacro de IELTS gratuito</a> para tener un punto de referencia concreto hoy mismo.</p>
<p>Lee también: <a href="/blog/ingles-para-trabajar-en-empresas-multinacionales">Inglés para trabajar en empresas multinacionales en Colombia</a> y <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS: guía práctica para hispanohablantes</a>.</p>
    `,
  },
  {
    slug: 'como-mejorar-el-ingles-hablado',
    title: 'Cómo mejorar el inglés hablado: por qué te bloqueas al hablar y cómo superarlo',
    description:
      'La guía honesta para hispanohablantes que entienden inglés pero se bloquean al hablarlo. Por qué ocurre el bloqueo, qué no funciona y los ejercicios específicos que sí ayudan.',
    metaTitle: 'Por qué te bloqueas al hablar inglés y cómo superarlo',
    metaDescription:
      'Entiendes inglés pero te trabas al hablarlo. Por qué ocurre ese bloqueo, qué no funciona para quitarlo y los ejercicios que sí ayudan.',
    date: '2026-05-29',
    readTime: 8,
    category: 'IELTS',
    tags: ['inglés conversacional', 'hablar inglés', 'fluidez', 'bloqueo al hablar', 'IELTS Speaking', 'Colombia'],
    body: `
<h2>El problema que nadie resuelve bien</h2>
<p>Llevas años estudiando inglés. Puedes leer artículos en inglés, entender series con subtítulos, aprobar exámenes escritos. Pero cuando alguien te habla en inglés, o cuando tienes que decir algo en una reunión de trabajo, algo se congela.</p>
<p>No estás solo: es el problema más frecuente entre hispanohablantes que aprenden inglés. Se llama de muchas formas — "bloqueo al hablar", "inhibición lingüística", "acento forzado" — pero tiene causas concretas y soluciones igual de concretas.</p>

<h2>Por qué ocurre el bloqueo: las causas reales</h2>
<h3>1. Conocimiento declarativo vs. conocimiento procedimental</h3>
<p>Saber que en inglés el verbo va después del sujeto ("I go", no "Go I") es conocimiento declarativo — lo sabes de manera consciente. Poder decirlo sin pensar en ello mientras mantienes una conversación es conocimiento procedimental — está automatizado.</p>
<p>La mayoría de hispanohablantes que estudiaron inglés en el colegio o con aplicaciones tienen abundante conocimiento declarativo (reglas que saben) y escaso conocimiento procedimental (habilidades automatizadas). Al hablar, el cerebro intenta ejecutar en tiempo real lo que aprendió como reglas abstractas, y eso genera la sensación de parálisis.</p>

<h3>2. El cerebro está procesando demasiado simultáneamente</h3>
<p>Cuando hablas tu idioma nativo, no piensas en la gramática. Piensas en lo que quieres comunicar y las palabras salen. Cuando hablas inglés sin fluidez, el cerebro intenta hacer cuatro cosas al mismo tiempo: recordar la gramática correcta, buscar el vocabulario, organizar las ideas y pronunciar. Es cognitivamente agotador y produce frases entrecortadas, silencios incómodos o directamente el "I cannot speak".</p>

<h3>3. El miedo al error en público</h3>
<p>En Colombia, la educación en inglés suele penalizar el error. El resultado: muchos hablantes de nivel B1–B2 prefieren no hablar a cometer un error. Esta inhibición es el mayor freno al desarrollo de la fluidez. La ironía: el único camino a la fluidez es atravesar miles de errores.</p>

<h2>Lo que no funciona para mejorar el inglés hablado</h2>
<h3>Estudiar más gramática</h3>
<p>Si tu problema es que te bloqueas al hablar, estudiar más la diferencia entre el present perfect y el past simple no te va a desbloquear. Tu cerebro ya sabe la gramática — el problema es que no la tiene automatizada. Más gramática consciente no resuelve la falta de gramática automática.</p>

<h3>Escuchar más pasivamente</h3>
<p>Escuchar inglés (podcasts, series, música) es excelente para el oído y la comprensión. Pero no mejora la producción. Necesitas hablar para hablar. La escucha pasiva es necesaria pero no suficiente para el Speaking.</p>

<h3>Esperar a tener el nivel "correcto"</h3>
<p>"Cuando llegue a B2 empiezo a hablar". Este es el error más costoso de tiempo. La fluidez no se obtiene llegando a un nivel — se obtiene practicando en el nivel en que estás. Alguien que habla con errores en B1 desarrolla fluidez; alguien que espera a tener gramática perfecta en B2 para empezar a hablar no la desarrolla nunca.</p>

<h2>Lo que sí funciona: ejercicios específicos para el Speaking</h2>
<h3>1. Hablar solo (self-talk)</h3>
<p>Uno de los métodos más efectivos y menos costosos: habla solo en inglés durante 5–10 minutos al día. Describe lo que estás haciendo, comenta tu día, opina sobre algo que viste. Al principio se siente raro; en semanas, el flujo de palabras mejora notablemente.</p>
<p>El autoaprendizaje no corrige errores, pero automatiza el proceso de producir inglés bajo cero presión social. Eso reduce la carga cognitiva cuando luego hablas con otras personas.</p>

<h3>2. Shadowing con grabación propia</h3>
<p>Elige una línea de diálogo de una serie o podcast. Escúchala. Luego repítela en voz alta, imitando la entonación, el ritmo y la velocidad del hablante original. Grábate. Escucha la grabación. Identifica qué suena diferente del original.</p>
<p>El shadowing automatiza patrones fonéticos y rítmicos que el cerebro no adquiere estudiando reglas. Después de semanas de práctica constante, esos patrones empiezan a salir solos al hablar.</p>

<h3>3. El método de los monólogos de 60 segundos</h3>
<p>Elige un tema. Pon un timer de 60 segundos. Habla en inglés sin parar durante ese minuto. No corrijas, no pares, no empieces de nuevo. Solo habla. Al terminar, escucha la grabación e identifica los patrones de error (palabras que no encontraste, pausas largas, estructuras incorrectas).</p>
<p>Repite con el mismo tema al día siguiente. El cerebro buscará las palabras que le faltaron la vez anterior. Después de 5 veces con el mismo tema, hablas sobre él sin esfuerzo.</p>

<h3>4. Conversación con un interlocutor que corrija en tiempo real</h3>
<p>El self-talk y el shadowing son complementos, no reemplazos, de la conversación real. La diferencia clave del hablar con otra persona es la retroalimentación: alguien que note cuando dices "I am very hot" cuando quieres decir que hace calor (no que eres atractivo) y que te corrija con naturalidad.</p>
<p>Esta corrección en tiempo real, en contexto de uso real, es lo que más acelera la automatización de la gramática. Es por eso que las clases guiadas por un tutor que da retroalimentación específica avanzan mucho más que la práctica autodidacta sola.</p>

<h3>5. Preparar respuestas a preguntas frecuentes</h3>
<p>En el IELTS Speaking o en una entrevista de trabajo en inglés, hay preguntas que siempre aparecen: "Tell me about yourself", "What do you do for work?", "What are your goals?". Tener respuestas elaboradas y practicadas para estas preguntas no es memorizar — es tener anclas de fluidez que reduzcan la carga cognitiva cuando el nerviosismo aumenta.</p>

<h2>Cuánto tiempo lleva ver resultados</h2>
<p>Con práctica activa de Speaking (20–30 minutos diarios entre self-talk, shadowing y conversación), la mayoría de personas en nivel B1 notan cambios claros en 4–6 semanas. No fluidez total — pero sí conversaciones más cómodas, menos pausas largas, más palabras disponibles cuando se necesitan.</p>
<p>La fluidez real (conversar sin esfuerzo consciente) tarda entre 6 meses y 2 años dependiendo de la cantidad y calidad de práctica. No hay atajos — hay práctica frecuente, retroalimentación real y tolerancia productiva al error.</p>

<h2>El rol del IELTS Speaking en este proceso</h2>
<p>Si uno de tus objetivos es el IELTS, la sección de Speaking es la que más se beneficia de este tipo de práctica — y la más subestimada. El error más común: prepararse intensamente para Listening, Reading y Writing, y abordar Speaking la semana anterior al examen.</p>
<p>La sección de Speaking del IELTS tiene 3 partes: una conversación personal (Part 1), un monólogo de 2 minutos sobre un tema dado (Part 2) y una discusión más profunda sobre ese tema (Part 3). La fluidez, la coherencia y el vocabulario en contexto son los criterios que más diferencian un Band 6 de un Band 7.</p>
<p>Si quieres trabajar específicamente la sección de Speaking del IELTS o mejorar el inglés hablado para el trabajo, puedes <a href="/clases-de-ingles">conocer cómo funcionamos en WeLearn</a> — las clases con tutor incluyen práctica de producción con retroalimentación en cada sesión.</p>
<p>Lee también: <a href="/blog/niveles-de-ingles-a1-a2-b1-b2-c1-c2">Niveles de inglés A1–C2: qué significa cada uno y para qué sirve</a> y <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS: guía práctica para hispanohablantes</a>.</p>
    `,
  },
  {
    slug: 'ielts-academic-vs-general-training',
    title: 'IELTS Academic vs General Training: la comparación completa sección por sección',
    description:
      'La diferencia entre IELTS Academic y General Training es más importante de lo que parece. Elegir el módulo equivocado puede invalidar tu resultado. Aquí la guía definitiva para colombianos.',
    date: '2026-05-29',
    readTime: 7,
    category: 'IELTS',
    tags: ['IELTS Academic', 'IELTS General Training', 'diferencia', 'migración', 'universidad', 'Colombia'],
    body: `
<h2>El error que invalida meses de preparación</h2>
<p>Cada año, cientos de colombianos presentan el IELTS y descubren después que tomaron el módulo equivocado. Una universidad en Canadá rechaza su aplicación porque enviaron el resultado de General Training, no de Academic. O alguien aplica para residencia permanente en Australia con un Academic cuando el proceso migratorio acepta cualquiera, pero el Academic tiene mayor dificultad innecesaria para ese trámite.</p>
<p>La diferencia entre IELTS Academic e IELTS General Training no es de nivel de dificultad en términos absolutos — es de propósito, contenido y a qué puertas abre cada uno. Entenderla bien antes de inscribirte puede ahorrarte meses de preparación y cientos de dólares en exámenes repetidos.</p>

<h2>Qué tienen en común ambos módulos</h2>
<p>Antes de ver las diferencias, lo que es igual en los dos:</p>
<ul>
  <li><strong>Listening</strong> (40 minutos): exactamente igual en Academic y General. 4 grabaciones, 40 preguntas. Sin diferencia de dificultad.</li>
  <li><strong>Speaking</strong> (11–14 minutos): exactamente igual. Entrevista cara a cara en 3 partes. Sin diferencia.</li>
  <li><strong>Escala de puntaje</strong>: mismo sistema de Bands del 0 al 9, con medios puntos (6.5, 7.5, etc.).</li>
  <li><strong>Validez</strong>: 2 años para ambos.</li>
  <li><strong>Precio</strong>: igual (~$330.000–$380.000 COP según el centro de examinación).</li>
</ul>

<h2>Dónde difieren: Reading y Writing</h2>
<h3>Reading: el mayor contraste</h3>
<p><strong>Academic</strong>: 3 textos académicos largos y complejos (de revistas científicas, publicaciones académicas, libros especializados). Vocabulario técnico, argumentación abstracta, alta densidad de información. Es la sección que más diferencia al Academic del General.</p>
<p><strong>General Training</strong>: 3 secciones con textos más cortos y de uso cotidiano: avisos, anuncios, cartas, extractos de libros de texto, artículos de revistas generales. Menor complejidad léxica. La mayoría de personas con buen inglés cotidiano encuentran el Reading del General más manejable.</p>
<p><em>Consecuencia práctica</em>: si presentas Academic con el mismo tiempo de preparación que General, probablemente obtienes 0.5–1 Band menos en Reading.</p>

<h3>Writing: matices importantes</h3>
<p><strong>Academic Task 1</strong>: describes e interpretas un gráfico, diagrama, mapa o proceso. Lenguaje académico, estructuras formales, vocabulario de análisis visual.</p>
<p><strong>General Training Task 1</strong>: escribes una carta — formal, semiformal o informal — respondiendo a una situación dada (quejarse con una empresa, solicitar información, escribirle a un amigo).</p>
<p><strong>Task 2</strong>: el ensayo argumentativo es igual en ambos en estructura, pero los temas del Academic tienden a ser más abstractos ("Technology is changing the nature of work. To what extent do you agree or disagree?") mientras que los del General son más cotidianos ("Many people believe that everyone should have access to the internet for free. Do you agree or disagree?").</p>

<h2>La guía rápida: cuál tomar según tu objetivo</h2>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Objetivo</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Módulo</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Universidad de pregrado o postgrado en UK, Canadá, Australia, EE.UU., Irlanda</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700; color: #1a4fcc;">Academic</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Residencia permanente o permiso de trabajo en Canadá (Express Entry, PNP)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700; color: #1a6e3c;">General Training</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Visa de trabajo o residencia en Australia (Subclass 189, 190, etc.)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700; color: #1a6e3c;">General Training</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Visa de trabajo o residencia en UK (Skilled Worker Visa)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700;">Academic o General*</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Membresía en colegios profesionales (enfermería, medicina, arquitectura en UK/Australia)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700; color: #1a4fcc;">Academic (generalmente)</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Certificación personal de nivel de inglés (para mostrar en el trabajo)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700;">Cualquiera</td></tr>
  </tbody>
</table>
<p style="font-size: 0.82rem; color: #888;">* Para la UK Skilled Worker Visa, verificar los requisitos del empleador específico. Muchos aceptan ambos; posiciones académicas suelen exigir Academic.</p>

<h2>¿Y si no estoy seguro de cuál necesito?</h2>
<p>La respuesta corta: verifica la convocatoria específica a la que vas a aplicar. Cada universidad, cada proceso migratorio y cada colegios profesional indica explícitamente qué módulo acepta. Nunca asumas.</p>
<p>Si tienes un objetivo claro pero no sabes cuál módulo requiere, o si quieres prepararte para el IELTS con una estrategia específica para Academic o General Training, puedes <a href="/clases-de-ingles">agendar una clase de diagnóstico de pago en WeLearn</a> — en esa sesión revisamos tu objetivo, te orientamos sobre qué módulo necesitas y diseñamos el plan de preparación más eficiente.</p>
<p>Y si quieres practicar antes con un simulacro gratuito, puedes <a href="/examenes/ielts">hacer el simulacro de IELTS</a> en nuestra plataforma.</p>
<p>Lee también: <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS: guía práctica para hispanohablantes</a> y <a href="/blog/como-prepararse-para-el-ielts-en-3-meses">Cómo prepararse para el IELTS en 3 meses: plan semana a semana</a>.</p>
    `,
  },
  {
    slug: 'como-prepararse-para-el-ielts-en-3-meses',
    title: 'Cómo prepararse para el IELTS en 3 meses: plan semana a semana',
    description:
      'Plan de preparación de 12 semanas para el IELTS desde nivel B1. Incluye distribución de tiempo por sección, recursos recomendados y los errores más comunes que cuestan medio Band.',
    metaTitle: 'IELTS en 3 meses: plan de estudio semana a semana',
    metaDescription:
      'Plan de doce semanas desde nivel B1: cuánto tiempo dedicar a cada sección, qué recursos usar y los errores que cuestan medio Band.',
    date: '2026-05-30',
    readTime: 10,
    category: 'IELTS',
    tags: ['preparación IELTS', 'plan de estudio IELTS', '3 meses', 'Band 7', 'Colombia', 'IELTS Speaking', 'IELTS Writing'],
    body: `
<h2>¿Es posible preparar el IELTS en 3 meses?</h2>
<p>Sí — con condiciones. Si partes de un nivel B1 sólido (puedes tener conversaciones básicas, entiendes textos simples en inglés, tienes gramática del presente, pasado y futuro) y dedicas entre 1 y 1.5 horas diarias de práctica activa, 12 semanas son suficientes para alcanzar Band 6.5–7.0.</p>
<p>Si tu punto de partida es A2 o menos, 3 meses no es suficiente para el IELTS — necesitarás primero 6–9 meses de trabajo en el nivel general del idioma. Si tu nivel es B2 sólido, 6–8 semanas intensivas pueden ser suficientes.</p>
<p>Este plan asume nivel B1 de partida y objetivo Band 6.5–7.0.</p>

<h2>Principios que guían este plan</h2>
<ol>
  <li><strong>Practicar en formato examen desde la primera semana</strong>. Conocer el formato del IELTS es la primera capa de preparación; sin ella, pierdes Bands por desconocer las instrucciones, no por falta de inglés.</li>
  <li><strong>Reading y Writing son las secciones donde más se gana o se pierde</strong>. La mayoría de colombianos tiene niveles de Listening y Speaking más uniformes. La diferencia entre Band 6 y Band 7 suele estar en Writing Task 2 y en la velocidad y estrategia de Reading.</li>
  <li><strong>Speaking requiere práctica activa, no solo estudio pasivo</strong>. Leer sobre técnicas de Speaking no mejora tu Speaking. Hablar lo mejora.</li>
  <li><strong>Una semana de simulacro completo antes del examen</strong>. Las condiciones de tiempo real del examen son parte de la preparación — no practicarlas es un error costoso.</li>
</ol>

<h2>El plan semana a semana</h2>

<h3>Semanas 1–2: Diagnóstico y familiarización</h3>
<p><strong>Objetivos</strong>: saber exactamente en qué nivel estás, conocer el formato de cada sección, identificar tus secciones débiles.</p>
<ul>
  <li>Haz un simulacro completo en condiciones reales (con timer). Anota tu Band estimado en cada sección.</li>
  <li>Estudia las instrucciones y el tiempo asignado a cada sección. Memoriza el número de preguntas, el tipo de respuesta y los formatos de Writing.</li>
  <li>Lee los descriptores de banda del IELTS (disponibles en el sitio oficial de British Council/IDP) para Writing y Speaking: entiende qué se califica y con qué criterios.</li>
  <li>Tiempo diario: 45–60 minutos.</li>
</ul>

<h3>Semanas 3–5: Fundamentos por sección</h3>
<p><strong>Objetivos</strong>: construir estrategias específicas para Reading, Writing y Listening.</p>
<p><em>Reading (20 min/día)</em>:</p>
<ul>
  <li>Practica skimming (leer para idea general) y scanning (buscar información específica) — no leer de inicio a fin.</li>
  <li>Haz al menos 1 texto completo con timer al día.</li>
  <li>Estudia los tipos de pregunta: True/False/Not Given, Matching Headings, Sentence Completion. Cada tipo tiene una estrategia diferente.</li>
</ul>
<p><em>Writing (20 min/día)</em>:</p>
<ul>
  <li>Escribe 2 Task 2 por semana. Usa el tiempo real (40 minutos). Revisa contra la rúbrica.</li>
  <li>Estudia la estructura del ensayo argumentativo: intro (parafraseo + tesis) → dos párrafos de argumento (idea + desarrollo + ejemplo) → conclusión (reafirmar tesis, no solo resumir).</li>
  <li>Aprende 15–20 frases conectoras y de transición: "Furthermore", "In contrast", "This suggests that", "It can be argued that".</li>
</ul>
<p><em>Speaking (15 min/día)</em>:</p>
<ul>
  <li>Practica Part 1 (preguntas personales) con respuestas de 2–3 oraciones, no monosílabos.</li>
  <li>Grábate. Escucha. Identifica palabras en las que te bloqueas.</li>
</ul>
<p><em>Listening (15 min/día)</em>:</p>
<ul>
  <li>1 sección de Listening con el audio real (sin pausas). Verifica respuestas. Vuelve a escuchar las partes incorrectas.</li>
</ul>

<h3>Semanas 6–8: Profundización y corrección de errores</h3>
<p><strong>Objetivos</strong>: corregir los patrones de error identificados en la fase anterior, aumentar velocidad en Reading, mejorar coherencia en Writing.</p>
<ul>
  <li>Haz 2 simulacros parciales (solo Reading o solo Writing) con cronómetro cada semana.</li>
  <li>Writing Task 2: empieza a trabajar el léxico por área temática. Los temas más frecuentes son: educación, tecnología, medioambiente, trabajo, salud, globalización. Aprende vocabulario específico de cada área.</li>
  <li>Speaking Part 2 (monólogo de 2 minutos): practica con un tema diferente cada día. Usa el minuto de preparación para hacer un esquema mental rápido: punto de vista + 2 argumentos + ejemplo.</li>
  <li>Tiempo diario: 60–75 minutos.</li>
</ul>

<h3>Semanas 9–11: Simulacros y ajuste fino</h3>
<p><strong>Objetivos</strong>: consolidar, hacer simulacros completos, identificar últimos puntos débiles.</p>
<ul>
  <li>1 simulacro completo (4 secciones + Speaking) por semana, en condiciones reales.</li>
  <li>Después de cada simulacro: análisis detallado de errores. ¿Fue por tiempo? ¿Por vocabulario? ¿Por estrategia? Cada tipo de error requiere una corrección diferente.</li>
  <li>Writing: pide retroalimentación externa en al menos 2–3 ensayos. La autocorrección tiene límites — un corrector externo con experiencia en IELTS puede darte el feedback específico que necesitas.</li>
  <li>Speaking Part 3: practica discutir temas abstractos. "How do you think technology will change education in the next 20 years?" — necesitas opinión + argumento + especulación sobre el futuro.</li>
</ul>

<h3>Semana 12: Preparación final</h3>
<p><strong>Objetivos</strong>: llegar al examen sin ansiedad y con la estrategia clara.</p>
<ul>
  <li>Lunes–miércoles: repaso de estrategias por sección (no nuevo material).</li>
  <li>Jueves: simulacro completo en las condiciones más parecidas posibles al día del examen.</li>
  <li>Viernes: descanso activo. Lee un texto en inglés que te guste. Conversa en inglés si puedes.</li>
  <li>El día anterior: revisa tus notas de estrategia de cada sección, come bien, duerme bien. No estudies material nuevo.</li>
</ul>

<h2>Los errores que cuestan 0.5–1 Band</h2>
<ol>
  <li><strong>Writing Task 2: no responder la pregunta</strong>. Escribe 300 palabras brillantes sobre un tema relacionado pero diferente al que preguntaron → Band 5 en Task Achievement automáticamente.</li>
  <li><strong>Reading: leer el texto completo antes de las preguntas</strong>. Con 60 minutos para 40 preguntas y 3 textos, no hay tiempo para leer todo. Debes ir a las preguntas primero y buscar la información en el texto.</li>
  <li><strong>Listening: perder el hilo y no recuperarse</strong>. Si pierdes una respuesta, suéltala y sigue. Quedarse atascado hace que pierdas las siguientes 2 o 3 respuestas.</li>
  <li><strong>Speaking: respuestas de una sola oración</strong>. "Do you like cooking?" "Yes." → Band 4. "Yes, I actually enjoy cooking. I find it relaxing after a long day. I usually cook simple things like pasta or rice, but lately I've been trying to learn more traditional Colombian recipes." → Band 6–7.</li>
  <li><strong>No practicar en condiciones de tiempo real</strong>. El estrés del tiempo del día del examen es real. Si no entrenas bajo esas condiciones, el primer examen real se convierte en el entrenamiento.</li>
</ol>

<h2>Recursos recomendados para la preparación</h2>
<ul>
  <li><strong>Cambridge IELTS Practice Tests</strong> (libros oficiales, series 1–17+): los únicos simulacros que replican el formato exacto del examen real.</li>
  <li><strong>IELTS.org</strong>: el sitio oficial de British Council e IDP tiene materiales de práctica gratuitos y los descriptores de banda.</li>
  <li><strong>E2 IELTS en YouTube</strong>: canal con estrategias específicas por sección, muy útil para entender los criterios de evaluación de Writing y Speaking.</li>
  <li><strong>Simulacro gratuito WeLearn</strong>: practica el formato del IELTS en nuestra plataforma antes de pagar por el examen oficial.</li>
</ul>

<h2>¿Solo o con un tutor?</h2>
<p>La preparación autodidacta con este plan es posible si tienes disciplina y experiencia evaluando tu propio trabajo. El mayor riesgo de la preparación solo es el Writing: la autocorrección tiene un límite claro porque no puedes detectar los errores que cometes sistemáticamente — precisamente porque los cometes sin notarlos.</p>
<p>Un tutor con experiencia en IELTS acelera significativamente la preparación en Writing y Speaking porque puede darte retroalimentación específica que tú solo no puedes generarte. En WeLearn, la preparación para IELTS cuenta con tutor asignado — la clase de diagnóstico de pago te permite evaluar el nivel, decidir el plan y empezar a prepararte con dirección clara.</p>
<p>Si quieres agendar tu diagnóstico de pago o tienes preguntas sobre la preparación, puedes hacerlo por <a href="/clases-de-ingles">nuestra página de clases de inglés</a>.</p>
<p>Lee también: <a href="/blog/ielts-reading-estrategias-para-band-7">IELTS Reading: estrategias para alcanzar Band 7</a>, <a href="/blog/ielts-speaking-como-preparar-las-3-partes">IELTS Speaking: cómo preparar las 3 partes</a> y <a href="/blog/ielts-writing-task-2-como-mejorar-el-band">IELTS Writing Task 2: cómo mejorar el Band en el ensayo argumentativo</a>.</p>
    `,
  },
  {
    slug: 'icfes-saber-11-niveles-ingles-guia-completa',
    title: 'Niveles de inglés del ICFES: qué significa Pre A1, A1, A2 y B1',
    description:
      'Guía actualizada del componente de inglés del ICFES: qué evalúa, cómo se organiza y qué significan los niveles Pre A1, A1, A2 y B1.',
    metaTitle: 'Niveles de inglés del ICFES Saber 11, explicados',
    metaDescription:
      'Qué significan Pre A1, A1, A2 y B1 en el ICFES, cuántos puntos necesita cada uno y qué estudiar para subir al siguiente nivel.',
    date: '2026-05-30',
    updatedDate: '2026-10-24',
    readTime: 8,
    category: 'ICFES',
    tags: ['ICFES inglés', 'Saber 11', 'puntaje inglés', 'B1 ICFES', 'preparación ICFES', 'Colombia'],
    body: `
<h2>El inglés del ICFES: lo que muchos estudiantes no saben hasta el día del examen</h2>
<p>El componente de inglés del ICFES Saber 11 entrega un puntaje de 0 a 100 y clasifica el desempeño en cuatro niveles alineados con el Marco Común Europeo de Referencia (MCER): Pre A1, A1, A2 y B1. La prueba no reporta B2.</p>
<p>Entender cómo funciona esta doble medición es el primer paso para prepararse bien.</p>

<h2>Estructura del componente de inglés</h2>
<p>El cuadernillo estándar Saber 11 2026-2 tiene <strong>55 preguntas de inglés</strong> en la segunda sesión, organizadas en siete partes:</p>
<ul>
  <li><strong>Partes 1–3</strong>: vocabulario, avisos y conversaciones breves.</li>
  <li><strong>Partes 4–7</strong>: gramática en contexto, lectura literal, lectura inferencial y cloze léxico-gramatical.</li>
</ul>
<p>La segunda sesión completa dura 4 horas y 30 minutos e incluye otras pruebas; el ICFES no asigna en la guía un tiempo independiente para inglés. No hay Speaking, Writing ni Listening: se evalúan lectura y uso de la lengua.</p>

<h2>Los niveles ICFES inglés y qué significa cada uno</h2>
<p>Los resultados se publican con nivel MCER y puntaje numérico:</p>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Nivel MCER</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Puntaje</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Qué significa</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Lectura orientativa del resultado</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; color: #dc2626; font-weight: 700;">Pre A1</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">0–36</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Reconoce algunas palabras y expresiones fijas</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Conviene fortalecer vocabulario básico</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; color: #ea580c; font-weight: 700;">A1</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">37–57</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Comprende expresiones cotidianas sencillas</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Trabaja avisos, diálogos y vocabulario</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; color: #d97706; font-weight: 700;">A2</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">58–70</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Comprende textos breves sobre temas familiares</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Prioriza paráfrasis y gramática en contexto</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; color: #2563eb; font-weight: 700;">B1</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">71–100</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Comprende ideas principales y detalles en textos claros</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Es el nivel más alto reportado por la prueba</td></tr>
  </tbody>
</table>
<p>La escala termina en B1. Un puntaje alto demuestra un buen desempeño dentro de lo que mide esta prueba, pero no equivale a una certificación internacional de nivel B2.</p>

<h2>¿Por qué importa el puntaje de inglés para la universidad?</h2>
<p>Depende de la universidad, pero hay tres razones concretas:</p>
<ol>
  <li><strong>Admisión</strong>: algunas instituciones consideran el resultado de Saber 11 dentro de sus criterios. Debes verificar la convocatoria vigente de cada programa.</li>
  <li><strong>Clasificación interna</strong>: una universidad puede usar el resultado como referencia para cursos, pero sus reglas de homologación son propias y pueden exigir otra prueba.</li>
  <li><strong>Becas</strong>: algunas convocatorias consideran puntajes de Saber 11; revisa el corte y la fórmula directamente en la entidad que ofrece la beca.</li>
</ol>

<h2>Qué evalúa el examen en detalle y dónde se pierden más puntos</h2>
<h3>Vocabulario en contexto</h3>
<p>Es el tipo de pregunta donde más puntos se pierden por malas estrategias. La pregunta te da una palabra subrayada en el texto y pide la opción con el significado más cercano. Error frecuente: elegir el sinónimo que conoces sin verificar que tenga sentido en ese contexto específico. La estrategia correcta: lee la frase completa con tu opción reemplazando la palabra subrayada — si la frase tiene sentido lógico, es probablemente la respuesta correcta.</p>

<h3>Preguntas de inferencia</h3>
<p>Preguntas del tipo "¿Qué se puede inferir del texto?" o "¿Con qué afirmación estaría de acuerdo el autor?". Aquí no está la respuesta literalmente en el texto — debes deducirla. Error frecuente: responder con lo que sabes del tema en lugar de lo que dice el texto. La estrategia: busca evidencia textual explícita para cada opción antes de elegir.</p>

<h3>Completar diálogos</h3>
<p>Te dan un diálogo corto con un espacio en blanco y debes elegir la respuesta más apropiada para el contexto. Error frecuente: elegir la opción gramaticalmente correcta sin considerar si es pragmáticamente apropiada. La estrategia: lee todo el diálogo, no solo la línea del espacio.</p>

<h2>Plan de preparación de 3 meses</h2>
<p>Este plan propone avanzar desde tu diagnóstico hacia la siguiente banda de desempeño, sin prometer un número fijo de puntos:</p>

<h3>Mes 1: Diagnóstico y vocabulario de base</h3>
<ul>
  <li>Haz un simulacro de diagnóstico completo. Identifica qué tipo de preguntas fallaste más: vocabulario, inferencia o uso del idioma.</li>
  <li>Aprende 10 palabras nuevas al día de los temas más frecuentes del ICFES: vida cotidiana, trabajo y negocios, educación, salud, viajes, medioambiente.</li>
  <li>Lee en inglés 15 minutos al día: noticias simples (BBC Learning English, Voice of America Learning English). Activa el vocabulario en contexto real.</li>
</ul>

<h3>Mes 2: Estrategia por tipo de pregunta</h3>
<ul>
  <li>Practica 1 texto de comprensión lectora al día con timer. Aplica las estrategias específicas por tipo de pregunta.</li>
  <li>Repasa los tiempos verbales más frecuentes en el ICFES: presente simple y continuo, pasado simple, futuro con will/going to, condicionales básicos (if + simple present + will).</li>
  <li>Haz 1 simulacro parcial (20–25 preguntas) por semana. Revisa cada error: ¿fue vocabulario? ¿estrategia? ¿tiempo?</li>
</ul>

<h3>Mes 3: Simulacros completos y ajuste</h3>
<ul>
  <li>1 bloque o simulacro por semana, respetando el tamaño del recurso de práctica que estés usando.</li>
  <li>Analiza los errores de cada simulacro y compara con los errores del mes anterior. El progreso debe ser visible.</li>
  <li>2 semanas antes del examen: practica en condiciones reales (mismo horario, sin pausas, sin ayudas).</li>
</ul>

<h2>Cuánto sube el puntaje con preparación estructurada</h2>
<p>El avance depende del punto de partida, la frecuencia de práctica y la calidad del análisis de errores. Mide el progreso con bloques comparables y ajusta el plan según la habilidad, no según una promesa comercial.</p>
<p>Si necesitas certificar B2, debes usar un examen internacional o el instrumento que acepte la institución correspondiente; Saber 11 reporta hasta B1.</p>
<p>Si quieres prepararte con acompañamiento de un tutor y un plan personalizado, puedes empezar por <a href="/preparacion-icfes">nuestra página de preparación ICFES</a>. Si prefieres medirte primero, abre el <a href="/examenes/icfes">catálogo de simulacros ICFES Inglés</a>: diferencia prácticas propias, bancos históricos atribuidos y el recorrido guiado de 55 preguntas.</p>
<p>Si estás en Bucaramanga y prefieres estudiar presencialmente, conoce también las <a href="/clases-de-ingles-bucaramanga">clases de inglés en la sede de Sotomayor</a>. Puedes contar tu objetivo por chat sin costo; las clases y diagnósticos con tutor son pagos.</p>
<p>Lee también: <a href="/blog/puntaje-icfes-ingles-niveles-y-como-mejorar">Puntaje ICFES inglés: niveles, puntaje mínimo y cómo mejorarlo en 3 meses</a> y <a href="/blog/niveles-de-ingles-a1-a2-b1-b2-c1-c2">Niveles de inglés A1–C2: qué significa cada uno y para qué sirve</a>.</p>
    `,
  },
  {
    slug: 'migrar-a-canada-requisitos-ielts-ingles',
    title: 'Migrar a Canadá desde Colombia: qué puntaje de IELTS necesitas según la visa',
    description:
      'Guía completa sobre los requisitos de inglés para las principales vías de migración a Canadá desde Colombia: Express Entry, PNP y estudio. Qué puntaje de IELTS se necesita y cómo prepararse.',
    metaTitle: 'Migrar a Canadá: qué puntaje de IELTS pide cada visa',
    metaDescription:
      'Requisitos de inglés de Express Entry, los PNP y la vía de estudio, con el puntaje IELTS de cada una y cómo prepararlo desde Colombia.',
    date: '2026-05-30',
    readTime: 9,
    category: 'IELTS',
    tags: ['migrar a Canadá', 'IELTS Canadá', 'Express Entry', 'PNP', 'visa Canadá Colombia', 'IELTS Colombia'],
    body: `
<h2>El inglés como llave para Canadá</h2>
<p>Canadá es el destino de migración más popular entre los colombianos que buscan residencia permanente en un país de habla inglesa. Y el inglés — medido principalmente a través del IELTS General Training — es el factor que más peso tiene en casi todos los procesos migratorios canadienses.</p>
<p>A diferencia de muchos trámites donde el inglés es solo un requisito de caja, en Canadá el puntaje IELTS se traduce directamente en puntos para el sistema de selección de inmigrantes (Express Entry) y puede ser la diferencia entre recibir una Invitation to Apply y esperar meses o años más.</p>

<h2>El sistema de medición canadiense: CLB</h2>
<p>Canada usa su propio sistema de referencia de idioma: el Canadian Language Benchmarks (CLB), con niveles del 1 al 12. El IELTS General Training se convierte a CLB según la sección:</p>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">CLB</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">IELTS Listening</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">IELTS Reading</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">IELTS Writing</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">IELTS Speaking</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700;">CLB 7</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">6.0</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">6.0</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">6.0</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">6.0</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700;">CLB 8</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">7.5</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">6.5</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">6.5</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">6.5</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700;">CLB 9</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">8.0</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">7.0</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">7.0</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">7.0</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700;">CLB 10</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">8.5</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">8.0</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">7.5</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">7.5</td></tr>
  </tbody>
</table>
<p><em>Nota: la conversión IELTS→CLB es asimétrica por sección. Un 6.0 en Listening da CLB 7, pero necesitas 7.5 en Listening para CLB 8. Revisa siempre la tabla oficial de IRCC.</em></p>

<h2>Express Entry: el requisito mínimo y la realidad competitiva</h2>
<p>Express Entry es el sistema de gestión de solicitudes para tres programas de residencia permanente: Federal Skilled Worker (FSWP), Federal Skilled Trades (FSTP) y Canadian Experience Class (CEC).</p>
<p><strong>El mínimo para entrar al pool de Express Entry</strong>: CLB 7 en las cuatro habilidades (equivalente a IELTS General Training 6.0 en cada sección). Sin este mínimo, no puedes aplicar.</p>
<p><strong>La realidad del CRS (Comprehensive Ranking System)</strong>: entrar al pool y recibir una invitación son cosas diferentes. El sistema puntúa a los candidatos con el CRS Score — quienes tienen puntaje más alto reciben primero la Invitation to Apply (ITA). El idioma contribuye hasta <strong>160 puntos</strong> de los posibles totales, y los puntos máximos por idioma se obtienen con CLB 9+ (IELTS ~7.0 en cada sección).</p>
<p>En los draws de 2024–2025, el CRS Score de corte para FSWP rondó los 480–510 puntos. Subir de CLB 7 a CLB 9 puede sumar 50–70 puntos al CRS Score — diferencia que puede decidir si recibes una ITA en el próximo draw o esperas 12 meses más.</p>

<h2>Principales vías de migración y el IELTS que requieren</h2>

<h3>Federal Skilled Worker Program (FSWP)</h3>
<p>Mínimo: CLB 7 en todas las habilidades (IELTS General Training 6.0 en cada sección). Para ser competitivo en el CRS: CLB 9 o más (IELTS 7.0 o más en promedio).</p>

<h3>Canadian Experience Class (CEC)</h3>
<p>Para trabajo en NOC TEER 0 o 1 (gerencia, profesiones): mínimo CLB 7.<br/>
Para trabajo en NOC TEER 2 o 3 (técnicos, oficios especializados): mínimo CLB 5.<br/>
El CEC es para quienes ya tienen experiencia de trabajo en Canadá — no aplica directamente desde Colombia como primer paso.</p>

<h3>Provincial Nominee Programs (PNP)</h3>
<p>Cada provincia tiene sus propios requisitos de idioma. En general:</p>
<ul>
  <li><strong>Ontario (OINP)</strong>: mínimo CLB 7 para la mayoría de streams.</li>
  <li><strong>British Columbia (BC PNP)</strong>: mínimo CLB 4–6 para trades, CLB 8+ para tech draws.</li>
  <li><strong>Alberta (AINP)</strong>: mínimo CLB 5–7 según stream.</li>
  <li><strong>Quebec</strong>: usa el TEFAQ/TCF (en francés), no el IELTS.</li>
</ul>

<h3>Visa de estudio con pathway a residencia permanente</h3>
<p>Muchos colombianos van primero como estudiantes internacionales (student visa), trabajan mientras estudian (hasta 24 horas/semana durante el semestre, tiempo completo durante vacaciones) y luego aplican al Post-Graduation Work Permit (PGWP) y luego a Express Entry.</p>
<p>Para la visa de estudio: la mayoría de universidades canadienses requiere IELTS Academic de 6.0–7.0 overall, con mínimos por sección. Para colleges que ofrecen programas de 1–2 años con buenas tasas de PGWP, generalmente piden 6.0 overall con ninguna sección por debajo de 5.5.</p>

<h2>IELTS Academic o General Training para Canadá</h2>
<p>Para <strong>residencia permanente</strong> vía Express Entry, PNP o programas de trabajo: <strong>IELTS General Training</strong>.</p>
<p>Para <strong>universidades o colleges</strong> (visa de estudiante): <strong>IELTS Academic</strong>.</p>
<p>Si planeas ir como estudiante y luego aplicar a residencia permanente, necesitarás eventualmente <strong>ambos</strong> módulos en momentos diferentes del proceso.</p>

<h2>Cuánto tiempo toma prepararse para el IELTS requerido</h2>
<p>Para CLB 7 (IELTS 6.0 en cada sección):</p>
<ul>
  <li>Desde B1 sólido: 8–12 semanas de preparación.</li>
  <li>Desde A2: 6–12 meses.</li>
</ul>
<p>Para CLB 9 (IELTS ~7.0 en cada sección):</p>
<ul>
  <li>Desde B1 sólido: 16–24 semanas intensivas.</li>
  <li>Desde B2: 8–14 semanas.</li>
</ul>
<p>Si migrar a Canadá es tu objetivo y necesitas prepararte para el IELTS General Training, puedes <a href="/clases-de-ingles">conocer el programa de preparación de WeLearn</a>. La clase de diagnóstico de pago identifica en cuánto tiempo puedes alcanzar el puntaje que necesitas según tu nivel actual.</p>
<p>Lee también: <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS: guía práctica para hispanohablantes</a> y <a href="/blog/ielts-academic-vs-general-training">IELTS Academic vs General Training: ¿cuál necesitas tomar?</a>.</p>
<p>El puntaje de inglés es solo una parte del proceso. Si además estás resolviendo el trámite en sí —qué visa te corresponde, qué documentos pide y cómo se presenta—, nuestro equipo de <a href="https://www.asesoriaenvisas.com/visas/canada" target="_blank" rel="noopener">Asesoría en Visas cubre el proceso migratorio a Canadá</a>. Aquí nos ocupamos del idioma; allí, del expediente.</p>
    `,
  },
  {
    slug: 'aprender-coreano-siendo-hispanohablante',
    title: 'Aprender coreano siendo hispanohablante: ventajas que no esperabas y retos reales',
    description:
      'Los hispanohablantes tienen ventajas específicas para aprender coreano que pocos mencionan, y retos que nadie te prepara para enfrentar. Guía honesta para empezar desde cero.',
    date: '2026-05-30',
    readTime: 8,
    category: 'Coreano',
    tags: ['aprender coreano', 'coreano hispanohablante', 'Hangul', 'pronunciación coreana', 'tiempo para aprender coreano'],
    body: `
<h2>¿Por qué el coreano parece imposible desde lejos y posible de cerca?</h2>
<p>El coreano aparece consistentemente en listas de los "idiomas más difíciles para hablantes de inglés" — pero esas listas están hechas para angloparlantes. Para los hispanohablantes, el panorama es diferente en formas sorprendentes, tanto a favor como en contra.</p>
<p>Si estás pensando en aprender coreano — por K-dramas, K-pop, la posibilidad de estudiar o trabajar en Corea, o simplemente porque el idioma te llama la atención — esta guía te da un panorama honesto de lo que te espera.</p>

<h2>Ventajas reales del hispanohablante para aprender coreano</h2>

<h3>1. El Hangul se aprende en 2–4 horas</h3>
<p>El sistema de escritura coreano, el Hangul, es uno de los sistemas de escritura más lógicos y regulares del mundo. A diferencia del chino (miles de caracteres) o el japonés (tres sistemas de escritura combinados), el Hangul tiene 24 símbolos base (14 consonantes y 10 vocales) que se combinan en bloques silábicos.</p>
<p>Y aquí viene la ventaja del hispanohablante: el español es fonéticamente regular. Cuando aprendemos que 'ㅏ' se pronuncia como una 'a' abierta, lo entendemos intuitivamente. Los angloparlantes batallan más porque sus cerebros están acostumbrados a ortografías irregulares (el inglés es un caos fonético). Un hispanohablante puede estar leyendo Hangul en voz alta después de 3–4 horas de estudio, aunque no entienda nada de lo que lee — y eso da una base enorme para el resto del aprendizaje.</p>

<h3>2. Algunos sonidos coreanos no existen en inglés pero sí (o algo parecido) en español</h3>
<p>El coreano tiene varios sonidos que son difíciles para angloparlantes pero más accesibles para hispanohablantes:</p>
<ul>
  <li>La 'eo' (ㅓ) tiene un sonido parecido a la 'o' del español en posición abierta.</li>
  <li>Algunas consonantes coreanas como ㄹ tienen realizaciones que recuerdan a la vibrante simple española (similar a la 'r' entre vocales en "pero").</li>
  <li>La vocal ㅡ (una vocal central no redondeada) tiene similitudes con la 'e' española en algunos contextos.</li>
</ul>
<p>Dicho esto, el coreano también tiene sonidos que no existen en español y que requieren entrenamiento específico (ver la sección de retos).</p>

<h3>3. Motivación impulsada por cultura accesible</h3>
<p>El contenido en coreano — K-dramas, K-pop, webtoons, videos de cocina, vlogs de viaje — es enormemente accesible y tiene una comunidad latinoamericana muy activa. Esta exposición cultural masiva, combinada con subtítulos en español de alta calidad para la mayoría del contenido, crea un ecosistema de aprendizaje rico que no existía hace 10 años.</p>
<p>La motivación sostenida es el factor número uno para aprender cualquier idioma. Y el coreano, para muchos hispanohablantes, tiene ese gancho cultural que el alemán o el mandarín simplemente no tienen.</p>

<h2>Retos reales que nadie te prepara para enfrentar</h2>

<h3>1. La gramática es radicalmente diferente al español</h3>
<p>El español es SVO (Sujeto-Verbo-Objeto): "Yo como arroz". El coreano es SOV: 나는 밥을 먹어요 — "Yo arroz como". Esto no suena tan grave hasta que empiezas a construir oraciones complejas con cláusulas relativas y verbos modales. En coreano, toda la información modificante va antes del sustantivo modificado y el verbo siempre al final. Reentrenar este orden requiere práctica activa, no solo memorización.</p>

<h3>2. Las partículas son una capa adicional</h3>
<p>El coreano usa un sistema de partículas gramaticales — sufijos que se agregan a las palabras para indicar su función en la oración (sujeto, objeto, destino, origen, etc.). El español usa el orden de palabras para esto; el coreano usa las partículas. Hay que aprender cuándo usar 은/는 vs. 이/가 para el sujeto, 을/를 para el objeto, 에/에서 para ubicación — y las diferencias entre ellos tienen matices que toman meses en dominar.</p>

<h3>3. Los sistemas de cortesía cambian el idioma completo</h3>
<p>El coreano tiene múltiples niveles de formalidad que no solo cambian el vocabulario sino la conjugación de todos los verbos. Lo que aprendes como principiante (el 해요체, nivel formal) es diferente a cómo hablarías con amigos (반말) o en situaciones muy formales. No es solo "usted/tú" — es un sistema complejo que toma tiempo dominar.</p>

<h3>4. Consonantes aspiradas, tensas y sin aspiración</h3>
<p>El coreano distingue tres formas de pronunciar muchas consonantes: normal (ㅂ), aspirada (ㅍ) y tensa (ㅃ). Esta distinción es fonémica — "bal" (밝), "pal" (팔) y "bbal" (빨) son palabras diferentes. El español no tiene esta distinción de manera consistente, y el oído hispano a menudo no la percibe inicialmente. El entrenamiento auditivo y fonético desde el principio es crítico.</p>

<h2>¿Cuánto tiempo toma aprender coreano?</h2>
<p>El Foreign Service Institute de EE.UU. estima 2.200 horas para que un angloparlante alcance nivel B2 en coreano — más que cualquier idioma europeo. Para hispanohablantes, la estimación no tiene datos oficiales, pero la evidencia anecdótica sugiere que es similar al tiempo para angloparlantes, con ligeras ventajas en fonética y ligeras desventajas en distancia gramatical.</p>
<p>Una estimación más práctica:</p>
<ul>
  <li><strong>Hangul + saludo + frases básicas</strong>: 4–8 semanas de práctica regular.</li>
  <li><strong>Conversación básica (A2)</strong>: 6–12 meses con 30–60 min/día.</li>
  <li><strong>Comunicación funcional (B1)</strong>: 18–24 meses.</li>
  <li><strong>Fluidez conversacional (B2)</strong>: 3–5 años de práctica consistente.</li>
</ul>

<h2>La manera más eficiente de empezar</h2>
<p>Basado en años de enseñanza de coreano a hispanohablantes, el orden que funciona mejor es:</p>
<ol>
  <li>Hangul primero (2–4 horas intensivas con sistema fonético español como referencia).</li>
  <li>Estructuras básicas con vocabulario de alta frecuencia (los primeros 500 sustantivos y verbos más usados en el idioma cotidiano).</li>
  <li>Exposición masiva a audio y video en coreano desde el primer mes, con subtítulos en coreano (no en español — el cerebro toma el camino fácil).</li>
  <li>Práctica de producción oral desde la segunda semana, aunque sean frases de 4 palabras.</li>
</ol>
<p>Si quieres aprender coreano con un método diseñado específicamente para hispanohablantes, con guía fonética desde el sistema de sonidos del español, puedes revisar <a href="/clases-de-coreano">nuestro programa de coreano</a> — incluye la ruta completa desde cero hasta conversación fluida.</p>
<p>Lee también: <a href="/blog/aprender-coreano-desde-cero-guia-colombia">Aprender coreano desde cero en Colombia: la guía completa para 2026</a> y <a href="/blog/topik-1-preparacion-guia-para-principiantes">TOPIK I: cómo prepararlo desde cero y pasar al primer intento</a>.</p>
    `,
  },
  {
    slug: 'toefl-ibt-estrategias-por-seccion',
    title: 'TOEFL iBT 2026: estrategias para las cuatro secciones',
    description:
      'Estrategias actuales para Reading, Listening, Writing y Speaking del TOEFL iBT 2026. Qué hacer en cada tarea y qué técnicas del formato anterior descartar.',
    metaTitle: 'TOEFL iBT 2026: estrategias por sección',
    metaDescription:
      'Qué hacer en las tareas actuales de Reading, Listening, Writing y Speaking, y qué estrategias del TOEFL anterior ya no debes usar.',
    date: '2026-05-30',
    updatedDate: '2026-08-21',
    readTime: 9,
    category: 'TOEFL',
    tags: ['TOEFL iBT', 'estrategias TOEFL', 'TOEFL 100', 'TOEFL Colombia', 'TOEFL Speaking', 'TOEFL Writing'],
    body: `
<p><strong>Revisión editorial del 21 de agosto de 2026.</strong> Esta página se reescribió para el examen posterior al 21 de enero de 2026. Si encuentras una estrategia basada en dos pasajes de 700 palabras, cuatro tareas integradas de Speaking o Integrated Writing como tarea vigente, estás leyendo el formato anterior.</p>
<h2>Por qué el TOEFL tiene fama de ser "diferente" al IELTS</h2>
<p>Muchos colombianos que preparan el IELTS y el TOEFL al mismo tiempo describen el TOEFL como "más difícil de ganar estrategias" y "más mecánico". Tienen razón en ambas cosas.</p>
<p>El TOEFL se administra por computador. Reading y Listening cambian de dificultad mediante módulos adaptativos; Writing y Speaking mantienen una estructura fija. Speaking y Writing combinan puntuación automatizada y revisión de calificadores certificados por ETS.</p>

<h2>Panorama del examen</h2>
<p>El TOEFL iBT tarda aproximadamente dos horas con instrucciones. La estructura base publicada por ETS es:</p>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Sección</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Tiempo</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Preguntas</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Puntaje máx.</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Reading</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">30 min base</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">50 ítems base · adaptativo</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">1–6</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Listening</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">29 min base</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">47 ítems base · adaptativo</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">1–6</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Writing</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">23 min</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">12 ítems</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">1–6</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Speaking</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">8 min</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">11 ítems</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">1–6</td></tr>
  </tbody>
</table>
<p>El resultado principal va de 1 a 6. ETS mantiene temporalmente un equivalente global 0–120; cada institución define su propio requisito.</p>

<h2>Reading: tres tareas, no dos pasajes largos</h2>
<ul>
  <li><strong>Complete the Words</strong>: reconstruye palabras parcialmente ocultas usando vocabulario, gramática y contexto. Lee el párrafo completo antes de cerrar cada hueco.</li>
  <li><strong>Read in Daily Life</strong>: trabaja con mensajes, anuncios y textos breves. Define primero quién escribe, para quién y con qué propósito.</li>
  <li><strong>Read an Academic Passage</strong>: identifica idea central, detalles y vocabulario importante sin depender de conocimiento previo.</li>
</ul>
<p><strong>Estrategia:</strong> clasifica tus errores por familia. Si completas palabras por intuición sin comprobar la oración, fallas por forma; si lees cada aviso como un ensayo, pierdes tiempo; si buscas una palabra idéntica en el pasaje, caes en paráfrasis.</p>

<h2>Listening: una estrategia distinta para cada longitud</h2>
<ul>
  <li><strong>Listen and Choose a Response</strong>: no tomes notas; identifica intención y relación entre hablantes.</li>
  <li><strong>Listen to a Conversation</strong>: registra el problema, la decisión y cualquier cambio de postura.</li>
  <li><strong>Listen to an Announcement</strong>: captura propósito, fechas, condiciones y próxima acción.</li>
  <li><strong>Listen to an Academic Talk</strong>: anota tesis, organización, contrastes y ejemplos; no transcribas.</li>
</ul>
<p>Un clip de pocos segundos es correcto para Choose a Response, pero no representa toda la sección. La habilidad es cambiar de estrategia según el tipo de audio.</p>

<h2>Writing: precisión breve y producción situada</h2>
<ul>
  <li><strong>Build a Sentence</strong>: localiza sujeto, verbo, complementos y conectores antes de ordenar. Relee la oración completa, no solo la secuencia de bloques.</li>
  <li><strong>Write an Email</strong>: responde todos los puntos, ajusta el tono a la relación con el destinatario y deja clara la acción esperada.</li>
  <li><strong>Academic Discussion</strong>: toma posición, aporta una razón propia y conecta con el intercambio sin limitarte a repetir a los otros participantes.</li>
</ul>
<p>Integrated Writing sigue siendo una habilidad útil de síntesis, pero pertenece al formato anterior y no debe ocupar el tiempo reservado para estas tres tareas actuales.</p>

<h2>Speaking: memoria oral y respuesta espontánea</h2>
<ul>
  <li><strong>Listen and Repeat</strong>: escucha por grupos de sentido. Conserva primero el contenido y la inteligibilidad; imitar un acento no compensa omitir palabras.</li>
  <li><strong>Take an Interview</strong>: contesta la pregunta en la primera frase, desarrolla una razón y añade un ejemplo concreto. No memorices un discurso universal.</li>
</ul>
<p>Graba tus respuestas y revisa un criterio cada vez: precisión, claridad, ritmo o desarrollo. Intentar corregirlo todo en una sola repetición no produce una señal útil.</p>

<h2>Cómo usar la escala sin perseguir un número vacío</h2>
<p>Define el requisito exacto de tu institución y mira tanto la banda 1–6 como el equivalente 0–120 que ETS reporta durante la transición. El plan de estudio debe partir de una entrega diagnóstica por sección, no de una promesa genérica de «100 puntos».</p>
<p>Si quieres prepararte para el TOEFL con una ruta específica por sección, puedes <a href="/clases-de-ingles">conocer el programa de preparación de WeLearn</a> — las clases cuentan con tutor y se adaptan a las secciones donde más necesitas mejorar. También puedes <a href="/examenes/toefl">hacer el simulacro de TOEFL gratis</a> para tener una línea base antes de empezar.</p>
<p>Lee también: <a href="/blog/toefl-ibt-preparacion-guia-completa">TOEFL iBT: guía de preparación desde cero para colombianos</a> y <a href="/blog/ielts-vs-toefl-cual-tomar-en-colombia">IELTS vs TOEFL en Colombia: ¿cuál es mejor para tu objetivo?</a>.</p>
    `,
  },
  {
    slug: 'ielts-writing-task-2-como-mejorar-el-band',
    title: 'IELTS Writing Task 2: los 5 errores que hacen bajar tu Band y cómo evitarlos',
    description:
      'Los evaluadores del IELTS ven los mismos errores en el Writing Task 2 una y otra vez. Aquí los 5 más costosos para hispanohablantes y la estructura exacta que produce Band 7+.',
    date: '2026-05-31',
    readTime: 9,
    category: 'IELTS',
    tags: ['IELTS Writing', 'Task 2', 'Band 7', 'ensayo IELTS', 'Writing score', 'Colombia IELTS'],
    body: `
<h2>Por qué Writing Task 2 es el cuello de botella del IELTS</h2>
<p>Si hay una sección del IELTS donde la mayoría de hispanohablantes se queda estancada entre Band 5.5 y 6.5 sin entender por qué, esa es Writing Task 2.</p>
<p>El Task 2 pesa el doble que el Task 1 en la calificación de Writing. Tienes 40 minutos para escribir un ensayo argumentativo de al menos 250 palabras sobre un tema social, cultural o de política pública. Y la evaluación no es "buena o mala gramática" — es un sistema de cuatro criterios que muchos candidatos no entienden hasta que han presentado el examen dos veces.</p>

<h2>Los cuatro criterios de evaluación de Writing Task 2</h2>
<p>Cada criterio vale el 25% del puntaje:</p>
<ol>
  <li><strong>Task Response (TR)</strong>: ¿respondiste exactamente lo que preguntó la consigna? ¿Tu posición es clara y consistente? ¿Desarrollaste todos los puntos necesarios?</li>
  <li><strong>Coherence &amp; Cohesion (CC)</strong>: ¿las ideas fluyen con lógica? ¿Usas conectores apropiados? ¿Cada párrafo tiene una idea central clara?</li>
  <li><strong>Lexical Resource (LR)</strong>: ¿usas vocabulario variado y preciso? ¿Evitas repetir las mismas palabras? ¿Puedes usar vocabulario específico del tema con precisión?</li>
  <li><strong>Grammatical Range &amp; Accuracy (GRA)</strong>: ¿usas diferentes estructuras gramaticales? ¿Cometes errores que dificultan la comprensión?</li>
</ol>
<p>La mayoría de candidatos se enfoca casi exclusivamente en la gramática (GRA), que es uno de cuatro criterios. Task Response es igualmente importante — y es donde se pierde más Band de manera invisible.</p>

<h2>Error #1: No responder lo que pregunta la consigna</h2>
<p>Este es el error más costoso y el más común. Las consignas del IELTS Task 2 tienen tipos específicos: Opinion (To what extent do you agree or disagree?), Discussion (Discuss both views and give your opinion), Problem-Solution (What are the causes? What solutions can you suggest?), Advantage-Disadvantage, Two-Part Question.</p>
<p>Cada tipo requiere una estructura diferente. Si la consigna pide "discuss both views" y tú solo presentas un punto de vista, la calificación de Task Response es 5 sin importar qué tan bien esté escrito el ensayo.</p>
<p><strong>La solución</strong>: lee la consigna dos veces. Identifica el tipo de pregunta. Verifica que tu estructura responde exactamente lo que se pide. Si pregunta "¿en qué medida estás de acuerdo?", debes dar una posición clara (completamente, parcialmente, no estás de acuerdo) y mantenerla durante todo el ensayo.</p>

<h2>Error #2: Introducción que resume en lugar de argumentar</h2>
<p>Muchos candidatos escriben introducciones del tipo: "Nowadays, technology is changing many aspects of our lives. Some people think this is positive while others see it as negative. In this essay, I will discuss both sides."</p>
<p>Esta introducción obtiene Band 5 en Task Response porque no dice nada — solo anuncia que vas a escribir algo. Una introducción de Band 7+ tiene: (1) parafraseo del tema en tus propias palabras, (2) tu posición o el enfoque que tomará el ensayo.</p>
<p>Ejemplo Band 7: "The rapid integration of technology into daily routines has sparked debate about its net impact on society. While I acknowledge certain drawbacks, I firmly believe that its benefits outweigh the disadvantages, particularly in terms of access to information and economic opportunity."</p>

<h2>Error #3: Párrafos sin idea central o con múltiples ideas mezcladas</h2>
<p>Un párrafo del cuerpo de Band 5 luce así: una idea general, luego un ejemplo, luego otra idea diferente, luego otra idea más. Sin hilo conductor, sin desarrollo, sin relación lógica entre las frases.</p>
<p>Un párrafo de Band 7 sigue la estructura PEEL o similar:</p>
<ul>
  <li><strong>Point</strong>: la idea central del párrafo en una oración.</li>
  <li><strong>Explain</strong>: desarrollo de esa idea (1–2 oraciones).</li>
  <li><strong>Example</strong>: evidencia, dato, ejemplo concreto.</li>
  <li><strong>Link</strong>: oración de cierre que conecta con la tesis general (opcional pero recomendado).</li>
</ul>
<p>Si no puedes resumir un párrafo en una oración, tiene demasiadas ideas.</p>

<h2>Error #4: Conectores mal usados que reducen la coherencia</h2>
<p>Hay un malentendido persistente: usar muchos conectores = mejor coherencia. Falso. Un conector mal usado es peor que no usarlo.</p>
<p>Los errores más frecuentes:</p>
<ul>
  <li>"Furthermore" para introducir una conclusión → debe ser "In conclusion" o "Therefore".</li>
  <li>"Besides" al inicio de una oración cuando quieren decir "In addition" → correcto en informal, no en académico.</li>
  <li>"On the other hand" sin haber presentado "On one hand" antes.</li>
  <li>Empezar cada oración con un conector → produce un ensayo robótico que baja la calificación de CC.</li>
</ul>
<p>La regla práctica: un conector bien usado por párrafo es mejor que cuatro conectores forzados. La coherencia viene de la lógica del argumento, no de los conectores.</p>

<h2>Error #5: Conclusión que solo resume sin cerrar el argumento</h2>
<p>La conclusión más común en un Band 5: "In conclusion, I have discussed the advantages and disadvantages of technology. Some people think it is good and others think it is bad. Both sides have valid points."</p>
<p>Esto no es concluir — es repetir sin aportar. Una conclusión de Band 7 reafirma la posición de la introducción (con palabras diferentes), menciona brevemente los argumentos principales y cierra con una idea hacia el futuro o una implicación.</p>
<p>Ejemplo Band 7+: "In conclusion, while the challenges technology poses to privacy and employment deserve serious attention, I maintain that its capacity to democratize knowledge and create new economic sectors makes it a net positive force. The key lies not in resisting technological change but in developing policies that maximize its benefits while mitigating its risks."</p>

<h2>La estructura que produce Band 7 consistentemente</h2>
<p>Para una consigna Opinion (agree/disagree):</p>
<ul>
  <li><strong>Párrafo 1 (introducción, 50–70 palabras)</strong>: parafraseo del tema + tu posición clara.</li>
  <li><strong>Párrafo 2 (argumento principal, 80–100 palabras)</strong>: tu argumento más fuerte. PEEL.</li>
  <li><strong>Párrafo 3 (argumento secundario o concesión, 80–100 palabras)</strong>: segundo argumento o reconocimiento del punto opuesto + por qué tu posición sigue siendo válida.</li>
  <li><strong>Párrafo 4 (conclusión, 40–60 palabras)</strong>: reafirmación de posición + cierre con perspectiva.</li>
</ul>
<p>Total: ~270–330 palabras. No más de 350 — los ensayos largos pero desorganizados obtienen menos Band que los cortos pero bien argumentados.</p>

<h2>Cuánto tiempo lleva mejorar el Writing Task 2</h2>
<p>Con práctica activa — escribir 2 ensayos por semana y recibir retroalimentación específica sobre los cuatro criterios — la mayoría de candidatos en nivel B1 ve mejora de 0.5–1 Band en 6–8 semanas. La clave es la retroalimentación: la autocorrección tiene límites porque no identificas los errores que cometes sistemáticamente.</p>
<p>Lee también: <a href="/blog/ielts-writing-task-1-como-describir-graficas">IELTS Writing Task 1: cómo describir gráficas y alcanzar Band 7</a>.</p>
<p>Si quieres prepararte para el Writing del IELTS con retroalimentación real de un tutor que conoce los criterios de evaluación, puedes <a href="/clases-de-ingles">conocer el programa de preparación WeLearn</a>. Las clases incluyen práctica de Writing con feedback específico por sección.</p>
    `,
  },
  {
    slug: 'ingles-para-trabajar-en-estados-unidos',
    title: 'Inglés para trabajar en Estados Unidos: qué certificación necesitas y cómo llegar',
    description:
      'Guía completa para colombianos que quieren trabajar en EE.UU.: qué puntaje de inglés piden las visas de trabajo, qué certifica el IELTS vs TOEFL para empleadores americanos y cuánto tiempo toma.',
    metaTitle: 'Inglés para trabajar en Estados Unidos: qué nivel piden',
    metaDescription:
      'Qué nivel de inglés exige cada visa de trabajo a EE. UU., si te sirve el IELTS o el TOEFL, y cómo acreditarlo desde Colombia.',
    date: '2026-05-31',
    readTime: 8,
    category: 'IELTS',
    tags: ['trabajar en Estados Unidos', 'inglés visa trabajo EE.UU.', 'IELTS EE.UU.', 'H-1B inglés', 'migración Colombia'],
    body: `
<h2>¿Qué nivel de inglés necesitas para trabajar en EE.UU.?</h2>
<p>Esta es una de las preguntas más frecuentes de colombianos que consideran migrar a Estados Unidos por trabajo. Y la respuesta honesta es: depende del tipo de visa, del empleador y del campo profesional. Pero hay patrones claros que conviene conocer.</p>
<p>EE.UU. no tiene un sistema migratorio que asigne puntos al idioma como Canadá o Australia. Sin embargo, el inglés es implícitamente evaluado en casi todos los procesos de empleo, y ciertos visados o acreditaciones profesionales lo exigen explícitamente.</p>

<h2>Las principales vías de trabajo en EE.UU. y el inglés que requieren</h2>

<h3>Visa H-1B: Trabajadores especializados</h3>
<p>La H-1B es la visa más solicitada por profesionales colombianos (ingenieros, desarrolladores, contadores, arquitectos, profesionales de salud). <strong>No exige un puntaje mínimo de inglés por ley</strong> — pero en la práctica:</p>
<ul>
  <li>El empleador debe demostrar que el trabajador puede realizar el trabajo. Para roles que implican comunicación profesional en inglés, el nivel se evalúa en las entrevistas.</li>
  <li>La mayoría de empresas de tecnología en Silicon Valley, Nueva York o Seattle que patrocinan H-1B esperan nivel B2-C1 funcional para reuniones, presentaciones y documentación técnica.</li>
  <li>El trámite lo hace el empleador — el candidato normalmente ya pasó el proceso de selección en inglés antes de que empiece el proceso de visa.</li>
</ul>

<h3>Visa TN: NAFTA/USMCA para profesionales colombianos</h3>
<p>Técnicamente disponible solo para ciudadanos de México y Canadá, no aplica directamente para colombianos.</p>

<h3>Acreditaciones profesionales con requisitos de inglés explícito</h3>
<p>Algunas profesiones tienen requisitos de inglés formales para ejercer en EE.UU.:</p>
<ul>
  <li><strong>Enfermería</strong>: el NCLEX-RN (examen de licencia de enfermería) está en inglés. Muchos estados exigen TOEFL 83–100 o IELTS 6.5–7.0 para solicitar la licencia. El CGFNS (organismo de acreditación) tiene sus propios requisitos de idioma.</li>
  <li><strong>Medicina</strong>: el USMLE (United States Medical Licensing Examination) está en inglés. No hay requisito formal de IELTS o TOEFL, pero el nivel necesario para pasar el examen equivale a C1.</li>
  <li><strong>Contabilidad (CPA)</strong>: varía por estado. Algunos piden TOEFL 61+ para candidatos de escuelas fuera de EE.UU.</li>
  <li><strong>Arquitectura (NCARB)</strong>: el ARE está en inglés, sin requisito formal de certificación de idioma.</li>
</ul>

<h3>Visa EB-3: Trabajadores calificados y no calificados</h3>
<p>Requiere que el empleador demuestre que no hay trabajadores americanos disponibles para el puesto. No hay requisito formal de inglés en la visa, pero la oferta de trabajo especifica las competencias, incluyendo idioma.</p>

<h2>¿IELTS o TOEFL para empleadores y acreditaciones americanas?</h2>
<p>En EE.UU., el TOEFL tiene históricamente más reconocimiento para contextos académicos y algunas acreditaciones profesionales. Sin embargo, la brecha se ha cerrado:</p>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Contexto</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">TOEFL</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">IELTS</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Universidades de EE.UU.</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; color: #16a34a; font-weight: 700;">✓ Preferido</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">✓ Aceptado</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Licencia de enfermería (CGFNS)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; color: #16a34a; font-weight: 700;">✓ Aceptado</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; color: #16a34a; font-weight: 700;">✓ Aceptado</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Empleadores en tecnología</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">No suelen pedir certificación</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">No suelen pedir certificación</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Residencia permanente (Green Card por empleo)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">No requerido</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">No requerido</td></tr>
  </tbody>
</table>

<h2>El inglés que necesitas para pasar la entrevista de trabajo en inglés</h2>
<p>Para la mayoría de trabajos en EE.UU. en el sector corporativo o de tecnología, el inglés para la entrevista es más exigente que cualquier certificación:</p>
<ul>
  <li>Debes poder explicar tu experiencia laboral con fluidez y precisión.</li>
  <li>Debes entender preguntas conductuales ("Tell me about a time when...") y responder con estructura (método STAR).</li>
  <li>Debes sostener conversaciones de 30–60 minutos en inglés con múltiples entrevistadores.</li>
  <li>En roles de liderazgo, presentar proyectos, negociar y persuadir en inglés.</li>
</ul>
<p>El nivel mínimo funcional para esto es B2 sólido. El nivel competitivo para roles técnicos-profesionales es C1. Un certificado IELTS o TOEFL no es lo que te contrata — es el inglés real que demuestras en el proceso.</p>

<h2>Plan: de B1 a "nivel de entrevista en EE.UU."</h2>
<p>Si tu objetivo es trabajar en EE.UU. y actualmente estás en nivel B1, estas son las prioridades:</p>
<ol>
  <li><strong>B1 → B2 (6–12 meses)</strong>: vocabulario profesional de tu industria, lectura de contenido en inglés de tu campo, práctica de producción activa (hablar y escribir en contextos laborales).</li>
  <li><strong>B2 → entrevista-ready (3–6 meses adicionales)</strong>: práctica de entrevistas en inglés, storytelling profesional (method STAR), vocabulario técnico específico, manejo del acento para ser fácilmente entendido.</li>
  <li><strong>Certificación si aplica</strong>: TOEFL 80+ o IELTS Academic 6.5+ si tu campo lo requiere (enfermería, medicina, algunas universidades).</li>
</ol>
<p>Si trabajar en EE.UU. o en una empresa americana desde Colombia es tu meta, puedes <a href="/clases-de-ingles">conocer cómo preparamos en WeLearn</a> — el programa incluye inglés profesional y preparación para certificaciones IELTS y TOEFL según tu objetivo específico.</p>
<p>Lee también: <a href="/blog/ingles-para-trabajar-en-empresas-multinacionales">Inglés para trabajar en empresas multinacionales en Colombia</a> y <a href="/blog/ingles-para-enfermeras-colombianas">Inglés para enfermeras colombianas que quieren trabajar en el exterior</a>.</p>
<p>Si además del inglés estás resolviendo la visa, la parte del trámite —el DS-160, la cita y la entrevista consular— está cubierta en <a href="https://www.asesoriaenvisas.com/visas/estados-unidos" target="_blank" rel="noopener">la sección de visas de Estados Unidos de Asesoría en Visas</a>.</p>
    `,
  },
  {
    slug: 'cuanto-cuesta-el-ielts-en-colombia-2026',
    title: 'Cuánto cuesta el IELTS en Colombia 2026: precios, sedes y qué incluye',
    description:
      'Todo lo que necesitas saber sobre el costo del IELTS en Colombia en 2026: precio oficial por ciudad, sedes en Bogotá, Medellín, Cali y Bucaramanga, qué incluye y cómo ahorrar en la preparación.',
    metaTitle: 'Cuánto cuesta el IELTS en Colombia en 2026',
    metaDescription:
      'Precio oficial del IELTS por ciudad en 2026, qué incluye la inscripción, sedes en Bogotá, Medellín, Cali y Bucaramanga, y cuándo conviene pagarlo.',
    date: '2026-05-31',
    readTime: 6,
    category: 'IELTS',
    tags: ['costo IELTS Colombia', 'precio IELTS 2026', 'IELTS Bogotá', 'IELTS Medellín', 'IELTS Bucaramanga', 'British Council Colombia'],
    body: `
<h2>El costo del IELTS en Colombia 2026</h2>
<p>El IELTS (International English Language Testing System) en Colombia se administra principalmente a través del <strong>British Council</strong> y <strong>IDP Colombia</strong>. El precio varía ligeramente entre ambos centros y puede cambiar durante el año, pero en 2026 el rango habitual es:</p>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Centro</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Precio aprox. 2026</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Módulos disponibles</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">British Council Colombia</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">~$870.000 – $920.000 COP</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Academic, General Training (papel y computador)</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">IDP Colombia</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">~$860.000 – $910.000 COP</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Academic, General Training (papel y computador)</td></tr>
  </tbody>
</table>
<p><em>Nota: los precios están sujetos a cambios. Verifica siempre en el sitio oficial del British Council Colombia (britishcouncil.org.co) o IDP Colombia (idp.com/colombia) antes de inscribirte.</em></p>

<h2>¿Qué incluye el precio del IELTS?</h2>
<p>El precio cubre:</p>
<ul>
  <li>Las cuatro secciones del examen: Listening, Reading, Writing y Speaking.</li>
  <li>La calificación por evaluadores certificados y, en algunos casos, inteligencia artificial.</li>
  <li>El Test Report Form (TRF) — el certificado oficial — enviado digitalmente y en papel.</li>
  <li>Envío gratuito de resultados a hasta 5 instituciones (universidades, organizaciones de migración, empleadores).</li>
</ul>
<p>Lo que no incluye:</p>
<ul>
  <li>Material de preparación, simulacros adicionales o clases de preparación.</li>
  <li>Re-evaluación (EOR — Enquiry on Results): cuesta adicional si quieres que revisen una sección. Precio estimado: $250.000–$350.000 COP por sección.</li>
</ul>

<h2>Sedes del IELTS en Colombia</h2>
<p>El IELTS se presenta con mayor frecuencia en estas ciudades:</p>
<ul>
  <li><strong>Bogotá</strong>: varias sedes del British Council e IDP. Mayor disponibilidad de fechas (hasta 4 fechas mensuales).</li>
  <li><strong>Medellín</strong>: disponible en British Council e IDP. 2–3 fechas mensuales.</li>
  <li><strong>Cali</strong>: disponible en IDP y British Council. Frecuencia menor que Bogotá y Medellín.</li>
  <li><strong>Bucaramanga</strong>: disponible en British Council e IDP. Verificar disponibilidad específica — las fechas pueden ser más escasas.</li>
  <li><strong>Barranquilla</strong>: disponible en British Council. Fechas limitadas.</li>
  <li><strong>Otras ciudades</strong>: consultar en britishcouncil.org.co o idp.com/colombia — la red de centros se amplía periódicamente.</li>
</ul>

<h2>IELTS en papel vs IELTS en computador: ¿hay diferencia de precio?</h2>
<p>El IELTS on Computer (IoC) tiene el mismo precio que el IELTS en papel y las mismas secciones. Las diferencias son:</p>
<ul>
  <li><strong>Resultado más rápido</strong>: el IoC entrega resultados en 3–5 días hábiles; el papel tarda hasta 13 días.</li>
  <li><strong>Más fechas disponibles</strong>: el IoC suele tener más fechas en el mes que el formato papel.</li>
  <li><strong>Speaking</strong>: en ambos formatos es presencial con un examinador humano.</li>
</ul>
<p>Si el tiempo es un factor (visa con fecha límite, por ejemplo), el IoC es la elección obvia.</p>

<h2>¿Cuándo inscribirse para garantizar cupo?</h2>
<p>Los cupos del IELTS se agotan rápido en meses de alta demanda (marzo–abril y septiembre–octubre, cuando muchos colombianos preparan aplicaciones universitarias o de migración). La recomendación es inscribirse con al menos 6–8 semanas de anticipación y, si planeas prepararte, coordinar la fecha del examen con el final de tu período de preparación.</p>

<h2>El verdadero costo: el examen más la preparación</h2>
<p>El precio del examen es solo una parte del costo real. Muchos colombianos presentan el IELTS dos o tres veces porque no se prepararon adecuadamente la primera vez — a un costo de $870.000–$920.000 COP por intento.</p>
<p>Invertir en preparación antes de presentar el examen tiene más sentido financiero que repetirlo: el costo de 10–12 semanas de preparación con un tutor suele ser igual o menor al costo de un segundo intento del examen.</p>
<p>Si estás considerando presentar el IELTS y quieres prepararte para pasarlo en el primer intento con el puntaje que necesitas, puedes <a href="/clases-de-ingles">conocer el programa de preparación IELTS de WeLearn</a> — empezamos con una clase de diagnóstico de pago que define exactamente cuánto tiempo necesitas.</p>
<p>Lee también: <a href="/blog/como-prepararse-para-el-ielts-en-3-meses">Cómo prepararse para el IELTS en 3 meses: plan semana a semana</a> y <a href="/blog/ielts-vs-toefl-cual-tomar-en-colombia">IELTS vs TOEFL en Colombia: ¿cuál es mejor para tu objetivo?</a>.</p>
    `,
  },
  {
    slug: 'ingles-para-enfermeras-colombianas',
    title: 'Inglés para enfermeras colombianas: qué certificación necesitan para trabajar en el exterior',
    description:
      'Guía completa para enfermeras colombianas que quieren trabajar en EE.UU., Canadá, UK o España: requisitos de inglés por país, exámenes como NCLEX y CGFNS, y qué puntaje de IELTS se exige.',
    metaTitle: 'Inglés para enfermeras: qué certificación necesitas',
    metaDescription:
      'Requisitos de inglés por país para enfermeras colombianas en EE. UU., Canadá, Reino Unido y España, con NCLEX, CGFNS y el puntaje IELTS.',
    date: '2026-05-31',
    readTime: 9,
    category: 'IELTS',
    tags: ['enfermeras Colombia exterior', 'IELTS enfermeras', 'NCLEX Colombia', 'CGFNS inglés', 'enfermeras EE.UU.', 'enfermeras Canadá'],
    body: `
<h2>Enfermeras colombianas en el exterior: una oportunidad real con requisitos específicos</h2>
<p>Colombia forma cada año miles de profesionales de enfermería, y la demanda global de enfermeras calificadas — especialmente en EE.UU., Canadá y el Reino Unido — es históricamente alta. El inglés es, en la mayoría de los casos, el primer obstáculo que superar para acceder a estas oportunidades.</p>
<p>Pero no es solo el inglés conversacional. Los sistemas de salud de estos países exigen certificaciones específicas de idioma que demuestren que puedes comunicarte con precisión en un entorno clínico de alto riesgo.</p>

<h2>Estados Unidos: el mercado más grande y el proceso más complejo</h2>
<p>Para ejercer como enfermera registrada (RN) en EE.UU., una enfermera colombiana necesita pasar tres barreras:</p>

<h3>1. CGFNS (Commission on Graduates of Foreign Nursing Schools)</h3>
<p>El CGFNS evalúa que las credenciales académicas de la enfermera sean equivalentes a las americanas. También administra el CES (Credentials Evaluation Service), que muchos estados exigen antes del NCLEX.</p>
<p>Algunos caminos dentro del CGFNS incluyen el CGFNS Qualifying Exam — una prueba de conocimientos de enfermería en inglés que sirve como prerrequisito para la licencia en ciertos estados.</p>

<h3>2. Requisito de inglés: TOEFL o IELTS</h3>
<p>El CGFNS y la mayoría de Boards of Nursing estatales exigen demostrar nivel de inglés con un examen estandarizado. Los requisitos más comunes:</p>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Examen</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Puntaje mínimo típico</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Notas</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">TOEFL iBT</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">83–100 overall; Speaking ≥ 26</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">CGFNS exige 83 overall; algunos estados piden 100</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">IELTS Academic</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">6.5 overall; Speaking 7.0</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Verificar requisito de Speaking específico del estado</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">OET (Occupational English Test)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Grade B en todas las secciones</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Examen específicamente diseñado para profesionales de la salud — contexto clínico en todos los materiales</td></tr>
  </tbody>
</table>
<p>El OET (Occupational English Test) merece mención especial para enfermeras: usa materiales clínicos reales (diálogos médico-paciente, historias clínicas, cartas de derivación) que hacen la preparación más directamente útil para el trabajo real en salud.</p>

<h3>3. NCLEX-RN</h3>
<p>El NCLEX-RN es el examen de licencia de enfermería americano. Está completamente en inglés y evalúa competencias clínicas. El nivel de inglés necesario para pasarlo equivale a un C1 funcional en inglés técnico médico — sin esto, ni la gramática más perfecta ayuda.</p>

<h2>Canadá: proceso similar, sistema de puntos diferente</h2>
<p>Para ejercer como RN en Canadá, las enfermeras extranjeras deben pasar por el NNAS (National Nursing Assessment Service) y el NCLEX-RN (Canadá adoptó el NCLEX en 2015 para la mayoría de provincias).</p>
<p>Requisito de idioma para el NNAS y la mayoría de colegios provinciales:</p>
<ul>
  <li><strong>IELTS Academic</strong>: 7.0 overall, con mínimo de 7.0 en cada sección.</li>
  <li><strong>TOEFL iBT</strong>: 93 overall.</li>
  <li><strong>OET</strong>: Grade B en todas las secciones.</li>
</ul>
<p>El requisito de IELTS 7.0 en todas las secciones es significativamente más alto que el de EE.UU. — no basta con un 7.0 overall con 6.5 en alguna sección. Esto coloca el objetivo de preparación en Band 7.0+ sólido en las cuatro habilidades.</p>
<p>Adicionalmente, si se aplica a residencia permanente vía Express Entry como Healthcare professional (NOC 31301), el IELTS contribuye al CRS Score — y como vimos en nuestra guía de <a href="/blog/migrar-a-canada-requisitos-ielts-ingles">IELTS para migrar a Canadá</a>, CLB 9 (≈ IELTS 7.0) maximiza los puntos de idioma.</p>

<h2>Reino Unido: NMC y el OET</h2>
<p>Para ejercer como enfermera en el NHS (National Health Service) o en el sector privado, las enfermeras extranjeras deben registrarse en el Nursing and Midwifery Council (NMC).</p>
<p>El NMC acepta:</p>
<ul>
  <li><strong>IELTS Academic</strong>: 7.0 overall con mínimo 7.0 en cada sección.</li>
  <li><strong>OET</strong>: Grade B en cada sección.</li>
</ul>
<p>El UK tiene una demanda muy alta de enfermeras internacionales vía el Health and Care Worker Visa — y el IELTS 7.0 o el OET Grade B son las dos opciones para satisfacer el requisito de idioma.</p>

<h2>España: diferente, pero no irrelevante</h2>
<p>España no requiere certificación de inglés — lo que requiere es homologación del título de Enfermería colombiano ante el Ministerio de Sanidad, que es un proceso largo (12–24 meses). Sin embargo, para trabajar en hospitales privados con pacientes internacionales o en el turismo médico en zonas costeras, el inglés B2–C1 es un diferenciador real para conseguir trabajo.</p>

<h2>¿Por dónde empezar si quieres trabajar en el exterior como enfermera?</h2>
<p>El orden lógico es:</p>
<ol>
  <li>Define tu destino (EE.UU., Canadá o UK — cada uno tiene un proceso diferente).</li>
  <li>Revisa los requisitos específicos de inglés del organismo regulador de ese país (CGFNS para EE.UU., NNAS para Canadá, NMC para UK).</li>
  <li>Evalúa tu nivel de inglés actual con honestidad — el nivel B1 típico de muchas profesionales colombianas está lejos del 7.0 overall que requieren la mayoría de procesos.</li>
  <li>Prepárate con foco en el examen específico (IELTS Academic u OET). La preparación médica/clínica del OET lo hace particularmente valioso si vas a presentar IELTS o TOEFL: practica con materiales clínicos en inglés simultáneamente.</li>
</ol>
<p>Si eres enfermera y quieres prepararte para el IELTS Academic o el OET con el puntaje que requiere tu proceso de migración, puedes <a href="/clases-de-ingles">conocer el programa de preparación WeLearn</a> — la clase de diagnóstico de pago te dice exactamente cuánto tiempo necesitas y diseñamos el plan para tu objetivo específico.</p>
<p>Lee también: <a href="/blog/migrar-a-canada-requisitos-ielts-ingles">Migrar a Canadá desde Colombia: qué puntaje de IELTS necesitas</a> y <a href="/blog/migrar-a-australia-con-ielts">Migrar a Australia desde Colombia: requisitos de IELTS y cómo prepararse</a>.</p>
    `,
  },
  {
    slug: 'topik-i-vs-topik-ii-diferencias',
    title: 'TOPIK I vs TOPIK II: diferencias, qué evalúa cada uno y cuál debes tomar',
    description:
      'Todo sobre el examen TOPIK de coreano: diferencia entre TOPIK I (niveles 1-2) y TOPIK II (niveles 3-6), qué se evalúa en cada uno, cuándo presentar cada nivel y cómo prepararse.',
    metaTitle: 'TOPIK I o TOPIK II: cuál te toca presentar',
    metaDescription:
      'En qué se diferencian el TOPIK I y el TOPIK II, qué niveles otorga cada uno, cómo se califican y cuál necesitas según tu objetivo.',
    date: '2026-05-31',
    readTime: 7,
    category: 'Coreano',
    tags: ['TOPIK I', 'TOPIK II', 'examen coreano', 'certificación coreano', 'TOPIK preparación', 'Colombia coreano'],
    body: `
<h2>¿Qué es el TOPIK y por qué importa?</h2>
<p>El TOPIK (Test of Proficiency in Korean) es el examen oficial de nivel de coreano administrado por el Instituto Nacional de Educación Internacional de Corea del Sur (NIIED). Es el equivalente del IELTS o el TOEFL para el inglés — el estándar global para certificar el dominio del coreano.</p>
<p>Tener un TOPIK válido es necesario para:</p>
<ul>
  <li>Estudiar en una universidad surcoreana.</li>
  <li>Aplicar a la beca GKS (Global Korea Scholarship) del gobierno coreano.</li>
  <li>Trabajar en empresas coreanas que requieren certificación de idioma.</li>
  <li>Solicitar ciertos tipos de visa de larga estadía o trabajo en Corea.</li>
  <li>Demostrar tu nivel de coreano en procesos de selección o académicos.</li>
</ul>

<h2>TOPIK I: para principiantes e intermedios bajos</h2>
<p>El TOPIK I es el nivel inicial del examen. Cubre los <strong>niveles 1 y 2</strong> del sistema TOPIK:</p>
<ul>
  <li><strong>Nivel 1</strong>: puede realizar comunicación básica relacionada con la vida diaria (saludos, compras, ordenar en un restaurante, pedir información simple).</li>
  <li><strong>Nivel 2</strong>: puede realizar comunicación básica en situaciones cotidianas y usar expresiones en contextos familiares con cierta fluidez.</li>
</ul>

<h3>Estructura del TOPIK I</h3>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Sección</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Tiempo</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.86rem;">Preguntas</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.86rem;">Puntaje</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">듣기 (Escucha)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">40 min</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">30</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">100</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">읽기 (Lectura)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">60 min</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">40</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">100</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;"><strong>Total</strong></td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">100 min</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">70</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;"><strong>200</strong></td></tr>
  </tbody>
</table>
<p>El TOPIK I no tiene sección de escritura. Solo Listening y Reading. Para obtener Nivel 1 necesitas 80+ puntos; para Nivel 2, 140+ puntos (de 200 posibles).</p>
<p>Importante: el TOPIK I no tiene Speaking. Esto significa que puedes obtener certificación de nivel 1–2 con buen vocabulario y comprensión escrita aunque tu producción oral sea limitada.</p>

<h2>TOPIK II: intermedio, avanzado y dominio pleno</h2>
<p>El TOPIK II cubre los <strong>niveles 3, 4, 5 y 6</strong>:</p>
<ul>
  <li><strong>Nivel 3</strong>: puede realizar comunicación básica en contextos sociales y laborales. Puede leer y escribir sobre temas familiares.</li>
  <li><strong>Nivel 4</strong>: puede desenvolverse en situaciones cotidianas y laborales con fluidez. Comprende noticias y textos generales.</li>
  <li><strong>Nivel 5</strong>: puede comunicarse en temas sociales y académicos sin dificultad. Comprende y usa el idioma de forma profesional.</li>
  <li><strong>Nivel 6</strong>: dominio casi nativo. Puede realizar cualquier actividad comunicativa sin dificultad. Nivel de hablante fluido en contextos académicos y profesionales.</li>
</ul>

<h3>Estructura del TOPIK II</h3>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Sección</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Tiempo</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.86rem;">Preguntas</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.86rem;">Puntaje</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">듣기 (Escucha)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">60 min</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">50</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">100</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">쓰기 (Escritura)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">50 min</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">4</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">100</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">읽기 (Lectura)</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">70 min</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">50</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">100</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;"><strong>Total</strong></td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">180 min</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">104</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;"><strong>300</strong></td></tr>
  </tbody>
</table>
<p>Puntajes para obtener cada nivel en TOPIK II:<br/>Nivel 3: 120+ | Nivel 4: 150+ | Nivel 5: 190+ | Nivel 6: 230+ (de 300).</p>
<p>La sección de Escritura del TOPIK II incluye redacciones formales de distinto nivel — es la más desafiante para hispanohablantes no acostumbrados a la escritura formal coreana.</p>

<h2>¿Cuál debo tomar?</h2>
<p>La respuesta depende de tu objetivo:</p>
<ul>
  <li><strong>Empiezas desde cero o llevas menos de 1 año</strong>: TOPIK I es el punto de llegada realista con 6–12 meses de preparación constante.</li>
  <li><strong>Llevas 1–2 años aprendiendo y quieres certificarte</strong>: empieza con TOPIK I para tener una línea base y saber si tu preparación es suficiente para TOPIK II Nivel 3 en el siguiente intento.</li>
  <li><strong>Aplicas a la beca GKS</strong>: el mínimo suele ser TOPIK I Nivel 2 o TOPIK II Nivel 3 según el programa. Verificar los requisitos de la convocatoria específica.</li>
  <li><strong>Quieres estudiar en una universidad surcoreana con instrucción en coreano</strong>: TOPIK II Nivel 3 como mínimo; para programas competitivos, Nivel 4–5.</li>
  <li><strong>Quieres trabajar en Corea en una empresa que exige certificación</strong>: TOPIK II Nivel 3–4 para la mayoría de posiciones; Nivel 5–6 para roles de alta responsabilidad.</li>
</ul>

<h2>¿Dónde se presenta el TOPIK en Colombia?</h2>
<p>El TOPIK se presenta en Colombia normalmente una o dos veces al año. Los centros de examinación oficiales incluyen el Centro Cultural Coreano en Bogotá y otras instituciones registradas. Los detalles de inscripción y fechas se publican en el sitio oficial del NIIED y en el Centro Cultural Coreano en Colombia.</p>
<p>Si tu objetivo es el TOPIK I o TOPIK II y quieres prepararte con un método diseñado para hispanohablantes, puedes conocer el <a href="/clases-de-coreano">programa de coreano WeLearn</a> — que cubre desde Hangul y pronunciación hasta los niveles de preparación para el TOPIK.</p>
<p>Lee también: <a href="/blog/topik-ii-como-subir-de-nivel">TOPIK II: cómo pasar del nivel 2 al nivel 4 en coreano</a>.</p>
    `,
  },
  {
    slug: 'clases-de-ingles-online-colombia',
    title: 'Clases de inglés online en Colombia: qué considerar al elegir tu academia',
    description:
      'Guía para elegir bien un curso de inglés online en Colombia: qué diferencia una academia seria de una que solo entretiene, qué preguntar antes de pagar y cuáles son las señales de alerta.',
    metaTitle: 'Clases de inglés online en Colombia: cómo elegir',
    metaDescription:
      'Qué separa a una academia seria de una que solo entretiene, qué preguntar antes de pagar y las señales de alerta que conviene mirar.',
    date: '2026-05-31',
    readTime: 7,
    category: 'IELTS',
    tags: ['clases de inglés online Colombia', 'academia de inglés Colombia', 'aprender inglés Colombia', 'inglés Bucaramanga', 'inglés online'],
    body: `
<h2>El mercado de clases de inglés online en Colombia: mucho ruido, poca señal</h2>
<p>En Colombia hay cientos de opciones para aprender inglés online — apps, academias digitales con miles de estudiantes, tutores freelance en plataformas internacionales, academias físicas con módulo virtual y escuelas completamente en línea. El problema no es la escasez de opciones: es que la mayoría de ellas no produce los resultados que promete.</p>
<p>Esta guía no es para ayudarte a elegir entre academia A y academia B. Es para darte los criterios que te permiten evaluar cualquier opción de inglés online y detectar las que sí funcionan de las que solo se ven bien.</p>

<h2>La pregunta que importa primero: ¿cuál es tu objetivo?</h2>
<p>Antes de comparar opciones, define con precisión qué quieres lograr:</p>
<ul>
  <li>Necesito <strong>puntaje específico en un examen</strong> (IELTS Band 7, TOEFL 90 o B1 como nivel máximo reportado en ICFES).</li>
  <li>Quiero <strong>hablar inglés con fluidez</strong> para mi trabajo actual o próximo.</li>
  <li>Quiero <strong>leer y entender</strong> documentos en inglés sin traductores.</li>
  <li>Necesito inglés para <strong>estudiar en el exterior</strong> (visa de estudiante, admisión a universidad).</li>
  <li>Quiero preparar inglés para <strong>migrar</strong> a un país anglófono.</li>
</ul>
<p>La respuesta a esta pregunta cambia completamente qué tipo de clase o academia necesitas. Un objetivo específico como "IELTS Band 7" requiere preparación especializada con simulacros y feedback de Writing y Speaking — no clases conversacionales generales. Un objetivo de "hablar con fluidez" requiere producción activa en contexto, no memorizar vocabulario con flashcards.</p>

<h2>Lo que diferencia un programa que funciona de uno que no</h2>

<h3>1. Retroalimentación real, no solo progreso simulado</h3>
<p>Las apps de idiomas (Duolingo, Babbel, Rosetta Stone) tienen métricas de "progreso" excelentes — barras que se llenan, racha de días, XP. Pero el progreso real en un idioma requiere retroalimentación sobre tu producción. ¿Alguien escuchó cómo hablas y te dijo qué corregir? ¿Leyeron tu Writing y explicaron por qué baja tu Band?</p>
<p>Sin retroalimentación humana en tu producción (hablar y escribir), solo estás desarrollando comprensión — no producción. Puedes entender todo y no poder decir nada.</p>

<h3>2. Objetivo claro y métricas de avance</h3>
<p>Un buen programa de inglés online sabe exactamente hacia dónde te lleva. "Aprenderás inglés" no es un objetivo — "pasarás de B1 a B2 en 6 meses con IELTS Band 6.5 al final" sí lo es. La falta de objetivo específico es la primera señal de que el programa no está orientado a resultados.</p>

<h3>3. Clases guiadas por tutores en distintos formatos</h3>
<p>La diferencia entre aprender en un grupo de 15 personas y aprender con un tutor no es de comodidad — es de velocidad de aprendizaje. Con orientación docente, la sesión se adapta a tus errores específicos, tu velocidad y tus objetivos. En un grupo grande, la clase avanza al ritmo del promedio — que puede ser más lento o más rápido que el tuyo.</p>
<p>Para objetivos de exámenes (IELTS, TOEFL, ICFES), las clases con tutor o grupos de máximo 4 personas producen resultados significativamente más rápidos que los grupos grandes.</p>

<h3>4. El tutor tiene experiencia específica en lo que necesitas</h3>
<p>No es lo mismo un tutor de inglés conversacional que un preparador de IELTS. El examen IELTS tiene criterios de calificación específicos que se aprenden — y un tutor que no los conoce en profundidad no puede prepararte para alcanzar el Band que necesitas. Antes de contratar cualquier preparación para examen, pregunta: ¿El tutor ha preparado estudiantes para este examen específico? ¿Cuál fue el resultado?</p>

<h2>Señales de alerta al elegir una academia de inglés online</h2>
<ul>
  <li><strong>"Inglés en 3 meses garantizado"</strong>: el inglés se mide por nivel, no por tiempo. Cuánto avances en 3 meses depende de tu nivel inicial, cuántas horas dediques y la calidad del método.</li>
  <li><strong>No hay diagnóstico antes de empezar</strong>: si una academia te mete en un nivel sin antes evaluar el tuyo, está priorizando la venta sobre tu resultado.</li>
  <li><strong>Sin feedback de Speaking o Writing</strong>: si el programa es 100% videos, ejercicios de opción múltiple o apps de vocabulario sin producción activa, no desarrolla la habilidad de hablar ni escribir.</li>
  <li><strong>Tutores sin credenciales verificables</strong>: pide que te digan quién enseña y qué formación o experiencia tiene en preparación del examen que necesitas.</li>
  <li><strong>Grupos de más de 8 personas</strong>: por encima de ese tamaño, la retroalimentación individual se vuelve superficial o inexistente.</li>
</ul>

<h2>Las preguntas que debes hacer antes de pagar</h2>
<ol>
  <li>¿Hacen un diagnóstico de mi nivel antes de empezar?</li>
  <li>¿Cuál es el tamaño máximo del grupo o puedo hacer clases individuales?</li>
  <li>¿El programa incluye feedback específico sobre mi Speaking y Writing?</li>
  <li>¿Los tutores tienen experiencia específica preparando [IELTS/TOEFL/ICFES]?</li>
  <li>¿Qué resultados han logrado otros estudiantes con mi mismo objetivo?</li>
  <li>¿Puedo ver un ejemplo de retroalimentación de Writing o escuchar una muestra de clase?</li>
</ol>

<h2>Por qué elegir WeLearn para inglés online en Colombia</h2>
<p>En WeLearn las clases cuentan con tutor asignado. El proceso empieza siempre con una clase de diagnóstico de pago que define tu nivel real, tu objetivo específico y el tiempo que necesitas para alcanzarlo. El método de 17 pasos está diseñado para hispanohablantes — no adaptamos contenido en inglés para Colombia, sino que construimos el método desde el contexto lingüístico del español.</p>
<p>Tenemos preparadores específicos para IELTS, TOEFL e ICFES — no tutores genéricos que "cubren todos los exámenes". Y los simulacros de práctica están disponibles en la plataforma para que practiques entre sesiones.</p>
<p>Si quieres agendar tu clase de diagnóstico de pago y ver si somos la opción correcta para ti, puedes hacerlo desde la <a href="/clases-de-ingles">página de clases de inglés</a>.</p>
<p>Lee también: <a href="/blog/cuanto-cuesta-aprender-ingles-colombia-2026">¿Cuánto cuesta aprender inglés en Colombia en 2026? Guía de precios honesta</a>.</p>
    `,
  },
  {
    slug: 'cuanto-cuesta-el-toefl-en-colombia-2026',
    title: 'Precio TOEFL Colombia 2026: tarifa, cargos y sedes',
    description:
      'Cómo consultar el precio oficial del TOEFL iBT en Colombia, qué cargos adicionales publica ETS y cómo verificar sedes y fechas sin usar listas desactualizadas.',
    date: '2026-05-31',
    updatedDate: '2026-08-21',
    readTime: 6,
    category: 'TOEFL',
    tags: ['costo TOEFL Colombia', 'precio TOEFL 2026', 'TOEFL Bogotá', 'TOEFL Medellín', 'TOEFL Bucaramanga', 'ETS Colombia'],
    body: `
<p><strong>Verificado el 21 de agosto de 2026.</strong> ETS no publica una cifra fija de Colombia dentro del texto estático de su página: pide seleccionar el lugar del examen para mostrar la tarifa de registro y advierte que en Colombia los impuestos aplicables se añaden al pedido. Por eso una cifra en pesos copiada en un artículo puede quedar vieja aunque la fecha diga 2026.</p>
<h2>El precio del TOEFL iBT en Colombia 2026</h2>
<p>Para conocer el total vigente, entra en la <a href="https://www.ets.org/toefl/test-takers/ibt/register/fees.html" target="_blank" rel="noopener noreferrer">página oficial de tarifas de ETS</a>, selecciona Colombia y continúa hasta que el sistema muestre tarifa, impuestos y cualquier cargo opcional antes de pagar.</p>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Examen</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Cómo verificar el precio</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Validez</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">TOEFL iBT en centro</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Selecciona Colombia y una fecha en tu cuenta ETS</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">2 años</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">TOEFL iBT Home Edition</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Comprueba la opción y el total en la agenda ETS</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">2 años</td></tr>
  </tbody>
</table>
<p><em>No conviertas una cifra en dólares usando una tasa de cambio de otro día ni presupuestes solo la tarifa base: usa el total final que ETS muestra antes de confirmar.</em></p>

<h2>¿Qué incluye el precio del TOEFL?</h2>
<ul>
  <li>Las cuatro secciones del examen: Reading, Listening, Speaking y Writing.</li>
  <li>El Score Report oficial, disponible digitalmente en tu cuenta ETS.</li>
  <li>Envío gratuito de resultados a hasta 4 instituciones designadas antes del examen.</li>
  <li>MyBest Scores, que combina tus mejores resultados de sección de exámenes válidos dentro de los últimos dos años; cada institución decide si los acepta.</li>
</ul>
<p>Cargos adicionales:</p>
<ul>
  <li>Registro exprés dentro de los siete días previos: US$49 según la tabla oficial consultada.</li>
  <li>Reprogramación: US$69.</li>
  <li>Informes adicionales: US$29 por institución o agencia.</li>
  <li>Revisión de Speaking o Writing: US$80 por sección; ambas, US$160.</li>
</ul>

<h2>TOEFL iBT Home Edition: ¿es igual al examen en centro?</h2>
<p>El TOEFL Home Edition se presenta desde casa con supervisión remota. ETS lo ofrece como opción oficial, pero la institución receptora conserva la decisión de aceptar una modalidad concreta. Confirma el requisito del programa antes de reservar.</p>
<p>Las diferencias prácticas:</p>
<ul>
  <li>Debes tener un computador con cámara y micrófono, conexión estable a internet, y un ambiente sin interrupciones.</li>
  <li>El proceso de check-in incluye mostrar el cuarto con la cámara y tener el escritorio despejado.</li>
  <li>El monitoreo es en tiempo real por un proctor remoto.</li>
  <li>Hay más fechas disponibles que en centro (incluyendo fines de semana y algunos horarios nocturnos).</li>
</ul>
<p>Si no tienes acceso cómodo a un centro Prometric o prefieres la flexibilidad horaria, el Home Edition es una alternativa perfectamente válida.</p>

<h2>Sedes del TOEFL en Colombia</h2>
<p>Colombia aparece en la lista oficial de países donde se ofrece el TOEFL iBT, pero ETS dirige a su agenda para conocer centros y fechas. Esa disponibilidad cambia. No damos por vigente una lista fija de ciudades —incluida Bucaramanga— si no aparece en el flujo de reserva para la fecha que necesitas.</p>
<p>Verifica así: crea o abre tu cuenta ETS, entra a Schedule, elige Colombia, busca tu ciudad y revisa fechas. Si una ciudad no aparece, compara desplazamiento con Home Edition antes de pagar.</p>

<h2>TOEFL vs IELTS: ¿cuál es más barato en total?</h2>
<p>No compares cifras de dos artículos publicados en fechas distintas. Abre en paralelo el total oficial de IELTS para Colombia y el total final de ETS, suma impuestos, desplazamiento y reportes adicionales, y decide con valores del mismo día.</p>
<p>Si tu objetivo es específicamente universidades norteamericanas o el sistema de salud americano, el TOEFL tiene más reconocimiento histórico en EE.UU. Para migración, IELTS es preferido en la mayoría de procesos. Para más detalles sobre cuál elegir, revisa nuestra guía <a href="/blog/ielts-vs-toefl-cual-tomar-en-colombia">IELTS vs TOEFL: cuál tomar en Colombia</a>.</p>
<p>Si quieres prepararte para el TOEFL iBT con simulacros y clases con tutor, puedes <a href="/clases-de-ingles">agendar tu clase de diagnóstico de pago en WeLearn</a> — en esa sesión evaluamos tu nivel, te orientamos sobre el examen correcto para tu objetivo y diseñamos el plan.</p>
<p>Lee también: <a href="/blog/cuanto-cuesta-el-ielts-en-colombia-2026">¿Cuánto cuesta el IELTS en Colombia en 2026?</a> y <a href="/blog/toefl-ibt-preparacion-guia-completa">TOEFL iBT: guía de preparación desde cero para colombianos</a>.</p>
    `,
  },
  {
    slug: 'migrar-a-australia-con-ielts',
    title: 'Migrar a Australia desde Colombia: qué puntaje de IELTS necesitas según la visa',
    description:
      'Guía actualizada de los requisitos de inglés para las principales vías de migración a Australia desde Colombia en 2026: Skilled Independent, employer-sponsored y estudios con IELTS.',
    metaTitle: 'Migrar a Australia: qué puntaje de IELTS necesitas',
    metaDescription:
      'Requisitos de inglés en 2026 para Skilled Independent, las vías con patrocinio del empleador y el visado de estudios, desde Colombia.',
    date: '2026-05-31',
    readTime: 8,
    category: 'IELTS',
    tags: ['migrar a Australia', 'IELTS Australia', 'visa Australia Colombia', 'Skilled Independent visa', 'Points Test Australia', 'IELTS migración'],
    body: `
<h2>Australia: el sistema de puntos más exigente con el inglés</h2>
<p>Migrar a Australia desde Colombia tiene requisitos de inglés más estrictos que Canadá en varios aspectos. El sistema de migración australiano tiene categorías de nivel de inglés que van desde "Functional English" hasta "Superior English", y cada categoría corresponde a rangos específicos de puntaje en el IELTS, PTE o TOEFL.</p>
<p>A diferencia de Canadá, donde el idioma suma puntos al CRS Score, en Australia el idioma puede ser la diferencia entre ser elegible o no elegible para ciertas subclases de visa — no solo una ventaja de puntaje sino un requisito de umbral.</p>

<h2>Los niveles de inglés en el sistema migratorio australiano</h2>
<p>Australia define el inglés en cuatro categorías para propósitos migratorios:</p>
<table style="width: 100%; border-collapse: collapse; margin: 1.25rem 0;">
  <thead>
    <tr style="background: rgba(0,0,0,0.04);">
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Categoría</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">IELTS equivalente</th>
      <th style="padding: 10px 14px; text-align: left; border: 1px solid #e5e7eb; font-size: 0.88rem;">Cuándo aplica</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700;">Functional English</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">≥ 4.5 en cada sección</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Reunificación familiar, algunas visas de cónyuge</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700;">Vocational English</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">≥ 5.0 en cada sección</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Trades Recognition Australia, algunas visas de trabajador</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700;">Competent English</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">≥ 6.0 en cada sección</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Skilled visas (Subclass 189, 190, 491), empleadores patrocinadores</td></tr>
    <tr style="background: rgba(0,0,0,0.02);"><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700;">Proficient English</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">≥ 7.0 en cada sección</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">Acreditaciones profesionales (enfermería NMC-equivalente, medicina)</td></tr>
    <tr><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem; font-weight: 700;">Superior English</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">≥ 8.0 en cada sección</td><td style="padding: 9px 14px; border: 1px solid #e5e7eb; font-size: 0.86rem;">20 puntos extra en el Points Test de migración calificada</td></tr>
  </tbody>
</table>
<p>Nota crítica: <strong>el requisito es "en CADA sección", no solo en el overall</strong>. Para Competent English (6.0), si obtienes 6.5 en Listening, Reading y Writing pero 5.5 en Speaking, NO cumples el requisito — aunque tu overall sea 6.3.</p>

<h2>Las principales vías de migración a Australia y el IELTS que requieren</h2>

<h3>Skilled Independent Visa (Subclass 189)</h3>
<p>La Subclass 189 es la visa de residencia permanente más accesible para profesionales calificados sin patrocinador. Funciona con un sistema de puntos (Points Test):</p>
<ul>
  <li><strong>Requisito mínimo de inglés</strong>: Competent English (IELTS 6.0 en todas las secciones). Sin esto, no se puede aplicar.</li>
  <li><strong>Competent English en el Points Test</strong>: suma 0 puntos adicionales (es solo el umbral mínimo).</li>
  <li><strong>Proficient English (7.0 en todas las secciones)</strong>: suma 10 puntos al puntaje total.</li>
  <li><strong>Superior English (8.0 en todas las secciones)</strong>: suma 20 puntos al puntaje total.</li>
</ul>
<p>El puntaje mínimo de invitación (cut-off score) para la Subclass 189 varía por ocupación, pero en 2024–2025 rondó los 65–85 puntos para la mayoría de ocupaciones populares. Los 10–20 puntos del idioma pueden ser decisivos.</p>
<p>Los 20 puntos de Superior English (IELTS 8.0 en cada sección) tienen un valor disproportionado: equivalen a 3 años adicionales de experiencia laboral o a tener un segundo título universitario. Alcanzar 8.0 en Speaking y Writing es el objetivo más difícil para colombianos, pero el retorno es enorme.</p>

<h3>Skilled Nominated Visa (Subclass 190)</h3>
<p>Similar a la Subclass 189 pero requiere nominación de un estado australiano. Los requisitos de idioma son los mismos que la 189 — Competent English mínimo.</p>

<h3>Skilled Work Regional Visa (Subclass 491)</h3>
<p>Para vivir y trabajar en áreas regionales (fuera de Sydney, Melbourne y Brisbane principalmente). Requiere Competent English (6.0 en cada sección). Hay vías para convertirla en residencia permanente (Subclass 191) después de 3 años.</p>

<h3>Employer Nominated Scheme (Subclass 186 — Temporary Transition Stream)</h3>
<p>Requiere Competent English (6.0 en cada sección) o exención si ya tienes empleo en Australia y llevas suficiente tiempo. El empleador patrocina la visa.</p>

<h3>Estudios con pathway a residencia</h3>
<p>Muchos colombianos migran primero con visa de estudiante (Student Visa, Subclass 500) y luego aplican a residencia. Las universidades y colleges australianos exigen generalmente:</p>
<ul>
  <li>Universidades: IELTS Academic 6.0–6.5 overall (con mínimos por sección).</li>
  <li>Colleges (VET): IELTS 5.5–6.0 overall.</li>
</ul>
<p>Después de graduarse, el Graduate Visa (Subclass 485) permite trabajar en Australia por 2–5 años, desde donde se puede aplicar a visa de habilidades.</p>

<h2>IELTS Academic o General Training para Australia</h2>
<p>Para <strong>visas de migración calificada</strong> (Subclass 189, 190, 491, 186): <strong>IELTS General Training</strong> es suficiente para el requisito de idioma de la visa.</p>
<p>Para <strong>acreditaciones profesionales</strong> (enfermería AHPRA, ingeniería Engineers Australia, arquitectura AACA): verificar el organismo específico — generalmente piden IELTS Academic 7.0 en cada sección.</p>
<p>Para <strong>estudios</strong> (visa de estudiante): <strong>IELTS Academic</strong>.</p>

<h2>Cuánto tiempo toma prepararse para el IELTS requerido</h2>
<p>Para Competent English (IELTS 6.0 en cada sección) desde nivel B1: 8–14 semanas.<br/>
Para Proficient English (7.0 en cada sección) desde B1–B2: 16–24 semanas.<br/>
Para Superior English (8.0 en cada sección): típicamente 12–24 meses desde B2+.</p>
<p>El requisito "en cada sección" hace que el perfil de preparación deba ser balanceado. No puedes compensar un Speaking débil con un Reading alto. Si tu Speaking es 5.5 y el resto es 7.0, el plan debe enfocarse intensamente en Speaking para alcanzar el 6.0 mínimo en esa sección.</p>
<p>Si migrar a Australia es tu objetivo y necesitas prepararte para el IELTS con foco en el puntaje específico que requieres, puedes <a href="/clases-de-ingles">agendar tu clase de diagnóstico de pago en WeLearn</a>. El plan se diseña para que cada sección alcance el umbral requerido.</p>
<p>Lee también: <a href="/blog/migrar-a-canada-requisitos-ielts-ingles">Migrar a Canadá desde Colombia: qué puntaje de IELTS necesitas</a> y <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS: guía práctica para hispanohablantes</a>.</p>
    `,
  },
  // ── Article 26 ──────────────────────────────────────────────────────────────
  {
    slug: 'goethe-zertifikat-guia-completa-colombia',
    title: 'Goethe-Zertifikat en Colombia: niveles, precios, centros y cómo prepararse',
    description:
      'Todo sobre el Goethe-Zertifikat en Colombia: qué mide cada nivel (A1 a C2), cuánto cuesta, dónde presentarlo y cómo prepararse desde cero.',
    metaTitle: 'Goethe-Zertifikat en Colombia: niveles y precios',
    metaDescription:
      'Qué mide cada nivel del Goethe, de A1 a C2, cuánto cuesta el examen en Colombia, dónde presentarlo y cómo prepararlo desde cero.',
    date: '2026-05-30',
    readTime: 8,
    category: 'Alemán',
    tags: ['Goethe', 'alemán', 'examen de alemán', 'Colombia', 'Goethe-Zertifikat'],
    body: `
<h2>¿Qué es el Goethe-Zertifikat?</h2>
<p>El Goethe-Zertifikat es la certificación oficial de alemán expedida por el <strong>Goethe-Institut</strong>, reconocida en más de 90 países para fines académicos, migratorios y laborales. En Colombia es el examen de referencia para quienes buscan trabajar en empresas alemanas, hacer una maestría en Alemania, Austria o Suiza, o tramitar la visa de trabajo germana.</p>
<p>Existen seis niveles alineados al Marco Común Europeo de Referencia (MCER):</p>
<table>
  <thead><tr><th>Nivel MCER</th><th>Certificado Goethe</th><th>Duración del examen</th></tr></thead>
  <tbody>
    <tr><td>A1</td><td>Goethe-Zertifikat A1: Start Deutsch 1</td><td>~75 min</td></tr>
    <tr><td>A2</td><td>Goethe-Zertifikat A2</td><td>~90 min</td></tr>
    <tr><td>B1</td><td>Goethe-Zertifikat B1</td><td>~185 min</td></tr>
    <tr><td>B2</td><td>Goethe-Zertifikat B2</td><td>~210 min</td></tr>
    <tr><td>C1</td><td>Goethe-Zertifikat C1</td><td>~265 min</td></tr>
    <tr><td>C2</td><td>Goethe-Zertifikat C2: Großes Deutsches Sprachdiplom</td><td>~290 min</td></tr>
  </tbody>
</table>

<h2>¿Cuánto cuesta el Goethe en Colombia?</h2>
<p>Los precios aproximados para 2026 en el Goethe-Institut Bogotá son:</p>
<ul>
  <li><strong>A1 – A2:</strong> entre $350.000 y $450.000 COP</li>
  <li><strong>B1:</strong> ~$550.000 COP</li>
  <li><strong>B2:</strong> ~$650.000 COP</li>
  <li><strong>C1 – C2:</strong> entre $700.000 y $900.000 COP</li>
</ul>
<p>El Goethe-Institut tiene sede principal en Bogotá. Para otras ciudades como Medellín, Cali o Bucaramanga, los exámenes suelen aplicarse a través de centros de examen aliados — consulta disponibilidad directamente en el Goethe-Institut Colombia.</p>

<h2>Estructura del examen por sección</h2>
<p>Independientemente del nivel, el Goethe-Zertifikat evalúa cuatro habilidades:</p>
<ul>
  <li><strong>Lesen (lectura):</strong> textos auténticos con preguntas de comprensión</li>
  <li><strong>Hören (escucha):</strong> audios con acentos regionales y contextos cotidianos</li>
  <li><strong>Schreiben (escritura):</strong> redacción formal o informal según el nivel</li>
  <li><strong>Sprechen (expresión oral):</strong> presentación y conversación en pares</li>
</ul>
<p>Para aprobar se requiere un mínimo de <strong>60% en cada sección</strong>. No se puede compensar un resultado bajo en una parte con una nota alta en otra. Esto hace que la preparación deba ser balanceada.</p>

<h2>Cuánto tiempo se tarda en prepararse</h2>
<p>El tiempo estimado depende del nivel objetivo:</p>
<ul>
  <li><strong>A1 desde cero:</strong> 3–5 meses con práctica constante</li>
  <li><strong>B1 desde A2:</strong> 6–9 meses</li>
  <li><strong>C1 desde B2:</strong> 9–18 meses</li>
</ul>
<p>El alemán tiene una curva de aprendizaje más pronunciada que el inglés para hispanohablantes, principalmente por los géneros gramaticales (der, die, das), la declinación de artículos y el orden de las palabras en oraciones subordinadas.</p>

<h2>Cómo prepararse efectivamente</h2>
<p>Las personas que aprueban el Goethe en el primer intento suelen compartir tres hábitos:</p>
<ol>
  <li><strong>Exposición diaria al alemán real:</strong> noticias en alemán simplificado (Deutsche Welle), series alemanas, podcasts.</li>
  <li><strong>Práctica de escritura con retroalimentación:</strong> el Schreiben es la sección donde más puntos se pierden sin corrección externa.</li>
  <li><strong>Simulacros con material oficial:</strong> el Goethe-Institut publica materiales de práctica gratuitos en su web para cada nivel.</li>
</ol>
<p>En WeLearn preparamos para todos los niveles del Goethe con tutores especializados en alemán. Si tu objetivo es el A1, B1 o C1, <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20prepararme%20para%20el%20Goethe-Zertifikat%20con%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> y diseñamos un plan de preparación a tu medida.</p>

<h2>¿Vale la pena el Goethe para conseguir trabajo en Alemania?</h2>
<p>Sí — pero con matices. Para la mayoría de visas de trabajo en Alemania (Fachkräfteeinwanderungsgesetz, la ley de inmigración de trabajadores calificados), el nivel mínimo recomendado es <strong>B1</strong> para ocupaciones con contacto con el público, y <strong>B2 o C1</strong> para trabajos en salud, educación o áreas reguladas. El certificado Goethe es la forma más reconocida de demostrar ese nivel.</p>
<p>Para enfermeras y médicos colombianos que quieren emigrar a Alemania, el B2 del Goethe es frecuentemente un requisito explícito de los estados federales (Bundesländer) para la homologación del título.</p>
<p>Lee también: <a href="/blog/ingles-para-enfermeras-colombianas">Inglés para enfermeras colombianas que quieren trabajar en el exterior</a>. Si también estás explorando certificaciones de otros idiomas: <a href="/blog/delf-dalf-guia-preparacion-colombianos">DELF y DALF (francés)</a>, <a href="/blog/cils-celi-certificacion-italiano-colombia">CILS y CELI (italiano)</a> y <a href="/blog/celpe-bras-que-es-como-prepararse">Celpe-Bras (portugués)</a>.</p>
    `,
  },

  // ── Article 27 ──────────────────────────────────────────────────────────────
  {
    slug: 'celpe-bras-que-es-como-prepararse',
    title: 'Celpe-Bras: qué es, requisitos y cómo prepararse desde Colombia',
    description:
      'Todo sobre el Celpe-Bras — el único certificado oficial de portugués brasileño reconocido para universidades, empleos y homologación de títulos en Brasil.',
    metaTitle: 'Celpe-Bras: qué es y cómo prepararse desde Colombia',
    metaDescription:
      'El único certificado oficial de portugués brasileño que valen universidades, empleos y homologaciones en Brasil. Requisitos y preparación.',
    date: '2026-05-30',
    readTime: 7,
    category: 'Portugués',
    tags: ['Celpe-Bras', 'portugués', 'Brasil', 'certificado', 'examen de portugués'],
    body: `
<h2>¿Qué es el Celpe-Bras?</h2>
<p>El <strong>Celpe-Bras</strong> (Certificado de Proficiência em Língua Portuguesa para Estrangeiros) es el único certificado oficial de portugués brasileño reconocido por el gobierno de Brasil. Lo emite el Ministerio de Educación (MEC) y es requisito obligatorio para:</p>
<ul>
  <li>Ingresar a programas de pregrado o posgrado en universidades públicas brasileñas (USP, UNICAMP, UFRJ, UFMG, entre otras)</li>
  <li>Ejercer profesiones reguladas en Brasil (medicina, odontología, enfermería, derecho) con títulos expedidos en el exterior</li>
  <li>Obtener la residencia permanente en algunas categorías migratorias</li>
  <li>Trabajar en empresas brasileñas que exigen certificación formal del idioma</li>
</ul>
<p>A diferencia de la mayoría de exámenes, el Celpe-Bras <strong>no tiene niveles fijos</strong> (A1, B2, etc.). En cambio, clasifica al candidato en cuatro categorías: <em>Intermediário</em>, <em>Intermediário Superior</em>, <em>Avançado</em> y <em>Avançado Superior</em>. La mayoría de universidades brasileñas exigen al menos Intermediário Superior.</p>

<h2>Estructura del examen</h2>
<p>El Celpe-Bras tiene dos partes:</p>

<h3>Parte Colectiva (escrita)</h3>
<p>Dura aproximadamente 3 horas. El candidato trabaja con materiales auténticos — videos, textos, audios — y debe producir textos en respuesta a tareas concretas. No hay preguntas de opción múltiple. Todo se evalúa mediante producción escrita real.</p>
<p>Las tareas son contextualizadas: pueden pedir redactar un correo electrónico formal, una reseña de producto, una respuesta a una convocatoria. El examinador evalúa adecuación comunicativa, no solo corrección gramatical.</p>

<h3>Parte Individual (oral)</h3>
<p>Entrevista de 20 minutos con un examinador certificado. Se desarrolla a partir de temas presentados mediante fotos, recortes de noticias o videos. Se evalúa la capacidad de conversar en situaciones reales, argumentar y negociar significados.</p>

<h2>¿Dónde se presenta en Colombia?</h2>
<p>El Celpe-Bras se aplica dos veces al año (generalmente en abril–mayo y octubre–noviembre) en centros autorizados. En Colombia, los centros habilitados habitualmente incluyen instituciones en Bogotá, Medellín y ocasionalmente otras ciudades. El calendario y la lista de centros vigentes se publican en el sitio oficial del INEP (inep.gov.br).</p>
<p>La inscripción suele abrirse con 6–8 semanas de anticipación. El costo es relativamente accesible (aproximadamente 100–150 USD según el periodo).</p>

<h2>Cómo prepararse para el Celpe-Bras</h2>
<p>El Celpe-Bras es exigente no porque evalúe gramática compleja, sino porque exige <strong>uso real y autónomo del portugués</strong>. Estas son las estrategias que funcionan:</p>
<ol>
  <li><strong>Inmersión con contenido auténtico:</strong> noticias del G1, Folha de S.Paulo, Rádio Nacional, podcasts brasileños. No contenido para aprendices — contenido real.</li>
  <li><strong>Práctica de escritura contextualizada:</strong> escribe textos reales (correos, opiniones, reseñas) y pide retroalimentación a un tutor o hablante nativo.</li>
  <li><strong>Preparación oral activa:</strong> grábate hablando sobre temas de actualidad; analiza tu pronunciación, fluidez y variedad léxica.</li>
  <li><strong>Materiales de práctica oficiales:</strong> el INEP publica exámenes anteriores en su web de forma gratuita — son el mejor recurso disponible.</li>
</ol>
<p>El tiempo de preparación varía: desde un nivel inicial (A2 de español puede adaptarse más rápido por la similitud entre los idiomas), típicamente 6–12 meses son suficientes para alcanzar Intermediário Superior con práctica constante.</p>

<h2>Celpe-Bras vs otros certificados de portugués</h2>
<p>Existen otros certificados (CAPLE de Portugal, DEPLE), pero el Celpe-Bras es el único reconocido en Brasil para los propósitos más comunes (universidades, homologaciones). Si tu objetivo es estudiar o trabajar en Portugal, el CAPLE puede ser más relevante. Si es Brasil, el Celpe-Bras es el estándar.</p>
<p>En WeLearn preparamos para el Celpe-Bras con enfoque en producción real: escritura, conversación y materiales auténticos. Visita nuestra <a href="/clases-de-portugues">página de clases de portugués</a>, <a href="/precios">consulta nuestros planes</a> o <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20prepararme%20para%20el%20Celpe-Bras%20con%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/delf-dalf-guia-preparacion-colombianos">DELF y DALF: la guía de preparación para colombianos</a>, <a href="/blog/goethe-zertifikat-guia-completa-colombia">Goethe-Zertifikat: guía completa para colombianos</a> y <a href="/blog/cils-celi-certificacion-italiano-colombia">CILS y CELI: certifica tu italiano desde Colombia</a>.</p>
    `,
  },

  // ── Article 28 ──────────────────────────────────────────────────────────────
  {
    slug: 'como-aprender-un-idioma-mas-rapido',
    title: 'Cómo aprender un idioma más rápido: lo que dice la ciencia (y lo que no funciona)',
    description:
      'La neurociencia del aprendizaje de idiomas explicada sin tecnicismos: qué hace que tu cerebro retenga vocabulario, por qué la gramática aislada no sirve y cómo estructurar tu práctica diaria.',
    metaTitle: 'Cómo aprender un idioma más rápido, según la ciencia',
    metaDescription:
      'Qué hace que el cerebro retenga vocabulario, por qué la gramática aislada no sirve y cómo ordenar la práctica diaria para avanzar.',
    date: '2026-05-30',
    readTime: 10,
    category: 'Método',
    tags: ['aprender idiomas', 'método de aprendizaje', 'neurociencia', 'vocabulario', 'lenguas'],
    body: `
<h2>Por qué la mayoría aprende lento (y se frustra)</h2>
<p>El modelo tradicional de aprendizaje de idiomas — estudiar vocabulario en listas, memorizar conjugaciones verbales, hacer ejercicios de gramática aislados — contradice cómo funciona el cerebro. No es ineficaz por accidente: fue diseñado para evaluar conocimiento lingüístico en exámenes escritos, no para desarrollar la capacidad de comunicarse.</p>
<p>El resultado es que millones de personas estudian inglés o cualquier otro idioma durante años, superan exámenes de gramática y aun así no pueden mantener una conversación simple. ¿Qué falla?</p>

<h2>Cómo aprende el cerebro una lengua nueva</h2>
<p>La adquisición de idiomas depende de tres mecanismos principales:</p>

<h3>1. Memoria implícita vs. explícita</h3>
<p>La gramática aprendida conscientemente (memoria explícita) es lenta: requiere esfuerzo mental activo para recuperarse. El idioma fluido usa la memoria implícita: patrones automatizados que se activan sin esfuerzo. La automatización ocurre por exposición repetida en contexto, no por memorizar reglas.</p>
<p>Ejemplo: un niño anglófono nunca "aprende" que los adjetivos van antes del sustantivo — lo internaliza por exposición masiva. Si estudias inglés como adulto aprendiendo la regla "adjective + noun", tarde o temprano lo automatizas — pero solo si practicas con suficiente volumen de input y output reales.</p>

<h3>2. Input comprensible (i+1)</h3>
<p>El lingüista Stephen Krashen formuló la hipótesis del input comprensible: aprendemos mejor cuando el material que consumimos es levemente más difícil que nuestro nivel actual (i+1). Material demasiado fácil no aporta nada nuevo. Material demasiado difícil activa el filtro de ansiedad y bloquea la adquisición.</p>
<p>En términos prácticos: si tu nivel es A2, escuchar conversaciones de nivel C1 en inglés nativo será frustrante e ineficaz. Mejor un podcast diseñado para B1 o una serie con subtítulos en inglés. La incomodidad productiva es la que está justo en el límite superior de tu capacidad.</p>

<h3>3. El ciclo adquisición–producción</h3>
<p>La exposición (input) crea representaciones mentales del idioma. La producción (output) — hablar y escribir — fuerza al cerebro a activar esas representaciones, identificar brechas y buscar formas de cerrarlas. Sin output, el idioma queda como reconocimiento pasivo pero no como habilidad activa.</p>

<h2>Qué sí acelera el aprendizaje</h2>

<h3>Exposición diaria mínima de 30 minutos</h3>
<p>La consistencia supera la intensidad. 30 minutos diarios durante 6 meses son más efectivos que 3 horas cada sábado. El cerebro consolida el aprendizaje durante el sueño (consolidación de memoria). Sin exposición diaria, el ritmo de olvido supera al de adquisición.</p>

<h3>Aprendizaje de vocabulario en contexto</h3>
<p>Las palabras aprendidas aisladamente se olvidan. Las palabras aprendidas en contexto narrativo (en una historia, en una conversación, en una película) se anclan a redes semánticas que facilitan la recuperación. Estudia vocabulario a través de contenido, no de listas.</p>

<h3>Retroalimentación correctiva</h3>
<p>El output sin retroalimentación puede fosilizar errores. La corrección de un tutor — especialmente cuando se hace en contexto y no de forma descontextualizada — activa el proceso de noticing: el momento en que el aprendiz se da cuenta de que su producción difiere del estándar nativo y actualiza su gramática interna.</p>

<h3>Espacio entre sesiones (repaso espaciado)</h3>
<p>El repaso espaciado (spaced repetition) explota la curva del olvido: repasar material justo antes de olvidarlo fortalece la retención mucho más que repasarlo cuando todavía está fresco. Herramientas como Anki implementan este principio algorítmicamente, pero cualquier sistema que espacíe los repasos progresivamente es mejor que no espaciar nada.</p>

<h2>Qué NO funciona (aunque se sienta productivo)</h2>
<ul>
  <li><strong>Traducir mentalmente:</strong> traducir cada frase de tu idioma nativo al idioma objetivo usa rutas cognitivas lentas. El objetivo es pensar directamente en el idioma nuevo.</li>
  <li><strong>Memorizar gramática sin producción:</strong> saber la regla no equivale a poder usarla fluidamente.</li>
  <li><strong>Apps gamificadas sin profundidad:</strong> Duolingo puede ser útil para el primer mes, pero su formato de microinteracciones no desarrolla fluidez real a niveles intermedios o avanzados.</li>
  <li><strong>Estudiar sin exponerse a idioma nativo:</strong> si solo escuchas a tu profesor hablar el idioma, tu input es limitado. El idioma real vive en películas, podcasts, libros, conversaciones.</li>
</ul>

<h2>El método de los 11 pasos de WeLearn</h2>
<p>En WeLearn diseñamos cada sesión diaria integrando estos principios: activación contextual, input comprensible graduado, producción guiada y repaso espaciado acumulativo. Cada día de aprendizaje combina los mecanismos de adquisición más eficientes de manera que se complementan, no que se repiten.</p>
<p>Si quieres aprender cómo funciona el método en detalle, <a href="/metodo">visita la página del método WeLearn</a>. Si quieres empezar a aplicarlo a tu idioma objetivo, <a href="/precios">revisa nuestros planes</a>.</p>
<p>Lee también: <a href="/blog/aprender-idiomas-con-series-y-peliculas">Aprender idiomas con series y películas: cómo hacerlo bien</a> y <a href="/blog/como-mejorar-el-ingles-hablado">Por qué te bloqueas al hablar inglés y cómo superarlo</a>.</p>
    `,
  },

  // ── Article 29 ──────────────────────────────────────────────────────────────
  {
    slug: 'ielts-writing-task-1-como-describir-graficas',
    title: 'IELTS Writing Task 1: cómo describir gráficas y alcanzar Band 7',
    description:
      'Guía completa del IELTS Academic Writing Task 1: cómo estructurar la respuesta, qué vocabulario usar para cada tipo de gráfica y los errores que bajan el puntaje.',
    metaTitle: 'IELTS Writing Task 1: describir gráficas para Band 7',
    metaDescription:
      'Cómo estructurar la respuesta, qué vocabulario usar en cada tipo de gráfica y los errores que hunden el puntaje del Academic Task 1.',
    date: '2026-05-30',
    readTime: 9,
    category: 'IELTS',
    tags: ['IELTS', 'writing', 'Task 1', 'gráficas', 'Band 7', 'inglés'],
    body: `
<h2>Por qué el Task 1 parece fácil pero no lo es</h2>
<p>El IELTS Academic Writing Task 1 pide describir una gráfica — un bar chart, un line graph, una tabla, un pie chart o un diagrama de proceso. La mayoría de candidatos subestima esta tarea porque "solo hay que describir lo que ves". El problema: los examinadores no buscan una lista de datos. Buscan análisis, organización y precisión lingüística.</p>
<p>El Task 1 vale el 33% del puntaje total de Writing. Un Band 5 en Task 1 puede arrastrarte a un Band 6 overall aunque hayas escrito un Task 2 excelente.</p>

<h2>Qué evalúa el examinador</h2>
<p>Cuatro criterios con el mismo peso:</p>
<ul>
  <li><strong>Task Achievement:</strong> ¿respondiste la tarea correctamente? ¿incluiste las tendencias más importantes? ¿seleccionaste datos relevantes y los presentaste con precisión?</li>
  <li><strong>Coherence and Cohesion:</strong> ¿la respuesta fluye lógicamente? ¿usas conectores correctamente?</li>
  <li><strong>Lexical Resource:</strong> variedad y precisión del vocabulario</li>
  <li><strong>Grammatical Range and Accuracy:</strong> variedad de estructuras gramaticales sin errores frecuentes</li>
</ul>

<h2>Estructura Band 7 para el Task 1</h2>
<p>Una respuesta de Band 7+ sigue esta estructura en 150–180 palabras:</p>

<h3>Párrafo 1: Introducción (2–3 oraciones)</h3>
<p>Parafrasea el enunciado de la gráfica (nunca lo copies). Menciona qué tipo de gráfica es, qué mide y en qué periodo.</p>
<p><em>Ejemplo:</em> "The bar chart illustrates the percentage of adults in four countries who engaged in regular physical activity between 2010 and 2020."</p>

<h3>Párrafo 2: Vista general / Overview (2–3 oraciones)</h3>
<p>Este es el párrafo más importante para el Task Achievement. Describe las tendencias más destacadas SIN citar números específicos. ¿Qué categoría fue mayor? ¿Qué tendencia predomina? ¿Hay alguna excepción notable?</p>
<p><em>Ejemplo:</em> "Overall, physical activity rates were considerably higher in Australia than in other countries throughout the period, while Japan consistently recorded the lowest figures."</p>

<h3>Párrafos 3–4: Detalles con datos</h3>
<p>Ahora sí incluye números específicos, comparaciones y cambios relativos. Agrupa categorías relacionadas — no vayas dato por dato en orden cronológico (ese es el error más común).</p>

<h2>Vocabulario clave por tipo de gráfica</h2>

<h3>Para line graphs y cambios en el tiempo</h3>
<ul>
  <li>Subidas: rose, increased, climbed, surged, jumped</li>
  <li>Bajadas: fell, declined, dropped, decreased, plummeted</li>
  <li>Estabilidad: remained stable/constant, levelled off, plateaued</li>
  <li>Magnitud: slightly, gradually, sharply, dramatically, significantly</li>
</ul>

<h3>Para bar charts y comparaciones</h3>
<ul>
  <li>Comparaciones: compared to, in contrast to, whereas, while</li>
  <li>Superioridad: accounted for more than, exceeded, was higher than</li>
  <li>Aproximaciones: approximately, roughly, just over/under</li>
</ul>

<h3>Para pie charts</h3>
<ul>
  <li>Proporciones: accounted for, represented, constituted, made up</li>
  <li>Fracciones: just over a third, nearly half, a quarter of</li>
</ul>

<h2>Los 4 errores que bajan del Band 6</h2>
<ol>
  <li><strong>Copiar el enunciado:</strong> los examinadores lo identifican automáticamente y no puntúa para Lexical Resource.</li>
  <li><strong>No incluir Overview:</strong> sin párrafo de tendencias generales, el Task Achievement no puede superar Band 5.</li>
  <li><strong>Listar datos sin análisis:</strong> "In 2010 it was 30%. In 2015 it was 35%. In 2020 it was 42%." — esto es descripción mecánica, no análisis.</li>
  <li><strong>Inventar tendencias:</strong> solo describe lo que muestra la gráfica. Nunca expliques por qué ocurrió algo (eso es tarea del Task 2).</li>
</ol>

<h2>¿Cuánto tiempo dedicar al Task 1?</h2>
<p>El IELTS Academic Writing da 60 minutos para ambas tareas. La distribución recomendada: <strong>20 minutos para Task 1</strong> y 40 para Task 2, que puntúa el doble. Practicar hasta escribir 150 palabras precisas en 20 minutos requiere al menos 4–6 semanas de práctica específica.</p>
<p>Lee también nuestra guía sobre <a href="/blog/ielts-writing-task-2-como-mejorar-el-band">IELTS Writing Task 2: cómo mejorar el Band</a>.</p>
<p>Si quieres retroalimentación real de un tutor sobre tus respuestas del Task 1, en WeLearn ofrecemos correcciones escritas detalladas. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20el%20IELTS%20Writing%20Task%201%20con%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>.</p>
    `,
  },

  // ── Article 30 ──────────────────────────────────────────────────────────────
  {
    slug: 'delf-dalf-guia-preparacion-colombianos',
    title: 'DELF y DALF: la guía completa para colombianos que quieren certificar su francés',
    description:
      'Todo sobre el DELF y el DALF en Colombia: diferencias entre los niveles, dónde presentarlo, cuánto cuesta y cómo prepararse para aprobarlo en el primer intento.',
    metaTitle: 'DELF y DALF: guía para certificar tu francés',
    metaDescription:
      'Diferencias entre niveles, dónde presentarlo en Colombia, cuánto cuesta y cómo prepararse para aprobarlo en el primer intento.',
    date: '2026-05-30',
    readTime: 8,
    category: 'Francés',
    tags: ['DELF', 'DALF', 'francés', 'certificado de francés', 'Colombia', 'examen de francés'],
    body: `
<h2>¿Qué son el DELF y el DALF?</h2>
<p>El <strong>DELF</strong> (Diplôme d'Études en Langue Française) y el <strong>DALF</strong> (Diplôme Approfondi de Langue Française) son las certificaciones oficiales de francés expedidas por el Ministerio de Educación de Francia. A diferencia de otros exámenes, las certificaciones DELF/DALF son <strong>permanentes</strong>: no tienen fecha de vencimiento, por lo que solo se presentan una vez por nivel.</p>

<table>
  <thead><tr><th>Examen</th><th>Nivel MCER</th><th>¿Para qué sirve?</th></tr></thead>
  <tbody>
    <tr><td>DELF A1</td><td>A1</td><td>Demostrar conocimientos básicos; visa de estudio en Francia</td></tr>
    <tr><td>DELF A2</td><td>A2</td><td>Integración escolar en países francófonos</td></tr>
    <tr><td>DELF B1</td><td>B1</td><td>Requisito de algunas universidades; ciudadanía francesa</td></tr>
    <tr><td>DELF B2</td><td>B2</td><td>Acceso a universidades francesas; empleos en empresas francófonas</td></tr>
    <tr><td>DALF C1</td><td>C1</td><td>Programas de posgrado; profesiones reguladas en Francia</td></tr>
    <tr><td>DALF C2</td><td>C2</td><td>Dominio nativo; docencia del francés; carreras académicas</td></tr>
  </tbody>
</table>

<h2>¿Dónde presentarlo en Colombia?</h2>
<p>El DELF/DALF se presenta en Colombia a través del <strong>Institut Français de Colombie</strong> (sedes en Bogotá, Medellín, Cali, Cartagena y Barranquilla) y en centros de examen aliados (alianzas francesas). Los exámenes se aplican varias veces al año — generalmente en marzo, junio y octubre.</p>
<p>El costo aproximado en 2026 oscila entre <strong>$300.000 y $700.000 COP</strong> según el nivel, con descuentos para menores de 18 años en algunos centros.</p>

<h2>Estructura del examen</h2>
<p>Todos los niveles evalúan cuatro competencias:</p>
<ul>
  <li><strong>Compréhension de l'oral (CO):</strong> comprensión auditiva — grabaciones de conversaciones, anuncios, entrevistas</li>
  <li><strong>Compréhension des écrits (CE):</strong> comprensión lectora — textos de periódicos, anuncios, correos</li>
  <li><strong>Production écrite (PE):</strong> producción escrita — cartas, correos, artículos de opinión según el nivel</li>
  <li><strong>Production orale (PO):</strong> producción oral — monólogo, interacción, debate (según nivel)</li>
</ul>
<p>Para aprobar se requiere un mínimo del <strong>50% de la nota máxima en cada competencia</strong> y un total de al menos 50 sobre 100. No se puede compensar una competencia reprobada con otra aprobada.</p>

<h2>¿Cuánto tiempo de preparación necesitas?</h2>
<p>Si ya tienes una base de español sólida, la similitud léxica entre el español y el francés acelera el aprendizaje, especialmente en comprensión lectora. Tiempos estimados:</p>
<ul>
  <li><strong>A2 desde A1:</strong> 3–4 meses</li>
  <li><strong>B1 desde A2:</strong> 5–7 meses</li>
  <li><strong>B2 desde B1:</strong> 8–12 meses</li>
  <li><strong>C1 desde B2:</strong> 12–18 meses</li>
</ul>

<h2>Estrategias de preparación por competencia</h2>

<h3>Compréhension de l'oral</h3>
<p>Exponte a francés auténtico: RFI (Radio France Internationale) tiene servicio en francés simplificado para aprendices. Podcasts como "Français avec Pierre" o "InnerFrench" (nivel B1+) son muy efectivos.</p>

<h3>Production écrite</h3>
<p>El error más frecuente es no conocer los géneros textuales que pide el examen. Para B2 y C1, practica argumentación formal: tesis, antítesis, síntesis. Para A2 y B1, cartas formales e informales con las fórmulas de saludo y cierre correctas.</p>

<h3>Production orale</h3>
<p>El componente oral asusta a muchos candidatos. La clave: practicar regularmente con retroalimentación. Memorizar monólogos no funciona — los examinadores hacen preguntas adicionales y el monólogo memorizado no prepara para eso.</p>

<h2>¿Para qué sirve el DELF B2 específicamente?</h2>
<p>El DELF B2 es el nivel más solicitado en Colombia porque:</p>
<ul>
  <li>Muchas universidades francesas (École Normale Supérieure, Sciences Po, universidades regionales) lo aceptan como prueba de idioma para admisión</li>
  <li>El programa de becas del gobierno francés (Eiffel) lo exige en varios perfiles</li>
  <li>Algunas empresas multinacionales francesas en Colombia (Total, BNP Paribas, Renault) lo valoran para perfiles bilingües</li>
</ul>
<p>En WeLearn preparamos para todos los niveles del DELF con material actualizado y práctica de producción oral y escrita con retroalimentación real. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20prepararme%20para%20el%20DELF%20con%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> para empezar con una diagnóstico de pago.</p>
<p>Lee también: <a href="/blog/goethe-zertifikat-guia-completa-colombia">Goethe-Zertifikat: guía completa para colombianos</a>, <a href="/blog/celpe-bras-que-es-como-prepararse">Celpe-Bras: qué es y cómo prepararse desde Colombia</a> y <a href="/blog/cils-celi-certificacion-italiano-colombia">CILS y CELI: certifica tu italiano desde Colombia</a>.</p>
    `,
  },
  // ── Article 31 ─────────────────────────────────────────────────────────────
  {
    slug: 'ielts-listening-errores-comunes',
    title: 'IELTS Listening: los 7 errores más comunes y cómo evitarlos',
    description: 'La sección de Listening es la que más puntos regala en IELTS — si sabes evitar las trampas. Aquí los 7 errores que bajan tu puntaje y cómo corregirlos.',
    date: '2026-05-30',
    readTime: 7,
    category: 'IELTS',
    tags: ['IELTS', 'Listening', 'preparación IELTS', 'inglés', 'exámenes internacionales'],
    body: `
<h2>Por qué el Listening parece fácil — y no lo es</h2>
<p>El IELTS Listening es la sección con el puntaje promedio más alto entre candidatos hispanohablantes, pero también la que más estudiantes subestiman. Escuchan el audio una vez, sin pausa, y las preguntas tienen trampas diseñadas específicamente para quien no conoce el formato.</p>
<p>Con la estructura correcta, Band 8 en Listening es alcanzable en pocas semanas. Sin estrategia, incluso estudiantes con buen inglés se quedan en Band 6.</p>

<h2>Error 1: No leer las preguntas antes de escuchar</h2>
<p>Tienes 30-45 segundos antes de cada sección para leer las preguntas. El 90 % de los candidatos los desperdicia esperando que empiece el audio. Ese tiempo es oro: anticipa el tipo de información que necesitas (un número, un nombre, un lugar) y subráyalo en la pregunta.</p>
<p><strong>Corrección:</strong> durante el audio, escucha buscando respuestas específicas. No intentes entender todo; busca la respuesta a cada pregunta en orden.</p>

<h2>Error 2: Escribir exactamente lo que escuchas sin verificar spelling</h2>
<p>El IELTS penaliza errores de ortografía, incluso si la respuesta es correcta conceptualmente. "Recieve" en vez de "receive" o "accomodation" en vez de "accommodation" cuestan puntos reales.</p>
<p><strong>Corrección:</strong> estudia vocabulario de spelling frecuente en IELTS Listening: nombres propios (Geoffrey, Katherine), palabras de booking y turismo (accommodation, reservation, departure), y números de código (A-14-C vs A40C). El examen dicta lentamente nombres complicados — escúchalos con atención total.</p>

<h2>Error 3: Perder el hilo después de un error</h2>
<p>Una respuesta que no encontraste puede hacerte perder 2 o 3 más. Muchos candidatos se quedan "atascados" en una pregunta que ya pasó mientras el audio sigue avanzando.</p>
<p><strong>Corrección:</strong> si no escuchaste una respuesta, márcala con un signo de interrogación y avanza inmediatamente a la siguiente pregunta. Al final del audio tienes tiempo para completar las respuestas que dejaste en blanco.</p>

<h2>Error 4: No reconocer las distractor words</h2>
<p>El IELTS Listening usa distractor words a propósito: el hablante menciona una opción y luego la contradice o cambia. Ejemplo: "The meeting is on Tuesday — actually, let me check… it's on Thursday." Si marcaste "Tuesday", perdiste.</p>
<p><strong>Corrección:</strong> cuando escuches información que parece respuesta, espera un segundo. Si el hablante añade "actually", "but", "I mean", "sorry" o "let me correct that", la información va a cambiar. Escucha hasta el final del pensamiento.</p>

<h2>Error 5: No familiarizarse con los acentos</h2>
<p>El IELTS usa acentos británico, australiano, americano, neozelandés e incluso indio o sudafricano en sus audios. Si solo has escuchado inglés americano estándar, el acento australiano puede confundirte al inicio.</p>
<p><strong>Corrección:</strong> practica con BBC Radio, Australian Broadcasting Corporation (ABC) y podcasts de acceso libre. Dos semanas de exposición diversificada hacen una diferencia visible.</p>

<h2>Error 6: Ignorar el Section 4 (el más difícil)</h2>
<p>La Sección 4 es un monólogo académico — una conferencia o charla universitaria — sin diálogo ni conversación. Es la más difícil porque no hay pausas naturales y el vocabulario es académico especializado. Muchos candidatos se preparan con las Secciones 1-3 y se llevan una sorpresa al final.</p>
<p><strong>Corrección:</strong> practica Sección 4 con grabaciones de TED-Ed, conferencias de Cambridge o University of Oxford Open Learning. Acostúmbrate al ritmo de un monólogo académico de 5-6 minutos sin interrupciones.</p>

<h2>Error 7: No repasar las respuestas en los 10 minutos finales</h2>
<p>Al terminar el audio, tienes 10 minutos para pasar las respuestas al formulario de respuesta. Muchos candidatos copian mecánicamente sin revisar. Este tiempo es para verificar spelling, asegurarte de que las respuestas tienen sentido gramatical (la pregunta dice "the meeting was ___"; no puedes poner un adverbio), y corregir respuestas que dudaste.</p>

<h2>Cómo practicar IELTS Listening efectivamente</h2>
<p>En WeLearn trabajamos el Listening con simulacros cronometrados en condiciones reales, análisis de errores post-test y práctica de distractor recognition. Si quieres prepararte con acompañamiento real, <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20prepararme%20para%20el%20IELTS%20Listening%20con%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/ielts-reading-estrategias-para-band-7">IELTS Reading: estrategias para alcanzar Band 7</a>, <a href="/blog/ielts-speaking-como-preparar-las-3-partes">IELTS Speaking: cómo preparar las 3 partes</a> y <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS: guía completa de preparación</a>.</p>
    `,
  },

  // ── Article 32 ─────────────────────────────────────────────────────────────
  {
    slug: 'cuanto-cuesta-aprender-ingles-colombia-2026',
    title: '¿Cuánto cuesta aprender inglés en Colombia en 2026? (Guía de precios real)',
    description: 'Comparativa honesta de precios para aprender inglés en Colombia: academias presenciales, apps, clases online y el costo-beneficio real de cada opción.',
    metaTitle: 'Cuánto cuesta aprender inglés en Colombia en 2026',
    metaDescription:
      'Comparativa honesta de precios en Colombia: academias presenciales, apps, clases online y el costo-beneficio real de cada opción.',
    date: '2026-05-30',
    readTime: 8,
    category: 'Método',
    tags: ['aprender inglés', 'Colombia', 'clases online', 'precios', 'costo'],
    body: `
<h2>El problema con los precios del inglés en Colombia</h2>
<p>La oferta de inglés en Colombia va desde $0 (Duolingo) hasta más de $3.000.000 COP al mes en academias premium. La diferencia en resultado real entre esas opciones no es proporcional al precio. Este artículo es una guía honesta para que decidas dónde invertir según tu objetivo real.</p>

<h2>Opción 1: Apps gratuitas (Duolingo, Babbel)</h2>
<p><strong>Costo:</strong> $0 – $50.000 COP/mes (versión premium)</p>
<p><strong>Para quién:</strong> alguien que quiere exposición básica al idioma como complemento, o que empieza desde cero con vocabulario simple.</p>
<p><strong>Limitación crítica:</strong> las apps no desarrollan Speaking real ni Writing académico. Son buenas para vocabulario pasivo pero no preparan para ningún examen ni para conversación real. Un estudiante que solo usa Duolingo un año sigue sin poder sostener una conversación de trabajo.</p>

<h2>Opción 2: Academias presenciales masivas</h2>
<p><strong>Costo:</strong> $250.000 – $600.000 COP/mes (British Council, Centro Colombo Americano, Berlitz)</p>
<p><strong>Para quién:</strong> quienes prefieren el entorno presencial y tienen horario fijo disponible.</p>
<p><strong>Limitación crítica:</strong> grupos de 15-25 estudiantes. El tiempo de speaking real por estudiante por clase es de 3-5 minutos. Ciclos de 6 meses con poco avance medible. Los programas completos pueden tomar 3-4 años y costar $15-25 millones COP en total.</p>

<h2>Opción 3: Plataformas de clases online masivas</h2>
<p><strong>Costo:</strong> $80.000 – $250.000 COP/mes (Open English, Rosetta Stone, Preply con tutores básicos)</p>
<p><strong>Para quién:</strong> quienes tienen horario flexible y buscan practicar conversación con diferentes personas.</p>
<p><strong>Limitación crítica:</strong> los tutores no son necesariamente profesores certificados. La calidad varía enormemente. Sin un currículo estructurado, el progreso es irregular. No hay preparación específica para exámenes.</p>

<h2>Opción 4: Clases con tutor especializado</h2>
<p><strong>Costo:</strong> $60.000 – $180.000 COP/hora (tutores particulares) | $45.000 – $90.000 COP/hora (academias y plataformas, normalmente con descuento por volumen)</p>
<p><strong>Para quién:</strong> quienes tienen un objetivo específico (IELTS, trabajo, migración) y quieren progreso medible.</p>
<p><strong>Ventaja real:</strong> tiempo de práctica 100 % sobre el estudiante. Un tutor especializado puede llevar a alguien de B1 a B2 en 3-4 meses con 3 horas semanales. La inversión total suele ser menor que una academia masiva con mejores resultados.</p>

<h2>Opción 5: Preparación para exámenes (IELTS/TOEFL)</h2>
<p><strong>Costo:</strong> $400.000 – $1.500.000 COP (cursos de 8-16 semanas)</p>
<p><strong>Para quién:</strong> quienes necesitan un puntaje específico para visa, universidad o trabajo.</p>
<p><strong>Importante:</strong> la preparación para exámenes no es lo mismo que "aprender inglés". Requiere conocer el formato, las estrategias por sección y práctica con material oficial. Un estudiante con B2 puede obtener Band 6 o Band 7.5 dependiendo de su preparación específica para el examen.</p>

<h2>El verdadero costo: tiempo vs dinero</h2>
<p>El inglés no es un gasto puntual; es una inversión de tiempo. La pregunta no es "¿cuánto cuesta?" sino "¿cuánto tiempo tengo y cuál es mi objetivo?":</p>
<ul>
  <li><strong>Objetivo laboral básico (B1):</strong> 6-9 meses con 5-7h semanales de práctica real</li>
  <li><strong>IELTS Band 6.5:</strong> 3-6 meses de preparación específica desde B2</li>
  <li><strong>Inglés para multinacional (B2-C1):</strong> 12-18 meses con práctica intensiva</li>
</ul>

<h2>¿Qué ofrece WeLearn?</h2>
<p>En WeLearn ofrecemos clases guiadas por tutores con precios decrecientes por volumen de horas, preparación para IELTS y TOEFL con seguimiento real, y plataforma de simulacros gratuita. Si quieres saber qué plan es mejor para ti, <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20saber%20cu%C3%A1nto%20cuesta%20aprender%20ingl%C3%A9s%20con%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> y te damos una recomendación sin compromiso.</p>
<p>Lee también: <a href="/blog/clases-de-ingles-online-colombia">Clases de inglés online en Colombia: guía 2026</a>, <a href="/blog/niveles-de-ingles-a1-a2-b1-b2-c1-c2">Niveles de inglés A1–C2: qué significa cada uno y para qué sirve</a> y <a href="/blog/cuanto-cuesta-aprender-coreano-colombia-2026">¿Cuánto cuesta aprender coreano en Colombia en 2026?</a>.</p>
    `,
  },

  // ── Article 33 ─────────────────────────────────────────────────────────────
  {
    slug: 'topik-ii-como-subir-de-nivel',
    title: 'TOPIK II: cómo pasar del nivel 2 al nivel 4 en coreano',
    description: 'Si ya tienes TOPIK I nivel 2, el siguiente paso es TOPIK II. Aquí la diferencia real entre los niveles, los temas más difíciles y el plan de estudio para subir.',
    metaTitle: 'TOPIK II: cómo pasar del nivel 2 al nivel 4',
    metaDescription:
      'La diferencia real entre los niveles del TOPIK II, los temas donde más gente se atasca y el plan de estudio para subir.',
    date: '2026-05-30',
    readTime: 9,
    category: 'Coreano',
    tags: ['TOPIK', 'TOPIK II', 'coreano', 'examen coreano', 'nivel intermedio'],
    body: `
<h2>¿Qué es el TOPIK II y cuándo tomarlo?</h2>
<p>El TOPIK (Test of Proficiency in Korean) tiene dos partes: TOPIK I cubre los niveles 1 y 2 (básico), y TOPIK II cubre los niveles 3, 4, 5 y 6 (intermedio a avanzado). Si ya pasaste TOPIK I con nivel 2 o tienes estudios equivalentes, el TOPIK II es tu siguiente meta.</p>
<p>El TOPIK II es requisito para:</p>
<ul>
  <li>Estudiar en universidades coreanas (nivel 3-4 para pregrado, nivel 5-6 para posgrado)</li>
  <li>Visas de trabajo en Corea del Sur (E7, F visas)</li>
  <li>Becas GKS (Government Scholarship) del gobierno coreano</li>
  <li>Naturalización como ciudadano coreano (nivel 4+)</li>
</ul>

<h2>La diferencia real entre TOPIK I y TOPIK II</h2>
<p>El salto de TOPIK I nivel 2 a TOPIK II nivel 3 es uno de los más difíciles en el aprendizaje del coreano. No es solo vocabulario adicional: cambia el tipo de razonamiento que requiere el examen.</p>
<ul>
  <li><strong>TOPIK I:</strong> situaciones cotidianas (pedir comida, presentarse, comprar). Gramática básica. Vocabulario de ~1500-2000 palabras.</li>
  <li><strong>TOPIK II nivel 3-4:</strong> textos más abstractos (noticias simples, cartas formales). Expresiones idiomáticas. Vocabulario de ~3000-6000 palabras. Escritura (쓰기) requerida.</li>
  <li><strong>TOPIK II nivel 5-6:</strong> textos académicos y literarios. Vocabulario ≥ 8000 palabras. Essays de 200-300 caracteres con argumentos elaborados.</li>
</ul>

<h2>Las secciones del TOPIK II</h2>
<p>El TOPIK II tiene tres secciones:</p>
<ol>
  <li><strong>듣기 (Listening) — 60 preguntas, 110 puntos</strong>: diálogos, noticias, conferencias.</li>
  <li><strong>읽기 (Reading) — 50 preguntas, 110 puntos</strong>: textos de noticias, anuncios, artículos académicos simples.</li>
  <li><strong>쓰기 (Writing) — 4 preguntas, 100 puntos</strong>: completar oraciones (문장 완성), email formal (중급 작문), y dos essays de opción en los niveles altos. Es la sección más difícil para hispanohablantes porque requiere producción activa.</li>
</ol>
<p>Los niveles se asignan según el puntaje total:</p>
<ul>
  <li>Nivel 3: 120-149 puntos</li>
  <li>Nivel 4: 150-189 puntos</li>
  <li>Nivel 5: 190-229 puntos</li>
  <li>Nivel 6: 230-300 puntos</li>
</ul>

<h2>Los cuellos de botella para hispanohablantes</h2>
<h3>1. La sección de Escritura (쓰기)</h3>
<p>Es la sección donde más puntos se pierden. El TOPIK II requiere escribir en coreano formal (문어체), no en el coreano conversacional que aprendiste al inicio. La diferencia es significativa: 저는 대학생입니다 (formal) vs 나는 대학생이야 (informal). Los textos de nivel 3-4 deben usar terminaciones formales en todo momento.</p>

<h3>2. El vocabulario de noticias y economía</h3>
<p>El Reading de nivel 4 incluye textos de periódicos coreanos. Palabras como 경제 성장 (crecimiento económico), 환율 (tipo de cambio) o 대기업 (chaebol/gran empresa) aparecen frecuentemente. Sin vocabulario temático, es casi imposible inferir el significado.</p>

<h3>3. Las expresiones gramaticales complejas</h3>
<p>TOPIK II usa patrones gramaticales de nivel intermedio-avanzado que raramente aparecen en conversación básica:</p>
<ul>
  <li>-음에도 불구하고 (a pesar de que)</li>
  <li>-는 반면에 (mientras que, por otro lado)</li>
  <li>-(으)로 인해 (debido a, como resultado de)</li>
  <li>-기 마련이다 (inevitablemente, es natural que)</li>
</ul>

<h2>Plan de estudio para alcanzar TOPIK II nivel 4</h2>
<h3>Fase 1 (meses 1-2): vocabulario y gramática intermedia</h3>
<ul>
  <li>Aprende 20-25 palabras nuevas diarias con flashcards (Anki con mazo TOPIK II)</li>
  <li>Estudia los patrones gramaticales de nivel 3-4 con ejemplos de contexto</li>
  <li>Lee una noticia simple de 뉴스 (naver news) diariamente — sin presión de entenderlo todo</li>
</ul>
<h3>Fase 2 (meses 3-4): práctica con exámenes reales</h3>
<ul>
  <li>Resuelve 2 exámenes TOPIK II anteriores (disponibles en el sitio oficial topik.go.kr)</li>
  <li>Trabaja la sección de Escritura: escribe un email formal de 150-200 caracteres semanalmente</li>
  <li>Practica Listening con velocidad 1.0x (no uses 0.75x — el examen es a velocidad real)</li>
</ul>
<h3>Fase 3 (mes 5-6): simulacros y corrección</h3>
<ul>
  <li>Un examen completo en condiciones reales cada 10 días</li>
  <li>Analiza errores en Escritura con retroalimentación de un hablante nativo o tutor</li>
  <li>Las últimas dos semanas: repasar vocabulario marcado y patrones gramaticales con errores frecuentes</li>
</ul>

<h2>WeLearn y el coreano de nivel intermedio</h2>
<p>En WeLearn acompañamos estudiantes desde cero hasta preparación para TOPIK II con clases personalizadas y material propio. Si ya tienes TOPIK I y quieres dar el siguiente paso, <a href="https://wa.me/573005004253?text=Hola%2C%20tengo%20TOPIK%20I%20y%20quiero%20prepararme%20para%20TOPIK%20II%20con%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/topik-i-vs-topik-ii-diferencias">TOPIK I vs TOPIK II: diferencias clave y cuál presentar</a>, <a href="/blog/topik-1-preparacion-guia-para-principiantes">TOPIK I: guía de preparación para principiantes</a> y <a href="/blog/clases-de-coreano-online-colombia">Clases de coreano online en Colombia: guía para elegir bien</a>.</p>
    `,
  },

  // ── Article 34 ─────────────────────────────────────────────────────────────
  {
    slug: 'ingles-para-trabajo-remoto-empleadores-globales',
    title: 'Entrevistas de trabajo remoto en inglés: cómo responder y qué evitar',
    description: 'El inglés para trabajo remoto es diferente al inglés para un examen. Aquí las habilidades concretas que buscan los empleadores globales y cómo desarrollarlas.',
    metaTitle: 'Entrevistas de trabajo remoto en inglés: qué evitar',
    metaDescription:
      'El inglés de una entrevista remota no es el de un examen. Qué habilidades buscan los empleadores globales y cómo desarrollarlas.',
    date: '2026-05-30',
    readTime: 8,
    category: 'Inglés',
    tags: ['inglés trabajo remoto', 'trabajo remoto Colombia', 'inglés profesional', 'empleos internacionales', 'inglés laboral'],
    body: `
<h2>El trabajo remoto cambió lo que significa "saber inglés"</h2>
<p>Antes de la pandemia, el inglés laboral en Colombia era un filtro binario: lo tienes (para trabajar en multinacional) o no lo tienes. Hoy, con millones de colombianos trabajando para empresas de EE.UU., Canadá, Reino Unido e Israel desde Medellín o Bogotá, el estándar subió y se especializó.</p>
<p>No basta con "comunicarse en inglés". Los empleadores remotos evalúan habilidades específicas que tienen poco que ver con el puntaje del IELTS y mucho que ver con cómo te desenvuelves en una reunión de Zoom a las 8am con un equipo de 5 países.</p>

<h2>Lo que realmente evalúan los empleadores remotos globales</h2>
<h3>1. Asynchronous writing — la habilidad #1</h3>
<p>En equipos remotos, el 70-80 % de la comunicación es escrita y asíncrona: Slack, email, Notion, GitHub, Confluence. Tu capacidad de explicar un problema, proponer una solución o dar contexto en un mensaje de texto es más importante que tu pronunciation.</p>
<p>Los errores que más cuestan en trabajo remoto no son gramaticales — son de claridad. "It doesn't work" es menos útil que "The login endpoint returns a 403 when the token expires after 24 hours. I reproduced it 3 times with different accounts." Aprende a escribir con precisión, no con ornamento.</p>

<h3>2. Meetings en inglés con personas de múltiples acentos</h3>
<p>Un call con un equipo internacional puede tener un manager de India, un developer de Polonia, un designer de Brasil y un PM de California. Cada uno habla inglés con su acento nativo. Si solo practicaste con inglés americano estándar, los primeros meses serán difíciles.</p>
<p>Practica escuchando inglés con acentos variados (Australian, Indian, British RP, South African) para entrenar tu oído.</p>

<h3>3. Giving and receiving feedback en inglés</h3>
<p>La cultura del feedback en empresas anglófonas es directa pero no agresiva. Frases que parecen normales en español ("eso está mal", "ese enfoque no funciona") se perciben como hostiles sin los softeners correctos en inglés: "I think there might be a better approach here", "Have you considered…?", "This is a good start — I'd suggest…"</p>

<h3>4. Professional email conventions</h3>
<p>Los emails en inglés profesional tienen convenciones distintas al español: son más cortos, más directos, usan subject lines descriptivos y terminan con un call-to-action claro. "Please let me know if you have any questions" es diferente a "Could you please review and share your thoughts by Thursday?" La segunda versión asigna una tarea clara con fecha.</p>

<h2>Vocabulario técnico vs inglés general</h2>
<p>Para trabajo remoto en tech, finanzas, marketing o diseño necesitas vocabulario de tu industria específica además del inglés general. Una persona con B2 general y vocabulario sólido de su sector consigue trabajo remoto más fácilmente que alguien con C1 general sin vocabulario especializado.</p>
<p>Estrategia práctica: sigue cuentas de LinkedIn y YouTube en inglés en tu industria. Leer posts de líderes de tu sector durante 15 minutos diarios expone vocabulary in context, que retiene mejor que flashcards aislados.</p>

<h2>El proceso de entrevista en inglés para trabajo remoto</h2>
<p>Las entrevistas remotas suelen tener 2-3 rondas:</p>
<ol>
  <li><strong>HR screening (20 min)</strong> — "Tell me about yourself", motivación, disponibilidad horaria. Aquí se filtra el 60 % de candidatos cuyo inglés no es suficientemente fluido.</li>
  <li><strong>Technical interview (45-90 min)</strong> — Prueba práctica o case study. El inglés es secundario pero debe ser suficiente para explicar tu razonamiento.</li>
  <li><strong>Culture fit / final interview</strong> — Con el manager o equipo. Evalúan comunicación, personalidad, cómo manejas ambigüedad.</li>
</ol>
<p>La preparación más efectiva para entrevistas en inglés es hacer mock interviews. Practica respuestas a preguntas STAR (Situation, Task, Action, Result) en voz alta, cronometrado, y grábate. Escuchar tu propia forma de hablar bajo presión es incómodo pero invaluable.</p>

<h2>Salarios del trabajo remoto y el ROI de aprender inglés</h2>
<p>Un developer colombiano con inglés C1 puede cobrar USD 3.000-6.000/mes en empresas de EE.UU. vs USD 800-1.500/mes en el mercado local. Un diseñador UX con inglés B2+ tiene acceso a plataformas como Toptal o Upwork donde la tarifa mínima competitiva es USD 30-50/hora. El ROI de invertir 6-12 meses en subir de B1 a B2-C1 en inglés es extraordinario en cualquier sector.</p>

<h2>Cómo te ayuda WeLearn</h2>
<p>En WeLearn diseñamos planes de estudio orientados a objetivos laborales concretos: desde inglés conversacional para trabajo remoto hasta preparación para exámenes que abren puertas internacionales. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20mejorar%20mi%20ingl%C3%A9s%20para%20trabajo%20remoto%20con%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> para una diagnóstico de pago.</p>
<p>Lee también: <a href="/blog/ingles-para-trabajar-en-empresas-multinacionales">Inglés para trabajar en empresas multinacionales en Colombia</a> y <a href="/blog/niveles-de-ingles-a1-a2-b1-b2-c1-c2">qué significa cada nivel de inglés (A1-C2)</a>.</p>
    `,
  },

  // ── Article 35 ─────────────────────────────────────────────────────────────
  {
    slug: 'migrar-a-espana-requisitos-de-ingles',
    title: 'Migrar a España: ¿de verdad te piden inglés?',
    description: 'España es el destino migratorio más popular entre colombianos. Aquí los requisitos reales de inglés para visas, trabajo y convalidaciones en España.',
    date: '2026-05-30',
    readTime: 7,
    category: 'Migración',
    tags: ['migrar a España', 'Colombia a España', 'visa España', 'inglés para España', 'vivir en España'],
    body: `
<h2>España: el destino migratorio colombiano más popular</h2>
<p>Más de 400.000 colombianos viven actualmente en España según datos del INE. La proximidad cultural e idiomática, la facilidad de convalidar títulos universitarios y el acceso al mercado europeo hacen de España el destino preferido antes de explorar Canada o Australia.</p>
<p>Pero hay una pregunta que muchos colombianos hacen cuando planean migrar a España: "¿Necesito inglés para vivir allá?" La respuesta depende de tu objetivo.</p>

<h2>Para la visa en sí: el inglés no es requisito</h2>
<p>Las visas principales para colombianos en España no requieren certificado de inglés:</p>
<ul>
  <li><strong>Visa de residencia no lucrativa:</strong> requiere demostrar solvencia económica (≈ $30.000 EUR/año), seguro médico privado y antecedentes penales. No piden inglés.</li>
  <li><strong>Visa de emprendedor / nómada digital:</strong> tampoco exige inglés oficialmente. Requiere plan de negocio o contrato con empresa extranjera.</li>
  <li><strong>Reagrupación familiar:</strong> sin requisito lingüístico en inglés.</li>
</ul>
<p>El español es el idioma oficial y el que usarás en trámites, instituciones y vida diaria. La ventaja para colombianos es obvia.</p>

<h2>Para trabajar en España: depende del sector</h2>
<h3>Sectores donde el inglés NO es indispensable (al inicio)</h3>
<ul>
  <li>Hostelería y turismo doméstico</li>
  <li>Construcción y obra</li>
  <li>Cuidado de personas mayores y servicios domésticos</li>
  <li>Comercio local</li>
</ul>

<h3>Sectores donde el inglés es INDISPENSABLE</h3>
<ul>
  <li><strong>Tecnología (IT):</strong> el 80 % de ofertas laborales tech en Madrid y Barcelona especifican "inglés nivel alto o avanzado". La documentación, los standups con equipos internacionales y las herramientas están en inglés.</li>
  <li><strong>Turismo internacional y hoteles de cadena:</strong> Marriott, Hilton, Meliá piden inglés B2-C1 para cualquier posición de cara al público.</li>
  <li><strong>Finanzas y banca:</strong> Santander, BBVA y otras entidades globales con sede en España requieren inglés para posiciones de nivel medio-alto.</li>
  <li><strong>Consultoría y servicios empresariales:</strong> Accenture, Deloitte, PwC en España operan con inglés como idioma interno.</li>
  <li><strong>Universidades y centros de investigación:</strong> los programas de doctorado y muchos master requieren demostrar inglés académico (B2-C1).</li>
</ul>

<h2>Para convalidar títulos universitarios</h2>
<p>España tiene uno de los procesos de convalidación más favorables para colombianos gracias al convenio de reconocimiento mutuo de títulos. El proceso en sí no exige inglés. Sin embargo, si quieres estudiar un máster o doctorado en España para mejorar tu perfil (común entre colombianos que migran con carrera hecha), la mayoría de programas de posgrado en universidades top (Complutense, Autónoma de Barcelona, IE, IESE) exigen IELTS 6.5 o TOEFL 79+.</p>

<h2>El inglés como diferencial competitivo en España</h2>
<p>Con millones de migrantes latinoamericanos compitiendo por los mismos empleos, el inglés se convierte en un diferencial que puede hacerte más valioso que un candidato español nativo sin esa habilidad. Un colombiano con B2 sólido y experiencia relevante tiene ventaja sobre un español con tu mismo perfil pero sin inglés en sectores internacionalizados.</p>

<h2>¿IELTS o DELE para España?</h2>
<p>Si tu objetivo es España, el certificado de inglés más reconocido es el IELTS (aceptado por universidades, empresas y algunos procesos de visa). El Cambridge C1/C2 también tiene muy buena reputación. El DELE es el equivalente en español — sirve para demostrar que manejas español a nivel avanzado (útil para colombianos que quieren acreditar su nivel para acceder a ciertas plataformas o programas).</p>

<h2>Resumen: ¿cuánto inglés necesitas para España?</h2>
<ul>
  <li><strong>Vida cotidiana:</strong> sin inglés estás bien — el español cubre todo.</li>
  <li><strong>Trabajo en tech, finanzas, consultoría o turismo internacional:</strong> B2 mínimo, C1 preferido.</li>
  <li><strong>Posgrado en universidad top:</strong> IELTS 6.5-7.0 o TOEFL 79-100.</li>
  <li><strong>Emprendimiento digital con clientes internacionales:</strong> B2+ para poder prospectar y atender clientes anglófonos.</li>
</ul>

<p>En WeLearn hemos acompañado a colombianos que preparan su migración a España con inglés orientado a sus objetivos laborales específicos. Si estás en ese proceso, <a href="https://wa.me/573005004253?text=Hola%2C%20voy%20a%20migrar%20a%20Espa%C3%B1a%20y%20quiero%20mejorar%20mi%20ingl%C3%A9s%20con%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> para un diagnóstico de pago.</p>
<p>Lee también: <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS</a> y <a href="/blog/niveles-de-ingles-a1-a2-b1-b2-c1-c2">qué significa cada nivel de inglés</a>.</p>
    `,
  },

  // ── Article 36 ─────────────────────────────────────────────────────────────
  {
    slug: 'ielts-reading-estrategias-para-band-7',
    title: 'IELTS Reading: estrategias para alcanzar Band 7 sin leer todo el texto',
    description:
      'Guía completa de estrategias para el IELTS Reading: los 5 tipos de pregunta más difíciles, cómo gestionar el tiempo y los errores que bajan el Band en hispanohablantes.',
    metaTitle: 'IELTS Reading: llegar a Band 7 sin leer todo el texto',
    metaDescription:
      'Los cinco tipos de pregunta más difíciles, cómo repartir el tiempo entre los tres pasajes y los fallos típicos del hispanohablante.',
    date: '2026-05-30',
    readTime: 8,
    category: 'IELTS',
    tags: ['IELTS Reading', 'IELTS Band 7', 'True False Not Given', 'Matching Headings', 'IELTS Colombia', 'estrategias IELTS'],
    body: `
<h2>El error número uno en el IELTS Reading</h2>
<p>La mayoría de hispanohablantes entra al IELTS Reading con la misma estrategia que usa para leer en español: empezar por el principio y leer cada palabra. En español eso funciona porque llevas décadas haciéndolo. En inglés bajo presión de tiempo, es una trampa que destruye el puntaje.</p>
<p>El IELTS Reading te da 60 minutos para 3 textos académicos (aprox. 900 palabras cada uno) y 40 preguntas. No hay tiempo para leer todo. Los candidatos que logran Band 7 no son necesariamente mejores lectores — son mejores estrategas.</p>

<h2>Cómo está estructurado el IELTS Academic Reading</h2>
<p>Los tres textos del IELTS Academic vienen de revistas académicas, periódicos de calidad o libros de no ficción. Su nivel corresponde a lo que un estudiante de pregrado anglófono lee regularmente. Los temas son variados: tecnología, historia, ciencias, negocios, sociedad.</p>
<p>Las 40 preguntas están distribuidas en grupos por tipo. Los tipos más frecuentes son:</p>
<ul>
  <li><strong>Multiple Choice (MCQ)</strong>: Elige la mejor respuesta de 4 opciones. Parece fácil; la trampa está en los distractores que usan palabras del texto con significado diferente.</li>
  <li><strong>True / False / Not Given</strong>: El más problemático para hispanohablantes. Ver la diferencia entre "False" (el texto dice lo contrario) y "Not Given" (el texto no menciona el tema) requiere entrenamiento específico.</li>
  <li><strong>Matching Headings</strong>: Asociar un título a cada párrafo. Exige captar la idea principal de cada párrafo, no los detalles.</li>
  <li><strong>Matching Information</strong>: Encontrar en qué párrafo aparece una información específica. Rápido si sabes cómo buscar.</li>
  <li><strong>Summary / Note / Sentence Completion</strong>: Completar frases o resúmenes con palabras del texto. Exactitud de vocabulario es clave.</li>
  <li><strong>Short Answer Questions</strong>: Respuestas de máximo 3 palabras tomadas directamente del texto.</li>
</ul>

<h2>La estrategia de los mejores candidatos: preguntas primero</h2>
<p>El principio central de una buena estrategia de IELTS Reading es este: <strong>lee las preguntas antes de leer el texto</strong>. Siempre.</p>
<p>¿Por qué? Porque el texto tiene demasiada información. Tu cerebro no puede retener todo — pero sí puede buscar información específica cuando sabe qué buscar. Al leer las preguntas primero, conviertes la lectura en una búsqueda guiada: sabes qué información es relevante y cuál puedes ignorar.</p>

<p>El proceso paso a paso:</p>
<ol>
  <li>Lee el título del texto y el primer párrafo completo (da contexto general, 45 segundos).</li>
  <li>Lee el primer grupo de preguntas y márcalas con palabras clave.</li>
  <li>Vuelve al texto y busca solo las palabras clave de las preguntas — escanea, no leas.</li>
  <li>Cuando encuentres la zona relevante, lee ese párrafo completo para responder.</li>
  <li>Avanza al siguiente grupo de preguntas antes de leer el siguiente bloque del texto.</li>
</ol>
<p>Esta estrategia reduce el tiempo de lectura en un 30-40% sin perder precisión.</p>

<h2>True / False / Not Given: el tipo de pregunta que más baja el Band</h2>
<p>El True/False/Not Given (o Yes/No/Not Given en algunas versiones) es la fuente de errores más común para hispanohablantes. La trampa: confundir "False" con "Not Given".</p>

<h3>Cómo distinguirlos correctamente</h3>
<ul>
  <li><strong>True</strong>: la afirmación está explícita en el texto y coincide con lo que dice.</li>
  <li><strong>False</strong>: el texto dice lo <em>contrario</em> de la afirmación. No simplemente algo diferente — lo contrario.</li>
  <li><strong>Not Given</strong>: el texto no toca el tema de la afirmación en absoluto. No está ni a favor ni en contra.</li>
</ul>

<p>El error clásico: leer una afirmación sobre "los efectos económicos de X" y no encontrar información sobre eso en el texto — y marcar "False" porque el texto habla de efectos sociales, no económicos. La respuesta correcta es "Not Given": el texto no dice nada sobre efectos económicos; no los contradice.</p>
<p>El criterio definitivo: ¿el texto contradice explícitamente la afirmación? Si la respuesta es sí → False. Si el texto no menciona el tema → Not Given.</p>

<h2>Matching Headings: cómo evitar la trampa de las palabras similares</h2>
<p>En el Matching Headings, los títulos suelen compartir vocabulario con el párrafo — pero el título incorrecto. El truco de los examinadores es crear títulos que contienen palabras del párrafo pero describen la idea de otro párrafo o un detalle en vez de la idea principal.</p>

<p>La estrategia correcta:</p>
<ol>
  <li>Lee el párrafo e identifica la <em>idea central</em> (no los ejemplos, no los detalles).</li>
  <li>Resume la idea en tus propias palabras en 4-5 palabras antes de ver los títulos.</li>
  <li>Ahora compara tu resumen con los títulos disponibles — es mucho más fácil encontrar el correcto cuando tienes tu propio resumen.</li>
  <li>Elimina los que son claramente incorrectos. Con 2-3 opciones restantes, relee el párrafo con cada título en mente.</li>
</ol>

<h2>Gestión del tiempo: la clave que separa Band 6 de Band 7</h2>
<p>Muchos candidatos llegan al Texto 3 sin tiempo suficiente porque invirtieron demasiado en el Texto 1 (el más fácil) buscando respuestas perfectas.</p>
<p>El reparto ideal del tiempo:</p>
<ul>
  <li><strong>Texto 1</strong>: 15–18 minutos (el más corto y accesible)</li>
  <li><strong>Texto 2</strong>: 18–20 minutos (complejidad media)</li>
  <li><strong>Texto 3</strong>: 20–22 minutos (el más denso académicamente)</li>
  <li><strong>Revisión</strong>: 2–4 minutos si sobra tiempo</li>
</ul>
<p>Si a los 17 minutos no has terminado el Texto 1, marca la mejor respuesta disponible para las preguntas sin responder y avanza. No dejes preguntas en blanco — no hay penalización por respuesta incorrecta.</p>

<h2>Vocabulario académico: el otro cuello de botella</h2>
<p>El IELTS Academic usa vocabulario de nivel B2-C1. Las preguntas de completion y short answer requieren extraer palabras exactas del texto. El problema: si no reconoces las palabras clave en el texto porque son nuevas para ti, no puedes localizar la zona relevante.</p>
<p>El Academic Word List (AWL) de Coxhead (570 palabras de alta frecuencia en textos académicos) es la lista más eficiente para preparar. Con las 570 palabras del AWL más las 2.000 más frecuentes del inglés general, reconocerás el 85-90% del vocabulario del IELTS Reading.</p>

<h2>Plan de mejora de 4 semanas específico para Reading</h2>
<ul>
  <li><strong>Semana 1</strong>: Diagnóstico. Haz un texto completo del Cambridge IELTS Practice Tests y clasifica cada error por tipo de pregunta. ¿Cuántos TF/NG erraste? ¿Cuántos Matching Headings? Eso define tus 2 semanas siguientes.</li>
  <li><strong>Semana 2</strong>: Ataque al tipo de pregunta donde más falles. Haz 15–20 preguntas de ese tipo al día, analiza cada error.</li>
  <li><strong>Semana 3</strong>: Velocidad. Practica el escaneo consciente — busca palabras clave sin leer oraciones completas. Mide tu tiempo por texto.</li>
  <li><strong>Semana 4</strong>: Simulacros completos. Un texto de Cambridge cada dos días. Mide Band por texto y ajusta la gestión del tiempo según tus resultados.</li>
</ul>

<h2>Los recursos más confiables para practicar</h2>
<ul>
  <li><strong>Cambridge IELTS Practice Tests (Series 1–17)</strong>: los textos más parecidos al examen real. Son la fuente primaria para la práctica.</li>
  <li><strong>IELTS.org Official Practice Materials</strong>: descarga gratuita de materiales de práctica con claves de respuesta.</li>
  <li><strong>The Economist / Scientific American</strong>: lectura semanal en inglés académico que construye velocidad y vocabulario.</li>
  <li><strong>Simulacros WeLearn</strong>: practica reading estilo IELTS con retroalimentación y análisis por tipo de pregunta.</li>
</ul>

<h2>¿Cuándo se necesita un tutor para Reading?</h2>
<p>El IELTS Reading es la sección donde más colombianos creen que pueden prepararse solos — y tienen parcialmente razón. Con los recursos correctos y disciplina de análisis de errores, es posible subir de Band 5.5 a 6.5 de forma autónoma.</p>
<p>El salto de 6.5 a 7.0 es más difícil de hacer solo porque los errores que te tienen en 6.5 suelen ser puntos ciegos: patrones de error que no ves porque llevas semanas practicando el mismo tipo de texto de la misma manera. Un tutor que revisa tu metodología (no solo tus respuestas) puede identificar en dos sesiones lo que tú no has detectado en semanas.</p>
<p>Si estás en esa etapa y quieres acelerar la preparación, puedes <a href="/clases-de-ingles">conocer cómo funcionan las clases de IELTS en WeLearn</a>. La primera sesión es de diagnóstico de pago y incluye una revisión de tus patrones de error en Reading.</p>
<p>Lee también: <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS: guía completa de preparación</a> y <a href="/blog/ielts-listening-errores-comunes">IELTS Listening: los 7 errores más comunes y cómo evitarlos</a>.</p>
    `,
  },

  // ── Article 37 ─────────────────────────────────────────────────────────────
  {
    slug: 'ielts-speaking-como-preparar-las-3-partes',
    title: 'IELTS Speaking: cómo preparar las 3 partes y alcanzar Band 7',
    description:
      'Guía práctica para el IELTS Speaking: qué evalúan en cada parte, los errores que más bajan el Band en hispanohablantes y el plan de práctica semana a semana para alcanzar 7.0.',
    metaTitle: 'IELTS Speaking: cómo preparar las tres partes',
    metaDescription:
      'Qué evalúan en cada parte, los errores que más bajan la banda en hispanohablantes y un plan de práctica semana a semana para el 7.0.',
    date: '2026-05-30',
    readTime: 9,
    category: 'IELTS',
    tags: ['IELTS Speaking', 'IELTS Band 7', 'IELTS Speaking Part 2', 'fluidez inglés', 'IELTS Colombia', 'preparación IELTS'],
    body: `
<h2>Por qué el IELTS Speaking es diferente a todo lo que practicaste antes</h2>
<p>El IELTS Speaking es el único componente del IELTS que se hace cara a cara con un evaluador humano (o por videollamada en el formato Computer-Delivered IELTS). No hay pantalla, no hay opciones múltiples, no hay texto del que tomar palabras. Solo tú y una conversación en inglés de 11 a 14 minutos.</p>
<p>Para la mayoría de colombianos, eso es lo más intimidante. Y es también la razón por la que Speaking es la sección más subestimada durante la preparación: muchos la dejan para la última semana porque "es solo hablar" — y llegan al examen sin haber hecho ni 10 horas de práctica real.</p>
<p>La ironía: el Speaking es la sección que más mejora con práctica constante, y la que menos mejora con el estudio pasivo (leer, escuchar, hacer ejercicios de gramática).</p>

<h2>Cómo se califica el IELTS Speaking: los 4 criterios</h2>
<p>El evaluador califica con cuatro criterios de igual peso (25% cada uno):</p>
<ul>
  <li><strong>Fluency and Coherence (Fluidez y coherencia)</strong>: ¿hablas con continuidad? ¿las ideas están organizadas? No es hablar sin pausas — es no quedarse bloqueado y organizar las ideas con lógica.</li>
  <li><strong>Lexical Resource (Recursos léxicos)</strong>: ¿usas vocabulario variado y preciso? ¿evitas repetir las mismas palabras? El evaluador nota si siempre usas "good" cuando podrías usar "effective", "valuable" o "rewarding".</li>
  <li><strong>Grammatical Range and Accuracy (Variedad y precisión gramatical)</strong>: ¿usas estructuras variadas? ¿cometes errores que dificultan la comprensión? Algunos errores son aceptables; los que generan ambigüedad bajan el Band.</li>
  <li><strong>Pronunciation</strong>: ¿se entiende lo que dices? No es acento británico ni americano — es inteligibilidad. Un colombiano con acento fuerte puede lograr Band 7 si es consistente y claro.</li>
</ul>
<p>Clave: los criterios no se compensan entre sí de forma directa. Si tienes Lexical Resource Band 8 pero Fluency Band 5, tu promedio no sube a 6.5 — el evaluador pondera la imagen global de la conversación.</p>

<h2>Las 3 partes del IELTS Speaking</h2>

<h3>Part 1: Conversación personal (4–5 minutos)</h3>
<p>El evaluador hace preguntas sobre temas familiares: tu trabajo o estudios, tu ciudad, hobbies, rutinas diarias. Las preguntas son predecibles — los temas rotan entre un conjunto estable.</p>
<p>El error más común: respuestas de una o dos palabras. "Do you like cooking?" → "Yes, I do." → Band 4.</p>
<p>La respuesta correcta extiende, explica y ejemplifica: "Yes, I actually enjoy cooking quite a bit. I find it relaxing after a long day at work — there's something meditative about following a recipe carefully. Lately I've been trying to learn more traditional Colombian dishes, like ajiaco, which takes a bit of patience but the result is worth it."</p>
<p>Fórmula básica de Part 1: afirmar + razón + ejemplo o detalle personal. 3–5 oraciones por respuesta.</p>

<h3>Part 2: Monólogo largo (3–4 minutos)</h3>
<p>Recibes una tarjeta con un tema y cuatro puntos que debes cubrir. Tienes 1 minuto para prepararte y luego 2 minutos para hablar sin que el evaluador te interrumpa. Después, una o dos preguntas de seguimiento.</p>
<p>Ejemplo de tarjeta: "Describe a teacher who had a positive influence on you. You should say: who this person was, what subject they taught, what made them special, and explain how they influenced your life."</p>
<p>El 1 minuto de preparación es más valioso de lo que parece. Úsalo para:</p>
<ol>
  <li>Anotar palabras clave para cada punto de la tarjeta (no oraciones completas — son distractores).</li>
  <li>Decidir qué estructura general usarás: cronológica, temática o por ejemplos.</li>
  <li>Recordar 2–3 palabras de vocabulario específico que enriquezcan la respuesta.</li>
</ol>
<p>El objetivo es hablar los 2 minutos completos. Si terminas en 70 segundos, hay un problema. Practica con cronómetro hasta que extender respuestas sea natural.</p>

<h3>Part 3: Discusión abstracta (4–5 minutos)</h3>
<p>Esta es la parte que más diferencia los Bands. El evaluador conecta el tema de la Part 2 con preguntas más abstractas y de opinión: "Do you think the education system in Colombia prepares young people for the job market?" o "How has technology changed the way people learn today?"</p>
<p>Para lograr Band 7 en Part 3 necesitas:</p>
<ul>
  <li>Dar tu opinión con argumentos, no solo afirmaciones: "I think X because... For example... This suggests that..."</li>
  <li>Usar estructuras de contraste y concesión: "Although... However... On the other hand... It's true that... but..."</li>
  <li>Mostrar que puedes especular e hipotetizar: "It's possible that... This could lead to... There might be..."</li>
</ul>
<p>No hay respuestas correctas o incorrectas en Part 3. Lo que evalúan es la calidad del pensamiento en inglés, no las ideas en sí.</p>

<h2>Los 5 errores que destruyen el Band en Speaking</h2>
<ol>
  <li><strong>Memorizar respuestas completas.</strong> Los evaluadores reconocen respuestas memorizadas por la cadencia robótica y el vocabulario artificialmente formal. Si suenas memorizado, el evaluador puede interrumpirte y cambiar el tema. Prepara ideas y vocabulario — no guiones.</li>
  <li><strong>Traducir mentalmente del español.</strong> El tiempo que tarda la traducción mental crea pausas largas y estructuras que suenan a español con palabras inglesas. La solución: entrenamiento de "pensar en inglés" con práctica de self-talk diaria.</li>
  <li><strong>Respuestas demasiado cortas en Part 1.</strong> El evaluador necesita suficiente material para evaluar tu idioma. Si das respuestas de una oración, no tiene con qué calificar.</li>
  <li><strong>Ignorar la pronunciación hasta la última semana.</strong> Pronunciación no es acento — es claridad. Si los diptongos, las consonantes finales y el ritmo de la frase son inconsistentes, el evaluador tiene que hacer esfuerzo para entenderte. Ese esfuerzo baja el puntaje de Pronunciation.</li>
  <li><strong>No practicar con otro hablante.</strong> Hablar solo frente al espejo o grabar monólogos desarrolla fluidez pero no la adaptabilidad de una conversación real. La sección de Speaking es interactiva. Practica con alguien que te haga preguntas impredecibles.</li>
</ol>

<h2>Plan de práctica de 8 semanas para Speaking</h2>
<h3>Semanas 1–2: Construcción de base</h3>
<ul>
  <li>Self-talk 15 minutos diarios: narra en inglés lo que haces, piensas o planeas. "I'm making coffee. I prefer black coffee because... Today I have a meeting with... I'm looking forward to..."</li>
  <li>Graba 2 respuestas de Part 1 por día y escúchalas para identificar tus patterns de error más frecuentes.</li>
  <li>Aprende 5 palabras académicas/formales diarias y úsalas activamente en el self-talk.</li>
</ul>

<h3>Semanas 3–5: Práctica por partes</h3>
<ul>
  <li>Part 1: practica respuestas extendidas (3–5 oraciones) con la fórmula afirmar + razón + ejemplo.</li>
  <li>Part 2: un tema de tarjeta al día con 1 minuto de preparación y 2 minutos de monólogo cronometrado.</li>
  <li>Part 3: practica con preguntas de opinión abstractas. Usa conectores de argumento: "This suggests that... A key reason for this is... While it's true that... this doesn't mean..."</li>
  <li>Una sesión semanal con un compañero o tutor para simular el examen completo.</li>
</ul>

<h3>Semanas 6–8: Simulacros completos y ajuste fino</h3>
<ul>
  <li>Dos simulacros completos de Speaking por semana (11–14 minutos cada uno).</li>
  <li>Después de cada simulacro, identifica: ¿qué palabras repetiste demasiado? ¿En qué punto bajó la fluidez? ¿Usaste estructuras variadas en Part 3?</li>
  <li>La semana previa al examen: no aprendas vocabulario nuevo. Consolida lo que ya tienes.</li>
</ul>

<h2>Temas más frecuentes del IELTS Speaking</h2>
<p>Aunque el examen es impredecible, los temas rotan en un conjunto estable. Prepara respuestas generales (no memorizadas) para estos grupos:</p>
<ul>
  <li><strong>Work and study</strong>: tu campo de trabajo o estudio, motivaciones, futuro profesional.</li>
  <li><strong>Hometown and travel</strong>: tu ciudad, sus características, lugares que te gustan, experiencias de viaje.</li>
  <li><strong>Technology</strong>: redes sociales, smartphones, impacto en la sociedad, trabajo remoto.</li>
  <li><strong>Education</strong>: sistema educativo, profesores, aprendizaje de idiomas, habilidades importantes.</li>
  <li><strong>Environment</strong>: cambio climático, transporte sostenible, consumo responsable.</li>
  <li><strong>Health and lifestyle</strong>: ejercicio, dieta, estrés, bienestar mental.</li>
  <li><strong>Arts and culture</strong>: música, cine, libros, festividades tradicionales.</li>
</ul>
<p>No memorices respuestas para cada tema — prepara banco de ideas, vocabulario específico y estructuras de argumento que puedas adaptar a cualquier pregunta.</p>

<h2>Pronunciación: lo que realmente importa</h2>
<p>El evaluador no espera ni prefiere un acento nativo. Espera inteligibilidad consistente. Los aspectos de pronunciación que más afectan el Band son:</p>
<ul>
  <li><strong>Consonantes finales</strong>: el español tiende a "comer" consonantes al final de palabra (especialmente /s/, /t/, /d/, /k/). En inglés son fundamentales: "I walk" vs. "I walked" — sin la /t/ final, el tiempo verbal desaparece.</li>
  <li><strong>Vocales:</strong> las vocales del español son 5; el inglés tiene 12–15. La diferencia entre "ship" y "sheep", entre "bit" y "beat", puede cambiar el significado.</li>
  <li><strong>Ritmo y énfasis:</strong> el inglés es un idioma de estrés léxico (ciertas sílabas son fuertes, otras se reducen). En español todas las sílabas tienen peso similar. Aprender dónde va el énfasis en palabras de 3+ sílabas mejora drásticamente la comprensibilidad.</li>
</ul>
<p>La mejor práctica de pronunciación: shadowing (imitar audio de hablantes nativos al mismo tiempo que lo escuchas). Empieza con contenido lento y claro (TED Talks, BBC Learning English) y aumenta la velocidad progresivamente.</p>

<h2>¿Solo o con un tutor?</h2>
<p>Puedes mejorar tu Speaking significativamente de forma autónoma con self-talk, shadowing y práctica de monólogos. Pero hay dos límites claros del autodidactismo en Speaking:</p>
<ul>
  <li>No puedes recrear la presión de una conversación real con alguien que hace preguntas impredecibles.</li>
  <li>Tus puntos ciegos de pronunciación y gramática son invisibles para ti precisamente porque llevas años cometiéndolos inconscientemente.</li>
</ul>
<p>Para dar el salto de Band 6 a Band 7 en Speaking, la retroalimentación de un hablante externo — que identifica tus errores sistemáticos — es el atajo más eficiente que existe. En WeLearn incluimos práctica de Speaking con retroalimentación real en cada sesión. Puedes <a href="/clases-de-ingles">conocer cómo funcionan las clases de IELTS</a> o hacer un simulacro de Speaking gratuito para tener una línea base.</p>
<p>Lee también: <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS: guía completa de preparación</a> y <a href="/blog/como-mejorar-el-ingles-hablado">Por qué te bloqueas al hablar inglés y cómo superarlo</a>.</p>
    `,
  },
  // ── Article 38 ─────────────────────────────────────────────────────────────
  {
    slug: 'cils-celi-certificacion-italiano-colombia',
    title: 'CILS y CELI: la guía completa para certificar tu italiano desde Colombia',
    description:
      'Compara los niveles del CILS y el CELI, consulta las sedes de examen en Colombia y organiza tu preparación según la prueba que te pidan.',
    metaTitle: 'CILS y CELI: certificar tu italiano desde Colombia',
    metaDescription:
      'Consulta las equivalencias del CILS y el CELI de A1 a C2, dónde verificar sedes y precios en Colombia y cómo preparar el CILS UNO B1.',
    date: '2026-05-30',
    updatedDate: '2026-12-17',
    readTime: 5,
    category: 'Italiano',
    tags: ['CILS', 'CELI', 'italiano', 'certificado de italiano', 'Colombia', 'examen de italiano'],
    body: `
<h2>¿Qué son el CILS y el CELI?</h2>
<p>La Universidad para Extranjeros de Siena expide el <strong>CILS</strong> (Certificazione di Italiano come Lingua Straniera). La Universidad para Extranjeros de Perugia expide el <strong>CELI</strong> (Certificato di Conoscenza della Lingua Italiana).</p>
<h2>¿Qué nivel corresponde a cada certificado?</h2>
<p>Si te piden B1, en los exámenes generales ese nivel corresponde a CILS UNO o CELI 2. Para B2, busca CILS DUE o CELI 3. La numeración cambia según la universidad.</p>
<table>
  <thead><tr><th scope="col">Nivel del MCER</th><th scope="col">CILS de Siena</th><th scope="col">CELI general de Perugia</th></tr></thead>
  <tbody>
    <tr><th scope="row">A1</th><td>CILS A1</td><td>CELI Impatto</td></tr>
    <tr><th scope="row">A2</th><td>CILS A2</td><td>CELI 1</td></tr>
    <tr><th scope="row">B1</th><td>CILS UNO</td><td>CELI 2</td></tr>
    <tr><th scope="row">B2</th><td>CILS DUE</td><td>CELI 3</td></tr>
    <tr><th scope="row">C1</th><td>CILS TRE</td><td>CELI 4</td></tr>
    <tr><th scope="row">C2</th><td>CILS QUATTRO</td><td>CELI 5</td></tr>
  </tbody>
</table>
<p>La tabla compara los niveles del Marco Común Europeo de Referencia para las Lenguas (MCER) según las escalas oficiales de <a href="https://cils.unistrasi.it/1/79/82/I_livelli_CILS.htm">CILS en Siena</a> y <a href="https://cvcl.unistrapg.it/pagine/esami-celi-generici">CELI general en Perugia</a>. Antes de pagar, confirma con la institución que recibirá tu certificado qué examen, versión y nivel acepta.</p>

<h2>¿Dónde presentar el examen en Colombia?</h2>
<p>Para el CILS, consulta el <a href="https://cils.unistrasi.it/1/180/140/COLOMBIA.htm">directorio de sedes en Colombia</a>. Para el CELI, revisa las <a href="https://cvcl.unistrapg.it/pagine/iscrizione-esami-celi-000">indicaciones de inscripción de Perugia</a> y comprueba si hay una sede habilitada para tu convocatoria. Pregunta al centro por las fechas, el cierre de inscripciones y la tarifa de tu nivel.</p>

<h2>Estructura del examen CILS</h2>
<p>La Universidad para Extranjeros de Siena describe <a href="https://cils.unistrasi.it/1/83/15/Le_prove.htm">cinco habilidades en las pruebas del CILS</a>. Consulta el modelo de tu nivel y versión para preparar las tareas que te correspondan.</p>
<ul>
  <li><strong>Ascolto (escucha).</strong> Escucha una conversación e identifica qué acuerdan las personas.</li>
  <li><strong>Lettura (lectura).</strong> Lee un anuncio y localiza el horario y el lugar.</li>
  <li><strong>Analisi delle strutture di comunicazione (análisis de la lengua).</strong> Completa un mensaje con las formas verbales adecuadas.</li>
  <li><strong>Scrittura (escritura).</strong> Contesta un correo y explica por qué quieres cambiar una cita.</li>
  <li><strong>Parlato (expresión oral).</strong> Describe una situación en voz alta y responde a una pregunta sobre ella.</li>
</ul>
<p>En el CILS general necesitas alcanzar el mínimo en cada habilidad. Consulta los <a href="https://cils.unistrasi.it/1/117/83/La_valutazione.htm">criterios de evaluación de Siena</a> para interpretar el resultado de tu nivel.</p>
<h2>¿Cómo elegir entre CILS y CELI?</h2>
<p>Si la institución admite ambos certificados, compara una tarea de muestra de cada examen en el nivel que necesitas. Fíjate en qué debes entregar, cuánto tiempo tienes y qué criterios se usan para evaluar tu respuesta. En WeLearn puedes empezar con los <a href="/examenes/cils-celi">simulacros de CILS</a>.</p>

<h2>¿Cuánto tiempo necesitas para prepararte?</h2>
<p>Resuelve una prueba de tu nivel objetivo y anota qué pudiste terminar sin ayuda. Si entiendes un correo en italiano pero te cuesta responderlo, reserva tiempo para redactar una respuesta, revisarla con un tutor y repetir la tarea. Ajusta tu calendario según los resultados y las horas que puedas dedicar cada semana.</p>

<h2>Errores frecuentes en el examen</h2>
<h3>Confundir el congiuntivo con el indicativo</h3>
<p>Compara <em>So che è qui</em> («Sé que está aquí») con <em>Penso che sia qui</em> («Creo que está aquí»). Al pasar de una certeza a una opinión, en este ejemplo el indicativo <em>è</em> cambia al subjuntivo <em>sia</em>.</p>

<h3>La pronunciación de la doble consonante</h3>
<p>El italiano distingue entre "pala" (pala) y "palla" (pelota), entre "nono" (noveno) y "nonno" (abuelo). La doble consonante tiene un impacto fonológico real, y los evaluadores lo detectan. Practica en voz alta desde el principio.</p>

<h3>Dejar la expresión oral para el final</h3>
<p>Grábate desde la primera semana. Explica un cambio de planes, escucha tu respuesta y vuelve a intentarlo sin leer. Comprueba si has dicho con claridad qué cambió y qué propones.</p>

<h2>Plan de preparación para el CILS UNO B1</h2>
<p>Este ejemplo de 16 semanas sirve para organizar la práctica. Adapta el ritmo a tu punto de partida y a la fecha de tu examen.</p>
<ul>
  <li><strong>Semanas 1–4:</strong> vocabulario temático (viaje, trabajo, hogar, salud, compras). 20 palabras diarias con frases completas. Practica los tiempos verbales más frecuentes: presente, passato prossimo, imperfetto.</li>
  <li><strong>Semanas 5–8.</strong> Lee cada día una noticia breve en italiano. Identifica estructuras que no entiendas y agrégalas a tu diario de errores.</li>
  <li><strong>Semanas 9–12:</strong> producción escrita 3 veces por semana. Una carta formal, un correo informal y una descripción. Busca retroalimentación de hablante nativo o tutor.</li>
  <li><strong>Semanas 13–16:</strong> simulacros completos del CILS UNO cronometrados. Identifica tu competencia más débil y dedica el 50% del tiempo restante a ella.</li>
</ul>

<h2>WeLearn y la certificación de italiano</h2>
<p>En WeLearn preparamos para el CILS y el CELI con tutores especializados, material actualizado y práctica oral con retroalimentación real en cada sesión. Tanto si partes de cero como si ya tienes un A2 consolidado, un diagnóstico de pago con tu tutor definirá el plan exacto para tu nivel y objetivo. Visita nuestra <a href="/clases-de-italiano">página de clases de italiano</a>, <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20prepararme%20para%20el%20CILS%20o%20CELI%20con%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> y empezamos.</p>
<p>Lee también: <a href="/blog/delf-dalf-guia-preparacion-colombianos">DELF y DALF: guía completa para colombianos</a> y <a href="/blog/goethe-zertifikat-guia-completa-colombia">Goethe-Zertifikat: guía completa para colombianos</a>.</p>
    `,
  },
  // ── Article 39 ─────────────────────────────────────────────────────────────
  {
    slug: 'clases-de-coreano-online-colombia',
    title: 'Clases de coreano online en Colombia: guía para elegir bien y no perder tiempo',
    description:
      'Cómo elegir clases de coreano online en Colombia: qué diferencia una academia seria de un curso genérico, qué preguntar antes de pagar y cómo saber si el método funciona para tu objetivo.',
    metaTitle: 'Clases de coreano online en Colombia: cómo elegir',
    metaDescription:
      'Qué separa a una academia seria de un curso genérico, qué preguntar antes de pagar y cómo saber si el método sirve para tu objetivo.',
    date: '2026-05-30',
    readTime: 7,
    category: 'Coreano',
    tags: ['clases de coreano online Colombia', 'academia de coreano Colombia', 'aprender coreano Colombia', 'coreano Bucaramanga', 'TOPIK preparación'],
    body: `
<h2>La fiebre del coreano en Colombia: demanda real, oferta irregular</h2>
<p>El coreano es el idioma de más rápido crecimiento entre los hispanohablantes en los últimos cinco años. El efecto de los K-dramas, BTS y la cultura pop coreana en Colombia ha creado una demanda genuina y masiva de clases. El problema es que la oferta no creció al mismo ritmo ni con la misma calidad: hay tutores en redes sociales, grupos de WhatsApp con "clases gratis", cursos de YouTube, aplicaciones y academias formales — y la diferencia de resultados entre ellos es enorme.</p>
<p>Esta guía te da los criterios para evaluar cualquier opción de coreano online y encontrar la que realmente te lleve a donde quieres.</p>

<h2>Primero: define qué quieres lograr</h2>
<p>El coreano es un idioma exigente — y el camino correcto depende completamente de tu objetivo:</p>
<ul>
  <li><strong>Entender K-dramas y canciones sin subtítulos:</strong> foco en comprensión auditiva y vocabulario coloquial. No necesitas gramática formal desde el inicio.</li>
  <li><strong>Presentar el TOPIK I o II:</strong> necesitas preparación estructurada con simulacros, vocabulario académico y práctica de escucha y lectura formal.</li>
  <li><strong>Aplicar a la beca GKS (beca del gobierno coreano):</strong> el TOPIK II nivel 3–4 es el requisito mínimo para la mayoría de programas. Necesitas preparación seria y cronometrada.</li>
  <li><strong>Trabajar en una empresa coreana o en Corea del Sur:</strong> foco en coreano de negocios y escritura formal (존댓말, nivel honorífico).</li>
  <li><strong>Vivir en Corea del Sur:</strong> comunicación cotidiana, Hangeul funcional, comprensión de señales y menús — nivel conversacional.</li>
</ul>
<p>Cada objetivo exige un enfoque diferente. Una academia que promete "enseñarte coreano" sin preguntarte primero cuál es tu meta está priorizando la inscripción sobre tu resultado.</p>

<h2>Lo que realmente diferencia una buena clase de coreano</h2>

<h3>1. Hangeul en contexto, no como lista</h3>
<p>El 한글 (Hangeul, el alfabeto coreano) se puede aprender en 2 horas si se aborda correctamente — como bloques de sílabas, no como letras individuales. Una buena clase te enseña a leer y escribir Hangeul en los primeros días, no después de semanas. Si un curso en 2026 todavía te enseña coreano en romanización (letras latinas como "annyeonghaseyo"), está atrasado pedagógicamente.</p>

<h3>2. Las partículas y el orden de la oración desde el inicio</h3>
<p>El coreano tiene una estructura gramatical radicalmente diferente al español: el verbo va al final (SOV en lugar de SVO), y las funciones gramaticales se marcan con partículas (이/가, 은/는, 을/를). Un programa que te enseña frases sueltas sin explicar cómo funciona la gramática produce estudiantes que memorizan expresiones pero no pueden construir oraciones propias. Después de 2–3 meses deberías poder crear oraciones básicas, no solo repetir frases.</p>

<h3>3. Práctica de Speaking con retroalimentación</h3>
<p>El coreano tiene niveles de formalidad (반말 vs. 존댓말) que no existen en español. Hablar con el nivel incorrecto en el contexto incorrecto es equivalente a tutear a tu jefe en una entrevista de trabajo — funciona, pero genera una impresión negativa. Un buen programa incluye práctica oral con feedback específico sobre el nivel de habla que usas, no solo sobre pronunciación.</p>

<h3>4. Preparación específica para TOPIK si ese es tu objetivo</h3>
<p>El TOPIK (Test of Proficiency in Korean) tiene un formato muy específico que difiere del coreano conversacional: textos formales, vocabulario académico, audios de noticias. Si tu meta es el TOPIK, necesitas simulacros del examen, no solo clases de conversación. Pregunta directamente: ¿el programa incluye simulacros del TOPIK? ¿Cuántos? ¿Con retroalimentación?</p>

<h2>Señales de alerta al elegir un curso de coreano</h2>
<ul>
  <li><strong>Clases 100% por videos grabados sin interacción:</strong> el coreano es un idioma tonal y altamente contextual. Sin interacción con un hablante, no desarrollas producción oral ni comprensión de velocidad real.</li>
  <li><strong>Grupos de más de 10 personas para niveles iniciales:</strong> los primeros meses de coreano requieren mucha corrección individual — el sistema de escritura, la pronunciación y la gramática tienen errores específicos que solo se corrigen con atención personalizada.</li>
  <li><strong>Solo uso de romanización:</strong> si el curso no te enseña Hangeul en las primeras sesiones, el progreso a niveles intermedios será muy lento.</li>
  <li><strong>Sin tutor con formación en coreano:</strong> ser fanático de los K-dramas no es credencial para enseñar. Pregunta si el tutor tiene formación formal en coreano (estudios universitarios, experiencia viviendo en Corea, certificaciones como TOPIK 5–6).</li>
  <li><strong>Promesas de "coreano fluido en 6 meses":</strong> el coreano toma más tiempo que el francés o el italiano para hispanohablantes. 6 meses con dedicación seria te llevan a un nivel conversacional sólido — no a la fluidez. Las promesas irreales son señal de que venden inscripciones, no resultados.</li>
</ul>

<h2>Las preguntas clave antes de inscribirte</h2>
<ol>
  <li>¿El programa incluye una evaluación de nivel antes de empezar?</li>
  <li>¿Cuándo empiezan a enseñar Hangeul y cuánto tardan en completarlo?</li>
  <li>¿El tutor tiene experiencia certificable con el idioma coreano?</li>
  <li>¿Las clases incluyen práctica oral con retroalimentación?</li>
  <li>¿El programa tiene preparación específica para TOPIK si ese es mi objetivo?</li>
  <li>¿Puedo ver una clase de muestra antes de pagar?</li>
</ol>

<h2>¿Cuánto tiempo necesitas para alcanzar cada nivel?</h2>
<p>El coreano es clasificado por el Instituto de Servicio Exterior de EE.UU. como un idioma de categoría IV — los más difíciles para anglohablantes. Para hispanohablantes, la curva es similar: exige más tiempo que los idiomas romances pero tiene ventajas en vocabulario (el coreano moderno tiene muchos préstamos del español en áreas como comida y cultura).</p>

<table>
  <thead><tr><th>Nivel</th><th>Horas de estudio</th><th>Equivalente TOPIK</th><th>Qué puedes hacer</th></tr></thead>
  <tbody>
    <tr><td>A1 (Principiante)</td><td>80–120 h</td><td>—</td><td>Saludos, números, leer Hangeul</td></tr>
    <tr><td>A2</td><td>200–300 h</td><td>TOPIK I Nivel 1</td><td>Conversación básica, pedir en restaurantes, dar indicaciones</td></tr>
    <tr><td>B1</td><td>400–600 h</td><td>TOPIK I Nivel 2</td><td>Conversación cotidiana, entender dramas con apoyo</td></tr>
    <tr><td>B2</td><td>700–1.000 h</td><td>TOPIK II Nivel 3–4</td><td>Conversación fluida, textos académicos sencillos, beca GKS</td></tr>
    <tr><td>C1</td><td>1.200–1.800 h</td><td>TOPIK II Nivel 5–6</td><td>Dominio avanzado, trabajo en empresas coreanas</td></tr>
  </tbody>
</table>

<p>Con 5–7 horas semanales de estudio activo (clases + práctica independiente), puedes alcanzar TOPIK I Nivel 2 en 12–18 meses partiendo de cero.</p>

<h2>WeLearn y las clases de coreano online</h2>
<p>En WeLearn preparamos para coreano con método estructurado desde Hangeul hasta TOPIK II. Las clases son online con tutor, empezamos con una sesión de diagnóstico de pago que evalúa tu nivel real y define tu ruta — ya sea conversacional, TOPIK o beca GKS. Nuestros tutores tienen formación específica en coreano y experiencia con estudiantes colombianos que aprenden el idioma en contexto hispanohablante.</p>
<p>Si quieres saber si WeLearn es la opción correcta para ti, <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20empezar%20clases%20de%20coreano%20con%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o visita nuestra <a href="/clases-de-coreano">página de clases de coreano</a> para ver el plan completo.</p>
<p>Lee también: <a href="/blog/aprender-coreano-desde-cero-guia-colombia">Aprender coreano desde cero en Colombia: la guía completa</a> y <a href="/blog/topik-1-preparacion-guia-para-principiantes">TOPIK I: cómo prepararlo desde cero y pasar al primer intento</a>.</p>
    `,
  },
  // ── Article 40 ─────────────────────────────────────────────────────────────
  {
    slug: 'cuanto-cuesta-aprender-coreano-colombia-2026',
    title: '¿Cuánto cuesta aprender coreano en Colombia en 2026? Guía de precios honesta',
    description:
      'Precios reales de aprender coreano en Colombia en 2026: apps, tutores freelance, academias online y presenciales. Qué incluye cada opción y cuál es la mejor relación costo-resultado.',
    metaTitle: 'Cuánto cuesta aprender coreano en Colombia en 2026',
    metaDescription:
      'Precios reales de apps, tutores freelance y academias online y presenciales, con qué incluye cada opción y cuál rinde más.',
    date: '2026-05-30',
    readTime: 7,
    category: 'Coreano',
    tags: ['cuánto cuesta aprender coreano Colombia', 'precio clases coreano Colombia', 'academia coreano Colombia 2026', 'coreano online Colombia', 'TOPIK preparación costo'],
    body: `
<h2>El mercado de coreano en Colombia: muchas opciones, precios muy variables</h2>
<p>Aprender coreano en Colombia en 2026 puede costarte desde $0 al mes (apps gratuitas + YouTube) hasta $600.000 COP mensuales o más (clases con tutor intensivas). La diferencia de precio refleja, en la mayoría de los casos, una diferencia real de resultado — pero no siempre. Esta guía te ayuda a entender qué obtienes por cada rango de inversión.</p>

<h2>Rangos de precio por tipo de opción</h2>

<table>
  <thead><tr><th>Opción</th><th>Precio mensual (COP)</th><th>Ideal para</th><th>Limitaciones</th></tr></thead>
  <tbody>
    <tr><td>Apps (Duolingo, LingoDeer)</td><td>$0–$50.000</td><td>Vocabulario inicial, Hangeul</td><td>Sin speaking real, sin gramática profunda</td></tr>
    <tr><td>Cursos grabados (Udemy, Coursera)</td><td>$30.000–$150.000 (pago único)</td><td>Base gramatical</td><td>Sin retroalimentación, sin producción oral</td></tr>
    <tr><td>Tutor freelance (Italki, Preply)</td><td>$120.000–$280.000 (4–8 h/mes)</td><td>Conversación informal</td><td>Calidad variable, sin estructura curricular</td></tr>
    <tr><td>Academia online (grupos)</td><td>$150.000–$350.000</td><td>Nivel inicial con estructura</td><td>Poca atención individual, ritmo grupal</td></tr>
    <tr><td>Programa online con tutor especializado</td><td>$250.000–$600.000</td><td>TOPIK, beca GKS, objetivo definido</td><td>Mayor inversión, requiere compromiso</td></tr>
    <tr><td>Academia presencial (Bogotá, Medellín)</td><td>$200.000–$500.000</td><td>Quienes prefieren presencial</td><td>Horarios fijos, desplazamiento</td></tr>
  </tbody>
</table>

<h2>¿Qué obtienes (y qué no) con cada opción?</h2>

<h3>Apps como Duolingo o LingoDeer</h3>
<p>Las apps son excelentes para aprender Hangeul (el alfabeto coreano) y construir vocabulario pasivo. Duolingo tiene gamificación efectiva para la constancia. El problema: <strong>ninguna app llega a TOPIK I Nivel 2</strong> por sí sola. La producción oral no se desarrolla, y la gramática se presenta de forma tan simplificada que muchos usuarios llegan a nivel A2 sin poder construir oraciones propias. Son una herramienta complementaria, no un programa completo.</p>

<h3>Tutores freelance en Italki o Preply</h3>
<p>Los tutores en plataformas internacionales cobran en dólares o euros. Para 4 sesiones de 1 hora mensuales, el costo puede rondar los USD 40–80 (unos $160.000–$320.000 COP). La ventaja es flexibilidad y acceso a hablantes nativos de Corea del Sur. La desventaja: la calidad varía enormemente. Un tutor puede ser nativo de coreano y no tener ninguna formación pedagógica. Para TOPIK, busca tutores que explícitamente mencionen preparación para el examen y pide referencias.</p>

<h3>Academia online con grupos</h3>
<p>El rango de $150.000–$350.000/mes cubre la mayoría de academias de coreano colombianas con grupos de 5–15 personas. A este precio obtienes estructura curricular, material de clase y cierta interacción oral. El límite es la atención individual — en un grupo de 10 personas, cada estudiante recibe máximo 6 minutos de producción oral por hora de clase. Para alcanzar el TOPIK, necesitas más práctica personalizada.</p>

<h3>Programa con tutor especializado</h3>
<p>Las clases con un tutor que tiene experiencia en TOPIK y en enseñar coreano a hispanohablantes son la opción más eficiente si tienes un objetivo claro. El tutor adapta cada clase a tus errores específicos, avanza a tu ritmo y puede diseñar el simulacro de TOPIK ajustado a tu nivel. El costo es mayor pero el tiempo hasta alcanzar el objetivo suele ser menor: un estudiante que hace 2 horas semanales de clases guiadas por un tutor puede avanzar más rápido que otro que hace 4 horas semanales de clase en grupo.</p>

<h2>Costo total para alcanzar cada nivel</h2>
<p>Partiendo de cero, esta es la inversión estimada para alcanzar cada nivel del coreano:</p>

<table>
  <thead><tr><th>Objetivo</th><th>Tiempo estimado</th><th>Inversión total (tutor)</th><th>Inversión total (grupo)</th></tr></thead>
  <tbody>
    <tr><td>A2 / Conversación básica</td><td>6–9 meses</td><td>$1.500.000–$2.700.000</td><td>$900.000–$1.575.000</td></tr>
    <tr><td>TOPIK I (Nivel 1–2)</td><td>9–14 meses</td><td>$2.250.000–$4.200.000</td><td>$1.350.000–$2.450.000</td></tr>
    <tr><td>TOPIK II (Nivel 3–4) / Beca GKS</td><td>18–24 meses</td><td>$4.500.000–$7.200.000</td><td>$2.700.000–$4.200.000</td></tr>
  </tbody>
</table>

<p>Estas cifras parecen altas, pero hay que comparar con el costo de oportunidad: una beca GKS cubre matrícula universitaria en Corea del Sur (valorada en USD 10.000–25.000 por año) y manutención. La inversión en preparación es claramente rentable si el objetivo es la beca.</p>

<h2>El costo del TOPIK en Colombia</h2>
<p>Además de las clases, hay que considerar el costo del examen mismo. El TOPIK en Colombia se presenta en el <strong>Centro Cultural Coreano</strong> en Bogotá (y en sedes universitarias en otras ciudades durante algunas convocatorias). El costo aproximado en 2026 es:</p>
<ul>
  <li><strong>TOPIK I:</strong> alrededor de $80.000–$120.000 COP por aplicación</li>
  <li><strong>TOPIK II:</strong> alrededor de $100.000–$150.000 COP por aplicación</li>
</ul>
<p>El examen se aplica dos veces al año en Colombia (generalmente abril y octubre). Inscríbete con anticipación porque los cupos se agotan rápido en Bogotá.</p>

<h2>¿Cómo elegir la opción correcta para tu objetivo?</h2>
<ul>
  <li><strong>Si quieres explorar si el coreano te gusta:</strong> empieza con una app (gratis) + YouTube. Antes de invertir, confirma que te motiva el idioma.</li>
  <li><strong>Si quieres conversación informal para ver dramas sin subtítulos:</strong> tutor freelance nativo + apps. Presupuesto: $150.000–$200.000/mes.</li>
  <li><strong>Si quieres el TOPIK I en 12 meses:</strong> academia con estructura curricular, preferiblemente clases con tutor o grupos pequeños (máx. 5 personas). Presupuesto: $250.000–$400.000/mes.</li>
  <li><strong>Si quieres la beca GKS o el TOPIK II:</strong> preparación especializada con tutor y simulacros del examen. Es la inversión más alta pero la más eficiente en tiempo.</li>
</ul>

<h2>WeLearn y las clases de coreano</h2>
<p>En WeLearn ofrecemos clases de coreano con tutor especializado, desde nivel cero hasta TOPIK II. Empezamos con una sesión de diagnóstico de pago para definir tu nivel real, tu objetivo y el plan exacto para alcanzarlo. Los precios están estructurados por paquetes de horas con descuento por volumen — sin contratos largos ni matrícula oculta.</p>
<p>Si quieres saber el precio exacto para tu nivel y objetivo, <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20saber%20el%20precio%20de%20las%20clases%20de%20coreano%20en%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o visita nuestra <a href="/precios">página de precios</a>.</p>
<p>Lee también: <a href="/blog/clases-de-coreano-online-colombia">Clases de coreano online en Colombia: guía para elegir bien</a> y <a href="/blog/cuanto-cuesta-aprender-ingles-colombia-2026">¿Cuánto cuesta aprender inglés en Colombia en 2026?</a>.</p>
    `,
  },
  // ── Article 41 ─────────────────────────────────────────────────────────────
  {
    slug: 'clases-de-aleman-online-colombia',
    title: 'Clases de alemán online en Colombia: guía para elegir bien y avanzar de verdad',
    description:
      'Cómo elegir clases de alemán online en Colombia: qué diferencia a un buen programa, qué exige el Goethe-Zertifikat y cuánto tiempo necesitas para alcanzar el nivel que necesitas para trabajar o migrar a Alemania.',
    metaTitle: 'Clases de alemán online en Colombia: cómo elegir',
    metaDescription:
      'Qué distingue a un buen programa de alemán, qué exige el Goethe-Zertifikat y cuánto tiempo real necesitas para trabajar o migrar.',
    date: '2026-05-30',
    readTime: 7,
    category: 'Alemán',
    tags: ['clases de alemán online Colombia', 'academia de alemán Colombia', 'aprender alemán Colombia', 'Goethe Zertifikat Colombia', 'alemán para trabajar en Alemania'],
    body: `
<h2>¿Por qué hay tanta demanda de alemán en Colombia?</h2>
<p>El alemán dejó de ser un idioma de nicho en Colombia. La demanda creció impulsada por tres factores concretos: la apertura del mercado laboral alemán a profesionales calificados de fuera de la Unión Europea (la <em>Fachkräfteeinwanderungsgesetz</em> o ley de inmigración de trabajadores calificados), el creciente número de colombianos que solicitan visa de trabajo o estudio en Alemania, y el interés en las becas DAAD y Humboldt. En 2024–2025, Colombia se convirtió en uno de los países latinoamericanos con mayor número de aplicantes al Goethe-Zertifikat.</p>
<p>El resultado es un mercado de clases de alemán que creció rápido sin que la calidad creciera al mismo ritmo. Esta guía te ayuda a encontrar la opción correcta.</p>

<h2>Define tu objetivo antes de buscar clases</h2>
<p>El camino correcto depende completamente de lo que quieres lograr:</p>
<ul>
  <li><strong>Visa de trabajo en Alemania (trabajo calificado):</strong> el nivel mínimo recomendado es <strong>B1</strong> para la mayoría de sectores, y <strong>B2–C1</strong> para salud, educación y áreas reguladas.</li>
  <li><strong>Estudiar en universidad alemana:</strong> la mayoría de programas en alemán exigen <strong>B2 o C1</strong> (TestDaF o DSH para admisión).</li>
  <li><strong>Beca DAAD:</strong> exige mínimo B2 certificado para muchos programas.</li>
  <li><strong>Migrar con tu pareja alemana (visa de reagrupación familiar):</strong> requiere demostrar <strong>A1</strong> del Goethe para la visa de entrada, y A2–B1 para la residencia permanente.</li>
  <li><strong>Trabajar en empresa alemana en Colombia:</strong> el nivel necesario depende de la empresa; muchas aceptan B1 funcional sin certificado.</li>
</ul>
<p>Si tu objetivo es el Goethe-Zertifikat, el enfoque es muy diferente al de las clases conversacionales. No lo confundas: tomar clases de alemán genéricas no te prepara para el Goethe a menos que el programa incluya simulacros del examen específico.</p>

<h2>Lo que diferencia un programa de alemán que funciona</h2>

<h3>1. Estructura gramatical explícita desde el inicio</h3>
<p>El alemán es un idioma de género gramatical (der/die/das), cuatro casos (nominativo, acusativo, dativo, genitivo) y orden variable de la oración. Estos no son detalles: son la estructura de todo el idioma. Un programa que evita la gramática "para no asustar" produce estudiantes que nunca pueden construir oraciones correctas por encima del A2. Busca un programa que aborde la gramática de forma sistemática y contextualizada — no que la evite.</p>

<h3>2. Pronunciación desde la primera semana</h3>
<p>El alemán tiene sonidos que no existen en español: la Ü (ü), la Ö (ö), el sonido "ch" (como en "ich"), el sonido "r" gutural, y las vocales largas vs. cortas. Aprenderlos mal desde el principio crea hábitos muy difíciles de corregir. Un buen programa incluye práctica de pronunciación con retroalimentación desde la primera sesión.</p>

<h3>3. Preparación específica para Goethe si ese es tu objetivo</h3>
<p>El Goethe-Zertifikat tiene un formato específico: Hören (escucha), Lesen (lectura), Schreiben (escritura) y Sprechen (conversación oral). La sección de Schreiben, en particular, penaliza errores gramaticales que no afectan la comunicación real pero sí el examen. Necesitas tutores que conozcan los criterios de evaluación actuales del Goethe, no solo que hablen alemán bien.</p>

<h3>4. Inmersión mínima diaria</h3>
<p>El alemán se aprende con práctica sostenida. La diferencia entre alguien que llega al B1 en 12 meses y alguien que llega en 20 meses generalmente no es el talento sino la inmersión: ¿cuántos minutos al día escuchas, lees o piensas en alemán fuera de clase? Un buen programa da herramientas para la práctica diaria autónoma — podcasts, lecturas graduadas, apps complementarias — no solo las clases.</p>

<h2>Señales de alerta al elegir clases de alemán</h2>
<ul>
  <li><strong>Promesas de "alemán en 3 meses":</strong> el alemán es clasificado por el Instituto de Servicio Exterior de EE.UU. como un idioma de dificultad media-alta para hispanohablantes. Alcanzar un B1 funcional toma entre 10 y 16 meses con dedicación seria — no 3 meses.</li>
  <li><strong>Sin énfasis en los casos gramaticales:</strong> si el programa minimiza "der/die/das" o los casos, el estudiante llegará a un punto (A2–B1) donde no puede avanzar sin volver atrás.</li>
  <li><strong>Grupos de más de 8 personas para alemán inicial:</strong> los errores de pronunciación y gramática en los primeros meses necesitan corrección individual inmediata. En grupos grandes no se puede dar esa atención.</li>
  <li><strong>Tutor que solo "habla alemán bien":</strong> un hablante nativo de alemán sin formación pedagógica puede enseñar conversación básica pero raramente puede preparar para el Goethe-Zertifikat o explicar la gramática de forma sistemática a hispanohablantes.</li>
</ul>

<h2>¿Cuánto tiempo necesitas para alcanzar cada nivel?</h2>

<table>
  <thead><tr><th>Nivel</th><th>Horas de estudio</th><th>Examen Goethe</th><th>Alcance</th></tr></thead>
  <tbody>
    <tr><td>A1</td><td>80–120 h</td><td>Goethe A1 / Start Deutsch 1</td><td>Frases básicas, presentación, visa familiar</td></tr>
    <tr><td>A2</td><td>200–300 h</td><td>Goethe A2</td><td>Comunicación cotidiana simple</td></tr>
    <tr><td>B1</td><td>350–500 h</td><td>Goethe B1 / Zertifikat Deutsch</td><td>Visa de trabajo; comunicación laboral básica</td></tr>
    <tr><td>B2</td><td>600–900 h</td><td>Goethe B2</td><td>Trabajo en sectores regulados; posgrados</td></tr>
    <tr><td>C1</td><td>1.000–1.400 h</td><td>Goethe C1 (GDS)</td><td>Trabajo profesional avanzado; docentes</td></tr>
  </tbody>
</table>

<p>Con 5–6 horas semanales de estudio activo (clases + práctica propia), puedes alcanzar el B1 en 14–18 meses partiendo de cero. Para B2 o C1, el tiempo se extiende porque la gramática avanzada del alemán (subjuntivo II, cláusulas relativas complejas, compuestos nominales) requiere mucho tiempo de exposición.</p>

<h2>Preguntas que debes hacer antes de inscribirte</h2>
<ol>
  <li>¿El tutor tiene formación específica en enseñanza de alemán (DaF: Deutsch als Fremdsprache)?</li>
  <li>¿El programa incluye práctica de los 4 componentes del Goethe desde el nivel que me interesa?</li>
  <li>¿Con qué frecuencia hacen simulacros del examen Goethe con feedback?</li>
  <li>¿El programa evalúa mi nivel antes de empezar y me ubica en el punto correcto?</li>
  <li>¿Qué recursos recomiendan para práctica autónoma entre clases?</li>
</ol>

<h2>WeLearn y las clases de alemán online</h2>
<p>En WeLearn ofrecemos clases de alemán con tutores especializados en DaF (Deutsch als Fremdsprache) y en preparación del Goethe-Zertifikat. El proceso empieza con una sesión de diagnóstico de pago que evalúa tu nivel actual, entiende tu objetivo (visa de trabajo, Goethe B1, beca DAAD) y diseña el plan exacto para alcanzarlo. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20empezar%20clases%20de%20alem%C3%A1n%20con%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o visita nuestra <a href="/clases-de-aleman">página de clases de alemán</a> para más información.</p>
<p>Lee también: <a href="/blog/goethe-zertifikat-guia-completa-colombia">Goethe-Zertifikat: guía completa para colombianos</a> y <a href="/blog/clases-de-ingles-online-colombia">Clases de inglés online en Colombia: cómo elegir bien</a>.</p>
    `,
  },
  // ── Article 42 ─────────────────────────────────────────────────────────────
  {
    slug: 'clases-de-frances-online-colombia',
    title: 'Clases de francés desde cero en Colombia, en línea o en Bucaramanga',
    description:
      'Practica una primera conversación, elige cómo recibir correcciones y compara opciones para viajar, trabajar o preparar el DELF.',
    metaTitle: 'Clases de francés desde cero | Cómo elegir en Colombia',
    metaDescription:
      'Ensaya tu primera conversación en francés. Compara clases online y presenciales en Bucaramanga, horarios y formas de practicar con tu tutor.',
    date: '2026-05-30',
    updatedDate: '2026-12-16',
    readTime: 4,
    category: 'Francés',
    tags: ['clases de francés online Colombia', 'aprender francés', 'DELF Colombia'],
    body: `
<h2>¿Puedo empezar clases de francés desde cero?</h2>
<p>Sí. Puedes empezar por escuchar una pregunta corta, reconocer dos respuestas posibles y decir la que corresponde. En Idiomas WeLearn puedes estudiar francés con tutor por videollamada desde Colombia o en la sede de Sotomayor, Bucaramanga. Para elegir, piensa en qué horario podrás practicar en voz alta y en qué situación quieres desenvolverte.</p>
<p>Si ya sabes qué modalidad te conviene, revisa las <a href="/clases-de-frances">clases de francés y la disponibilidad de tutores</a>. Las clases y el diagnóstico con tutor tienen costo.</p>

<h2>Tu primera conversación en una cafetería</h2>
<p>Imagina que entras a pedir un cruasán. Puedes decir <strong>«Bonjour, je voudrais un croissant, s’il vous plaît»</strong>. Ahora escucha mentalmente la respuesta de quien te atiende.</p>
<p><strong>«Sur place ou à emporter ?»</strong></p>
<p>Te pregunta si vas a comer allí o si lo quieres para llevar. Si tienes prisa, responde <em>«À emporter, merci»</em>. Si te vas a sentar, elige <em>«Sur place, merci»</em>.</p>
<p>Haz una segunda vuelta. Sustituye <em>un croissant</em> por <em>deux croissants</em> y pide dos. En la pronunciación habitual de <em>deux croissants</em>, la <em>x</em> y la <em>s</em> finales quedan en silencio. La cantidad la oyes en la palabra <em>deux</em>. Graba las dos versiones y pídele a alguien que identifique cuántos pediste en cada una.</p>

<h2>¿Cómo sabes si la clase online te ayuda a conversar?</h2>
<p>Antes de inscribirte, pregunta por una actividad que incluya una respuesta inesperada. Supón que ya no quedan cruasanes y escuchas <em>«Il reste des pains au chocolat»</em>. Puedes preguntar <em>«Combien ça coûte ?»</em> para conocer el precio. Preparar ese cambio te ayuda a decidir qué decir cuando la conversación toma otro rumbo.</p>
<ul>
<li><strong>Escucha.</strong> Pide que te repitan la frase primero despacio y después a velocidad natural. ¿Qué palabra logras reconocer ahora?</li>
<li><strong>Corrección.</strong> Pregunta si podrás volver a decir la frase inmediatamente después de recibir una indicación del tutor.</li>
<li><strong>Seguimiento.</strong> Guarda una respuesta breve y repite el ejercicio una semana más tarde, con otro producto o cantidad.</li>
</ul>

<h2>¿Qué practicar según tu objetivo?</h2>
<table>
<thead><tr><th>Objetivo</th><th>Una tarea para probar en clase</th><th>Señal de avance</th></tr></thead>
<tbody>
<tr><td>Viajar</td><td>Cambiar una reserva para mañana.</td><td>Entiendes y confirmas la nueva hora.</td></tr>
<tr><td>Trabajar</td><td>Resumir una reunión y proponer el próximo paso.</td><td>Tu interlocutor sabe quién hará cada tarea y cuándo.</td></tr>
<tr><td>Preparar el DELF</td><td>Resolver una tarea de muestra del nivel que necesitas.</td><td>Puedes identificar el criterio que vas a trabajar y mejorar tu segunda respuesta.</td></tr>
</tbody></table>
<p>Si quieres hablar de tus planes, cambia <em>«Je vais étudier ce soir»</em> por <em>«Je vais travailler ce soir»</em>. Pasaste de «voy a estudiar» a «voy a trabajar». Prueba la <a href="/practica/frances/a1/gramatica/futur-proche">lección de futur proche con ejercicios</a> para cambiar también la persona.</p>

<h2>¿Cómo comparar precio, horario y acompañamiento?</h2>
<p>Solicita el precio total, cuántas sesiones incluye, cuánto dura cada sesión y qué correcciones recibirás entre clases. Si te preparas para una certificación, pregunta si el plan cubre la revisión de escritos y la práctica oral. Confirma con la institución destinataria el título y nivel que acepta. Consulta la <a href="/blog/delf-dalf-guia-preparacion-colombianos">guía de DELF y DALF</a> si ese es tu objetivo.</p>
<p>Al <a href="/clases-de-frances">consultar los horarios de francés con WeLearn</a>, indica qué sabes hacer, qué te cuesta y en qué franjas de la semana puedes practicar. Así el equipo podrá proponerte una ruta y explicarte su costo.</p>
    `,
  },
  // ── Article 43 ─────────────────────────────────────────────────────────────
  {
    slug: 'clases-de-italiano-online-colombia',
    title: 'Cómo elegir clases de italiano online en Colombia',
    description:
      'Prueba una conversación en una cafetería, compara el costo por hora y descubre qué pedirle a un tutor si vas a viajar o preparar el CILS o el CELI.',
    metaTitle: 'Clases de italiano online en Colombia | Qué preguntar',
    metaDescription:
      'Compara clases de italiano online por precio, conversación y correcciones. Prueba un diálogo para viajar y revisa qué preguntar si preparas CILS o CELI.',
    date: '2026-05-30',
    updatedDate: '2026-12-16',
    readTime: 4,
    category: 'Italiano',
    tags: ['clases de italiano online Colombia', 'aprender italiano', 'CILS Colombia'],
    body: `
<h2>¿Cómo son las clases de italiano online con tutor?</h2>
<p>En WeLearn estudias por videollamada desde Colombia. Le cuentas al tutor para qué necesitas el italiano y qué sabes hacer hoy. Si tu meta es viajar, una tarea útil es pedir algo, entender una pregunta inesperada y responderla. Si vas a presentar el CILS o el CELI, conviene practicar con tareas de la prueba que elegiste y revisar los errores según el nivel que te piden.</p>
<p>Para conocer el precio de las clases, los horarios disponibles y la opción presencial en Sotomayor, Bucaramanga, consulta las <a href="/clases-de-italiano">modalidades de italiano con tutor</a>. Las clases y el diagnóstico con tutor tienen costo.</p>

<h2>¿Puedes pedir un café si te cambian la pregunta?</h2>
<p>Lee en voz alta <strong>«Buongiorno, vorrei un caffè, per favore»</strong>. Acabas de decir «Buenos días, quisiera un café, por favor». Cambia <em>un caffè</em> por <em>un tè</em> para pedir un té. Ahora imagina que quien te atiende te pregunta <em>«Con limone o senza?»</em>.</p>
<ul>
<li>Si quieres limón, responde <em>«Con limone, grazie»</em>.</li>
<li>Si lo prefieres sin limón, di <em>«Senza, grazie»</em>.</li>
<li>Si te perdiste, prueba <em>«Può ripetere più lentamente, per favore?»</em>. Le pides que repita más despacio.</li>
</ul>
<p>Tapa las respuestas, grábate con el celular y vuelve a intentarlo. Ahora pide dos cafés. ¿Dijiste <em>«due caffè»</em>? En este caso, la palabra <em>caffè</em> se mantiene igual. Esa pequeña variación permite comprobar si puedes adaptar la frase.</p>

<h2>Tres preguntas para comparar cursos de italiano por videollamada</h2>
<table>
<thead><tr><th>Pregunta</th><th>Qué buscar en la respuesta</th></tr></thead>
<tbody>
<tr><td>¿Cuánto voy a hablar en clase?</td><td>Pide un ejemplo de una actividad y averigua cuántas veces podrás intervenir y volver a probar.</td></tr>
<tr><td>¿Cómo me corregirán?</td><td>Una explicación concreta, un modelo y una segunda oportunidad de decir la frase. Prueba con <em>pala</em> (pala) y <em>palla</em> (pelota) para escuchar la doble consonante.</td></tr>
<tr><td>¿Qué haré entre sesiones?</td><td>Una tarea que puedas repetir. Por ejemplo, escuchar tres pedidos, identificar cantidades y grabar tu propio pedido.</td></tr>
</tbody></table>

<h2>¿Cuánto cuestan las clases de italiano online en Colombia?</h2>
<p>Para comparar dos cotizaciones, lleva ambas a la misma duración. Multiplica el número de sesiones por los minutos de cada una y divide el total por 60. Luego divide el precio del plan por esas horas. Ocho sesiones de 45 minutos, por ejemplo, suman seis horas de clase. Pregunta qué materiales están incluidos, cuánto cuesta el diagnóstico y qué ocurre si necesitas cambiar una fecha.</p>

<h2>¿Qué conviene practicar si tienes una fecha límite?</h2>
<p>Elige una tarea que puedas repetir cada semana y guarda la primera grabación. Para un viaje, intenta resolver una reserva con un cambio de fecha. Para trabajar, presenta en italiano una decisión que tomaste y explica por qué. Al comparar grabaciones, anota cuántas veces recurriste al español y qué pregunta ya puedes responder sin leer.</p>
<p>Si una institución te pide un certificado, confirma con ella el examen, la versión y el nivel que acepta antes de comprar un curso. Lleva la fecha límite a tu tutor y pídele una muestra de cómo corregiría tu producción escrita y oral. Puedes empezar con la <a href="/blog/cils-celi-certificacion-italiano-colombia">guía de preparación para CILS y CELI</a>.</p>

<h2>¿Con qué información pedir una propuesta?</h2>
<p>Un mensaje útil sería «Quiero conversar en italiano durante un viaje. Entiendo saludos, pero me cuesta responder. Puedo estudiar los martes y jueves después de las seis, hora de Colombia. ¿Qué horarios tienen y cuánto cuesta el plan con tutor?».</p>
<p><a href="/clases-de-italiano">Consulta las clases de italiano online o en Bucaramanga</a> y adapta ese mensaje a tu objetivo.</p>
    `,
  },
  // ── Article 44 ─────────────────────────────────────────────────────────────
  {
    slug: 'clases-de-portugues-online-colombia',
    title: 'Clases de portugués online en Colombia: guía para elegir bien',
    description:
      'Cómo elegir clases de portugués online en Colombia: qué diferencia un programa serio, cuánto tiempo necesitas para el Celpe-Bras y por qué el portugués brasileño es estratégico para colombianos en 2026.',
    metaTitle: 'Clases de portugués online en Colombia: cómo elegir',
    metaDescription:
      'Qué distingue a un programa serio, cuánto tiempo necesitas para el Celpe-Bras y por qué el portugués brasileño es estratégico.',
    date: '2026-05-30',
    readTime: 6,
    category: 'Portugués',
    tags: ['clases de portugués online Colombia', 'academia de portugués Colombia', 'aprender portugués Colombia', 'Celpe-Bras Colombia', 'portugués brasileño Colombia'],
    body: `
<h2>Por qué el portugués es estratégico para colombianos en 2026</h2>
<p>Colombia y Brasil comparten frontera (Leticia–Tabatinga), una creciente relación comercial y un mercado laboral cada vez más interconectado. Brasil es la 9ª economía mundial: tiene las mejores universidades de América Latina (USP, Unicamp, UFRJ) y un mercado laboral que activamente busca profesionales latinoamericanos en sectores como tecnología, energía, agro y fintech. Para los colombianos, el portugués brasileño es el segundo idioma con mejor retorno de inversión después del inglés — y el más rápido de aprender.</p>
<p>Sin embargo, la demanda de clases de portugués creció más rápido que la calidad de la oferta. Esta guía te ayuda a encontrar el programa correcto.</p>

<h2>Define tu objetivo: brasileño vs. europeo</h2>
<p>El portugués de Brasil y el de Portugal son el mismo idioma con variantes importantes de pronunciación, vocabulario y registro formal. El Celpe-Bras (el examen oficial brasileño) evalúa exclusivamente el portugués de Brasil. Si tu objetivo es estudiar o trabajar en Brasil, aprender el portugués europeo primero es un error que ralentiza tu progreso.</p>
<p>Los objetivos más comunes de colombianos que estudian portugués:</p>
<ul>
  <li><strong>Acceder a universidades brasileñas:</strong> el Celpe-Bras Intermediário Superior es el mínimo para la mayoría de programas de posgrado en la USP, Unicamp y la UFRJ. Las universidades públicas brasileñas tienen bajísimo costo para extranjeros.</li>
  <li><strong>Trabajar en empresa brasileña en Colombia o en Brasil:</strong> el nivel funcional mínimo es B1 equivalente (Intermediário del Celpe-Bras).</li>
  <li><strong>Homologar títulos profesionales en Brasil:</strong> médicos, abogados e ingenieros colombianos que quieren ejercer en Brasil deben demostrar nivel de portugués — el Celpe-Bras es el examen aceptado.</li>
  <li><strong>Fluidez conversacional para comercio Colombia-Brasil:</strong> el creciente intercambio comercial en el corredor Bogotá–Leticia–Manaus y en el Eje Cafetero crea demanda de profesionales bilingües.</li>
</ul>

<h2>Lo que diferencia un buen programa de portugués brasileño</h2>

<h3>1. Enfoque en el portugués de Brasil desde el inicio</h3>
<p>Un tutor que enseña portugués europeo mezclado con brasileño crea confusión. Las diferencias de pronunciación (la reducción vocálica brasileña, el "você" vs "tu", las gírias), de vocabulario (ônibus vs autocarro, celular vs telemóvel) y de registro son significativas. Si tu objetivo es el Celpe-Bras, el programa debe ser 100% brasileño.</p>

<h3>2. Preparación para las tarefas del Celpe-Bras</h3>
<p>El Celpe-Bras no evalúa gramática aislada. Evalúa si puedes usar el portugués para hacer cosas reales: escribir una carta de reclamación, dar una opinión sobre un texto, participar en una conversación sobre un tema de la actualidad brasileña. Los tutores que no conocen el formato específico del Celpe-Bras no pueden prepararte adecuadamente — aunque hablen portugués perfectamente.</p>

<h3>3. Cultura e idioma integrados</h3>
<p>El portugués de Brasil está profundamente ligado a la cultura: música (sertanejo, forró, MPB), televisión (Globo), jerga regional y humor. Un buen programa integra cultura desde el principio — no como "bonus", sino como parte del método. Los candidatos que solo estudian gramática sin exposición cultural siempre tienen una comprensión auditiva débil en el Celpe-Bras.</p>

<h3>4. Producción oral constante</h3>
<p>El Celpe-Bras tiene una parte oral significativa (Interação Oral): una conversación de 20 minutos con un evaluador sobre textos y temas de la actualidad. Los programas que no practican conversación desde el inicio producen candidatos que leen bien pero fallan en la parte oral.</p>

<h2>Señales de alerta al elegir un curso de portugués</h2>
<ul>
  <li><strong>El tutor mezcla portugués de Brasil con el de Portugal:</strong> son variantes que se pueden aprender simultáneamente a nivel avanzado, pero para principiantes crea interferencia.</li>
  <li><strong>No incluye material auditivo auténtico brasileño:</strong> series como "Narcos: México" en doblaje brasileño o "3%" en Netflix, podcasts como "Café Brasil" — son herramientas básicas que un buen tutor usa.</li>
  <li><strong>No hay práctica de escritura al estilo Celpe-Bras:</strong> las "tarefas escritas" del Celpe-Bras tienen un formato específico que hay que practicar repetidamente.</li>
  <li><strong>Promesas de "portugués en 2 meses":</strong> el portugués es rápido para hispanohablantes, pero alcanzar el Intermediário Superior del Celpe-Bras toma 10–16 meses de práctica constante — no semanas.</li>
</ul>

<h2>¿Cuánto tiempo necesitas para el Celpe-Bras?</h2>
<table>
  <thead><tr><th>Nivel Celpe-Bras</th><th>Horas de estudio</th><th>Alcance</th></tr></thead>
  <tbody>
    <tr><td>Intermediário</td><td>250–400 h</td><td>Comunicación básica; contextos simples</td></tr>
    <tr><td>Intermediário Superior</td><td>450–650 h</td><td>Universidades brasileñas; trabajo de equipo</td></tr>
    <tr><td>Avançado</td><td>700–1.000 h</td><td>Trabajo profesional; homologación de títulos</td></tr>
    <tr><td>Superior</td><td>1.100–1.400 h</td><td>Docencia; traducción; medicina en Brasil</td></tr>
  </tbody>
</table>
<p>Los hispanohablantes llegan al Intermediário 30–40% más rápido que los hablantes de inglés — principalmente en comprensión lectora y producción escrita. La comprensión oral con acento carioca o paulista toma más tiempo.</p>

<h2>WeLearn y las clases de portugués online</h2>
<p>En WeLearn preparamos para el Celpe-Bras con tutores especializados en portugués brasileño. La clase diagnóstico de pago evalúa tu nivel y define el camino exacto hacia el nivel que necesitas. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20empezar%20clases%20de%20portugu%C3%A9s%20con%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o visita nuestra <a href="/clases-de-portugues">página de clases de portugués</a>.</p>
<p>Lee también: <a href="/blog/celpe-bras-que-es-como-prepararse">Celpe-Bras: qué es, requisitos y cómo prepararse desde Colombia</a> y <a href="/blog/clases-de-italiano-online-colombia">Clases de italiano online en Colombia: guía para elegir bien</a>.</p>
    `,
  },
  // ── Article 45 ─────────────────────────────────────────────────────────────
  {
    slug: 'cuanto-cuesta-aprender-aleman-colombia-2026',
    title: '¿Cuánto cuesta aprender alemán en Colombia en 2026? Guía de precios y opciones',
    description:
      'Precios reales de clases de alemán en Colombia en 2026: apps, academias, tutores particulares y preparación Goethe-Zertifikat. Cuánto necesitas invertir para llegar al B1 y qué opciones ofrecen mejor relación costo-beneficio.',
    metaTitle: 'Cuánto cuesta aprender alemán en Colombia en 2026',
    metaDescription:
      'Precios reales de apps, academias, tutores particulares y preparación del Goethe-Zertifikat, y cuánto hay que invertir por nivel.',
    date: '2026-05-30',
    readTime: 6,
    category: 'Alemán',
    tags: ['cuánto cuesta aprender alemán Colombia', 'precio clases de alemán Colombia', 'academia de alemán Bucaramanga', 'Goethe preparación costo Colombia', 'aprender alemán 2026'],
    body: `
<h2>¿Por qué el alemán tiene una demanda creciente en Colombia?</h2>
<p>Desde 2023, la demanda de alemán en Colombia creció impulsada por tres factores: la nueva ley alemana de inmigración laboral (<em>Fachkräfteeinwanderungsgesetz</em>) que abrió cupos para profesionales calificados latinoamericanos, el aumento de colombianos que solicitan visas de trabajo y posgrado en Alemania, y el interés en las becas DAAD y Humboldt. La consecuencia directa: más personas buscan clases de alemán — y los precios varían enormemente.</p>
<p>Esta guía te da los precios reales del mercado colombiano en 2026 para que tomes una decisión informada.</p>

<h2>Cuánto cuesta aprender alemán: comparación de opciones</h2>
<table>
  <thead><tr><th>Opción</th><th>Costo mensual (COP)</th><th>Pros</th><th>Contras</th></tr></thead>
  <tbody>
    <tr><td>Apps (Duolingo, Babbel)</td><td>$0–$60.000</td><td>Flexible, económico</td><td>No cubre gramática avanzada, no sirve para Goethe</td></tr>
    <tr><td>YouTube / gratuito</td><td>$0</td><td>Abundante contenido</td><td>Sin estructura, sin retroalimentación, sin progresión clara</td></tr>
    <tr><td>Academia grupal en Colombia</td><td>$200.000–$400.000</td><td>Estructura, comunidad</td><td>Ritmo lento (A1 puede tomar 1–2 años), grupos grandes</td></tr>
    <tr><td>Instituto Goethe (presencial)</td><td>$400.000–$800.000</td><td>Calidad reconocida, certificación propia</td><td>Caro, no siempre disponible en todas las ciudades</td></tr>
    <tr><td>Tutor particular online</td><td>$300.000–$700.000</td><td>Ritmo personalizado, feedback inmediato</td><td>Calidad varía según tutor</td></tr>
    <tr><td>WeLearn (con tutor especializado)</td><td>Según intensidad · diagnóstico de pago</td><td>Plan personalizado, prep Goethe, diagnóstico de pago</td><td>Requiere compromiso mínimo de estudio autónomo</td></tr>
  </tbody>
</table>

<h2>Inversión total por nivel para el Goethe-Zertifikat</h2>
<table>
  <thead><tr><th>Meta</th><th>Inversión total estimada</th><th>Tiempo con WeLearn (2 clases/semana)</th></tr></thead>
  <tbody>
    <tr><td>Goethe A1 (visa familiar)</td><td>$1,8M–$3,5M COP</td><td>5–7 meses</td></tr>
    <tr><td>Goethe B1 (visa trabajo, ciudadanía)</td><td>$5M–$10M COP</td><td>14–20 meses</td></tr>
    <tr><td>Goethe B2 (universidad alemana)</td><td>$8M–$15M COP</td><td>20–28 meses</td></tr>
    <tr><td>Goethe C1 (trabajo profesional)</td><td>$12M–$22M COP</td><td>28–36 meses</td></tr>
  </tbody>
</table>
<p>A esto se añade el costo del examen Goethe: entre $400.000 y $750.000 COP según el nivel y el centro de examinación (el Instituto Goethe en Bogotá o aliados en otras ciudades). El Goethe se puede repetir si no se pasa, sin restricciones de intentos.</p>

<h2>¿Qué incluye y qué no en los precios de academias?</h2>
<p>Al comparar precios, pregunta siempre:</p>
<ul>
  <li><strong>¿El precio incluye materiales?</strong> Los libros Netzwerk, Schritte Plus o Aspekte (estándar para Goethe) cuestan entre $80.000 y $180.000 COP adicionales.</li>
  <li><strong>¿Hay evaluaciones del progreso?</strong> Un programa de calidad evalúa tu nivel cada 4–6 semanas y ajusta el plan.</li>
  <li><strong>¿Incluye práctica de los 4 componentes del Goethe?</strong> Hören (escucha), Lesen (lectura), Schreiben (escritura) y Sprechen (conversación). Muchos programas omiten el Speaking.</li>
  <li><strong>¿El tutor tiene formación en DaF (Deutsch als Fremdsprache)?</strong> No es lo mismo un hablante nativo que alguien formado en enseñanza de alemán como lengua extranjera.</li>
</ul>

<h2>WeLearn y las clases de alemán</h2>
<p>En WeLearn ofrecemos clases de alemán diseñadas según tu nivel y tu objetivo. Si tu meta es el Goethe B1, preparamos específicamente los 4 módulos del examen. La primera sesión de diagnóstico es de pago. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20saber%20el%20precio%20de%20las%20clases%20de%20alem%C3%A1n%20en%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o visita nuestra <a href="/clases-de-aleman">página de clases de alemán</a>.</p>
<p>Lee también: <a href="/blog/goethe-zertifikat-guia-completa-colombia">Goethe-Zertifikat: guía completa para colombianos</a> y <a href="/blog/cuanto-cuesta-aprender-ingles-colombia-2026">¿Cuánto cuesta aprender inglés en Colombia en 2026?</a>.</p>
    `,
  },
  // ── Article 46 ─────────────────────────────────────────────────────────────
  {
    slug: 'cuanto-cuesta-aprender-frances-colombia-2026',
    title: '¿Cuánto cuesta aprender francés en Colombia en 2026? Guía de precios y opciones',
    description:
      'Precios reales de clases de francés en Colombia en 2026: Alianza Francesa, academias, tutores online y preparación DELF. Cuánto necesitas invertir para llegar al B2 y qué opción tiene mejor costo-beneficio.',
    metaTitle: 'Cuánto cuesta aprender francés en Colombia en 2026',
    metaDescription:
      'Precios reales de la Alianza Francesa, academias, tutores online y preparación del DELF, y cuánto hay que invertir por nivel.',
    date: '2026-05-30',
    readTime: 6,
    category: 'Francés',
    tags: ['cuánto cuesta aprender francés Colombia', 'precio clases de francés Colombia', 'Alianza Francesa precio Colombia', 'DELF preparación costo Colombia', 'aprender francés 2026'],
    body: `
<h2>La demanda de francés en Colombia en 2026</h2>
<p>El francés es el segundo idioma más estudiado en Colombia después del inglés. La demanda está impulsada por múltiples factores: el programa de becas Eiffel del gobierno francés atrae a profesionales y estudiantes de posgrado; el francés es requerido para la ciudadanía francesa cuando se solicita por residencia (B1 mínimo); y los sectores de petróleo, minería, telecomunicaciones y diplomacia tienen vínculos directos con países francófonos. El resultado: una oferta de clases de francés muy variada en precio y calidad.</p>

<h2>Cuánto cuesta aprender francés: comparación de opciones</h2>
<table>
  <thead><tr><th>Opción</th><th>Costo mensual (COP)</th><th>Pros</th><th>Contras</th></tr></thead>
  <tbody>
    <tr><td>Apps (Duolingo, Babbel)</td><td>$0–$60.000</td><td>Flexible, vocabulario básico</td><td>No sirve para DELF, no desarrolla producción oral real</td></tr>
    <tr><td>YouTube / recursos gratuitos</td><td>$0</td><td>Contenido variado</td><td>Sin estructura progresiva ni retroalimentación</td></tr>
    <tr><td>Alianza Francesa (presencial)</td><td>$350.000–$600.000</td><td>Calidad reconocida, certificación DELF in-house</td><td>Caro, grupos grandes, ritmo lento</td></tr>
    <tr><td>Academia grupal online</td><td>$150.000–$350.000</td><td>Más flexible que presencial</td><td>Grupos de hasta 15 personas, poco tiempo de speaking</td></tr>
    <tr><td>Tutor particular online</td><td>$250.000–$600.000</td><td>Ritmo personalizado</td><td>Calidad varía; no todos conocen el DELF</td></tr>
    <tr><td>WeLearn (con tutor especializado)</td><td>Según intensidad · diagnóstico de pago</td><td>Plan personalizado, prep DELF, diagnóstico de pago</td><td>Requiere práctica autónoma diaria</td></tr>
  </tbody>
</table>

<h2>Inversión total por nivel para el DELF/DALF</h2>
<table>
  <thead><tr><th>Meta</th><th>Inversión total estimada</th><th>Tiempo con WeLearn (2 clases/semana)</th></tr></thead>
  <tbody>
    <tr><td>DELF A2</td><td>$2,5M–$5M COP</td><td>5–8 meses</td></tr>
    <tr><td>DELF B1 (ciudadanía francesa)</td><td>$5M–$10M COP</td><td>10–16 meses</td></tr>
    <tr><td>DELF B2 (universidad francesa)</td><td>$9M–$17M COP</td><td>18–26 meses</td></tr>
    <tr><td>DALF C1 (beca Eiffel, posgrado)</td><td>$14M–$25M COP</td><td>26–36 meses</td></tr>
  </tbody>
</table>
<p>El costo del examen DELF oscila entre $250.000 y $500.000 COP según el nivel y el centro de examinación (Alianza Francesa, universidades aliadas). El DALF C1/C2 es más caro. Los diplomas DELF/DALF no tienen vencimiento — son válidos de por vida.</p>

<h2>La Alianza Francesa vs. tutor particular: ¿qué elegir?</h2>
<p>La Alianza Francesa ofrece un entorno institucional reconocido y la posibilidad de hacer el DELF directamente en sus instalaciones. Sin embargo, sus grupos son de 12–20 personas, el ritmo no se adapta al estudiante individual y el costo es significativamente más alto que tutores especializados. Para alguien con un objetivo de tiempo definido (como preparar el DELF B1 para ciudadanía en 12 meses), un tutor con experiencia en DELF suele ser más eficiente y económico.</p>
<p>Para estudiantes sin objetivo de examen que solo quieren conversación básica, la Alianza Francesa o grupos son válidos. Para todo objetivo con fecha límite o nivel B1+, un tutor especializado es la opción más efectiva.</p>

<h2>WeLearn y las clases de francés</h2>
<p>En WeLearn ofrecemos clases de francés con preparación DELF incluida si ese es tu objetivo. La primera sesión de diagnóstico es de pago. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20saber%20el%20precio%20de%20las%20clases%20de%20franc%C3%A9s%20en%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o visita nuestra <a href="/clases-de-frances">página de clases de francés</a>.</p>
<p>Lee también: <a href="/blog/delf-dalf-guia-preparacion-colombianos">DELF y DALF: la guía completa para colombianos</a> y <a href="/blog/cuanto-cuesta-aprender-ingles-colombia-2026">¿Cuánto cuesta aprender inglés en Colombia en 2026?</a>.</p>
    `,
  },
  // ── Article 47 ─────────────────────────────────────────────────────────────
  {
    slug: 'cuanto-cuesta-aprender-italiano-colombia-2026',
    title: '¿Cuánto cuesta aprender italiano en Colombia en 2026? Guía de precios',
    description:
      'Precios reales de clases de italiano en Colombia en 2026: apps, Dante Alighieri, tutores online y preparación CILS. Cuánto necesitas invertir para el B1 de ciudadanía italiana y qué opción ofrece mejor costo-beneficio.',
    metaTitle: 'Cuánto cuesta aprender italiano en Colombia en 2026',
    metaDescription:
      'Precios reales de apps, la Dante Alighieri, tutores online y preparación del CILS, y cuánto hay que invertir para llegar al B1.',
    date: '2026-05-30',
    readTime: 5,
    category: 'Italiano',
    tags: ['cuánto cuesta aprender italiano Colombia', 'precio clases de italiano Colombia', 'Instituto Dante Alighieri Colombia', 'CILS preparación costo Colombia', 'italiano ciudadanía italiana costo'],
    body: `
<h2>¿Por qué más colombianos estudian italiano en 2026?</h2>
<p>Tres factores impulsan el interés en italiano en Colombia: la posibilidad de solicitar ciudadanía italiana por descenso o por residencia (el B1 es requerido para la vía por naturalización), el atractivo de las universidades italianas (con costos de matrícula muy bajos para extranjeros), y la demanda en sectores como diseño, moda, restauración de arte y gastronomía. El italiano también es el idioma más fácil para hispanohablantes — lo que hace que la inversión sea menor comparada con el alemán o el francés.</p>

<h2>Cuánto cuesta aprender italiano: comparación de opciones</h2>
<table>
  <thead><tr><th>Opción</th><th>Costo mensual (COP)</th><th>Pros</th><th>Contras</th></tr></thead>
  <tbody>
    <tr><td>Apps (Duolingo, Babbel)</td><td>$0–$60.000</td><td>Vocabulario básico, flexible</td><td>No sirve para CILS/CELI, sin gramática estructurada</td></tr>
    <tr><td>YouTube / recursos gratuitos</td><td>$0</td><td>Contenido variado</td><td>Sin estructura ni feedback</td></tr>
    <tr><td>Dante Alighieri (presencial)</td><td>$250.000–$500.000</td><td>Reconocimiento institucional, materiales oficiales</td><td>Grupos grandes, ritmo fijo, no siempre en tu ciudad</td></tr>
    <tr><td>Academia grupal online</td><td>$120.000–$300.000</td><td>Asequible</td><td>Poco tiempo de speaking, ritmo no adaptable</td></tr>
    <tr><td>Tutor particular online</td><td>$200.000–$500.000</td><td>Ritmo personalizado</td><td>Calidad varía mucho</td></tr>
    <tr><td>WeLearn (con tutor especializado)</td><td>Según intensidad · diagnóstico de pago</td><td>Plan personalizado, prep CILS, diagnóstico de pago</td><td>Requiere práctica diaria autónoma</td></tr>
  </tbody>
</table>

<h2>Inversión total por nivel para el CILS</h2>
<table>
  <thead><tr><th>Meta</th><th>Inversión total estimada</th><th>Tiempo con WeLearn (2 clases/semana)</th></tr></thead>
  <tbody>
    <tr><td>CILS A2 (conversación básica)</td><td>$1,5M–$3M COP</td><td>3–5 meses</td></tr>
    <tr><td>CILS B1 — UNO (ciudadanía italiana)</td><td>$3,5M–$7M COP</td><td>7–12 meses</td></tr>
    <tr><td>CILS B2 — DUE (universidad italiana)</td><td>$6M–$12M COP</td><td>12–18 meses</td></tr>
    <tr><td>CILS C1 — TRE (trabajo profesional)</td><td>$10M–$18M COP</td><td>18–28 meses</td></tr>
  </tbody>
</table>
<p>El examen CILS cuesta entre $200.000 y $450.000 COP según el nivel. Se puede presentar en algunos centros universitarios aliados en Colombia y también viajando a Ecuador o directamente a Italia (donde los precios son similares). El CILI es permanente: no vence.</p>

<h2>WeLearn y las clases de italiano</h2>
<p>En WeLearn preparamos para el CILS y el CELI con tutores especializados. El proceso empieza con una sesión de diagnóstico de pago, donde definimos tu nivel real, tu objetivo y la intensidad que necesitas. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20saber%20el%20precio%20de%20las%20clases%20de%20italiano%20en%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o visita nuestra <a href="/clases-de-italiano">página de clases de italiano</a>.</p>
<p>Lee también: <a href="/blog/cils-celi-certificacion-italiano-colombia">CILS y CELI: la guía completa para certificar tu italiano</a> y <a href="/blog/cuanto-cuesta-aprender-coreano-colombia-2026">¿Cuánto cuesta aprender coreano en Colombia en 2026?</a>.</p>
    `,
  },
  // ── Article 48 ─────────────────────────────────────────────────────────────
  {
    slug: 'cuanto-cuesta-aprender-portugues-colombia-2026',
    title: '¿Cuánto cuesta aprender portugués en Colombia en 2026? Guía de precios',
    description:
      'Precios reales de clases de portugués en Colombia en 2026: apps, recursos gratuitos, tutores online y preparación Celpe-Bras. Cuánto invertir para cada nivel y qué opción ofrece el mejor costo-beneficio para colombianos.',
    metaTitle: 'Cuánto cuesta aprender portugués en Colombia en 2026',
    metaDescription:
      'Precios reales de apps, recursos gratuitos, tutores online y preparación del Celpe-Bras, con lo que hay que invertir por nivel.',
    date: '2026-05-30',
    readTime: 5,
    category: 'Portugués',
    tags: ['cuánto cuesta aprender portugués Colombia', 'precio clases de portugués Colombia', 'Celpe-Bras preparación costo Colombia', 'portugués brasileño clases online Colombia', 'aprender portugués hispanohablantes'],
    body: `
<h2>¿Por qué más colombianos estudian portugués en 2026?</h2>
<p>Brasil es el socio comercial más importante de Colombia en América del Sur, y el portugués brasileño abre puertas en comercio exterior, manufactura, tecnología (São Paulo es el Silicon Valley de Latinoamérica) y la academia (varias de las mejores universidades de la región son brasileñas). Para hispanohablantes, el portugués es uno de los idiomas más accesibles del mundo: comparte entre el 70% y el 80% del vocabulario con el español, y hablantes de español suelen alcanzar un nivel conversacional básico en 3 a 5 meses de estudio consistente.</p>

<h2>Cuánto cuesta aprender portugués: comparación de opciones</h2>
<table>
  <thead><tr><th>Opción</th><th>Costo mensual (COP)</th><th>Pros</th><th>Contras</th></tr></thead>
  <tbody>
    <tr><td>Apps (Duolingo, Babbel)</td><td>$0–$60.000</td><td>Vocabulario básico, flexible</td><td>No sirve para Celpe-Bras, sin gramática estructurada</td></tr>
    <tr><td>YouTube / recursos gratuitos</td><td>$0</td><td>Contenido nativo abundante</td><td>Sin estructura ni feedback de pronunciación</td></tr>
    <tr><td>Academia grupal presencial</td><td>$150.000–$350.000</td><td>Ambiente social</td><td>Poco tiempo de speaking, ritmo fijo, no especializado en Celpe-Bras</td></tr>
    <tr><td>Academia grupal online</td><td>$100.000–$250.000</td><td>Asequible</td><td>Sin personalización, grupos grandes</td></tr>
    <tr><td>Tutor particular online</td><td>$180.000–$450.000</td><td>Ritmo personalizado</td><td>Calidad varía mucho</td></tr>
    <tr><td>WeLearn (con tutor especializado)</td><td>Según intensidad · diagnóstico de pago</td><td>Plan personalizado, prep Celpe-Bras, diagnóstico de pago</td><td>Requiere práctica diaria autónoma</td></tr>
  </tbody>
</table>

<h2>Inversión total por nivel para el Celpe-Bras</h2>
<table>
  <thead><tr><th>Meta</th><th>Inversión total estimada</th><th>Tiempo con WeLearn (2 clases/semana)</th></tr></thead>
  <tbody>
    <tr><td>Conversacional básico (B1 equivalente)</td><td>$1,5M–$3M COP</td><td>3–5 meses</td></tr>
    <tr><td>Celpe-Bras Intermediário</td><td>$3M–$6M COP</td><td>6–10 meses</td></tr>
    <tr><td>Celpe-Bras Intermediário Superior</td><td>$5M–$10M COP</td><td>10–16 meses</td></tr>
    <tr><td>Celpe-Bras Superior</td><td>$8M–$15M COP</td><td>16–24 meses</td></tr>
  </tbody>
</table>
<p>El examen Celpe-Bras es gratuito si eres estudiante de una universidad partner en Colombia. Para candidatos externos, el costo depende del centro de aplicación; en Colombia suele oscilar entre $150.000 y $300.000 COP. El certificado no tiene fecha de vencimiento y es reconocido por todas las universidades y empresas de Brasil como certificación oficial de dominio del portugués como lengua extranjera.</p>

<h2>Ventaja de ser hispanohablante</h2>
<p>Para colombianos, el portugués tiene una curva de aprendizaje mucho más amable que el alemán, el coreano o el inglés. La gramática es similar, la pronunciación es asequible y el vocabulario compartido elimina la mayor barrera del aprendizaje de idiomas. Esto significa que la inversión total en tiempo y dinero para alcanzar el nivel Intermediário del Celpe-Bras es considerablemente menor que para certificaciones equivalentes en otros idiomas.</p>

<h2>WeLearn y las clases de portugués</h2>
<p>En WeLearn preparamos para el Celpe-Bras con tutores especializados en portugués brasileño. El proceso empieza con una sesión de diagnóstico de pago para ubicar tu nivel real y definir la intensidad que te conviene. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20saber%20el%20precio%20de%20las%20clases%20de%20portugu%C3%A9s%20en%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o visita nuestra <a href="/clases-de-portugues">página de clases de portugués</a>.</p>
<p>Lee también: <a href="/blog/celpe-bras-que-es-como-prepararse">Celpe-Bras: qué es, requisitos y cómo prepararse desde Colombia</a> y <a href="/blog/cuanto-cuesta-aprender-frances-colombia-2026">¿Cuánto cuesta aprender francés en Colombia en 2026?</a>.</p>
    `,
  },
  // ── Article 49 ─────────────────────────────────────────────────────────────
  {
    slug: 'ciudadania-italiana-italiano-b1-requisito',
    title: 'Ciudadanía italiana: el requisito de italiano B1 explicado paso a paso',
    description:
      'Si eres descendiente de italianos o llevas años en Italia, necesitas el B1 de italiano para la ciudadanía por naturalización. Aquí te explicamos qué examen vale, cómo prepararte y cuánto tiempo necesitas desde cero.',
    metaTitle: 'Ciudadanía italiana: el requisito del italiano B1',
    metaDescription:
      'Qué examen de italiano acepta Italia para la ciudadanía, quién está exento, dónde presentarlo desde Colombia y cuánto se tarda en prepararlo.',
    date: '2026-05-30',
    readTime: 7,
    category: 'Italiano',
    tags: ['ciudadanía italiana requisito italiano B1', 'CILS B1 ciudadanía italiana Colombia', 'ciudadanía italiana por descendencia italiano', 'aprender italiano ciudadanía italiana', 'naturalización italiana colombianos'],
    body: `
<h2>¿Por qué necesitas italiano B1 para la ciudadanía italiana?</h2>
<p>Desde 2023, la reforma del Decreto Legislativo 36 introdujo el requisito de acreditar nivel B1 de italiano para todas las solicitudes de ciudadanía italiana por naturalización (art. 9, D.Lgs. 5/2/1992 n.19), incluyendo la vía por matrimonio con ciudadano/a italiano/a. Para la ciudadanía <em>iure sanguinis</em> (por descendencia directa), la exigencia lingüística no aplica directamente a los descendientes — pero sí aplica si el proceso se tramita por la vía de la naturalización o si la solicitud se hace en Italia como residente.</p>
<p>Resumiendo qué aplica a quién:</p>
<ul>
  <li><strong>Iure sanguinis (descendencia pura)</strong>: no se exige B1 formalmente, pero los consulados italianos en Colombia pueden pedirte documentar conocimiento básico del idioma como parte del proceso.</li>
  <li><strong>Ciudadanía por naturalización (10 años de residencia en Italia)</strong>: B1 certificado obligatorio desde 2023.</li>
  <li><strong>Ciudadanía por matrimonio</strong>: B1 certificado obligatorio desde 2023.</li>
</ul>

<h2>¿Qué examen certifica el B1 de italiano para ciudadanía?</h2>
<p>El gobierno italiano acepta las siguientes certificaciones para acreditar el nivel B1:</p>
<table>
  <thead><tr><th>Certificación</th><th>Institución</th><th>Válida para ciudadanía</th></tr></thead>
  <tbody>
    <tr><td>CILS UNO-B1</td><td>Università per Stranieri di Siena</td><td>✅ Sí</td></tr>
    <tr><td>CELI 2 (B1)</td><td>Università per Stranieri di Perugia</td><td>✅ Sí</td></tr>
    <tr><td>PLIDA B1</td><td>Dante Alighieri</td><td>✅ Sí</td></tr>
    <tr><td>AIL B1</td><td>Accademia Italiana di Lingua</td><td>✅ Sí</td></tr>
    <tr><td>IT-A1, IT-A2, IT-B1</td><td>Examen integración (solo residentes en Italia)</td><td>✅ Sí (solo en Italia)</td></tr>
    <tr><td>Duolingo, otros cursos</td><td>Varias plataformas</td><td>❌ No</td></tr>
  </tbody>
</table>
<p>El más accesible para colombianos que tramitan el proceso desde Colombia o que van a Italia a completar el trámite es el <strong>CILS B1 (CILS UNO-B1)</strong>, que se puede presentar en centros autorizados en varios países de América Latina.</p>

<h2>¿Cuánto tiempo necesitas para llegar al B1 de italiano desde cero?</h2>
<p>Como hispanohablante, tienes una ventaja enorme. El italiano comparte entre el 70% y el 80% del vocabulario con el español, y la gramática es muy similar. El Marco Común Europeo de Referencia estima 150–200 horas de instrucción efectiva para pasar de A1 a B1. Con 2 clases por semana más práctica autónoma diaria:</p>
<table>
  <thead><tr><th>Ritmo de estudio</th><th>Tiempo estimado A1→B1</th></tr></thead>
  <tbody>
    <tr><td>2 clases/semana + 30 min/día práctica</td><td>8–14 meses</td></tr>
    <tr><td>3 clases/semana + 1 hora/día práctica</td><td>5–9 meses</td></tr>
    <tr><td>Plan intensivo (5 clases/semana)</td><td>3–5 meses</td></tr>
  </tbody>
</table>

<h2>¿Qué evalúa el CILS B1?</h2>
<p>El CILS B1 tiene 5 secciones: Escucha (Ascolto), Lectura (Lettura), Escritura (Scrittura), Gramática (Analisi delle strutture di comunicazione) y Producción Oral (Produzione Orale). La sección más difícil para hispanohablantes suele ser la escucha del italiano formal/estándar (velocidad y conectores discursivos) y la escritura de textos formales. El examen dura aproximadamente 3,5 horas y la nota mínima para aprobar es el 75% en cada sección.</p>

<h2>Cómo prepararte para el CILS B1 desde Colombia</h2>
<ol>
  <li><strong>Diagnóstico de nivel</strong>: identifica si partes de cero o ya tienes base en italiano o francés/portugués/latín.</li>
  <li><strong>Plan estructurado</strong>: no uses solo apps — necesitas gramática italiana (los tiempos verbales, el congiuntivo, los pronombres son claves en el B1).</li>
  <li><strong>Práctica de examen</strong>: el CILS tiene un formato específico. Es indispensable practicar con simulacros de exámenes anteriores (disponibles en el sitio de la UNISTRASI).</li>
  <li><strong>Speaking</strong>: habla italiano regularmente con un tutor. Muchos candidatos fallan la producción oral por falta de práctica con feedback real.</li>
</ol>

<h2>¿Dónde se presenta el CILS en Colombia?</h2>
<p>El CILS tiene centros autorizados en Bogotá, Medellín y Cali (confirma la disponibilidad y fechas directamente con la Università per Stranieri di Siena o con los centros locales autorizados en Colombia, ya que los calendarios cambian cada año). También puedes presentarlo en Ecuador o Argentina, o directamente en Italia si vas a completar tu trámite de ciudadanía allá.</p>

<h2>WeLearn y la preparación CILS para ciudadanía italiana</h2>
<p>En WeLearn preparamos para el CILS B1 con un plan personalizado desde cualquier nivel inicial. El proceso empieza con una sesión de diagnóstico de pago. Escríbenos por WhatsApp para saber cuánto tiempo necesitas según tu nivel actual: <a href="https://wa.me/573005004253?text=Hola%2C%20necesito%20preparar%20el%20CILS%20B1%20para%20la%20ciudadan%C3%ADa%20italiana%20y%20quiero%20saber%20m%C3%A1s." target="_blank" rel="noopener noreferrer">Hablar con un tutor de WeLearn</a>.</p>
<p>Lee también: <a href="/blog/cils-celi-certificacion-italiano-colombia">CILS y CELI: la guía completa para certificar tu italiano desde Colombia</a> y <a href="/blog/clases-de-italiano-online-colombia">Clases de italiano online en Colombia: guía para elegir bien</a>.</p>
    `,
  },
  // ── Article 50 ─────────────────────────────────────────────────────────────
  {
    slug: 'trabajar-en-alemania-nivel-aleman-requerido',
    title: 'Trabajar en Alemania: ¿qué nivel de alemán necesitas según tu profesión?',
    description:
      'Guía de niveles de alemán requeridos para trabajar en Alemania según profesión y tipo de visa. Desde A2 para trabajos no calificados hasta C1 para medicina y derecho. Con la nueva Ley de Inmigración de Trabajadores Calificados.',
    metaTitle: 'Qué nivel de alemán necesitas para trabajar en Alemania',
    metaDescription:
      'El nivel exigido según profesión y tipo de visa: de A2 en trabajos no calificados a C1 en medicina y derecho, con la nueva ley de inmigración.',
    date: '2026-05-30',
    readTime: 7,
    category: 'Alemán',
    tags: ['trabajar en Alemania nivel alemán', 'visa de trabajo Alemania alemán requerido', 'Fachkräfteeinwanderungsgesetz nivel alemán', 'nivel B1 B2 alemán trabajo Alemania', 'alemán profesional Colombia'],
    body: `
<h2>¿Sí o no: ¿se necesita alemán para trabajar en Alemania?</h2>
<p>La respuesta corta: depende. Hay roles técnicos y científicos en empresas internacionales donde el inglés es suficiente (especialmente en sectores IT, ingeniería de software, investigación). Pero la realidad del mercado laboral alemán es que <strong>la mayoría de trabajos requieren al menos A2–B1 en el día a día</strong>, y muchas profesiones reguladas exigen B2 o C1 para el reconocimiento del título y el ejercicio legal de la profesión.</p>

<h2>Nivel de alemán requerido por tipo de trabajo y visa</h2>
<table>
  <thead><tr><th>Situación</th><th>Nivel mínimo recomendado</th><th>Notas</th></tr></thead>
  <tbody>
    <tr><td>Chancenkarte (Tarjeta de Oportunidades) — buscar empleo en Alemania</td><td>A1 formal, B1 recomendado</td><td>No es visa de trabajo; permite buscar empleo hasta 1 año</td></tr>
    <tr><td>IT / Desarrolladores de software en empresa internacional</td><td>A2–B1 (a veces inglés basta)</td><td>Depende de la empresa y el equipo</td></tr>
    <tr><td>Ingeniería, manufactura, logística</td><td>B1–B2</td><td>Comunicación técnica con colegas y supervisores</td></tr>
    <tr><td>Enfermería (Pflegeberufe)</td><td>B2 + "Fachsprachprüfung"</td><td>Examen de lenguaje profesional médico obligatorio</td></tr>
    <tr><td>Medicina — reconocimiento de título (Approbation)</td><td>C1 + examen Fachsprachprüfung</td><td>Sin C1 no hay reconocimiento profesional</td></tr>
    <tr><td>Docencia en colegios/universidades</td><td>C1–C2</td><td>Requiere hablar y escribir con total fluidez académica</td></tr>
    <tr><td>Gastronomía, construcción, cuidado del hogar</td><td>A2–B1</td><td>Comunicación básica en el entorno laboral</td></tr>
    <tr><td>Ciudadanía alemana (naturalización)</td><td>B1</td><td>Goethe B1 o equivalente reconocido</td></tr>
  </tbody>
</table>

<h2>La Fachkräfteeinwanderungsgesetz (FEG) y el alemán</h2>
<p>La Ley de Inmigración de Trabajadores Calificados (FEG), reforzada en 2023 y 2024, facilita la entrada de profesionales de países no-UE, incluida Colombia. No exige un nivel específico de alemán para solicitar muchas visas de trabajo, pero sí para la integración laboral efectiva. Las personas que llegan con B1 ya establecido tienen mucho mayor éxito en el mercado laboral que quienes llegan sin alemán.</p>

<h2>¿Goethe A1, B1 o C1? ¿Cuál necesito?</h2>
<ul>
  <li><strong>Goethe A1 (Start Deutsch 1)</strong>: requerido para la visa de reagrupación familiar. También para demostrar conocimiento básico en algunos procesos de ciudadanía.</li>
  <li><strong>Goethe B1 (Zertifikat Deutsch)</strong>: el estándar para migrar por trabajo no especializado, para la ciudadanía alemana y para muchos programas de visa laboral.</li>
  <li><strong>Goethe B2 / C1</strong>: para profesiones reguladas (medicina, enfermería, derecho, docencia) y para acceder a universidades alemanas sin prueba complementaria.</li>
</ul>

<h2>Cuánto tiempo necesitas para alcanzar cada nivel</h2>
<table>
  <thead><tr><th>Nivel objetivo</th><th>Horas estimadas (desde cero)</th><th>Con WeLearn (2 clases/semana)</th></tr></thead>
  <tbody>
    <tr><td>Goethe A1</td><td>80–100 horas</td><td>4–6 meses</td></tr>
    <tr><td>Goethe B1</td><td>250–350 horas</td><td>12–18 meses</td></tr>
    <tr><td>Goethe B2</td><td>400–500 horas</td><td>18–28 meses</td></tr>
    <tr><td>Goethe C1</td><td>600–700 horas</td><td>26–40 meses</td></tr>
  </tbody>
</table>
<p>El alemán es uno de los idiomas más complejos para hispanohablantes (casos gramaticales, artículos con 3 géneros, estructura de oración flexible), por lo que la constancia y el feedback de un tutor especializado marcan una diferencia significativa.</p>

<h2>WeLearn y la preparación para trabajar en Alemania</h2>
<p>En WeLearn preparamos para los exámenes Goethe con tutores especializados, desde A1 para visa familiar hasta C1 para profesiones reguladas. La primera sesión de diagnóstico es de pago. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20el%20alem%C3%A1n%20para%20trabajar%20en%20Alemania%20y%20quisiera%20saber%20m%C3%A1s%20sobre%20las%20clases." target="_blank" rel="noopener noreferrer">Habla con un tutor de WeLearn</a> o visita nuestra <a href="/clases-de-aleman">página de clases de alemán</a>.</p>
<p>Lee también: <a href="/blog/goethe-zertifikat-guia-completa-colombia">Goethe-Zertifikat: guía completa para colombianos</a> y <a href="/blog/cuanto-cuesta-aprender-aleman-colombia-2026">¿Cuánto cuesta aprender alemán en Colombia en 2026?</a>.</p>
    `,
  },
  // ── Article 51 ─────────────────────────────────────────────────────────────
  {
    slug: 'topik-fechas-centros-colombia-latinoamerica-2026',
    title: 'TOPIK 2026: fechas de examen, centros en Colombia y cómo inscribirse',
    description:
      'Todo lo que necesitas saber sobre el TOPIK en Colombia y América Latina en 2026: fechas oficiales, centros de aplicación, cómo inscribirse en NIIED y qué hacer si no hay centro en tu ciudad.',
    metaTitle: 'TOPIK 2026: fechas, centros en Colombia e inscripción',
    metaDescription:
      'Fechas oficiales del TOPIK, centros en Colombia y América Latina, cómo inscribirse en NIIED y qué hacer si no hay centro en tu ciudad.',
    date: '2026-05-30',
    readTime: 6,
    category: 'Coreano',
    tags: ['TOPIK Colombia 2026 fechas', 'examen TOPIK Colombia inscripción', 'centros TOPIK Colombia Latinoamérica', 'cómo inscribirse TOPIK 2026', 'TOPIK Bogotá costo'],
    body: `
<h2>¿Qué es el TOPIK y por qué tomarlo?</h2>
<p>El TOPIK (Test of Proficiency in Korean / 한국어능력시험) es el examen oficial del gobierno de Corea del Sur para certificar el dominio del coreano como lengua extranjera. Es el único certificado reconocido por las universidades coreanas, los programas GKS (Government Korean Scholarship), los procesos de visa de trabajo (E-7, H-2) y los empleadores en Korea. Si quieres estudiar en Corea, solicitar una beca GKS, o trabajar en empresas coreanas en Colombia (Samsung, LG, Hyundai), el TOPIK es la credencial estándar.</p>

<h2>TOPIK I vs TOPIK II: ¿cuál presentar?</h2>
<table>
  <thead><tr><th>Examen</th><th>Niveles</th><th>Para quién</th><th>Secciones</th></tr></thead>
  <tbody>
    <tr><td>TOPIK I</td><td>Nivel 1 y Nivel 2</td><td>Principiantes e intermedios básicos (A1–A2)</td><td>Escucha + Lectura</td></tr>
    <tr><td>TOPIK II</td><td>Niveles 3, 4, 5 y 6</td><td>Intermedios-avanzados (B1–C2)</td><td>Escucha + Lectura + Escritura</td></tr>
  </tbody>
</table>
<p>Para la beca GKS se requiere mínimo Nivel 3 (TOPIK II). Para la mayoría de programas de pregrado en Corea se exige Nivel 3–4. Para posgrado, Nivel 4–5.</p>

<h2>Fechas del TOPIK en 2026</h2>
<p>El TOPIK se presenta 6 veces al año en Corea, pero en el exterior (incluyendo Colombia y América Latina) se ofrecen habitualmente 2 a 3 convocatorias por año. Las fechas específicas para 2026 en Colombia aún no han sido publicadas oficialmente, pero históricamente las convocatorias en el exterior suelen realizarse en:</p>
<table>
  <thead><tr><th>Convocatoria</th><th>Período típico de examen</th><th>Inscripciones</th></tr></thead>
  <tbody>
    <tr><td>1ª convocatoria exterior</td><td>Abril–Mayo</td><td>Enero–Febrero</td></tr>
    <tr><td>2ª convocatoria exterior</td><td>Octubre–Noviembre</td><td>Julio–Agosto</td></tr>
  </tbody>
</table>
<p>⚠️ Las fechas exactas cambian cada año. Consulta siempre el sitio oficial: <strong>www.topik.go.kr</strong>. El Ministerio de Educación de Corea publica el calendario global generalmente entre enero y febrero de cada año.</p>

<h2>¿Dónde se presenta el TOPIK en Colombia?</h2>
<p>Colombia tiene centros autorizados del TOPIK principalmente en <strong>Bogotá</strong> (usualmente en la Embajada de Corea del Sur o en centros culturales asociados). Ocasionalmente se abre un centro en Medellín. Si estás fuera de estas ciudades, tienes dos opciones:</p>
<ol>
  <li><strong>Desplazarte a Bogotá</strong>: el costo del examen (aproximadamente $80.000–$150.000 COP según el nivel y el año) justifica el viaje si ya tienes nivel suficiente.</li>
  <li><strong>Presentarlo en otro país de la región</strong>: Chile, Argentina, México y Brasil tienen más convocatorias y más centros autorizados. Algunos estudiantes combinan el examen con un viaje.</li>
</ol>

<h2>Cómo inscribirse al TOPIK paso a paso</h2>
<ol>
  <li>Ve a <strong>www.topik.go.kr</strong> y selecciona "Overseas" en el menú de registro.</li>
  <li>Crea una cuenta con tu email. Necesitarás una foto en formato específico.</li>
  <li>Selecciona el país (Colombia), el centro de aplicación y la fecha.</li>
  <li>Paga la tarifa de inscripción (generalmente entre $20.000 y $80.000 COP equivalente, pero varía cada año).</li>
  <li>Descarga tu comprobante de inscripción y llévalo el día del examen junto con tu cédula o pasaporte.</li>
</ol>
<p>El sitio web del TOPIK está en coreano e inglés. Si tienes dificultades con el proceso, el Centro Cultural Coreano en Bogotá puede orientarte.</p>

<h2>¿Cuánto cuesta el TOPIK en Colombia?</h2>
<p>El costo varía anualmente. Históricamente ha estado entre 20 y 50 USD por convocatoria para el exterior. Consulta la tarifa actualizada directamente en la plataforma de inscripción. Recuerda que el TOPIK no tiene fecha de vencimiento — una vez obtienes tu nivel, el certificado es permanente.</p>

<h2>Cómo prepararte para el TOPIK desde Colombia</h2>
<p>La preparación para el TOPIK I requiere mínimo 3–6 meses de estudio para alguien que parte de cero. Para el TOPIK II (Nivel 3+), espera 12 o más meses si empiezas sin base. Los puntos críticos son: vocabulario TOPIK (hay listas específicas para cada nivel), comprensión auditiva de velocidad media-rápida, y lectura de textos formales y periodísticos en coreano.</p>
<p>En WeLearn usamos el <a href="/metodo">método de 17 pasos</a> diseñado específicamente para hispanohablantes, con énfasis en Hangul, gramática estructurada y preparación para el TOPIK. La primera clase de diagnóstico es de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20prepararme%20para%20el%20TOPIK%20y%20quisiera%20saber%20m%C3%A1s%20sobre%20las%20clases%20de%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o visita <a href="/clases-de-coreano">nuestra página de coreano</a>.</p>
<p>Lee también: <a href="/blog/topik-1-preparacion-guia-para-principiantes">TOPIK I: cómo prepararlo desde cero y pasar al primer intento</a> y <a href="/blog/topik-i-vs-topik-ii-diferencias">TOPIK I vs TOPIK II: diferencias clave que necesitas conocer</a>.</p>
    `,
  },
  // ── Article 52 ─────────────────────────────────────────────────────────────
  {
    slug: 'tcf-canada-frances-para-inmigrar-a-quebec',
    title: 'TCF Canadá: el examen de francés para inmigrar a Quebec (guía 2026)',
    description:
      'Guía completa del TCF Canadá para colombianos: qué puntaje necesitas para Express Entry y el PRTQ, cómo funciona el examen y cómo prepararte desde Colombia con tutor especializado.',
    metaTitle: 'TCF Canadá: el examen de francés para Quebec',
    metaDescription:
      'Qué puntaje piden Express Entry y el PRTQ, cómo funciona el examen por dentro y cómo prepararlo desde Colombia con tutor.',
    date: '2026-05-30',
    readTime: 7,
    category: 'Francés',
    tags: ['TCF Canadá colombianos', 'francés para inmigrar a Quebec', 'examen francés inmigración Canadá', 'PRTQ programa residentes temporales Quebec', 'Express Entry francés puntaje mínimo'],
    body: `
<h2>¿Por qué el francés abre puertas en Canadá?</h2>
<p>Canadá es uno de los países con mayor demanda de inmigrantes del mundo, y Quebec — la provincia francófona — tiene su propio sistema de selección de inmigrantes. Hablar francés multiplica tus puntos en Express Entry (el sistema federal de selección de residencia permanente) y te permite aplicar directamente al <strong>Programme Régulier des Travailleurs Qualifiés de Quebec (PRTQ)</strong>, sin depender del sistema federal. Para colombianos con experiencia profesional y estudios universitarios, el francés puede ser la llave que acelera significativamente el proceso.</p>

<h2>¿Qué es el TCF Canadá y cómo se diferencia del TCF estándar?</h2>
<p>El TCF (Test de Connaissance du Français) tiene dos variantes relevantes para inmigración a Canadá:</p>
<table>
  <thead><tr><th>Variante</th><th>Para qué sirve</th><th>Secciones</th></tr></thead>
  <tbody>
    <tr><td>TCF Canadá</td><td>Procesos de inmigración a Quebec (PRTQ, MIDI)</td><td>Escucha + Lectura + Escritura + Producción oral</td></tr>
    <tr><td>TCF pour le Québec (TEF/TCF)</td><td>Express Entry y otras vías federales</td><td>Varía según la modalidad</td></tr>
    <tr><td>TCF estándar</td><td>Universidades europeas, DELF/DALF equivalencias</td><td>Escucha + Lectura (+ oral/escritura opcional)</td></tr>
  </tbody>
</table>
<p>Para el PRTQ (la vía de Quebec), el examen que solicitan es el <strong>TCF Québec</strong> o el TEF Canada (del Centre de Langue française). Ambos evalúan las mismas 4 competencias (Compréhension de l'oral, Compréhension des écrits, Maîtrise des structures de la langue, Expression orale, Expression écrite) pero con temáticas y dificultad adaptadas al contexto canadiense.</p>

<h2>Puntajes mínimos para inmigrar a Quebec</h2>
<table>
  <thead><tr><th>Nivel CECRL</th><th>TCF Canadá — Compréhension orale</th><th>Para qué aplica</th></tr></thead>
  <tbody>
    <tr><td>A1</td><td>100–179</td><td>Conocimiento básico. No suficiente para procesos migratorios.</td></tr>
    <tr><td>A2</td><td>180–299</td><td>Muy limitado. Puntaje bajo en PRTQ.</td></tr>
    <tr><td>B1</td><td>300–399</td><td>Aceptable para PRTQ; suma pocos puntos en Express Entry.</td></tr>
    <tr><td>B2</td><td>400–498</td><td>Buen puntaje PRTQ; suma puntos importantes en Express Entry.</td></tr>
    <tr><td>C1</td><td>499–598</td><td>Excelente. Máximos puntos en francés para ambas vías.</td></tr>
    <tr><td>C2</td><td>599–699</td><td>Bilingüe. Puntuación máxima.</td></tr>
  </tbody>
</table>
<p>Para Express Entry (vía federal), hablar francés a nivel B1+ suma hasta 50 puntos adicionales al CRS (Comprehensive Ranking System), y B2+ suma hasta 100 puntos adicionales. Esto puede ser determinante para recibir una invitación de residencia permanente.</p>

<h2>¿Cuánto tiempo necesitas para alcanzar el B2 de francés desde cero?</h2>
<table>
  <thead><tr><th>Punto de partida</th><th>Tiempo estimado para B2</th><th>Observación</th></tr></thead>
  <tbody>
    <tr><td>Desde cero (sin base)</td><td>18–28 meses (2 clases/semana)</td><td>El francés es exigente en pronunciación y gramática formal</td></tr>
    <tr><td>Con base A2 (básico)</td><td>10–16 meses</td><td>La base acelera el proceso</td></tr>
    <tr><td>Con base B1 (intermedio)</td><td>6–10 meses</td><td>Ideal para preparación intensiva</td></tr>
  </tbody>
</table>

<h2>¿Dónde se presenta el TCF Canadá en Colombia?</h2>
<p>El TCF Canadá se puede presentar en centros autorizados del CIEP (Centre international d'études pédagogiques) en Colombia. La Alianza Francesa en Bogotá, Medellín, Cali y Barranquilla son los centros más comunes. El costo ronda los $400.000–$600.000 COP (según modalidad completa o parcial). Las fechas varían — consulta directamente con la Alianza Francesa de tu ciudad.</p>

<h2>Cómo prepararte para el TCF Canadá desde Colombia</h2>
<ol>
  <li><strong>Define tu nivel actual</strong>: una sesión de diagnóstico de pago te ubica en tu nivel real.</li>
  <li><strong>Trabaja los módulos específicos del TCF Canadá</strong>: el vocabulario y los temas del examen tienen un contexto canadiense/quebequés que difiere del francés europeo estándar.</li>
  <li><strong>Enfócate en producción oral</strong>: el examen de expresión oral se hace con examinator real o grabación. Es la sección que más reprobados genera.</li>
  <li><strong>Practica con simulacros oficiales</strong>: el CIEP publica materiales de práctica en su sitio web.</li>
</ol>

<h2>WeLearn y la preparación para el TCF Canadá</h2>
<p>En WeLearn preparamos para el TCF Canadá con tutores especializados en francés para inmigración. Conocemos el formato, el vocabulario específico y los criterios de corrección del examen. La primera sesión de diagnóstico es de pago. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20prepararme%20para%20el%20TCF%20Canad%C3%A1%20y%20quisiera%20saber%20m%C3%A1s%20sobre%20las%20clases%20de%20WeLearn." target="_blank" rel="noopener noreferrer">Habla con un tutor por WhatsApp</a> o visita <a href="/clases-de-frances">nuestra página de clases de francés</a>.</p>
<p>Lee también: <a href="/blog/delf-dalf-guia-preparacion-colombianos">DELF y DALF: la guía completa para colombianos</a> y <a href="/blog/migrar-a-canada-requisitos-ielts-ingles">Migrar a Canadá: requisitos de IELTS e inglés para residencia permanente</a>.</p>
    `,
  },
  // ── Article 53 ─────────────────────────────────────────────────────────────
  {
    slug: 'hangul-aprender-en-una-semana-guia-completa',
    title: 'Hangul en 1 semana: la guía definitiva para hispanohablantes',
    description:
      'Aprende a leer y escribir Hangul en 7 días con esta guía paso a paso para hispanohablantes. Cómo funciona el sistema de escritura coreano, los 24 caracteres base y cómo practicar cada día.',
    metaTitle: 'Hangul en una semana: guía para hispanohablantes',
    metaDescription:
      'Cómo funciona la escritura coreana, los 24 caracteres base y qué practicar cada día para leer y escribir hangul en siete días.',
    date: '2026-05-30',
    readTime: 8,
    category: 'Coreano',
    tags: ['aprender Hangul desde cero', 'Hangul para principiantes hispanohablantes', 'aprender coreano escritura', 'alfabeto coreano guía Colombia', 'Hangul en 7 días'],
    body: `
<h2>¿Por qué el Hangul es el mejor punto de partida?</h2>
<p>El Hangul (한글) es el sistema de escritura oficial de Corea del Sur, creado en 1443 por el rey Sejong el Grande con un objetivo explícito: ser fácil de aprender. Y lo cumple. A diferencia del chino (más de 3.000 caracteres para leer un periódico) o el japonés (tres sistemas de escritura simultáneos), el Hangul tiene 40 caracteres base (14 consonantes y 10 vocales básicas, más variantes) que se combinan en bloques silábicos.</p>
<p>Para hispanohablantes, la curva de aprendizaje del Hangul es de <strong>5 a 10 días de práctica constante</strong>. Después de eso, puedes leer cualquier texto en coreano — aunque no entiendas el significado todavía. Esto es revolucionario: en japonés o chino, podrías pasar meses sin poder leer.</p>

<h2>Cómo funciona el Hangul: la lógica del sistema</h2>
<p>El Hangul no es un abecedario lineal como el español. Es un <strong>sistema silábico por bloques</strong>: cada sílaba se escribe como un bloque compacto que combina una consonante inicial + una vocal + (opcionalmente) una consonante final. Por ejemplo:</p>
<ul>
  <li>한 = ㅎ (h) + ㅏ (a) + ㄴ (n) → "han"</li>
  <li>글 = ㄱ (g) + ㅡ (eu) + ㄹ (l) → "geul"</li>
  <li>한글 = Hangul</li>
</ul>
<p>La lógica de los bloques sigue reglas predecibles: consonante arriba-izquierda + vocal a la derecha o abajo + consonante al fondo (si existe). Una vez que entiendes la estructura, leer se vuelve automático.</p>

<h2>Los 14 consonantes base del Hangul</h2>
<table>
  <thead><tr><th>Carácter</th><th>Sonido aproximado</th><th>Truco de memoria</th></tr></thead>
  <tbody>
    <tr><td>ㄱ</td><td>g / k</td><td>Parece una pistola de lado (gun)</td></tr>
    <tr><td>ㄴ</td><td>n</td><td>Parece una L invertida → "nariz"</td></tr>
    <tr><td>ㄷ</td><td>d / t</td><td>Dos líneas → "dos"</td></tr>
    <tr><td>ㄹ</td><td>r / l (entre los dos)</td><td>Escalera → "rulo"</td></tr>
    <tr><td>ㅁ</td><td>m</td><td>Cuadrado cerrado → "marco"</td></tr>
    <tr><td>ㅂ</td><td>b / p</td><td>Como una urna → "barril"</td></tr>
    <tr><td>ㅅ</td><td>s</td><td>Dos patas → "serpiente"</td></tr>
    <tr><td>ㅇ</td><td>ng / muda inicial</td><td>Círculo → cero</td></tr>
    <tr><td>ㅈ</td><td>j / ch</td><td>Como ㅅ con techo → "jefe"</td></tr>
    <tr><td>ㅊ</td><td>ch aspirado</td><td>ㅈ con acento → "chico"</td></tr>
    <tr><td>ㅋ</td><td>k aspirado</td><td>ㄱ con línea → "kick"</td></tr>
    <tr><td>ㅌ</td><td>t aspirado</td><td>ㄷ con línea → "top"</td></tr>
    <tr><td>ㅍ</td><td>p aspirado</td><td>ㅂ con línea → "pop"</td></tr>
    <tr><td>ㅎ</td><td>h</td><td>Sombrero → "hat"</td></tr>
  </tbody>
</table>

<h2>Las 10 vocales base del Hangul</h2>
<table>
  <thead><tr><th>Carácter</th><th>Sonido</th><th>Truco</th></tr></thead>
  <tbody>
    <tr><td>ㅏ</td><td>a</td><td>Línea vertical con raya a la derecha → "a" abierta</td></tr>
    <tr><td>ㅓ</td><td>eo (entre o y e)</td><td>Línea vertical con raya a la izquierda</td></tr>
    <tr><td>ㅗ</td><td>o</td><td>Línea horizontal con raya arriba</td></tr>
    <tr><td>ㅜ</td><td>u (como "oo")</td><td>Línea horizontal con raya abajo</td></tr>
    <tr><td>ㅡ</td><td>eu (sonido especial)</td><td>Solo línea horizontal</td></tr>
    <tr><td>ㅣ</td><td>i</td><td>Solo línea vertical</td></tr>
    <tr><td>ㅑ</td><td>ya</td><td>ㅏ con doble raya → "ya"</td></tr>
    <tr><td>ㅕ</td><td>yeo</td><td>ㅓ con doble raya → "yeo"</td></tr>
    <tr><td>ㅛ</td><td>yo</td><td>ㅗ con doble raya → "yo"</td></tr>
    <tr><td>ㅠ</td><td>yu</td><td>ㅜ con doble raya → "yu"</td></tr>
  </tbody>
</table>

<h2>Plan de 7 días para aprender el Hangul</h2>
<table>
  <thead><tr><th>Día</th><th>Objetivo</th><th>Práctica (20-30 min)</th></tr></thead>
  <tbody>
    <tr><td>Día 1</td><td>Consonantes ㄱ ㄴ ㄷ ㄹ ㅁ</td><td>Escribe cada una 10 veces, di el sonido en voz alta</td></tr>
    <tr><td>Día 2</td><td>Consonantes ㅂ ㅅ ㅇ ㅈ ㅊ</td><td>Escribe + practica combinándolas con ㅏ (a)</td></tr>
    <tr><td>Día 3</td><td>Consonantes ㅋ ㅌ ㅍ ㅎ + revisión</td><td>Practica lectura de sílabas simples CV</td></tr>
    <tr><td>Día 4</td><td>Vocales ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ</td><td>Combina con todas las consonantes aprendidas</td></tr>
    <tr><td>Día 5</td><td>Vocales compuestas ㅑ ㅕ ㅛ ㅠ + vocales combinadas</td><td>Lee palabras simples: 아버지, 어머니, 학교</td></tr>
    <tr><td>Día 6</td><td>Consonantes finales (받침)</td><td>Lee palabras con bloque de 3: 한국, 학생, 일본</td></tr>
    <tr><td>Día 7</td><td>Práctica integradora</td><td>Lee un texto simple completo o lee el menú de un restaurante coreano</td></tr>
  </tbody>
</table>

<h2>Herramientas gratuitas para practicar Hangul</h2>
<ul>
  <li><strong>Naver Dictionary</strong> (kr.dict.naver.com): el mejor diccionario coreano con audio de pronunciación real</li>
  <li><strong>Talk To Me In Korean (TTMIK)</strong>: lecciones gratuitas en inglés que empiezan desde el Hangul</li>
  <li><strong>Duolingo coreano</strong>: útil solo para memorizar caracteres, no para gramática</li>
  <li><strong>Método WeLearn paso 1</strong>: en nuestra plataforma el paso 1 incluye práctica guiada de Hangul con audio nativo</li>
</ul>

<h2>Qué sigue después del Hangul</h2>
<p>Una vez que puedes leer Hangul fluidamente (sin pensar en cada letra), el siguiente paso es vocabulario básico y estructuras gramaticales. El coreano tiene una gramática muy diferente al español (verbo al final, partículas de caso, honoríficos), pero con un método estructurado un hispanohablante puede llegar a conversación básica (A2) en 4–6 meses.</p>
<p>En WeLearn el <a href="/metodo">método de 17 pasos</a> empieza exactamente por el Hangul y lo construye todo desde cero. La primera clase con tutor es paga: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20empezar%20a%20aprender%20coreano%20desde%20Hangul%20y%20quisiera%20saber%20m%C3%A1s%20sobre%20las%20clases%20de%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o visita <a href="/clases-de-coreano">nuestra página de coreano</a>.</p>
<p>Lee también: <a href="/blog/aprender-coreano-desde-cero-guia-colombia">Aprender coreano desde cero en Colombia: la guía completa</a> y <a href="/blog/aprender-coreano-siendo-hispanohablante">Ventajas y retos de aprender coreano siendo hispanohablante</a>.</p>
    `,
  },
  // ── Article 54 ─────────────────────────────────────────────────────────────
  {
    slug: 'aleman-para-enfermeria-en-alemania',
    title: 'Alemán para enfermería en Alemania: nivel B2 y la Fachsprachprüfung explicada',
    description:
      'Guía completa para enfermeras y enfermeros colombianos que quieren trabajar en Alemania: nivel de alemán requerido (B2), qué es la Fachsprachprüfung, cómo reconocer el título y cuánto tiempo necesitas para prepararte.',
    metaTitle: 'Alemán para enfermería en Alemania: el B2 y la FSP',
    metaDescription:
      'Nivel de alemán que piden a enfermeras colombianas (B2), qué es la Fachsprachprüfung, cómo homologar el título y cuánto tarda el proceso.',
    date: '2026-05-30',
    readTime: 7,
    category: 'Alemán',
    tags: ['alemán para enfermería Alemania Colombia', 'Fachsprachprüfung Colombia', 'enfermería Alemania nivel B2 alemán', 'reconocimiento título enfermería Alemania', 'trabajar enfermera Alemania desde Colombia'],
    body: `
<h2>¿Por qué Alemania busca enfermeras colombianas?</h2>
<p>Alemania tiene un déficit estructural de más de 200.000 enfermeros y enfermeras. La Fachkräfteeinwanderungsgesetz (FEG) de 2023 simplificó drásticamente el proceso para que enfermeras de países no-UE puedan trabajar en hospitales y clínicas alemanas. Colombia es uno de los países con mayor número de solicitudes de reconocimiento de títulos de enfermería en los Länder alemanes, especialmente en Renania del Norte-Westfalia, Baviera y Baden-Wurtemberg.</p>
<p>El obstáculo principal no es el proceso de visado ni el reconocimiento del título — es el idioma. Sin B2 de alemán, el proceso se paraliza.</p>

<h2>¿Qué nivel de alemán necesitas para trabajar como enfermero/a en Alemania?</h2>
<table>
  <thead><tr><th>Etapa del proceso</th><th>Nivel requerido</th><th>Certificación aceptada</th></tr></thead>
  <tbody>
    <tr><td>Solicitud de reconocimiento del título (Berufsanerkennung)</td><td>B2 general</td><td>Goethe B2, telc B2, DSH-1</td></tr>
    <tr><td>Contrato con empleador alemán (Anerkennungsvisum)</td><td>B2 recomendado</td><td>Cualquier B2 reconocido</td></tr>
    <tr><td>Fachsprachprüfung (examen de lenguaje profesional médico)</td><td>B2+ enfermería</td><td>Solo en el Land alemán donde trabajes</td></tr>
    <tr><td>Ejercer como enfermero/a reconocido/a</td><td>B2 + Fachsprachprüfung aprobada</td><td>Sin Fachsprachprüfung no puedes ejercer</td></tr>
  </tbody>
</table>

<h2>¿Qué es la Fachsprachprüfung (FSP)?</h2>
<p>La Fachsprachprüfung es el examen de lenguaje especializado para profesiones médicas y de enfermería en Alemania. No es un examen de alemán general — evalúa tu capacidad para:</p>
<ul>
  <li>Comunicarte con pacientes (anamnesis, explicación de procedimientos, instrucciones)</li>
  <li>Comunicarte con médicos y colegas (presentación de casos, registro de información clínica)</li>
  <li>Redactar documentación clínica (informes de enfermería, notas de evolución)</li>
</ul>
<p>Cada Land alemán administra su propia FSP. Las más accesibles para extranjeros son las de Baviera, Renania del Norte-Westfalia y Berlín. El examen tiene dos partes: una presentación de caso clínico oral y una prueba de documentación escrita. La duración total es de aprox. 45 minutos a 1 hora.</p>
<p>Se puede reprobar y repetir. Muchos candidatos lo hacen en su segunda o tercera convocatoria.</p>

<h2>Ruta completa para enfermeras colombianas que quieren ir a Alemania</h2>
<ol>
  <li><strong>Preparación del alemán en Colombia</strong>: empieza con B1 y trabaja hasta B2 con enfoque en vocabulario médico desde B1.</li>
  <li><strong>Certificación Goethe B2</strong>: necesaria para iniciar el proceso de reconocimiento del título.</li>
  <li><strong>Solicitud de reconocimiento del título</strong> (Berufsanerkennung) ante la autoridad competente del Land de destino. Se hace desde Colombia.</li>
  <li><strong>Contrato de trabajo</strong> con hospital o clínica en Alemania. Muchos empleadores ayudan con el proceso de visa y algunos ofrecen cursos adicionales de alemán al llegar.</li>
  <li><strong>Visa y llegada a Alemania</strong>: tienes un período de reconocimiento provisional (usualmente 2 años) para completar el proceso.</li>
  <li><strong>Preparación y aprobación de la Fachsprachprüfung</strong>: una vez en Alemania, te preparas con recursos del empleador y presentas el examen ante las autoridades del Land.</li>
</ol>

<h2>Cuánto tiempo necesitas para el B2 desde cero</h2>
<table>
  <thead><tr><th>Nivel actual</th><th>Tiempo para Goethe B2 (2 clases/semana)</th></tr></thead>
  <tbody>
    <tr><td>Sin alemán (A0)</td><td>24–36 meses</td></tr>
    <tr><td>A2 básico</td><td>16–22 meses</td></tr>
    <tr><td>B1 intermedio</td><td>8–14 meses</td></tr>
  </tbody>
</table>
<p>El alemán para enfermería requiere vocabulario técnico específico (nombres de medicamentos, procedimientos de enfermería, anatomía) que se trabaja mejor con un tutor especializado desde el nivel B1. Esperar hasta el B2 para empezar el vocabulario médico retrasa todo el proceso.</p>

<h2>WeLearn y la preparación de alemán para enfermería</h2>
<p>En WeLearn preparamos para el Goethe B2 e incluimos vocabulario de enfermería desde el nivel B1 en los planes de estudiantes que van a Alemania a trabajar en salud. La primera sesión de diagnóstico es de pago. <a href="https://wa.me/573005004253?text=Hola%2C%20soy%20enfermera%2Fenfermero%20y%20quiero%20preparar%20el%20alem%C3%A1n%20para%20trabajar%20en%20Alemania.%20%C2%BFMe%20pueden%20ayudar%3F" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o visita <a href="/clases-de-aleman">nuestra página de clases de alemán</a>.</p>
<p>Lee también: <a href="/blog/trabajar-en-alemania-nivel-aleman-requerido">Trabajar en Alemania: ¿qué nivel de alemán necesitas según tu profesión?</a> y <a href="/blog/goethe-zertifikat-guia-completa-colombia">Goethe-Zertifikat: guía completa para colombianos</a>.</p>
    `,
  },
  // ── Article 55 ─────────────────────────────────────────────────────────────
  {
    slug: 'italiano-para-estudiar-en-italia-costos-y-requisitos',
    title: 'Estudiar en Italia: costos, nivel de italiano requerido y cómo aplicar desde Colombia',
    description:
      'Guía completa para colombianos que quieren estudiar en universidades italianas: costos reales de matrícula, nivel de italiano requerido (B2 o C1), exámenes de idioma aceptados y cómo prepararte.',
    metaTitle: 'Estudiar en Italia: costos y nivel de italiano',
    metaDescription:
      'Costos reales de matrícula en universidades italianas, el nivel de italiano que exigen (B2 o C1) y cómo aplicar desde Colombia.',
    date: '2026-05-30',
    readTime: 7,
    category: 'Italiano',
    tags: ['estudiar en Italia colombianos requisitos', 'nivel italiano para universidad italiana', 'CILS B2 universidad Italia', 'costos universidades italianas extranjeros', 'visa de estudio Italia colombianos'],
    body: `
<h2>¿Por qué estudiar en Italia es una opción real para colombianos?</h2>
<p>Italia tiene uno de los sistemas universitarios más asequibles del mundo para extranjeros. A diferencia del Reino Unido (£15.000–£35.000/año), EE.UU. (US$20.000–$60.000/año) o Canadá (CAD$15.000–$35.000/año), las universidades públicas italianas cobran entre €1.000 y €4.000 por año en matrícula para estudiantes internacionales — con exenciones o descuentos para quienes demuestran bajos ingresos según el sistema ISEE. Muchas universidades italianas están en el top 500 mundial (Politecnico di Milano, La Sapienza, Bologna, Torino), con fortalezas en ingeniería, diseño, arquitectura y medicina.</p>
<p>El principal requisito de admisión para programas en italiano es — como era de esperarse — el dominio del italiano a nivel universitario.</p>

<h2>Nivel de italiano requerido para estudiar en Italia</h2>
<table>
  <thead><tr><th>Tipo de programa</th><th>Nivel mínimo requerido</th><th>Certificación típica</th></tr></thead>
  <tbody>
    <tr><td>Pregrado (Laurea) en italiano</td><td>B2 (mínimo) — C1 recomendado</td><td>CILS DUE-B2, CELI 3-B2, PLIDA B2</td></tr>
    <tr><td>Posgrado (Laurea Magistrale) en italiano</td><td>B2–C1</td><td>CILS TRE-C1, CELI 4-C1</td></tr>
    <tr><td>Programas en inglés (dobles titulaciones)</td><td>IELTS 6.5 / TOEFL 90+</td><td>Sin requisito de italiano formal</td></tr>
    <tr><td>Politecnico di Milano, Torino (inglés)</td><td>B2–C1 inglés + A2 italiano (recomendado)</td><td>Generalmente IELTS/TOEFL</td></tr>
  </tbody>
</table>
<p>El examen de admisión CISIA (para ingeniería y ciencias) y el TOLC son en italiano, por lo que un nivel sólido es indispensable incluso para programas técnicos.</p>

<h2>Costos reales de vivir y estudiar en Italia como colombiano</h2>
<table>
  <thead><tr><th>Concepto</th><th>Costo mensual estimado</th></tr></thead>
  <tbody>
    <tr><td>Matrícula universitaria (anual, prorrateada)</td><td>€80–€330/mes</td></tr>
    <tr><td>Alojamiento (residencia universitaria)</td><td>€200–€500/mes</td></tr>
    <tr><td>Alojamiento (piso compartido)</td><td>€300–€600/mes según ciudad</td></tr>
    <tr><td>Alimentación</td><td>€200–€350/mes</td></tr>
    <tr><td>Transporte</td><td>€25–€60/mes (abono mensual)</td></tr>
    <tr><td>Total estimado</td><td>€700–€1.300/mes</td></tr>
  </tbody>
</table>
<p>Ciudades más asequibles: Nápoles, Bari, Palermo, Bologna, Torino. Más caras: Milán y Roma. Muchas universidades ofrecen becas Er.go (Emilia Romagna), DSU (Toscana), BeForte y otras becas regionales que pueden cubrir matrícula + alojamiento para estudiantes con bajo ISEE familiar.</p>

<h2>Cuánto tiempo necesitas para alcanzar el B2 de italiano</h2>
<p>Para hispanohablantes, el italiano es el idioma europeo más accesible. El Marco Común Europeo estima 200–250 horas de instrucción para llegar del nivel cero al B2. Con 2 clases por semana más práctica diaria:</p>
<table>
  <thead><tr><th>Ritmo</th><th>Tiempo A0 → B2</th></tr></thead>
  <tbody>
    <tr><td>2 clases/semana + práctica diaria</td><td>14–20 meses</td></tr>
    <tr><td>3 clases/semana + práctica intensa</td><td>9–14 meses</td></tr>
    <tr><td>Plan intensivo (5+ clases/semana)</td><td>5–8 meses</td></tr>
  </tbody>
</table>

<h2>Proceso de admisión en universidades italianas para colombianos</h2>
<ol>
  <li><strong>Elige la universidad y el programa</strong>: usa <em>universitaly.it</em> para buscar programas disponibles para extranjeros.</li>
  <li><strong>Verifica los requisitos de idioma</strong>: cada universidad publica sus requisitos específicos. Algunos aceptan declaraciones de nivel propio para el primer año con condición de certificar antes de graduarse.</li>
  <li><strong>Apostilla y legaliza documentos</strong> (diploma de bachillerato y, si aplica, título universitario previo) ante la Cancillería colombiana + Consulado italiano en Colombia.</li>
  <li><strong>Solicita la previscrizione</strong> (preregistro) en el Consulado italiano en Colombia entre enero y abril del año en que quieres entrar.</li>
  <li><strong>Presenta el examen de italiano</strong> requerido por la universidad si no tienes certificación previa.</li>
  <li><strong>Solicita la visa de estudio</strong> (Visto D per studio) con el carta di ammissione de la universidad.</li>
</ol>

<h2>WeLearn y la preparación de italiano para universidades</h2>
<p>En WeLearn preparamos para el CILS B2 y C1 — las certificaciones más aceptadas por universidades italianas. El proceso empieza con una sesión de diagnóstico de pago para saber exactamente dónde estás y cuánto tiempo necesitas. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20estudiar%20en%20Italia%20y%20necesito%20preparar%20mi%20italiano.%20%C2%BFPueden%20ayudarme%3F" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o visita <a href="/clases-de-italiano">nuestra página de clases de italiano</a>.</p>
<p>Lee también: <a href="/blog/cils-celi-certificacion-italiano-colombia">CILS y CELI: la guía completa para certificar tu italiano desde Colombia</a> y <a href="/blog/ciudadania-italiana-italiano-b1-requisito">Ciudadanía italiana: el requisito de italiano B1 explicado</a>.</p>
    `,
  },
  // ── Article 56 ─────────────────────────────────────────────────────────────
  {
    slug: 'portugues-para-negocios-con-brasil-nivel-recomendado',
    title: 'Portugués para negocios con Brasil: nivel recomendado y guía práctica',
    description:
      'Guía para profesionales y empresarios colombianos que trabajan o quieren trabajar con Brasil: qué nivel de portugués necesitas, por qué el portuñol no es suficiente y cómo alcanzar el B2 conversacional para negocios.',
    metaTitle: 'Portugués para negocios con Brasil: qué nivel llevar',
    metaDescription:
      'Por qué el portuñol no basta al negociar con Brasil, qué nivel se espera de verdad y cómo llegar a un B2 conversacional de trabajo.',
    date: '2026-05-30',
    readTime: 6,
    category: 'Portugués',
    tags: ['portugués para negocios Brasil Colombia', 'nivel portugués negocios empresas brasileñas', 'aprender portugués profesional Colombia', 'portuñol vs portugués formal', 'portugués B2 negocios'],
    body: `
<h2>¿Por qué el portugués es clave para hacer negocios con Brasil?</h2>
<p>Brasil es la décima economía del mundo y el principal socio comercial de Colombia en América del Sur. São Paulo concentra el mayor PIB de Latinoamérica y es sede de miles de empresas que necesitan intermediarios comerciales, proveedores, distribuidores y consultores de habla hispanohablante. Sin embargo, en el mundo de los negocios en Brasil, el inglés tiene penetración baja fuera del sector tech — la mayoría de las reuniones, contratos, negociaciones y relaciones comerciales se hacen en portugués.</p>
<p>El "portuñol" — la mezcla informal de español y portugués — funciona para conversaciones turísticas, pero en un contexto de negocios formal puede costar contratos, credibilidad y relaciones comerciales valiosas.</p>

<h2>¿Qué nivel de portugués necesitas para negocios?</h2>
<table>
  <thead><tr><th>Nivel CECRL</th><th>Capacidad real en contexto de negocios</th><th>¿Suficiente?</th></tr></thead>
  <tbody>
    <tr><td>A1–A2</td><td>Saludos, frases básicas, comprender letreros</td><td>❌ No para negocios</td></tr>
    <tr><td>B1</td><td>Conversación básica, emails simples, entender en reuniones</td><td>⚠️ Muy limitado</td></tr>
    <tr><td>B2</td><td>Reuniones, negociaciones, contratos, presentaciones</td><td>✅ Funcional para negocios</td></tr>
    <tr><td>C1</td><td>Presentaciones complejas, redacción técnica, negociación avanzada</td><td>✅✅ Ideal</td></tr>
  </tbody>
</table>
<p>Para un profesional colombiano que quiere hacer negocios con Brasil, el objetivo realista es el <strong>B2 conversacional</strong>. Con ese nivel puedes llevar reuniones, escribir emails profesionales, participar en llamadas con socios brasileños y entender documentos contractuales sin necesidad de traductor.</p>

<h2>Lo que diferencia el portugués de negocios del portugués general</h2>
<p>El portugués de negocios tiene un vocabulario y un registro específicos:</p>
<ul>
  <li><strong>Vocabulario técnico</strong>: términos financieros (fluxo de caixa = flujo de caja), logísticos (prazo de entrega, nota fiscal), legales (contrato de prestação de serviços)</li>
  <li><strong>Registro formal</strong>: el portugués de negocios en Brasil usa el presente do indicativo formal, el futuro do pretérito para propuestas ("gostaríamos de..."), y expresiones epistolares específicas</li>
  <li><strong>Velocidad y acento</strong>: los paulistanos (São Paulo) hablan rápido, con caída de sílabas y mucho vocabulario del cotidiano empresarial que no aparece en apps de idiomas</li>
  <li><strong>Cultura de negociación</strong>: en Brasil las negociaciones son relacionales — saber hacer pequeña charla (papo) en portugués construye confianza que los números solos no logran</li>
</ul>

<h2>Cuánto tiempo necesitas para alcanzar B2 de portugués</h2>
<table>
  <thead><tr><th>Punto de partida</th><th>Tiempo estimado (2 clases/sem)</th></tr></thead>
  <tbody>
    <tr><td>A0 (sin base)</td><td>10–16 meses para B2 funcional</td></tr>
    <tr><td>A2 (base básica)</td><td>6–10 meses</td></tr>
    <tr><td>B1 (intermedio)</td><td>4–7 meses</td></tr>
  </tbody>
</table>
<p>Para hispanohablantes, el portugués tiene una curva de aprendizaje significativamente más corta que el inglés o el alemán. La inversión en tiempo es menor para un impacto comercial comparable.</p>

<h2>WeLearn y el portugués para negocios</h2>
<p>En WeLearn preparamos para el Celpe-Bras y para el portugués de negocios con tutores especializados en portugués brasileño. Podemos adaptar el plan a tu sector (tecnología, manufactura, agro, finanzas) e incluir vocabulario específico desde el inicio. Primera sesión con tutor paga: <a href="https://wa.me/573005004253?text=Hola%2C%20necesito%20aprender%20portugu%C3%A9s%20para%20hacer%20negocios%20con%20Brasil.%20%C2%BFPueden%20ayudarme%3F" target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o visita <a href="/clases-de-portugues">nuestra página de clases de portugués</a>.</p>
<p>Lee también: <a href="/blog/celpe-bras-que-es-como-prepararse">Celpe-Bras: qué es, requisitos y cómo prepararse desde Colombia</a> y <a href="/blog/cuanto-cuesta-aprender-portugues-colombia-2026">¿Cuánto cuesta aprender portugués en Colombia en 2026?</a>.</p>
    `,
  },
  // ── Article 57 ─────────────────────────────────────────────────────────────
  {
    slug: 'toefl-ibt-vs-toefl-essentials-cual-elegir-2026',
    title: 'TOEFL iBT vs TOEFL Essentials: diferencias y cuál elegir en 2026',
    description:
      'Comparación completa entre TOEFL iBT y TOEFL Essentials: qué mide cada uno, qué universidades y empleadores aceptan cada versión, costos y cuál es más fácil de preparar para colombianos.',
    metaTitle: 'TOEFL iBT o TOEFL Essentials: cuál te conviene',
    metaDescription:
      'Qué mide cada versión del TOEFL, qué universidades y empleadores aceptan cada una, cuánto cuestan y cuál es más fácil según tu perfil.',
    date: '2026-05-30',
    updatedDate: '2026-08-21',
    readTime: 6,
    category: 'TOEFL',
    tags: ['TOEFL iBT vs TOEFL Essentials diferencias', 'TOEFL Essentials Colombia 2026', 'cuál TOEFL tomar Colombia', 'TOEFL para visa USA', 'TOEFL para universidad EE.UU. Colombia'],
    body: `
<p><strong>Revisión editorial del 21 de agosto de 2026.</strong> El TOEFL iBT vigente usa una escala principal de 1 a 6 y tareas nuevas desde enero de 2026. TOEFL Essentials conserva su propia escala de 1 a 12. No son el mismo examen y la institución debe confirmar cuál acepta.</p>
<h2>¿Por qué hay dos TOEFL ahora?</h2>
<p>ETS (Educational Testing Service), la organización que administra el TOEFL, lanzó el <strong>TOEFL Essentials</strong> en 2021 como una alternativa más accesible y flexible al TOEFL iBT. El objetivo fue ampliar el acceso al mercado de pruebas de inglés, especialmente en países donde el TOEFL iBT era difícil de tomar (centros limitados, costos altos, esperas largas). Para los colombianos, esto ha creado una pregunta legítima: ¿cuál tomo?</p>

<h2>Diferencias clave entre TOEFL iBT y TOEFL Essentials</h2>
<table>
  <thead><tr><th>Característica</th><th>TOEFL iBT</th><th>TOEFL Essentials</th></tr></thead>
  <tbody>
    <tr><td>Duración</td><td>~2 horas (versión actual reducida)</td><td>~1,5 horas</td></tr>
    <tr><td>Modalidad</td><td>Centro de pruebas o en casa (At-Home)</td><td>Solo en casa (online supervisado)</td></tr>
    <tr><td>Secciones</td><td>Reading, Listening, Speaking, Writing</td><td>Reading, Listening, Speaking, Writing (más corto)</td></tr>
    <tr><td>Escala de puntuación</td><td>1–6; equivalente global 0–120 durante la transición</td><td>1–12 (escala propia)</td></tr>
    <tr><td>Costo</td><td>Varía por país, fecha, impuestos y servicios</td><td>US$199 antes de impuestos aplicables, según ETS</td></tr>
    <tr><td>Resultados</td><td>Consulta el plazo vigente al registrarte</td><td>Normalmente 5–6 días, según ETS</td></tr>
    <tr><td>Validez</td><td>2 años</td><td>2 años</td></tr>
    <tr><td>Aceptación</td><td>Amplia, pero debe comprobarse por programa</td><td>En crecimiento; debe comprobarse explícitamente</td></tr>
  </tbody>
</table>

<h2>¿Qué acepta cada versión?</h2>
<p><strong>TOEFL iBT</strong>: es el estándar para:</p>
<ul>
  <li>Universidades de EE.UU. (Ivy League, grandes universidades públicas)</li>
  <li>Universidades de Canadá, Australia, Nueva Zelanda</li>
  <li>Procesos de admisión que lo incluyan expresamente</li>
  <li>Employers internacionales que piden evidencia de nivel avanzado</li>
  <li>Programas de maestría y doctorado en general</li>
</ul>
<p><strong>TOEFL Essentials</strong>: es aceptado por:</p>
<ul>
  <li>Instituciones que lo incluyan en su página oficial de requisitos</li>
  <li>Algunos programas de pregrado y posgrado, pero no todos</li>
  <li>Programas de transferencia de crédito y cursos intensivos de idioma</li>
  <li>Empleadores que no tienen requisitos específicos de versión</li>
</ul>
<p><strong>Antes de pagar TOEFL Essentials</strong>, verifica explícitamente con la universidad y el programa de destino si lo aceptan, qué banda exigen y si admiten la modalidad desde casa. La ausencia de Essentials en la lista oficial debe tratarse como “no confirmado”, no como aceptación.</p>

<h2>¿Cuál es más difícil?</h2>
<p>TOEFL iBT se concentra en el uso del inglés en contextos académicos. Essentials mezcla situaciones académicas y cotidianas, usa tareas más cortas y dura menos. Eso cambia la experiencia, pero no permite prometer que será más fácil para una persona concreta.</p>

<h2>¿Cuál tomar? — La decisión según tu objetivo</h2>
<table>
  <thead><tr><th>Objetivo</th><th>Tomar</th></tr></thead>
  <tbody>
    <tr><td>Maestría/doctorado en EE.UU. o Canadá</td><td>✅ TOEFL iBT</td></tr>
    <tr><td>Pregrado en EE.UU. (top 100)</td><td>✅ TOEFL iBT</td></tr>
    <tr><td>Pregrado en EE.UU. (universidades regionales)</td><td>Verificar — posiblemente Essentials</td></tr>
    <tr><td>Certificación para empleo (no visa)</td><td>El que confirme el empleador</td></tr>
    <tr><td>Programa intensivo de inglés en USA</td><td>Cualquiera — verificar con el programa</td></tr>
    <tr><td>Visa de trabajo en EE.UU. (H-1B) con empleador</td><td>Depende del empleador — ninguno obligatorio por visa</td></tr>
  </tbody>
</table>

<h2>Preparación para el TOEFL desde Colombia</h2>
<p>En WeLearn la práctica disponible está enfocada en el <strong>TOEFL iBT vigente</strong>. Incluye un <a href="/practica/toefl">mapa por tarea</a> y <a href="/examenes/toefl">20 simulacros originales de formato fijo</a>; no son pruebas oficiales ni adaptativas.</p>
<p>Lee también: <a href="/blog/toefl-ibt-preparacion-guia-completa">TOEFL iBT: guía de preparación completa para colombianos</a> y <a href="/blog/ielts-vs-toefl-cual-tomar-en-colombia">IELTS vs TOEFL: ¿cuál tomar en Colombia?</a>.</p>
    `,
  },
  // ── Article 58 ─────────────────────────────────────────────────────────────
  {
    slug: 'ielts-para-estudiar-en-irlanda',
    title: 'Estudiar en Irlanda con IELTS: universidades, costos y puntaje mínimo 2026',
    description:
      'Guía para colombianos que quieren estudiar en Irlanda: puntaje IELTS requerido, costos de universidades irlandesas, visa de estudiante y por qué Irlanda es alternativa a UK tras el Brexit.',
    metaTitle: 'Estudiar en Irlanda: puntaje IELTS y costos 2026',
    metaDescription:
      'Puntaje de IELTS que piden las universidades irlandesas, costos de matrícula, visa de estudiante y por qué es alternativa al Reino Unido.',
    date: '2026-05-30',
    readTime: 6,
    category: 'IELTS',
    tags: ['IELTS para estudiar en Irlanda Colombia', 'universidades irlandesas colombianos requisitos', 'visa de estudiante Irlanda IELTS', 'estudiar en Irlanda alternativa UK Brexit', 'IELTS 6.5 Irlanda'],
    body: `
<h2>¿Por qué Irlanda se convirtió en alternativa real a UK para colombianos?</h2>
<p>Después del Brexit (2020), UK dejó de ser parte de la Unión Europea. Esto impacta a estudiantes colombianos de dos formas: los títulos de universidades irlandesas (UE) tienen reconocimiento en 27 países europeos, mientras que los títulos de UK no. Además, Irlanda tiene un mercado laboral tech muy sólido (sede europea de Google, Meta, Apple, Amazon, Microsoft) que ofrece oportunidades laborales post-estudio significativas.</p>
<p>El English-speaking EU country con vías de trabajo post-estudio es, hoy, Irlanda. La visa de estudiante irlandesa (Study Visa) permite trabajar hasta 20 horas semanales durante el año académico y 40 horas en vacaciones. Después de graduarse, existe el "Third Level Graduate Scheme" que permite trabajar en Irlanda por 12 a 24 meses sin necesidad de work permit.</p>

<h2>Puntaje IELTS requerido en universidades irlandesas</h2>
<table>
  <thead><tr><th>Universidad</th><th>IELTS mínimo (pregrado)</th><th>IELTS mínimo (posgrado)</th><th>Notas</th></tr></thead>
  <tbody>
    <tr><td>Trinity College Dublin (TCD)</td><td>6.5 (6.0 en cada sección)</td><td>6.5–7.0</td><td>Top 100 mundial</td></tr>
    <tr><td>University College Dublin (UCD)</td><td>6.5</td><td>6.5–7.0</td><td>Fuerte en negocios y derecho</td></tr>
    <tr><td>University College Cork (UCC)</td><td>6.0–6.5</td><td>6.5</td><td>Fuerte en medicina y ciencias</td></tr>
    <tr><td>NUI Galway (University of Galway)</td><td>6.0–6.5</td><td>6.5</td><td>Fuerte en ingeniería</td></tr>
    <tr><td>Dublin City University (DCU)</td><td>6.0</td><td>6.5</td><td>Fuerte en comunicación y tech</td></tr>
    <tr><td>Maynooth University</td><td>6.0</td><td>6.0–6.5</td><td>Accesible, programas en humanidades</td></tr>
  </tbody>
</table>

<h2>Costos de estudiar en Irlanda en 2026</h2>
<table>
  <thead><tr><th>Concepto</th><th>Costo anual estimado</th></tr></thead>
  <tbody>
    <tr><td>Matrícula pregrado (fuera de UE)</td><td>€10.000–€25.000/año</td></tr>
    <tr><td>Matrícula posgrado (fuera de UE)</td><td>€10.000–€20.000/año</td></tr>
    <tr><td>Alojamiento (Dublin)</td><td>€800–€1.400/mes</td></tr>
    <tr><td>Alojamiento (otras ciudades)</td><td>€600–€1.000/mes</td></tr>
    <tr><td>Alimentación y gastos</td><td>€400–€700/mes</td></tr>
  </tbody>
</table>
<p>Irlanda es significativamente más cara que España o Italia en costo de vida, pero comparable a UK y mucho más asequible que EE.UU. o Canadá para matrícula universitaria.</p>

<h2>Proceso de visa de estudiante para Colombia → Irlanda</h2>
<ol>
  <li>Obtener la carta de admisión de la universidad irlandesa.</li>
  <li>Demostrar fondos suficientes (aproximadamente €10.000–€15.000 en cuenta bancaria).</li>
  <li>Presentar IELTS o certificado de idioma equivalente (Cambridge, PTE) al nivel requerido.</li>
  <li>Solicitar la visa de estudio (Study Visa Type D) ante el Consulado irlandés en Bogotá o Madrid.</li>
  <li>Obtener la Residence Permit al llegar a Irlanda (necesaria para trabajar legalmente).</li>
</ol>

<h2>¿Cuánto tiempo necesitas para preparar el IELTS 6.5?</h2>
<p>Para un candidato con nivel B1 sólido (capaz de sostener conversación y leer textos en inglés), alcanzar el IELTS 6.5 requiere generalmente entre 8 y 16 semanas de preparación estructurada. La clave es no preparar el examen en general — prepararlo por secciones (Reading, Listening, Writing Task 1 y 2, Speaking) con ejercicios específicos del formato IELTS.</p>

<h2>WeLearn y la preparación IELTS para Irlanda</h2>
<p>En WeLearn preparamos para el IELTS con tutores que conocen el examen y los requisitos específicos de las universidades de destino. La primera sesión con tutor es paga. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20el%20IELTS%20para%20estudiar%20en%20Irlanda%20y%20quiero%20saber%20m%C3%A1s%20sobre%20las%20clases%20de%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o visita <a href="/clases-de-ingles">nuestra página de inglés</a>.</p>
<p>Lee también: <a href="/blog/como-prepararse-para-el-ielts-en-3-meses">Cómo prepararse para el IELTS en 3 meses</a> y <a href="/blog/migrar-a-canada-requisitos-ielts-ingles">Migrar a Canadá: requisitos de IELTS e inglés</a>.</p>
    `,
  },
  // ── Article 59 ─────────────────────────────────────────────────────────────
  {
    slug: 'aprender-coreano-con-kpop-y-dramas-funciona',
    title: '¿Se puede aprender coreano con K-pop y K-dramas? Lo que dice la evidencia',
    description:
      'Guía honesta sobre aprender coreano con K-pop y K-dramas: qué sí puedes aprender de forma natural, qué no puedes aprender solo con contenido, y cómo combinar ambos para avanzar de verdad.',
    metaTitle: 'Aprender coreano con K-pop y K-dramas: ¿funciona?',
    metaDescription:
      'Qué se aprende de verdad viendo K-dramas, qué no se aprende solo con contenido y cómo combinarlo con estudio para avanzar.',
    date: '2026-05-30',
    readTime: 7,
    category: 'Coreano',
    tags: ['aprender coreano con K-pop y K-dramas', 'coreano con dramas netflix Colombia', 'aprender coreano autodidacta K-pop', 'K-drama para aprender coreano hispanohablantes', 'coreano informal vs formal'],
    body: `
<h2>La pregunta honesta: ¿se puede aprender coreano con K-dramas?</h2>
<p>La respuesta corta: sí y no. Puedes aprender muchísimo vocabulario, pronunciación y expresiones de la vida cotidiana. Pero hay cosas fundamentales del coreano — la gramática formal, los honoríficos, el sistema de escritura, el lenguaje profesional — que los K-dramas no enseñan bien o directamente no enseñan.</p>
<p>La trampa más común es la siguiente: alguien lleva dos años viendo dramas y escuchando BTS, siente que "entiende bastante", pero cuando intenta escribir, leer o hablar en un contexto real, se da cuenta de que tiene huecos enormes en gramática y vocabulario formal.</p>

<h2>Lo que SÍ puedes aprender de K-pop y K-dramas</h2>
<ul>
  <li><strong>Pronunciación y ritmo</strong>: escuchar coreano nativo constantemente entrena el oído para los sonidos que no existen en español (como ㅓ, ㅡ, la distinción entre ㄹ y ㅇ)</li>
  <li><strong>Vocabulario cotidiano</strong>: expresiones del día a día como saludos, emociones, comida, familia, situaciones románticas (muy frecuentes en dramas)</li>
  <li><strong>Expresiones idiomáticas</strong>: frases hechas que no enseñan los libros — 대박! (¡increíble!), 어떡해 (¿qué hago?), 화이팅 (ánimo)</li>
  <li><strong>Motivación</strong>: el mayor activo del K-pop/K-drama como herramienta de aprendizaje. El engagement emocional con el contenido hace que el estudio no se sienta como estudio</li>
  <li><strong>Velocidad del habla real</strong>: los coreanos hablan a velocidad natural, con contracciones y reducciones que los libros no muestran</li>
</ul>

<h2>Lo que NO puedes aprender solo con K-pop y K-dramas</h2>
<ul>
  <li><strong>Hangul</strong>: sin aprender a leer el sistema de escritura, el aprendizaje por input auditivo tiene un techo muy bajo</li>
  <li><strong>Gramática formal</strong>: los dramas usan principalmente formas habladas informales (반말 banmal) y el nivel de educación (존댓말 jondaemal). La gramática completa — incluyendo conectores, formas nominalizadas, condicionales — no está expuesta suficientemente</li>
  <li><strong>Escritura</strong>: ningún drama te enseña a escribir</li>
  <li><strong>Coreano profesional y académico</strong>: el lenguaje del TOPIK, de los negocios o de la academia requiere vocabulario Sino-coreano (한자어) que rara vez aparece en dramas de entretenimiento</li>
  <li><strong>Producción oral estructurada</strong>: entender coreano y producirlo son habilidades distintas. Los dramas entrenan el input, no el output</li>
</ul>

<h2>Cómo combinar K-pop/K-dramas con estudio estructurado</h2>
<table>
  <thead><tr><th>Estrategia</th><th>Cómo hacerlo</th></tr></thead>
  <tbody>
    <tr><td>Shadowing con K-pop</td><td>Aprende la letra completa de 5 canciones, practica pronunciarlas en voz alta copiando el ritmo y la entonación</td></tr>
    <tr><td>Dramas con subtítulos en coreano</td><td>Ve un episodio con subtítulos en inglés, luego el mismo episodio con subtítulos en coreano. Pausa y lee cada bloque</td></tr>
    <tr><td>Método de input intensivo</td><td>Elige una escena de 2–3 minutos de tu drama favorito y analiza cada línea con diccionario</td></tr>
    <tr><td>Vocabulario en contexto</td><td>Anota palabras nuevas que escuchas en dramas y estúdialas con Anki (tarjetas con audio del drama)</td></tr>
    <tr><td>Clase + contenido</td><td>En clases aprende la gramática y el vocabulario formal; fuera de clases, consume K-pop y K-dramas para practicar el input</td></tr>
  </tbody>
</table>

<h2>Los mejores K-dramas para aprender coreano por nivel</h2>
<ul>
  <li><strong>Principiantes (A1–A2)</strong>: <em>Weightlifting Fairy Kim Bok-joo</em>, <em>Reply 1988</em> — diálogos cotidianos, vocabulario simple</li>
  <li><strong>Intermedios (B1)</strong>: <em>Crash Landing on You</em>, <em>Hospital Playlist</em> — más vocabulario formal, diferentes acentos</li>
  <li><strong>Avanzados (B2+)</strong>: dramas de sala de juntas (<em>Misaeng</em>) o dramas históricos (<em>Jewel in the Palace</em>) — vocabulario formal y arcaico</li>
</ul>

<h2>WeLearn y el coreano para fans de K-pop y K-dramas</h2>
<p>En WeLearn sabemos que muchos de nuestros estudiantes de coreano llegan por el K-pop o los dramas. El <a href="/metodo">método de 17 pasos</a> aprovecha esa motivación y la convierte en estructura real: Hangul desde el día 1, gramática progresiva y mucho contenido cultural. La primera clase con tutor es paga: <a href="https://wa.me/573005004253?text=Hola%2C%20me%20gusta%20el%20K-pop%20y%20los%20K-dramas%20y%20quiero%20aprender%20coreano%20de%20verdad.%20%C2%BFCuánto%20cuesta%3F" target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o visita <a href="/clases-de-coreano">nuestra página de coreano</a>.</p>
<p>Lee también: <a href="/blog/hangul-aprender-en-una-semana-guia-completa">Hangul en 1 semana: la guía definitiva para hispanohablantes</a> y <a href="/blog/aprender-coreano-siendo-hispanohablante">Ventajas y retos de aprender coreano siendo hispanohablante</a>.</p>
    `,
  },
  // ── Article 60 ─────────────────────────────────────────────────────────────
  {
    slug: 'ingles-b2-c1-para-trabajo-remoto-global',
    title: 'Qué nivel de inglés piden de verdad en el trabajo remoto internacional',
    description:
      'Guía para colombianos que buscan trabajo remoto en empresas internacionales: qué nivel de inglés necesitas, por qué B2 no siempre es suficiente, cómo practicar el inglés profesional y cómo certificarlo.',
    metaTitle: 'Qué nivel de inglés piden en el trabajo remoto global',
    metaDescription:
      'Por qué un B2 no siempre alcanza para trabajar en remoto con empresas internacionales, qué evalúan de verdad y cómo cerrar la brecha.',
    date: '2026-05-30',
    readTime: 6,
    category: 'Inglés',
    tags: ['inglés B2 C1 trabajo remoto Colombia', 'nivel inglés trabajo remoto empresas globales', 'inglés profesional para trabajo remoto', 'inglés C1 empleos internacionales Colombia', 'preparar inglés para trabajo remoto'],
    body: `
<h2>¿Qué nivel de inglés necesita un colombiano para trabajar remotamente con empleadores globales?</h2>
<p>La respuesta varía según el rol, la empresa y el grado de autonomía del trabajo. Pero hay una realidad que muchos candidatos descubren tarde: <strong>B2 teórico no es lo mismo que B2 funcional en entornos de trabajo remoto</strong>. En un trabajo remoto con equipo distribuido, el inglés no es solo para comunicarse — es para ser percibido como competente, confiable y profesional.</p>

<h2>Inglés por tipo de rol remoto</h2>
<table>
  <thead><tr><th>Tipo de rol</th><th>Nivel mínimo real</th><th>Por qué</th></tr></thead>
  <tbody>
    <tr><td>Desarrollador de software (individual contributor)</td><td>B2 técnico</td><td>Código, PRs, Slack, documentación técnica. Menos reuniones verbales.</td></tr>
    <tr><td>Diseñador UX/UI</td><td>B2 + presentación oral clara</td><td>Presentar diseños a stakeholders en inglés requiere vocabulario de diseño y claridad</td></tr>
    <tr><td>Customer Success / Support</td><td>B2 escrito muy sólido + speaking claro</td><td>Comunicación directa con clientes angloparlantes</td></tr>
    <tr><td>Project Manager / Scrum Master</td><td>C1</td><td>Facilitar reuniones, negociar plazos, redactar specs complejos</td></tr>
    <tr><td>Marketing / Copywriter</td><td>C1–C2</td><td>La redacción persuasiva en inglés requiere matices que B2 no garantiza</td></tr>
    <tr><td>Finance / Legal</td><td>C1</td><td>Vocabulario técnico especializado y documentos contractuales</td></tr>
  </tbody>
</table>

<h2>Las 4 competencias del inglés profesional remoto</h2>
<p>El inglés de trabajo remoto tiene exigencias específicas que el inglés académico no cubre completamente:</p>
<ol>
  <li><strong>Slack / email profesional</strong>: saber escribir mensajes directos, claros y con el tono correcto (no muy formal, no muy informal). Expresiones como "circling back", "per my last email", "heads up", "let's loop in..." son parte del vocabulario estándar.</li>
  <li><strong>Video calls</strong>: hablar con confianza en llamadas con lag, interrupciones y sin poder leer bien el lenguaje corporal. Saber decir "sorry, you broke up there" o "can you repeat that?" sin sentir vergüenza.</li>
  <li><strong>Documentación técnica o de proyecto</strong>: redactar tickets, specs, retrospectivas, reportes de estado. Requiere vocabulario específico y capacidad de síntesis.</li>
  <li><strong>Negociación y feedback</strong>: decir no, pedir más tiempo, dar feedback crítico — en inglés formal pero no agresivo.</li>
</ol>

<h2>¿Necesitas certificar tu inglés para trabajar remoto?</h2>
<p>La mayoría de empleadores de trabajo remoto no piden IELTS ni TOEFL para contratarte — lo evalúan en la entrevista directamente. Sin embargo, tener una certificación puede ayudar en dos escenarios:</p>
<ul>
  <li>Si el rol lo requiere explícitamente (muchos roles en empresas reguladas, consultoría o educación)</li>
  <li>Si tu CV está compitiendo con muchos otros candidatos y necesitas una señal tangible de nivel</li>
</ul>
<p>En ese caso, el IELTS o el TOEFL son reconocidos globalmente. Para trabajo remoto (no migración), el TOEFL Essentials puede ser suficiente y es más accesible en costo.</p>

<h2>Cómo practicar el inglés específico para trabajo remoto</h2>
<ul>
  <li><strong>Unirte a comunidades de developers hispanohablantes que trabajan en inglés</strong> (No Fluff Jobs, Remote OK, Slack communities) y leer cómo se comunican</li>
  <li><strong>Practicar mock interviews en inglés</strong> con feedback sobre pronunciación, vocabulario y fluidez</li>
  <li><strong>Redactar tu perfil de LinkedIn en inglés</strong> y recibir feedback de un tutor nativo o especializado</li>
  <li><strong>Hablar inglés en reuniones simuladas</strong> — esto es exactamente lo que hacemos en WeLearn para estudiantes con objetivo laboral</li>
</ul>

<h2>WeLearn y el inglés para trabajo remoto</h2>
<p>En WeLearn diseñamos planes de inglés enfocados en el objetivo específico del estudiante. Si tu meta es conseguir trabajo remoto con empresa internacional, el plan se enfoca en inglés profesional, entrevistas, comunicación escrita y speaking en llamadas. Primera clase de diagnóstico de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20mejorar%20mi%20ingl%C3%A9s%20para%20trabajar%20de%20forma%20remota%20con%20empresas%20internacionales.%20%C2%BFPueden%20ayudarme%3F" target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o visita <a href="/clases-de-ingles">nuestra página de inglés</a>.</p>
<p>Lee también: <a href="/blog/ingles-para-trabajo-remoto-empleadores-globales">Inglés para trabajo remoto: lo que buscan los empleadores globales</a> y <a href="/blog/niveles-de-ingles-a1-a2-b1-b2-c1-c2">Niveles A1–C2: qué significa cada nivel y para qué sirve</a>.</p>
    `,
  },
  // ── Article 61 ─────────────────────────────────────────────────────────────
  {
    slug: 'ingles-para-migrar-a-nueva-zelanda-ielts',
    title: 'Migrar a Nueva Zelanda: puntaje IELTS requerido y tipos de visa en 2026',
    description:
      'Guía completa para colombianos que quieren migrar a Nueva Zelanda: qué puntaje IELTS necesitas, tipos de visa disponibles (Skilled Migrant, Working Holiday, Global Impact), costos y cómo prepararte.',
    metaTitle: 'Migrar a Nueva Zelanda: puntaje IELTS y visas 2026',
    metaDescription:
      'Qué puntaje de IELTS pide cada visa neozelandesa, incluidas Skilled Migrant y Working Holiday, y cómo se acredita desde Colombia.',
    date: '2026-05-30',
    readTime: 6,
    category: 'Migración',
    tags: ['migrar a Nueva Zelanda Colombia IELTS', 'visa Nueva Zelanda colombianos 2026', 'IELTS puntaje mínimo Nueva Zelanda', 'Skilled Migrant Nueva Zelanda requisitos', 'working holiday visa Nueva Zelanda Colombia'],
    body: `
<h2>¿Por qué Nueva Zelanda para colombianos?</h2>
<p>Nueva Zelanda es consistentemente uno de los países más vivibles del mundo y ha construido uno de los sistemas de inmigración más claros y accesibles para profesionales calificados. A diferencia de Canadá (con Express Entry muy competitivo) o Australia (con costos de vida más altos), Nueva Zelanda tiene puntos a favor específicos: menor competencia en la cola de inmigración, calidad de vida excepcional (especialmente fuera de Auckland), y un mercado laboral con escasez de profesionales en salud, ingeniería, IT y construcción.</p>
<p>Colombia tiene vuelos directos a Auckland vía Bogotá-Miami-Auckland o Bogotá-Lima-Auckland, y la comunidad colombiana en NZ ha crecido significativamente desde 2018.</p>

<h2>Tipos de visa para colombianos que quieren vivir en Nueva Zelanda</h2>
<table>
  <thead><tr><th>Tipo de visa</th><th>Para quién</th><th>Requisito de inglés</th><th>Duración</th></tr></thead>
  <tbody>
    <tr><td>Working Holiday Visa</td><td>18–30 años (hasta 35 desde 2023)</td><td>IELTS 5.0 o equivalente</td><td>12 meses (renovable 1 vez)</td></tr>
    <tr><td>Skilled Migrant Category Resident Visa</td><td>Profesionales calificados con oferta de trabajo</td><td>IELTS 6.5 overall (6.0 por sección)</td><td>Residencia permanente</td></tr>
    <tr><td>Accredited Employer Work Visa (AEWV)</td><td>Trabajadores con empleador acreditado en NZ</td><td>IELTS 5.0 básico (6.5 para profesiones reguladas)</td><td>Hasta 5 años</td></tr>
    <tr><td>Visa de estudiante</td><td>Estudiantes en instituciones neozelandesas</td><td>IELTS 5.5–6.5 (según institución)</td><td>Duración del programa</td></tr>
    <tr><td>Global Impact Visa (Edmund Hillary)</td><td>Innovadores y emprendedores de alto impacto</td><td>No hay requisito de IELTS explícito</td><td>28 meses</td></tr>
  </tbody>
</table>

<h2>IELTS requerido según el tipo de residencia en NZ</h2>
<p>Immigration New Zealand (INZ) usa el IELTS como el estándar principal para acreditar dominio del inglés. Los puntajes mínimos requeridos son:</p>
<ul>
  <li><strong>Residencia permanente (Skilled Migrant)</strong>: IELTS 6.5 overall, con no menos de 6.0 en cada sección (Reading, Listening, Writing, Speaking)</li>
  <li><strong>Profesiones reguladas</strong> (médicos, enfermeras, abogados, contadores): IELTS 7.0+ en cada sección, dependiendo del colegio profesional</li>
  <li><strong>Working Holiday</strong>: IELTS 5.0 o certificado de una institución de habla inglesa. Algunas posiciones laborales pueden pedir más</li>
  <li><strong>AEWV</strong>: IELTS 5.0 para roles no especializados; hasta 6.5 para roles técnicos o de liderazgo</li>
</ul>
<p>Nueva Zelanda también acepta Cambridge English, PTE Academic y TOEFL iBT como alternativas al IELTS.</p>

<h2>Sectores más demandados en Nueva Zelanda para colombianos</h2>
<table>
  <thead><tr><th>Sector</th><th>Roles más buscados</th><th>IELTS recomendado</th></tr></thead>
  <tbody>
    <tr><td>Salud</td><td>Enfermeras, médicos, fisioterapeutas</td><td>7.0+ (cada sección)</td></tr>
    <tr><td>IT / Tecnología</td><td>Desarrolladores, ingenieros de datos, UX</td><td>6.5</td></tr>
    <tr><td>Ingeniería</td><td>Civil, mecánica, eléctrica</td><td>6.5</td></tr>
    <tr><td>Construcción</td><td>Electricistas, plomeros, carpinteros</td><td>5.0–6.0</td></tr>
    <tr><td>Educación</td><td>Docentes de primaria y secundaria</td><td>7.5 (Teaching Council NZ)</td></tr>
    <tr><td>Agricultura</td><td>Técnicos agrícolas, trabajadores rurales</td><td>5.0–5.5</td></tr>
  </tbody>
</table>

<h2>¿Cuánto tiempo necesitas para preparar el IELTS para NZ?</h2>
<p>Para un IELTS 6.5 (residencia permanente), un candidato con nivel B2 real necesita típicamente 8–16 semanas de preparación intensiva. El foco debe estar en Writing y Speaking, las secciones donde los candidatos hispanohablantes suelen perder más puntos.</p>

<h2>WeLearn y la preparación IELTS para Nueva Zelanda</h2>
<p>En WeLearn preparamos para el IELTS Academic y General Training con tutores especializados. Conocemos los requisitos específicos de Immigration New Zealand y diseñamos el plan según tu objetivo de visa. Primera clase de diagnóstico de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20el%20IELTS%20para%20migrar%20a%20Nueva%20Zelanda%20y%20quiero%20saber%20m%C3%A1s%20sobre%20las%20clases%20de%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o visita <a href="/clases-de-ingles">nuestra página de inglés</a>.</p>
<p>Lee también: <a href="/blog/migrar-a-australia-con-ielts">Migrar a Australia con IELTS: puntajes mínimos y tipos de visa</a> y <a href="/blog/migrar-a-canada-requisitos-ielts-ingles">Migrar a Canadá: requisitos de inglés para residencia permanente</a>.</p>
    `,
  },
  // ── Article 62 ─────────────────────────────────────────────────────────────
  {
    slug: 'delf-cual-nivel-necesitas-y-para-que-sirve',
    title: 'DELF y DALF: cuál nivel necesitas según tu objetivo real en 2026',
    description:
      'Guía práctica del DELF y DALF para colombianos: qué nivel necesitas para trabajar en Francia, estudiar en Quebec, o hacer la Alianza Francesa, y cuál es la diferencia entre DELF y DALF.',
    metaTitle: 'DELF y DALF: qué nivel necesitas según tu objetivo',
    metaDescription:
      'Qué nivel de DELF o DALF piden para trabajar en Francia, estudiar en Quebec o migrar, y cuál te conviene presentar primero.',
    date: '2026-05-30',
    readTime: 6,
    category: 'Francés',
    tags: ['DELF cuál nivel necesito Colombia', 'DELF A2 B1 B2 para qué sirve', 'DALF C1 para universidades francesas', 'diferencia DELF DALF Colombia', 'DELF para visa Francia colombianos'],
    body: `
<h2>DELF vs DALF: ¿cuál es la diferencia?</h2>
<p>El DELF (Diplôme d'Études en Langue Française) y el DALF (Diplôme Approfondi de Langue Française) son las certificaciones oficiales de francés del Ministerio de Educación Nacional de Francia. Son las únicas certificaciones de francés como lengua extranjera emitidas directamente por el gobierno francés y reconocidas internacionalmente sin fecha de vencimiento.</p>
<table>
  <thead><tr><th>Certificación</th><th>Niveles</th><th>Para quién</th></tr></thead>
  <tbody>
    <tr><td>DELF</td><td>A1, A2, B1, B2</td><td>Usuarios básicos e intermedios del francés</td></tr>
    <tr><td>DALF</td><td>C1, C2</td><td>Usuarios avanzados — acceso a universidades, profesionales</td></tr>
  </tbody>
</table>
<p>Cada nivel es independiente: puedes tener el DELF B1 sin tener el A1 o A2. Tampoco es necesario presentarlos en orden.</p>

<h2>Qué nivel de DELF necesitas según tu objetivo</h2>
<table>
  <thead><tr><th>Objetivo</th><th>Nivel mínimo recomendado</th><th>Notas</th></tr></thead>
  <tbody>
    <tr><td>Residencia en Francia (visa de reagrupación familiar)</td><td>DELF A2</td><td>Exigido formalmente para algunas visas de larga duración</td></tr>
    <tr><td>Trabajar en Francia como empleado calificado</td><td>DELF B1–B2</td><td>B2 para roles con interacción con clientes o pacientes</td></tr>
    <tr><td>Estudiar en universidades francesas (pregrado)</td><td>DALF C1</td><td>La mayoría de universidades francesas exigen C1 o TCF equivalente</td></tr>
    <tr><td>Trabajar como médico/enfermera en Francia</td><td>DALF C1 + prueba específica del Consejo de la Orden</td><td>Similar al Fachsprachprüfung en Alemania</td></tr>
    <tr><td>Inmigrar a Quebec (Express Entry)</td><td>TCF Canadá B2 equivalente</td><td>El DELF B2 no se usa directamente — se usa el TCF Canadá</td></tr>
    <tr><td>Citizenship en Francia (naturalización)</td><td>DELF B1 mínimo</td><td>Requerimiento desde 2012</td></tr>
    <tr><td>Acreditación académica / CV profesional</td><td>DELF B2</td><td>El nivel reconocido como "dominio funcional" del francés</td></tr>
  </tbody>
</table>

<h2>¿Qué evalúa cada nivel del DELF?</h2>
<ul>
  <li><strong>DELF A1</strong>: comprensión y producción oral y escrita muy básica. Vocabulario de supervivencia. Duración: ~2h10min.</li>
  <li><strong>DELF A2</strong>: intercambio de información sobre rutina diaria, entorno inmediato. Duración: ~2h30min.</li>
  <li><strong>DELF B1</strong>: interacción fluida sobre temas familiares, capacidad de dar opiniones. Duración: ~2h50min. El más popular para objetivos migratorios.</li>
  <li><strong>DELF B2</strong>: participar activamente en debates, textos complejos, argumentación. Duración: ~2h30min. El más valorado laboralmente.</li>
  <li><strong>DALF C1</strong>: textos académicos complejos, producción oral muy fluida. Duración: ~3h30min. Obligatorio para universidades francesas.</li>
  <li><strong>DALF C2</strong>: dominio casi nativo. Síntesis de múltiples textos complejos, argumentación sofisticada. Duración: ~4h.</li>
</ul>

<h2>¿Cuánto cuesta el DELF en Colombia?</h2>
<p>El DELF se presenta en la Alianza Francesa de cada ciudad. Los costos aproximados (varían por ciudad y nivel) son:</p>
<table>
  <thead><tr><th>Nivel</th><th>Costo aproximado (COP)</th></tr></thead>
  <tbody>
    <tr><td>DELF A1</td><td>$300.000–$400.000</td></tr>
    <tr><td>DELF A2</td><td>$320.000–$420.000</td></tr>
    <tr><td>DELF B1</td><td>$380.000–$500.000</td></tr>
    <tr><td>DELF B2</td><td>$420.000–$550.000</td></tr>
    <tr><td>DALF C1</td><td>$500.000–$650.000</td></tr>
    <tr><td>DALF C2</td><td>$520.000–$700.000</td></tr>
  </tbody>
</table>

<h2>¿Cuánto tiempo necesitas para cada nivel de DELF?</h2>
<table>
  <thead><tr><th>Meta</th><th>Tiempo estimado (desde cero, 2 clases/semana)</th></tr></thead>
  <tbody>
    <tr><td>DELF A2</td><td>5–8 meses</td></tr>
    <tr><td>DELF B1</td><td>10–16 meses</td></tr>
    <tr><td>DELF B2</td><td>18–26 meses</td></tr>
    <tr><td>DALF C1</td><td>26–38 meses</td></tr>
  </tbody>
</table>

<h2>WeLearn y la preparación DELF/DALF</h2>
<p>En WeLearn preparamos para el DELF B1, B2 y DALF C1 con tutores especializados en francés para colombianos. El plan se adapta a tu nivel inicial y tu fecha de examen. Primera clase de diagnóstico de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20el%20DELF%20y%20quisiera%20saber%20m%C3%A1s%20sobre%20las%20clases%20de%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o visita <a href="/clases-de-frances">nuestra página de francés</a>.</p>
<p>Lee también: <a href="/blog/delf-dalf-guia-preparacion-colombianos">DELF y DALF: la guía completa de preparación para colombianos</a> y <a href="/blog/tcf-canada-frances-para-inmigrar-a-quebec">TCF Canadá: el examen de francés para inmigrar a Quebec</a>.</p>
    `,
  },
  // ── Article 63 ─────────────────────────────────────────────────────────────
  {
    slug: 'aprender-dos-idiomas-a-la-vez-es-posible',
    title: '¿Se pueden aprender dos idiomas a la vez? Lo que dice la ciencia',
    description:
      'Guía basada en evidencia sobre si es posible aprender dos idiomas simultáneamente: cuándo tiene sentido, cuándo no, y cómo organizar el estudio si quieres aprender dos idiomas al mismo tiempo.',
    metaTitle: '¿Se pueden aprender dos idiomas a la vez?',
    metaDescription:
      'Cuándo tiene sentido estudiar dos idiomas en paralelo, cuándo se estorban entre sí y cómo repartir el estudio si decides hacerlo.',
    date: '2026-05-30',
    readTime: 6,
    category: 'Método',
    tags: ['aprender dos idiomas a la vez', 'aprender dos idiomas simultáneamente Colombia', 'inglés y coreano a la vez', 'multilingüismo estrategia aprendizaje', 'cuántos idiomas aprender a la vez'],
    body: `
<h2>La pregunta que muchos se hacen</h2>
<p>¿Puedo aprender inglés y coreano al mismo tiempo? ¿O inglés y portugués? ¿O francés y alemán? Es una de las preguntas más frecuentes que recibimos en WeLearn, especialmente de estudiantes que tienen dos objetivos urgentes: por ejemplo, necesitan el IELTS para una universidad y también quieren aprender coreano porque les gusta el K-pop.</p>
<p>La respuesta honesta es: depende. Y las condiciones en que "sí" o "no" tienen mucho que ver con tu nivel actual, tu tiempo disponible, y cuán similares son los dos idiomas.</p>

<h2>Lo que la ciencia dice sobre el aprendizaje de múltiples idiomas</h2>
<p>La investigación en psicolingüística muestra que el cerebro humano puede procesar y almacenar múltiples idiomas, pero con algunas condiciones:</p>
<ul>
  <li><strong>Interferencia léxica</strong>: cuando dos idiomas son similares (ej. español y portugués), el vocabulario de uno interfiere con el otro, especialmente en los primeros meses</li>
  <li><strong>Carga cognitiva</strong>: aprender dos idiomas desde cero simultáneamente divide los recursos cognitivos disponibles y puede ralentizar el progreso en ambos</li>
  <li><strong>Ventaja del multilingüismo previo</strong>: si ya hablas más de dos idiomas, añadir un tercero o cuarto es significativamente más fácil</li>
  <li><strong>El rol de la proficiencia base</strong>: si uno de los dos idiomas ya está en nivel B1+, aprenderlo no requiere tanto esfuerzo cognitivo y puedes dedicar más recursos al nuevo</li>
</ul>

<h2>¿Cuándo SÍ tiene sentido aprender dos idiomas a la vez?</h2>
<table>
  <thead><tr><th>Situación</th><th>¿Es viable?</th><th>Estrategia recomendada</th></tr></thead>
  <tbody>
    <tr><td>Tienes B1 en uno y empiezas el otro desde cero</td><td>✅ Sí, con estructura</td><td>2–3 clases/sem del nuevo + mantenimiento del actual</td></tr>
    <tr><td>Los dos son completamente diferentes (ej. inglés + coreano)</td><td>✅ Sí, sin interferencia</td><td>Sesiones separadas, días alternos para cada idioma</td></tr>
    <tr><td>Los dos son similares (ej. portugués + italiano)</td><td>⚠️ Con precaución</td><td>Espera solidificar el nivel B1 en uno antes de iniciar el otro</td></tr>
    <tr><td>Los dos son desde cero y tienes poco tiempo</td><td>❌ No recomendado</td><td>Prioriza el más urgente, añade el segundo cuando llegues a A2</td></tr>
    <tr><td>Uno es para examen urgente (IELTS en 3 meses)</td><td>❌ No para el segundo</td><td>Enfócate en el examen, el otro idioma puede esperar</td></tr>
  </tbody>
</table>

<h2>Cómo organizar el estudio si quieres aprender dos idiomas</h2>
<ol>
  <li><strong>Alterna días, no horas</strong>: estudiar un idioma lunes, miércoles, viernes y el otro martes, jueves, sábado evita la mezcla de memorias que ocurre cuando cambias de idioma varias veces en el mismo día.</li>
  <li><strong>Ten un objetivo claro para cada uno</strong>: "Quiero llegar a B2 en inglés para el IELTS" y "Quiero llegar a A2 en coreano para una visita a Corea". Objetivos claros evitan que uno de los dos se abandone.</li>
  <li><strong>Reduce el input pasivo por idioma</strong>: el 70% del aprendizaje es input (lectura, escucha). Alterna los idiomas en tu consumo de contenido: K-dramas para el coreano, podcasts en inglés para el inglés.</li>
  <li><strong>Haz seguimiento separado del progreso</strong>: llevar un diario o registro de vocabulario por idioma evita mezclarlos en la memoria de trabajo.</li>
</ol>

<h2>El caso de inglés + coreano: la combinación más popular en WeLearn</h2>
<p>La combinación inglés + coreano es especialmente viable porque los dos idiomas son completamente diferentes en estructura, vocabulario y escritura. No hay interferencia léxica. El inglés (alfabeto latino) y el coreano (Hangul, sistema silábico) usan sistemas de escritura distintos, lo que además ayuda al cerebro a mantenerlos separados.</p>
<p>En WeLearn tenemos estudiantes que llevan clases de inglés para el IELTS y al mismo tiempo están en el método de coreano. Lo que funciona: clases de inglés 2 veces por semana + clases de coreano 1 vez por semana. Con práctica autónoma de 20–30 min diarios por idioma, el progreso en ambos es real.</p>

<h2>WeLearn y el aprendizaje de múltiples idiomas</h2>
<p>Si tienes dos objetivos de idioma, el primer paso es una sesión de diagnóstico donde definimos cuál es tu nivel real en cada uno y qué plan tiene más sentido según tu tiempo disponible. Primera clase de diagnóstico de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20dos%20idiomas%20a%20la%20vez%20y%20quisiera%20que%20me%20orienten%20sobre%20cómo%20hacerlo." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o visita <a href="/clases-de-idiomas">nuestra página de idiomas</a>.</p>
<p>Lee también: <a href="/blog/como-aprender-un-idioma-mas-rapido">Cómo aprender un idioma más rápido: lo que dice la ciencia</a> y <a href="/blog/aprender-idiomas-con-series-y-peliculas">Aprender idiomas con series y películas: lo que funciona</a>.</p>
    `,
  },
  // ── Article 64 ─────────────────────────────────────────────────────────────
  {
    slug: 'icfes-ingles-plan-estudio-3-meses',
    title: 'ICFES inglés en 3 meses: plan de estudio semanal para subir tu puntaje',
    description:
      'Plan de estudio semana a semana para mejorar tu puntaje de inglés en el ICFES Saber 11 en 3 meses. Incluye recursos gratuitos, simulacros y las áreas específicas donde los estudiantes pierden más puntos.',
    metaTitle: 'ICFES inglés en 3 meses: plan de estudio semanal',
    metaDescription:
      'Plan semana a semana para subir el puntaje de inglés del Saber 11, con recursos gratuitos y las áreas donde más puntos se pierden.',
    date: '2026-05-30',
    updatedDate: '2026-09-08',
    readTime: 7,
    category: 'ICFES',
    tags: ['ICFES inglés en 3 meses plan de estudio', 'subir puntaje inglés ICFES Colombia', 'preparación ICFES inglés semana a semana', 'ICFES inglés recursos gratuitos', 'mejorar inglés para ICFES rápido'],
    body: `
<h2>¿Cuánto vale el inglés en el ICFES Saber 11?</h2>
<p>El componente de inglés se reporta en una escala de 0 a 100 y con uno de cuatro niveles: Pre A1, A1, A2 o B1. No existe un corte universal de admisión: cada universidad, programa o convocatoria decide cómo utiliza los resultados de Saber 11.</p>
<ol>
  <li><strong>Resultado individual:</strong> permite reconocer si estás en Pre A1, A1, A2 o B1.</li>
  <li><strong>Procesos externos:</strong> una institución puede considerar el resultado, pero debes consultar la convocatoria vigente y no asumir un requisito general.</li>
</ol>
<p>Si estás en A2, el siguiente rango reportado es B1. B1 es el techo de Saber 11: el examen no reporta B2 ni niveles superiores.</p>

<h2>Qué evalúa el ICFES en inglés</h2>
<p>La prueba evalúa <strong>lectura y uso de la lengua</strong>: vocabulario, lenguaje funcional, gramática en contexto y comprensión literal e inferencial. No evalúa Writing, Speaking ni Listening. Por eso la preparación debe combinar lectura con decisiones lingüísticas en contexto.</p>
<table>
  <thead><tr><th>Parte</th><th>Peso aproximado</th><th>Habilidad</th></tr></thead>
  <tbody>
    <tr><td>Partes 1, 2, 3 y 6</td><td>11% cada una</td><td>Vocabulario, avisos, conversaciones e inferencia</td></tr>
    <tr><td>Parte 4</td><td>18%</td><td>Gramática dentro de un texto</td></tr>
    <tr><td>Parte 5</td><td>16%</td><td>Información explícita y paráfrasis</td></tr>
    <tr><td>Parte 7</td><td>22%</td><td>Vocabulario y gramática en textos para completar</td></tr>
  </tbody>
</table>
<p>Consulta la <a href="/practica/icfes-saber-11">ruta completa de las siete partes</a> para ver ejemplos y practicar cada habilidad.</p>

<h2>Plan de estudio: 12 semanas para subir un nivel en inglés ICFES</h2>
<table>
  <thead><tr><th>Semanas</th><th>Objetivo</th><th>Actividades</th></tr></thead>
  <tbody>
    <tr><td>1–2</td><td>Diagnóstico y vocabulario básico</td><td>Hacer un diagnóstico y una muestra histórica atribuida. Identificar vocabulario desconocido. Listas A1–A2.</td></tr>
    <tr><td>3–4</td><td>Gramática funcional para Reading</td><td>Tiempos verbales (presente, pasado, presente perfecto). Conectores y coherencia.</td></tr>
    <tr><td>5–6</td><td>Vocabulario A2–B1</td><td>Estudio de listas de vocabulario frecuente (Longman 3000, Word frequency lists). Lectura de textos A2.</td></tr>
    <tr><td>7–8</td><td>Estrategias de lectura</td><td>Skimming y scanning. Identificar ideas principales sin leer todo el texto. Textos B1.</td></tr>
    <tr><td>9–10</td><td>Muestras históricas</td><td>Resolver dos bancos atribuidos con su extensión local y revisar los errores.</td></tr>
    <tr><td>11</td><td>Vocabulario específico en contextos académicos</td><td>Textos sobre ciencia, historia, tecnología (los más frecuentes en ICFES).</td></tr>
    <tr><td>12</td><td>Simulacro final + ajuste</td><td>Prueba oficial anterior. Revisar solo los tipos de preguntas donde más fallas.</td></tr>
  </tbody>
</table>

<h2>Recursos gratuitos para preparar el inglés ICFES</h2>
<ul>
  <li><strong><a href="/examenes/icfes">Catálogo de simulacros ICFES Inglés</a></strong>: 31 recursos diferenciados por procedencia y extensión, con acceso al simulacro guiado de 55 preguntas.</li>
  <li><strong>Caja de herramientas del ICFES</strong>: cuadernillos, preguntas explicadas y materiales publicados por la entidad.</li>
  <li><strong>British Council Learn English</strong> (learnenglish.britishcouncil.org): materiales gratuitos de lectura por nivel</li>
  <li><strong>Duolingo</strong> (solo para vocabulario básico A1–A2 — no es suficiente solo con esto)</li>
  <li><strong>Newsela</strong> (newsela.com): artículos de noticias adaptados por nivel de lectura</li>
  <li><strong>BBC Learning English</strong> (bbc.co.uk/learningenglish): lecturas y podcasts gratis por nivel</li>
</ul>

<h2>Los 4 errores más comunes que bajan el puntaje de inglés en el ICFES</h2>
<ol>
  <li><strong>Traducir palabra por palabra</strong>: en vez de inferir el significado del contexto, muchos estudiantes se bloquean con una palabra desconocida y pierden tiempo</li>
  <li><strong>Leer todo el texto antes de ver las preguntas</strong>: mejor ver la pregunta primero, luego leer enfocado en encontrar la respuesta</li>
  <li><strong>No distinguir entre la idea principal y los detalles</strong>: las preguntas de "main idea" buscan la tesis central, no los ejemplos</li>
  <li><strong>Estudiar gramática sin practicar lectura</strong>: el ICFES evalúa gramática dentro de textos, no de forma aislada</li>
</ol>

<h2>WeLearn y la preparación ICFES inglés</h2>
<p>En WeLearn preparamos la sección de inglés del ICFES con tutores que conocen el formato y los tipos de preguntas. La duración de la ruta depende del nivel inicial y la fecha del examen. Conoce nuestra <a href="/preparacion-icfes">preparación ICFES</a> o las <a href="/clases-de-ingles">clases de inglés con tutor</a>. La orientación inicial por chat no tiene costo; la sesión con tutor es paga.</p>
<p>Lee también: <a href="/blog/icfes-saber-11-niveles-ingles-guia-completa">ICFES Saber 11: guía completa de niveles de inglés</a> y <a href="/blog/niveles-de-ingles-a1-a2-b1-b2-c1-c2">Niveles A1–C2: qué significa cada nivel y para qué sirve</a>.</p>
    `,
  },
  // ── Article 65 ─────────────────────────────────────────────────────────────
  {
    slug: 'frances-para-estudiar-medicina-en-francia-belgica',
    title: 'Estudiar medicina en Francia o Bélgica: nivel de francés, costos y proceso desde Colombia',
    description:
      'Guía para colombianos que quieren estudiar medicina en Francia o Bélgica: nivel de francés requerido (C1 mínimo), costos de matrícula comparados con Colombia y EE.UU., visa y proceso de admisión.',
    metaTitle: 'Estudiar medicina en Francia o Bélgica desde Colombia',
    metaDescription:
      'Nivel de francés que exigen (C1 mínimo), costos de matrícula comparados con Colombia, el proceso de admisión y los plazos reales.',
    date: '2026-05-30',
    readTime: 7,
    category: 'Francés',
    tags: ['estudiar medicina en Francia Colombia', 'medicina en Bélgica colombianos requisitos', 'francés C1 para medicina Europa', 'precio matrícula medicina Francia 2026', 'visa estudiante medicina Francia Colombia'],
    body: `
<h2>¿Por qué médicos colombianos miran a Francia y Bélgica?</h2>
<p>La formación médica en Colombia es excelente pero altamente competitiva en cupos y cara en universidades privadas. Francia y Bélgica ofrecen alternativas con costos de matrícula radicalmente más bajos: en Francia, las universidades públicas cobran entre €3.000 y €5.000 por año a estudiantes extranjeros, mientras que Bélgica (especialmente la Université Libre de Bruxelles y UCLouvain) cobra entre €2.000 y €4.500. Para referencias, una carrera de medicina en Colombia puede costar entre $80 y $250 millones COP en una universidad privada reconocida.</p>
<p>Además, el título médico francés o belga (Diplôme de Docteur en Médecine) es reconocido automáticamente en toda la Unión Europea — lo que significa que un médico colombiano graduado en Francia puede ejercer en España, Italia, Alemania o cualquier otro país de la UE sin revalidar su título.</p>

<h2>Nivel de francés requerido para medicina en Francia y Bélgica</h2>
<table>
  <thead><tr><th>País/Universidad</th><th>Nivel mínimo</th><th>Certificación aceptada</th><th>Evaluación adicional</th></tr></thead>
  <tbody>
    <tr><td>Universidades francesas (PASS/LAS)</td><td>C1 (DALF C1 mínimo)</td><td>DALF C1, TCF C1, DELF B2 + test de institución</td><td>Entrevista oral + evaluación de aptitud académica</td></tr>
    <tr><td>UCLouvain (Bélgica)</td><td>C1</td><td>DALF C1, TCF 558+</td><td>Examen de bachillerato equivalencia y entrevista</td></tr>
    <tr><td>ULB (Bruselas)</td><td>C1</td><td>DALF C1 o equivalente</td><td>Examen de conocimientos previos en ciencias</td></tr>
    <tr><td>Universidades de Estrasburgo / Lyon (medicina)</td><td>C1–C2</td><td>DALF C1 o DALF C2</td><td>Examen PASS (muy competitivo)</td></tr>
  </tbody>
</table>
<p>El nivel C1 en francés es el mínimo formal, pero dado que el sistema PASS francés (Parcours Accès Santé Spécifique) es extremadamente competitivo — con tasas de selección de 15–20% — los candidatos que logran entrar suelen tener nivel C2 o nativo.</p>

<h2>El sistema médico francés: qué es el PASS y cuántos años son</h2>
<p>La carrera de medicina en Francia dura mínimo 9 años (6 de formación básica + 3 de especialización). El PASS es el primer año de selección brutal: solo el 15–25% continúa directamente a medicina. Los demás deben optar por otra carrera de salud (odontología, farmacia, kiné) o intentar por otras vías (LAS).</p>
<p>Para un colombiano sin base en el sistema educativo francés, acceder directamente a medicina es extremadamente difícil. Algunas vías alternativas más accesibles:</p>
<ul>
  <li><strong>Bélgica</strong>: el sistema belga es diferente y permite, en algunas universidades, el acceso a medicina sin pasar por el filtro del PASS francés. Es la vía más utilizada por estudiantes latinoamericanos</li>
  <li><strong>Preparación en alianza</strong>: algunos estudiantes colombianos hacen 1–2 años de preparación intensiva en Francia (clases preparatorias) antes de intentar el PASS</li>
</ul>

<h2>Costos reales de estudiar medicina en Francia vs. Colombia</h2>
<table>
  <thead><tr><th>Concepto</th><th>Francia (anual)</th><th>Colombia privada (anual)</th></tr></thead>
  <tbody>
    <tr><td>Matrícula</td><td>€3.000–€5.000</td><td>$14M–$35M COP</td></tr>
    <tr><td>Alojamiento</td><td>€400–€1.000/mes</td><td>$600K–$1.5M COP/mes</td></tr>
    <tr><td>Alimentación y gastos</td><td>€300–€600/mes</td><td>$500K–$1.2M COP/mes</td></tr>
    <tr><td>Seguro médico estudiante</td><td>€100–€250/año</td><td>N/A (cubierto por familia)</td></tr>
  </tbody>
</table>
<p>La diferencia de matrícula es enorme. La diferencia de costo de vida es menor (Francia es caro) pero el ahorro total puede ser significativo para una familia colombiana de clase media-alta.</p>

<h2>Cuánto tiempo necesitas para el C1 de francés para medicina</h2>
<p>Si partes de cero, llegar al C1 de francés requiere entre 30 y 42 meses de estudio intenso (2–3 clases semanales + práctica diaria). Si tienes base A2 o B1, ese tiempo se reduce significativamente. Para medicina, el C1 no es el objetivo final — necesitas el C1 certificado (DALF C1) más fluidez en vocabulario médico y científico en francés.</p>

<h2>WeLearn y el francés para medicina en Francia y Bélgica</h2>
<p>En WeLearn preparamos para el DALF C1 con tutores especializados en francés académico. Si tu objetivo es medicina en Francia o Bélgica, el plan incluye vocabulario científico y médico desde el nivel B2. La primera sesión de diagnóstico es de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20el%20franc%C3%A9s%20para%20estudiar%20medicina%20en%20Francia%20o%20B%C3%A9lgica%20y%20quisiera%20m%C3%A1s%20informaci%C3%B3n." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o visita <a href="/clases-de-frances">nuestra página de francés</a>.</p>
<p>Lee también: <a href="/blog/delf-cual-nivel-necesitas-y-para-que-sirve">DELF y DALF: cuál nivel necesitas según tu objetivo</a> y <a href="/blog/delf-dalf-guia-preparacion-colombianos">DELF y DALF: la guía completa de preparación para colombianos</a>.</p>
    `,
  },
  // ── Article 66 ─────────────────────────────────────────────────────────────
  {
    slug: 'coreano-para-trabajar-en-samsung-lg-hyundai',
    title: 'Coreano para trabajar en Samsung, LG, Hyundai o Kia en Colombia',
    description:
      'Guía práctica de coreano para profesionales colombianos que trabajan o quieren trabajar en empresas coreanas. Nivel recomendado, frases clave para el entorno laboral y cómo diferenciarte en una empresa surcoreana.',
    metaTitle: 'Coreano para trabajar en Samsung, LG, Hyundai o Kia',
    metaDescription:
      'Qué nivel de coreano se espera en una empresa surcoreana, frases clave del entorno laboral y cómo diferenciarte en el proceso.',
    date: '2026-05-30',
    readTime: 6,
    category: 'Coreano',
    tags: ['coreano para trabajar Samsung LG Colombia', 'empresas coreanas Colombia aprender coreano', 'coreano laboral Colombia Hyundai Kia', 'nivel coreano para empresa coreana Colombia', 'coreano profesional hispanohablantes'],
    body: `
<h2>¿Por qué las empresas coreanas en Colombia valoran el coreano?</h2>
<p>Samsung, LG, Hyundai, Kia, SK, Lotte, Daewoo, Kumho y decenas de empresas coreanas tienen presencia activa en Colombia. El mercado colombiano es uno de los mayores receptores de inversión coreana en América Latina. La comunicación dentro de estas empresas es mayoritariamente en inglés o español, pero hay algo que distingue radicalmente a un empleado local que habla coreano: acceso a comunicación directa con la casa matriz, comprensión de la cultura corporativa coreana (balli-balli: la urgencia del momento), y una confianza que los coreanos construyen más rápidamente con quien habla su idioma.</p>
<p>No necesitas ser fluido — un nivel A2–B1 en coreano puede abrir puertas que un perfecto inglés no abre.</p>

<h2>Qué nivel de coreano necesitas según tu rol</h2>
<table>
  <thead><tr><th>Rol en empresa coreana</th><th>Nivel útil</th><th>Qué necesitas</th></tr></thead>
  <tbody>
    <tr><td>Atención al cliente / vendedor</td><td>A1–A2</td><td>Saludos, cortesías básicas, números, agradecimiento formal</td></tr>
    <tr><td>Soporte técnico / administrativo</td><td>A2–B1</td><td>Comunicación básica por email, instrucciones simples, vocabulario técnico de tu área</td></tr>
    <tr><td>Coordinador / gerente de área</td><td>B1–B2</td><td>Reuniones con gerentes coreanos, emails formales, presentaciones en coreano</td></tr>
    <tr><td>Liaison / coordinador con casa matriz</td><td>B2+</td><td>Comunicación fluida con Corea, entender documentos corporativos, negociar</td></tr>
    <tr><td>Trabajo en Corea del Sur (transferencia)</td><td>TOPIK II Nivel 4+</td><td>Vivir, trabajar y comunicarse en Corea con clientes y colegas locales</td></tr>
  </tbody>
</table>

<h2>Frases esenciales para el entorno laboral en una empresa coreana</h2>
<table>
  <thead><tr><th>Situación</th><th>Coreano</th><th>Romanización</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td>Saludo al llegar</td><td>안녕하세요</td><td>Annyeonghaseyo</td><td>Buenos días / Hola (formal)</td></tr>
    <tr><td>Saludo al jefe coreano</td><td>수고하십니다</td><td>Sugohasipnida</td><td>"Gracias por su trabajo" (muy formal)</td></tr>
    <tr><td>Al despedirse</td><td>수고하셨습니다</td><td>Sugohasyeosseupnida</td><td>"Gracias por su esfuerzo de hoy"</td></tr>
    <tr><td>Entendido / De acuerdo</td><td>알겠습니다</td><td>Algetsseupnida</td><td>Entendido (formal)</td></tr>
    <tr><td>Sí / de acuerdo</td><td>네</td><td>Ne</td><td>Sí (formal)</td></tr>
    <tr><td>Disculpe / con permiso</td><td>실례합니다</td><td>Sillyeehamnida</td><td>Con permiso / disculpe</td></tr>
    <tr><td>Brindo / salud (comidas)</td><td>건배!</td><td>Geonbae!</td><td>¡Salud!</td></tr>
    <tr><td>Buen trabajo / así se hace</td><td>잘 했어요</td><td>Jal haesseoyo</td><td>Bien hecho</td></tr>
  </tbody>
</table>

<h2>La cultura corporativa coreana: lo que no te enseñan en ningún libro</h2>
<ul>
  <li><strong>Jerarquía estricta (연공서열 yeon-gong-seo-yeol)</strong>: el rango y la antigüedad definen cómo te diriges a cada persona. Aprender los títulos (부장 bujang = gerente, 과장 gwajang = jefe de sección, 대리 daeri = asistente) es tan importante como el idioma.</li>
  <li><strong>Balli-balli (빨리빨리)</strong>: la cultura de la urgencia. Las solicitudes de los coreanos suelen llevar la expectativa de respuesta inmediata. No es descortesía — es estilo.</li>
  <li><strong>Cenas y hweshik (회식)</strong>: las cenas de equipo son socialmente importantes. Saber decir ¡건배! (Geonbae — ¡salud!) y conocer algo de cultura culinaria coreana construye relaciones que los informes no construyen.</li>
  <li><strong>Confucianismo en la oficina</strong>: la lealtad a la empresa y al superior directo es valor cultural profundo. Expresar desacuerdo en público es muy mal visto; hacerlo en privado es más aceptable.</li>
</ul>

<h2>WeLearn y el coreano para empresas coreanas</h2>
<p>En WeLearn preparamos coreano con enfoque práctico desde el día 1 — incluyendo vocabulario laboral y cultural para entornos coreanos. Si ya trabajas en Samsung, LG o similar, o quieres diferenciarte para ese mercado laboral, la primera clase de diagnóstico es de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20coreano%20para%20trabajar%20en%20una%20empresa%20coreana%20en%20Colombia%20y%20quisiera%20m%C3%A1s%20info." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o visita <a href="/clases-de-coreano">nuestra página de coreano</a>.</p>
<p>Lee también: <a href="/blog/hangul-aprender-en-una-semana-guia-completa">Hangul en 1 semana: la guía definitiva para hispanohablantes</a> y <a href="/blog/beca-gks-corea-del-sur-para-colombianos">Beca GKS de Corea del Sur para colombianos</a>.</p>
    `,
  },
  // ── ARTICLE 67 ──────────────────────────────────────────────────────────
  {
    slug: 'ielts-academic-vs-general-training-cual-elegir',
    title: 'Cómo saber cuál IELTS te piden antes de pagar la inscripción',
    description: 'Diferencia entre IELTS Academic y General Training: qué evalúa cada uno, cuándo usarlo, puntajes requeridos y cuál te conviene según tu objetivo.',
    category: 'IELTS',
    tags: ['IELTS Academic', 'IELTS General Training', 'examen IELTS', 'inglés certificación'],
    date: '2026-05-20',
    readTime: 7,
    body: `
<p>Una de las preguntas más frecuentes antes de inscribirse al IELTS es: ¿Academic o General Training? Tomar la versión equivocada puede invalidarte el resultado ante una universidad o migración — aunque tu puntaje haya sido excelente. Esta guía resuelve la duda de una vez por todas.</p>

<h2>La diferencia fundamental</h2>
<p>Ambas versiones miden las mismas habilidades (Reading, Listening, Writing y Speaking) y comparten el mismo Listening y Speaking. La diferencia está en <strong>Reading</strong> y <strong>Writing</strong>:</p>

<table>
  <thead><tr><th>Módulo</th><th>Academic</th><th>General Training</th></tr></thead>
  <tbody>
    <tr><td>Reading</td><td>Textos académicos (revistas, libros, periódicos científicos). Mayor complejidad léxica y estructura argumentativa.</td><td>Textos del mundo laboral y cotidiano: avisos, manuales, artículos de opinión. Vocabulario más funcional.</td></tr>
    <tr><td>Writing Task 1</td><td>Describe un gráfico, tabla, diagrama o mapa. Mínimo 150 palabras.</td><td>Escribe una carta (formal, semiformal o informal). Mínimo 150 palabras.</td></tr>
    <tr><td>Writing Task 2</td><td>Ensayo argumentativo (igual en ambas versiones). Mínimo 250 palabras.</td><td>Ensayo argumentativo (igual). Mínimo 250 palabras.</td></tr>
    <tr><td>Listening</td><td>Idéntico en ambas versiones.</td><td>Idéntico en ambas versiones.</td></tr>
    <tr><td>Speaking</td><td>Idéntico en ambas versiones.</td><td>Idéntico en ambas versiones.</td></tr>
  </tbody>
</table>

<h2>¿Cuándo necesitas IELTS Academic?</h2>
<ul>
  <li><strong>Estudios universitarios de pregrado o posgrado</strong> en el Reino Unido, Australia, Canadá, Irlanda, Nueva Zelanda y otros países angloparlantes. Es el requisito estándar.</li>
  <li><strong>Programas de residencia médica y profesiones reguladas</strong> (medicina, enfermería, farmacia, odontología) en Australia, UK y Canadá. Muchas juntas profesionales exigen IELTS Academic específicamente.</li>
  <li><strong>Becas y programas académicos</strong> como Chevening, Australia Awards, Fulbright (en algunos casos), GKS.</li>
  <li><strong>Registro profesional</strong> en el UK o Australia (ingenieros, profesores, contadores): generalmente Academic.</li>
</ul>

<h2>¿Cuándo necesitas IELTS General Training?</h2>
<ul>
  <li><strong>Visa de trabajo o residencia permanente</strong> en Australia (subclass 189, 190, 491), Canadá (Express Entry, PNP), Nueva Zelanda, UK Skilled Worker.</li>
  <li><strong>Programas de migración familiar</strong> (reagrupación familiar en UK, Australia, Canadá).</li>
  <li><strong>Cursos cortos o de formación no universitaria</strong> en UK o Australia (diplomas, cursos técnicos, certificaciones profesionales).</li>
  <li><strong>Permisos de trabajo temporales</strong> en algunos países donde el inglés es requisito de visa.</li>
</ul>

<h2>Puntajes requeridos por objetivo</h2>
<table>
  <thead><tr><th>Objetivo</th><th>Versión</th><th>Puntaje típico</th></tr></thead>
  <tbody>
    <tr><td>Maestría en UK/Australia</td><td>Academic</td><td>Overall 6.5–7.0 (mín. 6.0 por módulo)</td></tr>
    <tr><td>MBA top-tier</td><td>Academic</td><td>Overall 7.0–7.5</td></tr>
    <tr><td>Enfermería en UK (NMC)</td><td>Academic</td><td>Overall 7.0 (mín. 7.0 en cada módulo)</td></tr>
    <tr><td>Medicina en Australia (AMC)</td><td>Academic</td><td>Overall 7.5 (mín. 7.0 por módulo)</td></tr>
    <tr><td>Express Entry Canadá</td><td>General</td><td>CLB 9 = 8.0 L/R, 7.5 W/S (para puntos máximos)</td></tr>
    <tr><td>Residencia Australia (189/190)</td><td>General o Academic</td><td>Competent = 6.0 cada módulo</td></tr>
    <tr><td>Skilled Worker UK</td><td>General</td><td>B1 = 4.0 por módulo (SELT approved)</td></tr>
    <tr><td>Curso técnico/diploma UK</td><td>General</td><td>Overall 5.5–6.0</td></tr>
  </tbody>
</table>

<h2>¿Puede usarse Academic donde piden General Training (o viceversa)?</h2>
<p>Para migración: muchos países aceptan <em>ambas</em> versiones. Australia y Canadá aceptan tanto Academic como General Training para visas de trabajo/residencia. Sin embargo, si tu proceso es específicamente académico (una universidad), no aceptan General Training.</p>
<p><strong>Regla práctica:</strong></p>
<ul>
  <li>Si vas a estudiar en una universidad → <strong>Academic</strong> siempre.</li>
  <li>Si vas a trabajar o migrar (sin propósito universitario) → <strong>General Training</strong>.</li>
  <li>Si tienes planes de estudiar Y migrar → considera hacer <strong>Academic</strong> (más exigente, pero válido para ambos en muchos casos).</li>
</ul>

<h2>¿Cuál es más difícil?</h2>
<p>El IELTS Academic tiene un Reading significativamente más complejo, con vocabulario especializado y textos densos de revistas académicas. El Writing Task 1 Academic (describir gráficos) también tiene una curva de aprendizaje distinta a la carta del General. Sin embargo, los puntajes se calculan de la misma manera y la escala de banda es la misma para ambas versiones.</p>

<h2>¿Se puede cambiar de versión el día del examen?</h2>
<p>No. Debes inscribirte en la versión correcta desde el inicio. Si te equivocas, el resultado no será válido para tu propósito aunque el puntaje sea bueno. Verifica siempre con la institución o proceso migratorio exactamente qué versión piden.</p>

<h2>Preparación en WeLearn</h2>
<p>En WeLearn preparamos las dos versiones del IELTS. Si no tienes claro cuál necesitas, la primera sesión de diagnóstico es de pago y te ayudamos a definir la versión, el puntaje objetivo y el plan de estudio. <a href="https://wa.me/573005004253?text=Hola%2C%20necesito%20preparaci%C3%B3n%20para%20el%20IELTS%20y%20no%20s%C3%A9%20si%20Academic%20o%20General.%20%C2%BFMe%20pueden%20ayudar%3F" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/ielts-bandas-0-9-que-significa-cada-puntaje">Bandas IELTS 0–9: qué significa cada puntaje</a> y <a href="/blog/ielts-writing-task-2-guia-completa-para-principiantes">IELTS Writing Task 2: guía completa para principiantes</a>.</p>
    `,
  },

  // ── ARTICLE 68 ──────────────────────────────────────────────────────────
  {
    slug: 'ingles-para-entrevistas-de-trabajo-en-multinacionales',
    title: 'Inglés para entrevistas de trabajo en multinacionales: guía práctica',
    description: 'Cómo preparar una entrevista de trabajo en inglés para multinacionales. Frases clave, errores comunes, estructura de respuestas STAR y recursos.',
    category: 'Inglés',
    tags: ['inglés trabajo', 'entrevista trabajo inglés', 'inglés profesional', 'multinacional'],
    metaTitle: 'Inglés para entrevistas en multinacionales',
    metaDescription:
      'Frases clave, errores frecuentes, cómo montar respuestas con el método STAR y qué practicar antes de una entrevista en inglés.',
    date: '2026-05-21',
    readTime: 8,
    body: `
<p>Tienes el perfil, tienes la experiencia — pero la entrevista será en inglés y eso te genera ansiedad. Es normal. El inglés de trabajo es un registro específico que se puede preparar, y hacerlo bien puede ser la diferencia entre quedar o no quedar en esa multinacional.</p>

<h2>¿Qué nivel de inglés necesitas para una entrevista en multinacional?</h2>
<p>Depende del rol:</p>
<table>
  <thead><tr><th>Rol</th><th>Nivel mínimo real</th><th>Descripción</th></tr></thead>
  <tbody>
    <tr><td>Operativo / soporte técnico</td><td>B1</td><td>Puede seguir instrucciones, responder emails básicos, participar en reuniones simples.</td></tr>
    <tr><td>Profesional junior</td><td>B2</td><td>Participa en reuniones, redacta reportes, presenta resultados. El nivel más común requerido.</td></tr>
    <tr><td>Liderazgo, ventas, cliente internacional</td><td>C1</td><td>Negocia, persuade, presenta con fluidez. Usa inglés bajo presión.</td></tr>
    <tr><td>Dirección / C-suite</td><td>C1–C2</td><td>Inglés natural, rango amplio de registro (formal, informal, técnico).</td></tr>
  </tbody>
</table>

<h2>La estructura STAR para respuestas en inglés</h2>
<p>La mayoría de entrevistas en multinacionales usan preguntas de comportamiento (<em>behavioral questions</em>). La estructura STAR te ayuda a responderlas con claridad:</p>
<ul>
  <li><strong>S — Situation</strong>: describe brevemente el contexto.</li>
  <li><strong>T — Task</strong>: cuál era tu responsabilidad.</li>
  <li><strong>A — Action</strong>: qué hiciste específicamente.</li>
  <li><strong>R — Result</strong>: cuál fue el resultado, en lo posible con datos.</li>
</ul>

<p><strong>Ejemplo de pregunta típica:</strong> "Tell me about a time you had to manage a difficult stakeholder."</p>
<p><strong>Respuesta STAR:</strong> "In my previous role at [company], a client was unhappy with delivery timelines (S). I was responsible for the account and had to de-escalate the situation (T). I scheduled a call, acknowledged their frustration, and presented a revised timeline with weekly check-ins (A). The client renewed their contract and we exceeded their satisfaction score by 15% that quarter (R)."</p>

<h2>Frases de apertura y cierre que suenan naturales</h2>
<p><strong>Al inicio de la entrevista:</strong></p>
<ul>
  <li>"Thank you for having me — I've been looking forward to this conversation."</li>
  <li>"I've done quite a bit of research on the role and I'm excited to tell you more about my background."</li>
</ul>
<p><strong>Para pedir aclaración sin perder compostura:</strong></p>
<ul>
  <li>"Could you clarify what you mean by [X]? I want to make sure I address the right point."</li>
  <li>"Just to confirm — are you asking about [X] or [Y]?"</li>
</ul>
<p><strong>Al cerrar la entrevista:</strong></p>
<ul>
  <li>"What does success look like in this role after the first 90 days?"</li>
  <li>"Is there anything about my background that gives you pause? I'd love to address it directly."</li>
</ul>

<h2>Errores comunes de colombianos en inglés de entrevista</h2>
<ul>
  <li><strong>Traducir literalmente del español</strong>: "I make" en vez de "I am." / "Actually" (en español = en realidad; en inglés = de hecho). Usar "actually" cuando quieres decir "en verdad" puede confundir.</li>
  <li><strong>No usar conectores de discurso</strong>: hablar en bloques sin "however," "which led to," "as a result," "that said" hace que el inglés suene entrecortado.</li>
  <li><strong>Hablar demasiado rápido por nervios</strong>: en inglés, las pausas son parte del discurso. Hablar pausado suena más seguro, no más lento.</li>
  <li><strong>No preparar preguntas para el entrevistador</strong>: en cultura anglosajona, no tener preguntas se interpreta como desinterés.</li>
  <li><strong>Subjuntivo calcado</strong>: "It is important that you know" (correcto) en vez de "Es importante que sepas" traducido como "It is important that you know" — ok, pero cuidado con "I suggested him to do it" (incorrecto) en vez de "I suggested that he do it."</li>
</ul>

<h2>Vocabulario de alto impacto en entrevistas</h2>
<table>
  <thead><tr><th>En vez de...</th><th>Usa esto</th></tr></thead>
  <tbody>
    <tr><td>I worked in a team</td><td>I collaborated cross-functionally</td></tr>
    <tr><td>I helped</td><td>I contributed to / I facilitated</td></tr>
    <tr><td>I did many things</td><td>I wore multiple hats</td></tr>
    <tr><td>It was difficult</td><td>It was a high-stakes / resource-constrained situation</td></tr>
    <tr><td>I know Excel</td><td>I'm proficient in Excel / I leverage Excel to...</td></tr>
    <tr><td>I want this job</td><td>I'm particularly drawn to this role because...</td></tr>
  </tbody>
</table>

<h2>Plan de preparación de 4 semanas</h2>
<ul>
  <li><strong>Semana 1</strong>: Graba tu presentación personal en inglés (2 minutos). Escúchala. Identifica errores de pronunciación y fluidez.</li>
  <li><strong>Semana 2</strong>: Prepara 8–10 historias STAR de tu experiencia. Escríbelas, practica diciéndolas en voz alta.</li>
  <li><strong>Semana 3</strong>: Simula entrevistas con un hablante nativo o tutor. Pide retroalimentación específica de gramática y registro.</li>
  <li><strong>Semana 4</strong>: Practica bajo presión: timer de 90 segundos por respuesta. Trabaja el cierre y las preguntas al entrevistador.</li>
</ul>

<h2>WeLearn y el inglés profesional</h2>
<p>Si tienes una entrevista en inglés próxima, nuestras clases con tutor se enfocan exactamente en el vocabulario, registro y fluidez que necesitas para ese contexto. No es inglés genérico — es tu industria, tu nivel, tu objetivo. <a href="https://wa.me/573005004253?text=Hola%2C%20tengo%20una%20entrevista%20de%20trabajo%20en%20ingl%C3%A9s%20y%20quiero%20prepararme.%20%C2%BFTienen%20clases%20para%20eso%3F" target="_blank" rel="noopener noreferrer">Cuéntanos tu caso por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/ingles-b2-c1-para-trabajo-remoto-global">Inglés B2–C1 para trabajo remoto: lo que realmente necesitas</a> y <a href="/blog/niveles-de-ingles-a1-a2-b1-b2-c1-c2">Niveles A1–C2: qué significa cada nivel y para qué sirve</a>.</p>
    `,
  },

  // ── ARTICLE 69 ──────────────────────────────────────────────────────────
  {
    slug: 'cuanto-tiempo-para-aprender-un-idioma-desde-cero',
    title: '¿Cuánto tiempo se necesita para aprender un idioma desde cero?',
    description: 'Estimaciones reales de tiempo para alcanzar B1, B2 y C1 en inglés, francés, alemán, italiano, portugués y coreano. Con datos del FSI y la experiencia WeLearn.',
    category: 'Método',
    tags: ['tiempo aprender idioma', 'FSI idiomas', 'método aprendizaje', 'cuánto tiempo inglés'],
    metaTitle: 'Cuánto tiempo se tarda en aprender un idioma',
    metaDescription:
      'Estimaciones reales para llegar a B1, B2 y C1 en inglés, francés, alemán, italiano, portugués y coreano, con datos del FSI.',
    date: '2026-05-22',
    readTime: 8,
    body: `
<p>"¿En cuánto tiempo lo aprendo?" Es la primera pregunta que casi todo el mundo hace — y la respuesta honesta es: depende. Pero "depende" no es muy útil si tienes una fecha límite (un examen, una visa, un trabajo). Aquí están los números reales, con contexto.</p>

<h2>La referencia más confiable: el FSI</h2>
<p>El Foreign Service Institute del gobierno de Estados Unidos ha publicado estimaciones basadas en miles de aprendices angloparlantes adultos en cursos intensivos (entre 25 y 30 horas semanales). Son el estudio más riguroso disponible sobre tiempos de adquisición de idiomas.</p>
<p>Importante: los datos FSI son para hablantes de inglés aprendiendo desde cero. Para hispanohablantes, los idiomas romances (francés, italiano, portugués) son significativamente más fáciles de lo que el FSI indica — porque ya compartimos base latina con el español.</p>

<h2>Estimaciones por idioma (ajustadas para hispanohablantes)</h2>
<table>
  <thead><tr><th>Idioma</th><th>Horas hasta B1</th><th>Horas hasta B2</th><th>Horas hasta C1</th><th>Dificultad relativa</th></tr></thead>
  <tbody>
    <tr><td>Inglés</td><td>300–400 h</td><td>600–700 h</td><td>1.000–1.200 h</td><td>⭐⭐ Media</td></tr>
    <tr><td>Portugués</td><td>150–250 h</td><td>400–500 h</td><td>700–900 h</td><td>⭐ Fácil</td></tr>
    <tr><td>Italiano</td><td>200–300 h</td><td>450–550 h</td><td>800–1.000 h</td><td>⭐ Fácil</td></tr>
    <tr><td>Francés</td><td>300–400 h</td><td>600–700 h</td><td>900–1.100 h</td><td>⭐⭐ Media</td></tr>
    <tr><td>Alemán</td><td>450–600 h</td><td>750–950 h</td><td>1.200–1.500 h</td><td>⭐⭐⭐ Alta</td></tr>
    <tr><td>Coreano</td><td>700–900 h</td><td>1.200–1.500 h</td><td>2.000+ h</td><td>⭐⭐⭐⭐ Muy alta</td></tr>
  </tbody>
</table>

<h2>Convertir horas en tiempo real de tu vida</h2>
<table>
  <thead><tr><th>Horas de estudio por semana</th><th>B1 inglés (350 h)</th><th>B2 inglés (650 h)</th></tr></thead>
  <tbody>
    <tr><td>2 horas/semana</td><td>175 semanas (≈ 3.4 años)</td><td>325 semanas (≈ 6 años)</td></tr>
    <tr><td>5 horas/semana</td><td>70 semanas (≈ 16 meses)</td><td>130 semanas (≈ 2.5 años)</td></tr>
    <tr><td>10 horas/semana</td><td>35 semanas (≈ 8 meses)</td><td>65 semanas (≈ 15 meses)</td></tr>
    <tr><td>20 horas/semana (intensivo)</td><td>18 semanas (≈ 4 meses)</td><td>33 semanas (≈ 8 meses)</td></tr>
  </tbody>
</table>
<p>Estas son horas de <em>estudio activo</em> — con atención, práctica deliberada y retroalimentación. Ver series sin atención o escuchar música de fondo no cuentan como horas de aprendizaje.</p>

<h2>Factores que aceleran el aprendizaje</h2>
<ul>
  <li><strong>Clases con tutor y retroalimentación en tiempo real</strong>: el método más eficiente conocido. Un tutor detecta y corrige patrones de error que un app nunca detecta.</li>
  <li><strong>Consistencia diaria</strong>: 30 minutos diarios (3.5 h/semana) supera a 4 horas un solo día a la semana. El cerebro consolida vocabulario y estructuras durante el sueño.</li>
  <li><strong>Input comprensible</strong>: consumir contenido en el idioma al nivel i+1 (un paso por encima de tu nivel actual). Series con subtítulos en el idioma objetivo, no en español.</li>
  <li><strong>Output forzado</strong>: hablar y escribir desde el día 1. La producción activa consolida lo que el input pasivo solo introduce.</li>
  <li><strong>Objetivo claro</strong>: estudiar para un examen específico (IELTS 7.0, DELF B2, TOPIK II) es más eficiente que "quiero aprender inglés" porque estructura el estudio.</li>
</ul>

<h2>Lo que nadie te dice</h2>
<p>Las apps de idiomas (Duolingo, Babbel) son buenas para mantenimiento y vocabulario suplementario, pero estudios independientes muestran que llevan a la ilusión de progreso más que a progreso real. Después de 34 horas de Duolingo, el aprendiz promedio alcanza A2 — lo que en un curso estructurado toma 40-60 horas. La diferencia no es enorme, pero la retención y fluidez oral sí son significativamente inferiores.</p>

<h2>¿Y si ya tengo algo de base?</h2>
<p>Si tienes A2 en inglés (estudiaste en el colegio), tu punto de partida ya está adelantado. El tramo A2→B2 suele tomar entre 350 y 450 horas de estudio activo, no 650. El conocimiento previo, aunque haya dormido años, reduce el tiempo necesario más de lo que la gente espera.</p>

<h2>Conclusión práctica</h2>
<p>Si tu meta es B2 en inglés y puedes dedicar 8 horas semanales (2 clases + práctica), estás mirando unos 18–20 meses de trabajo constante. Si es coreano hasta TOPIK I (B1), con 8 horas semanales son cerca de 2 años. El camino es largo — por eso importa tanto empezar bien.</p>
<p>En WeLearn diseñamos un plan personalizado basado en tu nivel actual, tu objetivo y tu disponibilidad real de tiempo. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20saber%20cu%C3%A1nto%20tiempo%20necesito%20para%20aprender%20%5Bidioma%5D%20y%20c%C3%B3mo%20puedo%20empezar." target="_blank" rel="noopener noreferrer">Cuéntanos qué idioma y cuál es tu meta</a>.</p>
<p>Lee también: <a href="/blog/aprender-dos-idiomas-a-la-vez-es-posible">¿Se pueden aprender dos idiomas a la vez?</a> y <a href="/blog/metodo-welearn-17-pasos-para-aprender-un-idioma">El método WeLearn de 17 pasos explicado</a>.</p>
    `,
  },

  // ── ARTICLE 70 ──────────────────────────────────────────────────────────
  {
    slug: 'ingles-para-canada-express-entry-requisitos-2026',
    title: 'Inglés para migrar a Canadá por Express Entry: CLB, IELTS y puntajes 2026',
    description: 'Guía completa de inglés para Express Entry Canadá en 2026: niveles CLB, equivalencias IELTS y CELPIP, puntajes mínimos y cómo maximizar tu CRS.',
    category: 'Migración',
    tags: ['Express Entry Canadá', 'inglés Canadá', 'CLB IELTS', 'migrar Canadá'],
    metaTitle: 'Express Entry Canadá: CLB, IELTS y puntajes 2026',
    metaDescription:
      'Niveles CLB, equivalencias con IELTS y CELPIP, puntajes mínimos y cómo sacar el máximo de CRS con tu resultado de inglés.',
    date: '2026-05-23',
    readTime: 8,
    body: `
<p>El inglés es uno de los factores con mayor peso en el Express Entry de Canadá. Un buen puntaje de idioma puede ser la diferencia entre una invitación (ITA) este año o esperar indefinidamente. Esta guía te explica exactamente qué necesitas y cómo lograrlo.</p>

<h2>¿Qué es el CLB (Canadian Language Benchmarks)?</h2>
<p>El CLB es la escala oficial de Canadá para medir el inglés (y el francés). Va del nivel 1 al 12. Todos los programas de Express Entry piden un CLB mínimo y convierten tu puntaje IELTS o CELPIP al CLB correspondiente.</p>

<h2>Equivalencias CLB ↔ IELTS General Training</h2>
<table>
  <thead><tr><th>CLB</th><th>IELTS Reading</th><th>IELTS Writing</th><th>IELTS Listening</th><th>IELTS Speaking</th></tr></thead>
  <tbody>
    <tr><td>CLB 4</td><td>3.5</td><td>4.0</td><td>4.5</td><td>4.0</td></tr>
    <tr><td>CLB 5</td><td>4.0</td><td>5.0</td><td>5.0</td><td>5.0</td></tr>
    <tr><td>CLB 6</td><td>5.0</td><td>5.5</td><td>5.5</td><td>5.5</td></tr>
    <tr><td>CLB 7</td><td>6.0</td><td>6.0</td><td>6.0</td><td>6.0</td></tr>
    <tr><td>CLB 8</td><td>6.5</td><td>6.5</td><td>7.5</td><td>6.5</td></tr>
    <tr><td>CLB 9</td><td>7.0</td><td>7.0</td><td>8.0</td><td>7.0</td></tr>
    <tr><td>CLB 10</td><td>7.5</td><td>7.5</td><td>8.5</td><td>7.5</td></tr>
    <tr><td>CLB 11</td><td>8.0</td><td>8.0</td><td>8.5</td><td>8.0</td></tr>
    <tr><td>CLB 12</td><td>9.0</td><td>9.0</td><td>9.0</td><td>9.0</td></tr>
  </tbody>
</table>

<h2>Puntajes mínimos por programa</h2>
<table>
  <thead><tr><th>Programa</th><th>CLB mínimo</th><th>IELTS equivalente (General)</th></tr></thead>
  <tbody>
    <tr><td>Federal Skilled Worker (FSW)</td><td>CLB 7</td><td>6.0 en cada módulo</td></tr>
    <tr><td>Canadian Experience Class (CEC)</td><td>CLB 7 (NOC TEER 0/1) o CLB 5 (TEER 2/3)</td><td>6.0 o 5.0 por módulo</td></tr>
    <tr><td>Federal Skilled Trades (FST)</td><td>CLB 5 Reading/Writing, CLB 4 Speaking/Listening</td><td>~5.0 R/W, ~4.5 S/L</td></tr>
  </tbody>
</table>

<h2>Cómo el inglés suma puntos CRS</h2>
<p>El CRS (Comprehensive Ranking System) asigna hasta <strong>136 puntos</strong> por idioma si estás sin pareja, y hasta <strong>128 puntos</strong> si estás con pareja. La siguiente tabla muestra puntos por CLB en la primera lengua oficial (inglés o francés):</p>
<table>
  <thead><tr><th>CLB</th><th>Sin pareja (cada habilidad)</th><th>Total 4 habilidades</th></tr></thead>
  <tbody>
    <tr><td>CLB 7</td><td>17 pts</td><td>68 pts</td></tr>
    <tr><td>CLB 8</td><td>23 pts</td><td>92 pts</td></tr>
    <tr><td>CLB 9</td><td>31 pts</td><td>124 pts</td></tr>
    <tr><td>CLB 10+</td><td>34 pts</td><td>136 pts</td></tr>
  </tbody>
</table>
<p>La diferencia entre CLB 7 y CLB 9 en el CRS es de <strong>56 puntos</strong> — una diferencia enorme que en muchos draws equivale a 6–12 meses de espera menos.</p>

<h2>IELTS vs CELPIP: ¿cuál elegir?</h2>
<p>Ambos son aceptados por IRCC (Immigration, Refugees and Citizenship Canada). El CELPIP es exclusivamente en computador y diseñado específicamente para Canadá. Ventajas del CELPIP:</p>
<ul>
  <li>Más rápido: resultado en 4–5 días (vs 2–13 días para IELTS).</li>
  <li>El Speaking es por computador (grabas tu respuesta), lo que elimina la ansiedad de hablar con un examinador.</li>
  <li>La escala CELPIP es directamente CLB (misma numeración), más fácil de interpretar.</li>
</ul>
<p>Ventajas del IELTS General Training:</p>
<ul>
  <li>Más centros de examen disponibles en Colombia.</li>
  <li>Reconocido por más instituciones internacionales (también válido para Australia, UK, NZ).</li>
</ul>

<h2>Estrategia recomendada para colombianos</h2>
<ol>
  <li>Evalúa tu nivel actual con un simulacro IELTS General Training.</li>
  <li>Calcula cuántos puntos CRS ganas si subes de CLB 7 a CLB 9 (generalmente ~56 puntos).</li>
  <li>Decide si vale la pena invertir 3–6 meses de preparación para ese salto o si tu CRS ya es competitivo.</li>
  <li>Si el inglés no es tu cuello de botella, considera agregar puntos por francés (segunda lengua oficial): CLB 5+ en francés suma puntos adicionales de bilinguismo.</li>
</ol>

<h2>WeLearn y Express Entry</h2>
<p>Preparamos candidatos para IELTS General Training con foco específico en los puntajes que maximizan el CRS. Si tu objetivo es CLB 9 (IELTS 7.0–8.0 por módulo), contáctanos: diseñamos un plan de preparación con fecha objetivo de examen. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20el%20IELTS%20General%20para%20Express%20Entry%20de%20Canad%C3%A1.%20%C2%BFMe%20pueden%20ayudar%3F" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/ingles-para-migrar-a-nueva-zelanda-ielts">Inglés para migrar a Nueva Zelanda con IELTS</a> y <a href="/blog/ielts-academic-vs-general-training-cual-elegir">IELTS Academic vs General Training: cuál debes tomar</a>.</p>
<p>El puntaje de idioma es el componente que más CRS aporta, pero no es el único paso. El resto del proceso —perfil, documentos y presentación— está explicado en <a href="https://www.asesoriaenvisas.com/visas/canada" target="_blank" rel="noopener">la guía de Canadá de Asesoría en Visas</a>.</p>
    `,
  },

  // ── ARTICLE 71 ──────────────────────────────────────────────────────────
  {
    slug: 'aleman-a1-a-b1-cuanto-tiempo-y-plan-de-estudio',
    title: 'Alemán de A1 a B1: cuánto tiempo toma y cómo organizarte',
    description: 'Tiempo real para alcanzar B1 en alemán desde cero, etapas A1, A2, B1, errores comunes de hispanohablantes y plan de estudio semana a semana.',
    category: 'Alemán',
    tags: ['aprender alemán', 'alemán A1 B1', 'tiempo alemán', 'plan alemán'],
    date: '2026-05-24',
    readTime: 7,
    body: `
<p>El B1 en alemán es el nivel de quiebre: es el mínimo para muchas visas de trabajo, para reunificación familiar en Alemania, y para muchos programas de reconocimiento de títulos. Pero el alemán tiene fama de difícil — ¿cuánto tiempo realmente toma y cómo se organiza el camino?</p>

<h2>Tiempo estimado A1 → B1 para hispanohablantes</h2>
<table>
  <thead><tr><th>Etapa</th><th>Horas de estudio</th><th>Duración típica (8 h/semana)</th><th>Hitos</th></tr></thead>
  <tbody>
    <tr><td>A1</td><td>80–120 h</td><td>2–3 meses</td><td>Alfabeto, género, números, presente, saludos, rutinas</td></tr>
    <tr><td>A2</td><td>150–200 h</td><td>4–5 meses</td><td>Pasado (Perfekt), dativo, preposiciones básicas, compras, viajes</td></tr>
    <tr><td>B1</td><td>200–300 h</td><td>5–7 meses</td><td>Konjunktiv II, futuro, Passiv, vocabulario laboral, textos auténticos</td></tr>
  </tbody>
</table>
<p><strong>Total A1 → B1: 430–620 horas de estudio activo.</strong> Con 8 horas semanales (2 clases de 1h + práctica diaria), estás mirando entre 12 y 18 meses.</p>

<h2>Por qué el alemán es difícil para hispanohablantes</h2>
<ul>
  <li><strong>Los géneros (der/die/das)</strong>: el español tiene 2 géneros, el alemán 3 — y los artículos cambian según el caso (Nominativ, Akkusativ, Dativ, Genitiv). Hay 16 formas del artículo definido. Se aprenden con práctica, no con lógica.</li>
  <li><strong>Las declinaciones (casos gramaticales)</strong>: en español el caso se indica por posición; en alemán por las terminaciones de artículos y adjetivos. "Ich sehe den Mann" vs "Der Mann sieht mich" — el orden cambia sin perder claridad porque el caso ya está marcado.</li>
  <li><strong>Los verbos separables (Trennbare Verben)</strong>: "aufmachen" (abrir) → "Ich mache die Tür auf." El prefijo va al final. El cerebro hispanohablante tarda en anticipar el final de la oración.</li>
  <li><strong>Las palabras compuestas</strong>: "Donaudampfschiffahrtsgesellschaftskapitän" — sí, existe. Pero las compuestas cotidianas (Krankenhaus = hospital, literalmente "casa de enfermos") son lógicas y fascinantes.</li>
</ul>

<h2>Lo que sí ayuda a hispanohablantes</h2>
<ul>
  <li><strong>Cognados latinos</strong>: alemán y español comparten raíces indoeuropeas. Muchas palabras son reconocibles: Student, Musik, Hotel, Telefon, Situation, Analyse.</li>
  <li><strong>Pronunciación fonética</strong>: a diferencia del inglés, el alemán se pronuncia como se escribe. Una vez que aprendes las reglas (ü, ö, ä, sch, ch), no hay sorpresas.</li>
  <li><strong>Estructura lógica</strong>: aunque complejo, el alemán es muy sistemático. Las reglas tienen excepciones, pero son menos que en inglés.</li>
</ul>

<h2>Plan de estudio semana a semana (fase A1–A2)</h2>
<table>
  <thead><tr><th>Semanas</th><th>Foco principal</th><th>Práctica recomendada</th></tr></thead>
  <tbody>
    <tr><td>1–4</td><td>Fonética, alfabeto, saludos, números, artículos (Nominativ)</td><td>15 min/día Anki con géneros, audios de pronunciación</td></tr>
    <tr><td>5–8</td><td>Verbos en presente (regular e irregular), oraciones simples</td><td>Escribir 5 frases diarias sobre tu rutina en alemán</td></tr>
    <tr><td>9–12</td><td>Acusativo, preposiciones (mit, bei, in, an...), vocabulario cotidiano</td><td>Escuchar Deutsche Welle Langsam gesprochene Nachrichten</td></tr>
    <tr><td>13–16</td><td>Pretérito (Perfekt) con haben/sein, verbos modales (können, müssen, wollen)</td><td>Narrar el fin de semana pasado en 5 oraciones</td></tr>
    <tr><td>17–20</td><td>Dativo, verbos separables, conectores (weil, dass, obwohl)</td><td>Textos de nivel A2 de Goethe Institut (gratuitos online)</td></tr>
    <tr><td>21–26</td><td>B1: Konjunktiv II, Passiv, vocabulario laboral, textos auténticos</td><td>Podcast Easy German, noticias básicas en alemán</td></tr>
  </tbody>
</table>

<h2>Exámenes de alemán disponibles para colombianos</h2>
<ul>
  <li><strong>Goethe-Zertifikat A1, A2, B1, B2, C1</strong>: el más reconocido globalmente. Válido para visas alemanas y reconocimiento de títulos. El Goethe Institut tiene sede en Bogotá.</li>
  <li><strong>TestDaF</strong>: para acceso a universidades alemanas (equivale a C1). Más especializado que el Goethe B2/C1.</li>
  <li><strong>DSH</strong>: examen de acceso directo a universidades alemanas. Solo en instituciones certificadas.</li>
</ul>

<h2>WeLearn y el alemán</h2>
<p>Preparamos alemán desde A1 con instructores especializados. El método WeLearn adapta el ritmo a tu velocidad — algunos completan A1→B1 en 12 meses, otros en 18, según disponibilidad. Lo importante es la consistencia. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20empezar%20a%20aprender%20alem%C3%A1n%20desde%20cero%20con%20WeLearn.%20%C2%BFC%C3%B3mo%20funciona%3F" target="_blank" rel="noopener noreferrer">Agenda tu clase de diagnóstico de pago</a>.</p>
<p>Lee también: <a href="/blog/goethe-zertifikat-guia-completa-colombia">Goethe-Zertifikat: guía completa para colombianos</a> y <a href="/blog/trabajar-en-alemania-nivel-aleman-requerido">Trabajar en Alemania: qué nivel de alemán necesitas</a>.</p>
    `,
  },

  // ── ARTICLE 72 ──────────────────────────────────────────────────────────
  {
    slug: 'visa-trabajo-corea-e7-requisitos-nivel-coreano',
    title: 'Visa de trabajo E-7 en Corea del Sur: nivel de coreano y requisitos para colombianos',
    description: 'Todo sobre la visa E-7 para trabajar en Corea del Sur: nivel de coreano requerido, sectores, documentos, diferencia con E-9 y H-2, y cómo prepararte.',
    category: 'Coreano',
    tags: ['visa trabajo Corea', 'E-7 Corea del Sur', 'trabajar en Corea', 'TOPIK visa'],
    metaTitle: 'Visa E-7 en Corea del Sur: requisitos y nivel de coreano',
    metaDescription:
      'Nivel de coreano que exige la visa E-7, sectores que la aceptan, documentos, en qué se diferencia de la E-9 y la H-2, y cómo prepararte.',
    date: '2026-05-25',
    readTime: 8,
    body: `
<p>La visa E-7 (Actividades Específicas) es la puerta de entrada al mercado laboral coreano para profesionales calificados de todo el mundo, incluidos colombianos. Si quieres trabajar en Corea en tu área de especialización — tecnología, ingeniería, diseño, cocina, deportes — esta es tu visa.</p>

<h2>¿Qué es la visa E-7?</h2>
<p>La visa E-7 autoriza trabajo en categorías específicas definidas por el gobierno coreano (MOEL — Ministerio de Empleo y Trabajo). A diferencia de visas de trabajo no cualificado (E-9, H-2), la E-7 está diseñada para profesionales con título universitario y experiencia relevante.</p>

<h2>Sectores y ocupaciones E-7 para latinoamericanos</h2>
<table>
  <thead><tr><th>Categoría</th><th>Ejemplos de ocupaciones</th><th>Nivel coreano típicamente requerido</th></tr></thead>
  <tbody>
    <tr><td>Tecnología de la información</td><td>Desarrollador de software, ingeniero de datos, diseñador UX</td><td>Ninguno requerido legalmente (inglés aceptado en muchas empresas tech)</td></tr>
    <tr><td>Manufactura especializada</td><td>Ingeniero de producción, técnico de calidad</td><td>TOPIK II nivel 3 recomendado (B1)</td></tr>
    <tr><td>Gastronomía / Chefs</td><td>Chef de cocina latinoamericana, instructores culinarios</td><td>Sin requisito formal, pero coreano básico (A2–B1) muy útil</td></tr>
    <tr><td>Educación y lengua</td><td>Profesor de español nativo (E-2 reemplazada por E-7 en algunos casos)</td><td>Sin requisito formal para enseñanza de español</td></tr>
    <tr><td>Diseño y arte</td><td>Diseñador industrial, artista, productor musical</td><td>TOPIK I nivel 2 recomendado</td></tr>
    <tr><td>Salud y medicina</td><td>Profesionales con licencia homologada en Corea</td><td>TOPIK II nivel 4–5 (B2–C1) + examen de licencia en coreano</td></tr>
    <tr><td>K-Content (entretenimiento)</td><td>Productor, actor, bailarín, influencer certificado</td><td>Variable según contrato</td></tr>
  </tbody>
</table>

<h2>Requisitos principales para la E-7</h2>
<ul>
  <li><strong>Oferta de trabajo de empresa coreana</strong>: la empresa patrocinadora debe estar registrada en Corea y cumplir requisitos de tamaño (para startups se aplican condiciones distintas).</li>
  <li><strong>Título universitario</strong>: generalmente se exige pregrado en área relacionada con el trabajo. En algunos casos, experiencia comprobada puede sustituir el título.</li>
  <li><strong>Experiencia relevante</strong>: mínimo 1 año (para ciertas categorías) o según el tipo de ocupación.</li>
  <li><strong>Salario mínimo</strong>: debe ser igual o superior al salario mínimo coreano (en 2026, alrededor de KRW 2.096.270/mes ≈ COP 6,5M).</li>
  <li><strong>Revisión por puntos</strong>: el sistema E-7 usa un ranking de puntos (edad, educación, experiencia, idioma coreano, salario ofrecido). El idioma coreano suma puntos aunque no sea obligatorio.</li>
</ul>

<h2>¿El coreano es obligatorio para la E-7?</h2>
<p>Legalmente, no para todas las categorías. Sin embargo:</p>
<ul>
  <li><strong>TOPIK II nivel 3 suma puntos</strong> en el sistema de evaluación de la E-7, lo que puede ser decisivo en sectores competitivos.</li>
  <li><strong>TOPIK II nivel 5–6</strong> suma aún más puntos y abre puertas a empresas más grandes y salarios más altos.</li>
  <li>Para médicos, enfermeras y profesionales de la salud, el TOPIK II nivel 4–5 es prácticamente indispensable porque el examen de licencia profesional es en coreano.</li>
  <li>Para trabajo en startups de tecnología en Seúl (muchas operan en inglés), el coreano puede no ser el factor decisivo — pero siempre suma.</li>
</ul>

<h2>E-7 vs E-9 vs H-2: diferencias clave</h2>
<table>
  <thead><tr><th>Visa</th><th>Tipo de trabajo</th><th>Elegibilidad Colombia</th><th>Duración</th></tr></thead>
  <tbody>
    <tr><td>E-7</td><td>Trabajo especializado/profesional</td><td>Sí (con oferta + requisitos)</td><td>Hasta 3 años, renovable</td></tr>
    <tr><td>E-9</td><td>Trabajo no cualificado (manufactura, agricultura, pesca)</td><td>No (solo países con MOU con Corea — Colombia no está incluida en 2026)</td><td>—</td></tr>
    <tr><td>H-2</td><td>Trabajo libre para coreanos de ultramar (F-4 asociada)</td><td>No (requiere ascendencia coreana)</td><td>—</td></tr>
  </tbody>
</table>
<p>Colombia no hace parte del programa E-9, por lo que la E-7 es la vía más accesible para trabajo en Corea sin ascendencia coreana.</p>

<h2>Ruta recomendada para colombianos</h2>
<ol>
  <li><strong>Definir sector de aplicación</strong>: tecnología, gastronomía, diseño, etc.</li>
  <li><strong>Aprender coreano hasta TOPIK I nivel 2 (mínimo)</strong>: 6–12 meses de estudio constante. Da una ventaja real en el sistema de puntos.</li>
  <li><strong>Aplicar a ofertas en plataformas coreanas</strong>: Saramin (사람인), JobKorea, LinkedIn Corea.</li>
  <li><strong>Conseguir la carta de oferta y solicitar la visa</strong> en el Consulado de Corea en Bogotá.</li>
</ol>

<h2>WeLearn y el coreano para Corea</h2>
<p>Preparamos coreano con enfoque en el TOPIK y en vocabulario laboral real. Si tu meta es trabajar en Corea, aprender el idioma es la inversión más estratégica que puedes hacer ahora. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20coreano%20para%20trabajar%20en%20Corea%20del%20Sur.%20%C2%BFC%C3%B3mo%20puedo%20empezar%3F" target="_blank" rel="noopener noreferrer">Primera clase de diagnóstico de pago — escríbenos</a>.</p>
<p>Lee también: <a href="/blog/beca-gks-corea-del-sur-para-colombianos">Beca GKS de Corea del Sur para colombianos</a> y <a href="/blog/topik-i-preparacion-guia-para-principiantes">TOPIK I: cómo prepararlo desde cero</a>.</p>
    `,
  },
  // ── ARTICLE 73 ──────────────────────────────────────────────────────────
  {
    slug: 'italiano-de-cero-a-b2-cuanto-tiempo-y-como-estudiarlo',
    title: 'Italiano de cero a B2: cuánto tiempo toma y cómo estudiarlo en Colombia',
    description: 'Guía práctica para aprender italiano desde cero hasta B2 en Colombia: tiempo real por etapa, recursos, el examen CILS y el método más eficiente.',
    category: 'Italiano',
    tags: ['aprender italiano', 'italiano desde cero', 'italiano B2 Colombia', 'CILS italiano'],
    metaTitle: 'Italiano de cero a B2: cuánto tiempo toma de verdad',
    metaDescription:
      'Tiempo real por etapa para llegar al B2 de italiano desde el español, qué recursos sirven, cómo encaja el CILS y qué acorta el camino.',
    date: '2026-05-26',
    readTime: 7,
    body: `
<p>El italiano tiene una ventaja enorme para hispanohablantes: es el idioma europeo más cercano al español después del portugués. Eso no significa que sea fácil llegar a B2, pero sí significa que el camino es significativamente más corto que otros idiomas. Esta guía te da el mapa.</p>

<h2>¿Por qué B2? ¿Qué abre ese nivel?</h2>
<ul>
  <li><strong>Universidades italianas</strong>: muchas exigen CILS B2 o Certificazione Dante Alighieri B2 para admisión en cursos en italiano.</li>
  <li><strong>Trabajo en Italia</strong>: el nivel mínimo práctico para trabajar en entornos italianos es B1–B2. Con B2 puedes navegar la burocracia, la vida laboral y los contratos.</li>
  <li><strong>Ciudadanía italiana por descendencia</strong>: algunos consulados en Colombia piden demostar nivel de italiano (B1 mínimo) como parte del proceso, aunque varía por consulado.</li>
  <li><strong>Calidad de vida en Italia</strong>: con B2 puedes vivir de forma independiente sin depender de intermediarios para trámites cotidianos.</li>
</ul>

<h2>Tiempo estimado por etapa para hispanohablantes</h2>
<table>
  <thead><tr><th>Nivel</th><th>Horas de estudio</th><th>Con 8 h/semana</th><th>Con 5 h/semana</th></tr></thead>
  <tbody>
    <tr><td>A1</td><td>60–80 h</td><td>2 meses</td><td>3 meses</td></tr>
    <tr><td>A2</td><td>100–140 h</td><td>3–4 meses</td><td>5–6 meses</td></tr>
    <tr><td>B1</td><td>150–200 h</td><td>4–5 meses</td><td>6–8 meses</td></tr>
    <tr><td>B2</td><td>200–280 h</td><td>5–7 meses</td><td>8–12 meses</td></tr>
  </tbody>
</table>
<p><strong>Total desde cero hasta B2: 510–700 horas.</strong> Con 8 horas semanales, son aproximadamente 14–18 meses. Más rápido que el francés o el alemán — gracias al vocabulario compartido con el español.</p>

<h2>Lo que los hispanohablantes ya traen gratis</h2>
<ul>
  <li><strong>Vocabulario compartido (60–70%)</strong>: palabras como "comunicazione," "situazione," "problema," "cultura," "politica" son idénticas o casi idénticas al español.</li>
  <li><strong>Gramática muy similar</strong>: el italiano tiene el mismo sistema de conjugaciones, los mismos tiempos verbales básicos (presente, pretérito imperfecto, futuro), y el subjuntivo funciona de manera parecida.</li>
  <li><strong>Pronunciación fonética</strong>: el italiano se pronuncia casi exactamente como se escribe. No hay pronunciaciones ocultas como en el inglés o el francés.</li>
</ul>

<h2>Lo que sí es diferente y toma tiempo</h2>
<ul>
  <li><strong>El subjuntivo (Congiuntivo)</strong>: más frecuente en italiano que en español moderno. Los italianos lo usan en contextos donde los hispanohablantes ya no lo usan.</li>
  <li><strong>Los artículos determinados</strong>: il, lo, la, i, gli, le, l' — con reglas específicas según la letra inicial de la palabra.</li>
  <li><strong>Passato prossimo vs Imperfetto</strong>: la distinción entre estas dos formas del pasado es sutil y requiere práctica auténtica.</li>
  <li><strong>Diminutivos y aumentativos</strong>: el italiano los usa extensamente (-ino, -one, -etto). Son productivos y comunes, y al principio desconciertan.</li>
</ul>

<h2>Plan de estudio mes a mes (A1 → B2)</h2>
<table>
  <thead><tr><th>Meses</th><th>Nivel</th><th>Foco</th><th>Actividades clave</th></tr></thead>
  <tbody>
    <tr><td>1–3</td><td>A1</td><td>Fonética, artículos, presente, vocabulario esencial</td><td>Flashcards Anki, canciones italianas, 30 min/día</td></tr>
    <tr><td>4–7</td><td>A2</td><td>Passato prossimo, preposiciones, imperativo, vida cotidiana</td><td>Podcast "Coffee Break Italian", textos A2 del CILS</td></tr>
    <tr><td>8–12</td><td>B1</td><td>Imperfetto, congiuntivo básico, conectores, lectura</td><td>Noticias en italiano (livello B1 de RAI), escritura de 100 palabras/día</td></tr>
    <tr><td>13–18</td><td>B2</td><td>Congiuntivo avanzado, condizionale, lectura auténtica</td><td>Películas en italiano, escritura de argumentos, simulacros CILS B2</td></tr>
  </tbody>
</table>

<h2>¿Qué certificación de italiano elegir?</h2>
<ul>
  <li><strong>CILS (Certificazione di Italiano come Lingua Straniera)</strong>: de la Universidad de Siena. La más reconocida para Colombia. Tiene niveles A1 hasta C2.</li>
  <li><strong>CELI (Certificato di Conoscenza della Lingua Italiana)</strong>: de la Universidad de Perugia. Similar reconocimiento al CILS.</li>
  <li><strong>PLIDA</strong>: de la Dante Alighieri. Muy reconocida para ciudadanía italiana.</li>
  <li><strong>IT (italiano per l'università)</strong>: para acceso a universidades italianas específicamente.</li>
</ul>
<p>Para estudiantes colombianos, el <strong>CILS B1 o B2</strong> es generalmente la mejor opción porque tiene mayor red de aplicación para visas, trabajo y universidad.</p>

<h2>WeLearn y el italiano</h2>
<p>Preparamos italiano desde A1 con tutores asignados que adaptan el ritmo a tu base en español. Si tienes ciudadanía italiana en proceso, o planeas estudiar o trabajar en Italia, conoce nuestras <a href="/clases-de-italiano">clases de italiano y preparación CILS</a>. Puedes consultar la ruta y el precio por chat sin costo; la clase y el diagnóstico con tutor son pagos. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20italiano%20desde%20cero%20para%20llegar%20a%20B2.%20%C2%BFTienen%20clases%20para%20eso%3F" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/ciudadania-italiana-italiano-b1-requisito">Ciudadanía italiana: el requisito de italiano B1 explicado</a> y <a href="/blog/cils-celi-certificacion-italiano-colombia">CILS y CELI: guía completa para certificar tu italiano</a>.</p>
    `,
  },

  // ── ARTICLE 74 ──────────────────────────────────────────────────────────
  {
    slug: 'frances-b2-para-que-sirve-que-puertas-abre',
    title: 'Francés B2: para qué sirve y qué puertas abre en trabajo, universidad y migración',
    description: 'Qué puedes hacer con un B2 en francés: universidades en Francia y Bélgica, trabajar en empresas francófonas, migrar a Canadá y más oportunidades reales.',
    category: 'Francés',
    tags: ['francés B2', 'DELF B2', 'oportunidades francés', 'trabajo francés'],
    metaTitle: 'Francés B2: para qué sirve y qué puertas abre',
    metaDescription:
      'Con un B2 de francés entras a universidades en Francia y Bélgica, trabajas en empresas francófonas y sumas puntos para migrar a Canadá.',
    date: '2026-05-26',
    readTime: 7,
    body: `
<p>El B2 en francés es el nivel de quiebre entre "hablar francés como hobby" y "francés como herramienta competitiva." Con un DELF B2 certificado, el mundo francófono se abre de maneras muy concretas — y esta guía te las muestra.</p>

<h2>¿Qué significa exactamente el nivel B2 en francés?</h2>
<p>Según el Marco Europeo de Referencia, en B2 puedes:</p>
<ul>
  <li>Entender textos concretos y abstractos sobre temas conocidos (noticias, artículos de opinión, contratos).</li>
  <li>Interactuar con hablantes nativos con fluidez sin tensión notable.</li>
  <li>Escribir textos claros y detallados sobre temas variados, con argumentación.</li>
  <li>Participar en debates y defender una postura con claridad.</li>
</ul>
<p>Para un hispanohablante, este nivel toma entre 14 y 22 meses de estudio consistente (600–800 horas de estudio activo).</p>

<h2>Universidades en Francia y Bélgica</h2>
<p>El B2 certificado (DELF B2) es el <strong>requisito mínimo</strong> para inscripción en la mayoría de universidades francesas en carreras dictadas en francés. Con DALF C1 tendrás acceso a más programas de élite (Sciences Po, HEC, etc.), pero B2 abre la puerta a cientos de universidades.</p>
<table>
  <thead><tr><th>País</th><th>Nivel mínimo</th><th>Costo de la carrera</th><th>Notas</th></tr></thead>
  <tbody>
    <tr><td>Francia</td><td>DELF B2</td><td>€0–170/año (public universities)</td><td>Aplica solo para pregrado. Maestrías pueden pedir C1.</td></tr>
    <tr><td>Bélgica (parte francófona)</td><td>DELF B2</td><td>€835–4.175/año</td><td>UCLouvain, ULB, ULiège: referentes internacionales.</td></tr>
    <tr><td>Suiza (Ginebra, Lausana)</td><td>B2–C1</td><td>CHF 500–2.000/año</td><td>UNIL, UNIGE: muy competitivas, piden documentación adicional.</td></tr>
  </tbody>
</table>

<h2>Trabajar en empresas francófonas desde Colombia</h2>
<p>Con B2 en francés y un buen nivel de inglés, eres un perfil muy atractivo para:</p>
<ul>
  <li><strong>Empresas multinacionales francesas con operaciones en Latinoamérica</strong>: Total Energies, L'Oréal, Renault, Michelin, BNP Paribas, Decathlon. Muchas tienen operaciones en Colombia y requieren bilingüismo.</li>
  <li><strong>Servicios de atención al cliente francófono</strong>: BPOs en Bogotá y Medellín contratan agentes bilingües español-francés con salarios premium.</li>
  <li><strong>Freelance para empresas francesas</strong>: traducción, localización, soporte técnico, diseño — plataformas como Malt.fr o LinkedIn FR.</li>
</ul>

<h2>Migrar a Canadá con francés (y por qué B2 suma mucho)</h2>
<p>El francés es la segunda lengua oficial de Canadá. En el sistema Express Entry, demostrar nivel B2+ en francés (TCF Canada o TEF Canada) suma puntos de <strong>bilinguismo</strong> al CRS, independientemente de tu puntaje en inglés.</p>
<ul>
  <li>Con CLB 7+ en francés (≈ B2 DELF), los puntos de bilinguismo suman 25–50 puntos extra al CRS.</li>
  <li>Además, el programa <strong>Francophone Mobility</strong> permite trabajar en cualquier provincia canadiense (excepto Quebec) con Work Permit en sectores específicos.</li>
  <li>Quebec tiene su propio proceso (PRTQ) donde el francés es el factor principal — con B2 eres elegible para varios perfiles.</li>
</ul>

<h2>Organizaciones internacionales y cooperación</h2>
<p>El francés es lengua oficial de la ONU, UNESCO, ACNUR, Unión Africana, Croix-Rouge y decenas de organismos internacionales. Para acceder a puestos en estos organismos, el francés B2–C1 es requisito estándar y muchas veces diferenciador en las convocatorias.</p>

<h2>El DELF B2: qué evalúa y cómo prepararlo</h2>
<p>El DELF B2 tiene 4 pruebas: comprensión de textos escritos, comprensión de documentos orales, producción escrita (argumentación) y producción oral (exposición + debate). El puntaje mínimo es 50/100 en total y 5/25 por prueba. En Colombia, el Alliance Française administra el DELF.</p>

<h2>WeLearn y la preparación DELF B2</h2>
<p>Si ya tienes A2 o B1 en francés y quieres llegar a B2 con certificación, diseñamos contigo un plan específico para el DELF B2. Primera clase de diagnóstico de pago. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20prepararme%20para%20el%20DELF%20B2%20en%20franc%C3%A9s%20con%20WeLearn.%20%C2%BFTienen%20clases%3F" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/delf-cual-nivel-necesitas-y-para-que-sirve">DELF y DALF: cuál nivel necesitas según tu objetivo</a> y <a href="/blog/tcf-canada-frances-para-inmigrar-a-quebec">TCF Canadá: francés para inmigrar a Quebec</a>.</p>
    `,
  },

  // ── ARTICLE 75 ──────────────────────────────────────────────────────────
  {
    slug: 'ielts-writing-task-1-como-describir-graficos-tablas-diagramas',
    title: 'IELTS Writing Task 1: cómo describir gráficos, tablas y diagramas para banda 7+',
    description: 'Guía completa de IELTS Writing Task 1 Academic: estructura, vocabulario de tendencias, errores comunes y cómo pasar de banda 5 a banda 7 en graficas y tablas.',
    category: 'IELTS',
    tags: ['IELTS Writing Task 1', 'describir gráficos inglés', 'IELTS Academic Writing', 'banda 7 IELTS'],
    metaTitle: 'IELTS Writing Task 1: cómo describir gráficos y tablas',
    metaDescription:
      'Estructura, vocabulario de tendencias y los errores que dejan la nota en banda 5. Cómo llegar a banda 7 describiendo gráficos y diagramas.',
    date: '2026-05-27',
    readTime: 9,
    body: `
<p>El Writing Task 1 del IELTS Academic confunde a mucha gente porque no pide opinión ni argumentación — pide describir datos objetivamente. Y esa objetividad tiene su propio vocabulario, su propia estructura y sus propios errores típicos. Aquí está el mapa completo.</p>

<h2>¿Qué es el IELTS Writing Task 1?</h2>
<p>En el IELTS Academic, el Task 1 te presenta una representación visual — un gráfico de barras, línea, pastel, tabla, diagrama de proceso, mapa, o dos gráficos combinados — y te pide que la describas en <strong>mínimo 150 palabras</strong> en 20 minutos.</p>
<p>Se evalúa en 4 criterios (25% cada uno): Task Achievement (cumplir el propósito), Coherence & Cohesion (estructura lógica), Lexical Resource (vocabulario), y Grammatical Range & Accuracy (gramática).</p>

<h2>La estructura obligatoria de una respuesta banda 7+</h2>
<ol>
  <li><strong>Introducción (paráfrasis)</strong>: reescribe el enunciado con sinónimos. Nunca copies literalmente.</li>
  <li><strong>Overview (resumen general)</strong>: 2–3 oraciones sobre las tendencias más notables. Sin datos específicos aquí. El overview es el factor más diferenciador entre banda 5 y banda 7.</li>
  <li><strong>Párrafo de datos 1</strong>: el grupo o período más destacado, con datos específicos.</li>
  <li><strong>Párrafo de datos 2</strong>: el contraste o comparación secundaria, con datos específicos.</li>
</ol>

<h2>Vocabulario de tendencias (el que separa banda 5 de banda 7)</h2>
<table>
  <thead><tr><th>Movimiento</th><th>Verbos</th><th>Sustantivos</th><th>Adjetivos/Adverbios</th></tr></thead>
  <tbody>
    <tr><td>Subida fuerte</td><td>soared, surged, rocketed, jumped</td><td>a sharp rise, a dramatic increase</td><td>sharply, dramatically, steeply</td></tr>
    <tr><td>Subida suave</td><td>rose, increased, grew, climbed</td><td>a gradual rise, a moderate increase</td><td>gradually, moderately, slightly</td></tr>
    <tr><td>Bajada fuerte</td><td>plummeted, fell sharply, dropped</td><td>a sharp decline, a steep fall</td><td>sharply, dramatically, steeply</td></tr>
    <tr><td>Bajada suave</td><td>decreased, declined, dipped</td><td>a slight decrease, a gradual decline</td><td>slightly, gradually, marginally</td></tr>
    <tr><td>Se mantuvo igual</td><td>remained stable, leveled off, stayed constant</td><td>a plateau, no change</td><td>relatively, roughly, approximately</td></tr>
    <tr><td>Fluctuó</td><td>fluctuated, varied</td><td>fluctuation, variation</td><td>erratically, consistently</td></tr>
  </tbody>
</table>

<h2>Introducción: paráfrasis correcta</h2>
<p><strong>Enunciado original:</strong> "The chart below shows the percentage of households with internet access in three countries between 2010 and 2020."</p>
<p><strong>Paráfrasis correcta:</strong> "The bar chart illustrates the proportion of homes connected to the internet across three nations over a decade from 2010 to 2020."</p>
<p>Cambios realizados: "percentage" → "proportion," "households" → "homes," "access" → "connected to," "countries" → "nations," "between 2010 and 2020" → "over a decade from 2010 to 2020."</p>

<h2>El overview: el elemento más importante</h2>
<p>El overview es un resumen de 2–3 oraciones que menciona las tendencias más destacadas <strong>sin</strong> citar datos específicos. Es obligatorio para alcanzar banda 6+.</p>
<p><strong>Ejemplo débil (banda 5):</strong> "The chart shows information about internet access."</p>
<p><strong>Ejemplo fuerte (banda 7):</strong> "Overall, internet connectivity grew significantly across all three countries over the period, with Country A consistently maintaining the highest rates. By contrast, Country C lagged considerably behind, despite showing the most rapid growth."</p>

<h2>Errores que bajan la banda</h2>
<ul>
  <li><strong>Copiar el enunciado</strong>: el examinador lo ignora y no cuenta como escritura tuya.</li>
  <li><strong>Omitir el overview</strong>: el criterio Task Achievement baja directamente a banda 5 sin overview.</li>
  <li><strong>Listar todos los datos sin agrupar</strong>: "In 2010, A was 50%, B was 30%, C was 20%. In 2011, A was 52%..." — esto es una lista, no un análisis.</li>
  <li><strong>Dar opiniones</strong>: "I think this shows that..." — el Task 1 no pide tu opinión. Solo descripción objetiva.</li>
  <li><strong>Usar vocabulario impreciso</strong>: "went up a little" → "increased marginally" (más preciso y académico).</li>
  <li><strong>Ignorar las unidades</strong>: si el eje Y es "millones de toneladas," no es suficiente decir "aumentó a 50."</li>
</ul>

<h2>Tipos de gráficos y cómo abordar cada uno</h2>
<ul>
  <li><strong>Gráfico de líneas</strong>: enfócate en tendencias a lo largo del tiempo. Usa vocabulario de movimiento.</li>
  <li><strong>Gráfico de barras</strong>: compara categorías o períodos. Identifica el más alto, más bajo, y diferencias notables.</li>
  <li><strong>Gráfico circular (pie chart)</strong>: compara proporciones. Agrupa categorías similares para el análisis.</li>
  <li><strong>Tabla</strong>: agrupa los datos más llamativos (máximos, mínimos, diferencias extremas). No enumeres cada celda.</li>
  <li><strong>Diagrama de proceso</strong>: describe las etapas en orden. Usa conectores de secuencia (first, then, subsequently, finally).</li>
  <li><strong>Mapa</strong>: describe los cambios entre el antes y el después. Usa vocabulario de ubicación y cambio.</li>
</ul>

<h2>Práctica recomendada</h2>
<p>Escribe un Task 1 por día durante 4 semanas. Practica todos los tipos de gráfico. Pide retroalimentación de un tutor que conozca los criterios de evaluación del IELTS. Revisa los ejemplos oficiales de Cambridge (libros 1–18) y el Official Guide to the IELTS Academic de British Council / IDP.</p>

<h2>WeLearn y el IELTS Writing Task 1</h2>
<p>Preparamos la sección de Writing del IELTS con simulacros, corrección detallada y estrategias probadas. Si tu objetivo es banda 7 en Writing, <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20mejorar%20mi%20IELTS%20Writing%20Task%201%20para%20llegar%20a%20banda%207.%20%C2%BFTienen%20clases%20especializadas%3F" target="_blank" rel="noopener noreferrer">cuéntanos tu nivel actual y tu fecha de examen</a>.</p>
<p>Lee también: <a href="/blog/ielts-writing-task-2-guia-completa-para-principiantes">IELTS Writing Task 2: guía completa para principiantes</a> y <a href="/blog/ielts-reading-estrategias-para-band-7">IELTS Reading: estrategias para alcanzar banda 7</a>.</p>
<p>Descarga gratis la <a href="/recursos/ielts-writing-task-1-introduccion-pdf">guía en PDF para escribir la introducción del Task 1</a>: cómo parafrasear el enunciado sin repetirlo, que es justo donde se pierden puntos en la primera frase.</p>
    `,
  },

  // ── ARTICLE 76 ──────────────────────────────────────────────────────────
  {
    slug: 'portugues-brasil-vs-portugal-diferencias-para-aprender',
    title: 'Portugués de Brasil vs Portugal: diferencias clave para estudiantes colombianos',
    description: 'Pronunciación, vocabulario y gramática: diferencias entre portugués brasileño y europeo que todo colombiano que aprende portugués debe conocer.',
    category: 'Portugués',
    tags: ['portugués brasileño', 'portugués europeo', 'diferencias portugués', 'aprender portugués'],
    metaTitle: 'Portugués de Brasil o de Portugal: qué cambia',
    metaDescription:
      'Pronunciación, vocabulario y gramática: las diferencias que todo colombiano que aprende portugués debería conocer antes de elegir.',
    date: '2026-05-27',
    readTime: 7,
    body: `
<p>Una de las primeras preguntas al empezar a aprender portugués es: ¿aprendo el de Brasil o el de Portugal? La respuesta depende de tu objetivo, pero antes de decidir, vale la pena entender qué es diferente — y qué es lo mismo.</p>

<h2>Lo que comparten: la base es la misma</h2>
<p>Gramática, estructura de oraciones, la mayoría del vocabulario esencial y el sistema fonológico base son compartidos. Alguien que aprende portugués de Brasil puede entender a un portugués, y viceversa — con algo de adaptación. No son idiomas diferentes.</p>

<h2>Las diferencias más importantes: pronunciación</h2>
<p>La diferencia más inmediata es la pronunciación:</p>
<table>
  <thead><tr><th>Característica</th><th>Portugués brasileño (PB)</th><th>Portugués europeo (PE)</th></tr></thead>
  <tbody>
    <tr><td>Vocales átonas</td><td>Pronunciadas claramente: "menino" = me-NI-no</td><td>Reducidas o casi eliminadas: "menino" ≈ "m'NINO"</td></tr>
    <tr><td>Ritmo</td><td>Silábico (cada sílaba tiene peso similar)</td><td>Acentual (sílabas tónicas muy marcadas, átonas casi desaparecen)</td></tr>
    <tr><td>Consonantes finales</td><td>Pronunciadas con más apertura</td><td>Articuladas pero más cerradas</td></tr>
    <tr><td>El sonido "te/di"</td><td>"ti" y "di" se palatalizan: "tia" suena "tchia"</td><td>No hay palatalización: "tia" suena "tia" claro</td></tr>
    <tr><td>Velocidad</td><td>Se percibe más lento y claro para hispanohablantes</td><td>Se percibe más rápido y "comido"</td></tr>
  </tbody>
</table>
<p><strong>Para colombianos</strong>: el portugués brasileño suele ser más fácil de entender al principio por la mayor claridad vocálica. El europeo requiere más entrenamiento auditivo.</p>

<h2>Diferencias de vocabulario (las más frecuentes)</h2>
<table>
  <thead><tr><th>Español</th><th>Portugués brasileño</th><th>Portugués europeo</th></tr></thead>
  <tbody>
    <tr><td>Autobús</td><td>ônibus</td><td>autocarro</td></tr>
    <tr><td>Celular / teléfono</td><td>celular</td><td>telemóvel</td></tr>
    <tr><td>Computador</td><td>computador / computador</td><td>computador (similar)</td></tr>
    <tr><td>Desayuno</td><td>café da manhã</td><td>pequeno-almoço</td></tr>
    <tr><td>Frigorífico</td><td>geladeira</td><td>frigorífico</td></tr>
    <tr><td>Departamento</td><td>apartamento</td><td>apartamento (similar)</td></tr>
    <tr><td>Tren subterráneo</td><td>metrô</td><td>metro (sin acento)</td></tr>
    <tr><td>Jugo de frutas</td><td>suco</td><td>sumo</td></tr>
  </tbody>
</table>

<h2>Diferencias gramaticales notables</h2>
<ul>
  <li><strong>Los pronombres</strong>: en Brasil, "você" (tú/usted informal) es universal. En Portugal, "tu" y "você" conviven con reglas sociales distintas. El "tu" conjugado es muy frecuente en Portugal, raro en Brasil.</li>
  <li><strong>Colocación de pronombres</strong>: Portugal prefiere el pronombre antes del verbo (próclise) o al final, con guion (ênclise). Brasil usa más la próclise en el habla informal ("me dá" vs "dá-me").</li>
  <li><strong>Gerundio vs Infinitivo</strong>: Brasil usa mucho el gerundio ("estou falando"), Portugal prefiere el infinitivo ("estou a falar").</li>
</ul>

<h2>¿Cuál aprender según tu objetivo?</h2>
<table>
  <thead><tr><th>Objetivo</th><th>Variedad recomendada</th></tr></thead>
  <tbody>
    <tr><td>Trabajar o migrar a Brasil</td><td>Portugués brasileño</td></tr>
    <tr><td>Celpe-Bras (certificación para Brasil)</td><td>Portugués brasileño</td></tr>
    <tr><td>Migrar a Portugal o trabajar en empresa portuguesa</td><td>Portugués europeo</td></tr>
    <tr><td>Trabajar en empresa multinacional lusófona (Angola, Mozambique)</td><td>Europeo (más cercano al estándar internacional)</td></tr>
    <tr><td>Escuchar música, ver series, disfrutar la cultura</td><td>El que más disfrutes (ninguno es "incorrecto")</td></tr>
  </tbody>
</table>

<h2>¿Puedo aprender uno y entender el otro?</h2>
<p>Sí, con tiempo. Después de 6–12 meses de práctica en una variedad, puedes comenzar a exponerte a la otra y adaptarte en semanas. La estructura es la misma; solo el acento y algunas palabras cambian. Muchos colombianos aprenden PB primero y luego agregan exposición a PE para proyectos en Portugal o Angola.</p>

<h2>WeLearn y el portugués</h2>
<p>Enseñamos las dos variedades según el objetivo del estudiante. Si tienes claro si vas hacia Brasil o Portugal, el programa se adapta desde el día 1. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20portugu%C3%A9s%20y%20quisiera%20orientaci%C3%B3n%20sobre%20cu%C3%A1l%20variedad%20estudiar.%20%C2%BFMe%20ayudan%3F" target="_blank" rel="noopener noreferrer">Clase de diagnóstico de pago — escríbenos</a>.</p>
<p>Lee también: <a href="/blog/celpe-bras-que-es-como-prepararse">Celpe-Bras: qué es y cómo prepararse desde Colombia</a> y <a href="/blog/portugues-para-negocios-con-brasil-nivel-recomendado">Portugués para negocios con Brasil: guía práctica</a>.</p>
    `,
  },

  // ── ARTICLE 77 ──────────────────────────────────────────────────────────
  {
    slug: 'migrar-a-australia-ielts-visa-puntos-2026',
    title: 'Migrar a Australia en 2026: puntaje IELTS, puntos y visas para colombianos',
    description: 'Guía completa para migrar a Australia desde Colombia en 2026: sistema de puntos, puntaje IELTS requerido, visas 189/190/491 y cómo prepararse.',
    category: 'Migración',
    tags: ['migrar a Australia', 'IELTS Australia', 'visa Australia Colombia', 'puntos Australia 2026'],
    metaTitle: 'Migrar a Australia en 2026: puntos, visas e IELTS',
    metaDescription:
      'Cómo funciona el sistema de puntos, qué puntaje de IELTS piden las visas 189, 190 y 491 y cómo prepararlo desde Colombia.',
    date: '2026-05-28',
    readTime: 8,
    body: `
<p>Australia sigue siendo uno de los destinos de migración más buscados por colombianos: alta calidad de vida, economía estable, demanda de profesionales calificados y un proceso de migración basado en puntos (no en loterías). El inglés — y específicamente el IELTS — es uno de los factores de mayor impacto en ese sistema de puntos.</p>

<h2>El sistema de puntos australiano (SkillSelect)</h2>
<p>Australia usa un sistema de puntos llamado <strong>SkillSelect</strong> para seleccionar migrantes calificados. Se presentan Expressions of Interest (EOI) y el gobierno invita a aplicar a quienes superen cierto umbral de puntos en cada ronda (draw). Los puntos se acumulan por:</p>
<ul>
  <li>Edad (máximo puntos: 25–32 años)</li>
  <li>Inglés (Competente, Proficiente o Superior)</li>
  <li>Experiencia laboral (en Australia y fuera)</li>
  <li>Educación (pregrado, maestría, doctorado)</li>
  <li>Patrocinio estatal o familiar</li>
  <li>Otros (cónyuge con inglés/skills, estudio en Australia, STEM, etc.)</li>
</ul>

<h2>Puntajes IELTS y puntos en SkillSelect</h2>
<table>
  <thead><tr><th>Nivel de inglés</th><th>IELTS requerido</th><th>Puntos SkillSelect</th></tr></thead>
  <tbody>
    <tr><td>Competent English</td><td>6.0 en cada módulo</td><td>0 puntos (mínimo para aplicar)</td></tr>
    <tr><td>Proficient English</td><td>7.0 en cada módulo</td><td>+10 puntos</td></tr>
    <tr><td>Superior English</td><td>8.0 en cada módulo</td><td>+20 puntos</td></tr>
  </tbody>
</table>
<p><strong>Implicación práctica</strong>: la diferencia entre IELTS 6.0 y IELTS 8.0 equivale a 20 puntos adicionales en SkillSelect. En muchas ocupaciones, esos 20 puntos pueden significar la diferencia entre ser invitado este año o esperar 2–3 años.</p>

<h2>Visas principales para colombianos calificados</h2>
<table>
  <thead><tr><th>Visa</th><th>Tipo</th><th>Patrocinio</th><th>Puntaje típico actual</th></tr></thead>
  <tbody>
    <tr><td>Subclass 189</td><td>Residencia permanente sin patrocinio</td><td>No necesario</td><td>85–90+ puntos (según ocupación)</td></tr>
    <tr><td>Subclass 190</td><td>Residencia permanente con patrocinio estatal</td><td>Estado australiano</td><td>65–80 puntos (+5 del estado)</td></tr>
    <tr><td>Subclass 491</td><td>Residencia temporal 5 años (camino a PR)</td><td>Estado o familiar en zona regional</td><td>65+ puntos (+15 del estado o familiar)</td></tr>
    <tr><td>Subclass 482 (TSS)</td><td>Trabajo temporal 2–4 años</td><td>Empleador australiano</td><td>Sin sistema de puntos (oferta laboral)</td></tr>
  </tbody>
</table>

<h2>Ocupaciones en demanda para colombianos</h2>
<p>Australia publica una lista de ocupaciones en demanda (MLTSSL, STSOL) que habilita para ciertas visas. Sectores con alta demanda en 2026:</p>
<ul>
  <li><strong>Salud</strong>: enfermeras, médicos especialistas, fisioterapeutas.</li>
  <li><strong>Construcción e ingeniería</strong>: ingenieros civiles, estructurales, mecánicos.</li>
  <li><strong>TI</strong>: desarrolladores, analistas de datos, arquitectos de software.</li>
  <li><strong>Educación</strong>: docentes (con reconocimiento de título).</li>
  <li><strong>Gastronomía</strong>: chefs (cook, pastry cook).</li>
</ul>

<h2>Reconocimiento de títulos y evaluación de habilidades</h2>
<p>Antes de aplicar por SkillSelect, tu título colombiano debe ser evaluado por la autoridad correspondiente según tu ocupación:</p>
<ul>
  <li>Engineers Australia (ingenieros)</li>
  <li>AHPRA (médicos, enfermeras, dentistas)</li>
  <li>VETASSESS (decenas de otras ocupaciones profesionales)</li>
  <li>ACS (computación y TI)</li>
</ul>
<p>Este proceso toma entre 2 y 6 meses y es independiente de la visa. Si tu título colombiano tiene diferencias significativas con el currículo australiano, pueden pedirte experiencia adicional o formación complementaria.</p>

<h2>Estrategia recomendada para colombianos</h2>
<ol>
  <li>Verificar que tu ocupación esté en la lista de demanda y qué visa habilita.</li>
  <li>Lograr IELTS <strong>8.0 en cada módulo</strong> (Superior English = +20 puntos). Este es el mayor apalancamiento posible.</li>
  <li>Iniciar la evaluación de habilidades (skill assessment) paralelamente.</li>
  <li>Calcular tu puntaje SkillSelect y comparar con las rondas recientes de la ocupación.</li>
  <li>Considerar el patrocinio estatal (190/491) si la 189 requiere demasiados puntos.</li>
</ol>

<h2>WeLearn y la preparación IELTS para Australia</h2>
<p>Preparamos IELTS General Training con foco en los módulos que más impactan el puntaje SkillSelect. Si tu objetivo es IELTS 8.0, el plan de preparación es diferente al de alguien que busca 6.5 para una maestría. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20el%20IELTS%20para%20migrar%20a%20Australia%20y%20necesito%20llegar%20a%208.0.%20%C2%BFTienen%20clases%20especializadas%3F" target="_blank" rel="noopener noreferrer">Cuéntanos tu situación por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/ingles-para-canada-express-entry-requisitos-2026">Inglés para Canada Express Entry: CLB, IELTS y CRS</a> y <a href="/blog/ielts-academic-vs-general-training-cual-elegir">IELTS Academic vs General Training: cuál debes tomar</a>.</p>
<p>Los puntos de inglés se suman a los del sistema general de la visa. Para la parte del trámite —elegir la subclase correcta, reunir documentos y presentar la solicitud— puedes ver la <a href="https://www.asesoriaenvisas.com/visas/australia" target="_blank" rel="noopener">guía de visas para Australia de Asesoría en Visas</a>.</p>
    `,
  },

  // ── ARTICLE 78 ──────────────────────────────────────────────────────────
  {
    slug: 'ielts-reading-true-false-not-given-estrategia',
    title: 'IELTS Reading: True, False, Not Given — estrategia definitiva para no equivocarte',
    description: 'Cómo resolver los True/False/Not Given del IELTS Reading sin confundirte. Diferencia entre False y Not Given, estrategia paso a paso y ejemplos resueltos.',
    category: 'IELTS',
    tags: ['IELTS Reading', 'True False Not Given', 'IELTS estrategia', 'Reading IELTS tips'],
    metaTitle: 'IELTS Reading: True, False, Not Given sin fallar',
    metaDescription:
      'La diferencia real entre False y Not Given, una estrategia paso a paso para decidir y ejemplos resueltos del IELTS Reading.',
    date: '2026-05-28',
    readTime: 8,
    body: `
<p>Las preguntas de True/False/Not Given (T/F/NG) son las más temidas del IELTS Reading — y con razón. La diferencia entre "False" y "Not Given" confunde incluso a hablantes nativos si no se conoce la lógica del examen. Esta guía la explica de una vez por todas.</p>

<h2>La lógica fundamental: lo que el texto DICE vs lo que IMPLICA vs lo que CALLA</h2>
<p>El error más común es confundir "Not Given" con "probablemente falso" o "falso porque no lo menciona." La distinción correcta es:</p>
<ul>
  <li><strong>TRUE</strong>: la afirmación de la pregunta está directamente respaldada por información del texto. El texto lo dice (con esas palabras o con sinónimos).</li>
  <li><strong>FALSE</strong>: la afirmación de la pregunta <em>contradice</em> directamente lo que dice el texto. El texto dice lo opuesto.</li>
  <li><strong>NOT GIVEN</strong>: el texto no menciona ese punto, ni para confirmarlo ni para negarlo. El tema puede aparecer parcialmente, pero la afirmación específica de la pregunta no está ni confirmada ni contradicha.</li>
</ul>

<h2>La pregunta clave para cada opción</h2>
<p>Cuando no sabes si es FALSE o NOT GIVEN, hazte esta pregunta:</p>
<ul>
  <li>"¿El texto dice algo que <em>contradice directamente</em> esta afirmación?" → Si SÍ: <strong>FALSE</strong>. Si NO: <strong>NOT GIVEN</strong>.</li>
</ul>
<p>El conocimiento general o lo que "parece lógico" no cuenta. Solo lo que está <em>escrito en el texto</em>.</p>

<h2>Ejemplo resuelto</h2>
<p><strong>Fragmento del texto:</strong> "The polar bear population in the Hudson Bay region has declined by approximately 20% over the last two decades, primarily due to the reduction in sea ice caused by rising temperatures."</p>
<p><strong>Afirmaciones:</strong></p>
<ol>
  <li>"Polar bears in Hudson Bay have become extinct." → <strong>FALSE</strong> (el texto dice que declinó un 20%, no que se extinguieron).</li>
  <li>"Rising temperatures are the sole cause of polar bear decline globally." → <strong>NOT GIVEN</strong> (el texto dice que la reducción de hielo es la causa "principal" en Hudson Bay, pero no habla de causas globales ni dice "única causa").</li>
  <li>"Sea ice in Hudson Bay has decreased as temperatures have risen." → <strong>TRUE</strong> (el texto lo afirma directamente).</li>
</ol>

<h2>Errores más comunes</h2>
<ul>
  <li><strong>Usar conocimiento previo</strong>: si sabes que los osos polares están en peligro de extinción en general, no marques FALSE por eso. Solo cuenta el texto.</li>
  <li><strong>Interpretar "parcialmente verdadero"</strong>: si la afirmación dice "X siempre causa Y" y el texto dice "X a veces causa Y," es FALSE (la afirmación sobre el alcance es incorrecta).</li>
  <li><strong>Confundir cuantificadores</strong>: "all," "some," "most," "none" — son detalles críticos. Si el texto dice "most" y la afirmación dice "all," es FALSE.</li>
  <li><strong>Pasar demasiado tiempo buscando NG</strong>: si buscaste la información en todo el texto relevante y no aparece, confía: es NOT GIVEN. No sigas buscando.</li>
</ul>

<h2>Estrategia paso a paso</h2>
<ol>
  <li><strong>Lee la afirmación</strong> e identifica las palabras clave (sustantivos, verbos, cuantificadores).</li>
  <li><strong>Localiza en el texto</strong> la sección donde aparece el tema de la afirmación. Usa los keywords como ancla.</li>
  <li><strong>Lee con atención</strong> las 2–3 oraciones alrededor de donde aparece el tema.</li>
  <li><strong>Compara</strong>: ¿el texto dice lo mismo? → TRUE. ¿Dice lo contrario? → FALSE. ¿No dice nada al respecto? → NOT GIVEN.</li>
  <li><strong>No infiera</strong>: si tienes que hacer un "salto lógico" para llegar a la respuesta, probablemente es NOT GIVEN.</li>
</ol>

<h2>Diferencia entre Yes/No/Not Given vs True/False/Not Given</h2>
<p>En el IELTS Reading también aparecen preguntas de <strong>Yes/No/Not Given</strong>. La diferencia:</p>
<ul>
  <li><strong>True/False/NG</strong>: se usan con afirmaciones de hecho. ¿El texto confirma o contradice este dato?</li>
  <li><strong>Yes/No/NG</strong>: se usan con afirmaciones de opinión o puntos de vista del autor. ¿El autor expresa esta opinión o la contradice?</li>
</ul>
<p>La lógica de resolución es la misma, pero la fuente cambia: en T/F/NG buscas hechos; en Y/N/NG buscas la perspectiva del autor.</p>

<h2>Velocidad: cuánto tiempo gastar por pregunta</h2>
<p>En el IELTS Reading tienes 60 minutos para 40 preguntas y 3 textos. Eso da 1.5 minutos por pregunta en promedio. Las T/F/NG suelen ir en grupos de 5–7. Para este tipo, asigna máximo <strong>2 minutos por pregunta</strong> — incluyendo localizar la información. Si no encuentras la respuesta en 2 minutos, marca NOT GIVEN y sigue adelante.</p>

<h2>WeLearn y el IELTS Reading</h2>
<p>Trabajamos el Reading IELTS con simulacros cronometrados, análisis de patrones de error y estrategias por tipo de pregunta. Si las T/F/NG te cuestan puntos, en 4–6 clases puedes eliminar ese obstáculo. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20mejorar%20en%20el%20Reading%20del%20IELTS.%20%C2%BFTienen%20preparaci%C3%B3n%20especializada%3F" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/ielts-reading-estrategias-para-band-7">IELTS Reading: estrategias para alcanzar banda 7</a> y <a href="/blog/ielts-listening-errores-comunes">IELTS Listening: los 7 errores más comunes y cómo evitarlos</a>.</p>
    `,
  },
  // ── ARTICLE 79 ──────────────────────────────────────────────────────────
  {
    slug: 'toefl-speaking-integrated-tasks-como-responder',
    title: 'TOEFL Speaking 2026: Listen and Repeat e Interview',
    description: 'Guía actual de TOEFL Speaking: cómo practicar Listen and Repeat y Take an Interview, qué mide cada tarea y cómo revisar tus grabaciones.',
    category: 'TOEFL',
    tags: ['TOEFL Speaking', 'Listen and Repeat TOEFL', 'Take an Interview TOEFL', 'TOEFL 2026'],
    metaTitle: 'TOEFL Speaking 2026: tareas y estrategia',
    metaDescription:
      'Cómo practicar Listen and Repeat y Take an Interview, qué mide cada tarea y cómo revisar tus grabaciones sin usar el formato anterior.',
    date: '2026-05-29',
    updatedDate: '2026-08-21',
    readTime: 8,
    body: `
<p><strong>Actualización del 21 de agosto de 2026.</strong> La URL conserva su nombre antiguo para no romper enlaces, pero el contenido ya no enseña Integrated Tasks como formato vigente. Desde el 21 de enero de 2026, TOEFL Speaking usa <strong>Listen and Repeat</strong> y <strong>Take an Interview</strong>.</p>
<p>ETS publica 11 ítems y unos 8 minutos para Speaking. La sección no es adaptativa: grabas respuestas breves y enfocadas en situaciones académicas o de campus.</p>

<h2>Estructura actual de TOEFL Speaking</h2>
<table>
  <thead><tr><th>Tarea</th><th>Qué haces</th><th>Qué mide</th></tr></thead>
  <tbody>
    <tr><td>Listen and Repeat</td><td>Escuchas oraciones breves y las repites</td><td>Procesamiento oral, precisión e inteligibilidad</td></tr>
    <tr><td>Take an Interview</td><td>Respondes preguntas de una entrevista simulada</td><td>Claridad, ritmo, vocabulario, gramática y desarrollo</td></tr>
  </tbody>
</table>
<p>El resultado de sección se reporta en la escala 1–6. Durante la transición ETS también muestra equivalencias con la escala anterior; cada universidad fija su requisito.</p>

<h2>Listen and Repeat: conservar el mensaje</h2>
<p>Escuchas una oración breve y la repites exactamente. No debes opinar ni resumir. La dificultad crece cuando la oración contiene grupos de sentido, palabras funcionales poco acentuadas o una estructura que no alcanzas a procesar como unidad.</p>
<p><strong>Proceso recomendado:</strong></p>
<ol>
  <li>Escucha por bloques de significado, no palabra por palabra.</li>
  <li>Conserva sujeto, verbo y contenido antes de intentar copiar todos los matices de acento.</li>
  <li>Empieza a hablar con decisión. Una pausa larga al inicio borra la memoria de trabajo.</li>
  <li>Termina la oración aunque notes un error; detenerte para corregir puede costar más contenido.</li>
</ol>

<h2>Take an Interview: responder y desarrollar</h2>
<p>Participas en una entrevista simulada sobre experiencias u opiniones dentro de situaciones académicas o de campus. La respuesta debe sonar espontánea, pero no desordenada.</p>
<p><strong>Estructura flexible:</strong></p>
<ol>
  <li>Responde la pregunta en la primera frase.</li>
  <li>Explica una razón concreta.</li>
  <li>Añade un ejemplo personal o una consecuencia relevante.</li>
  <li>Cierra cuando la idea esté completa; no rellenes con frases memorizadas.</li>
</ol>

<h2>Cómo revisar una grabación</h2>
<p>No te limites a preguntar «¿soné bien?». Revisa una sola dimensión por intento:</p>
<ul>
  <li><strong>Precisión</strong>: ¿conservaste las palabras y la relación entre ideas?</li>
  <li><strong>Inteligibilidad</strong>: ¿se entiende cada grupo de sentido sin esfuerzo?</li>
  <li><strong>Ritmo</strong>: ¿hay pausas que rompen la idea o velocidad que borra sonidos?</li>
  <li><strong>Desarrollo</strong>: en Interview, ¿respondiste, explicaste y ejemplificaste?</li>
</ul>

<h2>Memoria oral y preparación eficiente</h2>
<p>Listen and Repeat no se resuelve transcribiendo. Entrena la capacidad de conservar bloques breves de habla:</p>
<ul>
  <li>Repite primero grupos de tres a cinco palabras y aumenta la longitud gradualmente.</li>
  <li>Marca mentalmente la palabra principal de cada grupo.</li>
  <li>Compara tu versión con el guion después de grabar, no mientras escuchas.</li>
</ul>

<h2>Lenguaje útil para Take an Interview</h2>
<table>
  <thead><tr><th>Función</th><th>Frases útiles</th></tr></thead>
  <tbody>
    <tr><td>Responder directamente</td><td>"I would choose...", "The main reason is..."</td></tr>
    <tr><td>Explicar</td><td>"This matters because...", "What makes it useful is..."</td></tr>
    <tr><td>Ejemplificar</td><td>"For example...", "A situation that shows this is..."</td></tr>
    <tr><td>Matizar</td><td>"Although that can be true...", "It depends on..."</td></tr>
  </tbody>
</table>

<h2>Errores comunes en TOEFL Speaking 2026</h2>
<ul>
  <li><strong>Usar plantillas del formato anterior</strong>: una respuesta integrada no prepara Listen and Repeat.</li>
  <li><strong>Imitar el acento y perder palabras</strong>: la fidelidad del mensaje y la inteligibilidad importan más que sonar nativo.</li>
  <li><strong>No contestar la pregunta</strong>: en Interview, una introducción larga consume tiempo sin demostrar desarrollo.</li>
  <li><strong>Corregir todo a la vez</strong>: escoge un criterio por grabación para que el siguiente intento tenga un objetivo verificable.</li>
</ul>

<h2>WeLearn y el TOEFL Speaking</h2>
<p>Los 20 simulacros WeLearn incluyen grabación privada para Listen and Repeat y Take an Interview. Son recorridos originales y fijos: no son preguntas oficiales ni una réplica del sistema de puntuación ETS. Puedes empezar en la <a href="/practica/toefl/speaking">ruta TOEFL Speaking 2026</a>.</p>
<p>Lee también: <a href="/blog/toefl-ibt-preparacion-guia-completa">TOEFL iBT: guía completa para colombianos</a> y <a href="/blog/toefl-ibt-vs-toefl-essentials-cual-elegir-2026">TOEFL iBT vs TOEFL Essentials: cuál elegir en 2026</a>.</p>
    `,
  },

  // ── ARTICLE 80 ──────────────────────────────────────────────────────────
  {
    slug: 'ielts-speaking-fluency-coherence-como-mejorar-banda',
    title: 'IELTS Speaking: cómo mejorar Fluency & Coherence para subir de banda',
    description: 'Estrategias probadas para mejorar Fluency & Coherence en el IELTS Speaking. Qué evalúa el examinador, errores típicos y cómo practicar para banda 7+.',
    category: 'IELTS',
    tags: ['IELTS Speaking', 'fluency coherence IELTS', 'banda 7 Speaking', 'IELTS preparación'],
    metaTitle: 'IELTS Speaking: subir en Fluency and Coherence',
    metaDescription:
      'Qué mira el examinador en Fluency and Coherence, los errores típicos que frenan la banda y cómo practicar para llegar a 7 o más.',
    date: '2026-05-29',
    readTime: 7,
    body: `
<p>El IELTS Speaking se evalúa en 4 criterios: Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, y Pronunciation. Cada uno pesa un 25%. Lo que sorprende a muchos estudiantes: Fluency & Coherence es el criterio más difícil de mejorar rápidamente — y también el que más confusión genera. Esta guía lo desmitifica.</p>

<h2>¿Qué evalúa Fluency & Coherence exactamente?</h2>
<p>No evalúa velocidad. Evalúa:</p>
<ul>
  <li><strong>Fluency</strong>: capacidad de hablar sin pausas largas o frecuentes, sin repetirse en exceso, sin buscar palabras constantemente. No significa hablar rápido — significa hablar sin interrupciones artificiales.</li>
  <li><strong>Coherence</strong>: que las ideas estén conectadas de forma lógica. Que el examinador pueda seguir tu argumento sin perderse. Que uses conectores y marcadores de discurso naturalmente.</li>
</ul>

<h2>La diferencia entre banda 5 y banda 7 en Fluency</h2>
<table>
  <thead><tr><th>Criterio</th><th>Banda 5</th><th>Banda 7</th></tr></thead>
  <tbody>
    <tr><td>Pauses</td><td>Pausas frecuentes para buscar palabras o ideas. Repeticiones evidentes de arranque.</td><td>Pocas pausas, principalmente en puntos naturales de la oración. Sin repeticiones de arranque exageradas.</td></tr>
    <tr><td>Hesitation devices</td><td>"Hmm... uh... I think... uh..."</td><td>"Well, that's an interesting question... I'd say..." / "Let me think about that..."</td></tr>
    <tr><td>Connectors</td><td>Uso limitado: "and... and... and..."</td><td>Variados: "Although...", "Having said that...", "What's more...", "In terms of..."</td></tr>
    <tr><td>Self-correction</td><td>Se corrige en mitad de una idea, interrumpiendo el flujo.</td><td>Se corrige de forma fluida: "...which is to say, what I mean is..."</td></tr>
  </tbody>
</table>

<h2>Hedging devices: el secreto de la fluidez en B2–C1</h2>
<p>Los hedging devices son frases que "ganar tiempo" de manera natural mientras organizas tu pensamiento. Son rasgos de hablantes nativos cultos, no señales de debilidad:</p>
<ul>
  <li>"That's a good question — I've never really thought about it before, but I suppose..."</li>
  <li>"It's hard to say exactly, but from what I understand..."</li>
  <li>"Off the top of my head, I'd say..."</li>
  <li>"That depends a lot on the situation, but generally speaking..."</li>
  <li>"I'm not entirely sure, but I think it's fair to say..."</li>
</ul>
<p>Practica estas frases hasta que salgan automáticamente. Cuando las necesites en el examen, no tendrás que buscarlas.</p>

<h2>Marcadores de discurso para Coherence (banda 6→7)</h2>
<p>Estos conectores dan estructura a tus ideas y los examinadores los reconocen como rasgos de B2+:</p>
<ul>
  <li><strong>Contraste</strong>: "Having said that...", "On the other hand...", "Whereas..."</li>
  <li><strong>Elaborar</strong>: "What I mean by this is...", "To give you an example...", "In other words..."</li>
  <li><strong>Añadir</strong>: "What's more...", "On top of that...", "Not to mention..."</li>
  <li><strong>Secuencia</strong>: "To begin with...", "Following on from that...", "Ultimately..."</li>
  <li><strong>Conceder</strong>: "I'll grant you that...", "I see your point, but...", "Even so..."</li>
</ul>

<h2>El monólogo (Part 2): cómo estructurarlo para banda 7</h2>
<p>En la Part 2, tienes 1 minuto para preparar y 1–2 minutos para hablar sobre un tema (cue card). La estructura más sólida:</p>
<ol>
  <li><strong>Apertura</strong> (10 seg): presenta el tema. "I'd like to talk about a time when..."</li>
  <li><strong>Desarrollo 1</strong> (30–35 seg): contexto y detalles sensoriales (dónde, cuándo, quién).</li>
  <li><strong>Desarrollo 2</strong> (30–35 seg): la parte principal del relato o la explicación de la idea.</li>
  <li><strong>Cierre reflexivo</strong> (10–15 seg): por qué fue importante / qué aprendiste / cómo te afectó.</li>
</ol>
<p>El cierre reflexivo es lo que separa banda 6 de banda 7 — muestra pensamiento elaborado, no solo narración de hechos.</p>

<h2>Plan de práctica de 30 días</h2>
<ul>
  <li><strong>Días 1–10</strong>: grábate respondiendo 2 Part 1 questions por día (preguntas de 1–2 minutos sobre temas cotidianos). Escucha y cuenta las muletillas ("uh," "um," "you know").</li>
  <li><strong>Días 11–20</strong>: practica 1 Part 2 cue card por día. Usa la estructura de 4 partes. Cronométrate.</li>
  <li><strong>Días 21–30</strong>: simula la entrevista completa (Parts 1, 2 y 3) con un tutor. Pide retroalimentación específica sobre coherencia y conectores.</li>
</ul>

<h2>WeLearn y el IELTS Speaking</h2>
<p>En WeLearn simulamos el IELTS Speaking con examinadores que conocen los criterios de evaluación y te dan retroalimentación específica por criterio. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20mejorar%20mi%20puntaje%20en%20IELTS%20Speaking%20con%20WeLearn.%20%C2%BFMe%20pueden%20ayudar%3F" target="_blank" rel="noopener noreferrer">Cuéntanos cuál es tu banda actual en Speaking</a>.</p>
<p>Lee también: <a href="/blog/ielts-speaking-como-preparar-las-3-partes">IELTS Speaking: cómo preparar las 3 partes</a> y <a href="/blog/ielts-bandas-0-9-que-significa-cada-puntaje">Bandas IELTS 0–9: qué significa cada puntaje</a>.</p>
    `,
  },

  // ── ARTICLE 81 ──────────────────────────────────────────────────────────
  {
    slug: 'aleman-para-suiza-oportunidades-trabajo-nivel-requerido',
    title: 'Alemán para trabajar en Suiza: nivel requerido y oportunidades para latinoamericanos',
    description: 'Guía de alemán para trabajar en Suiza: qué nivel necesitas por sector, salarios, cómo aplicar desde Colombia y por qué Suiza es diferente a Alemania.',
    category: 'Alemán',
    tags: ['trabajar en Suiza', 'alemán Suiza', 'visa trabajo Suiza', 'salario Suiza'],
    metaTitle: 'Alemán para trabajar en Suiza: qué nivel piden',
    metaDescription:
      'Nivel de alemán por sector en Suiza, salarios reales, cómo aplicar desde Colombia y en qué se diferencia de trabajar en Alemania.',
    date: '2026-05-29',
    readTime: 7,
    body: `
<p>Alemania es el destino más conocido para quienes aprenden alemán — pero Suiza ofrece los salarios más altos del mundo y una demanda constante de profesionales calificados. Muchos colombianos no saben que Suiza tiene su propio proceso de migración, sus propias ventajas, y un nivel de alemán a veces diferente al que Alemania pide.</p>

<h2>Los cuatro idiomas de Suiza</h2>
<p>Suiza tiene cuatro regiones lingüísticas: alemán (74% de la población), francés (21%), italiano (5%) y romanche (1%). La Suiza alemana — Zurich, Berna, Basilea — es la región económicamente más potente y donde están la mayoría de empleos en finanzas, farmacéutica, ingeniería y tecnología.</p>
<p><strong>Punto importante</strong>: el Suizerdeutsch (alemán suizo) es un dialecto muy diferente del Hochdeutsch (alemán estándar). En el trabajo formal, se usa Hochdeutsch — lo que aprendes en clases de alemán. En la vida cotidiana y en conversaciones informales, escucharás Suizerdeutsch, que puede ser difícil de entender inicialmente incluso para alemanes.</p>

<h2>Nivel de alemán requerido por sector en Suiza</h2>
<table>
  <thead><tr><th>Sector</th><th>Nivel alemán</th><th>Notas</th></tr></thead>
  <tbody>
    <tr><td>Tecnología / IT (empresas internacionales)</td><td>B1–B2 (a veces inglés es suficiente)</td><td>Muchas empresas tech en Zurich operan en inglés internamente.</td></tr>
    <tr><td>Finanzas (banca, UBS, Credit Suisse/UBS)</td><td>B2–C1</td><td>Documentación y comunicación formal en alemán. Inglés también requerido.</td></tr>
    <tr><td>Farmacéutica (Novartis, Roche, Nestlé)</td><td>B2</td><td>Basilea es hub farmacéutico. Ambiente multicultural, inglés muy presente.</td></tr>
    <tr><td>Salud / Medicina</td><td>C1 (obligatorio)</td><td>Requiere reconocimiento de título + examen de idioma. Proceso largo.</td></tr>
    <tr><td>Hostelería y gastronomía</td><td>B1</td><td>Alta demanda, salarios bajos relativos pero aún altos globalmente.</td></tr>
    <tr><td>Ingeniería (manufactura)</td><td>B2</td><td>ABB, Sulzer, y otros requieren comunicación técnica en alemán.</td></tr>
  </tbody>
</table>

<h2>Salarios en Suiza vs Colombia</h2>
<p>Para poner en perspectiva por qué Suiza vale la pena:</p>
<table>
  <thead><tr><th>Profesión</th><th>Salario mensual bruto Suiza (CHF)</th><th>Equivalente COP aproximado</th></tr></thead>
  <tbody>
    <tr><td>Ingeniero de software senior</td><td>CHF 9.000–14.000</td><td>$44M – $70M COP</td></tr>
    <tr><td>Enfermera</td><td>CHF 6.000–8.000</td><td>$30M – $40M COP</td></tr>
    <tr><td>Analista financiero</td><td>CHF 8.000–11.000</td><td>$40M – $55M COP</td></tr>
    <tr><td>Chef de cocina</td><td>CHF 4.500–6.500</td><td>$22M – $32M COP</td></tr>
  </tbody>
</table>
<p>El costo de vida en Suiza es muy alto — pero incluso descontando eso, el diferencial salarial es enorme.</p>

<h2>Cómo aplicar desde Colombia</h2>
<ol>
  <li><strong>Obtener el nivel B2 certificado</strong>: Goethe-Zertifikat B2 o TELC Deutsch B2. Son reconocidos en Suiza.</li>
  <li><strong>Conseguir una oferta laboral</strong>: Colombia no tiene acuerdo de libre circulación con Suiza (como sí tienen los países de la UE/EFTA). Necesitas una oferta laboral previa para la visa de trabajo.</li>
  <li><strong>Visa de trabajo (L o B)</strong>: el empleador suizo inicia el proceso migratorio. Suiza tiene cuotas para trabajadores de fuera de la UE — los puestos más calificados (STEM, medicina, finanzas) tienen más opciones.</li>
  <li><strong>Reconocimiento de título</strong>: según la profesión, puede requerir homologación ante SERI (Secretaría de Estado de Educación, Investigación e Innovación).</li>
</ol>

<h2>WeLearn y el alemán para Suiza</h2>
<p>Si tu meta es trabajar en Suiza, el camino empieza con Hochdeutsch hasta B2 certificado — lo mismo que para Alemania, pero con la ventaja adicional de que en muchos sectores suizos el inglés complementa bien. Diseñamos el plan según tu sector y tu punto de partida. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20alem%C3%A1n%20para%20trabajar%20en%20Suiza.%20%C2%BFTienen%20preparaci%C3%B3n%20especializada%3F" target="_blank" rel="noopener noreferrer">Consulta el precio de la primera clase — escríbenos</a>.</p>
<p>Lee también: <a href="/blog/trabajar-en-alemania-nivel-aleman-requerido">Trabajar en Alemania: qué nivel de alemán necesitas</a> y <a href="/blog/goethe-zertifikat-guia-completa-colombia">Goethe-Zertifikat: guía completa para colombianos</a>.</p>
    `,
  },

  // ── ARTICLE 82 ──────────────────────────────────────────────────────────
  {
    slug: 'icfes-vocabulario-ingles-palabras-mas-frecuentes',
    title: 'Vocabulario inglés ICFES: las 200 palabras más frecuentes en Saber 11',
    description: 'Las 200 palabras de inglés más frecuentes en el ICFES Saber 11, organizadas por categoría semántica. Guía práctica para aumentar tu puntaje rápidamente.',
    category: 'ICFES',
    tags: ['vocabulario ICFES inglés', 'palabras frecuentes ICFES', 'Saber 11 inglés', 'inglés ICFES'],
    metaTitle: 'Vocabulario de inglés del ICFES: las 200 palabras clave',
    metaDescription:
      'Las 200 palabras de inglés más frecuentes en el Saber 11, agrupadas por categoría, para subir puntaje sin estudiar de todo un poco.',
    date: '2026-05-30',
    updatedDate: '2026-09-08',
    readTime: 8,
    body: `
<p>El inglés del ICFES Saber 11 evalúa comprensión lectora en contextos académicos y cotidianos. El vocabulario es uno de los factores más directamente entrenables — y hay patrones claros en qué palabras aparecen año tras año. Esta guía agrupa el vocabulario más frecuente para que lo puedas estudiar sistemáticamente.</p>

<h2>Cómo está organizado el vocabulario en el ICFES</h2>
<p>El ICFES evalúa tres tipos de vocabulario:</p>
<ul>
  <li><strong>Vocabulario en contexto</strong>: el significado de una palabra según cómo se usa en el texto (no necesariamente su definición del diccionario).</li>
  <li><strong>Vocabulario de discurso</strong>: conectores, marcadores y transiciones que indican la estructura del texto (contrast, addition, cause-effect).</li>
  <li><strong>Vocabulario temático</strong>: palabras de temas recurrentes como ciencia, tecnología, medio ambiente, sociedad, educación y arte.</li>
</ul>

<h2>Palabras de discurso y conectores (indispensables)</h2>
<p>Estas palabras aparecen en casi todos los textos del ICFES y son esenciales para entender la estructura de las ideas:</p>
<table>
  <thead><tr><th>Función</th><th>Palabras clave</th></tr></thead>
  <tbody>
    <tr><td>Contraste / oposición</td><td>however, although, despite, whereas, on the contrary, nevertheless, in spite of, yet, but</td></tr>
    <tr><td>Adición</td><td>furthermore, moreover, in addition, also, besides, as well as</td></tr>
    <tr><td>Causa / resultado</td><td>therefore, thus, consequently, hence, as a result, due to, because of, since</td></tr>
    <tr><td>Ejemplo</td><td>for instance, for example, such as, including, like</td></tr>
    <tr><td>Secuencia</td><td>first, then, next, finally, subsequently, prior to, following</td></tr>
    <tr><td>Énfasis</td><td>especially, particularly, above all, mainly, primarily</td></tr>
    <tr><td>Concesión</td><td>although, even though, despite the fact that, while</td></tr>
    <tr><td>Comparación</td><td>similarly, likewise, in the same way, compared to</td></tr>
  </tbody>
</table>

<h2>Vocabulario temático más frecuente por categoría</h2>
<p><strong>Ciencia y tecnología</strong> (aparece en ~40% de los textos ICFES):</p>
<p>research, experiment, evidence, hypothesis, data, findings, develop, innovation, device, software, artificial intelligence, renewable energy, climate change, environment, species, habitat, extinct, sustainable</p>

<p><strong>Sociedad y cultura</strong>:</p>
<p>community, tradition, population, government, policy, citizen, rights, equality, diversity, culture, heritage, generation, rural, urban, economy, poverty, development</p>

<p><strong>Educación</strong>:</p>
<p>education, university, knowledge, academic, study, research, curriculum, scholarship, literacy, achievement, skill, discipline, access, opportunity</p>

<p><strong>Salud y bienestar</strong>:</p>
<p>health, disease, prevention, treatment, patient, symptoms, mental health, physical, nutrition, exercise, wellness, medicine, vaccine, pandemic, risk</p>

<p><strong>Artes y comunicación</strong>:</p>
<p>art, creativity, expression, literature, audience, media, communication, narrative, publish, exhibit, performance, influence</p>

<h2>Palabras con significado diferente al español (falsos amigos)</h2>
<p>Estas palabras parecen cognatoscon el español pero tienen significados distintos — y aparecer en el ICFES:</p>
<table>
  <thead><tr><th>Inglés</th><th>Parece significar...</th><th>Realmente significa</th></tr></thead>
  <tbody>
    <tr><td>actually</td><td>actualmente</td><td>en realidad / de hecho</td></tr>
    <tr><td>eventually</td><td>eventualmente</td><td>finalmente / con el tiempo</td></tr>
    <tr><td>library</td><td>librería</td><td>biblioteca</td></tr>
    <tr><td>fabric</td><td>fábrica</td><td>tela / tejido</td></tr>
    <tr><td>sensible</td><td>sensible (emotivo)</td><td>sensato / razonable</td></tr>
    <tr><td>comprehensive</td><td>comprensivo</td><td>exhaustivo / completo</td></tr>
    <tr><td>assist</td><td>asistir (ir)</td><td>ayudar / asistir (apoyar)</td></tr>
    <tr><td>pretend</td><td>pretender</td><td>fingir / hacer como si</td></tr>
  </tbody>
</table>

<h2>Cómo estudiar este vocabulario para el ICFES</h2>
<ol>
  <li><strong>Flashcards con contexto</strong>: no estudies "however = sin embargo." Estudia la oración: "The project was expensive; however, it was completed on time." El contexto fija el significado.</li>
  <li><strong>Agrupa por función</strong>: aprende los conectores de contraste todos juntos, luego los de causa, etc. El cerebro retiene mejor en grupos semánticos.</li>
  <li><strong>Aplica en lecturas reales</strong>: toma un texto en inglés de nivel B1–B2 y subraya cada conector. Identifica qué tipo de relación establece entre las ideas.</li>
  <li><strong>Simulacros cronometrados</strong>: practica preguntas de vocabulario en contexto y registra el tiempo por pregunta; la velocidad importa, pero no inventes un límite separado que la guía oficial no asigna a inglés.</li>
</ol>

<h2>Ya sabes las palabras. Ahora comprueba si te sirven</h2>
<p>Memorizar una lista y reconocer esas mismas palabras dentro de un texto, a contrarreloj, son dos cosas distintas. La segunda es la que evalúa el examen.</p>
<p>En el <a href="/examenes/icfes"><strong>catálogo gratuito de simulacros ICFES Inglés</strong></a> puedes distinguir 20 prácticas propias abreviadas, 10 bancos históricos atribuidos a material ICFES y un simulacro guiado propio de 55 preguntas. La atribución por ítem de esos bancos está pendiente de cotejo. Los resultados de práctica sirven para comparar intentos dentro de cada recurso; no predicen el puntaje oficial ni certifican un nivel.</p>
<p>Si al hacerlo descubres que el problema no es el vocabulario sino la velocidad de lectura o los conectores, tenemos práctica específica para eso: <a href="/practica/icfes-saber-11/sinonimos-inferencia">sinónimos e inferencia</a> y <a href="/practica/icfes-saber-11/gramatica-conjunciones">conectores y conjunciones</a>, que son los dos tipos de pregunta que más se fallan en la segunda mitad de la prueba.</p>

<h2>WeLearn y la preparación ICFES inglés</h2>
<p>En WeLearn preparamos el inglés del ICFES con vocabulario, comprensión lectora y estrategias de examen, presencialmente en Bucaramanga u online. Puedes ver cómo lo trabajamos en la página de <a href="/preparacion-icfes">preparación ICFES</a>, o <a href="https://wa.me/573005004253?text=Hola%2C%20me%20preparo%20para%20el%20ICFES%20y%20quiero%20mejorar%20mi%20puntaje%20en%20ingl%C3%A9s.%20%C2%BFC%C3%B3mo%20pueden%20ayudarme%3F" target="_blank" rel="noopener noreferrer">escribirnos por WhatsApp</a> para un diagnóstico de pago.</p>
<p>Lee también: <a href="/blog/icfes-saber-11-niveles-ingles-guia-completa">Puntaje inglés ICFES: qué significan los niveles</a> y <a href="/blog/icfes-ingles-plan-estudio-3-meses">Plan de estudio inglés ICFES en 3 meses</a>.</p>
    `,
  },

  // ── ARTICLE 83 ──────────────────────────────────────────────────────────
  {
    slug: 'aprender-un-idioma-con-duolingo-funciona-realidad',
    title: '¿Aprender un idioma con Duolingo funciona? Lo que dice la evidencia real',
    description: 'Evaluación honesta de Duolingo como herramienta para aprender idiomas: qué sí funciona, qué no funciona, estudios reales y cómo usarlo correctamente.',
    category: 'Método',
    tags: ['Duolingo funciona', 'aprender idioma apps', 'Duolingo vs clases', 'método aprendizaje'],
    metaTitle: '¿Funciona Duolingo para aprender un idioma?',
    metaDescription:
      'Qué consigue Duolingo de verdad, qué no consigue, qué dicen los estudios y cómo usarlo sin que sustituya lo que sí hace falta.',
    date: '2026-05-30',
    readTime: 7,
    body: `
<p>Duolingo tiene más de 500 millones de usuarios registrados y es la app de idiomas más descargada del mundo. Pero la pregunta que todo el mundo hace — ¿funciona para aprender un idioma de verdad? — merece una respuesta honesta, basada en evidencia, no en marketing ni en resentimiento.</p>

<h2>Lo que Duolingo hace bien</h2>
<ul>
  <li><strong>Gamificación que mantiene el hábito</strong>: las rachas, los puntos XP y los desafíos diarios funcionan para construir el hábito de practicar. Para muchas personas, Duolingo es la única forma en que logran hacer algo en un idioma todos los días.</li>
  <li><strong>Vocabulario básico (A1–A2)</strong>: los primeros 500–800 palabras de un idioma se aprenden razonablemente bien en Duolingo. El sistema de repetición espaciada (SRS) está basado en principios científicos sólidos.</li>
  <li><strong>Bajo umbral de entrada</strong>: gratis, accesible, no requiere comprometerse con un horario. Para alguien que quiere "probar" un idioma antes de invertir en clases, es perfecto.</li>
  <li><strong>Algunos idiomas están mejor diseñados que otros</strong>: los cursos de inglés para hispanohablantes, y los cursos de español para angloparlantes, están entre los mejores en términos de contenido y metodología.</li>
</ul>

<h2>Lo que Duolingo no hace</h2>
<ul>
  <li><strong>No desarrolla habla real</strong>: aunque Duolingo tiene ejercicios de pronunciación, la práctica de conversación libre es mínima. Hablar con fluidez requiere hablar — con personas reales, en situaciones reales.</li>
  <li><strong>No explica gramática de forma efectiva</strong>: Duolingo usa un enfoque inductivo (aprende las reglas a través de ejemplos). Para muchos adultos hispanohablantes, explicación explícita de la gramática es más eficiente.</li>
  <li><strong>No llega a B1 real</strong>: hay estudios que muestran que después de 34 horas de Duolingo, el aprendiz promedio puede pasar un examen de A2. Llegar a B1 con solo Duolingo requeriría cientos de horas — en ese tiempo, con clases estructuradas habrías llegado más lejos.</li>
  <li><strong>Crea ilusión de progreso</strong>: los puntos XP y las ligas de competencia motivan, pero puedes acumular miles de XP manteniendo el mismo nivel de comprensión real. El progreso en la app no equivale al progreso en el idioma.</li>
</ul>

<h2>El estudio más citado sobre Duolingo</h2>
<p>Un estudio de Vesselinov y Gould (2012) patrocinado por Duolingo mostró que 34 horas en Duolingo equivalen a un semestre universitario de español. Sin embargo, el estudio fue financiado por la propia empresa, tenía metodología cuestionada, y comparaba con semestres universitarios de baja intensidad. Estudios independientes posteriores han mostrado resultados mucho más modestos.</p>

<h2>Cómo usar Duolingo inteligentemente (junto con otras herramientas)</h2>
<p>El error no es usar Duolingo — es usarlo como única herramienta. El enfoque correcto:</p>
<ul>
  <li><strong>Duolingo como calentamiento diario (15 min)</strong>: mantén la racha para el vocabulario y el oído. No es tu clase — es tu rutina de mantenimiento.</li>
  <li><strong>Clases con tutor para estructura y conversación</strong>: 2–3 veces por semana para explicación de gramática, práctica oral dirigida y retroalimentación real.</li>
  <li><strong>Input comprensible (i+1)</strong>: podcasts, series, artículos ligeramente por encima de tu nivel actual. Duolingo no puede reemplazar esto.</li>
  <li><strong>Output activo</strong>: escribir, hablar, usar el idioma en contextos reales. Ninguna app te da esto.</li>
</ul>

<h2>¿Cuándo SÍ funciona solo Duolingo?</h2>
<ul>
  <li>Para mantener un idioma que ya aprendiste y no quieres olvidar.</li>
  <li>Para hacer una primera exploración de un idioma nuevo antes de comprometerte.</li>
  <li>Como suplemento de vocabulario cuando ya tienes una base sólida por otro medio.</li>
</ul>

<h2>Conclusión honesta</h2>
<p>Duolingo es una herramienta, no un método completo. Usarlo bien —como parte de un plan que incluye exposición real, práctica de conversación y retroalimentación— puede ser muy útil. Usarlo como tu único recurso mientras esperas ser fluido en 3 meses es una expectativa que la app fomenta pero que los datos no respaldan.</p>
<p>En WeLearn usamos aplicaciones y tecnología como complemento, no como sustituto de la instrucción real. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20un%20idioma%20de%20verdad%20y%20no%20solo%20con%20una%20app.%20%C2%BFC%C3%B3mo%20funciona%20WeLearn%3F" target="_blank" rel="noopener noreferrer">Cuéntanos qué idioma quieres aprender</a>.</p>
<p>Lee también: <a href="/blog/cuanto-tiempo-para-aprender-un-idioma-desde-cero">¿Cuánto tiempo se necesita para aprender un idioma desde cero?</a> y <a href="/blog/metodo-welearn-17-pasos-para-aprender-un-idioma">El método WeLearn de 17 pasos explicado</a>.</p>
    `,
  },

  // ── ARTICLE 84 ──────────────────────────────────────────────────────────
  {
    slug: 'coreano-nivel-topik-3-4-como-alcanzarlo',
    title: 'TOPIK II nivel 3 y 4: cómo alcanzarlos y qué se evalúa realmente',
    description: 'Guía detallada para alcanzar TOPIK II nivel 3 y 4: diferencias entre niveles, qué evalúan las secciones y estrategia de estudio para hispanohablantes.',
    category: 'Coreano',
    tags: ['TOPIK II nivel 3', 'TOPIK nivel 4', 'coreano avanzado', 'preparación TOPIK'],
    metaTitle: 'TOPIK II niveles 3 y 4: cómo alcanzarlos',
    metaDescription:
      'Qué separa el nivel 3 del nivel 4, qué evalúa cada sección y una estrategia de estudio pensada para hispanohablantes.',
    date: '2026-05-30',
    readTime: 8,
    body: `
<p>El TOPIK II es el examen para niveles intermedios y avanzados de coreano (niveles 3 al 6). Aprobar con nivel 3 o 4 abre puertas reales en Corea: visa de trabajo E-7, acceso a universidades de pregrado, y credibilidad profesional en empresas coreanas. Esta guía te explica qué se evalúa y cómo estudiar.</p>

<h2>¿Cuál es la diferencia entre nivel 3 y nivel 4?</h2>
<table>
  <thead><tr><th>Aspecto</th><th>Nivel 3</th><th>Nivel 4</th></tr></thead>
  <tbody>
    <tr><td>Vocabulario</td><td>~3.000–4.000 palabras</td><td>~5.000–6.000 palabras</td></tr>
    <tr><td>Contextos</td><td>Vida cotidiana, conversación social, temas básicos de actualidad</td><td>Temas abstractos, trabajo, medios, noticias, argumentación</td></tr>
    <tr><td>Gramática</td><td>Estructuras intermedias: -는데, -기 때문에, -어서/아서, -면서</td><td>Estructuras avanzadas: -는 반면에, -(으)ㄹ수록, -고 보니, pasiva/causativa</td></tr>
    <tr><td>Writing</td><td>Puede describir situaciones y expresar opiniones simples</td><td>Puede escribir ensayos con argumento estructurado y vocabulario formal</td></tr>
    <tr><td>CEFR equivalente</td><td>B1 (aproximado)</td><td>B2 (aproximado)</td></tr>
    <tr><td>Puntaje mínimo</td><td>120/300 (en TOPIK II)</td><td>150/300 (en TOPIK II)</td></tr>
  </tbody>
</table>

<h2>Estructura del TOPIK II</h2>
<p>El TOPIK II tiene dos sesiones:</p>
<ul>
  <li><strong>Sesión 1 — Lectura (읽기)</strong>: 50 preguntas de opción múltiple en 70 minutos. Evalúa comprensión de textos escritos de complejidad creciente.</li>
  <li><strong>Sesión 2 — Audición (듣기) + Escritura (쓰기)</strong>: 50 preguntas de audición (60 min) + 4 preguntas de escritura (50 min). La escritura incluye preguntas cortas de completar y un ensayo largo de 200–300 caracteres.</li>
</ul>
<p>El puntaje máximo es 300 (100 por sección). Para nivel 3: mínimo 120 total. Para nivel 4: mínimo 150 total.</p>

<h2>Las secciones más difíciles para hispanohablantes</h2>
<ul>
  <li><strong>Escritura — el ensayo largo</strong>: escribir 200–300 caracteres en coreano con argumento estructurado es el mayor reto. Se evalúa contenido, organización, vocabulario y gramática. Muchos hispanohablantes dominan la gramática oral pero no la escritura formal en hangeul.</li>
  <li><strong>Audición — velocidad y contexto</strong>: los diálogos del TOPIK II son más largos y más naturales que los del TOPIK I. Hay contextos de trabajo, noticias, y conferencias que requieren vocabulario específico.</li>
  <li><strong>Vocabulario de Hanja (caracteres chinos)</strong>: el coreano formal usa mucho vocabulario de origen chino (한자어 hanja-eo). Palabras como 경제 (economía), 환경 (ambiente), 교육 (educación) son esenciales para nivel 3–4.</li>
</ul>

<h2>Plan de estudio para alcanzar nivel 3 (desde TOPIK I nivel 2)</h2>
<table>
  <thead><tr><th>Meses</th><th>Foco</th><th>Recursos</th></tr></thead>
  <tbody>
    <tr><td>1–2</td><td>Vocabulario de Hanja básico (500 palabras), gramática intermedia (-는데, -기 위해)</td><td>Topik One app, Anki con vocabulario TOPIK II</td></tr>
    <tr><td>3–4</td><td>Lectura de textos auténticos cortos (noticias fáciles, textos de manual)</td><td>News in Korean (beginner), 세종학당 materiales B1</td></tr>
    <tr><td>5–6</td><td>Simulacros TOPIK II sección Lectura, práctica de escritura corta (빈칸 채우기)</td><td>Exámenes pasados de TOPIK II (disponibles en topik.go.kr)</td></tr>
    <tr><td>7–8</td><td>Ensayo largo: estructura, conectores formales, párrafos de inicio/cierre</td><td>Tutorías guiadas con corrección de escritura</td></tr>
    <tr><td>9–10</td><td>Simulacros completos con tiempo real, audición intensiva</td><td>YouTube TOPIK prep channels coreanos, clases de conversación formal</td></tr>
  </tbody>
</table>

<h2>Estructura del ensayo TOPIK II (쓰기 4번)</h2>
<p>El ensayo largo de escritura tiene un tema dado y pide un texto de 200–300 caracteres con posición y argumentos. La estructura recomendada:</p>
<ol>
  <li><strong>Introducción</strong> (2–3 oraciones): presenta el tema y tu posición. "최근 ___이/가 중요한 문제로 떠오르고 있다. 나는 ___ 라고 생각한다."</li>
  <li><strong>Argumento 1</strong> (3–4 oraciones): primer punto con ejemplo o razón.</li>
  <li><strong>Argumento 2</strong> (3–4 oraciones): segundo punto con evidencia o contraste.</li>
  <li><strong>Conclusión</strong> (2 oraciones): reafirma la posición. "따라서 ___이/가 필요하다고 생각한다."</li>
</ol>

<h2>WeLearn y el TOPIK II</h2>
<p>Preparamos estudiantes para el TOPIK II nivel 3 y 4 con simulacros, corrección de escritura y práctica de audición. Si ya tienes TOPIK I nivel 2 y quieres avanzar, la clase de diagnóstico te dice exactamente qué brecha hay que cerrar. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20prepararme%20para%20el%20TOPIK%20II%20nivel%203%20o%204.%20%C2%BFTienen%20preparaci%C3%B3n%20especializada%3F" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/topik-ii-como-subir-de-nivel">TOPIK II: cómo pasar del nivel 2 al nivel 4</a> y <a href="/blog/topik-i-preparacion-guia-para-principiantes">TOPIK I: guía para principiantes</a>.</p>
    `,
  },
  // ── ARTICLE 85 ──────────────────────────────────────────────────────────
  {
    slug: 'ielts-de-banda-6-a-banda-7-que-cambia',
    title: 'IELTS de banda 6 a banda 7: qué cambia y cómo cruzar esa barrera',
    description: 'La diferencia entre banda 6 y banda 7 en el IELTS es más estratégica que lingüística. Esta guía explica exactamente qué cambia por módulo y cómo lograrlo.',
    category: 'IELTS',
    tags: ['IELTS banda 7', 'de banda 6 a 7 IELTS', 'mejorar IELTS', 'IELTS preparación avanzada'],
    metaTitle: 'IELTS de banda 6 a banda 7: qué cambia de verdad',
    metaDescription:
      'El salto de 6 a 7 es más estratégico que lingüístico. Qué cambia en cada módulo y qué hay que hacer distinto para cruzarlo.',
    date: '2026-05-30',
    readTime: 8,
    body: `
<p>Banda 6 en el IELTS está bien. Es competente, es suficiente para muchos programas. Pero muchas universidades, colegiaturas de posgrado y procesos de migración piden banda 7 — y la distancia entre 6 y 7 es de las más frustrantes de cruzar. No porque el idioma sea tan diferente, sino porque lo que se evalúa cambia de forma sutil.</p>

<h2>Por qué banda 6 → 7 es diferente a 5 → 6</h2>
<p>De banda 5 a 6, el progreso es fundamentalmente de cantidad: más vocabulario, menos errores gramaticales, mejor comprensión general. De banda 6 a 7, el progreso es de calidad y precisión: el examinador ya sabe que puedes comunicarte. Ahora evalúa si lo haces con <em>rango, sofisticación y consistencia</em>.</p>

<h2>Reading: de 6 a 7</h2>
<p>En banda 6, el estudiante entiende las ideas principales pero comete errores en preguntas de detalle o inferencia.</p>
<ul>
  <li><strong>Error típico de banda 6</strong>: confundir True/False/NG; elegir la respuesta "más cercana" en vez de la exacta; perder tiempo en textos difíciles sin gestionar el tiempo.</li>
  <li><strong>Cómo llegar a 7</strong>: practicar con textos de nivel C1 (Scientific American, The Economist). Trabajar la localización de información por párrafo antes de leer las preguntas. Distinguir entre paráfrasis exacta y paráfrasis aproximada.</li>
</ul>
<p>Para banda 7 en Reading necesitas aproximadamente 35–37 respuestas correctas de 40. Para banda 6, 29–32.</p>

<h2>Listening: de 6 a 7</h2>
<p>Banda 6 en Listening generalmente equivale a 23–25 respuestas correctas de 40. Banda 7 requiere 30+.</p>
<ul>
  <li><strong>Error típico de banda 6</strong>: perder preguntas por distracción (el hablante dice algo antes de la respuesta y el estudiante lo escribe sin esperar); errores de ortografía que anulan la respuesta; no anticipar la respuesta antes de escuchar.</li>
  <li><strong>Cómo llegar a 7</strong>: practicar con audios de Sección 4 (monólogos académicos) todos los días. Leer las preguntas completas antes de cada sección. Practicar spelling de palabras técnicas en inglés.</li>
</ul>

<h2>Writing: de 6 a 7 (el cambio más difícil)</h2>
<p>En Writing, la diferencia entre 6 y 7 está en dos criterios: Lexical Resource y Grammatical Range & Accuracy.</p>
<table>
  <thead><tr><th>Criterio</th><th>Banda 6</th><th>Banda 7</th></tr></thead>
  <tbody>
    <tr><td>Lexical Resource</td><td>Vocabulario adecuado con algunos errores. Poca variación de sinónimos.</td><td>Rango amplio de vocabulario, uso sofisticado, colocaciones naturales, errores ocasionales.</td></tr>
    <tr><td>Grammar</td><td>Mezcla de estructuras simples y complejas. Errores que a veces afectan la comunicación.</td><td>Variedad de estructuras complejas usadas con precisión. Errores no afectan la comunicación.</td></tr>
    <tr><td>Task Achievement (T2)</td><td>La posición es clara pero el desarrollo no siempre es consistente.</td><td>Posición clara y consistente, bien apoyada con ejemplos y argumentos.</td></tr>
  </tbody>
</table>
<p><strong>Lo que más sube el Writing de 6 a 7</strong>: (1) eliminar errores de concordancia verbal y artículos. (2) Introducir estructuras de cláusula relativa, condicionales mixtas, y subjuntivo. (3) Usar colocaciones en vez de palabras simples ("conduct research" en vez de "do research"; "address an issue" en vez de "talk about a problem").</p>

<h2>Speaking: de 6 a 7</h2>
<ul>
  <li><strong>En banda 6</strong>: el estudiante se comunica efectivamente pero con pausas notables, errores gramaticales frecuentes y vocabulario limitado bajo presión.</li>
  <li><strong>En banda 7</strong>: habla con fluidez, extiende sus ideas naturalmente, usa vocabulario sofisticado (aunque con errores ocasionales), y estructura sus respuestas de forma coherente.</li>
  <li><strong>El cambio más rápido</strong>: practicar "extending answers." Si el examinador pregunta "Do you prefer cities or the countryside?", la respuesta de banda 6 es "I prefer cities because they have more opportunities." La de banda 7 desarrolla la idea con ejemplos, matices y una perspectiva más elaborada.</li>
</ul>

<h2>Estrategia de 8 semanas para banda 7</h2>
<table>
  <thead><tr><th>Semanas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td>1–2</td><td>Diagnóstico: haz un examen completo bajo condiciones reales. Identifica tu banda actual por módulo. Prioriza el módulo más débil.</td></tr>
    <tr><td>3–4</td><td>Writing: escribe 1 Task 1 y 1 Task 2 por día. Pide corrección detallada de un tutor que conozca los criterios IELTS.</td></tr>
    <tr><td>5–6</td><td>Reading + Listening: 2 simulacros por semana. Analiza cada error: ¿fue de comprensión o de estrategia?</td></tr>
    <tr><td>7–8</td><td>Speaking: grabaciones diarias. 1 simulacro semanal con tutor. Foco en extender respuestas y conectores de discurso.</td></tr>
  </tbody>
</table>

<h2>WeLearn y el salto a banda 7</h2>
<p>Preparamos a candidatos que ya tienen banda 6 y necesitan llegar a 7 (o 7.5) con un plan específico por módulo. No es el mismo programa que para alguien en banda 5 — el enfoque es diferente. <a href="https://wa.me/573005004253?text=Hola%2C%20tengo%20IELTS%20banda%206%20y%20necesito%20llegar%20a%207.%20%C2%BFTienen%20preparaci%C3%B3n%20especializada%3F" target="_blank" rel="noopener noreferrer">Cuéntanos tu situación por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/ielts-bandas-0-9-que-significa-cada-puntaje">Bandas IELTS 0–9: qué significa cada puntaje</a> y <a href="/blog/ielts-writing-task-2-guia-completa-para-principiantes">IELTS Writing Task 2: guía completa</a>.</p>
    `,
  },

  // ── ARTICLE 86 ──────────────────────────────────────────────────────────
  {
    slug: 'ingles-tecnico-para-programadores-y-desarrolladores',
    title: 'Inglés técnico para programadores: vocabulario, documentación y reuniones en inglés',
    description: 'Guía de inglés técnico para desarrolladores de software colombianos: vocabulario de programación, cómo leer documentación, reuniones en inglés y entrevistas técnicas.',
    category: 'Inglés',
    tags: ['inglés programadores', 'inglés técnico desarrollo', 'documentación inglés', 'inglés TI'],
    metaTitle: 'Inglés técnico para programadores y desarrolladores',
    metaDescription:
      'Vocabulario de programación, cómo leer documentación sin traducir, reuniones en inglés y qué esperar de una entrevista técnica.',
    date: '2026-05-31',
    readTime: 8,
    body: `
<p>La industria del software en Colombia está más globalizada que nunca. Los equipos son remotos e internacionales, la documentación es en inglés, las entrevistas técnicas son en inglés, y las reuniones de daily standups a veces también. Esta guía es para el desarrollador que ya puede comunicarse en inglés pero quiere sonar natural en contexto técnico.</p>

<h2>El inglés técnico: qué es diferente</h2>
<p>El inglés de programación no es simplemente inglés + terminología técnica. Tiene sus propias convenciones:</p>
<ul>
  <li><strong>Verbos de acción para código</strong>: "implement," "refactor," "debug," "deploy," "migrate," "scaffold," "parse," "serialize."</li>
  <li><strong>Voz pasiva frecuente</strong>: "The function is called when...", "The data is passed to...", "The error is thrown if..."</li>
  <li><strong>Formas comprimidas</strong>: "PR" (pull request), "CI/CD," "async/await," "CRUD," "API endpoint," "middleware."</li>
</ul>

<h2>Vocabulario esencial por contexto</h2>
<p><strong>En code review / pull requests:</strong></p>
<ul>
  <li>"This could be simplified by..." / "Consider extracting this into a separate function."</li>
  <li>"LGTM" (Looks Good To Me) / "Nit: [pequeño detalle no bloqueante]"</li>
  <li>"Can you add a test for this edge case?" / "This might cause a race condition."</li>
  <li>"I'd suggest renaming this variable to be more descriptive."</li>
</ul>

<p><strong>En reuniones de sprint / daily standup:</strong></p>
<ul>
  <li>"Yesterday I worked on / finished / started..." (pasado simple, no perfecto)</li>
  <li>"Today I'm going to / planning to / working on..."</li>
  <li>"I'm blocked by..." / "I need help with..."</li>
  <li>"Let's take this offline" (hablar después, fuera de la reunión)</li>
  <li>"I'll loop you in" (te incluiré en la comunicación)</li>
  <li>"Can we sync on this later?" (reunirnos brevemente sobre este tema)</li>
</ul>

<p><strong>En comunicación de incidentes:</strong></p>
<ul>
  <li>"We're seeing elevated error rates on [service]."</li>
  <li>"The root cause was a misconfigured environment variable."</li>
  <li>"We've rolled back to the previous version."</li>
  <li>"The postmortem will be shared by [date]."</li>
</ul>

<h2>Cómo leer documentación técnica en inglés más rápido</h2>
<p>Los desarrolladores pasan una cantidad enorme de tiempo leyendo docs. Estas estrategias ayudan:</p>
<ul>
  <li><strong>Estructura de las docs</strong>: la mayoría sigue: Overview → Getting Started → Guides → API Reference → Examples. Ve directo a la sección que necesitas — no leas lineal.</li>
  <li><strong>Patrones de lenguaje común</strong>: "Returns X if Y", "Throws an exception when...", "Deprecated in favor of...", "This method is available since version..."</li>
  <li><strong>Notas de tono</strong>: "Note:", "Warning:", "Deprecated:", "Since:" son marcadores de información crítica — búscalos primero.</li>
</ul>

<h2>La entrevista técnica en inglés</h2>
<p>Las entrevistas técnicas en inglés para empresas internacionales (FAANG, startups globales, outsourcing) tienen su propio lenguaje:</p>
<ul>
  <li><strong>Al no entender una pregunta</strong>: "Could you clarify what you mean by [X]?" / "Just to make sure I understand the problem correctly..."</li>
  <li><strong>Al pensar en voz alta (obligatorio en coding interviews)</strong>: "My initial approach would be to use a hash map..." / "The brute force solution would be O(n²), but we can optimize by..."</li>
  <li><strong>Al encontrar un bug</strong>: "I think the issue is here — let me trace through the logic." / "This case isn't handled — let me add a check for..."</li>
  <li><strong>Al presentar complejidad</strong>: "The time complexity of this approach is O(n log n) because..." / "Space complexity is O(n)."</li>
</ul>

<h2>Nivel de inglés recomendado para diferentes contextos tech</h2>
<table>
  <thead><tr><th>Contexto</th><th>Nivel mínimo recomendado</th></tr></thead>
  <tbody>
    <tr><td>Leer documentación y código en inglés</td><td>B1 (leer) — no requiere producción oral</td></tr>
    <tr><td>Equipo remoto con comunicación por Slack/email</td><td>B2 (escritura fluida)</td></tr>
    <tr><td>Daily standups y reuniones de equipo</td><td>B2 (conversación funcional)</td></tr>
    <tr><td>Presentar propuestas técnicas, liderar reuniones</td><td>C1</td></tr>
    <tr><td>Entrevistas técnicas para empresas top globales (FAANG)</td><td>C1 (hablar bajo presión con precisión)</td></tr>
  </tbody>
</table>

<h2>WeLearn e inglés para desarrolladores</h2>
<p>Si eres desarrollador y quieres preparar el inglés para un rol internacional, nuestras clases con tutor se adaptan a tu industria. Practicamos situaciones reales: dailys, code review, entrevistas técnicas. <a href="https://wa.me/573005004253?text=Hola%2C%20soy%20desarrollador%20y%20necesito%20mejorar%20mi%20ingl%C3%A9s%20t%C3%A9cnico%20para%20trabajar%20con%20equipos%20internacionales.%20%C2%BFTienen%20clases%3F" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/ingles-para-entrevistas-de-trabajo-en-multinacionales">Inglés para entrevistas en multinacionales</a> y <a href="/blog/ingles-b2-c1-para-trabajo-remoto-global">Inglés B2–C1 para trabajo remoto global</a>.</p>
    `,
  },

  // ── ARTICLE 87 ──────────────────────────────────────────────────────────
  {
    slug: 'migrar-a-portugal-nivel-ingles-o-portugues-requisitos',
    title: 'Migrar a Portugal: ¿necesitas inglés, portugués o ambos? Guía para colombianos 2026',
    description: 'Todo sobre los requisitos de idioma para migrar a Portugal desde Colombia: visas, nivel de portugués o inglés, el CIPLE y cómo prepararte.',
    category: 'Migración',
    tags: ['migrar a Portugal', 'portugués Portugal', 'visa Portugal colombianos', 'CIPLE Portugal'],
    metaTitle: 'Migrar a Portugal: ¿inglés, portugués o los dos?',
    metaDescription:
      'Requisitos de idioma por tipo de visa para colombianos, qué es el CIPLE, qué nivel piden de verdad y cómo prepararlo.',
    date: '2026-05-31',
    readTime: 8,
    body: `
<p>Portugal se ha convertido en uno de los destinos de migración más populares para colombianos en los últimos años: calidad de vida, puerta de entrada a la UE, comunidad hispanohablante grande, y un proceso de migración relativamente accesible comparado con otros países europeos. El idioma — portugués, inglés, o los dos — es una pregunta que surge siempre.</p>

<h2>¿Qué idioma necesitas para migrar a Portugal?</h2>
<p>La respuesta corta: para <em>vivir y trabajar</em> en Portugal, el portugués es el idioma de la vida cotidiana, la burocracia y el mercado laboral local. El inglés ayuda mucho en sectores específicos (tecnología, turismo, multinacionales), pero no reemplaza al portugués para la integración real.</p>
<p>Para los <em>trámites de visa y residencia</em>: los documentos de SEF (actualmente AIMA — Agência para a Integração, Migrações e Asilo) están en portugués. El nivel mínimo de portugués se pide para la residencia permanente y la ciudadanía, no para la visa inicial.</p>

<h2>Visas más relevantes para colombianos</h2>
<table>
  <thead><tr><th>Visa</th><th>Idioma requerido</th><th>Descripción</th></tr></thead>
  <tbody>
    <tr><td>Visto D7 (residencia pasiva / nómada)</td><td>Ninguno formal</td><td>Para personas con ingresos pasivos, jubilados o nómadas digitales. Sin requisito de idioma para la visa.</td></tr>
    <tr><td>Visto D8 (nómada digital)</td><td>Ninguno formal</td><td>Para empleados remotos de empresa extranjera. Sin requisito de idioma para la visa.</td></tr>
    <tr><td>Visto D2 (emprendedor / autónomo)</td><td>Ninguno formal para la visa</td><td>Para emprendedores o freelancers que ofrecen servicios. La realidad del negocio pide portugués.</td></tr>
    <tr><td>Autorización de residencia (renovación)</td><td>Portugués A2 recomendado</td><td>Para renovar la residencia y después acceder a residencia permanente.</td></tr>
    <tr><td>Residencia permanente (AR permanente)</td><td>CIPLE A2 (examen oficial)</td><td>Para solicitar residencia permanente, se exige demostrar A2 de portugués.</td></tr>
    <tr><td>Ciudadanía portuguesa</td><td>CIPLE A2 mínimo</td><td>Para la naturalización, se requiere A2 demostrado con examen oficial.</td></tr>
  </tbody>
</table>

<h2>¿Qué es el CIPLE?</h2>
<p>El <strong>CIPLE (Certificado Inicial de Português Língua Estrangeira)</strong> es el examen oficial de A2 en portugués europeo, administrado por la Universidad de Lisboa. Es el examen mínimo que Portugal acepta para residencia permanente y ciudadanía.</p>
<ul>
  <li>Evalúa: comprensión oral, comprensión escrita, producción escrita e interacción oral.</li>
  <li>Duración aproximada: 2–3 horas.</li>
  <li>Puntaje mínimo para aprobar: 55% en el total.</li>
  <li>Centros de examen: Lisboa, Oporto, Coimbra. Desde Colombia deberías coordinarlo si aún no estás en Portugal.</li>
</ul>

<h2>¿Qué nivel de portugués necesitas para trabajar en Portugal?</h2>
<table>
  <thead><tr><th>Sector</th><th>Nivel portugués</th><th>Inglés necesario</th></tr></thead>
  <tbody>
    <tr><td>Tecnología (empresas internacionales en Lisboa)</td><td>A2–B1 (para vida cotidiana)</td><td>B2–C1 (entorno de trabajo)</td></tr>
    <tr><td>Turismo / Hostelería</td><td>B1 mínimo</td><td>B1 (clientes internacionales)</td></tr>
    <tr><td>Administración y oficinas locales</td><td>B2</td><td>Varía</td></tr>
    <tr><td>Salud</td><td>C1 + homologación de título</td><td>Varía</td></tr>
    <tr><td>Construcción e industria</td><td>B1</td><td>No siempre requerido</td></tr>
  </tbody>
</table>

<h2>Lisboa como hub tech: el inglés en la práctica</h2>
<p>Lisboa tiene uno de los ecosistemas tecnológicos más dinámicos de Europa. Empresas como Farfetch, Talkdesk, Feedzai, y cientos de startups internacionales tienen base en Lisboa. En estos entornos, el idioma interno de trabajo es a menudo el inglés — incluso los equipos con mayoría de portugueses muchas veces hacen reuniones en inglés.</p>
<p>Sin embargo, fuera del trabajo — con el casero, en el hospital, con los vecinos, en la escuela de los hijos — el portugués es indispensable.</p>

<h2>Ruta recomendada para colombianos</h2>
<ol>
  <li><strong>Antes de salir</strong>: aprender portugués hasta A2 real (no solo memorizado para el CIPLE, sino funcional). 4–6 meses con clases 2–3 veces por semana.</li>
  <li><strong>Llegando</strong>: inscribirse en clases de integración (algunas gratuitas a través de IEFP) y practicar portugués con los vecinos.</li>
  <li><strong>A los 2–3 años</strong>: presentar el CIPLE oficial para la residencia permanente. Con A2 real, el examen es manejable.</li>
  <li><strong>Ciudadanía</strong>: 5 años de residencia legal + CIPLE A2 = elegible para ciudadanía portuguesa (y con ella, pasaporte UE).</li>
</ol>

<h2>WeLearn y el portugués para Portugal</h2>
<p>Enseñamos portugués europeo con enfoque práctico desde el día 1 — pronunciación, vocabulario de burocracia, frases cotidianas. Si tu meta es Portugal, el programa es distinto al de Brasil. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20portugu%C3%A9s%20europeo%20para%20migrar%20a%20Portugal.%20%C2%BFTienen%20preparaci%C3%B3n%20especializada%3F" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>.</p>
<p>Lee también: <a href="/blog/portugues-brasil-vs-portugal-diferencias-para-aprender">Portugués de Brasil vs Portugal: diferencias para estudiantes</a> y <a href="/blog/celpe-bras-que-es-como-prepararse">Celpe-Bras: guía completa</a>.</p>
    `,
  },

  // ── ARTICLE 88 ──────────────────────────────────────────────────────────
  {
    slug: 'coreano-pronunciacion-batchim-consonantes-finales',
    title: 'Pronunciación coreana: batchim (consonantes finales) explicado para hispanohablantes',
    description: 'Guía completa del batchim en coreano: qué es, cómo se pronuncia cada uno, reglas de enlace (liaison) y por qué es tan importante para sonar natural.',
    category: 'Coreano',
    tags: ['batchim coreano', 'pronunciación coreana', 'consonantes finales coreano', 'fonética coreana'],
    metaTitle: 'Batchim: las consonantes finales del coreano',
    metaDescription:
      'Qué es el batchim, cómo se pronuncia cada uno, las reglas de enlace y por qué es lo que más delata a un hispanohablante.',
    date: '2026-05-31',
    readTime: 7,
    body: `
<p>El batchim (받침) es uno de los aspectos de la pronunciación coreana que más confunde a los principiantes. Si alguna vez has escrito una sílaba coreana y no supiste cómo pronunciar la consonante final — o escuchaste una palabra y no reconociste lo que acabas de aprender — el batchim es la clave.</p>

<h2>¿Qué es el batchim?</h2>
<p>En coreano, una sílaba puede terminar en una consonante — esa consonante se llama batchim (literalmente "base" o "soporte"). No todos los idiomas tienen esto: el español y el portugués tienen consonantes finales, pero en coreano las reglas de cómo se pronuncian son específicas y difieren del hangul escrito.</p>
<p>Ejemplo: 학교 (hakgyo = escuela). La sílaba 학 termina en ㄱ. Pero en la pronunciación, ese ㄱ final no suena como "k" vibrante — suena cerrado, sin explosión de aire.</p>

<h2>Los 7 sonidos de batchim</h2>
<p>Aunque hay muchas consonantes posibles en posición final, el coreano solo produce <strong>7 sonidos distintos</strong> en posición de batchim:</p>
<table>
  <thead><tr><th>Sonido</th><th>Consonantes que lo producen</th><th>Descripción</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>ㄱ (k cerrado)</td><td>ㄱ, ㄲ, ㅋ</td><td>Oclusión velar sin explosión. La boca se cierra en la posición de "k" pero el aire no sale.</td><td>국 (guk = sopa), 먹 (meok = comer)</td></tr>
    <tr><td>ㄴ (n)</td><td>ㄴ</td><td>Nasal dental, similar al español "n" antes de consonante.</td><td>산 (san = montaña), 한 (han = uno)</td></tr>
    <tr><td>ㄷ (t cerrado)</td><td>ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ</td><td>Oclusión dental sin explosión. La lengua toca los dientes pero el aire no sale.</td><td>옷 (ot = ropa), 있 (it = hay)</td></tr>
    <tr><td>ㄹ (l/r)</td><td>ㄹ</td><td>Lateral alveolar, similar al "l" del español en posición final.</td><td>말 (mal = caballo), 일 (il = trabajo)</td></tr>
    <tr><td>ㅁ (m)</td><td>ㅁ</td><td>Nasal bilabial, igual que la "m" del español.</td><td>밥 (bap = arroz), 음 (eum = música)</td></tr>
    <tr><td>ㅂ (p cerrado)</td><td>ㅂ, ㅍ</td><td>Oclusión bilabial sin explosión. Los labios se cierran como para "p" pero el aire no sale.</td><td>입 (ip = boca), 앞 (ap = adelante)</td></tr>
    <tr><td>ㅇ (ng)</td><td>ㅇ</td><td>Nasal velar, como la "n" de "manga" en español.</td><td>방 (bang = habitación), 영 (yeong = joven)</td></tr>
  </tbody>
</table>

<h2>Las reglas de enlace (연음, yeoneun)</h2>
<p>Cuando una sílaba termina en batchim y la siguiente sílaba empieza con ㅇ (que es muda en posición inicial), el batchim "salta" a la siguiente sílaba:</p>
<ul>
  <li>먹어 → 머거 (meokeo → meogeo): el ㄱ de 먹 salta a 어.</li>
  <li>입어 → 이버 (ibeo → ibeo): el ㅂ de 입 salta a 어.</li>
</ul>
<p>Este enlace es obligatorio en el habla natural. Si no lo haces, suenas entrecortado y artificial.</p>

<h2>Otras reglas importantes de pronunciación del batchim</h2>
<ul>
  <li><strong>Nasalización</strong>: cuando ㄱ, ㄷ, ㅂ van seguidos de ㄴ o ㅁ, se nasalizan: 국물 (gukmul) → 궁물 (gungmul).</li>
  <li><strong>ㅎ silencioso</strong>: cuando ㅎ está en posición de batchim entre vocales, muchas veces desaparece en el habla natural.</li>
  <li><strong>Doble batchim</strong>: algunas sílabas tienen dos consonantes como batchim (ㄳ, ㄵ, ㄺ, etc.). En ese caso, solo se pronuncia una — hay reglas para cuál.</li>
</ul>

<h2>Por qué el batchim es importante para hispanohablantes</h2>
<p>En español, las consonantes finales siempre tienen algo de aire o vibración al salir. En coreano, los batchim oclusivos (ㄱ, ㄷ, ㅂ) son <em>sin explosión</em>. Si pronuncias "국" con una "k" española, suena como un acento extranjero muy marcado. Aprender a cerrar la posición sin soltar el aire es el ejercicio más importante de pronunciación para hispanohablantes.</p>

<h2>Ejercicio práctico</h2>
<p>Para el batchim ㄱ (k cerrado): di "pak" en español. Ahora hazlo de nuevo, pero no abras la boca al final — detén el aire con la posición de la "k" sin soltarlo. Eso es el batchim ㄱ. Practica con: 학 (hak), 국 (guk), 먹 (meok), 각 (gak).</p>

<h2>WeLearn y la pronunciación coreana</h2>
<p>La pronunciación es uno de los pilares del método WeLearn para coreano. En las primeras clases cubrimos hangul, batchim y las reglas de enlace con práctica intensiva de pronunciación. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20coreano%20desde%20cero%20y%20pronunciar%20bien%20desde%20el%20principio.%20%C2%BFC%C3%B3mo%20funciona%20WeLearn%3F" target="_blank" rel="noopener noreferrer">Primera clase de diagnóstico de pago</a>.</p>
<p>Lee también: <a href="/blog/hangul-aprender-en-una-semana-guia-completa">Hangul en 1 semana: guía definitiva para hispanohablantes</a> y <a href="/blog/aprender-coreano-desde-cero-guia-colombia">Aprender coreano desde cero: guía completa</a>.</p>
    `,
  },

  // ── ARTICLE 89 ──────────────────────────────────────────────────────────
  {
    slug: 'toefl-reading-preguntas-inferencia-y-detalle',
    title: 'TOEFL Reading 2026: inferencia, detalle y vocabulario',
    description: 'Practica inferencia, detalle, propósito y vocabulario dentro de las tareas vigentes del TOEFL Reading 2026, con ejemplos y estrategia.',
    category: 'TOEFL',
    tags: ['TOEFL Reading', 'inferencia TOEFL', 'preguntas TOEFL Reading', 'puntaje TOEFL'],
    metaTitle: 'TOEFL Reading 2026: inferencia y vocabulario',
    metaDescription:
      'Cómo practicar inferencia, detalle, propósito y vocabulario dentro de las tareas vigentes del TOEFL Reading 2026.',
    date: '2026-05-31',
    updatedDate: '2026-08-21',
    readTime: 8,
    body: `
<p><strong>Revisión editorial del 21 de agosto de 2026.</strong> Esta guía refleja el TOEFL iBT vigente desde el 21 de enero de 2026. Reading combina <strong>Complete the Words</strong>, <strong>Read in Daily Life</strong> y <strong>Read an Academic Passage</strong>; además, se adapta por módulos. Las etiquetas inferencia, detalle o vocabulario describen habilidades útiles dentro de esas tareas, no diez familias oficiales del examen actual.</p>

<h2>Cómo encajan estas habilidades en Reading 2026</h2>
<ul>
  <li><strong>Complete the Words</strong>: usa gramática, morfología y sentido global para reconstruir letras faltantes distribuidas en un texto.</li>
  <li><strong>Read in Daily Life</strong>: localiza propósito, condiciones y detalles en avisos, mensajes y textos funcionales.</li>
  <li><strong>Read an Academic Passage</strong>: relaciona ideas, reconoce evidencia, interpreta vocabulario en contexto y formula inferencias prudentes.</li>
</ul>
<p>ETS publica una estructura base de 50 ítems y 30 minutos. Al ser adaptativa, la experiencia puede variar; por eso no conviene imponer la antigua regla de dos pasajes ni repartir el reloj como si todas las preguntas pesaran igual.</p>

<h2>Detalle explícito</h2>
<p>Pregunta: "According to paragraph X, which of the following is true about Y?"</p>
<p>Estrategia: localiza el párrafo, escanea por palabras clave relacionadas con la pregunta. La respuesta siempre está literalmente en el texto — no hay inferencia.</p>
<p>Error típico: elegir la respuesta que "parece" correcta por conocimiento general en vez de buscar en el texto.</p>

<h2>Inferencia</h2>
<p>Pregunta: "What can be inferred from paragraph X about Y?" / "The author implies that..."</p>
<p>Estrategia: la respuesta NO está literalmente en el texto. Es una conclusión lógica que se puede sacar de lo que el texto dice. La inferencia válida:</p>
<ul>
  <li>Es la única conclusión posible dado lo que el texto dice.</li>
  <li>No va más allá de lo que el texto afirma (no es especulación).</li>
</ul>
<p><strong>Ejemplo:</strong> Si el texto dice "Species A disappeared from the fossil record approximately 65 million years ago, the same time as the major asteroid impact," la inferencia válida es que "A's extinction may be related to the asteroid impact" — NO que "A was definitely killed by the asteroid" (eso es más de lo que el texto dice).</p>
<p>Busca palabras de probabilidad en las opciones: "likely," "probably," "may have" → más probable que sea correcto. "Definitely," "always," "never" → probablemente incorrecto (el texto raramente dice absolutos).</p>

<h2>Vocabulario en contexto</h2>
<p>Pregunta: "The word [X] in paragraph Y is closest in meaning to..."</p>
<p>Estrategia: NO uses el significado que conoces de la palabra fuera de contexto. Lee la oración completa y las 1–2 oraciones alrededor. Pregúntate: "¿Qué idea está tratando de expresar el autor en este punto?"</p>
<p><strong>Ejemplo:</strong> La palabra "acute" en "the economic situation became acute in 2008" no significa "agudo" (en el sentido de ángulo) sino "grave/serio." El contexto te dice que la situación económica empeoró.</p>
<p>Truco: reemplaza la palabra del texto con cada opción. La que encaja mejor en el sentido de la oración es la respuesta.</p>

<h2>Referencia</h2>
<p>Pregunta: "The word 'they' in paragraph X refers to..."</p>
<p>Estrategia: encuentra el pronombre en el texto. Busca el sustantivo plural más reciente antes del pronombre que tenga sentido gramatical y lógico. Reemplaza el pronombre con la opción y lee la oración completa.</p>
<p>Error típico: elegir el sustantivo más cercano al pronombre cuando el más cercano no tiene sentido lógico.</p>

<h2>Propósito</h2>
<p>Pregunta: "Why does the author mention [X] in paragraph Y?"</p>
<p>Estrategia: el autor menciona algo por una razón: dar ejemplo, contrastar, apoyar un argumento, presentar evidencia, introducir una excepción. Lee el párrafo con esta pregunta: "¿Por qué incluyó el autor este dato aquí?"</p>

<h2>Gestión del tiempo en el formato adaptativo</h2>
<p>Usa el contador del módulo y toma decisiones según la tarea:</p>
<ul>
  <li>En Complete the Words, lee primero la oración completa y evita resolver cada fragmento de forma aislada.</li>
  <li>En Daily Life, identifica remitente, propósito, fecha y condiciones antes de entrar en los detalles.</li>
  <li>En Academic Passage, vuelve al fragmento que sostiene la respuesta; no releas todo el texto por cada ítem.</li>
  <li>Si una opción exige una conclusión más fuerte que la evidencia, descártala.</li>
</ul>

<h2>WeLearn y el TOEFL Reading</h2>
<p>En <a href="/practica/toefl/reading">la práctica TOEFL Reading 2026</a> puedes entrenar las tareas vigentes y luego aplicar las mismas habilidades dentro de nuestros <a href="/examenes/toefl">20 simulacros originales</a>. Son recorridos de formato fijo para practicar y comparar intentos; no son pruebas oficiales ni adaptativas.</p>
<p>Lee también: <a href="/blog/toefl-ibt-preparacion-guia-completa">TOEFL iBT: guía completa para colombianos</a> y <a href="/blog/toefl-speaking-integrated-tasks-como-responder">TOEFL Speaking 2026: tareas y práctica</a>.</p>
    `,
  },

  // ── ARTICLE 90 ──────────────────────────────────────────────────────────
  {
    slug: 'aprender-frances-adulto-desde-cero-colombia',
    title: 'Aprender francés siendo adulto desde cero en Colombia: guía realista',
    description: 'Guía honesta para adultos que empiezan francés desde cero en Colombia: tiempo realista, mitos del aprendizaje adulto, recursos y cómo estructurar el estudio.',
    category: 'Francés',
    tags: ['aprender francés adulto', 'francés desde cero Colombia', 'curso francés adultos', 'francés online Colombia'],
    metaTitle: 'Aprender francés de adulto desde cero en Colombia',
    metaDescription:
      'Cuánto se tarda de verdad, qué mitos hay sobre aprender de adulto, qué recursos sirven y cómo ordenar el estudio.',
    date: '2026-05-31',
    readTime: 7,
    body: `
<p>Una de las preguntas más frecuentes que recibimos es: "¿Puedo aprender francés siendo adulto, sin haber estudiado idiomas antes?" La respuesta honesta es sí — pero con matices importantes. Esta guía está para adultos que empiezan desde cero en Colombia y quieren un mapa realista.</p>

<h2>El mito del "período crítico" desmitificado</h2>
<p>Hay un mito muy extendido de que después de cierta edad el cerebro "ya no puede" aprender idiomas. La investigación en lingüística aplicada cuenta una historia más compleja:</p>
<ul>
  <li><strong>Lo que los niños hacen mejor</strong>: adquieren pronunciación sin acento foráneo con mayor facilidad (antes de la pubertad) y aprenden de forma incidental sin esfuerzo consciente.</li>
  <li><strong>Lo que los adultos hacen mejor</strong>: aprenden vocabulario más rápido (tienen más base cognitiva), entienden patrones gramaticales abstractos más fácilmente, y son más estratégicos en su aprendizaje.</li>
  <li><strong>El verdadero obstáculo adulto</strong>: no es el cerebro — es el tiempo disponible, la tolerancia a la frustración, y la tendencia a compararse con el nivel "nativo" en vez de celebrar el progreso real.</li>
</ul>

<h2>Tiempo realista para un adulto colombiano que aprende francés</h2>
<table>
  <thead><tr><th>Nivel</th><th>Horas necesarias</th><th>Con 6 h/semana (2 clases + práctica)</th></tr></thead>
  <tbody>
    <tr><td>A1 (básico funcional)</td><td>80–120 h</td><td>3–4 meses</td></tr>
    <tr><td>A2 (conversación cotidiana)</td><td>160–220 h</td><td>6–8 meses</td></tr>
    <tr><td>B1 (independiente básico)</td><td>300–380 h</td><td>12–15 meses</td></tr>
    <tr><td>B2 (DELF B2, trabajo/universidad)</td><td>550–700 h</td><td>22–28 meses</td></tr>
  </tbody>
</table>
<p>Estas son horas de estudio <em>activo</em>. Ver series en francés sin atención no cuenta. Las clases con tutor y retroalimentación son las más eficientes.</p>

<h2>Los tres primeros meses: qué priorizar</h2>
<p>El error más común de los adultos principiantes es querer entender todo la gramática antes de hablar. La secuencia correcta:</p>
<ol>
  <li><strong>Fonética primero</strong>: el francés tiene sonidos que no existen en español (la "u" ü, la "r" gutural, los sonidos nasales en/an/on). Si no los aprendes desde el inicio, construyes hábitos difíciles de corregir.</li>
  <li><strong>Frases de supervivencia</strong>: saludos, presentaciones, pedir en un restaurante, preguntar precios. Vocabulario de alta frecuencia que puedes usar desde la semana 1.</li>
  <li><strong>Presente + los verbos más frecuentes</strong>: être (ser/estar), avoir (tener), aller (ir), faire (hacer), vouloir (querer), pouvoir (poder). Estos 6 verbos irregulares cubren el 50% de la conversación básica.</li>
</ol>

<h2>Los obstáculos típicos para hispanohablantes en francés</h2>
<ul>
  <li><strong>La pronunciación silent letters</strong>: en francés, muchas letras finales no se pronuncian. "Vous parlez" se pronuncia "voo parlay" — la "s" final de "vous" y la "z" de "parlez" son mudas.</li>
  <li><strong>Los géneros</strong>: como en español, pero con palabras que cambian de género (la mer = el mar, la lune = la luna). No hay lógica perfecta — se aprende con exposición.</li>
  <li><strong>El liaison</strong>: la unión de consonantes al hablar. "Vous avez" se dice "voo zave" — la "s" de "vous" se une a la "a" de "avez."</li>
  <li><strong>El subjuntivo</strong>: más frecuente en francés que en español moderno. "Il faut que tu le saches" (es necesario que lo sepas) — el subjuntivo en cláusulas subordinadas es cotidiano.</li>
</ul>

<h2>Recursos gratuitos para empezar</h2>
<ul>
  <li><strong>RFI Apprendre le français</strong>: noticias en francés con guías de vocabulario. Nivel A2–B2.</li>
  <li><strong>TV5Monde Langue française</strong>: ejercicios interactivos con videos reales. A1–C2.</li>
  <li><strong>Podcast "Coffee Break French"</strong>: muy bien estructurado para principiantes angloparlantes y hispanohablantes. A1–B2.</li>
  <li><strong>Anki + mazo de Français pour débutants</strong>: vocabulario de alta frecuencia con repetición espaciada.</li>
</ul>

<h2>¿Cuándo conviene tener clases con tutor?</h2>
<p>Desde el principio, si el objetivo es llegar a B1 o B2 en menos de 2 años. Las clases con tutor reducen el tiempo total porque un tutor corrige los errores en tiempo real, antes de que se vuelvan hábitos. Aprender solo durante 6 meses y luego buscar clases significa 6 meses de errores consolidados.</p>

<h2>WeLearn y el francés para adultos</h2>
<p>En WeLearn la mayoría de nuestros estudiantes de francés son adultos que empiezan desde cero o desde un nivel muy básico. El programa se adapta al ritmo real de un adulto con trabajo, familia y poco tiempo — pero con las horas correctas. <a href="https://wa.me/573005004253?text=Hola%2C%20soy%20adulto%20y%20quiero%20aprender%20franc%C3%A9s%20desde%20cero.%20%C2%BFC%C3%B3mo%20funciona%20WeLearn%3F" target="_blank" rel="noopener noreferrer">Empieza con una clase de diagnóstico de pago</a>.</p>
<p>Lee también: <a href="/blog/delf-cual-nivel-necesitas-y-para-que-sirve">DELF y DALF: cuál nivel necesitas según tu objetivo</a> y <a href="/blog/cuanto-tiempo-para-aprender-un-idioma-desde-cero">¿Cuánto tiempo se necesita para aprender un idioma desde cero?</a>.</p>
    `,
  },
  // ── Article 91 ───────────────────────────────────────────────────────────────
  {
    slug: 'ielts-listening-sections-3-4-estrategias-avanzadas',
    title: 'IELTS Listening Sections 3 y 4: estrategias para las partes más difíciles',
    description: 'Las secciones 3 y 4 del IELTS Listening son las más exigentes. Aprende las estrategias específicas para sacar banda 7 o más en estas partes académicas.',
    metaTitle: 'IELTS Listening: las secciones 3 y 4, paso a paso',
    metaDescription:
      'Las partes académicas del Listening son las más exigentes. Estrategias específicas para sacar banda 7 o más en las secciones 3 y 4.',
    date: '2026-05-31',
    readTime: 10,
    category: 'IELTS',
    tags: ['IELTS', 'Listening', 'banda 7', 'academic', 'estrategias'],
    body: `
<h2>Por qué las secciones 3 y 4 del IELTS Listening son diferentes</h2>
<p>El IELTS Listening tiene cuatro secciones en orden de dificultad creciente. Las secciones 1 y 2 son conversacionales y cotidianas. Las secciones 3 y 4 son académicas y presentan desafíos específicos que sorprenden a muchos candidatos:</p>
<ul>
  <li><strong>Sección 3</strong>: conversación académica entre 2–4 personas (estudiantes + tutor, discusión de seminario, revisión de proyecto). Más voces, turnos de habla rápidos, opiniones que cambian.</li>
  <li><strong>Sección 4</strong>: monólogo académico — una conferencia universitaria completa sin pausas. Vocabulario especializado, estructura argumentativa, sin repetición.</li>
</ul>
<p>Un candidato que saca banda 6 en secciones 1–2 puede caer a banda 4.5 en la sección 4 si no prepara específicamente estos formatos.</p>

<h2>Sección 3: maneja múltiples voces</h2>
<h3>El problema del turno de habla</h3>
<p>Con 2, 3 o 4 hablantes, el audio cambia de voz rápidamente. El error más común: perder el hilo de quién dice qué y responder con la opinión del hablante equivocado. Las preguntas frecuentemente preguntan sobre "the student's opinion" vs. "the tutor's opinion."</p>

<h3>Estrategia pre-listening para sección 3</h3>
<ol>
  <li>Lee las preguntas e identifica cuántos hablantes hay (el enunciado lo dice).</li>
  <li>Marca con letras los hablantes: A = estudiante, B = tutor, C = otro estudiante.</li>
  <li>Identifica si las preguntas preguntan por el contenido (qué se dice) o por el hablante (quién lo dice).</li>
  <li>Subraya las palabras clave que anticipas escuchar.</li>
</ol>

<h3>Señales de transición entre hablantes</h3>
<p>Los hablantes en IELTS Listening Section 3 usan marcadores de discurso que señalan cambios de opinión o de turno:</p>
<ul>
  <li>"Actually, I think..." / "To be honest..." — el hablante va a contradecir o matizar</li>
  <li>"Yes, but..." / "I'm not so sure about that..." — desacuerdo</li>
  <li>"Exactly!" / "That's a good point" — acuerdo, señal de continuidad</li>
  <li>"What about...?" / "Have you considered...?" — cambio de subtema</li>
</ul>

<h3>Question types frecuentes en sección 3</h3>
<ul>
  <li><strong>Multiple choice</strong> (una o varias respuestas correctas): escucha hasta que el hablante concluya — frecuentemente expresan una opinión inicial que luego corrigen.</li>
  <li><strong>Matching</strong>: relacionar hablantes con opiniones. Clave: el audio usa sinónimos, no las palabras exactas del test.</li>
  <li><strong>Plan/diagram labelling</strong>: menos común en S3, más en S2, pero aparece.</li>
</ul>

<h2>Sección 4: domina el monólogo académico</h2>
<h3>La estructura de una conferencia IELTS</h3>
<p>La sección 4 sigue la estructura de una conferencia universitaria. Si internalizas este esquema, puedes anticipar cuándo vendrá la información que buscas:</p>
<ol>
  <li><strong>Introducción</strong>: el tema, por qué importa, lo que se cubrirá (1–2 min)</li>
  <li><strong>Background/context</strong>: historia, estadísticas, definiciones (2–3 min)</li>
  <li><strong>Cuerpo principal</strong>: 2–4 puntos o ejemplos con detalles específicos (5–6 min)</li>
  <li><strong>Conclusión</strong>: implicaciones, preguntas abiertas, resumen (1 min)</li>
</ol>
<p>Las respuestas correctas están distribuidas a lo largo de toda la conferencia — una por subtema aproximadamente.</p>

<h3>Vocabulario académico que aparece en sección 4</h3>
<p>La conferencia usa vocabulario del Academic Word List (AWL). Palabras como <em>fundamental, subsequent, hypothesis, implications, albeit, hitherto, constitute, predominantly</em> aparecen con frecuencia. Estudia las primeras 100 palabras del AWL antes del examen.</p>

<h3>Notas mientras escuchas</h3>
<p>En la sección 4 tienes tiempo para leer las preguntas antes del audio. Usa ese tiempo para:</p>
<ul>
  <li>Predecir el tipo de respuesta: ¿número? ¿adjetivo? ¿sustantivo plural?</li>
  <li>Identificar el límite de palabras (una palabra, dos palabras, o número)</li>
  <li>Notar si la pregunta tiene secuencia (preguntas 32, 33, 34 correlacionadas con el flujo del audio)</li>
</ul>

<h3>Errores ortográficos = respuesta incorrecta</h3>
<p>En sección 4 (y todo el Listening), la ortografía cuenta. "Fotosíntesis" escrito "photosintesis" en vez de "photosynthesis" es incorrecto. Practica la ortografía de términos científicos, geográficos y técnicos que suelen aparecer.</p>

<h2>Tabla de bandas en Listening y qué implica</h2>
<table>
  <thead><tr><th>Aciertos (de 40)</th><th>Banda</th></tr></thead>
  <tbody>
    <tr><td>39–40</td><td>9.0</td></tr>
    <tr><td>37–38</td><td>8.5</td></tr>
    <tr><td>35–36</td><td>8.0</td></tr>
    <tr><td>32–34</td><td>7.5</td></tr>
    <tr><td>30–31</td><td>7.0</td></tr>
    <tr><td>26–29</td><td>6.5</td></tr>
    <tr><td>23–25</td><td>6.0</td></tr>
    <tr><td>18–22</td><td>5.5</td></tr>
  </tbody>
</table>
<p>Para banda 7.0 necesitas 30 de 40 correctas. Para banda 7.5, 32 de 40. En las secciones 3 y 4 hay 20 preguntas — acierta 14 o más de ellas y ya tienes la base para banda 7.</p>

<h2>Práctica específica para S3 y S4</h2>
<ul>
  <li><strong>TED Talks académicas</strong>: escucha sin subtítulos 10 min por día. Secciones sobre ciencia, tecnología, sociedad. Toma notas del esquema principal.</li>
  <li><strong>BBC Radio 4 "In Our Time"</strong>: paneles académicos — perfectos para S3 (múltiples voces).</li>
  <li><strong>Cambridge IELTS 14–19</strong>: practica S3 y S4 de cada test completo bajo condiciones reales.</li>
  <li><strong>British Council "Road to IELTS"</strong>: ejercicios gratuitos por tipo de pregunta.</li>
</ul>

<h2>WeLearn y la preparación IELTS Listening</h2>
<p>En WeLearn trabajamos las cuatro secciones del Listening con estrategias específicas por tipo de pregunta. Los candidatos que llegan con banda 5.5 alcanzan 7.0+ en 8–12 semanas con práctica guiada. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20el%20IELTS%20Listening%20y%20mejorar%20mi%20banda.%20%C2%BFTienen%20plan%20disponible%3F" target="_blank" rel="noopener noreferrer">Escríbenos y empecemos con un diagnóstico</a>.</p>
<p>También te puede interesar: <a href="/blog/ielts-de-banda-6-a-banda-7-que-cambia">De banda 6 a banda 7: qué cambia y cómo lograrlo</a> y <a href="/blog/ielts-reading-true-false-not-given-estrategia">IELTS Reading: True, False, Not Given — estrategia completa</a>.</p>
    `,
  },

  // ── Article 92 ───────────────────────────────────────────────────────────────
  {
    slug: 'coreano-k-dramas-para-aprender-series-recomendadas',
    title: 'K-dramas para aprender coreano: series por nivel y cómo verlas',
    description: 'Ver K-dramas puede acelerar tu aprendizaje de coreano, pero solo si lo haces correctamente. Guía práctica con series recomendadas según tu nivel.',
    metaTitle: 'K-dramas para aprender coreano: cuáles y cómo verlos',
    metaDescription:
      'Series recomendadas según tu nivel y el método para que ver K-dramas acelere el coreano en vez de quedarse en entretenimiento.',
    date: '2026-05-31',
    readTime: 9,
    category: 'Coreano',
    tags: ['Coreano', 'K-dramas', 'aprendizaje', 'Netflix', 'recursos'],
    body: `
<h2>¿Realmente se aprende coreano viendo K-dramas?</h2>
<p>La respuesta honesta: parcialmente sí, si tienes ya una base — y casi nada, si empiezas desde cero. Los K-dramas son una herramienta poderosa de <strong>refuerzo y exposición auténtica</strong>, no un método de aprendizaje inicial.</p>
<p>Lo que sí logran los K-dramas:</p>
<ul>
  <li>Entrenamiento auditivo — tu oído se acostumbra al ritmo, la entonación y los sonidos del coreano real</li>
  <li>Vocabulario contextual — las palabras que más se usan en conversación cotidiana</li>
  <li>Frases hechas y expresiones coloquiales que no están en los libros</li>
  <li>Motivación — ver el idioma en contexto real mantiene el interés</li>
</ul>
<p>Lo que no logran solos:</p>
<ul>
  <li>Enseñarte gramática sistemáticamente</li>
  <li>Corregir tu pronunciación</li>
  <li>Prepararte para un examen (TOPIK)</li>
  <li>Darte coreano formal (el de los dramas es informal y a veces incorrecto)</li>
</ul>

<h2>Método correcto: Active Watching vs. Passive Watching</h2>
<h3>Passive watching (poco efectivo)</h3>
<p>Ver K-dramas con subtítulos en español sin pausar. Es entretenido y hay algo de exposición auditiva, pero el cerebro está leyendo en español y no procesando el coreano. Aprendizaje real: mínimo.</p>

<h3>Active watching (muy efectivo)</h3>
<ol>
  <li><strong>Subtítulos en coreano</strong>: necesitas al menos nivel básico de lectura hangul (A1).</li>
  <li><strong>Pausa + repite</strong>: cuando escuchas una frase nueva, pausa, intenta entenderla, luego lee el subtítulo, luego repite en voz alta.</li>
  <li><strong>Anki del drama</strong>: toma 5–10 palabras o frases nuevas por episodio y añádelas a tu mazo de flashcards.</li>
  <li><strong>Shadow talk</strong>: repite las líneas imitando exactamente la entonación del actor. Esto mejora pronunciación y fluidez.</li>
</ol>

<h2>K-dramas recomendados por nivel</h2>
<h3>Nivel principiante (A1–A2): habla lenta y vocabulario básico</h3>
<ul>
  <li><strong>My Love from the Star (별에서 온 그대)</strong>: ritmo moderado, vocabulario cotidiano.</li>
  <li><strong>Coffee Prince (커피 프린스)</strong>: situaciones cotidianas, vocabulario de café y relaciones.</li>
  <li><strong>My Mister (나의 아저씨)</strong>: conversaciones más lentas, diálogos reflexivos.</li>
</ul>
<h3>Nivel intermedio (B1): variedad de registros</h3>
<ul>
  <li><strong>Reply 1988 (응답하라 1988)</strong>: vocabulario familiar, expresiones coloquiales de los 80s–90s.</li>
  <li><strong>Hospital Playlist (슬기로운 의사생활)</strong>: vocabulario médico + conversaciones de amigos. Bueno para vocabulario técnico.</li>
  <li><strong>Misaeng (미생)</strong>: coreano de oficina y negocios. Perfecto si el objetivo es trabajar en empresa coreana.</li>
</ul>
<h3>Nivel avanzado (B2–C1): coreano natural y acelerado</h3>
<ul>
  <li><strong>Signal (시그널)</strong>: coreano policial intenso, vocabulario especializado.</li>
  <li><strong>Mr. Sunshine (미스터 션샤인)</strong>: coreano histórico y formal — exigente pero muy enriquecedor.</li>
  <li><strong>Squid Game (오징어 게임)</strong>: coreano coloquial intenso y expresiones de jerga.</li>
</ul>

<h2>Vocabulario clave que aprenderás en K-dramas</h2>
<p>Estas expresiones aparecen en casi todos los dramas:</p>
<ul>
  <li>아이고 (aigu) — expresión de sorpresa o lamento (equivalente a "¡ay!")</li>
  <li>진짜요? (jinjjayo?) — ¿De verdad?</li>
  <li>어떻게 (eotteoke) — ¿Cómo? / ¿Qué hago?</li>
  <li>괜찮아요 (gwaenchanayo) — Estoy bien / No hay problema</li>
  <li>빨리빨리 (ppallippalli) — Rápido, rápido — expresión cultural de urgencia</li>
  <li>대박 (daebak) — ¡Increíble! / ¡Está buenísimo!</li>
</ul>

<h2>Netflix tiene subtítulos en coreano — cómo activarlos</h2>
<p>En Netflix puedes cambiar el subtítulo de audio al coreano: ve a "Subtítulos/Audio" durante la reproducción y selecciona "Coreano" en subtítulos. Esto muestra el texto en hangul sincronizado con el audio — perfecto para active watching.</p>
<p>Herramienta adicional: la extensión <strong>Language Reactor</strong> (Chrome) muestra subtítulos duales (coreano + español) y permite hacer clic en cualquier palabra para ver su significado y guardarla en flashcards.</p>

<h2>Los K-dramas no reemplazan las clases</h2>
<p>Muchos estudiantes pasan meses viendo dramas con la expectativa de "absorber" el idioma. No funciona así. Los K-dramas son el mejor complemento cuando ya tienes la gramática base de A1–B1. Si empiezas desde cero, primero construye la estructura — hangul, partículas, conjugaciones básicas — y luego usa los dramas para acelerar.</p>
<p>En WeLearn combinamos clases estructuradas con recursos como K-dramas, canciones y podcasts para que el aprendizaje sea efectivo <em>y</em> entretenido. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20coreano.%20%C2%BFComo%20funciona%20el%20metodo%20de%20WeLearn%3F" target="_blank" rel="noopener noreferrer">Pregúntanos cómo funciona el programa</a>.</p>
<p>También te puede interesar: <a href="/blog/coreano-pronunciacion-batchim-consonantes-finales">Pronunciación coreana: batchim y consonantes finales</a> y <a href="/blog/topik-1-preparacion-guia-para-principiantes">TOPIK I: guía de preparación para principiantes</a>.</p>
    `,
  },

  // ── Article 93 ───────────────────────────────────────────────────────────────
  {
    slug: 'migrar-a-nueva-zelanda-ingles-requisitos-visa-2026',
    title: 'Migrar a Nueva Zelanda: requisitos de inglés y tipos de visa en 2026',
    description: 'Nueva Zelanda es uno de los destinos más buscados por colombianos y latinoamericanos. Conoce los requisitos de inglés para cada tipo de visa y cómo prepararte.',
    metaTitle: 'Nueva Zelanda: requisitos de inglés por tipo de visa',
    metaDescription:
      'Qué nivel de inglés pide cada visa neozelandesa en 2026, qué pruebas acepta y cómo prepararlo desde Colombia.',
    date: '2026-05-31',
    readTime: 10,
    category: 'Migración',
    tags: ['Migración', 'Nueva Zelanda', 'IELTS', 'visa', 'inglés'],
    body: `
<h2>Por qué Nueva Zelanda atrae a latinoamericanos</h2>
<p>Nueva Zelanda combina alta calidad de vida, seguridad, naturaleza y un mercado laboral con escasez en sectores clave: salud, construcción, tecnología, agricultura e ingeniería. El país recibe inmigrantes con sistema de puntos similar al canadiense. En 2025–2026, con el sistema Skilled Migrant Category reformado, las oportunidades son reales para perfiles calificados de Colombia, Venezuela, Argentina y Brasil.</p>

<h2>Sistema migratorio de Nueva Zelanda — visión general</h2>
<p>Immigration New Zealand (INZ) gestiona cuatro rutas principales:</p>
<ol>
  <li><strong>Skilled Migrant Category (SMC)</strong>: visa permanente por puntos — trabajo calificado + inglés + edad + educación</li>
  <li><strong>Accredited Employer Work Visa (AEWV)</strong>: trabajo temporal con empleador acreditado — la más usada en 2024–2026</li>
  <li><strong>Student Visa</strong>: para estudiar en universidades neozelandesas</li>
  <li><strong>Working Holiday Visa</strong>: turismo + trabajo hasta 12 meses, para menores de 30 años (algunos países hasta 35)</li>
</ol>

<h2>Requisitos de inglés por tipo de visa</h2>
<h3>Skilled Migrant Category (SMC)</h3>
<p>Requiere demostrar inglés "competente" como mínimo. Las pruebas aceptadas y puntajes mínimos son:</p>
<table>
  <thead><tr><th>Prueba</th><th>Puntaje mínimo</th></tr></thead>
  <tbody>
    <tr><td>IELTS Academic/General</td><td>Banda global 6.5, no menos de 6.0 en ningún módulo</td></tr>
    <tr><td>TOEFL iBT</td><td>79 total, no menos de 18 en cualquier sección</td></tr>
    <tr><td>PTE Academic</td><td>58 promedio, no menos de 50 en ninguna habilidad</td></tr>
    <tr><td>Cambridge C1/C2</td><td>176 general, no menos de 169 en ninguna habilidad</td></tr>
  </tbody>
</table>
<p>Importante: el requisito es "overall" — pero si tienes una sub-banda baja (ej. Writing 5.5), puede afectar tu puntaje total aunque el promedio sea 6.5.</p>

<h3>Accredited Employer Work Visa (AEWV)</h3>
<p>El empleador generalmente requiere inglés funcional, pero INZ no siempre exige un examen estandarizado. Sin embargo, para empleadores en sectores regulados (salud, educación), se exige IELTS o equivalente. Para trabajo no regulado, depende del empleador.</p>

<h3>Student Visa</h3>
<p>Las universidades neozelandesas (University of Auckland, Victoria University of Wellington, University of Canterbury) aceptan:</p>
<ul>
  <li>IELTS Academic: generalmente 6.0–6.5 para posgrado, 5.5–6.0 para pregrado</li>
  <li>TOEFL iBT: 80–90 para posgrado</li>
  <li>Algunos programas tienen cursos de inglés pre-ingreso si tienes nivel más bajo</li>
</ul>

<h3>Working Holiday Visa</h3>
<p>Colombia tiene acuerdo de Working Holiday con Nueva Zelanda desde 2022 para menores de 35 años. No requiere examen de inglés — pero necesitas inglés básico para comunicarte con empleadores. B1 es el mínimo práctico.</p>

<h2>Nueva Zelanda vs. Canadá vs. Australia: comparativa de inglés requerido</h2>
<table>
  <thead><tr><th>País</th><th>Visa principal</th><th>IELTS mínimo (inmigración)</th></tr></thead>
  <tbody>
    <tr><td>Nueva Zelanda</td><td>SMC</td><td>6.5 global</td></tr>
    <tr><td>Canadá</td><td>Express Entry</td><td>6.0 CLB 7 (equivalente)</td></tr>
    <tr><td>Australia</td><td>Skilled Independent 189</td><td>6.0–7.0 según categoría</td></tr>
    <tr><td>Reino Unido</td><td>Skilled Worker</td><td>B1 (cualquier prueba aprobada)</td></tr>
  </tbody>
</table>

<h2>Sectores con mayor demanda en Nueva Zelanda</h2>
<ul>
  <li><strong>Salud</strong>: enfermería, medicina general, odontología, fisioterapia — altamente demandados con fast-track migratorio</li>
  <li><strong>Construcción e ingeniería</strong>: electricistas, ingenieros civiles, arquitectos</li>
  <li><strong>TI</strong>: desarrolladores, analistas de datos, ciberseguridad</li>
  <li><strong>Agricultura</strong>: sector estacional con Working Holiday principalmente</li>
  <li><strong>Educación</strong>: profesores con título reconocido + inglés alto</li>
</ul>

<h2>Timeline realista para un colombiano</h2>
<p>Si estás en nivel B1 de inglés y quieres llegar a IELTS 6.5:</p>
<ul>
  <li>B1 → B2: 4–6 meses con 8–10 horas semanales de estudio</li>
  <li>B2 → IELTS 6.5: 2–3 meses de preparación específica</li>
  <li>Total estimado: 6–9 meses desde B1</li>
</ul>
<p>Si estás en A2, añade 4–6 meses más para llegar a B1 sólido.</p>

<h2>WeLearn y la preparación para Nueva Zelanda</h2>
<p>Trabajamos con candidatos a Nueva Zelanda, Australia y Canadá preparando IELTS con el objetivo específico de cada visa. Conocemos los sub-bandas críticas y diseñamos el plan de estudio para que no quedes corto en Writing o Speaking. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20prepararme%20para%20el%20IELTS%20para%20migrar%20a%20Nueva%20Zelanda.%20%C2%BFTienen%20un%20programa%3F" target="_blank" rel="noopener noreferrer">Cuéntanos tu perfil y te orientamos</a>.</p>
<p>Lee también: <a href="/blog/migrar-a-australia-ielts-visa-puntos-2026">Migrar a Australia: IELTS, visa por puntos y oportunidades</a> y <a href="/blog/ingles-para-canada-express-entry-requisitos-2026">Inglés para Canadá Express Entry 2026</a>.</p>
    `,
  },

  // ── Article 94 ───────────────────────────────────────────────────────────────
  {
    slug: 'ielts-writing-task-2-tipos-de-ensayo-y-estructura',
    title: 'IELTS Writing Task 2: tipos de ensayo, estructura y errores comunes',
    description: 'El Task 2 del IELTS Writing vale el 66% de tu nota. Aprende los 5 tipos de ensayo, cómo estructurarlos correctamente y los errores que bajan tu banda.',
    metaTitle: 'IELTS Writing Task 2: los 5 tipos de ensayo',
    metaDescription:
      'El Task 2 vale dos tercios de la nota de Writing. Los cinco tipos de ensayo, cómo estructurar cada uno y los errores que bajan la banda.',
    date: '2026-05-31',
    readTime: 12,
    category: 'IELTS',
    tags: ['IELTS', 'Writing', 'Task 2', 'ensayo', 'banda 7'],
    body: `
<h2>Por qué el Task 2 es el más importante del Writing</h2>
<p>En el IELTS Writing hay dos tareas: Task 1 (150 palabras, 33% de la nota) y Task 2 (250 palabras, 67% de la nota). La mayoría de candidatos invierten más tiempo en Task 1 — un error estratégico. Si Task 2 va mal, el Writing global no puede subir de banda 6 aunque Task 1 sea perfecto.</p>
<p>Task 2 es un ensayo de opinión o argumentación sobre un tema de actualidad. Tienes 40 minutos para escribirlo. El evaluador califica cuatro criterios: Task Achievement, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy.</p>

<h2>Los 5 tipos de pregunta Task 2</h2>
<h3>Tipo 1: Opinion (Agree/Disagree)</h3>
<p><em>Ejemplo: "Technology is making young people more isolated. To what extent do you agree or disagree?"</em></p>
<p>Estructura ideal:</p>
<ul>
  <li>Intro: parafrasea + da tu posición clara (acuerdo total, desacuerdo total, o acuerdo parcial)</li>
  <li>Párrafo 2: primer argumento a favor de tu posición</li>
  <li>Párrafo 3: segundo argumento o contrapunto (si es posición parcial)</li>
  <li>Conclusión: reafirma tu posición</li>
</ul>
<p>Error frecuente: "to some extent I agree, to some extent I disagree" — posición ambigua. El evaluador quiere una posición clara. Puedes matizar ("while X has merit, overall I believe Y") pero con dirección definida.</p>

<h3>Tipo 2: Discussion (Discuss both views + opinion)</h3>
<p><em>Ejemplo: "Some people think governments should invest more in public transport. Others believe private transport is preferable. Discuss both views and give your opinion."</em></p>
<p>Estructura:</p>
<ul>
  <li>Intro: parafrasea + anticipa que discutirás ambas vistas + opción de dar tu opinión aquí o en la conclusión</li>
  <li>Párrafo 2: primera vista (la que NO es tu opinión)</li>
  <li>Párrafo 3: segunda vista (la que SÍ es tu opinión, con más argumentos)</li>
  <li>Conclusión: refuerza tu opinión</li>
</ul>

<h3>Tipo 3: Problem-Solution</h3>
<p><em>Ejemplo: "Traffic congestion in cities is a growing problem. What are the causes and what measures can be taken to address this?"</em></p>
<p>Estructura:</p>
<ul>
  <li>Intro: parafrasea el problema</li>
  <li>Párrafo 2: causas (2–3 causas con explicación)</li>
<li>Párrafo 3: soluciones (2–3 soluciones concretas)</li>
  <li>Conclusión: resumen</li>
</ul>

<h3>Tipo 4: Advantages-Disadvantages</h3>
<p><em>Ejemplo: "Working from home has become more common. What are the advantages and disadvantages of this trend?"</em></p>
<p>Si la pregunta pide advantages AND disadvantages, presenta ambos aunque tengas una opinión. Si pide "do the advantages outweigh the disadvantages?", debes dar tu posición clara.</p>

<h3>Tipo 5: Two-part question</h3>
<p><em>Ejemplo: "Why do people prefer to work abroad? What are the effects on their home country?"</em></p>
<p>Cada párrafo del cuerpo responde una pregunta. No mezcles las respuestas.</p>

<h2>Estructura universal recomendada (4 párrafos)</h2>
<ol>
  <li><strong>Introducción (40–60 palabras)</strong>: 2–3 oraciones. Parafrasea el tema (nunca copies la pregunta). Da tu posición o anticipa los puntos.</li>
  <li><strong>Párrafo 1 cuerpo (80–100 palabras)</strong>: idea principal + desarrollo + ejemplo.</li>
  <li><strong>Párrafo 2 cuerpo (80–100 palabras)</strong>: segunda idea + desarrollo + ejemplo.</li>
  <li><strong>Conclusión (30–50 palabras)</strong>: résuma tu posición. Nunca introduces ideas nuevas.</li>
</ol>
<p>Total: 250–280 palabras. Más de 350 no añade puntos y te roba tiempo.</p>

<h2>Cohesion & Coherence: cómo conectar ideas correctamente</h2>
<p>Los evaluadores revisan que el texto fluya lógicamente. Usa conectores variados — pero no los sobre-uses:</p>
<ul>
  <li><strong>Añadir</strong>: Furthermore, Moreover, In addition, Additionally</li>
  <li><strong>Contrastar</strong>: However, Nevertheless, On the other hand, Conversely</li>
  <li><strong>Ejemplificar</strong>: For instance, For example, To illustrate</li>
  <li><strong>Concluir</strong>: In conclusion, To summarise, Overall</li>
  <li><strong>Causa-efecto</strong>: As a result, Consequently, This leads to, Therefore</li>
</ul>
<p>Error frecuente: empezar cada oración con un conector ("Firstly… Secondly… Thirdly… Finally…") — mecánico y repetitivo. Varía la estructura de las oraciones.</p>

<h2>Lexical Resource: vocabulario que sube tu banda</h2>
<p>Banda 5: vocabulario básico, muchas repeticiones.<br>
Banda 6: algo de variación, algunos errores de colocación.<br>
Banda 7: vocabulario apropiado al tema, colocaciones correctas, pocos errores.<br>
Banda 8: amplio rango léxico, uso idiomático natural.</p>
<p>Para subir a banda 7: aprende "word families" — sustantivo, verbo, adjetivo, adverbio de cada tema. Ej. educate / education / educational / educationally. Usa nominalizaciones: "the rise of urbanisation" en vez de "more people move to cities."</p>

<h2>Errores que bajan la banda automáticamente</h2>
<ul>
  <li>Copiar la pregunta textualmente en la introducción → Task Achievement penalizado</li>
  <li>Menos de 250 palabras → penalización automática</li>
  <li>Sin conclusión → Coherence penalizado</li>
  <li>Cambiar de opinión entre el primer párrafo y la conclusión → inconsistencia</li>
  <li>Usar solo tiempos simples (presente y pasado) → Grammatical Range bajo</li>
  <li>Bullet points o listas → formato incorrecto para Task 2</li>
</ul>

<h2>WeLearn y la preparación IELTS Writing</h2>
<p>Writing es la habilidad más difícil de mejorar sin retroalimentación experta. En WeLearn corregimos tus ensayos Task 2 con criterios de banda real y te mostramos exactamente qué cambiar para subir medio punto o un punto. <a href="https://wa.me/573005004253?text=Hola%2C%20necesito%20mejorar%20mi%20IELTS%20Writing%20Task%202.%20%C2%BFTienen%20clases%20especializadas%3F" target="_blank" rel="noopener noreferrer">Escríbenos y empezamos esta semana</a>.</p>
<p>También te puede interesar: <a href="/blog/ielts-writing-task-1-como-describir-graficos-tablas-diagramas">IELTS Writing Task 1: cómo describir gráficos, tablas y diagramas</a> y <a href="/blog/ielts-de-banda-6-a-banda-7-que-cambia">De banda 6 a banda 7: qué cambia</a>.</p>
    `,
  },

  // ── Article 95 ───────────────────────────────────────────────────────────────
  {
    slug: 'aprender-idiomas-tecnica-inmersion-en-casa',
    title: 'Inmersión en casa: cómo crear un ambiente de idioma sin viajar',
    description: 'No necesitas vivir en el extranjero para hacer inmersión lingüística. Técnicas probadas para crear un ambiente de exposición diaria al idioma que quieres aprender.',
    metaTitle: 'Inmersión en casa: un ambiente de idioma sin viajar',
    metaDescription:
      'Técnicas probadas para exponerte al idioma a diario sin salir del país, y en qué orden aplicarlas para que la inmersión funcione.',
    date: '2026-05-31',
    readTime: 9,
    category: 'Método',
    tags: ['Método', 'inmersión', 'aprendizaje', 'autodidacta', 'hábitos'],
    body: `
<h2>El mito de "necesito vivir allá para aprender el idioma"</h2>
<p>Vivir en un país de habla de la lengua objetivo acelera el aprendizaje — pero no porque el ambiente sea mágico. Lo que funciona es la <strong>cantidad de exposición diaria</strong>. Una persona en Colombia que consume 3–4 horas de inglés al día aprenderá más rápido que alguien en Londres que solo habla con hispanohablantes y consume contenido en español.</p>
<p>La inmersión en casa es sistemática, no accidental. Se construye.</p>

<h2>El principio: saturación de la lengua objetivo</h2>
<p>Tu cerebro aprende un idioma cuando lo encuentra frecuentemente en contextos variados. La meta es convertir el idioma en una presencia constante en tu día — no en una "tarea" que haces 30 minutos y luego desaparece.</p>
<p>Nivel de exposición diaria recomendado:</p>
<ul>
  <li><strong>Principiante</strong>: 1 hora de input + 30 min de práctica activa</li>
  <li><strong>Intermedio</strong>: 2 horas de input + 1 hora de producción (habla o escritura)</li>
  <li><strong>Avanzado</strong>: 3–4 horas de uso real (trabajo, entretenimiento, estudio)</li>
</ul>

<h2>Técnicas de inmersión en casa — por habilidad</h2>

<h3>Listening (comprensión auditiva)</h3>
<ul>
  <li><strong>Cambia el idioma de tus dispositivos</strong>: teléfono, computador, apps, asistente de voz — todo al idioma objetivo. Al principio es incómodo; en 2 semanas, normal.</li>
  <li><strong>Podcasts en el desplazamiento</strong>: cocinar, ejercitarse, manejar — usa ese tiempo. Podcasts para principiantes (Slow Spanish, Coffee Break French, TTMIK para coreano) o nativos (NPR, France Inter, KBS World Radio).</li>
  <li><strong>Series con audio en el idioma objetivo</strong>: no solo subtítulos — cambia el audio al idioma. Incluso si no entiendes todo, el oído se calibra.</li>
  <li><strong>YouTube en el idioma</strong>: canales de cocina, viajes, deportes, tecnología en el idioma objetivo. El contenido de interés personal retiene la atención más que las lecciones.</li>
</ul>

<h3>Reading (lectura)</h3>
<ul>
  <li><strong>Redes sociales en el idioma</strong>: sigue cuentas en inglés/coreano/francés — Twitter, Instagram, Reddit. Tu feed se convierte en práctica pasiva constante.</li>
  <li><strong>Noticias</strong>: BBC Learning English, NHK World, RFI, Deutsche Welle tienen noticias en versión simplificada para aprendientes.</li>
  <li><strong>Libros de tu nivel</strong>: no empieces con literatura clásica. Empieza con libros infantiles del idioma objetivo (nivel A1–A2) y avanza. Graded readers existen para todos los niveles.</li>
  <li><strong>Etiquetas en tu hogar</strong>: post-its en los objetos de tu casa con el nombre en el idioma objetivo. Básico pero efectivo para vocabulario concreto.</li>
</ul>

<h3>Speaking (producción oral)</h3>
<ul>
  <li><strong>Self-talk</strong>: hablar solo en el idioma. Describe lo que haces: "I'm making coffee. I need to find my keys. Today I have to..." — sin audiencia, sin presión.</li>
  <li><strong>Shadowing</strong>: imita línea a línea lo que escuchas en audios o videos. Captura entonación, ritmo y sonidos nativos.</li>
  <li><strong>iTalki / Preply / HelloTalk</strong>: conversa con hablantes nativos o intercambio de idiomas. 30 min/semana con un nativo vale más que 5 horas de apps.</li>
  <li><strong>Graba tu voz</strong>: lee un texto en voz alta, grábate, compara con el audio nativo. Identificas tus errores de pronunciación de forma objetiva.</li>
</ul>

<h3>Writing (producción escrita)</h3>
<ul>
  <li><strong>Diario en el idioma</strong>: escribe 5–10 oraciones diarias sobre tu día. Nivel básico es suficiente al principio.</li>
  <li><strong>Anki con frases completas</strong>: no solo palabras aisladas. "I've been waiting for an hour" aprende mejor que "wait" solo.</li>
  <li><strong>Intercambio por escrito</strong>: HelloTalk o Tandem — chatear con nativos en el idioma. Corrección mutual.</li>
</ul>

<h2>El sistema de 30 días de inmersión en casa</h2>
<p>Una rutina realista para alguien con trabajo o estudio:</p>
<ul>
  <li><strong>Mañana (15 min)</strong>: podcast o audio en el idioma mientras desayunas o te alistas</li>
  <li><strong>Mediodía (10 min)</strong>: leer noticias o artículo corto en el idioma</li>
  <li><strong>Tarde (30 min)</strong>: clase, flashcards o lección estructurada</li>
  <li><strong>Noche (30–60 min)</strong>: serie, película o YouTube en el idioma</li>
</ul>
<p>Total: 1.5–2 horas diarias. En 30 días, una diferencia notable en comprensión auditiva.</p>

<h2>Lo que no funciona en la inmersión en casa</h2>
<ul>
  <li>Consumir solo contenido fácil y nunca empujarte al siguiente nivel</li>
  <li>Solo input (escuchar/leer) sin producción (hablar/escribir)</li>
  <li>Apps de gamificación como única herramienta — no desarrollan fluidez</li>
  <li>Traducir en tu cabeza en vez de pensar directamente en el idioma</li>
</ul>

<h2>La inmersión necesita estructura</h2>
<p>La inmersión sin guía pedagógica consolida errores. Necesitas un tutor que corrija tu pronunciación, señale patrones gramaticales incorrectos y estructure tu progresión. En WeLearn combinamos inmersión en casa con clases con tutor para que el aprendizaje sea sistemático y sin errores consolidados. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20un%20idioma%20y%20necesito%20un%20plan%20de%20inmersion%20estructurado.%20%C2%BFComo%20funciona%20WeLearn%3F" target="_blank" rel="noopener noreferrer">Escríbenos y te armamos un plan</a>.</p>
<p>Lee también: <a href="/blog/cuanto-tiempo-para-aprender-un-idioma-desde-cero">¿Cuánto tiempo para aprender un idioma desde cero?</a> y <a href="/blog/aprender-un-idioma-con-duolingo-funciona-realidad">¿Duolingo funciona para aprender un idioma?</a>.</p>
    `,
  },

  // ── Article 96 ───────────────────────────────────────────────────────────────
  {
    slug: 'aleman-b2-reconocimiento-titulo-enfermeria-alemania',
    title: 'Alemán B2 para enfermería: reconocimiento de título y proceso en Alemania',
    description: 'Si eres enfermero/a latinoamericano/a y quieres trabajar en Alemania, el alemán B2 es obligatorio. Guía completa del proceso de reconocimiento de título y visado.',
    metaTitle: 'Alemán B2 para enfermería: homologar el título',
    metaDescription:
      'El B2 es obligatorio para ejercer enfermería en Alemania. Cómo es el proceso de reconocimiento del título y el visado, paso a paso.',
    date: '2026-05-31',
    readTime: 11,
    category: 'Alemán',
    tags: ['Alemán', 'enfermería', 'Alemania', 'B2', 'reconocimiento de título', 'migración'],
    body: `
<h2>Por qué Alemania necesita enfermeros extranjeros</h2>
<p>Alemania enfrenta una crisis severa de personal de salud: faltan más de 200,000 profesionales de enfermería. El sistema de salud alemán activamente recluta en Latinoamérica — Colombia, México, Brasil, Bolivia — y en Europa del sur. Para un enfermero colombiano, venezolano o peruano, Alemania representa salarios de €2,500–€3,500 mensuales netos con seguro médico, pensión y 30 días de vacaciones.</p>
<p>El requisito fundamental: <strong>alemán B2 certificado por Goethe Institut u organismo equivalente</strong>.</p>

<h2>El proceso paso a paso</h2>
<h3>Paso 1: Evaluación de equivalencia del título</h3>
<p>Cada Bundesland (estado federal) tiene su propio organismo de reconocimiento. Los más activos con latinoamericanos:</p>
<ul>
  <li><strong>Bayern (Baviera)</strong>: Regierung von Mittelfranken — proceso riguroso pero transparente</li>
  <li><strong>Baden-Württemberg</strong>: Regierungspräsidium Stuttgart</li>
  <li><strong>NRW (Nordrhein-Westfalen)</strong>: Bezirksregierung Münster — uno de los más activos con colombianos</li>
</ul>
<p>Presentas tu título, plan de estudios, transcripciones y actas. Evalúan si tu formación equivale a la alemana (Gesundheits- und Krankenpfleger/in). Si hay diferencias significativas, exigen una práctica compensatoria (Anpassungslehrgang) de 3–12 meses.</p>

<h3>Paso 2: Alemán B2 — el requisito de idioma</h3>
<p>Sin B2 no hay reconocimiento definitivo. Las certificaciones aceptadas:</p>
<ul>
  <li>Goethe-Zertifikat B2</li>
  <li>TestDaF (para contexto universitario, menos común en enfermería)</li>
  <li>ÖSD B2</li>
  <li>Telc Deutsch B2 (muy aceptado en contexto profesional de salud)</li>
</ul>
<p>Además del B2 general, muchos Bundesländer exigen adicionalmente el <strong>Telc Deutsch B2-C1 Pflege</strong> — examen específico de alemán médico para enfermería. Este examen evalúa vocabulario médico, documentación clínica, comunicación con pacientes y colegas.</p>

<h3>Paso 3: Visado</h3>
<p>Con el reconocimiento condicional (o incluso en proceso) y B2, puedes solicitar:</p>
<ul>
  <li><strong>Visado de búsqueda de trabajo</strong> (Aufenthaltserlaubnis zur Arbeitssuche) — 6 meses para encontrar empleador</li>
  <li><strong>Visado de reconocimiento</strong> (Anerkennungsaufenthalt) — si necesitas hacer práctica compensatoria en Alemania</li>
  <li><strong>Carta de compromiso laboral</strong>: muchos hospitales alemanes contratan directamente y patrocinan el visado</li>
</ul>

<h3>Paso 4: Llegada y práctica compensatoria (si aplica)</h3>
<p>Si tu título tuvo deficiencias en ciertas áreas (ej. pediatría o cuidados intensivos), el Bundesland asigna un período de práctica supervisada en un hospital alemán. Durante este período ya recibes salario (€1,800–€2,200/mes). Al finalizar y superar la evaluación, se emite el reconocimiento definitivo (Berufserlaubnis).</p>

<h2>Salarios reales de enfermería en Alemania (2026)</h2>
<table>
  <thead><tr><th>Nivel</th><th>Salario bruto mensual</th><th>Neto estimado</th></tr></thead>
  <tbody>
    <tr><td>Enfermero sin reconocimiento (práctica)</td><td>€2,200–€2,500</td><td>€1,700–€2,000</td></tr>
    <tr><td>Enfermero con reconocimiento definitivo</td><td>€3,000–€3,800</td><td>€2,300–€2,900</td></tr>
    <tr><td>Especialista (UCI, pediátrica, quirúrgica)</td><td>€3,800–€4,500</td><td>€2,800–€3,400</td></tr>
    <tr><td>Jefe de turno / supervisor</td><td>€4,200–€5,500</td><td>€3,100–€4,000</td></tr>
  </tbody>
</table>

<h2>Cuánto tiempo toma llegar a B2</h2>
<p>Para hispanohablantes, el alemán es difícil pero estructurado. Los tiempos realistas:</p>
<ul>
  <li><strong>A1</strong>: 2–3 meses (8 h/semana)</li>
  <li><strong>A2</strong>: 2–3 meses adicionales</li>
  <li><strong>B1</strong>: 3–4 meses adicionales</li>
  <li><strong>B2</strong>: 4–6 meses adicionales</li>
  <li><strong>Total desde cero</strong>: 12–18 meses con estudio serio y continuo</li>
</ul>
<p>Si ya tienes A2 o B1 de estudios previos, el camino a B2 es 4–8 meses.</p>

<h2>El alemán médico: vocabulario clave de enfermería</h2>
<p>Algunas palabras que aparecen en el Telc B2-C1 Pflege:</p>
<ul>
  <li>Blutdruck messen — tomar la tensión arterial</li>
  <li>Pflegedokumentation — documentación de enfermería</li>
  <li>Wundversorgung — cuidado de heridas</li>
  <li>Medikamentengabe — administración de medicamentos</li>
  <li>Patientenaufnahme — admisión del paciente</li>
  <li>Dienstübergabe — cambio de turno (reporte entre enfermeros)</li>
</ul>

<h2>WeLearn y el alemán para enfermería</h2>
<p>Trabajamos con enfermeros latinoamericanos que buscan el B2 para el proceso de reconocimiento en Alemania. El programa cubre alemán general (A1–B2) con vocabulario médico integrado desde el nivel intermedio. <a href="https://wa.me/573005004253?text=Hola%2C%20soy%20enfermero%2Fa%20y%20quiero%20aprender%20alem%C3%A1n%20para%20trabajar%20en%20Alemania.%20%C2%BFTienen%20programa%3F" target="_blank" rel="noopener noreferrer">Escríbenos con tu nivel actual de alemán</a>.</p>
<p>Lee también: <a href="/blog/aleman-a1-a-b1-cuanto-tiempo-y-plan-de-estudio">Alemán de A1 a B1: cuánto tiempo y plan de estudio</a> y <a href="/blog/goethe-zertifikat-guia-completa-colombia">Goethe-Zertifikat: guía completa para Colombia</a>.</p>
    `,
  },

  // ── Article 97 ───────────────────────────────────────────────────────────────
  {
    slug: 'ingles-para-residencia-medica-en-estados-unidos',
    title: 'Inglés para médicos que quieren hacer residencia en Estados Unidos',
    description: 'USMLE, ECFMG y la entrevista de residencia requieren inglés de alto nivel. Guía para médicos latinoamericanos que preparan su camino al match de residencia.',
    metaTitle: 'Inglés para la residencia médica en Estados Unidos',
    metaDescription:
      'El USMLE, el ECFMG y la entrevista de residencia piden inglés de alto nivel. Qué preparar y en qué orden para llegar al match.',
    date: '2026-05-31',
    readTime: 11,
    category: 'Inglés',
    tags: ['Inglés', 'medicina', 'USMLE', 'residencia médica', 'Estados Unidos', 'C1'],
    body: `
<h2>El inglés como barrera y palanca en el match de residencia</h2>
<p>Cada año miles de médicos de Colombia, Venezuela, México, Argentina y Brasil intentan hacer una residencia médica en Estados Unidos. El proceso — ECFMG certification, USMLE Steps, Match — es largo y competitivo. El inglés médico de alto nivel es condición necesaria pero no suficiente. Sin inglés C1 funcional en contexto médico, el proceso se vuelve imposible.</p>
<p>Este artículo no cubre el proceso USMLE completo — solo el componente de inglés y cómo dominarlo.</p>

<h2>¿Qué nivel de inglés se necesita?</h2>
<p>Para el proceso de residencia médica en Estados Unidos necesitas inglés en dos niveles:</p>
<ol>
  <li><strong>Inglés de examen (USMLE Steps 1, 2 CK)</strong>: lectura académica densa, comprensión de casos clínicos en inglés, vocabulario médico preciso. Nivel B2–C1 académico.</li>
  <li><strong>Inglés conversacional médico (entrevistas de residencia)</strong>: presentarte como profesional, discutir casos clínicos, responder preguntas de behavioral medicine, comunicarte con patients y attendings. Nivel C1 funcional.</li>
</ol>
<p>Muchos IMGs (International Medical Graduates) tienen B2 académico pero C1 conversacional débil — y eso los pone en desventaja en la entrevista.</p>

<h2>USMLE y el inglés: lo que el examen pide</h2>
<h3>Step 1 y Step 2 CK</h3>
<p>Son exámenes de conocimiento médico, pero están 100% en inglés y con casos clínicos de hasta 200 palabras por vignette. La dificultad lingüística está en:</p>
<ul>
  <li>Vocabulario médico especializado (pharmacology, pathophysiology, anatomy)</li>
  <li>Comprensión de negaciones y matices ("most likely NOT to cause", "least appropriate next step")</li>
  <li>Velocidad de lectura — tienes ~90 segundos por pregunta en el Step 2 CK</li>
</ul>
<p>Si tu inglés médico es débil, pasarás tiempo leyendo la pregunta en vez de analizando el caso — tiempo fatal en este formato.</p>

<h3>Step 2 CS (Clinical Skills) — eliminado en 2021</h3>
<p>El USMLE Step 2 CS fue eliminado por ECFMG en 2021 como consecuencia de la pandemia. Los programas de residencia ahora evalúan las habilidades clínicas en persona durante las entrevistas o durante rotaciones de observership.</p>

<h2>La entrevista de residencia: el reto lingüístico más difícil</h2>
<p>Las entrevistas de residencia (Match interview) son la evaluación más exigente de inglés porque son:</p>
<ul>
  <li><strong>En tiempo real</strong>: no puedes pausar ni releer</li>
  <li><strong>De alta presión</strong>: el estrés afecta el inglés — el acento se acentúa, el vocabulario se reduce</li>
  <li><strong>Comportamentales</strong>: preguntas como "Tell me about a time you made a mistake" requieren narrativa fluida</li>
  <li><strong>Culturalmente específicas</strong>: el humor, el ritmo de conversación, las expectativas de una entrevista médica estadounidense son diferentes a las latinoamericanas</li>
</ul>

<h3>Preguntas frecuentes en entrevistas de residencia (y cómo responderlas)</h3>
<ul>
  <li><strong>"Why did you choose this specialty?"</strong> → respuesta concisa, personal, con una historia clínica que te marcó</li>
  <li><strong>"What are your weaknesses?"</strong> → nombra una debilidad real que estás trabajando, no un disfraz de fortaleza</li>
  <li><strong>"Tell me about yourself"</strong> → 2 minutos máximo: formación + experiencia clave + por qué este programa</li>
  <li><strong>"How do you handle stress?"</strong> → da un ejemplo concreto con resultado positivo</li>
  <li><strong>"Where do you see yourself in 10 years?"</strong> → alineado con el fellowship o práctica en USA, muestra planificación</li>
</ul>

<h2>Vocabulario médico en inglés: categorías clave</h2>
<p>Para USMLE y la práctica clínica, domina estas áreas:</p>
<ul>
  <li><strong>Chief complaints</strong>: shortness of breath, chest tightness, dyspnea on exertion, orthopnea</li>
  <li><strong>Physical exam findings</strong>: dullness to percussion, decreased breath sounds, JVD, S3 gallop</li>
  <li><strong>Lab values</strong>: hyponatremia, leukocytosis, elevated troponin, prolonged PT/INR</li>
  <li><strong>Procedural language</strong>: informed consent, sterile technique, post-procedural monitoring</li>
  <li><strong>Behavioral health</strong>: depression screen, PHQ-9, CAGE questionnaire, capacity assessment</li>
</ul>

<h2>Observerships y rotaciones: el inglés en contexto real</h2>
<p>Muchos IMGs hacen observerships o rotaciones clínicas en hospitales de Estados Unidos antes del Match. Este es el mejor momento para practicar inglés médico real — presentar casos en morning rounds, entender la charting en Epic, comunicarte con nurses y attendings. El acento se ajusta naturalmente en 4–8 semanas de inmersión.</p>
<p>Si no tienes acceso a observerships, practica presentando casos clínicos en inglés — grábate, escucha, ajusta.</p>

<h2>WeLearn y el inglés médico</h2>
<p>Trabajamos con médicos en proceso USMLE y preparación de match. El programa incluye inglés conversacional de alto nivel, vocabulario médico por especialidad, simulaciones de entrevista de residencia y lectura de casos clínicos al ritmo del Step 2. <a href="https://wa.me/573005004253?text=Hola%2C%20soy%20m%C3%A9dico%20y%20me%20estoy%20preparando%20para%20residencia%20en%20USA.%20%C2%BFTienen%20programa%20de%20ingl%C3%A9s%20m%C3%A9dico%3F" target="_blank" rel="noopener noreferrer">Cuéntanos en qué etapa del proceso estás</a>.</p>
<p>Lee también: <a href="/blog/ingles-b2-c1-para-trabajo-remoto-global">Inglés B2–C1 para trabajo remoto y global</a> y <a href="/blog/ingles-tecnico-para-programadores-y-desarrolladores">Inglés técnico para profesionales</a>.</p>
    `,
  },

  // ── Article 98 ───────────────────────────────────────────────────────────────
  {
    slug: 'portugues-europeo-vs-brasileno-para-aprender',
    title: 'Portugués europeo vs. brasileño: ¿cuál aprender según tu objetivo?',
    description: 'Las diferencias entre el portugués de Portugal y el de Brasil van más allá del acento. Descubre cuál variante te conviene aprender según tu meta laboral o migratoria.',
    metaTitle: 'Portugués europeo o brasileño: cuál te conviene',
    metaDescription:
      'Las diferencias van más allá del acento. Qué variante conviene según tu objetivo laboral o migratorio, y qué cambia al estudiarlas.',
    date: '2026-05-31',
    readTime: 8,
    category: 'Portugués',
    tags: ['Portugués', 'Brasil', 'Portugal', 'variantes', 'Celpe-Bras', 'CAPLE'],
    body: `
<h2>La misma lengua, dos mundos diferentes</h2>
<p>Español de España y de Colombia son mutuamente inteligibles con pequeñas diferencias. El portugués europeo y el brasileño tienen diferencias mayores — en pronunciación, vocabulario, gramática, y registros formales e informales — al punto de que un brasileño y un portugués pueden tener dificultades de comprensión oral cuando se hablan rápido.</p>
<p>Para un hispanohablante que aprende portugués desde cero, la elección de la variante no es cosmética: afecta los materiales, los certificados y las oportunidades.</p>

<h2>Diferencias principales entre EP y BP</h2>
<h3>Pronunciación (la diferencia más notoria)</h3>
<p>El portugués europeo (PE) "come" las vocales — las vocales átonas se reducen o casi desaparecen. "Computador" en PE suena casi "cmputdor". El portugués brasileño (PB) abre y alarga las vocales — "computador" suena claramente "computáDOR".</p>
<p>Para hispanohablantes, el PB es más fácil de entender inicialmente porque las vocales son más claras y la pronunciación más lenta y abierta. El PE requiere más tiempo de adaptación auditiva.</p>

<h3>Vocabulario cotidiano</h3>
<table>
  <thead><tr><th>Español</th><th>Portugués de Brasil</th><th>Portugués de Portugal</th></tr></thead>
  <tbody>
    <tr><td>Autobús</td><td>ônibus</td><td>autocarro</td></tr>
    <tr><td>Computadora</td><td>computador / notebook</td><td>computador / portátil</td></tr>
    <tr><td>Celular</td><td>celular</td><td>telemóvel</td></tr>
    <tr><td>Jugo de naranja</td><td>suco de laranja</td><td>sumo de laranja</td></tr>
    <tr><td>Tren (metro)</td><td>metrô</td><td>metro</td></tr>
    <tr><td>Frigorífico</td><td>geladeira</td><td>frigorífico</td></tr>
  </tbody>
</table>

<h3>Gramática — colocación de pronombres</h3>
<p>En BP (especialmente informal): "Me dá isso" (dame eso) — pronombre antes del verbo.<br>
En PE (formal): "Dá-me isso" — pronombre después del verbo (enclítico).<br>
Esta diferencia hace que el portugués formal escrito europeo suene más distante para quienes aprenden con materiales brasileños.</p>

<h3>Formas de tratamiento</h3>
<p>En BP se usa "você" masivamente, incluso con personas mayores: "Você quer café?"<br>
En PE se usa "você" en contextos más formales; el "tu" informal es más común entre pares, y "o senhor / a senhora" en contextos de respeto.<br>
Esta diferencia puede generar malentendidos culturales.</p>

<h2>¿Cuál variante aprender según tu objetivo?</h2>
<h3>Aprender PB si...</h3>
<ul>
  <li>Quieres trabajar o hacer negocios con Brasil (la mayor economía de Latinoamérica)</li>
  <li>Planeas hacer el <strong>Celpe-Bras</strong> (único examen de certificación brasileño reconocido globalmente)</li>
  <li>Tu red de contactos, clientes o empleadores son brasileños</li>
  <li>Consumes contenido de entretenimiento brasileño (musica, novelas, series)</li>
  <li>Eres principiante — PB es más accesible al inicio</li>
</ul>
<h3>Aprender PE si...</h3>
<ul>
  <li>Quieres migrar a <strong>Portugal</strong> (visa D3, ciudadanía por origen, Golden Visa)</li>
  <li>Planeas el <strong>CAPLE</strong> o el examen de lengua de la ciudadanía portuguesa</li>
  <li>Tu empresa trabaja con Portugal, Angola, Mozambique, Cabo Verde</li>
  <li>Quieres acceder al mercado laboral europeo vía Portugal</li>
</ul>

<h2>Certificaciones de portugués: Celpe-Bras vs. CAPLE</h2>
<h3>Celpe-Bras (Brasil)</h3>
<ul>
  <li>Emitido por el MEC de Brasil — el único certificado oficial de PB reconocido internacionalmente</li>
  <li>Niveles: Intermediário, Intermediário Superior, Avançado, Avançado Superior</li>
  <li>Se aplica en Colombia: Instituto Brasileiro de Río Bogotá, Curitiba y otras ciudades</li>
  <li>Requerido para ejercer en universidades o entidades públicas brasileñas</li>
</ul>
<h3>CAPLE (Portugal)</h3>
<ul>
  <li>Universidad de Lisboa — niveles A1–C2 (CIPLE, DEPLE, DIPLE, DAPLE, DUPLE)</li>
  <li>El nivel B2 (DIPLE) es lo mínimo para visa de trabajo calificado en Portugal</li>
  <li>El nivel A2 o B1 es suficiente para visa de nómada digital y residencia larga estadía</li>
  <li>Se aplica en centros autorizados — no tan disponible en Colombia como Celpe-Bras</li>
</ul>

<h2>¿Puedo aprender los dos a la vez?</h2>
<p>No recomendado para principiantes — genera confusión. Aprende una variante bien hasta B1 y luego adapta a la otra. La gramática es 95% idéntica; el vocabulario y la pronunciación divergen. Alguien con PB B2 puede adaptarse al PE en 2–3 meses de exposición intensa.</p>

<h2>WeLearn y el portugués</h2>
<p>En WeLearn enseñamos principalmente PB con conciencia de las variantes — explicamos las diferencias cuando son relevantes para el objetivo del estudiante. Si tu meta es Portugal, adaptamos el programa. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20portugu%C3%A9s%20y%20no%20s%C3%A9%20si%20estudiar%20el%20brasile%C3%B1o%20o%20el%20europeo.%20%C2%BFMe%20pueden%20orientar%3F" target="_blank" rel="noopener noreferrer">Escríbenos y te orientamos según tu objetivo</a>.</p>
<p>Lee también: <a href="/blog/celpe-bras-que-es-como-prepararse">Celpe-Bras: qué es y cómo prepararse</a> y <a href="/blog/migrar-a-portugal-nivel-ingles-o-portugues-requisitos">Migrar a Portugal: nivel de inglés o portugués requerido</a>.</p>
    `,
  },

  // ── Article 99 ───────────────────────────────────────────────────────────────
  {
    slug: 'toefl-ibt-estructura-completa-y-estrategia-2026',
    title: 'TOEFL iBT 2026: estructura completa, puntajes y estrategia por sección',
    description: 'Guía del TOEFL iBT vigente desde enero de 2026: Reading y Listening adaptativos, tareas de las cuatro secciones y escala de 1 a 6.',
    metaTitle: 'TOEFL iBT 2026: estructura, puntajes y estrategia',
    metaDescription:
      'Estructura TOEFL iBT vigente desde enero de 2026: tareas, tiempos base, adaptación y escala principal de 1 a 6.',
    date: '2026-05-31',
    updatedDate: '2026-08-21',
    readTime: 12,
    category: 'TOEFL',
    tags: ['TOEFL', 'iBT', 'estructura', 'estrategia', 'puntaje', '2026'],
    body: `
<p><strong>Revisión editorial del 21 de agosto de 2026.</strong> Esta página refleja el TOEFL iBT vigente desde el 21 de enero de 2026. El rediseño cambió las tareas, volvió adaptativas Reading y Listening y estableció una escala principal de 1 a 6.</p>

<h2>Estructura del TOEFL iBT vigente</h2>
<table>
  <thead><tr><th>Sección</th><th>Base publicada</th><th>Tareas</th></tr></thead>
  <tbody>
    <tr><td>Reading</td><td>30 minutos · 50 ítems</td><td>Complete the Words; Read in Daily Life; Read an Academic Passage</td></tr>
    <tr><td>Listening</td><td>29 minutos · 47 ítems</td><td>Listen and Choose a Response; Conversation; Announcement; Academic Talk</td></tr>
    <tr><td>Writing</td><td>23 minutos · 12 ítems</td><td>Build a Sentence; Write an Email; Write for an Academic Discussion</td></tr>
    <tr><td>Speaking</td><td>8 minutos · 11 ítems</td><td>Listen and Repeat; Take an Interview</td></tr>
  </tbody>
</table>
<p>El examen completo tarda cerca de dos horas incluyendo instrucciones. Reading y Listening son adaptativos, de modo que su duración o número de ítems puede variar respecto de la base. El resultado principal se informa de 1 a 6; ETS mantiene un equivalente global de 0 a 120 durante la transición.</p>

<h2>Reading: tres tareas, dos ritmos</h2>
<ul>
  <li><strong>Complete the Words</strong>: reconstruye letras usando gramática y sentido global. Lee la oración completa antes de llenar un espacio.</li>
  <li><strong>Read in Daily Life</strong>: busca propósito, condiciones y datos en mensajes o avisos funcionales.</li>
  <li><strong>Read an Academic Passage</strong>: separa idea central, evidencia e inferencia. Vuelve al fragmento que justifica la opción.</li>
</ul>
<p>No estudies Reading como dos pasajes fijos del formato anterior. Entrena por tarea y compara precisión y tiempo dentro de cada módulo.</p>

<h2>Listening: de una respuesta breve a una charla académica</h2>
<ul>
  <li><strong>Choose a Response</strong>: identifica intención y respuesta pragmáticamente adecuada; no necesitas tomar notas.</li>
  <li><strong>Conversation y Announcement</strong>: registra propósito, cambio, fecha o acción requerida.</li>
  <li><strong>Academic Talk</strong>: anota tema, dos o tres relaciones y ejemplos, sin intentar transcribir.</li>
</ul>
<p>El audio corto no es una anomalía: es una familia oficial. La dificultad de la sección solo se aprecia al revisar el conjunto de las cuatro tareas.</p>

<h2>Writing: precisión, email y discusión</h2>
<ul>
  <li><strong>Build a Sentence</strong>: conserva el significado y corrige el orden gramatical.</li>
  <li><strong>Write an Email</strong>: responde a la situación, incluye cada propósito y ajusta el registro al destinatario.</li>
  <li><strong>Academic Discussion</strong>: toma posición, da una razón desarrollada y conéctala con la conversación.</li>
</ul>
<p>Integrated Writing pertenece al formato anterior. Puede servir como práctica de síntesis, pero no sustituye ninguna de las tres tareas vigentes.</p>

<h2>Speaking: memoria oral e interacción simulada</h2>
<ul>
  <li><strong>Listen and Repeat</strong>: conserva significado, palabras funcionales y entonación sin añadir ideas.</li>
  <li><strong>Take an Interview</strong>: responde directamente, desarrolla una razón y agrega un ejemplo concreto cuando el tiempo lo permita.</li>
</ul>
<p>Las antiguas cuatro tareas independientes e integradas ya no son el formato principal. Practica con micrófono y escucha la grabación para detectar omisiones, pausas y pérdida de claridad.</p>

<h2>Cómo definir tu objetivo de resultado</h2>
<p>No existe un mínimo universal por universidad o país. Consulta la página del programa y confirma banda total, mínimo por sección, versión aceptada y vigencia. Si el requisito aún aparece sobre 120, usa la equivalencia de ETS y pide confirmación a admisiones; no extrapoles el requisito de otra facultad.</p>

<h2>Práctica TOEFL 2026 en WeLearn</h2>
<p>Empieza por el <a href="/practica/toefl">mapa de las cuatro secciones</a> y luego haz uno de nuestros <a href="/examenes/toefl">20 simulacros originales</a>. Los simulacros siguen las familias de tareas actuales y sirven para comparar intentos, pero tienen formato fijo: no son pruebas oficiales ni reproducen el algoritmo adaptativo de ETS.</p>
<p>Lee también: <a href="/blog/toefl-ibt-vs-toefl-essentials-cual-elegir-2026">TOEFL iBT vs TOEFL Essentials</a> y <a href="/blog/toefl-speaking-integrated-tasks-como-responder">TOEFL Speaking 2026: tareas y práctica</a>.</p>
    `,
  },

  // ── Article 100 ──────────────────────────────────────────────────────────────
  {
    slug: 'italiano-para-ciudadania-italiana-nivel-b1',
    title: 'Italiano para ciudadanía italiana: qué nivel se exige y cómo prepararse',
    description: 'Desde 2021, Italia exige un examen de italiano B1 para obtener la ciudadanía por naturalización. Guía completa para latinoamericanos con ascendencia italiana.',
    metaTitle: 'Italiano para la ciudadanía: qué nivel se exige',
    metaDescription:
      'Italia exige un B1 de italiano para la ciudadanía por naturalización desde 2021. Qué examen vale, quién queda exento y cómo prepararlo.',
    date: '2026-05-31',
    readTime: 10,
    category: 'Italiano',
    tags: ['Italiano', 'ciudadanía italiana', 'B1', 'jus sanguinis', 'CILS', 'CELI'],
    body: `
<h2>El nuevo requisito de italiano B1 para ciudadanía por naturalización</h2>
<p>Desde diciembre de 2021, Italia exige que los solicitantes de ciudadanía italiana por naturalización (no por ascendencia / jus sanguinis) demuestren un nivel B1 de italiano certificado. Esta medida, introducida por la Legge 132/2018 pero implementada progresivamente, aplica específicamente a:</p>
<ul>
  <li>Ciudadanía por residencia legal de 10 años en Italia</li>
  <li>Ciudadanía por matrimonio con ciudadano italiano</li>
  <li>Ciudadanía por naturalización en casos especiales</li>
</ul>
<p>Importante: la ciudadanía por <strong>jus sanguinis</strong> (ascendencia italiana) NO requiere examen de idioma — se tramita en el consulado y no hay requisito lingüístico formal.</p>

<h2>¿Quiénes son los latinoamericanos más afectados?</h2>
<p>Hay dos perfiles principales de latinoamericanos que buscan ciudadanía italiana:</p>
<ol>
  <li><strong>Jus sanguinis</strong>: colombianos, argentinos, brasileños, venezolanos con bisabuelos o tatarabuelos italianos emigrados en el siglo XIX–XX. No necesitan B1 para la ciudadanía, pero sí para vivir e integrarse en Italia.</li>
  <li><strong>Naturalización</strong>: latinoamericanos que ya viven en Italia (estudiantes, trabajadores, cónyuges) y tras 10 años de residencia quieren la ciudadanía. Para estos, el B1 es obligatorio.</li>
</ol>

<h2>Certificados de italiano B1 aceptados por el gobierno italiano</h2>
<p>El Ministerio dell'Interno acepta certificaciones de organismos acreditados. Los más relevantes para candidatos latinoamericanos:</p>
<table>
  <thead><tr><th>Institución</th><th>Certificado B1</th><th>Disponible en Colombia</th></tr></thead>
  <tbody>
    <tr><td>Università per Stranieri di Siena</td><td>CILS B1</td><td>Sí (centros autorizados)</td></tr>
    <tr><td>Università per Stranieri di Perugia</td><td>CELI 2 (B1)</td><td>Sí (centros autorizados)</td></tr>
    <tr><td>Società Dante Alighieri</td><td>PLIDA B1</td><td>Sí (sede en Bogotá)</td></tr>
    <tr><td>AIL Roma</td><td>IT B1</td><td>Limitado</td></tr>
  </tbody>
</table>
<p>El CILS y el CELI son los más reconocidos y exigidos explícitamente en los formularios del consolato. Si tu trámite es ante un consulado italiano en Colombia, verifica qué certificados aceptan.</p>

<h2>Qué evalúa el CILS B1 — estructura del examen</h2>
<p>El CILS B1 tiene 5 secciones:</p>
<ol>
  <li><strong>Ascolto (escucha)</strong>: 20 min — 2 textos orales con preguntas de selección múltiple</li>
  <li><strong>Analisi delle strutture di comunicazione</strong>: 30 min — gramática y vocabulario en contexto</li>
  <li><strong>Lettura (lectura)</strong>: 50 min — 3 textos con preguntas de comprensión</li>
  <li><strong>Scrittura (escritura)</strong>: 60 min — 2 tareas escritas (email o carta + texto breve)</li>
  <li><strong>Produzione orale (habla)</strong>: 8–10 min — entrevista con examinador sobre temas cotidianos</li>
</ol>
<p>Puntaje mínimo para aprobar cada sección: generalmente el 75% del puntaje máximo de esa parte.</p>

<h2>Cuánto tiempo se necesita para llegar a B1 de italiano</h2>
<p>Para hispanohablantes, el italiano es uno de los idiomas más accesibles — comparte 80%+ del vocabulario con el español. Tiempos estimados:</p>
<ul>
  <li><strong>Principiante absoluto → A1</strong>: 1–2 meses (6 h/semana)</li>
  <li><strong>A1 → A2</strong>: 2 meses</li>
  <li><strong>A2 → B1</strong>: 3–4 meses</li>
  <li><strong>Total desde cero → B1</strong>: 5–8 meses con estudio constante</li>
</ul>
<p>Para alguien que ya tiene español sólido, el B1 de italiano es alcanzable en 4–6 meses si estudia con disciplina.</p>

<h2>Tramitar la ciudadanía italiana desde Colombia</h2>
<p>El proceso de jus sanguinis se tramita en el Consulado de Italia en Bogotá (cubre todo Colombia). Los pasos generales:</p>
<ol>
  <li>Obtener actas de nacimiento, matrimonio y defunción de antepasados italianos (con apostilla)</li>
  <li>Certificados colombianos (nacimiento, matrimonio, antecedentes)</li>
  <li>Traducción oficial al italiano</li>
  <li>Turno en el consulado (el tiempo de espera varía de 1–4 años dependiendo del volumen)</li>
  <li>Entrevista consulado + presentación de documentos</li>
</ol>
<p>El idioma italiano no es requisito para jus sanguinis — pero cuando viajas a Italia para verificar o si el proceso continúa allá, tener al menos A2–B1 facilita enormemente el trámite.</p>

<h2>WeLearn y el italiano para ciudadanía</h2>
<p>Trabajamos con familias latinoamericanas en proceso de ciudadanía italiana — jus sanguinis y naturalización. El programa va de cero a B1 con énfasis en las habilidades del CILS o CELI. <a href="https://wa.me/573005004253?text=Hola%2C%20estoy%20tramitando%20la%20ciudadan%C3%ADa%20italiana%20y%20necesito%20aprender%20italiano%20hasta%20B1.%20%C2%BFTienen%20programa%3F" target="_blank" rel="noopener noreferrer">Escríbenos con tu situación actual</a>.</p>
<p>Lee también: <a href="/blog/ciudadania-italiana-italiano-b1-requisito">Ciudadanía italiana y el requisito de italiano B1</a> y <a href="/blog/cils-celi-certificacion-italiano-colombia">CILS y CELI: certificaciones de italiano en Colombia</a>.</p>
    `,
  },
  // ── Article 101 ──────────────────────────────────────────────────────────────
  {
    slug: 'ielts-speaking-parte-2-cue-card-como-hablar-2-minutos',
    title: 'IELTS Speaking Parte 2: cómo hablar 2 minutos sobre cualquier tema',
    description: 'La Parte 2 del IELTS Speaking es la que más candidatos temen. Aprende la estructura, técnicas de extensión y cómo preparar temas frecuentes para hablar con fluidez.',
    metaTitle: 'IELTS Speaking Parte 2: hablar dos minutos seguidos',
    metaDescription:
      'La cue card es lo que más se teme. Qué estructura usar, cómo alargar sin repetirte y qué temas conviene llevar preparados.',
    date: '2026-05-31',
    readTime: 9,
    category: 'IELTS',
    tags: ['IELTS', 'Speaking', 'cue card', 'banda 7', 'fluidez'],
    body: `
<h2>Qué es la Parte 2 del IELTS Speaking</h2>
<p>El IELTS Speaking tiene 3 partes. La Parte 2 — también llamada <strong>Long Turn</strong> o <strong>Cue Card</strong> — es donde el candidato habla solo durante 1–2 minutos sobre un tema dado. El evaluador entrega una tarjeta (cue card) con el tema y 3–4 puntos guía. Tienes 1 minuto para prepararte con papel y lápiz, y luego debes hablar por al menos 1 minuto (idealmente 2 minutos).</p>
<p>Ejemplo de cue card:</p>
<blockquote>
<em>Describe a book you have read that you found interesting.<br>
You should say:<br>
— what the book was about<br>
— why you decided to read it<br>
— what you found interesting about it<br>
And explain whether you would recommend it to others.</em>
</blockquote>

<h2>Por qué la Parte 2 es difícil</h2>
<ul>
  <li>Hablar solo 2 minutos sin interrupciones ni preguntas de apoyo es culturalmente inusual</li>
  <li>El nerviosismo puede bloquear el vocabulario justo cuando más se necesita</li>
  <li>Muchos candidatos se quedan sin ideas a los 45 segundos</li>
  <li>La monitorización excesiva (autocorregirse mentalmente) fragmenta el discurso</li>
</ul>

<h2>Estructura universal para cualquier cue card</h2>
<p>Usa esta estructura PREP (Point → Reason → Example → Point again):</p>
<ol>
  <li><strong>Introducción (10–15 seg)</strong>: nombra el tema y da contexto. "I'd like to talk about..."</li>
  <li><strong>Primer punto guía (20–25 seg)</strong>: responde el primero de los bullet points con una oración principal + desarrollo</li>
  <li><strong>Segundo punto guía (20–25 seg)</strong>: segundo bullet</li>
  <li><strong>Tercer punto guía (20–25 seg)</strong>: tercer bullet</li>
  <li><strong>Punto final (15–20 seg)</strong>: el último bullet o una conclusión/reflexión personal</li>
</ol>
<p>Total: ~1 min 30 seg a 2 min. No necesitas más.</p>

<h2>Técnicas de extensión: cómo añadir tiempo de calidad</h2>
<p>Cuando te quedas sin ideas, usa estas técnicas para extender naturalmente:</p>
<ul>
  <li><strong>Contraste temporal</strong>: "When I was younger, I used to... but nowadays..."</li>
  <li><strong>Consecuencias</strong>: "Because of this, I became more interested in... which led me to..."</li>
  <li><strong>Comparación</strong>: "Compared to other [books/places/people], this one was particularly..."</li>
  <li><strong>Emoción</strong>: "What struck me most was... I remember feeling..."</li>
  <li><strong>Contrafactual</strong>: "If I hadn't [read that book/visited that place], I probably would never have..."</li>
</ul>

<h2>Los temas más frecuentes en la Parte 2 y cómo prepararlos</h2>
<p>El IELTS recicla categorías temáticas. Prepara historias personales para estos grupos:</p>
<ul>
  <li><strong>Personas</strong>: alguien que admiras, un amigo importante, una persona que te influyó</li>
  <li><strong>Lugares</strong>: un lugar que visitaste, tu ciudad favorita, un lugar que quieres visitar</li>
  <li><strong>Objetos</strong>: algo que recibiste de regalo, un objeto importante, una foto especial</li>
  <li><strong>Actividades</strong>: un hobby, un deporte, algo que haces para relajarte</li>
  <li><strong>Experiencias</strong>: un viaje, un logro, un momento difícil, algo que aprendiste</li>
  <li><strong>Medios</strong>: un libro, una película, una canción, un programa de TV</li>
</ul>
<p>Prepara 1–2 historias por categoría antes del examen. Cualquier cue card cae en una de estas 6 categorías.</p>

<h2>El minuto de preparación: cómo usarlo</h2>
<ol>
  <li>Lee la cue card completa (10 segundos)</li>
  <li>Decide exactamente qué historia o ejemplo vas a usar (10 segundos)</li>
  <li>Escribe 2–3 palabras clave por bullet point — no frases completas (30 segundos)</li>
  <li>Decide tu primera oración de apertura (10 segundos)</li>
</ol>
<p>No intentes escribir todo lo que vas a decir — es contraproducente. Las palabras clave son suficientes para guiarte.</p>

<h2>Vocabulario de cohesión para la Parte 2</h2>
<p>Usa estos conectores para hacer el discurso fluido y natural:</p>
<ul>
  <li><strong>Para iniciar</strong>: "I'd like to talk about...", "The [book/place] I have in mind is..."</li>
  <li><strong>Para añadir</strong>: "What's more...", "On top of that...", "Another thing I remember is..."</li>
  <li><strong>Para concluir</strong>: "Overall...", "Looking back on it...", "To sum up my experience..."</li>
  <li><strong>Para ganar tiempo</strong>: "That's an interesting question...", "Let me think about that for a moment..." (solo en partes 1 y 3 — en parte 2 hablas directamente)</li>
</ul>

<h2>Error más común: hablar de lo que sabes, no de lo que te piden</h2>
<p>Si la cue card pide "describe a time when you helped someone" y hablas de tu trabajo de voluntariado en general (no de una experiencia específica), el evaluador lo nota. Task Achievement en Speaking exige responder exactamente lo que pide la tarjeta, no el tema más amplio.</p>

<h2>WeLearn y la preparación IELTS Speaking</h2>
<p>Practicamos las 3 partes del Speaking con simulacros grabados y retroalimentación específica por banda. La Parte 2 se trabaja con cue cards reales del banco de preguntas actual. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20mejorar%20mi%20IELTS%20Speaking%20y%20la%20Parte%202.%20%C2%BFTienen%20clases%20de%20practica%3F" target="_blank" rel="noopener noreferrer">Escríbenos y simulamos tu examen esta semana</a>.</p>
<p>Lee también: <a href="/blog/ielts-speaking-fluency-coherence-como-mejorar-banda">IELTS Speaking: fluidez y coherencia para subir tu banda</a> y <a href="/blog/ielts-de-banda-6-a-banda-7-que-cambia">De banda 6 a banda 7: qué cambia</a>.</p>
    `,
  },

  // ── Article 102 ──────────────────────────────────────────────────────────────
  {
    slug: 'ingles-para-profesionales-de-salud-colombia',
    title: 'Inglés para profesionales de salud en Colombia: médicos, enfermeros y fisioterapeutas',
    description: 'El inglés es clave para acceder a literatura médica internacional, congresos y oportunidades laborales. Guía para profesionales de salud colombianos que quieren mejorar su inglés.',
    metaTitle: 'Inglés para profesionales de la salud en Colombia',
    metaDescription:
      'Para médicos, enfermeros y fisioterapeutas: qué inglés hace falta para leer literatura médica, ir a congresos y optar a plazas fuera.',
    date: '2026-05-31',
    readTime: 9,
    category: 'Inglés',
    tags: ['Inglés', 'medicina', 'salud', 'profesional', 'C1', 'vocabulario médico'],
    body: `
<h2>Por qué el inglés es esencial en las profesiones de salud</h2>
<p>El 95% de la investigación médica publicada en revistas de alto impacto está en inglés. <em>The Lancet, NEJM, JAMA, BMJ, Nature Medicine</em> — sin inglés, accedes a esa ciencia con meses de retraso (cuando hay traducción) o no accedes. Para un médico, enfermero, fisioterapeuta, nutricionista o cualquier profesional de salud colombiano, el inglés ya no es un lujo: es una herramienta profesional básica.</p>
<p>Además de la literatura, el inglés abre:</p>
<ul>
  <li>Rotaciones clínicas y congresos internacionales</li>
  <li>Maestrías y doctorados en universidades anglófonas</li>
  <li>Telemedicina con pacientes internacionales</li>
  <li>Oportunidades laborales en Canadá, Estados Unidos, Australia, Reino Unido</li>
  <li>Investigación y publicación de papers</li>
</ul>

<h2>Niveles de inglés y lo que habilita cada uno</h2>
<table>
  <thead><tr><th>Nivel</th><th>Lo que puedes hacer en medicina</th></tr></thead>
  <tbody>
    <tr><td>A2</td><td>Leer artículos simples con diccionario. Presentarte en un congreso en lo básico.</td></tr>
    <tr><td>B1</td><td>Entender abstract de papers. Comunicarte con colegas internacionales por email.</td></tr>
    <tr><td>B2</td><td>Leer papers completos con fluidez. Participar en discusiones académicas. Presentar un caso clínico.</td></tr>
    <tr><td>C1</td><td>Publicar papers. Hacer rotaciones clínicas. Entrevistas de residencia. Congresos internacionales.</td></tr>
    <tr><td>C2</td><td>Nativo efectivo. Práctica clínica independiente en país angloparlante.</td></tr>
  </tbody>
</table>

<h2>Vocabulario médico clave por especialidad</h2>
<h3>Medicina interna y urgencias</h3>
<ul>
  <li>Chief complaint, presenting symptoms, clinical history</li>
  <li>Vital signs: blood pressure (BP), heart rate (HR), respiratory rate (RR), O2 saturation (SpO2)</li>
  <li>Physical exam: auscultation, percussion, palpation, inspection</li>
  <li>Differential diagnosis, rule out, work-up</li>
  <li>SOAP note: Subjective, Objective, Assessment, Plan</li>
</ul>
<h3>Enfermería</h3>
<ul>
  <li>Nursing care plan, nursing diagnoses, outcomes, interventions</li>
  <li>Medication administration: PO (per os), IV (intravenous), IM, SQ</li>
  <li>Patient safety, fall prevention, pressure ulcer prevention</li>
  <li>Handoff / shift report: SBAR (Situation, Background, Assessment, Recommendation)</li>
</ul>
<h3>Fisioterapia</h3>
<ul>
  <li>Range of motion (ROM), muscle strength, functional mobility</li>
  <li>Therapeutic exercise, manual therapy, neuromuscular reeducation</li>
  <li>Gait analysis, balance training, proprioception</li>
  <li>ICF (International Classification of Functioning) framework</li>
</ul>

<h2>Cómo leer un paper médico en inglés — metodología</h2>
<p>Leer un paper no es leer de inicio a fin. La estrategia más eficiente para profesionales ocupados:</p>
<ol>
  <li><strong>Abstract</strong> (1 min): ¿de qué trata y qué encontró?</li>
  <li><strong>Introduction</strong> (2 min): contexto y pregunta de investigación</li>
  <li><strong>Results</strong> (3–5 min): tablas, gráficos, hallazgos principales</li>
  <li><strong>Conclusion/Discussion</strong> (3 min): implicaciones clínicas</li>
  <li><strong>Methods</strong>: solo si necesitas evaluar la validez del estudio</li>
</ol>
<p>Con B2 de inglés puedes aplicar esta metodología y extraer el valor clínico en 10 minutos por paper.</p>

<h2>El inglés médico vs. el inglés general — qué estudiar primero</h2>
<p>Error frecuente: esperar a tener inglés "perfecto" antes de estudiar vocabulario médico. La realidad: el vocabulario médico en inglés es en gran parte de origen latino — y como hispanohablante, ya lo reconoces. <em>Hypertension, inflammation, cardiovascular, neurological, hepatic, renal, pulmonary</em> — estas palabras ya las entiendes. Tu ventaja natural como hispanohablante en inglés médico es mayor que en inglés coloquial.</p>
<p>Estrategia recomendada:</p>
<ul>
  <li>Estudia inglés general hasta B1</li>
  <li>Desde B1, integra vocabulario médico específico a tu área</li>
  <li>Lee 1 abstract por día en inglés (PubMed, Cochrane)</li>
  <li>Escucha 1 podcast médico por semana (NEJM Quick Takes, The Lancet Voice, British Medical Journal)</li>
</ul>

<h2>Recursos gratuitos para profesionales de salud</h2>
<ul>
  <li><strong>PubMed</strong>: acceso gratuito a millones de abstracts y muchos papers completos (PubMed Central)</li>
  <li><strong>Cochrane Library</strong>: revisiones sistemáticas en inglés — los abstracts son gratuitos</li>
  <li><strong>BMJ Open</strong>: journal de acceso abierto, papers completos gratis</li>
  <li><strong>NEJM Quick Takes</strong>: videos de 5 minutos resumiendo los mejores papers de la semana</li>
  <li><strong>Medscape en inglés</strong>: noticias, guías clínicas, CME — cambia la configuración al inglés</li>
</ul>

<h2>WeLearn y el inglés para profesionales de salud</h2>
<p>Diseñamos programas de inglés para médicos, enfermeros y fisioterapeutas que necesitan inglés funcional — desde leer papers hasta entrevistas para residencia o trabajo en el exterior. El programa se adapta a horarios de guardia y rotaciones. <a href="https://wa.me/573005004253?text=Hola%2C%20soy%20profesional%20de%20salud%20y%20quiero%20mejorar%20mi%20ingl%C3%A9s%20m%C3%A9dico.%20%C2%BFTienen%20un%20programa%20para%20m%C3%AD%3F" target="_blank" rel="noopener noreferrer">Escríbenos con tu especialidad y nivel actual</a>.</p>
<p>Lee también: <a href="/blog/ingles-para-residencia-medica-en-estados-unidos">Inglés para médicos que quieren hacer residencia en Estados Unidos</a> y <a href="/blog/ingles-b2-c1-para-trabajo-remoto-global">Inglés B2–C1 para trabajo remoto y global</a>.</p>
    `,
  },

  // ── Article 103 ──────────────────────────────────────────────────────────────
  {
    slug: 'migrar-a-espana-nivel-ingles-y-espanol-que-necesitas',
    title: 'Español e inglés para vivir en España: qué nivel necesitas de cada uno',
    description: 'España es el segundo destino migratorio de colombianos. Analizamos si necesitas inglés, cuánto importa, y qué idiomas abren más puertas en el mercado laboral español.',
    metaTitle: 'Vivir en España: qué nivel de inglés y español necesitas',
    metaDescription:
      'España es el segundo destino migratorio de los colombianos. Cuánto importa el inglés allí, para qué empleos, y qué idiomas abren más puertas.',
    date: '2026-05-31',
    readTime: 9,
    category: 'Migración',
    tags: ['Migración', 'España', 'inglés', 'visa', 'trabajo', 'B2'],
    body: `
<h2>La paradoja del inglés para colombianos en España</h2>
<p>España es el país con más colombianos en el exterior después de Estados Unidos. Y tiene una paradoja lingüística: los colombianos ya hablan el idioma del país de destino — el español. Entonces, ¿para qué sirve el inglés en España?</p>
<p>Más de lo que parece. El mercado laboral español, especialmente en tecnología, turismo internacional, finanzas y multinacionales con sede en España, premia enormemente el inglés. En sectores como IT, el inglés B2 puede significar la diferencia entre un salario de €22,000 y uno de €35,000 al año.</p>

<h2>Visas para colombianos en España</h2>
<h3>Visa de trabajo por cuenta ajena</h3>
<p>Un empleador español te ofrece un contrato. El requisito lingüístico lo pone el empleador, no la visa. Para la mayoría de sectores, el español es suficiente. Para multinacionales y tecnología, piden inglés B2 o C1.</p>

<h3>Visa Nómada Digital</h3>
<p>La visa de nómada digital española (aprobada en 2023) es para trabajadores remotos con empleador fuera de España. No hay requisito oficial de inglés, pero si tu empleador es internacional, ya tienes inglés de trabajo. El trámite consular se hace en español.</p>

<h3>Arraigo laboral → residencia</h3>
<p>Tras 2 años de trabajo con contrato en España, puedes solicitar el arraigo laboral. Sin requisito de idioma adicional (ya tienes el español).</p>

<h3>Ciudadanía española — el plazo más corto del mundo para latinoamericanos</h3>
<p>Colombia tiene tratado con España: solo 2 años de residencia legal para pedir la ciudadanía (vs. 10 para otros países). Para el examen de conocimientos constitucionales (CCSE) el idioma es el español. Para el DELE A2 requerido, el español es el idioma — pero el nivel es muy bajo para un colombiano nativo.</p>

<h2>¿Dónde el inglés sí marca la diferencia en España?</h2>
<h3>Tecnología y startups</h3>
<p>Madrid y Barcelona tienen ecosistemas tech crecientes con empresas internacionales. Empresas como Cabify, Glovo, Factorial, Typeform y decenas de startups de inversión internacional trabajan en inglés internamente. Los desarrolladores con inglés C1 ganan €15,000–€25,000 más que los que solo tienen español.</p>

<h3>Turismo y hostelería internacional</h3>
<p>Hoteles de 4–5 estrellas, cruceros con sede en España, agencias de viaje internacionales — inglés B2 mínimo para posiciones de guest relations, concierge y management.</p>

<h3>Banca y finanzas</h3>
<p>BBVA, Santander, CaixaBank tienen operaciones globales. Las posiciones de análisis financiero, trading y consultoría estratégica requieren inglés fluido para comunicarse con clientes y contrapartes internacionales.</p>

<h3>Consultoría y big four</h3>
<p>Deloitte, PwC, KPMG, EY en España trabajan en inglés con clientes multinacionales. Para profesionales con perfil internacional (contadores, abogados, ingenieros), el inglés C1 es casi obligatorio para avanzar más allá del nivel junior.</p>

<h2>Inglés vs. catalán en España</h2>
<p>Un punto que muchos colombianos no anticipan: en Cataluña (Barcelona), el catalán es co-oficial y algunas administraciones lo prefieren. Para trabajar en el sector público catalán, el catalán es más útil que el inglés. Para el sector privado y startups, el inglés supera al catalán en utilidad práctica.</p>
<p>En Madrid, Andalucía, Valencia y otras regiones: inglés es la segunda lengua práctica. No hay ambigüedad.</p>

<h2>Comparativa: inglés en España vs. otros destinos europeos</h2>
<table>
  <thead><tr><th>País</th><th>Inglés en el mercado laboral</th><th>Idioma local necesario</th></tr></thead>
  <tbody>
    <tr><td>España</td><td>Muy valorado, no obligatorio en todos los sectores</td><td>Español (ya lo tienes)</td></tr>
    <tr><td>Portugal</td><td>Útil, pero el portugués es prioritario</td><td>Portugués B1–B2</td></tr>
    <tr><td>Alemania</td><td>Útil en tech; alemán sigue siendo esencial</td><td>Alemán B1–B2 mínimo</td></tr>
    <tr><td>Países Bajos</td><td>Muy alto — muchas empresas trabajan 100% en inglés</td><td>Holandés deseable pero no obligatorio</td></tr>
    <tr><td>Francia</td><td>Útil en multinacionales; el francés es la norma</td><td>Francés B2 mínimo</td></tr>
  </tbody>
</table>

<h2>Nivel de inglés recomendado por perfil</h2>
<ul>
  <li><strong>Hostelería, comercio, administración local</strong>: B1 suficiente en muchos casos</li>
  <li><strong>Educación, salud pública</strong>: B1–B2 para acceder a mejores posiciones</li>
  <li><strong>Tecnología, startups, consultoras</strong>: B2 mínimo, C1 ideal</li>
  <li><strong>Finanzas internacionales, trading, investment banking</strong>: C1–C2</li>
  <li><strong>Nómada digital con empleador internacional</strong>: depende del empleador; generalmente B2+</li>
</ul>

<h2>WeLearn y el inglés para Colombia → España</h2>
<p>Preparamos candidatos que quieren migrar a España con inglés suficiente para el mercado laboral objetivo. El programa se enfoca en inglés profesional — emails, reuniones, presentaciones — en el contexto de tu sector. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20migrar%20a%20Espa%C3%B1a%20y%20necesito%20mejorar%20mi%20ingl%C3%A9s%20profesional.%20%C2%BFTienen%20un%20programa%3F" target="_blank" rel="noopener noreferrer">Escríbenos y comenzamos con tu diagnóstico</a>.</p>
<p>Lee también: <a href="/blog/migrar-a-portugal-nivel-ingles-o-portugues-requisitos">Migrar a Portugal: inglés o portugués — qué necesitas</a> y <a href="/blog/ingles-b2-c1-para-trabajo-remoto-global">Inglés B2–C1 para trabajo remoto y global</a>.</p>
    `,
  },

  // ── Article 104 ──────────────────────────────────────────────────────────────
  {
    slug: 'frances-para-vivir-en-canada-diferencias-ingles-frances',
    title: 'Francés para vivir en Canadá: cuándo es más valioso que el inglés',
    description: 'En Quebec y ciertas provincias de Canadá, el francés puede ser más importante que el inglés para conseguir residencia y trabajo. Guía para colombianos.',
    metaTitle: 'Francés en Canadá: cuándo vale más que el inglés',
    metaDescription:
      'En Quebec y otras provincias el francés pesa más que el inglés para la residencia y el empleo. Cuándo conviene priorizarlo.',
    date: '2026-05-31',
    readTime: 10,
    category: 'Francés',
    tags: ['Francés', 'Canadá', 'Quebec', 'migración', 'TCF', 'TEF'],
    body: `
<h2>Canadá tiene dos lenguas oficiales — y eso cambia todo</h2>
<p>La mayoría de colombianos piensa en Canadá como un destino de inglés. Pero Canadá es bilingüe — inglés y francés son co-oficiales en el gobierno federal, y Quebec (la provincia más grande por territorio) tiene el francés como único idioma oficial. En 2026, el gobierno canadiense ha aumentado significativamente los cupos de inmigración francófona como parte de su Plan de Inmigración Francófona.</p>
<p>Resultado: tener francés abre puertas de residencia que el inglés solo no abre.</p>

<h2>Vías de inmigración donde el francés es clave</h2>
<h3>Express Entry — puntos por francés</h3>
<p>En el sistema Express Entry, hablar francés da puntos adicionales de CRS (Comprehensive Ranking System):</p>
<ul>
  <li>Francés nivel CLB 7+ + inglés CLB 5+: <strong>25 puntos adicionales</strong></li>
  <li>Francés nivel CLB 7+ sin requisito de inglés: <strong>50 puntos adicionales</strong></li>
</ul>
<p>En un sistema donde la diferencia entre ser invitado o no puede ser 5–10 puntos, el francés puede ser decisivo para perfiles que no llegan al corte por factores como edad o experiencia.</p>

<h3>Quebec Skilled Worker (QSWP)</h3>
<p>Quebec tiene su propio sistema de selección de inmigrantes. El francés da entre 6 y 16 puntos (de un máximo posible de 100 en la grille de sélection). Un solicitante con francés B2 tiene ventaja significativa sobre uno sin francés. El proceso: selección de Quebec → luego solicitud federal de residencia permanente.</p>

<h3>Francophone Mobility Program</h3>
<p>Permite trabajar fuera de Quebec en posiciones francófonas con permiso de trabajo simplificado. Las provincias de New Brunswick, Ontario franco (Ottawa, Sudbury), Manitoba y Alberta tienen comunidades francófonas activas que acogen inmigrantes con francés.</p>

<h2>Exámenes de francés aceptados por IRCC (Immigration, Refugees and Citizenship Canada)</h2>
<table>
  <thead><tr><th>Examen</th><th>Organismo</th><th>Equivalencia CLB</th></tr></thead>
  <tbody>
    <tr><td>TEF Canada</td><td>CCIP (Chambre de commerce)</td><td>El más aceptado para Express Entry</td></tr>
    <tr><td>TCF Canada</td><td>France Éducation International</td><td>También aceptado por IRCC</td></tr>
    <tr><td>DELF/DALF</td><td>Alliance Française / Ministerio de Francia</td><td>No aceptado directamente por IRCC para EE</td></tr>
  </tbody>
</table>
<p>Nota importante: para Express Entry y Quebec, IRCC solo acepta TEF Canada y TCF Canada — no el DELF. El DELF es válido para otras cosas (universidades, empleadores) pero no para el proceso de inmigración.</p>

<h2>¿Qué nivel de francés necesito para los 25 puntos de Express Entry?</h2>
<p>Para los 25 puntos extra (French + English): necesitas CLB 7 en francés, que equivale aproximadamente a:</p>
<ul>
  <li>TEF Canada: 207–232 (comprensión oral), 226–270 (expresión escrita)</li>
  <li>TCF Canada: 549–610 (comprensión oral), 14–16 (expresión escrita)</li>
</ul>
<p>CLB 7 en francés corresponde aproximadamente a NCLC B2 — nivel intermedio-alto.</p>

<h2>Vivir en Quebec: el francés en la vida diaria</h2>
<p>Quebec es una sociedad mayoritariamente francófona. El inglés se habla en Montreal (especialmente el barrio de Côte-des-Neiges, Plateau Mont-Royal) pero en el resto de la provincia — Quebec City, Laval, Longueuil, Sherbrooke, Trois-Rivières — el francés es el idioma de trabajo, administración, salud y vida social.</p>
<p>Para integrarse y progresar en Quebec más allá de Montreal, el francés B2 es el mínimo práctico. Muchos colombianos en Quebec confirman que su inglés no les sirvió tanto como esperaban — y que aprender francés fue la clave de su integración.</p>

<h2>Francés + inglés = máxima empleabilidad en Canadá</h2>
<p>La combinación más poderosa en el mercado laboral canadiense: inglés C1 + francés B2. Un profesional bilingüe en ambas lenguas oficiales tiene acceso al 100% del mercado laboral federal, empresas con contratos gubernamentales (donde la ley de idiomas oficiales exige empleados bilingües), y toda la economía de Quebec más las provincias anglófonas.</p>

<h2>WeLearn y el francés para Canadá</h2>
<p>Preparamos el TCF Canada y TEF Canada con foco en los componentes que más pesan en Express Entry y Quebec. El programa incluye simulacros de comprensión oral y expresión escrita bajo condiciones reales. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20franc%C3%A9s%20para%20migrar%20a%20Canad%C3%A1%20o%20Quebec.%20%C2%BFTienen%20programa%3F" target="_blank" rel="noopener noreferrer">Escríbenos y comenzamos</a>.</p>
<p>Lee también: <a href="/blog/tcf-canada-frances-para-inmigrar-a-quebec">TCF Canadá: el examen de francés para inmigrar a Quebec</a> y <a href="/blog/ingles-para-canada-express-entry-requisitos-2026">Express Entry Canadá: inglés y CRS score</a>.</p>
    `,
  },

  // ── Article 105 ──────────────────────────────────────────────────────────────
  {
    slug: 'coreano-nivel-minimo-para-trabajar-en-corea',
    title: 'Coreano: ¿cuál es el nivel mínimo para trabajar en Corea del Sur?',
    description: 'Trabajar en Corea del Sur como extranjero es posible, pero el nivel de coreano requerido varía enormemente según el sector. Análisis realista por tipo de trabajo y visa.',
    metaTitle: 'Qué nivel de coreano piden para trabajar en Corea',
    metaDescription:
      'El nivel exigido cambia mucho según el sector y el tipo de visa. Análisis realista por tipo de trabajo para extranjeros en Corea.',
    date: '2026-05-31',
    readTime: 9,
    category: 'Coreano',
    tags: ['Coreano', 'Corea del Sur', 'trabajo', 'visa', 'TOPIK', 'inglés'],
    body: `
<h2>¿Necesitas coreano para trabajar en Corea del Sur?</h2>
<p>La respuesta honesta: depende enormemente del sector. Hay trabajos en Corea del Sur donde el coreano es indispensable desde el día uno, y trabajos donde el inglés es suficiente para años. Conocer esta diferencia antes de emigrar puede ahorrarte 2 años de frustración.</p>

<h2>Sectores donde el inglés es suficiente (con poco o nada de coreano)</h2>
<h3>Enseñanza de inglés (E-2 Visa)</h3>
<p>El mayor empleador de extranjeros en Corea del Sur es el sistema de academias de inglés (hagwon) y las escuelas públicas (EPIK program). Para estos trabajos:</p>
<ul>
  <li>Inglés nativo o C1 es el requisito</li>
  <li>Coreano: no requerido — los estudiantes están aprendiendo inglés, no coreano</li>
  <li>Salario: ₩2,000,000–₩2,800,000/mes + alojamiento incluido en muchos contratos</li>
  <li>Visa E-2: para hablantes nativos de inglés de países específicos (USA, Canadá, Australia, UK, Irlanda, Sudáfrica, Nueva Zelanda)</li>
</ul>
<p>Nota: Colombia y la mayoría de Latinoamérica no califican para E-2 directamente. Sin embargo, si tienes pasaporte de uno de esos países o ciudadanía, aplica.</p>

<h3>Tecnología en empresas multinacionales</h3>
<p>Samsung, LG, Hyundai-Kia, SK, Kakao, Naver — todas tienen divisiones internacionales donde el inglés es el idioma de trabajo. Posiciones de engineering, data science, UX/UI design, marketing international tienen vacantes para extranjeros con inglés C1 y experiencia técnica. Coreano ayuda pero no siempre es obligatorio.</p>

<h2>Sectores donde el coreano es esencial desde el inicio</h2>
<h3>Cualquier trabajo que implique atención al cliente coreano</h3>
<p>Retail, hospitalidad, administración, ventas, servicio al cliente — estos sectores requieren coreano fluido porque el cliente habla coreano. Sin TOPIK 4–5, las oportunidades son mínimas.</p>

<h3>Trabajo de oficina en empresa coreana pequeña o mediana</h3>
<p>Las PyMEs coreanas (las más numerosas) trabajan completamente en coreano. Correos internos, reuniones, reportes, relaciones con jefes y colegas — todo en coreano. Sin al menos TOPIK 3, la integración es muy difícil.</p>

<h3>Salud, educación local, derecho</h3>
<p>Para ejercer medicina, derecho o enseñanza en el sistema local coreano, se requiere acreditación local + coreano C1–C2. Prácticamente inaccesible para extranjeros sin años de estudio intensivo.</p>

<h2>El TOPIK como requisito laboral y de visa</h2>
<table>
  <thead><tr><th>TOPIK</th><th>Nivel</th><th>Implicaciones laborales</th></tr></thead>
  <tbody>
    <tr><td>TOPIK I Nivel 1</td><td>A1–A2</td><td>Comunicación muy básica. No suficiente para la mayoría de empleos.</td></tr>
    <tr><td>TOPIK I Nivel 2</td><td>A2–B1</td><td>Conversación cotidiana. Visa E-7 no es viable aún.</td></tr>
    <tr><td>TOPIK II Nivel 3</td><td>B1</td><td>Mínimo para visa E-7 en algunos sectores. Trabajo administrativo básico posible.</td></tr>
    <tr><td>TOPIK II Nivel 4</td><td>B2</td><td>Trabajo en empresa coreana viable. Integración laboral plena.</td></tr>
    <tr><td>TOPIK II Nivel 5–6</td><td>C1–C2</td><td>Cualquier posición profesional. Universidad coreana. Maestría/doctorado.</td></tr>
  </tbody>
</table>

<h2>Visa E-7 (Profesional Calificado) — el camino para latinoamericanos</h2>
<p>La visa E-7 es la principal ruta para que profesionales latinoamericanos trabajen en Corea del Sur en su campo. Requiere:</p>
<ul>
  <li>Título universitario en el área de trabajo</li>
  <li>Oferta de trabajo de empleador coreano</li>
  <li>Coreano TOPIK 3+ o inglés según el empleador</li>
  <li>Salario mínimo establecido por el Ministerio de Empleo</li>
</ul>
<p>Sectores con más demanda E-7: TI, ingeniería, investigación, gestión internacional, educación superior.</p>

<h2>Cuánto tiempo para llegar a TOPIK 4 desde cero</h2>
<ul>
  <li>TOPIK I Nivel 1: 3–4 meses (6 h/semana)</li>
  <li>TOPIK I Nivel 2: 4–6 meses adicionales</li>
  <li>TOPIK II Nivel 3: 4–6 meses adicionales</li>
  <li>TOPIK II Nivel 4: 6–8 meses adicionales</li>
  <li><strong>Total desde cero a TOPIK 4</strong>: 18–24 meses con estudio serio</li>
</ul>

<h2>WeLearn y el coreano para trabajo en Corea</h2>
<p>Preparamos para TOPIK I y II con enfoque en el vocabulario y gramática de los exámenes reales. Si tu objetivo es trabajar en Corea del Sur, diseñamos un plan de estudio con la hoja de ruta realista para tu perfil. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20coreano%20para%20trabajar%20en%20Corea%20del%20Sur.%20%C2%BFComo%20funciona%20el%20programa%3F" target="_blank" rel="noopener noreferrer">Escríbenos y empezamos con el diagnóstico</a>.</p>
<p>Lee también: <a href="/blog/visa-trabajo-corea-e7-requisitos-nivel-coreano">Visa E-7 Corea del Sur: requisitos de coreano</a> y <a href="/blog/coreano-nivel-topik-3-4-como-alcanzarlo">TOPIK II niveles 3 y 4: cómo alcanzarlos</a>.</p>
    `,
  },

  // ── Article 106 ──────────────────────────────────────────────────────────────
  {
    slug: 'ielts-vs-duolingo-english-test-diferencias',
    title: 'IELTS vs. Duolingo English Test: diferencias, cuál aceptan las universidades y cuál elegir',
    description: 'El Duolingo English Test es más barato y rápido que el IELTS. Pero no todas las universidades lo aceptan. Comparativa completa para tomar la decisión correcta.',
    metaTitle: 'IELTS o Duolingo Test: cuál acepta tu universidad',
    metaDescription:
      'El Duolingo Test es más barato y rápido, pero no todas las universidades lo aceptan. Comparativa de precio, formato y validez frente al IELTS.',
    date: '2026-05-31',
    readTime: 8,
    category: 'IELTS',
    tags: ['IELTS', 'Duolingo English Test', 'universidades', 'admisión', 'examen de inglés'],
    body: `
<h2>El Duolingo English Test como alternativa al IELTS</h2>
<p>En 2020, el Duolingo English Test (DET) ganó aceptación masiva como alternativa al IELTS y TOEFL cuando las pruebas presenciales fueron canceladas por la pandemia. Muchas universidades top de Estados Unidos, Canadá y el Reino Unido empezaron a aceptarlo. En 2026, el DET sigue siendo una opción válida — pero con limitaciones importantes que debes conocer antes de decidir.</p>

<h2>Comparativa básica</h2>
<table>
  <thead><tr><th>Característica</th><th>IELTS</th><th>Duolingo English Test</th></tr></thead>
  <tbody>
    <tr><td>Duración</td><td>2h 45min</td><td>~1 hora</td></tr>
    <tr><td>Costo</td><td>USD $215–$245</td><td>USD $65</td></tr>
    <tr><td>Formato</td><td>Presencial (salvo IELTS Online)</td><td>100% online desde casa</td></tr>
    <tr><td>Resultados</td><td>13 días (académico/general)</td><td>48 horas</td></tr>
    <tr><td>Vigencia</td><td>2 años</td><td>2 años</td></tr>
    <tr><td>Aceptación migratoria</td><td>Global (UK, Canadá, Australia, NZ)</td><td>No aceptado para visas</td></tr>
    <tr><td>Aceptación universitaria</td><td>Prácticamente universal</td><td>4,000+ instituciones (pero no todas)</td></tr>
  </tbody>
</table>

<h2>Cuándo el Duolingo English Test SÍ funciona</h2>
<ul>
  <li>Tu universidad objetivo lo acepta explícitamente (verifica en su web oficial)</li>
  <li>No necesitas el examen para visa de estudiante — solo para admisión universitaria</li>
  <li>Tienes presupuesto limitado y tiempo limitado</li>
  <li>Vives en una región donde el IELTS presencial es difícil de acceder</li>
  <li>Quieres un resultado rápido para una deadline de aplicación pronto</li>
</ul>

<h2>Cuándo el Duolingo English Test NO es suficiente</h2>
<ul>
  <li>Necesitas el examen para solicitar una visa de estudiante (UK, Canadá, Australia, USA F-1)</li>
  <li>Tu universidad objetivo no lo acepta (muchas de la Ivy League aún prefieren IELTS/TOEFL)</li>
  <li>Quieres usar el resultado para inmigración laboral o residencia</li>
  <li>Tu empleador requiere IELTS/TOEFL específicamente</li>
  <li>Las universidades de tu país anfitrión no han actualizado su política a DET</li>
</ul>

<h2>Universidades top que aceptan DET (2026)</h2>
<p>Lista de universidades de alto perfil que aceptan el Duolingo English Test:</p>
<ul>
  <li>MIT, Yale, Columbia, Duke, Carnegie Mellon (verificar por programa)</li>
  <li>University of Toronto, McGill, UBC (Canadá)</li>
  <li>London Business School, Imperial College (UK — solo algunos programas)</li>
  <li>Universidad Autónoma de Madrid, IE Business School (España)</li>
</ul>
<p>Siempre verifica en la página oficial de admisiones de la universidad específica — la política puede cambiar año a año.</p>

<h2>Puntaje DET y equivalencias</h2>
<table>
  <thead><tr><th>DET Score</th><th>Equivalencia aproximada IELTS</th><th>Nivel CEFR</th></tr></thead>
  <tbody>
    <tr><td>160+</td><td>8.0–9.0</td><td>C2</td></tr>
    <tr><td>145–155</td><td>7.0–7.5</td><td>C1</td></tr>
    <tr><td>130–140</td><td>6.5</td><td>B2+</td></tr>
    <tr><td>110–125</td><td>6.0</td><td>B2</td></tr>
    <tr><td>95–105</td><td>5.5</td><td>B1+</td></tr>
  </tbody>
</table>

<h2>El formato del DET — qué evalúa</h2>
<p>El DET es un examen adaptativo — se ajusta en dificultad según tus respuestas. Tipos de ejercicios:</p>
<ul>
  <li><strong>Literacy</strong>: dictar palabras, completar palabras, leer en voz alta, identificar palabras reales de no-palabras</li>
  <li><strong>Comprehension</strong>: escuchar y seleccionar, completar frases</li>
  <li><strong>Production</strong>: describir imágenes, hablar sobre temas (grabado en video)</li>
  <li><strong>Video Interview</strong>: 1–3 preguntas conversacionales grabadas al final</li>
</ul>
<p>El DET evalúa las mismas habilidades que el IELTS (reading, listening, speaking, writing) pero en formato más corto y menos predecible — no hay estrategias de "tipo de pregunta" tan claras como en IELTS.</p>

<h2>¿Cuál elegir para Colombia?</h2>
<p>Para colombianos que buscan estudiar en el exterior:</p>
<ul>
  <li>Si tu destino es USA, UK, Canadá o Australia para visa de estudiante: <strong>IELTS o TOEFL</strong></li>
  <li>Si tu destino es una universidad en España, Latinoamérica o Europa que acepta DET: <strong>DET puede ser suficiente</strong></li>
  <li>Si tienes múltiples opciones y no sabes cuál elegirás: <strong>IELTS</strong> — es la opción universal</li>
</ul>

<h2>WeLearn y la preparación para exámenes de inglés</h2>
<p>Preparamos IELTS y TOEFL con metodología probada. Si tu objetivo es el DET, el inglés que necesitas es el mismo — solo cambia la práctica del formato específico. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20un%20examen%20de%20ingles.%20No%20s%C3%A9%20si%20IELTS%2C%20TOEFL%20o%20Duolingo%20English%20Test.%20%C2%BFMe%20pueden%20orientar%3F" target="_blank" rel="noopener noreferrer">Escríbenos y te orientamos según tu universidad objetivo</a>.</p>
<p>Lee también: <a href="/blog/ielts-vs-toefl-cual-tomar-en-colombia">IELTS vs. TOEFL: cuál tomar en Colombia</a> y <a href="/blog/toefl-ibt-vs-toefl-essentials-cual-elegir-2026">TOEFL iBT vs. TOEFL Essentials</a>.</p>
    `,
  },

  // ── Article 107 ──────────────────────────────────────────────────────────────
  {
    slug: 'italiano-trabajar-en-italia-visas-y-nivel-requerido',
    title: 'Trabajar en Italia: visas disponibles para latinoamericanos y nivel de italiano requerido',
    description: 'Italia tiene alta demanda de trabajadores en salud, construcción y hostelería. Guía completa de visas, requisitos de idioma y oportunidades laborales para colombianos y latinoamericanos.',
    metaTitle: 'Trabajar en Italia: visas y nivel de italiano',
    metaDescription:
      'Italia demanda trabajadores en salud, construcción y hostelería. Qué visas existen para latinoamericanos y qué italiano piden.',
    date: '2026-05-31',
    readTime: 10,
    category: 'Italiano',
    tags: ['Italiano', 'Italia', 'trabajo', 'visa', 'migración', 'B1', 'B2'],
    body: `
<h2>Italia como destino migratorio para latinoamericanos</h2>
<p>Italia tiene un vínculo histórico profundo con Latinoamérica — millones de italianos emigraron a Argentina, Brasil, Uruguay y Colombia entre 1880 y 1960. Sus descendientes son ahora ciudadanos italianos potenciales (jus sanguinis) y también inmigrantes económicos. En 2025–2026, Italia amplió sus cupos de inmigración laboral (Decreto Flussi) precisamente porque enfrenta escasez de mano de obra calificada y no calificada.</p>

<h2>Sistema de visas laborales en Italia</h2>
<h3>Decreto Flussi (cuotas anuales de inmigración laboral)</h3>
<p>El gobierno italiano publica cada año un decreto con los cupos de trabajadores extranjeros que puede admitir. En 2024, el decreto fue de 151,000 trabajadores (uno de los más altos en años). Los sectores prioritarios:</p>
<ul>
  <li>Agricultura y pesca (quota stagionale — estacional)</li>
  <li>Construcción y metalurgia</li>
  <li>Turismo y hostelería</li>
  <li>Cuidados del hogar (badanti/colf — cuidadores de ancianos y domésticos)</li>
  <li>Transporte</li>
</ul>
<p>Para aplicar, necesitas un empleador en Italia que te patrocine. El trámite se hace desde el consulado italiano en tu país.</p>

<h3>Visto de trabajo autónomo</h3>
<p>Para profesionales independientes — arquitectos, diseñadores, consultores, artistas — que trabajarán en Italia de forma autónoma. Requiere contrato o carta de encargo de cliente italiano.</p>

<h3>Blue Card europea (Carta Blu UE)</h3>
<p>Para profesionales altamente calificados (ingenieros, médicos, informáticos) con título universitario y oferta de trabajo con salario alto. Da acceso a toda la UE después de 18 meses en Italia.</p>

<h2>Nivel de italiano requerido por sector</h2>
<table>
  <thead><tr><th>Sector</th><th>Nivel mínimo práctico</th><th>Certificado recomendado</th></tr></thead>
  <tbody>
    <tr><td>Agricultura estacional</td><td>A1–A2</td><td>No requerido</td></tr>
    <tr><td>Construcción</td><td>A2–B1</td><td>No siempre requerido</td></tr>
    <tr><td>Cuidadores (badanti)</td><td>B1</td><td>CELI 2 o PLIDA B1 deseable</td></tr>
    <tr><td>Hostelería, turismo</td><td>B1–B2</td><td>Beneficioso</td></tr>
    <tr><td>Salud (enfermería)</td><td>B2 + italiano médico</td><td>CELI 3 + curso médico obligatorio</td></tr>
    <tr><td>IT, tecnología</td><td>B1 (inglés suficiente en muchos casos)</td><td>Depende del empleador</td></tr>
    <tr><td>Docencia, derecho, medicina</td><td>C1–C2</td><td>Obligatorio + acreditación local</td></tr>
  </tbody>
</table>

<h2>El sector de cuidadores (badanti) — oportunidad real para latinoamericanos</h2>
<p>Italia tiene 14 millones de personas mayores de 65 años — el 23% de la población. La demanda de cuidadores en hogares es enorme y creciente. Un badante (cuidador de anciano) gana €900–€1,500/mes con alojamiento y comida incluidos en muchos casos.</p>
<p>Requisitos típicos:</p>
<ul>
  <li>Italiano B1 funcional para comunicarse con el anciano y la familia</li>
  <li>Experiencia en cuidado o salud (deseable pero no siempre obligatorio)</li>
  <li>Referencias</li>
</ul>
<p>Muchos latinoamericanos — especialmente mujeres colombianas, peruanas y ecuatorianas — trabajan en este sector. El italiano B1 es el nivel que abre esta puerta.</p>

<h2>Enfermería en Italia — el proceso para latinoamericanos</h2>
<p>Similar al proceso en Alemania pero en italiano:</p>
<ol>
  <li>Evaluación del título en la región italiana de destino (Ordine delle Professioni Infermieristiche)</li>
  <li>Italiano B2 + examen de italiano médico (CELI Medicina o similar)</li>
  <li>Período de práctica supervisada si hay deficiencias formativas</li>
  <li>Iscrizione all'Ordine (registro profesional)</li>
  <li>Salario: €1,800–€2,800/mes dependiendo de la región y especialización</li>
</ol>

<h2>Cuánto tiempo para llegar a B1 de italiano siendo hispanohablante</h2>
<p>El italiano es el idioma más accesible para hispanohablantes después del portugués:</p>
<ul>
  <li>A1: 1–2 meses (4–6 h/semana)</li>
  <li>A2: 2 meses adicionales</li>
  <li>B1: 2–3 meses adicionales</li>
  <li><strong>Total desde cero a B1</strong>: 4–6 meses — el más rápido de las lenguas romances</li>
</ul>

<h2>WeLearn y el italiano para trabajar en Italia</h2>
<p>Trabajamos con candidatos que buscan trabajar en Italia — desde cuidadores hasta enfermeros y profesionales IT. El programa cubre italiano general hasta B1–B2 con vocabulario laboral integrado. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20italiano%20para%20trabajar%20en%20Italia.%20%C2%BFTienen%20programa%3F" target="_blank" rel="noopener noreferrer">Escríbenos con tu perfil y objetivo</a>.</p>
<p>Lee también: <a href="/blog/italiano-de-cero-a-b2-cuanto-tiempo-y-como-estudiarlo">Italiano de cero a B2: cuánto tiempo y cómo</a> y <a href="/blog/italiano-para-ciudadania-italiana-nivel-b1">Italiano B1 para ciudadanía italiana</a>.</p>
    `,
  },

  // ── Article 108 ──────────────────────────────────────────────────────────────
  {
    slug: 'toefl-ibt-puntaje-minimo-canada-universidades',
    title: 'TOEFL para Canadá: cómo verificar el requisito de tu universidad',
    description: 'Cómo confirmar el requisito TOEFL de una universidad canadiense por programa, interpretar la escala 1 a 6 y evitar datos desactualizados.',
    metaTitle: 'TOEFL para Canadá: verifica el requisito correcto',
    metaDescription:
      'Cómo verificar el requisito TOEFL de cada programa canadiense, interpretar la escala 1 a 6 y evitar mínimos desactualizados.',
    date: '2026-05-31',
    updatedDate: '2026-08-21',
    readTime: 9,
    category: 'TOEFL',
    tags: ['TOEFL', 'Canadá', 'universidades', 'puntaje', 'admisión', 'estudiantes'],
    body: `
<p><strong>Revisión editorial del 21 de agosto de 2026.</strong> Esta guía eliminó una tabla de mínimos que podía quedar desactualizada. En Canadá el requisito de inglés lo publica cada institución y puede variar por facultad, programa, nivel de estudio, modalidad y convocatoria.</p>

<h2>Admisión y Study Permit no son el mismo requisito</h2>
<p>La universidad decide qué evidencia de inglés exige para admitirte. El proceso del permiso de estudios es independiente y parte, entre otros documentos, de una carta de aceptación válida. No presentes el TOEFL suponiendo que por sí solo cumple un requisito migratorio: verifica por separado la admisión académica y la documentación vigente de IRCC.</p>

<h2>Cómo verificar el TOEFL correcto para tu programa</h2>
<ol>
  <li>Entra al sitio oficial de la universidad y abre la página exacta del programa, no una tabla de terceros.</li>
  <li>Busca “English language proficiency” o “language requirements”.</li>
  <li>Confirma que acepte <strong>TOEFL iBT</strong> y revisa si excluye alguna modalidad.</li>
  <li>Anota el resultado total y cualquier mínimo por Reading, Listening, Writing o Speaking.</li>
  <li>Revisa la antigüedad máxima del resultado y la fecha límite para enviarlo.</li>
  <li>Si la página conserva la escala 0–120, usa la equivalencia publicada por ETS y pide confirmación escrita a admisiones.</li>
</ol>

<h2>Escala vigente desde enero de 2026</h2>
<p>ETS informa el TOEFL iBT en una escala principal de <strong>1 a 6</strong>. Durante la transición también reporta un equivalente global de 0 a 120. No conviertas por tu cuenta los mínimos de cada sección ni asumas que una banda aceptada por un programa sirve para otro.</p>

<h2>Qué guardar antes de pagar el examen</h2>
<ul>
  <li>URL oficial del requisito y fecha en que la consultaste.</li>
  <li>Nombre exacto del programa, campus y ciclo de ingreso.</li>
  <li>Resultado total y mínimos por sección.</li>
  <li>Versión y modalidad aceptadas.</li>
  <li>Respuesta de admisiones si existe cualquier ambigüedad.</li>
</ul>

<h2>TOEFL o IELTS para una universidad canadiense</h2>
<p>Elige solamente entre las pruebas que tu programa confirme. TOEFL puede convenirte si prefieres una experiencia digital con Speaking grabado; IELTS puede convenirte si prefieres una entrevista oral con examinador. La comodidad personal importa después de comprobar aceptación, resultado y fecha.</p>

<h2>Preparación con un objetivo verificable</h2>
<p>Empieza con el requisito oficial, haz un diagnóstico por sección y deja margen para repetir la prueba si tu calendario lo permite. Puedes revisar la <a href="/blog/toefl-ibt-estructura-completa-y-estrategia-2026">estructura TOEFL 2026</a>, practicar por tarea en el <a href="/practica/toefl">mapa de WeLearn</a> y medir un recorrido completo en nuestros <a href="/examenes/toefl">20 simulacros originales</a>.</p>
<p>Los simulacros de WeLearn no sustituyen una calificación oficial ni garantizan admisión. Sirven para detectar errores y ordenar la preparación según la meta que confirmó tu institución.</p>
    `,
  },

  // ── Article 109 ──────────────────────────────────────────────────────────────
  {
    slug: 'como-mantener-la-motivacion-aprendiendo-un-idioma',
    title: 'Cómo mantener la motivación aprendiendo un idioma cuando el progreso se siente lento',
    description: 'El bajón de motivación es normal en el aprendizaje de idiomas — especialmente en el nivel intermedio. Estrategias probadas para mantenerte constante y salir del estancamiento.',
    metaTitle: 'Cómo no abandonar cuando el idioma deja de avanzar',
    metaDescription:
      'El bajón del nivel intermedio es normal y tiene explicación. Estrategias probadas para mantener la constancia y salir del estancamiento.',
    date: '2026-05-31',
    readTime: 8,
    category: 'Método',
    tags: ['Método', 'motivación', 'constancia', 'intermedio', 'hábitos', 'progreso'],
    body: `
<h2>El "valley of despair" del aprendizaje de idiomas</h2>
<p>Hay un momento en el aprendizaje de idiomas que casi todos los estudiantes experimentan — especialmente entre los niveles A2 y B1. Al principio, el progreso es visible y emocionante: aprendes palabras nuevas, entiendes frases, dices tus primeras oraciones. Pero en algún punto, el progreso se vuelve invisible. Llevas meses estudiando y sientes que no avanzas.</p>
<p>Este fenómeno se llama el "valley of despair" (valle de la desesperanza) en el argot de aprendizaje de idiomas. Es la fase donde la mayoría abandona — no porque el idioma sea imposible, sino porque la percepción del progreso cae antes de que el progreso real sea visible.</p>

<h2>Por qué el progreso parece detenerse</h2>
<p>En los primeros meses (A1–A2), aprendes vocabulario concreto y estructuras básicas — el progreso es medible y notorio. En el nivel intermedio (B1–B2), lo que se desarrolla es:</p>
<ul>
  <li>Comprensión de matices, no solo de palabras</li>
  <li>Velocidad de procesamiento — entender a velocidad natural</li>
  <li>Automatización de gramática — que no tengas que pensar las reglas</li>
  <li>Vocabulario de baja frecuencia — palabras que aparecen menos a menudo</li>
</ul>
<p>Todo esto es progreso real, pero no se mide fácilmente. No hay una "habilidad nueva" obvia que veas de un día para otro. La meseta es una ilusión óptica del aprendizaje.</p>

<h2>Señales de que sí estás progresando (aunque no lo sientas)</h2>
<ul>
  <li>Entiendes más de lo que esperabas en un video o podcast</li>
  <li>Tardas menos en formular oraciones (aunque no te des cuenta)</li>
  <li>Un texto que antes te costaba 30 minutos ahora te toma 15</li>
  <li>Cometías un error gramatical sistemático que ya no cometes</li>
  <li>Puedes mantener una conversación más tiempo sin agotarte mentalmente</li>
</ul>
<p>Registra estos momentos — llevar un diario de aprendizaje donde anotas lo que antes no podías y ahora sí, te da evidencia objetiva de progreso.</p>

<h2>Estrategias para salir del estancamiento</h2>
<h3>1. Cambia el tipo de práctica</h3>
<p>Si llevas meses haciendo flashcards y gramática, añade conversación real. Si llevas meses en conversación, trabaja lectura intensiva. El cambio de tipo de actividad reinicia la percepción de progreso y activa diferentes partes del aprendizaje.</p>

<h3>2. Baja el nivel del material de consumo</h3>
<p>Paradójicamente, bajar el nivel del material que consumes (series más sencillas, libros más fáciles) puede acelerar el progreso porque procesas más fluidamente y el cerebro empieza a automatizar. Leer o escuchar "too hard" todo el tiempo genera fatiga sin comprensión.</p>

<h3>3. Establece una meta pequeña y cercana</h3>
<p>En vez de "quiero llegar a C1", pon una meta de 2 semanas: "Esta semana voy a aprender 20 palabras de vocabulario de cocina y a ver 3 episodios de mi serie sin subtítulos." Las metas pequeñas y alcanzadas crean la sensación de progreso.</p>

<h3>4. Conecta el idioma con algo que genuinamente disfrutes</h3>
<p>Si te encanta la cocina, sigue canales de YouTube de cocina en el idioma objetivo. Si te apasiona el fútbol, escucha análisis de partidos en ese idioma. La motivación intrínseca (el idioma como medio para algo que amas) es más sostenible que la motivación extrínseca (el certificado, el trabajo).</p>

<h3>5. Habla con alguien — nativo o no</h3>
<p>La conversación real, aunque sea imperfecta, activa la motivación de manera única. Ver que puedes comunicarte — aunque cometas errores — es el refuerzo más poderoso. Intercambios de idiomas (HelloTalk, Tandem), tutores ocasionales o clases regulares sirven para esto.</p>

<h3>6. Mide de otra forma</h3>
<p>En vez de "¿cuánto entendí hoy?", mide "¿cuántas horas he estudiado esta semana?" o "¿cuántos días seguidos he practicado?" Los streaks de hábito son más manejables que los indicadores de resultado cuando estás en la meseta.</p>

<h2>La motivación viene después de la acción, no antes</h2>
<p>Muchos estudiantes esperan sentirse motivados para estudiar. Pero la motivación funciona al revés: la acción genera motivación. Empieza aunque no tengas ganas — los primeros 5 minutos de cualquier sesión de estudio son los más difíciles. Después de eso, el cerebro se engancha.</p>
<p>El sistema de hábitos funciona mejor que la motivación: a las 7pm estudio 30 minutos — siempre, sin discutir con uno mismo si tengo ganas o no.</p>

<h2>El papel del tutor en los momentos de bajón</h2>
<p>Un tutor que conoce tu nivel y tu progreso puede ver lo que tú no ves: cuánto has avanzado. Las clases regulares tienen un componente de accountability que los estudiantes autodidactas no tienen — y en los momentos de bajón, esa estructura externa puede ser la diferencia entre continuar y abandonar.</p>
<p>En WeLearn nuestros estudiantes de largo plazo reportan que las clases regulares fueron lo que los mantuvo en el idioma cuando el estudio solo ya no funcionaba. <a href="https://wa.me/573005004253?text=Hola%2C%20estoy%20aprendiendo%20un%20idioma%20pero%20siento%20que%20no%20avanzo.%20%C2%BFTienen%20clases%20de%20apoyo%3F" target="_blank" rel="noopener noreferrer">Escríbenos y hablemos de tu situación</a>.</p>
<p>Lee también: <a href="/blog/cuanto-tiempo-para-aprender-un-idioma-desde-cero">¿Cuánto tiempo para aprender un idioma desde cero?</a> y <a href="/blog/aprender-un-idioma-con-duolingo-funciona-realidad">¿Duolingo funciona para aprender un idioma?</a>.</p>
    `,
  },

  // ── Article 110 ──────────────────────────────────────────────────────────────
  {
    slug: 'ielts-general-training-para-migracion-vs-academic',
    title: 'IELTS General Training para migración: diferencias con Academic y qué esperar',
    description: 'Si vas a migrar a Reino Unido, Canadá, Australia o Nueva Zelanda, probablemente necesitas el IELTS General Training, no el Academic. Descubre las diferencias y cómo prepararte.',
    metaTitle: 'IELTS General Training o Academic: cuál te toca',
    metaDescription:
      'Para migrar a Reino Unido, Canadá, Australia o Nueva Zelanda casi siempre es el General Training. En qué se diferencian y cómo prepararlo.',
    date: '2026-05-31',
    readTime: 9,
    category: 'IELTS',
    tags: ['IELTS', 'General Training', 'migración', 'UK', 'Canadá', 'Australia'],
    body: `
<h2>IELTS Academic vs. General Training — la diferencia fundamental</h2>
<p>Ambas versiones del IELTS evalúan las cuatro habilidades (Listening, Reading, Writing, Speaking) con la misma escala de bandas. Pero el contenido difiere en Reading y Writing:</p>
<ul>
  <li><strong>Academic</strong>: textos académicos complejos (ciencia, historia, economía), Writing Task 1 con gráficos, enfocado en admisión universitaria</li>
  <li><strong>General Training</strong>: textos cotidianos (anuncios, manuales, cartas), Writing Task 1 con carta formal o informal, enfocado en migración y trabajo</li>
</ul>
<p>Listening y Speaking son idénticos en ambas versiones — las mismas preguntas, el mismo evaluador, la misma escala.</p>

<h2>¿Cuándo necesitas el General Training?</h2>
<ul>
  <li><strong>UK Skilled Worker Visa</strong>: requiere IELTS Life Skills o IELTS UKVI (versión especial) — a veces General, dependiendo del visado</li>
  <li><strong>Canadá Express Entry</strong>: General Training es aceptado y equivale al Academic en el sistema CLB</li>
  <li><strong>Australia Skilled Migration (points-based)</strong>: General Training es el estándar para migración laboral</li>
  <li><strong>Nueva Zelanda SMC</strong>: acepta ambos — General o Academic</li>
  <li><strong>Australia PR para trabajadores no calificados</strong>: General Training</li>
</ul>
<p>Regla práctica: si vas a migrar como trabajador, elige General Training. Si vas a estudiar en universidad, elige Academic.</p>

<h2>IELTS General Training Reading — cómo funciona</h2>
<p>El Reading del General Training tiene tres secciones con textos de dificultad creciente:</p>
<ol>
  <li><strong>Section 1</strong>: 2–3 textos cortos — avisos, carteles, horarios, anuncios. Muy concreto y directo. Generalmente preguntas True/False/Not Given o matching.</li>
  <li><strong>Section 2</strong>: 2 textos relacionados con el trabajo — contratos, manuales, políticas de empresa. Vocabulario laboral.</li>
  <li><strong>Section 3</strong>: 1 texto largo — artículo de revista o periódico sobre un tema de interés general. Más complejo, similar al Academic pero no tan técnico.</li>
</ol>
<p>Muchos candidatos encuentran el GT Reading más fácil que el Academic en las secciones 1 y 2, pero la sección 3 puede sorprender si no la practican.</p>

<h2>IELTS General Training Writing — Task 1 (carta)</h2>
<p>En vez de describir un gráfico, escribes una <strong>carta</strong> (150 palabras mínimo, 20 minutos). Hay tres tipos:</p>
<ul>
  <li><strong>Carta formal</strong>: a una empresa, institución o persona desconocida. Tono: formal. Fórmula: Dear Sir/Madam → firma: Yours faithfully.</li>
  <li><strong>Carta semi-formal</strong>: a un vecino, gerente, alguien con quien tienes relación pero no íntima. Tono: educado pero no tan rígido.</li>
  <li><strong>Carta informal</strong>: a un amigo o familiar. Tono: natural y conversacional. Fórmula: Dear [nombre] → firma: Best wishes / Take care.</li>
</ul>
<h3>Estructura universal para la carta GT</h3>
<ol>
  <li><strong>Saludo + apertura</strong>: "I am writing to / I am writing with regard to..."</li>
  <li><strong>Párrafo 1</strong>: primer bullet point del prompt</li>
  <li><strong>Párrafo 2</strong>: segundo bullet point</li>
  <li><strong>Párrafo 3</strong>: tercer bullet point</li>
  <li><strong>Cierre</strong>: "I look forward to hearing from you / I hope to receive a response at your earliest convenience."</li>
  <li><strong>Firma</strong>: según el tipo de carta</li>
</ol>

<h2>Task 2 en General Training — igual que Academic</h2>
<p>El Task 2 (ensayo de 250 palabras, 40 minutos) es idéntico en formato al Academic. Los temas son generales — opinión, discusión, ventajas/desventajas sobre temas de sociedad, tecnología, educación. Las estrategias de estructura son las mismas.</p>

<h2>Puntajes mínimos para migración — referencia rápida</h2>
<table>
  <thead><tr><th>Destino / Programa</th><th>IELTS mínimo</th><th>Versión</th></tr></thead>
  <tbody>
    <tr><td>Canadá Express Entry (FSW)</td><td>6.0 (CLB 7)</td><td>Academic o GT</td></tr>
    <tr><td>Australia Skilled 189</td><td>6.0–7.0 (según ocupación)</td><td>Academic o GT</td></tr>
    <tr><td>Nueva Zelanda SMC</td><td>6.5 global</td><td>Academic o GT</td></tr>
    <tr><td>UK Skilled Worker</td><td>B1 (SELT — prueba aprobada por UKVI)</td><td>UKVI specific</td></tr>
    <tr><td>Australia Family Visa</td><td>Variable (a veces sin requisito)</td><td>GT generalmente</td></tr>
  </tbody>
</table>

<h2>Cómo preparar el General Training diferente del Academic</h2>
<ul>
  <li>Practica las secciones 1 y 2 del GT Reading con textos cotidianos — son diferentes al Academic y es fácil subestimarlas</li>
  <li>Practica los 3 tipos de carta (formal, semi-formal, informal) del Task 1 — es la diferencia más importante vs. Academic</li>
  <li>El Task 2 y el Listening son los mismos — usa los mismos materiales</li>
  <li>Cambridge IELTS Official Practice Tests tienen volúmenes específicos de GT</li>
</ul>

<h2>WeLearn y la preparación IELTS General Training</h2>
<p>Preparamos IELTS Academic y General Training. Para candidatos de migración, el programa incluye simulacros de la carta GT y práctica de Reading específico para este formato. <a href="https://wa.me/573005004253?text=Hola%2C%20necesito%20prepararme%20para%20el%20IELTS%20General%20Training%20para%20migrar.%20%C2%BFTienen%20clases%3F" target="_blank" rel="noopener noreferrer">Escríbenos y diseñamos tu plan según el país de destino</a>.</p>
<p>Lee también: <a href="/blog/ielts-academic-vs-general-training-cual-elegir">IELTS Academic vs. General Training: cuál tomar</a> y <a href="/blog/migrar-a-canada-requisitos-ielts-ingles">Migrar a Canadá: qué puntaje IELTS necesitas por visa</a>.</p>
    `,
  },
  // ── Article 111 ──────────────────────────────────────────────────────────────
  {
    slug: 'ielts-vocabulario-para-banda-7-temas-frecuentes',
    title: 'Vocabulario IELTS para banda 7: los temas más frecuentes y cómo dominarlos',
    description: 'Conocer el vocabulario de los temas recurrentes del IELTS puede subirte media o una banda entera. Guía de vocabulario temático para Writing, Speaking y Reading.',
    metaTitle: 'Vocabulario de IELTS para banda 7: temas frecuentes',
    metaDescription:
      'Los temas que más se repiten en el IELTS y el vocabulario de cada uno, aplicable a Writing, Speaking y Reading por igual.',
    date: '2026-05-31',
    readTime: 11,
    category: 'IELTS',
    tags: ['IELTS', 'vocabulario', 'banda 7', 'Writing', 'Speaking', 'temas'],
    body: `
<h2>Por qué el vocabulario temático es clave para el IELTS</h2>
<p>El IELTS no es un examen de memoria de vocabulario — pero el criterio "Lexical Resource" en Writing y Speaking evalúa explícitamente qué tan amplio y preciso es tu vocabulario. Para pasar de banda 6 a banda 7, necesitas vocabulario más variado, colocaciones correctas y términos más sofisticados.</p>
<p>Lo importante: el IELTS usa los mismos temas repetidamente. Hay aproximadamente 12 temas que aparecen en el 90% de los exámenes. Dominar el vocabulario de estos temas te da una ventaja enorme porque puedes anticipar y preparar las palabras antes del examen.</p>

<h2>Los 12 temas más frecuentes del IELTS</h2>
<ol>
  <li>Education (educación, sistema educativo, aprendizaje)</li>
  <li>Technology (redes sociales, IA, innovación)</li>
  <li>Environment (cambio climático, sostenibilidad, contaminación)</li>
  <li>Health (salud pública, estilo de vida, sistema de salud)</li>
  <li>Work (mercado laboral, automatización, trabajo remoto)</li>
  <li>Crime and justice (crimen, sistema judicial, seguridad)</li>
  <li>Culture and society (globalización, tradiciones, identidad)</li>
  <li>Media and communication (medios, periodismo, redes sociales)</li>
  <li>Transport and urban planning (transporte, ciudades, infraestructura)</li>
  <li>Family and social relationships (familia, matrimonio, redes sociales)</li>
  <li>Science and research (investigación científica, ética, avances)</li>
  <li>Tourism and travel (turismo masivo, impacto cultural, viajes)</li>
</ol>

<h2>Vocabulario por tema — lista rápida</h2>

<h3>1. Education</h3>
<ul>
  <li><strong>Sustantivos</strong>: curriculum, literacy, numeracy, vocational training, higher education, extracurricular activities, standardized testing, academic achievement</li>
  <li><strong>Verbos</strong>: to foster (fomentar), to equip (preparar), to pursue (buscar/cursar), to assess (evaluar), to cultivate</li>
  <li><strong>Frases</strong>: "to broaden one's horizons", "to prepare students for the workforce", "to promote critical thinking"</li>
</ul>

<h3>2. Technology</h3>
<ul>
  <li><strong>Sustantivos</strong>: artificial intelligence, automation, surveillance, digital divide, algorithm, misinformation, cybersecurity, innovation</li>
  <li><strong>Verbos</strong>: to revolutionise, to disrupt, to facilitate, to exacerbate, to streamline</li>
  <li><strong>Frases</strong>: "at an unprecedented rate", "double-edged sword", "technological advancements have transformed..."</li>
</ul>

<h3>3. Environment</h3>
<ul>
  <li><strong>Sustantivos</strong>: carbon footprint, greenhouse gas emissions, renewable energy, biodiversity, deforestation, sustainable development, climate change</li>
  <li><strong>Verbos</strong>: to mitigate, to deplete, to conserve, to offset, to contaminate</li>
  <li><strong>Frases</strong>: "long-term environmental consequences", "environmentally friendly alternatives", "to address climate change"</li>
</ul>

<h3>4. Health</h3>
<ul>
  <li><strong>Sustantivos</strong>: sedentary lifestyle, obesity, mental health, healthcare system, life expectancy, preventable disease, well-being</li>
  <li><strong>Verbos</strong>: to alleviate, to combat, to address, to deteriorate, to promote</li>
  <li><strong>Frases</strong>: "sedentary lifestyles have contributed to...", "rising rates of obesity", "accessible healthcare"</li>
</ul>

<h3>5. Work</h3>
<ul>
  <li><strong>Sustantivos</strong>: unemployment, automation, remote working, work-life balance, gig economy, productivity, workforce</li>
  <li><strong>Verbos</strong>: to outsource, to replace (jobs), to enhance (productivity), to struggle</li>
  <li><strong>Frases</strong>: "the rise of the gig economy", "machines have replaced human workers", "flexible working arrangements"</li>
</ul>

<h2>Colocaciones — las combinaciones que marcan la diferencia</h2>
<p>Una colocación es una combinación natural de palabras. Los evaluadores del IELTS reconocen el uso de colocaciones como señal de vocabulario avanzado:</p>
<ul>
  <li>❌ "do a crime" → ✅ "commit a crime"</li>
  <li>❌ "make a research" → ✅ "conduct research" / "carry out research"</li>
  <li>❌ "very big problem" → ✅ "a pressing issue" / "a significant challenge"</li>
  <li>❌ "says that" → ✅ "argues that" / "contends that" / "maintains that"</li>
  <li>❌ "help the economy" → ✅ "boost the economy" / "stimulate economic growth"</li>
</ul>

<h2>Cómo aprender vocabulario para el IELTS eficientemente</h2>
<ol>
  <li><strong>Aprende familias de palabras, no palabras aisladas</strong>: educate → education → educational → educationally → uneducated</li>
  <li><strong>Aprende en contexto</strong>: lee artículos de The Guardian, BBC, The Economist sobre los 12 temas — la exposición en contexto es más efectiva que listas</li>
  <li><strong>Practica sustitución</strong>: coge una frase que escribirías normalmente y sustitúyela por un equivalente más sofisticado</li>
  <li><strong>Anki con ejemplos de oración</strong>: no flashcards de traducción — flashcards con la palabra en una oración completa del IELTS</li>
  <li><strong>10 palabras nuevas por semana, no 50</strong>: mejor pocas bien aprendidas que muchas superficiales</li>
</ol>

<h2>Vocabulario académico (Academic Word List)</h2>
<p>El AWL (Academic Word List) es un recurso gratuito en línea con las 570 familias de palabras más frecuentes en textos académicos en inglés. Para IELTS banda 7, dominar las primeras 200 del AWL es suficiente. Palabras como: <em>analyse, concept, constitute, establish, indicate, involve, major, method, occur, policy, principle, require, significant, theory</em>.</p>

<h2>WeLearn y el vocabulario IELTS</h2>
<p>En nuestras clases de preparación IELTS trabajamos vocabulario temático de forma sistemática — no listas de palabras sueltas, sino vocabulario en contexto de Writing y Speaking con feedback inmediato. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20el%20IELTS%20y%20mejorar%20mi%20vocabulario%20para%20banda%207.%20%C2%BFTienen%20clases%3F" target="_blank" rel="noopener noreferrer">Escríbenos y empezamos con tu diagnóstico de banda actual</a>.</p>
<p>Lee también: <a href="/blog/ielts-writing-task-2-tipos-de-ensayo-y-estructura">IELTS Writing Task 2: estructura y errores</a> y <a href="/blog/ielts-de-banda-6-a-banda-7-que-cambia">De banda 6 a banda 7: qué cambia</a>.</p>
    `,
  },

  // ── Article 112 ──────────────────────────────────────────────────────────────
  {
    slug: 'portugues-para-estudiar-en-brasil-universidades-y-requisitos',
    title: 'Portugués para estudiar en Brasil: universidades, becas y nivel requerido',
    description: 'Brasil tiene universidades de clase mundial y programas de becas para latinoamericanos. Descubre qué nivel de portugués necesitas y cómo prepararte para estudiar allí.',
    metaTitle: 'Estudiar en Brasil: nivel de portugués y becas',
    metaDescription:
      'Qué nivel de portugués piden las universidades brasileñas, qué becas existen para latinoamericanos y cómo funciona el Celpe-Bras.',
    date: '2026-05-31',
    readTime: 9,
    category: 'Portugués',
    tags: ['Portugués', 'Brasil', 'universidades', 'becas', 'Celpe-Bras', 'estudiantes'],
    body: `
<h2>Por qué estudiar en Brasil es una opción real para colombianos</h2>
<p>Brasil tiene 7 universidades entre las 400 mejores del mundo (QS Ranking 2026): USP, UNICAMP, UFRJ, UNESP, UFMG, UFRGS, UnB. Muchos programas de posgrado son gratuitos o de bajo costo, y existen becas específicas para latinoamericanos. El obstáculo principal para la mayoría de colombianos: el portugués.</p>
<p>El idioma de instrucción en prácticamente todas las universidades brasileñas es el portugués — incluso en programas de ciencias e ingeniería. Sin portugués funcional, el aprendizaje académico es muy limitado.</p>

<h2>Nivel de portugués requerido por tipo de programa</h2>
<table>
  <thead><tr><th>Programa</th><th>Nivel mínimo práctico</th><th>Certificado frecuentemente exigido</th></tr></thead>
  <tbody>
    <tr><td>Pregrado (graduação)</td><td>B2</td><td>Celpe-Bras Intermediário o superior</td></tr>
    <tr><td>Maestría (mestrado)</td><td>B2–C1</td><td>Celpe-Bras Intermediário Superior</td></tr>
    <tr><td>Doctorado (doutorado)</td><td>C1</td><td>Celpe-Bras Avançado</td></tr>
    <tr><td>Cursos de extensión / online</td><td>B1 puede ser suficiente</td><td>Generalmente no exigido</td></tr>
  </tbody>
</table>

<h2>El Celpe-Bras — el examen clave</h2>
<p>El Celpe-Bras (Certificado de Proficiência em Língua Portuguesa para Estrangeiros) es el único certificado oficial de portugués brasileño reconocido por el gobierno de Brasil. Es equivalente al IELTS para Brasil. Sus niveles:</p>
<ul>
  <li><strong>Intermediário</strong>: equivale a B2 — el mínimo para la mayoría de universidades</li>
  <li><strong>Intermediário Superior</strong>: B2–C1 — exigido por algunas universidades top</li>
  <li><strong>Avançado</strong>: C1 — requerido para doctorado y algunas maestrías en USP</li>
  <li><strong>Avançado Superior</strong>: C1–C2 — el nivel más alto</li>
</ul>
<p>El examen se aplica dos veces al año (mayo y octubre) en centros autorizados en Colombia: Bogotá (Instituto Brasileiro) y otras ciudades. Precio aproximado: COP $300,000–$400,000.</p>

<h2>Becas para colombianos en Brasil</h2>
<h3>CAPES/CNPq (Gobierno brasileño)</h3>
<p>El gobierno federal brasileño tiene programas de becas para posgrado — maestría y doctorado — con estipendio mensual de R$2,200–R$4,100 (BRL). Para colombianos existe el convenio CAPES-MEN. El Celpe-Bras es generalmente requisito.</p>

<h3>OEA — Becas para Latinoamérica</h3>
<p>La OEA tiene becas para posgrado en universidades de América Latina, incluyendo Brasil. Se requiere nivel de idioma del país de destino.</p>

<h3>Becas de las propias universidades</h3>
<p>USP, UNICAMP y UFRJ tienen programas de becas propios para estudiantes internacionales. Muchas incluyen exención de matrícula y ayuda de manutención.</p>

<h2>Cuánto tiempo para llegar a Celpe-Bras Intermediário (B2) desde cero</h2>
<p>Para hispanohablantes, el portugués es el idioma más fácil. Tiempos estimados:</p>
<ul>
  <li>A1: 1 mes (6 h/semana)</li>
  <li>A2: 1–2 meses</li>
  <li>B1: 2–3 meses</li>
  <li>B2 (Celpe-Bras Intermediário): 3–4 meses adicionales</li>
  <li><strong>Total desde cero</strong>: 7–10 meses con estudio consistente</li>
</ul>
<p>El mayor desafío para colombianos en el Celpe-Bras: la producción oral y escrita. La comprensión llega rápido — hablar y escribir con precisión requiere práctica activa.</p>

<h2>Proceso de admisión en universidades brasileñas para extranjeros</h2>
<p>Cada universidad tiene su propio proceso. El más común para extranjeros:</p>
<ol>
  <li>Selección de programa y verificación de requisitos en el sitio de la universidad</li>
  <li>Envío de documentos: historial académico + diploma + Celpe-Bras</li>
  <li>Traducción jurada al portugués de los documentos colombianos</li>
  <li>Carta de motivación en portugués</li>
  <li>Para doctorado: carta de orientador (professor que acepte supervisarte)</li>
  <li>Visa de estudiante en el consulado brasileño en Colombia</li>
</ol>

<h2>Vida en Brasil como estudiante colombiano</h2>
<p>Las ciudades universitarias más accesibles económicamente: Campinas (UNICAMP), Belo Horizonte (UFMG), Porto Alegre (UFRGS) — costo de vida más bajo que São Paulo y Río. São Paulo y Río tienen las mejores universidades pero también el costo más alto.</p>
<p>El choque lingüístico más común: el portugués hablado rápidamente por brasileños tiene reducción de sílabas y "engolamiento" que no se aprende en clase. La inmersión tarda 2–4 semanas en ajustar el oído.</p>

<h2>WeLearn y el portugués para estudiar en Brasil</h2>
<p>Preparamos el Celpe-Bras con enfoque en las cuatro habilidades exigidas por el examen — comprensión oral, lectura, escritura y producción oral. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20portugu%C3%A9s%20para%20estudiar%20en%20Brasil.%20%C2%BFTienen%20preparaci%C3%B3n%20para%20el%20Celpe-Bras%3F" target="_blank" rel="noopener noreferrer">Escríbenos con el programa al que aspiras</a>.</p>
<p>Lee también: <a href="/blog/celpe-bras-que-es-como-prepararse">Celpe-Bras: qué es y cómo prepararse</a> y <a href="/blog/portugues-europeo-vs-brasileno-para-aprender">Portugués europeo vs. brasileño: cuál aprender</a>.</p>
    `,
  },

  // ── Article 113 ──────────────────────────────────────────────────────────────
  {
    slug: 'aleman-dsh-examen-para-universidades-alemanas',
    title: 'DSH: el examen de alemán para entrar a universidades en Alemania',
    description: 'El DSH (Deutsche Sprachprüfung für den Hochschulzugang) es el examen de alemán más exigido para estudiar en Alemania. Guía completa de su estructura, nivel requerido y cómo prepararse.',
    metaTitle: 'DSH: el examen de alemán para universidades alemanas',
    metaDescription:
      'Cómo es el DSH por dentro, en qué se diferencia del TestDaF, qué nivel necesitas para aprobarlo y cómo prepararlo desde Colombia.',
    date: '2026-05-31',
    readTime: 10,
    category: 'Alemán',
    tags: ['Alemán', 'DSH', 'universidades', 'Alemania', 'C1', 'estudiar'],
    body: `
<h2>Qué es el DSH y para qué sirve</h2>
<p>El DSH (Deutsche Sprachprüfung für den Hochschulzugang — Examen de Lengua Alemana para el Acceso a la Universidad) es el examen que la mayoría de universidades públicas alemanas exigen a estudiantes extranjeros para ingresar a programas en alemán. A diferencia del Goethe-Zertifikat o el TestDaF, el DSH es administrado directamente por cada universidad — lo que significa que el formato puede variar ligeramente entre instituciones, aunque el nivel de exigencia es comparable.</p>
<p>No existe el DSH global — lo toma cada universidad individualmente. Solo puedes tomarlo en Alemania, generalmente antes del semestre.</p>

<h2>DSH vs. TestDaF — ¿cuál elegir?</h2>
<table>
  <thead><tr><th>Característica</th><th>DSH</th><th>TestDaF</th></tr></thead>
  <tbody>
    <tr><td>¿Dónde se toma?</td><td>Solo en Alemania (en la universidad)</td><td>En todo el mundo (centros autorizados)</td></tr>
    <tr><td>¿Cuándo?</td><td>Antes del semestre (fechas variables)</td><td>Varias veces al año</td></tr>
    <tr><td>¿Costo?</td><td>Gratuito en muchas universidades</td><td>EUR 175 aprox.</td></tr>
    <tr><td>Reconocimiento</td><td>Universal en universidades alemanas</td><td>Universal en universidades alemanas</td></tr>
    <tr><td>Nivel mínimo</td><td>DSH-2 (equivale a C1)</td><td>TDN 4 (equivale a C1)</td></tr>
  </tbody>
</table>
<p>Para latinoamericanos que preparan desde Colombia: el TestDaF es la opción práctica porque se puede tomar antes de viajar a Alemania. El DSH se toma allá.</p>

<h2>Niveles del DSH</h2>
<ul>
  <li><strong>DSH-1</strong>: equivale aproximadamente a B2+ — acceso limitado, solo algunos programas específicos</li>
  <li><strong>DSH-2</strong>: equivale a C1 — el nivel estándar que la mayoría de universidades exige para todos los programas</li>
  <li><strong>DSH-3</strong>: equivale a C2 — el nivel más alto; abre todos los programas y demuestra dominio casi nativo</li>
</ul>

<h2>Estructura del examen DSH</h2>
<p>El DSH evalúa cuatro competencias principales. El formato exacto varía por universidad, pero la estructura típica es:</p>
<ol>
  <li><strong>Hörverstehen (Comprensión oral)</strong>: escuchas un texto académico (conferencia, entrevista) y respondes preguntas de comprensión. Duración: 30–45 min.</li>
  <li><strong>Leseverstehen (Comprensión lectora)</strong>: lees 1–2 textos académicos de 600–900 palabras y respondes preguntas de comprensión y análisis. Duración: 45–60 min.</li>
  <li><strong>Wissenschaftssprachliche Strukturen (Estructuras del alemán académico)</strong>: ejercicios de gramática y uso del idioma académico — pasiva, conectores, nominalización. Duración: 30 min.</li>
  <li><strong>Textproduktion (Producción escrita)</strong>: escribes un texto académico de 250–400 palabras respondiendo a los textos leídos. Es la parte más exigente. Duración: 60–70 min.</li>
</ol>

<h2>Alemán académico — qué diferencia el DSH del Goethe</h2>
<p>El Goethe-Zertifikat B2 evalúa alemán general — conversación, vida diaria, textos de revistas. El DSH evalúa <strong>alemán académico universitario</strong>:</p>
<ul>
  <li>Nominalización: "Es wurde festgestellt, dass..." (Se estableció que...)</li>
  <li>Pasiva: "Die Ergebnisse wurden analysiert" (Los resultados fueron analizados)</li>
  <li>Conectores académicos: "Demzufolge, Infolgedessen, Dennoch, Obwohl, Allerdings"</li>
  <li>Citas y referencias: "Laut Müller (2023) ..."</li>
  <li>Vocabulario científico por disciplina</li>
</ul>

<h2>Cuánto alemán necesitas antes de preparar el DSH</h2>
<p>Para tener éxito en el DSH-2 (el nivel estándar), necesitas llegar a Alemania con al menos B2 sólido de alemán general. La preparación específica del DSH (académico) desde B2 toma 3–4 meses intensivos.</p>
<p>Timeline desde Colombia:</p>
<ul>
  <li>Alemán A1–B2 en Colombia: 12–18 meses</li>
  <li>Llegada a Alemania → Studienkolleg o curso intensivo → DSH: 4–6 meses adicionales</li>
</ul>

<h2>El Studienkolleg — para quienes no tienen B2 al llegar</h2>
<p>Si llegas a Alemania sin el nivel suficiente de alemán, muchas universidades ofrecen el <strong>Studienkolleg</strong> — un año de preparación académica en alemán antes de la universidad. Al final del Studienkolleg tomas el Feststellungsprüfung (examen de equivalencia). Es una ruta legítima y frecuente para latinoamericanos.</p>

<h2>Universidades que aceptan el TestDaF en lugar del DSH</h2>
<p>La mayoría de universidades alemanas aceptan el TestDaF (con TDN 4 en todas las secciones) como equivalente al DSH-2. Esto significa que puedes certificar tu alemán en Colombia antes de solicitar admisión — ideal para el proceso de visa.</p>

<h2>WeLearn y el alemán para universidades en Alemania</h2>
<p>Preparamos alemán desde A1 hasta B2 con miras al TestDaF o DSH. El vocabulario académico y las estructuras del alemán universitario se integran desde B1 para que llegues a Alemania con la base correcta. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20alem%C3%A1n%20para%20estudiar%20en%20una%20universidad%20alemana.%20%C2%BFTienen%20programa%3F" target="_blank" rel="noopener noreferrer">Escríbenos con tu nivel actual de alemán</a>.</p>
<p>Lee también: <a href="/blog/aleman-a1-a-b1-cuanto-tiempo-y-plan-de-estudio">Alemán de A1 a B1: plan de estudio</a> y <a href="/blog/goethe-zertifikat-guia-completa-colombia">Goethe-Zertifikat: guía para Colombia</a>.</p>
    `,
  },

  // ── Article 114 ──────────────────────────────────────────────────────────────
  {
    slug: 'ingles-para-negociaciones-y-contratos-internacionales',
    title: 'Inglés para negocios internacionales: negociaciones, contratos y presentaciones',
    description: 'El inglés de negocios internacional tiene vocabulario, estructuras y convenciones propias. Guía para profesionales colombianos que negocian en inglés con contrapartes globales.',
    metaTitle: 'Inglés para negociaciones y contratos internacionales',
    metaDescription:
      'Vocabulario, estructuras y convenciones del inglés de negocios que no salen en un curso general, para negociar y firmar sin perder terreno.',
    date: '2026-05-31',
    readTime: 10,
    category: 'Inglés',
    tags: ['Inglés', 'negocios', 'contratos', 'negociación', 'B2', 'C1', 'business English'],
    body: `
<h2>El inglés de negocios internacionales — qué lo hace diferente</h2>
<p>El inglés de negocios no es simplemente inglés con vocabulario de empresa. Tiene convenciones específicas de comunicación, niveles de formalidad, frases hedging (de atenuación), estructuras de negociación y un protocolo de correspondencia que difieren del inglés conversacional. Un profesional colombiano con B2 de inglés general puede tener dificultades en una negociación internacional si no conoce estas convenciones.</p>

<h2>Vocabulario de negociación — frases clave</h2>
<h3>Abrir una negociación</h3>
<ul>
  <li>"We're here today to discuss the terms of..."</li>
  <li>"I'd like to propose / suggest that we..."</li>
  <li>"Our position on this matter is..."</li>
  <li>"Perhaps we could start by outlining our key priorities."</li>
</ul>

<h3>Hacer concesiones y condiciones</h3>
<ul>
  <li>"We'd be willing to accept X, provided that..."</li>
  <li>"We could consider that, on the condition that..."</li>
  <li>"That's a possibility, but only if..."</li>
  <li>"We can be flexible on the timeline, but the price is non-negotiable."</li>
</ul>

<h3>Pedir clarificación (sin perder la posición)</h3>
<ul>
  <li>"Could you elaborate on that point?"</li>
  <li>"If I understand correctly, you're suggesting that..."</li>
  <li>"I'd like to make sure we're on the same page regarding..."</li>
  <li>"What exactly do you mean by 'reasonable notice'?"</li>
</ul>

<h3>Rechazar sin cerrar la puerta</h3>
<ul>
  <li>"That's not something we're in a position to accept at this stage."</li>
  <li>"I'm afraid that falls outside our parameters."</li>
  <li>"We'd need to revisit that aspect — perhaps there's a middle ground."</li>
  <li>"I appreciate the offer, but we'll need to give this further thought."</li>
</ul>

<h3>Cerrar el acuerdo</h3>
<ul>
  <li>"I think we've reached a consensus on the main points."</li>
  <li>"Let's put this in writing and circle back by [date]."</li>
  <li>"We're pleased to move forward on these terms."</li>
  <li>"I'll have our legal team draft the contract for review."</li>
</ul>

<h2>Vocabulario de contratos en inglés</h2>
<p>Los contratos internacionales en inglés usan vocabulario jurídico específico:</p>
<ul>
  <li><strong>Parties</strong>: las partes del contrato (Provider, Client, Licensor, Licensee)</li>
  <li><strong>Whereas</strong>: considerando que (inicia las cláusulas de antecedentes)</li>
  <li><strong>Hereinafter referred to as</strong>: en adelante denominado como</li>
  <li><strong>Indemnification</strong>: indemnización — la parte A protege a la parte B de ciertos riesgos</li>
  <li><strong>Liability</strong>: responsabilidad legal</li>
  <li><strong>Force majeure</strong>: fuerza mayor — eventos fuera del control de las partes</li>
  <li><strong>Governing law</strong>: ley aplicable — qué jurisdicción regula el contrato</li>
  <li><strong>Termination clause</strong>: cláusula de terminación</li>
  <li><strong>Confidentiality / NDA</strong>: confidencialidad / Non-Disclosure Agreement</li>
  <li><strong>Dispute resolution</strong>: resolución de disputas (arbitraje, mediación, litigio)</li>
</ul>

<h2>Presentaciones en inglés ante clientes internacionales</h2>
<p>Una presentación de negocios en inglés sigue una estructura reconocible para audiencias angloparlantes:</p>
<ol>
  <li><strong>Hook</strong>: abre con una pregunta, estadística impactante o afirmación que captura la atención</li>
  <li><strong>Overview</strong>: "Today I'll be covering three main points: [A], [B] and [C]"</li>
  <li><strong>Content</strong>: desarrolla cada punto con datos, ejemplos, historias</li>
  <li><strong>Summary</strong>: "To summarise, we've seen that..."</li>
  <li><strong>Call to action</strong>: "The next step is... I'd like to propose that..."</li>
  <li><strong>Q&A</strong>: "I'd be happy to take any questions."</li>
</ol>

<h3>Frases para el Q&A (lo que más da nervios)</h3>
<ul>
  <li>"That's a great question — let me address that directly."</li>
  <li>"I don't have that figure to hand, but I'll follow up with you after the meeting."</li>
  <li>"Could you clarify what specifically you mean? I want to make sure I answer the right question."</li>
  <li>"I think what you're really asking is..."</li>
</ul>

<h2>Emails de negocios en inglés — registro correcto</h2>
<p>El registro de un email de negocios en inglés sigue una escala:</p>
<ul>
  <li><strong>Formal</strong> (cliente nuevo, gobierno, legal): "Dear Mr./Ms. Smith," → "Yours sincerely,"</li>
  <li><strong>Semi-formal</strong> (contraparte conocida): "Dear James," → "Best regards," / "Kind regards,"</li>
  <li><strong>Informal</strong> (colega cercano): "Hi James," → "Best," / "Thanks,"</li>
</ul>
<p>Error frecuente de colombianos: usar "Dear [nombre]" con alguien que ya te escribe con "Hi" — suena excesivamente formal y crea distancia. Iguala el registro del interlocutor.</p>

<h2>WeLearn y el inglés de negocios</h2>
<p>Preparamos inglés de negocios internacional para profesionales colombianos con exposición al mundo angloparlante: negociación, presentaciones, emails y redacción de contratos. El programa se adapta a tu sector (finanzas, comercio, tecnología, consultoría). <a href="https://wa.me/573005004253?text=Hola%2C%20necesito%20mejorar%20mi%20ingl%C3%A9s%20de%20negocios%20para%20negociaciones%20internacionales.%20%C2%BFTienen%20programa%3F" target="_blank" rel="noopener noreferrer">Escríbenos con tu área profesional</a>.</p>
<p>Lee también: <a href="/blog/ingles-para-entrevistas-de-trabajo-en-multinacionales">Inglés para entrevistas en multinacionales</a> y <a href="/blog/ingles-b2-c1-para-trabajo-remoto-global">Inglés B2–C1 para trabajo remoto</a>.</p>
    `,
  },

  // ── Article 115 ──────────────────────────────────────────────────────────────
  {
    slug: 'migrar-reino-unido-requisitos-ingles-visa-2026',
    title: 'Migrar al Reino Unido en 2026: requisitos de inglés por tipo de visa',
    description: 'El Reino Unido tiene requisitos específicos de inglés para cada tipo de visa. Guía actualizada con los niveles exigidos, pruebas aceptadas y cómo prepararse desde Colombia.',
    metaTitle: 'Migrar al Reino Unido: requisitos de inglés por visa',
    metaDescription:
      'Niveles de inglés exigidos en 2026 para cada tipo de visa británica, qué pruebas se aceptan y cómo prepararlo desde Colombia.',
    date: '2026-05-31',
    readTime: 10,
    category: 'Migración',
    tags: ['Migración', 'Reino Unido', 'inglés', 'visa', 'Skilled Worker', 'IELTS UKVI'],
    body: `
<h2>El inglés como requisito formal en las visas del Reino Unido</h2>
<p>El Home Office del Reino Unido exige demostrar nivel de inglés para la mayoría de visas de trabajo y residencia. A diferencia de otros destinos donde el inglés es un "plus", en el Reino Unido el idioma es un requisito legal — sin la prueba aprobada, la visa se deniega.</p>
<p>Post-Brexit (desde 2021), el sistema de puntos (Points-Based Immigration System) reemplazó la libre circulación de la UE. Ahora todos los extranjeros — incluyendo europeos — necesitan patrocinio laboral y cumplir requisitos de idioma.</p>

<h2>Pruebas de inglés aceptadas para visas UK</h2>
<p>El Home Office tiene una lista de "Secure English Language Tests" (SELTs) — las únicas pruebas aceptadas para visas. No son las mismas que para universidades:</p>
<ul>
  <li><strong>IELTS for UKVI</strong>: versión especial del IELTS con protocolo de seguridad adicional. Diferente del IELTS regular (aunque el contenido es similar).</li>
  <li><strong>Trinity College London ISE</strong>: Speaking & Listening integrado con Writing & Reading</li>
  <li><strong>LanguageCert International ESOL SELT</strong></li>
  <li><strong>Pearson PTE Academic UKVI</strong></li>
  <li><strong>PSI Services</strong></li>
</ul>
<p>El IELTS académico o general regular (no UKVI) NO es válido para la mayoría de visas del Home Office. Debes tomar específicamente el IELTS for UKVI.</p>

<h2>Requisitos de inglés por tipo de visa</h2>
<h3>Skilled Worker Visa (Visa de Trabajador Calificado)</h3>
<p>Requisito: inglés nivel B1 (CEFR) demostrado con prueba SELT</p>
<p>IELTS for UKVI mínimo: 4.0 en cada componente (Listening, Reading, Writing, Speaking)</p>
<p>Sin embargo, puedes quedar exento si:</p>
<ul>
  <li>Eres nacional de un país donde el inglés es idioma oficial (USA, Canadá, Australia, etc.)</li>
  <li>Tienes un título universitario impartido completamente en inglés</li>
  <li>Ya tienes un permiso de residencia previo en UK basado en inglés</li>
</ul>

<h3>Student Visa (Visa de Estudiante)</h3>
<p>El requisito lo pone la universidad, no el Home Office directamente. Pero la universidad debe verificar el inglés antes de emitir el CAS (Confirmation of Acceptance for Studies). Niveles típicos:</p>
<ul>
  <li>Pregrado: IELTS for UKVI 5.5–6.0</li>
  <li>Posgrado (maestría): IELTS for UKVI 6.0–6.5</li>
  <li>Doctorado: IELTS for UKVI 6.5–7.0</li>
</ul>

<h3>UK Global Talent Visa</h3>
<p>Diseñada para líderes en ciencias, humanidades, ingeniería, artes digitales o academia. Si eres aprobado por el organismo evaluador (Royal Society, British Academy, Tech Nation, etc.), no hay requisito de inglés específico — la evaluación del talento es el criterio.</p>

<h3>Graduate Visa (Post-Study Work)</h3>
<p>Para graduados de universidades UK que quieren quedarse a trabajar 2 años (3 para doctorados). No requiere prueba de inglés adicional — ya la aprobaste para entrar a estudiar.</p>

<h3>Family Visa (reunificación familiar)</h3>
<p>Si te reúnes con un ciudadano o residente permanente del UK:</p>
<ul>
  <li>Requiere inglés mínimo A1 (IELTS for UKVI 3.0–3.5 en cada componente)</li>
  <li>Aumenta a A2 cuando renuevas (FLR(M))</li>
  <li>B1 para la solicitud de Settlement (ILR — Indefinite Leave to Remain)</li>
</ul>

<h2>IELTS for UKVI — cómo tomarlo desde Colombia</h2>
<p>El IELTS for UKVI está disponible en los mismos centros que el IELTS regular (British Council, IDP). Debes especificar que quieres el IELTS for UKVI al registrarte — no el Academic o General estándar. El costo es similar: aproximadamente USD $250–$280.</p>
<p>Los resultados son válidos por 2 años para la solicitud de visa.</p>

<h2>Life in the UK Test — para residencia permanente</h2>
<p>Después de 5 años de residencia legal en UK, puedes solicitar el Indefinite Leave to Remain (ILR). Además del inglés B1, debes pasar el <strong>Life in the UK Test</strong> — un examen de historia, cultura y valores británicos. Tiene 24 preguntas y debes acertar 18 (75%). Se estudia con un libro oficial.</p>

<h2>Timeline para un colombiano — de B1 a visa Skilled Worker</h2>
<ul>
  <li>Si estás en A2: 6–8 meses para llegar a B1 estable</li>
  <li>Si estás en B1: 2–3 meses de preparación específica para IELTS for UKVI (4.0 en cada componente)</li>
  <li>Si estás en B2: el B1 del examen es alcanzable sin preparación extensa — practica el formato específico</li>
</ul>

<h2>WeLearn y el inglés para migración al Reino Unido</h2>
<p>Preparamos IELTS for UKVI para candidatos a visas del Home Office. Conocemos los requisitos específicos de cada tipo de visa y ajustamos la preparación según el nivel que necesitas demostrar. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20migrar%20al%20Reino%20Unido%20y%20necesito%20prepararme%20para%20el%20IELTS%20for%20UKVI.%20%C2%BFTienen%20clases%3F" target="_blank" rel="noopener noreferrer">Escríbenos con el tipo de visa que buscas</a>.</p>
<p>Lee también: <a href="/blog/ielts-academic-vs-general-training-cual-elegir">IELTS Academic vs. General Training</a> y <a href="/blog/migrar-a-australia-ielts-visa-puntos-2026">Migrar a Australia: IELTS y visa por puntos</a>.</p>
    `,
  },

  // ── Article 116 ──────────────────────────────────────────────────────────────
  {
    slug: 'coreano-canciones-kpop-para-aprender-idioma',
    title: 'Canciones de K-pop para aprender coreano: cuáles sirven y por qué',
    description: 'El K-pop puede ser una herramienta de aprendizaje de coreano, pero solo si lo usas bien. Guía práctica con canciones recomendadas y método de estudio con música.',
    metaTitle: 'Canciones de K-pop para aprender coreano',
    metaDescription:
      'Cuáles sirven de verdad, por qué muchas no, y el método para estudiar coreano con música sin quedarte solo en la letra.',
    date: '2026-05-31',
    readTime: 8,
    category: 'Coreano',
    tags: ['Coreano', 'K-pop', 'música', 'aprendizaje', 'hangul', 'vocabulario'],
    body: `
<h2>El K-pop como motivador y herramienta de aprendizaje</h2>
<p>Muchos estudiantes de coreano empezaron por el K-pop — las canciones de BTS, BLACKPINK, Stray Kids, aespa crean un vínculo emocional con el idioma que es difícil de replicar con libros de texto. La pregunta es si ese vínculo se puede convertir en aprendizaje real. La respuesta es sí — con el método correcto.</p>
<p>Lo que el K-pop sí aporta:</p>
<ul>
  <li>Vocabulario frecuente en contexto emocional (más memorable)</li>
  <li>Pronunciación: escuchas coreano real repetidamente</li>
  <li>Motivación sostenida — las canciones que amas, las escuchas cientos de veces</li>
  <li>Familiarización con el ritmo y la entonación del coreano</li>
</ul>
<p>Lo que no aporta por sí solo:</p>
<ul>
  <li>Gramática sistemática</li>
  <li>Vocabulario formal o de examen (TOPIK)</li>
  <li>Producción activa (hablar)</li>
  <li>Coreano de conversación real (las letras son poéticas y no representan el habla natural)</li>
</ul>

<h2>El método correcto: estudio activo con canciones</h2>
<h3>Paso 1: Escoge una canción que genuinamente ames</h3>
<p>La motivación es clave. Si no amas la canción, el método no funciona porque el cerebro no retiene lo que no le importa.</p>

<h3>Paso 2: Lee la letra en hangul (no en romanización)</h3>
<p>Antes de buscar la traducción, intenta leer la letra en hangul. Si no puedes, es señal de que necesitas consolidar el hangul primero (1–2 semanas de práctica intensiva de lectura). La romanización (escribir coreano en letras latinas) es un atajo que retrasa el aprendizaje real.</p>

<h3>Paso 3: Aprende la letra línea por línea</h3>
<ol>
  <li>Escucha la línea</li>
  <li>Lee la línea en hangul</li>
  <li>Busca la traducción de cada palabra (no de la frase completa — palabra por palabra)</li>
  <li>Identifica la gramática: ¿qué partícula se usa? ¿Qué conjugación verbal?</li>
  <li>Repite la línea en voz alta imitando la pronunciación del artista</li>
</ol>

<h3>Paso 4: Crea flashcards de las palabras nuevas</h3>
<p>De cada canción, extrae 5–10 palabras que no conocías y añádelas a tu mazo de Anki. Una canción estudiada así puede darte 30–50 palabras nuevas en contexto memorable.</p>

<h3>Paso 5: Canta o recita la canción completa</h3>
<p>Aprende la canción de memoria. La producción activa (cantarla tú) activa una parte diferente del aprendizaje que solo escuchar. Además, cada vez que la escuches, el vocabulario se refuerza.</p>

<h2>Canciones recomendadas por nivel</h2>
<h3>Principiante (A1) — vocabulario básico y pronunciación clara</h3>
<ul>
  <li>BTS — "Spring Day" (봄날): vocabulario de emociones y naturaleza. Pronunciación clara.</li>
  <li>IU — "Good Day" (좋은 날): vocabulario cotidiano, expresiones de sentimientos.</li>
  <li>EXO — "Lucky One": mezcla de inglés y coreano fácil de distinguir.</li>
</ul>

<h3>Intermedio (A2–B1) — gramática más compleja</h3>
<ul>
  <li>BTS — "DNA": pronombres y verbos de acción. Ritmo más rápido.</li>
  <li>BLACKPINK — "How You Like That": vocabulario de actitud y confianza.</li>
  <li>Stray Kids — "Miroh": vocabulario de autoconfianza y superación. Coreano más coloquial.</li>
</ul>

<h3>Avanzado (B1+) — coreano poético y complejo</h3>
<ul>
  <li>BTS — "Blood Sweat & Tears" (피 땀 눈물): vocabulario literario, referencias culturales.</li>
  <li>RM — "Moonchild": poético, reflexivo, vocabulario culto.</li>
  <li>IU — "Palette" (팔레트): letra introspectiva con vocabulario de adultos.</li>
</ul>

<h2>Vocabulario frecuente en K-pop</h2>
<p>Estas palabras aparecen en decenas de canciones — aprenderlas te da una base:</p>
<ul>
  <li>사랑 (sarang) — amor</li>
  <li>마음 (ma-eum) — corazón / mente / sentimiento</li>
  <li>눈물 (nunmul) — lágrimas</li>
  <li>빛 (bit) — luz</li>
  <li>꿈 (kkum) — sueño</li>
  <li>함께 (hamkke) — juntos</li>
  <li>별 (byeol) — estrella</li>
  <li>영원 (yeonwon) — eternidad / para siempre</li>
</ul>

<h2>K-pop no reemplaza el estudio estructurado</h2>
<p>El K-pop es el complemento perfecto para el aprendizaje de coreano — no el método principal. Las canciones te dan motivación, vocabulario contextual y exposición auditiva. La gramática, las partículas, los niveles de formalidad y la preparación para el TOPIK requieren estudio sistemático.</p>
<p>En WeLearn integramos recursos como K-pop y K-dramas en el programa de coreano como complemento a las clases estructuradas. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20aprender%20coreano%20y%20me%20gusta%20el%20K-pop.%20%C2%BFTienen%20un%20programa%20que%20integre%20esto%3F" target="_blank" rel="noopener noreferrer">Escríbenos y armamos tu plan</a>.</p>
<p>Lee también: <a href="/blog/coreano-k-dramas-para-aprender-series-recomendadas">K-dramas para aprender coreano</a> y <a href="/blog/hangul-aprender-en-una-semana-guia-completa">Aprender hangul en 1 semana</a>.</p>
    `,
  },

  // ── Article 117 ──────────────────────────────────────────────────────────────
  {
    slug: 'ielts-reading-skimming-scanning-tecnicas',
    title: 'IELTS Reading: skimming, scanning y las técnicas que realmente dan tiempo',
    description: 'El tiempo es el mayor enemigo en el IELTS Reading. Aprende las técnicas de skimming y scanning correctamente aplicadas al formato IELTS para terminar los 3 pasajes a tiempo.',
    metaTitle: 'IELTS Reading: skimming y scanning que sí dan tiempo',
    metaDescription:
      'Cómo aplicar skimming y scanning al formato del IELTS para terminar los tres pasajes dentro del tiempo, sin leerlo todo.',
    date: '2026-05-31',
    readTime: 9,
    category: 'IELTS',
    tags: ['IELTS', 'Reading', 'skimming', 'scanning', 'tiempo', 'estrategia'],
    body: `
<h2>El problema del tiempo en el IELTS Reading</h2>
<p>El IELTS Reading tiene 60 minutos para leer 3 pasajes (2,000–2,500 palabras en total) y responder 40 preguntas. Muchos candidatos no terminan — no por falta de inglés, sino por falta de estrategia de lectura eficiente. Leer cada palabra de cada pasaje es un error fatal.</p>
<p>La solución: skimming y scanning. Dos técnicas de lectura rápida que, correctamente aplicadas al IELTS, pueden reducir tu tiempo de lectura a la mitad sin perder precisión.</p>

<h2>Skimming — leer para la idea general</h2>
<p>Skimming es leer muy rápidamente para capturar la idea general de un texto — sin detenerse en detalles. Técnicamente:</p>
<ul>
  <li>Lees el <strong>título</strong> y el primer párrafo completo</li>
  <li>De los párrafos centrales, lees solo la <strong>primera oración</strong> (topic sentence)</li>
  <li>Lees el <strong>último párrafo</strong> completo (conclusión)</li>
</ul>
<p>Con skimming puedes entender el tema principal, la estructura del argumento y el tono del texto en 2–3 minutos (vs. 10–12 minutos leyendo todo). Esto te permite ubicar las respuestas más rápidamente después.</p>

<h3>Cuándo usar skimming en el IELTS Reading</h3>
<ul>
  <li>Al inicio de cada pasaje: skim primero (90 segundos máximo) antes de leer las preguntas</li>
  <li>Para preguntas de "main idea" o "purpose of the text"</li>
  <li>Para preguntas de "Which paragraph discusses..."</li>
</ul>

<h2>Scanning — buscar información específica</h2>
<p>Scanning es buscar un dato específico en el texto sin leer todo — como cuando buscas un número de teléfono en una lista. El ojo recorre el texto buscando un patrón visual (número, nombre propio, palabra clave).</p>
<p>Para el IELTS Reading:</p>
<ol>
  <li>Lees la pregunta e identificas la palabra clave (key word)</li>
  <li>Buscas esa palabra (o un sinónimo) en el pasaje con el ojo — no leyendo</li>
  <li>Cuando la encuentras, lees las 2–3 oraciones alrededor para responder</li>
</ol>

<h3>Sinónimos y paráfrasis — el desafío del scanning en IELTS</h3>
<p>El IELTS nunca usa las mismas palabras de la pregunta en el texto — siempre parafrasea. Ejemplo:</p>
<ul>
  <li>Pregunta: "According to the text, what is the main cause of deforestation?"</li>
  <li>Texto: "The primary driver of forest loss is agricultural expansion."</li>
</ul>
<p>Debes escanear buscando el <em>significado</em>, no la palabra literal. Sinónimo: "cause" = "driver". Esto requiere vocabulario amplio y práctica con paráfrasis.</p>

<h2>Distribución del tiempo por pasaje</h2>
<p>El IELTS tiene 3 pasajes en orden de dificultad creciente. Distribución recomendada:</p>
<ul>
  <li><strong>Pasaje 1</strong>: 17–18 minutos (el más fácil, menos tiempo = más para los difíciles)</li>
  <li><strong>Pasaje 2</strong>: 20 minutos</li>
  <li><strong>Pasaje 3</strong>: 22–23 minutos (el más difícil)</li>
</ul>
<p>Total: 60 minutos. No uses más de 18 minutos en el pasaje 1 aunque no hayas terminado — avanza y regresa si sobra tiempo.</p>

<h2>Tipos de pregunta y estrategia de tiempo</h2>
<table>
  <thead><tr><th>Tipo de pregunta</th><th>Estrategia</th><th>Tiempo por pregunta</th></tr></thead>
  <tbody>
    <tr><td>True/False/Not Given</td><td>Seguir el orden del texto; subrayar la sección relevante</td><td>60–90 seg</td></tr>
    <tr><td>Multiple choice</td><td>Leer el stem + todas las opciones antes de buscar en el texto</td><td>90 seg</td></tr>
    <tr><td>Matching headings</td><td>Skim cada párrafo + leer la primera/última oración</td><td>60 seg por párrafo</td></tr>
    <tr><td>Sentence completion</td><td>Scan por la palabra clave + completar con palabras del texto</td><td>60 seg</td></tr>
    <tr><td>Summary completion</td><td>Leer el resumen primero para entender qué información busca</td><td>2 min total</td></tr>
  </tbody>
</table>

<h2>El error más caro: empezar a leer antes de leer las preguntas</h2>
<p>El error clásico de candidatos sin preparación: leer el pasaje completo, luego ir a las preguntas. Esto consume el doble del tiempo necesario. El orden correcto:</p>
<ol>
  <li>Skim rápido del pasaje (90 seg) — solo para el mapa mental</li>
  <li>Lee las preguntas del primer bloque</li>
  <li>Scan del pasaje buscando la información específica</li>
  <li>Responde</li>
  <li>Pasa al siguiente bloque de preguntas</li>
</ol>

<h2>Práctica de velocidad lectora</h2>
<p>Para mejorar la velocidad de lectura en inglés:</p>
<ul>
  <li>Lee noticias en inglés diariamente (BBC, The Guardian) — cronometrado. El objetivo es 250–300 palabras por minuto.</li>
  <li>Practica "not sub-vocalising" — no pronunciar internamente las palabras. La voz interna limita la velocidad.</li>
  <li>Usa los textos de Cambridge IELTS 14–19 cronometrados — 20 minutos por pasaje máximo.</li>
</ul>

<h2>WeLearn y la preparación IELTS Reading</h2>
<p>Trabajamos las técnicas de skimming y scanning de forma sistemática con textos reales del IELTS. En 4–6 semanas de práctica guiada, la mayoría de estudiantes reduce su tiempo de lectura sin perder precisión. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20mejorar%20mi%20IELTS%20Reading%20y%20administrar%20mejor%20el%20tiempo.%20%C2%BFTienen%20clases%3F" target="_blank" rel="noopener noreferrer">Escríbenos y empezamos esta semana</a>.</p>
<p>Lee también: <a href="/blog/ielts-reading-true-false-not-given-estrategia">IELTS Reading: True, False, Not Given</a> y <a href="/blog/ielts-listening-sections-3-4-estrategias-avanzadas">IELTS Listening secciones 3 y 4</a>.</p>
    `,
  },

  // ── Article 118 ──────────────────────────────────────────────────────────────
  {
    slug: 'frances-dalf-c1-para-universidades-y-trabajo-en-francia',
    title: 'DALF C1: qué puertas abre en Francia, Quebec y el mundo francófono',
    description: 'El DALF C1 es el certificado de francés más valorado para trabajar y estudiar en Francia o Quebec. Guía de su estructura, nivel exigido y cómo prepararse.',
    metaTitle: 'DALF C1: qué puertas abre en Francia y Quebec',
    metaDescription:
      'El certificado de francés más valorado para estudiar y trabajar en el mundo francófono. Estructura, nivel exigido y preparación.',
    date: '2026-05-31',
    readTime: 9,
    category: 'Francés',
    tags: ['Francés', 'DALF', 'C1', 'Francia', 'Quebec', 'universidades', 'trabajo'],
    body: `
<h2>Qué es el DALF C1 y por qué importa</h2>
<p>El DALF (Diplôme Approfondi de Langue Française) es el diploma de francés de alto nivel — C1 y C2 — emitido por el Ministerio de Educación francés a través de France Éducation International. El DALF C1 certifica un nivel avanzado de francés que permite:</p>
<ul>
  <li>Ingresar a universidades francesas sin examen adicional de idioma</li>
  <li>Acceder a programas de maestría y doctorado en Francia, Bélgica, Suiza francófona y Quebec</li>
  <li>Trabajar en empresas internacionales con operaciones en países francófonos</li>
  <li>Solicitar la carta de residencia francesa en proceso de naturalización</li>
</ul>
<p>El DALF C1 es reconocido de por vida — nunca vence. Es la única certificación de francés que muchas universidades francesas aceptan para exención del examen de idioma.</p>

<h2>DALF C1 vs. TCF/TEF — cuándo elegir cada uno</h2>
<table>
  <thead><tr><th>Examen</th><th>Propósito principal</th><th>Vigencia</th><th>Costo aprox.</th></tr></thead>
  <tbody>
    <tr><td>DALF C1/C2</td><td>Universidades, empleo, naturalización</td><td>De por vida</td><td>EUR 115–150</td></tr>
    <tr><td>DELF B2/B1</td><td>Universidades (nivel más bajo), integración</td><td>De por vida</td><td>EUR 80–115</td></tr>
    <tr><td>TCF Canada</td><td>Solo immigración canadiense (Express Entry, Quebec)</td><td>2 años</td><td>EUR 150–200</td></tr>
    <tr><td>TEF Canada</td><td>Solo inmigración canadiense</td><td>2 años</td><td>EUR 150–200</td></tr>
    <tr><td>TCF (estándar)</td><td>Universidades, trabajo (no inmigración)</td><td>2 años</td><td>EUR 130</td></tr>
  </tbody>
</table>
<p>Regla general: si tu objetivo es estudiar o trabajar en Francia o Bélgica a largo plazo, el DALF C1 es la inversión correcta — no vence y es el estándar académico. Si tu objetivo es inmigrar a Canadá, el TCF Canada o TEF Canada son los únicos válidos para IRCC.</p>

<h2>Estructura del DALF C1</h2>
<p>El DALF C1 evalúa cuatro habilidades:</p>
<ol>
  <li><strong>Compréhension de l'oral (CO)</strong>: comprensión auditiva — escuchas 2 documentos auténticos (conferencia, entrevista, debate) y respondes preguntas de análisis. Duración: 40 min.</li>
  <li><strong>Compréhension des écrits (CE)</strong>: comprensión lectora — lees 2–3 textos complejos (artículo, ensayo, texto de opinión) y respondes preguntas de síntesis. Duración: 50 min.</li>
  <li><strong>Production écrite (PE)</strong>: producción escrita — escribes un texto argumentativo de 700–1000 palabras sobre un tema dado (a partir de los textos leídos). Duración: 2h30.</li>
  <li><strong>Production orale (PO)</strong>: producción oral — expones un tema durante 30 minutos de preparación + 30 minutos de presentación y debate con el examinador. Nivel de discusión académica.</li>
</ol>

<h2>Lo que se evalúa en la producción oral C1</h2>
<p>La producción oral del DALF C1 no es una conversación — es una <strong>presentación académica y debate</strong>. El candidato recibe un "dossier" de documentos (artículos, datos, extractos) sobre un tema de actualidad y debe:</p>
<ul>
  <li>Analizar y sintetizar los documentos en 30 minutos de preparación</li>
  <li>Presentar una posición argumentada en 10 minutos</li>
  <li>Defender su posición en un intercambio con el examinador (20 minutos)</li>
</ul>
<p>Los temas suelen ser sociales, culturales o científicos: inteligencia artificial, medio ambiente, desigualdad, diversidad cultural, futuro del trabajo.</p>

<h2>Cuánto francés necesitas para superar el DALF C1</h2>
<p>El C1 de francés para hispanohablantes es alcanzable — pero requiere tiempo:</p>
<ul>
  <li>Desde cero (A0): 2–3 años de estudio serio (8 h/semana)</li>
  <li>Desde B2: 6–12 meses de preparación intensiva del nivel C1</li>
  <li>Desde B1 sólido: 12–18 meses</li>
</ul>
<p>Lo más exigente del C1: la producción oral académica y la escritura argumentativa de alta densidad. Son habilidades que requieren práctica constante con retroalimentación — no se desarrollan solo con exposición pasiva.</p>

<h2>Dónde tomar el DALF C1 en Colombia</h2>
<p>El DALF se aplica en centros autorizados Alliance Française en Colombia:</p>
<ul>
  <li>Alliance Française de Bogotá</li>
  <li>Alliance Française de Medellín</li>
  <li>Alliance Française de Cali</li>
  <li>Alliance Française de Barranquilla</li>
</ul>
<p>Las convocatorias son en mayo y noviembre generalmente. Las inscripciones abren 2–3 meses antes. El resultado llega en 4–6 semanas.</p>

<h2>WeLearn y la preparación DALF C1</h2>
<p>La preparación para el DALF C1 es especializada — requiere dominar el argot académico del francés, las estructuras de ensayo formal y la presentación oral de nivel universitario. En WeLearn preparamos el DALF C1 con tutores especializados en el formato. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20prepararme%20para%20el%20DALF%20C1%20de%20franc%C3%A9s.%20%C2%BFTienen%20clases%20especializadas%3F" target="_blank" rel="noopener noreferrer">Escríbenos con tu nivel actual de francés</a>.</p>
<p>Lee también: <a href="/blog/delf-cual-nivel-necesitas-y-para-que-sirve">DELF: cuál nivel necesitas según tu objetivo</a> y <a href="/blog/frances-b2-para-que-sirve-que-puertas-abre">Francés B2: qué puertas abre</a>.</p>
    `,
  },

  // ── Article 119 ──────────────────────────────────────────────────────────────
  {
    slug: 'ingles-para-abogados-y-profesionales-del-derecho',
    title: 'Inglés jurídico para abogados colombianos: contratos, arbitraje y documentos legales',
    description: 'El inglés jurídico tiene vocabulario y convenciones propias. Guía para abogados colombianos que trabajan con clientes o firmas internacionales.',
    metaTitle: 'Inglés jurídico para abogados: contratos y arbitraje',
    metaDescription:
      'El inglés jurídico tiene vocabulario y convenciones propias. Qué dominar para trabajar con clientes y firmas internacionales.',
    date: '2026-05-31',
    readTime: 9,
    category: 'Inglés',
    tags: ['Inglés', 'derecho', 'jurídico', 'abogados', 'contratos', 'C1', 'professional'],
    body: `
<h2>El inglés jurídico — un idioma dentro del idioma</h2>
<p>El inglés legal tiene su propio vocabulario, su propia sintaxis y sus propias convenciones que lo diferencian del inglés general. Un abogado colombiano con inglés B2 general puede entender el 80% de un contrato en inglés — pero ese 20% restante de tecnicismos jurídicos puede ser la diferencia entre un acuerdo favorable y uno desventajoso.</p>
<p>El inglés jurídico importa cuando:</p>
<ul>
  <li>Tu firma representa a clientes extranjeros con contratos en inglés</li>
  <li>Participas en arbitrajes internacionales (CCI, ICSID, ICC)</li>
  <li>Redactas o revisas contratos de joint ventures, M&A, licencias de IP</li>
  <li>Correspondes con abogados o contrapartes en países angloparlantes</li>
  <li>Quieres realizar un LLM en una universidad angloparlante</li>
</ul>

<h2>Vocabulario jurídico esencial — inglés vs. español</h2>
<h3>Tipos de documentos legales</h3>
<ul>
  <li>Agreement / Contract — contrato / acuerdo</li>
  <li>Deed — escritura (pública)</li>
  <li>Memorandum of Understanding (MOU) — memorando de entendimiento</li>
  <li>Letter of Intent (LOI) — carta de intención</li>
  <li>Non-Disclosure Agreement (NDA) — acuerdo de confidencialidad</li>
  <li>Power of Attorney — poder notarial</li>
  <li>Affidavit — declaración jurada</li>
  <li>Brief — escrito / memorial</li>
</ul>

<h3>Términos contractuales</h3>
<ul>
  <li>Consideration — contraprestación (lo que cada parte da a cambio)</li>
  <li>Breach of contract — incumplimiento de contrato</li>
  <li>Liquidated damages — daños y perjuicios pactados</li>
  <li>Indemnify and hold harmless — indemnizar y mantener indemne</li>
  <li>Representations and warranties — declaraciones y garantías</li>
  <li>Covenants — obligaciones / compromisos contractuales</li>
  <li>Conditions precedent — condiciones suspensivas</li>
  <li>Assignment — cesión (de derechos u obligaciones)</li>
  <li>Severability — divisibilidad (cláusula de independencia de cláusulas)</li>
</ul>

<h3>Términos de litigio y arbitraje</h3>
<ul>
  <li>Claimant / Respondent — demandante / demandado (en arbitraje)</li>
  <li>Plaintiff / Defendant — demandante / demandado (en litigio)</li>
  <li>Discovery — descubrimiento probatorio (fase de intercambio de pruebas)</li>
  <li>Deposition — declaración extrajudicial bajo juramento</li>
  <li>Injunction — orden judicial de hacer o no hacer</li>
  <li>Stay of proceedings — suspensión del proceso</li>
  <li>Award — laudo (en arbitraje)</li>
  <li>Enforcement — ejecución (de un laudo o sentencia)</li>
</ul>

<h2>Cómo leer un contrato en inglés — metodología</h2>
<p>Los contratos anglosajones (common law) siguen una estructura diferente al derecho civil colombiano. La secuencia típica:</p>
<ol>
  <li><strong>Recitals / Whereas clauses</strong>: antecedentes del contrato — por qué las partes contratan</li>
  <li><strong>Definitions</strong>: define los términos usados en el contrato — crucial leerlas primero</li>
  <li><strong>Operative clauses</strong>: las obligaciones reales de cada parte</li>
  <li><strong>Representations and Warranties</strong>: lo que cada parte declara como verdadero</li>
  <li><strong>Conditions</strong>: requisitos que deben cumplirse para que el contrato sea efectivo</li>
  <li><strong>General Provisions / Boilerplate</strong>: cláusulas estándar (governing law, entire agreement, amendments)</li>
  <li><strong>Schedules / Annexes</strong>: documentos adjuntos con detalles técnicos o listas</li>
</ol>
<p>El "boilerplate" (cláusulas tipo) parece poco importante pero puede ser decisivo: la cláusula de "governing law" determina qué jurisdicción resuelve conflictos.</p>

<h2>El inglés oral en reuniones jurídicas internacionales</h2>
<p>Las reuniones de negociación de contratos o arbitrajes internacionales tienen convenciones orales específicas:</p>
<ul>
  <li>"Our position is that..." — la forma de presentar una posición jurídica</li>
  <li>"Without prejudice to our rights under..." — sin perjuicio de nuestros derechos bajo...</li>
  <li>"We reserve the right to..." — nos reservamos el derecho a...</li>
  <li>"Subject to final documentation..." — sujeto a documentación definitiva...</li>
  <li>"We have no objection in principle, provided that..." — no tenemos objeción en principio, siempre que...</li>
</ul>

<h2>LLM en universidades angloparlantes — el inglés requerido</h2>
<p>Para un LLM (Master of Laws) en:</p>
<ul>
  <li>Harvard, Yale, NYU: IELTS 7.0–7.5 o TOEFL 100+</li>
  <li>UCL, LSE, King's College (UK): IELTS 6.5–7.0</li>
  <li>University of Toronto, McGill (Canadá): IELTS 6.5–7.0</li>
</ul>
<p>Además del inglés del examen, necesitas inglés jurídico para el "Personal Statement" (carta de motivación) y las entrevistas de admisión.</p>

<h2>WeLearn y el inglés jurídico</h2>
<p>Trabajamos inglés de especialidad para abogados — vocabulario contractual, estructura de documentos, redacción de emails jurídicos en inglés y preparación oral para reuniones internacionales. El programa se adapta al perfil del abogado: litigante, transaccional, arbitraje, propiedad intelectual. <a href="https://wa.me/573005004253?text=Hola%2C%20soy%20abogado%2Fa%20y%20necesito%20mejorar%20mi%20ingl%C3%A9s%20jur%C3%ADdico.%20%C2%BFTienen%20programa%20especializado%3F" target="_blank" rel="noopener noreferrer">Escríbenos con tu área del derecho</a>.</p>
<p>Lee también: <a href="/blog/ingles-para-negociaciones-y-contratos-internacionales">Inglés para negociaciones y contratos internacionales</a> y <a href="/blog/ingles-b2-c1-para-trabajo-remoto-global">Inglés B2–C1 para profesionales</a>.</p>
    `,
  },

  // ── Article 120 ──────────────────────────────────────────────────────────────
  {
    slug: 'aprender-italiano-con-musica-y-peliculas',
    title: 'Aprender italiano con música y películas: método práctico para hispanohablantes',
    description: 'La música italiana y el cine italiano son las herramientas de inmersión más placenteras. Guía con recursos recomendados y método de estudio activo para hispanohablantes.',
    metaTitle: 'Aprender italiano con música y películas',
    metaDescription:
      'El cine y la música italianos son la inmersión más agradable que hay. Qué recursos usar y cómo estudiarlos de forma activa.',
    date: '2026-05-31',
    readTime: 8,
    category: 'Italiano',
    tags: ['Italiano', 'música', 'películas', 'inmersión', 'recursos', 'aprendizaje'],
    body: `
<h2>Por qué el italiano se presta especialmente a la inmersión cultural</h2>
<p>El italiano tiene una tradición cultural tan rica en música, cine y gastronomía que la inmersión cultural es uno de los métodos más placenteros y efectivos de aprendizaje. A diferencia del coreano o el alemán, donde la cultura pop puede ser menos accesible inicialmente, el italiano tiene décadas de música famosa mundialmente (Pavarotti, Eros Ramazzotti, Laura Pausini) y un cine con subtítulos disponibles en plataformas globales.</p>
<p>Además, como hispanohablante, ya entiendes el 70–80% del vocabulario italiano — lo que hace que la inmersión sea productiva desde etapas muy tempranas.</p>

<h2>Método activo con canciones italianas</h2>
<h3>Por qué la música funciona para aprender italiano</h3>
<ul>
  <li>El italiano cantado es más claro que el hablado — las vocales se articulan completamente</li>
  <li>La música activa memoria emocional — retienes vocabulario aprendido en contexto emotivo</li>
  <li>La melodía fija frases completas en la memoria de largo plazo</li>
  <li>El ritmo y la entonación del italiano se internalizan naturalmente</li>
</ul>

<h3>Canciones recomendadas por nivel</h3>
<p><strong>Principiante (A1–A2)</strong>:</p>
<ul>
  <li><strong>Volare (Nel blu dipinto di blu)</strong> — Domenico Modugno: vocabulario simple, emocional</li>
  <li><strong>O sole mio</strong> — tradicional napolitana: pronunciación clara, vocabulario de naturaleza</li>
  <li><strong>Al di là</strong> — Emilio Pericoli: estructura de oraciones simple</li>
</ul>

<p><strong>Intermedio (B1)</strong>:</p>
<ul>
  <li><strong>Azzurro</strong> — Adriano Celentano: italiano coloquial, expresiones cotidianas</li>
  <li><strong>Un'estate italiana</strong> — Gianna Nannini y Edoardo Bennato: vocabulario de verano y nostalgia</li>
  <li><strong>Grande amore</strong> — Il Volo: vocabulario romántico formal</li>
</ul>

<p><strong>Avanzado (B2+)</strong>:</p>
<ul>
  <li><strong>La vita è bella</strong> — Roberto Benigni (banda sonora): lírica poética</li>
  <li><strong>Rinascerò, rinascerai</strong> — Roby Facchinetti y Stefano D'Orazio: vocabulario de resiliencia</li>
  <li><strong>Canzoni tradizionali toscanas</strong>: dialecto y vocabulario regional avanzado</li>
</ul>

<h2>Películas y series italianas para aprender</h2>
<h3>Principiantes (con subtítulos en italiano)</h3>
<ul>
  <li><strong>Benvenuti al Sud</strong> (2010): comedia italiana ligera, accento variado</li>
  <li><strong>Pane e Tulipani</strong> (2000): italiano estándar, trama cotidiana</li>
  <li><strong>Mine Vaganti</strong> (2010): historia familiar, vocabulario cotidiano</li>
</ul>

<h3>Intermedios</h3>
<ul>
  <li><strong>La vita è bella</strong> (1997): Roberto Benigni — italiano hermoso y expresivo</li>
  <li><strong>Gomorrah</strong> (serie): italiano napolitano, vocabulario coloquial intenso</li>
  <li><strong>Suburra</strong> (Netflix, serie): italiano romano moderno, trama policial</li>
</ul>

<h3>Avanzados</h3>
<ul>
  <li><strong>Il commissario Montalbano</strong> (serie): italiano siciliano, policial, vocabulario rico</li>
  <li><strong>My Brilliant Friend (L'amica geniale)</strong>: dialecto napolitano + italiano estándar — basada en las novelas de Elena Ferrante</li>
  <li><strong>Fellini — La Dolce Vita</strong>: italiano clásico culto</li>
</ul>

<h2>Netflix, Rai Play y YouTube — dónde encontrar contenido italiano</h2>
<ul>
  <li><strong>Netflix</strong>: tiene varias series italianas originales con audio y subtítulos en italiano. Busca "Italian originals" y activa el audio en italiano.</li>
  <li><strong>Rai Play</strong> (aplicación gratuita): la televisión pública italiana. Disponible fuera de Italia con VPN. Programas de cocina, noticias, telenovelas, documentales — todo en italiano real.</li>
  <li><strong>YouTube en italiano</strong>: canales de cocina (Cucina Italiana), viajes, humor, ciencia — cambia las preferencias de idioma al italiano para que el algoritmo te muestre contenido italiano.</li>
  <li><strong>Podcast di Radio Rai</strong>: podcasts gratuitos de la radio pública italiana — noticias, debates, programas culturales.</li>
</ul>

<h2>Estructura de sesión de estudio con italiano cultural</h2>
<p>Ejemplo de sesión de 45 minutos usando música y cine:</p>
<ul>
  <li><strong>5 min</strong>: repaso de flashcards Anki del día anterior</li>
  <li><strong>10 min</strong>: escucha activa de una canción (técnica línea por línea)</li>
  <li><strong>20 min</strong>: ver un episodio o fragmento de serie con subtítulos en italiano (pausa + repetición de frases clave)</li>
  <li><strong>10 min</strong>: escribir 5–8 frases propias usando vocabulario nuevo aprendido</li>
</ul>

<h2>WeLearn y el italiano</h2>
<p>En WeLearn integramos la cultura italiana en el programa de enseñanza — música, cine, gastronomía y actualidad como contexto para el aprendizaje. El programa va de cero a B2, con el vocabulario y las estructuras necesarias para el CILS o el trabajo en Italia. <a href="https://wa.me/573005004253?text=Hola%2C%20me%20interesa%20aprender%20italiano.%20%C2%BFComo%20funciona%20el%20programa%20de%20WeLearn%3F" target="_blank" rel="noopener noreferrer">Escríbenos y empezamos</a>.</p>
<p>Lee también: <a href="/blog/italiano-de-cero-a-b2-cuanto-tiempo-y-como-estudiarlo">Italiano de cero a B2: cuánto tiempo y cómo</a> y <a href="/blog/aprender-idiomas-tecnica-inmersion-en-casa">Inmersión en casa: cómo crear un ambiente de idioma</a>.</p>
    `,
  },
  // ── Article 123 ────────────────────────────────────────────────────────────
  {
    slug: 'academias-de-ingles-en-bucaramanga-comparativa-2026',
    title: 'Academias de inglés en Bucaramanga: comparativa 2026 y cómo elegir',
    description:
      'Las mejores academias de inglés en Bucaramanga en 2026: qué ofrece cada una, precios, metodología y cuál elegir según tu objetivo (IELTS, TOEFL, inglés conversacional o trabajo remoto).',
    metaTitle: 'Academias de inglés en Bucaramanga: comparativa 2026',
    metaDescription:
      'Qué ofrece cada academia de inglés de Bucaramanga, precios, metodología y cuál elegir según tu objetivo: IELTS, TOEFL o inglés general.',
    date: '2026-06-01',
    readTime: 8,
    category: 'Inglés',
    tags: ['academias de inglés Bucaramanga', 'clases de inglés Bucaramanga', 'inglés Bucaramanga', 'mejor academia inglés Bucaramanga', 'curso inglés Bucaramanga 2026'],
    body: `
<h2>¿Cómo está el mercado de inglés en Bucaramanga en 2026?</h2>
<p>Bucaramanga tiene distintas opciones para estudiar inglés: institutos, academias y clases particulares con tutores, como las de WeLearn. Cada modalidad tiene un perfil diferente. Esta guía te ayuda a elegir según lo que realmente necesitas.</p>
<p>El error más común al elegir academia de inglés en Bucaramanga es fijarse solo en el precio o en la cercanía. Lo que realmente importa es: ¿La academia tiene experiencia en tu objetivo específico? ¿Tienen tutores certificados? ¿Qué resultados tienen sus estudiantes?</p>

<h2>Tipos de academias de inglés en Bucaramanga</h2>

<h3>1. Academias tradicionales con sede física</h3>
<p>Son las más conocidas en Bucaramanga: Celai Institute, Caisa Centro de Idiomas, New English, Best English. Ofrecen clases presenciales en grupos, horarios fijos y niveles desde A1. Sus ventajas son la estructura y la interacción social; sus desventajas, los grupos grandes (10–20 personas) que limitan la corrección individual y la velocidad de progreso.</p>
<p>Costo aproximado en academias tradicionales de Bucaramanga: entre $300.000 y $900.000 COP por nivel (1–2 meses).</p>

<h3>2. Centros oficiales con énfasis cultural</h3>
<p>El Centro Colombo Americano tiene presencia en Bucaramanga y es reconocido por su enfoque cultural anglosajón. Tiene certificación de calidad y programas desde A1 hasta C1. Es una buena opción si buscas el componente cultural además del lingüístico. Sus grupos también son medianos a grandes.</p>

<h3>3. Preparación de exámenes internacionales con tutores</h3>
<p>Si tu objetivo es IELTS, TOEFL, ICFES o cualquier certificación oficial, busca tutores que conozcan los criterios de evaluación de ese examen, además de enseñar inglés general. WeLearn ofrece clases particulares en Bucaramanga y online, con preparación por examen y simulacros integrados en la plataforma.</p>

<h3>4. Plataformas online (sin presencia en Bucaramanga)</h3>
<p>Canadian College, English Training y otras plataformas ofrecen cursos online dirigidos a Bucaramanga. Son opciones válidas para inglés general, pero rara vez tienen la profundidad de preparación para exámenes internacionales que una academia especializada.</p>

<h2>Comparativa de factores clave</h2>
<table>
  <thead>
    <tr>
      <th>Factor</th>
      <th>Academias tradicionales</th>
      <th>Colombo Americano</th>
      <th>WeLearn</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Tamaño de grupo</td><td>10–20 personas</td><td>8–15 personas</td><td>Según el plan</td></tr>
    <tr><td>Especialización IELTS/TOEFL</td><td>Básica</td><td>Media</td><td>Alta (método propio)</td></tr>
    <tr><td>Tutor asignado</td><td>No</td><td>No</td><td>Sí, desde el día 1</td></tr>
    <tr><td>Modalidad</td><td>Presencial</td><td>Presencial/online</td><td>Online (toda Colombia)</td></tr>
    <tr><td>Precio/mes</td><td>$300K–$900K/nivel</td><td>$400K–$1.2M/nivel</td><td>Desde $180K/mes</td></tr>
    <tr><td>Simulacros de examen</td><td>Limitados</td><td>Limitados</td><td>Ilimitados en plataforma</td></tr>
  </tbody>
</table>

<h2>¿Cuánto cuesta el inglés en Bucaramanga en 2026?</h2>
<p>Los precios varían significativamente según la modalidad:</p>
<ul>
  <li><strong>Academias tradicionales presenciales:</strong> $300.000 a $900.000 por nivel (1–2 meses de clases grupales)</li>
  <li><strong>Centros de idiomas con prestigio:</strong> $400.000 a $1.500.000 por nivel</li>
  <li><strong>Clases individuales con tutor particular:</strong> $40.000 a $90.000 por hora</li>
  <li><strong>WeLearn:</strong> depende de la intensidad semanal; el diagnóstico inicial es de pago y ahí se define el valor exacto</li>
  <li><strong>WeLearn (paquetes de horas):</strong> paquetes de 4, 10 y 20 horas con precio decreciente por hora</li>
</ul>
<p>Para preparar IELTS o TOEFL, compara los paquetes de horas con tutor especializado con los cursos grupales según el tiempo de práctica, la retroalimentación y tu objetivo de puntaje.</p>

<h2>Cómo elegir la academia correcta según tu objetivo</h2>

<h3>Si necesitas IELTS o TOEFL para migrar o estudiar en el exterior</h3>
<p>Necesitas una academia que conozca los criterios de evaluación del examen. El IELTS Band 7+ requiere un nivel de producción oral y escrita muy específico — no basta con "saber inglés". Busca una academia con tutores que hayan preparado candidatos para ese puntaje y que usen simulacros con los estándares reales del examen. WeLearn es la opción en Bucaramanga especializada en este perfil.</p>

<h3>Si necesitas inglés conversacional para trabajo o viajes</h3>
<p>Las academias tradicionales con grupos medianos pueden funcionar bien para este objetivo. El Colombo Americano tiene buen enfoque cultural. WeLearn también ofrece preparación conversacional con tutor si prefieres progreso más rápido.</p>

<h3>Si eres estudiante y necesitas mejorar para el ICFES</h3>
<p>Para el ICFES Saber 11 necesitas un enfoque específico en comprensión de lectura, gramática funcional y vocabulario académico. La preparación ICFES de WeLearn tiene ruta propia con simulacros al estilo del examen. Muchas academias tradicionales ofrecen esto también, pero con grupos más grandes.</p>

<h3>Si tienes presupuesto ajustado</h3>
<p>Los cursos gratuitos de la Alcaldía de Bucaramanga en alianza con el SENA son una opción para inglés básico. Para niveles intermedios o avanzados, pide varias cotizaciones y compara qué incluye cada una: número de estudiantes por grupo, si hay tutor asignado, si el material está incluido y si hay evaluación de progreso. El precio por hora aislado dice poco.</p>

<h3>Si quieres clases presenciales, no online</h3>
<p>Es una preferencia legítima y más común de lo que parece: estar en un salón obliga a hablar y elimina la tentación de dejar la clase a medias. En Bucaramanga hay varias opciones presenciales, entre ellas Celai y Praxis English con grupos y horarios fijos. WeLearn también ofrece clases presenciales —tenemos sede en el barrio Sotomayor, Calle 47 # 29-33— y puedes alternar presencial y online si tu horario cambia. El detalle está en <a href="/clases-de-ingles-bucaramanga">clases de inglés con tutores en Bucaramanga</a>.</p>

<h2>Conclusión: la academia correcta depende de tu objetivo</h2>
<p>No existe "la mejor academia de inglés en Bucaramanga" sin contexto. Si tu objetivo es una certificación internacional con puntaje específico, WeLearn es la opción más especializada. Si buscas grupos grandes y horarios fijos de mañana a noche, las academias tradicionales tienen más cobertura. Lo más importante: define primero qué necesitas lograr y en cuánto tiempo.</p>
<p>¿Quieres saber qué modalidad y qué plan se adapta mejor a tu objetivo? <a href="https://wa.me/573005004253?text=Hola%2C%20vi%20el%20art%C3%ADculo%20sobre%20academias%20de%20ingl%C3%A9s%20en%20Bucaramanga%20y%20quiero%20saber%20cu%C3%A1l%20me%20conviene%20m%C3%A1s." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> y te explicamos las clases particulares disponibles.</p>
<p>Lee también: <a href="/blog/cuanto-cuesta-aprender-ingles-en-bucaramanga-2026">¿Cuánto cuesta aprender inglés en Bucaramanga en 2026?</a> y <a href="/blog/clases-de-ingles-presenciales-vs-online-bucaramanga">Clases de inglés presenciales vs online en Bucaramanga</a>.</p>
    `,
  },
  // ── Article 124 ────────────────────────────────────────────────────────────
  {
    slug: 'cuanto-cuesta-aprender-ingles-en-bucaramanga-2026',
    title: '¿Cuánto cuesta aprender inglés en Bucaramanga en 2026? Precios reales',
    description:
      'Guía completa de precios de clases de inglés en Bucaramanga 2026: academias tradicionales, clases particulares, plataformas online y paquetes de horas. Cuánto pagar según tu objetivo.',
    metaTitle: 'Cuánto cuesta aprender inglés en Bucaramanga en 2026',
    metaDescription:
      'Precios reales de academias, clases particulares y plataformas online en Bucaramanga, y cuánto conviene pagar según tu objetivo.',
    date: '2026-06-01',
    readTime: 7,
    category: 'Inglés',
    tags: ['cuánto cuesta inglés Bucaramanga', 'precio clases inglés Bucaramanga', 'academia inglés Bucaramanga precio', 'clases particulares inglés Bucaramanga', 'paquetes inglés Bucaramanga'],
    body: `
<h2>¿Cuánto se paga por aprender inglés en Bucaramanga?</h2>
<p>Esta es una de las preguntas más frecuentes de quienes quieren mejorar su inglés en Bucaramanga. Los precios varían enormemente según la modalidad, el tamaño del grupo, la especialización del tutor y si las clases son presenciales u online. Esta guía te da los precios reales del mercado en 2026.</p>

<h2>Precios según modalidad en Bucaramanga</h2>

<h3>Academias tradicionales (grupos presenciales)</h3>
<p>Las academias más conocidas en Bucaramanga como Celai Institute, CAISA, Praxis English y New English manejan grupos de 8–20 personas con precios por nivel (1–2 meses):</p>
<table>
  <thead><tr><th>Academia</th><th>Precio por nivel</th><th>Modalidad</th></tr></thead>
  <tbody>
    <tr><td>Academias básicas</td><td>$300.000–$500.000</td><td>Grupal presencial</td></tr>
    <tr><td>Academias premium</td><td>$600.000–$900.000</td><td>Grupal presencial/online</td></tr>
    <tr><td>Centro Colombo Americano</td><td>$700.000–$1.500.000</td><td>Grupal presencial</td></tr>
    <tr><td>Superprof (profesores particulares)</td><td>$30.000–$80.000/hora</td><td>Individual, variable</td></tr>
  </tbody>
</table>
<p><em>Nota: el precio "por nivel" cubre entre 40 y 80 horas de clase, dependiendo de la academia. El costo real por hora suele ser de $5.000 a $15.000 en grupos.</em></p>

<h3>Plataformas online con enfoque en Bucaramanga</h3>
<p>Varias plataformas como Canadian College y English Training ofrecen cursos online dirigidos a Bucaramanga:</p>
<ul>
  <li>Canadian College: desde $300.000/nivel, online</li>
  <li>English Training: desde $250.000/nivel, cursos A1–C1</li>
  <li>Best English: modalidad online desde $200.000/mes</li>
</ul>
<p>Estas plataformas son funcionales para inglés general, pero rara vez tienen la profundidad necesaria para preparación de exámenes IELTS o TOEFL.</p>

<h3>Clases individuales con tutor particular</h3>
<p>Los precios de profesores particulares de inglés en Bucaramanga (según Superprof y el mercado local) oscilan entre:</p>
<ul>
  <li>Tutor sin formación certificada: $25.000–$40.000/hora</li>
  <li>Tutor con formación universitaria en inglés: $50.000–$70.000/hora</li>
  <li>Tutor especializado en IELTS/TOEFL: $60.000–$90.000/hora</li>
</ul>

<h3>WeLearn — Clases particulares con tutores en Bucaramanga</h3>
<table>
  <thead><tr><th>Plan</th><th>Precio</th><th>¿Qué incluye?</th></tr></thead>
  <tbody>
    <tr><td>Diagnóstico con tutor</td><td>Consultar</td><td>Evaluación de nivel y plan personalizado; duración y precio antes de agendar</td></tr>
    <tr><td>Plan Preparación</td><td>$180.000/mes</td><td>Simulacros + feedback escrito + chat tutor 24h</td></tr>
    <tr><td>Plan Intensivo 2x/sem</td><td>$280.000/mes</td><td>Sesiones en vivo + tutor asignado + plan</td></tr>
    <tr><td>Plan Intensivo 4x/sem</td><td>$480.000/mes</td><td>Sesiones en vivo frecuentes + tutor + evaluación mensual</td></tr>
    <tr><td>Paquete 4 horas</td><td>Consultar WA</td><td>Clases en vivo prepago, sin compromiso mensual</td></tr>
    <tr><td>Paquete 10 horas</td><td>Consultar WA</td><td>Mejor precio/hora que compras sueltas</td></tr>
    <tr><td>Paquete 20 horas</td><td>Consultar WA</td><td>Mejor precio/hora disponible</td></tr>
  </tbody>
</table>

<h2>¿Cuánto cuesta prepararse para el IELTS en Bucaramanga?</h2>
<p>La preparación para el IELTS en Bucaramanga tiene un costo total que incluye el programa de preparación más el costo del examen en sí:</p>
<ul>
  <li><strong>Costo del examen IELTS</strong> (British Council / IDP): aproximadamente $1.100.000–$1.200.000 COP</li>
  <li><strong>Preparación en academia tradicional (grupal, 3 meses):</strong> $600.000–$1.800.000</li>
  <li><strong>Preparación con WeLearn:</strong> consultar según intensidad y meses de preparación</li>
  <li><strong>Preparación con paquete de horas WeLearn (20h):</strong> consultar por WhatsApp</li>
</ul>
<p>El costo total de preparar Band 7 depende de tu punto de partida, las horas de estudio y los intentos de examen. Compara los paquetes de clases con tutor y la práctica autónoma antes de decidir.</p>

<h2>¿Cuánto cuesta prepararse para el TOEFL en Bucaramanga?</h2>
<p>El examen TOEFL iBT cuesta aproximadamente USD 235 (~$1.000.000 COP al tipo de cambio de 2026). La preparación:</p>
<ul>
  <li>Cursos grupales en academia: $500.000–$1.200.000 (variable en meses)</li>
  <li>Paquete de horas WeLearn: consultar por WhatsApp</li>
</ul>

<h2>¿Vale la pena invertir en inglés en Bucaramanga?</h2>
<p>El retorno de inversión del inglés en Colombia sigue siendo uno de los más altos en educación no formal. Un profesional con IELTS Band 7 o TOEFL 90+ puede acceder a estudiar en el exterior, trabajar remoto para empresas internacionales o migrar a Canadá, Australia o el Reino Unido — con un aumento de ingresos del 3x–10x comparado con el mercado local.</p>
<p>Comparado con el costo de una maestría en Colombia ($15M–$40M) o un viaje de intercambio, invertir $500.000–$1.000.000 en preparación de inglés certificado es una de las mejores decisiones económicas disponibles en 2026.</p>

<h2>Conclusión: cómo optimizar tu inversión en inglés</h2>
<p>Si tu objetivo es conseguir un puntaje certificado (IELTS, TOEFL, ICFES), las clases individuales con tutor especializado tienen mejor relación inversión/resultado que los cursos grupales. Si tu objetivo es inglés conversacional general, las academias tradicionales o las plataformas online funcionan bien a menor costo.</p>
<p>¿Quieres saber exactamente cuánto te costaría prepararte para tu objetivo específico? <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20saber%20cu%C3%A1nto%20me%20costar%C3%ADa%20preparar%20mi%20ingl%C3%A9s%20con%20WeLearn%20en%20Bucaramanga." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> y te damos una cotización personalizada.</p>
<p>Si prefieres prepararte presencialmente, WeLearn tiene sede en el barrio Sotomayor: los horarios, cómo llegar y cómo funciona cada modalidad están en <a href="/clases-de-ingles-bucaramanga">clases de inglés en Bucaramanga, presenciales u online</a>.</p>
<p>Lee también: <a href="/blog/academias-de-ingles-en-bucaramanga-comparativa-2026">Academias de inglés en Bucaramanga: comparativa 2026</a> y <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS</a>.</p>
    `,
  },
  // ── Article 125 ────────────────────────────────────────────────────────────
  {
    slug: 'clases-de-ingles-presenciales-vs-online-bucaramanga',
    title: 'Clases de inglés presenciales vs online en Bucaramanga: guía honesta 2026',
    description:
      'Comparación real entre clases de inglés presenciales y online en Bucaramanga: ventajas, desventajas, diferencias de precio y cuál es mejor según tu objetivo en 2026.',
    metaTitle: 'Inglés presencial u online en Bucaramanga: cuál elegir',
    metaDescription:
      'Ventajas, inconvenientes y diferencias de precio entre clases presenciales y online en Bucaramanga, y cuál rinde más según tu objetivo.',
    date: '2026-06-01',
    readTime: 7,
    category: 'Inglés',
    tags: ['clases de inglés online Bucaramanga', 'inglés presencial vs online Bucaramanga', 'academia inglés online Bucaramanga', 'aprender inglés desde casa Bucaramanga', 'videollamada inglés Colombia'],
    body: `
<h2>¿Presencial u online? La pregunta equivocada</h2>
<p>Muchos estudiantes en Bucaramanga empiezan buscando "clases de inglés presenciales" por costumbre o por la idea de que aprender frente a un tutor físico es mejor. Pero la evidencia pedagógica y la experiencia de miles de estudiantes muestran que el formato no es el factor determinante: lo que importa es la calidad del tutor, la frecuencia de práctica y la personalización del plan.</p>
<p>Esta guía compara honestamente ambas opciones para que tomes la mejor decisión.</p>

<h2>Ventajas reales de las clases presenciales en Bucaramanga</h2>
<ul>
  <li><strong>Estructura forzada:</strong> el horario fijo y el desplazamiento crean un compromiso externo que puede ayudar a estudiantes con poca autodisciplina.</li>
  <li><strong>Interacción social directa:</strong> en grupos, escuchas inglés de otros compañeros (aunque no siempre es correcto) y hay cierta dinámica de clase grupal.</li>
  <li><strong>Cero problemas de conexión:</strong> no hay riesgo de corte de internet o problemas de audio.</li>
</ul>

<h2>Desventajas de las clases presenciales en Bucaramanga</h2>
<ul>
  <li><strong>Grupos grandes:</strong> la mayoría de academias presenciales en Bucaramanga manejan grupos de 10–20 estudiantes. El tiempo de práctica individual por clase es de 3–5 minutos. Insuficiente para progresar rápido.</li>
  <li><strong>Horarios inflexibles:</strong> las academias presenciales tienen horarios fijos. Si trabajas o estudias, adaptarte puede ser difícil.</li>
  <li><strong>Desplazamiento:</strong> en Bucaramanga, ir a una academia puede tomar 20–45 minutos de ida. Son 40–90 minutos perdidos por clase.</li>
  <li><strong>Precio por hora real más alto:</strong> aunque el precio "por nivel" parece razonable, dividido entre las horas de práctica individual, el costo por hora efectiva es elevado.</li>
</ul>

<h2>Ventajas reales de las clases online desde Bucaramanga</h2>
<ul>
  <li><strong>Tutor accesible:</strong> las clases individuales han dejado de ser un lujo: hoy cuestan bastante menos de lo que la gente supone, y a veces se acercan al precio de un grupo presencial. Pide la cotización y compara antes de descartarlas.</li>
  <li><strong>Sin desplazamiento:</strong> aprendes desde tu casa en Bucaramanga, Floridablanca, Girón o Piedecuesta. 0 minutos perdidos en tráfico.</li>
  <li><strong>Horarios flexibles:</strong> sesiones disponibles en la mañana, tarde y noche. Se adaptan al trabajo y al estudio.</li>
  <li><strong>Tutores especializados:</strong> online puedes acceder a tutores especializados en IELTS o TOEFL que quizás no están disponibles en academias presenciales locales.</li>
  <li><strong>Materiales digitales y simulacros:</strong> las plataformas online como WeLearn integran simulacros de examen, banco de preguntas y retroalimentación escrita que los entornos presenciales no ofrecen.</li>
</ul>

<h2>¿Las clases online son tan efectivas como las presenciales?</h2>
<p>Sí. La evidencia de múltiples estudios sobre aprendizaje de idiomas (incluyendo investigaciones del British Council) muestra que las clases online con tutor producen resultados iguales o mejores que las presenciales cuando:</p>
<ul>
  <li>El tutor tiene la misma calificación</li>
  <li>La frecuencia de práctica es igual o mayor</li>
  <li>El estudiante tiene un espacio tranquilo y una conexión estable</li>
</ul>
<p>La clave es la calidad del tutor y la frecuencia de práctica — no si están físicamente en la misma habitación.</p>

<h2>¿Para qué tipo de estudiante funciona mejor cada opción?</h2>
<table>
  <thead>
    <tr><th>Perfil</th><th>Recomendación</th></tr>
  </thead>
  <tbody>
    <tr><td>Estudiante universitario con tiempo libre</td><td>Online o presencial — ambos funcionan</td></tr>
    <tr><td>Profesional con horario exigente</td><td>Online (horarios flexibles, sin desplazamiento)</td></tr>
    <tr><td>Preparación IELTS/TOEFL con puntaje objetivo</td><td>Online con tutor especializado (WeLearn)</td></tr>
    <tr><td>Niño o adolescente con poca autodisciplina</td><td>Presencial en academia con estructura fija</td></tr>
    <tr><td>Persona en Floridablanca, Girón o Piedecuesta</td><td>Online (evita el desplazamiento largo a Bucaramanga centro)</td></tr>
    <tr><td>Presupuesto muy ajustado</td><td>Academias tradicionales presenciales o plataformas básicas online</td></tr>
  </tbody>
</table>

<h2>¿Qué pasa con el speaking en clases online?</h2>
<p>El mito más común es que el speaking no puede desarrollarse bien en clases online. Es falso. La producción oral en videollamada tiene las mismas condiciones que el IELTS Speaking — que también es por videollamada o teléfono desde 2020. En WeLearn, el speaking es el componente central de cada sesión: grabamos las respuestas, las analizamos y las corregimos con criterios del British Council.</p>

<h2>WeLearn: presencial en Bucaramanga y también online</h2>
<p>WeLearn no te obliga a elegir. Tenemos <strong>sede física en el barrio Sotomayor, Calle 47 # 29-33</strong>, donde damos clases presenciales, y también damos clases online para quien vive lejos, viaja o tiene horarios imposibles. Muchos estudiantes combinan las dos: presencial cuando pueden venir, online cuando no.</p>
<p>Atendemos presencialmente a todo el área metropolitana: Bucaramanga, Floridablanca, Girón y Piedecuesta. Cada estudiante tiene un tutor asignado, plan de estudio personalizado y evaluación mensual de progreso, sin importar la modalidad.</p>
<p>Si estás decidiendo entre las dos, la página de <a href="/clases-de-ingles-bucaramanga">cursos de inglés presenciales en Bucaramanga</a> tiene el detalle de horarios, cómo llegar a la sede y cómo funciona cada modalidad.</p>
<p><a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20comparar%20las%20clases%20de%20ingl%C3%A9s%20presenciales%20y%20online%20en%20Bucaramanga%20con%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> para tu diagnóstico de pago.</p>
<p>Lee también: <a href="/blog/academias-de-ingles-en-bucaramanga-comparativa-2026">Academias de inglés en Bucaramanga: comparativa 2026</a> y <a href="/blog/cuanto-cuesta-aprender-ingles-en-bucaramanga-2026">¿Cuánto cuesta aprender inglés en Bucaramanga?</a>.</p>
    `,
  },
  // ── Article 126 ────────────────────────────────────────────────────────────
  {
    slug: 'ielts-bucaramanga-centros-de-examen-y-registro',
    title: 'IELTS en Bucaramanga: centros autorizados, fechas y cómo registrarse',
    description:
      'Todo lo que necesitas saber sobre el IELTS en Bucaramanga: dónde presentarlo, cuánto cuesta, cómo registrarse y cómo prepararte con WeLearn para alcanzar el puntaje que necesitas.',
    metaTitle: 'IELTS en Bucaramanga: centros, fechas y registro',
    metaDescription:
      'Dónde se presenta el IELTS en Bucaramanga, cuánto cuesta, cómo registrarse paso a paso y cuánto tiempo necesitas para prepararlo.',
    date: '2026-06-01',
    readTime: 6,
    category: 'IELTS',
    tags: ['IELTS Bucaramanga', 'presentar IELTS Bucaramanga', 'centro IELTS Bucaramanga', 'preparación IELTS Bucaramanga', 'costo IELTS Colombia 2026'],
    body: `
<h2>¿Dónde se presenta el IELTS en Bucaramanga?</h2>
<p>El IELTS (International English Language Testing System) se puede presentar en Bucaramanga a través de los centros autorizados por el British Council e IDP. En 2026, el Centro Colombo Americano de Bucaramanga es el punto de aplicación más accesible para residentes del área metropolitana. También hay opciones en Bogotá, Medellín y Cali si las fechas en Bucaramanga están llenas.</p>
<p>El examen IELTS Computer-Delivered (IELTS CD) está disponible con mayor frecuencia que el papel — hasta 3–4 veces por semana en algunos centros. Esto facilita mucho encontrar una fecha disponible en Bucaramanga.</p>

<h2>¿Cuánto cuesta el IELTS en Colombia en 2026?</h2>
<p>El costo del examen IELTS en Colombia es de aproximadamente <strong>$1.100.000 a $1.200.000 COP</strong> (equivalente a ~USD 270–290), dependiendo del centro y del tipo de examen (papel o computador). El precio es el mismo para IELTS Academic y IELTS General Training.</p>
<p>Este costo no incluye la preparación — si quieres invertir el dinero de forma eficiente, necesitas llegar al examen con el nivel adecuado para no tener que presentarlo dos o tres veces.</p>

<h2>IELTS Academic vs General Training: ¿cuál presentar en Bucaramanga?</h2>
<ul>
  <li><strong>IELTS Academic:</strong> para admisión a universidades, posgrados y programas profesionales en el exterior. También para programas de salud (enfermería, medicina) en UK, Canadá o Australia.</li>
  <li><strong>IELTS General Training:</strong> para migración (Skilled Worker UK, Express Entry Canadá, Australia PR) y programas de trabajo/estudio general.</li>
</ul>
<p>Si no estás seguro cuál presentar, el tipo de visa o el programa de admisión lo determina. En WeLearn te ayudamos a identificar cuál necesitas en tu clase de diagnóstico.</p>

<h2>¿Qué puntaje necesito? Los Band más comunes</h2>
<table>
  <thead><tr><th>Objetivo</th><th>Band mínimo típico</th></tr></thead>
  <tbody>
    <tr><td>Visa de trabajo UK (Skilled Worker)</td><td>Band 6.0</td></tr>
    <tr><td>Express Entry Canadá (CLB 9)</td><td>Band 7.0</td></tr>
    <tr><td>Universidad en UK (pregrado)</td><td>Band 6.0–6.5</td></tr>
    <tr><td>Universidad en Australia (pregrado)</td><td>Band 6.0–6.5</td></tr>
    <tr><td>Maestría en UK o Australia</td><td>Band 6.5–7.0</td></tr>
    <tr><td>Programa de enfermería UK/Australia</td><td>Band 7.0 (cada sección ≥ 7.0)</td></tr>
  </tbody>
</table>

<h2>¿Cómo registrarse para el IELTS en Bucaramanga?</h2>
<ol>
  <li>Entra al sitio del <a href="https://www.britishcouncil.org.co/examenes/ielts" target="_blank" rel="noopener noreferrer">British Council Colombia</a> o de <a href="https://www.idp.com/colombia/" target="_blank" rel="noopener noreferrer">IDP Colombia</a></li>
  <li>Selecciona "Bucaramanga" como ciudad y elige la fecha disponible</li>
  <li>Crea una cuenta y completa el registro con tu cédula o pasaporte</li>
  <li>Paga el examen (transferencia bancaria o tarjeta de crédito)</li>
  <li>Recibirás confirmación y los detalles del centro por correo</li>
</ol>
<p>Se recomienda registrarse con al menos 4–6 semanas de anticipación, especialmente para fechas de fin de mes o de temporada alta (enero, mayo, agosto).</p>

<h2>¿Cuánto tiempo de preparación necesito en Bucaramanga?</h2>
<p>El tiempo de preparación depende de tu nivel actual:</p>
<ul>
  <li><strong>Nivel B1 (intermedio):</strong> 3–4 meses de preparación para alcanzar Band 6.5</li>
  <li><strong>Nivel B2 (intermedio-alto):</strong> 6–10 semanas para Band 7.0</li>
  <li><strong>Nivel C1:</strong> 4–6 semanas de preparación técnica del examen para Band 7.5+</li>
</ul>

<h2>Preparación para IELTS en Bucaramanga con WeLearn</h2>
<p>WeLearn ofrece preparación para IELTS con clases online desde Bucaramanga. Nuestros estudiantes han alcanzado Band 7.0+ en IELTS Academic y General. El programa incluye simulacros completos, retroalimentación escrita por sección (Reading, Listening, Writing y Speaking) y sesiones en vivo con tutor asignado.</p>
<p><a href="https://wa.me/573005004253?text=Hola%2C%20necesito%20preparaci%C3%B3n%20para%20el%20IELTS%20desde%20Bucaramanga.%20%C2%BFC%C3%B3mo%20funciona%20el%20programa%20de%20WeLearn%3F" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> para agendar tu clase de diagnóstico de pago y armar un plan según tu fecha de examen.</p>
<p>Lee también: <a href="/blog/como-sacar-band-7-en-ielts">Cómo sacar Band 7 en el IELTS</a> y <a href="/blog/ielts-academic-vs-general-training-cual-elegir">IELTS Academic vs General Training: cuál debes tomar</a>.</p>
    `,
  },
  // ── Article 127 ────────────────────────────────────────────────────────────
  {
    slug: 'clases-de-ruso-online-colombia',
    title: 'Clases de ruso online en Colombia: guía para elegir bien',
    description:
      'Cómo elegir clases de ruso online en Colombia: qué distingue a un programa serio, cuánto tiempo toma de verdad llegar al B1 y por qué el alfabeto cirílico es la parte fácil.',
    metaTitle: 'Clases de ruso online en Colombia: cómo elegir',
    metaDescription:
      'Qué distingue un programa serio de uno genérico, cuánto se tarda de verdad en llegar al B1 y qué debe incluir una clase de ruso online.',
    date: '2026-08-18',
    readTime: 7,
    category: 'Ruso',
    tags: ['clases de ruso online Colombia', 'academia de ruso Colombia', 'aprender ruso Colombia', 'ruso desde cero', 'TORFL Colombia'],
    body: `
<h2>El ruso no es difícil por donde crees</h2>
<p>Casi todo el mundo que se plantea aprender ruso se detiene en el alfabeto. Es el miedo equivocado. El cirílico tiene 33 letras y se aprende a leer en unas dos semanas de práctica constante: es un alfabeto fonético, cada letra suena casi siempre igual, y unas cuantas ya las conoces porque coinciden con el latino o con el griego que viste en clase de matemáticas.</p>
<p>Lo que de verdad cuesta viene después, y son dos cosas. La primera son los <strong>seis casos</strong>: en ruso la terminación de un sustantivo cambia según la función que cumple en la frase, así que «Moscú» se dice de seis formas distintas según si vas a Moscú, vives en Moscú o hablas de Moscú. La segunda es el <strong>aspecto verbal</strong>: para casi cada verbo español existen dos verbos rusos, uno para la acción en curso y otro para la acción terminada, y elegir mal cambia el sentido de la frase.</p>
<p>Esto importa al elegir un curso, porque un programa que te vende «lee cirílico en 3 días» te está vendiendo la parte fácil y callando la difícil.</p>

<h2>Cuánto tiempo toma de verdad</h2>
<p>El ruso está entre los idiomas más exigentes para un hispanohablante — muy por encima del italiano o el portugués, comparable al que más. Las estimaciones serias hablan de unas 1.100 horas de estudio para un nivel profesional, frente a unas 600 del francés o el italiano.</p>
<table>
  <thead><tr><th>Meta</th><th>Qué te permite</th><th>Tiempo con 2 clases semanales</th></tr></thead>
  <tbody>
    <tr><td>A1</td><td>Leer cirílico con soltura, presentarte, sobrevivir en situaciones básicas</td><td>4–6 meses</td></tr>
    <tr><td>A2</td><td>Conversación cotidiana simple, manejar tres o cuatro casos con seguridad</td><td>10–14 meses</td></tr>
    <tr><td>B1 (TORFL-I)</td><td>Nivel que suelen pedir las universidades rusas para entrar a carrera</td><td>18–26 meses</td></tr>
    <tr><td>B2</td><td>Trabajo, estudio avanzado, conversación sin bloqueos</td><td>30–40 meses</td></tr>
  </tbody>
</table>
<p>Cualquiera que te prometa B1 en seis meses no está contando las horas. Con dedicación intensiva se puede acelerar, pero el orden de magnitud es este.</p>

<h2>Qué distingue a un buen programa de ruso</h2>

<h3>1. Los casos se enseñan por función, no por lista</h3>
<p>El error clásico es hacer memorizar las seis tablas de declinación antes de usarlas. Un buen programa introduce un caso cuando lo necesitas para decir algo: el prepositivo cuando hablas de dónde estás, el acusativo cuando hablas de a dónde vas, el genitivo cuando dices que algo no hay. Aprendes la tabla porque te hace falta, no antes.</p>

<h3>2. El aspecto verbal se trabaja desde el principio</h3>
<p>Es la diferencia entre un estudiante que suena raro y uno que suena ruso. Si un programa deja el aspecto «para el nivel avanzado», estás construyendo dos años de hábitos que luego hay que deshacer.</p>

<h3>3. Pronunciación y acento tónico desde la primera clase</h3>
<p>En ruso el acento tónico no se escribe y cambia la vocal: una «о» átona se pronuncia como «a». Sin trabajo fonético temprano acabas leyendo bien y hablando mal, y un ruso te entiende con esfuerzo.</p>

<h3>4. Un tutor que domine el idioma de verdad</h3>
<p>Con el ruso este punto pesa más que con otros idiomas, porque los errores de caso y de aspecto necesitan corrección inmediata y precisa. En WeLearn la dirección académica está a cargo de <strong>Zhanna Korzh, lingüista rusa nativa, profesora universitaria titulada en Rusia y con estudios doctorales en idiomas germánicos</strong>, que enseña desde 2011. No es un detalle de marketing: es quien fija el criterio con el que se corrige.</p>

<h2>Señales de alerta</h2>
<ul>
  <li><strong>«Ruso conversacional sin gramática»:</strong> en un idioma con seis casos, esto produce un techo en A2 del que no se sale.</li>
  <li><strong>Transliteración en lugar de cirílico:</strong> si el material escribe «privet» en vez de «привет», estás aprendiendo un idioma que no existe. El cirílico va desde la primera clase.</li>
  <li><strong>Grupos grandes para nivel inicial:</strong> las terminaciones de caso necesitan corrección individual; en un grupo de quince, nadie te corrige.</li>
  <li><strong>Promesas de nivel con fecha corta:</strong> ver la tabla de arriba.</li>
</ul>

<h2>Presencial en Bucaramanga u online desde cualquier ciudad</h2>
<p>WeLearn tiene sede física en Bucaramanga, en el barrio Sotomayor, y también da clases por videollamada a estudiantes de Bogotá, Medellín, Cali, Barranquilla y del exterior. En los dos formatos el material de práctica de la plataforma va incluido: gramática de ruso A1 a B1, lecturas, escucha con audio a velocidad real y vocabulario.</p>
<p>Puedes probar la práctica de ruso <a href="/practica/ruso">sin registrarte y gratis</a> antes de hablar con nadie. Es la forma más rápida de saber si el idioma te engancha.</p>

<h2>Empieza con un diagnóstico</h2>
<p>La primera sesión es un diagnóstico de pago: vemos de dónde partes, para qué quieres el ruso y cuánto tiempo real necesitas. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20saber%20m%C3%A1s%20sobre%20las%20clases%20de%20ruso%20en%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o mira la <a href="/clases-de-ruso">página de clases de ruso</a>.</p>
<p>Lee también: <a href="/blog/aprender-ruso-desde-cero-alfabeto-cirilico">Aprender ruso desde cero: el alfabeto cirílico en dos semanas</a> y <a href="/blog/cuanto-cuesta-aprender-ruso-colombia-2026">¿Cuánto cuesta aprender ruso en Colombia en 2026?</a>.</p>
    `,
  },
  // ── Article 128 ────────────────────────────────────────────────────────────
  {
    slug: 'cuanto-cuesta-aprender-ruso-colombia-2026',
    title: '¿Cuánto cuesta aprender ruso en Colombia en 2026? Guía de precios',
    description:
      'Precios reales de clases de ruso en Colombia en 2026: apps, tutores online, academias y preparación TORFL. Cuánto hay que invertir por nivel y qué opción rinde más.',
    metaTitle: 'Cuánto cuesta aprender ruso en Colombia en 2026',
    metaDescription:
      'Precios reales de apps, tutores online, academias y preparación TORFL, y cuánto hay que invertir para llegar a cada nivel de ruso.',
    date: '2026-08-18',
    readTime: 6,
    category: 'Ruso',
    tags: ['cuánto cuesta aprender ruso Colombia', 'precio clases de ruso', 'clases de ruso Bucaramanga', 'TORFL costo', 'aprender ruso 2026'],
    body: `
<h2>Por qué el ruso se cotiza distinto</h2>
<p>El ruso tiene en Colombia un problema de oferta, no de demanda: hay pocos profesores. No existe un equivalente al Instituto Cervantes o la Alianza Francesa con sedes en varias ciudades, y la mayoría de quienes lo enseñan son hablantes nativos que llegaron por vía personal. Eso hace que el precio varíe mucho más que en inglés o francés, y que la diferencia de calidad entre dos tutores al mismo precio sea enorme.</p>
<p>También significa que quien aprende ruso compite con muy poca gente. Es un idioma con pocos hablantes en el mercado laboral colombiano y con demanda concreta en comercio exterior, energía, ingeniería y traducción.</p>

<h2>Comparación de opciones</h2>
<table>
  <thead><tr><th>Opción</th><th>Costo mensual (COP)</th><th>A favor</th><th>En contra</th></tr></thead>
  <tbody>
    <tr><td>Apps (Duolingo, Busuu)</td><td>$0–$60.000</td><td>Cirílico y vocabulario suelto</td><td>No enseña casos ni aspecto verbal; techo en A1</td></tr>
    <tr><td>YouTube y recursos libres</td><td>$0</td><td>Mucho material bueno en inglés</td><td>Sin progresión ni corrección; nadie te dice que declinas mal</td></tr>
    <tr><td>Intercambio de idiomas</td><td>$0</td><td>Práctica oral real</td><td>Un nativo no es profesor: sabe que suena mal, no sabe explicarte por qué</td></tr>
    <tr><td>Tutor particular online</td><td>$200.000–$550.000</td><td>Ritmo propio</td><td>Calidad muy dispar; pocos con formación pedagógica</td></tr>
    <tr><td>WeLearn (con tutor especializado)</td><td>Según intensidad · diagnóstico de pago</td><td>Plan personalizado, dirección académica rusa nativa, plataforma incluida</td><td>Exige práctica diaria por tu cuenta</td></tr>
  </tbody>
</table>

<h2>Inversión total por nivel</h2>
<table>
  <thead><tr><th>Meta</th><th>Inversión total estimada</th><th>Tiempo con 2 clases/semana</th></tr></thead>
  <tbody>
    <tr><td>A2 (conversación básica)</td><td>$3M–$6M COP</td><td>10–14 meses</td></tr>
    <tr><td>B1 / TORFL-I (universidad rusa)</td><td>$6M–$12M COP</td><td>18–26 meses</td></tr>
    <tr><td>B2 (trabajo y estudio avanzado)</td><td>$11M–$20M COP</td><td>30–40 meses</td></tr>
  </tbody>
</table>
<p>Son rangos, no tarifas: dependen de la intensidad, de cuánto practiques por tu cuenta y de si partes de cero absoluto. Un estudiante que dedica media hora diaria entre clases llega a B1 en la mitad de tiempo que uno que solo aparece a clase.</p>

<h2>El costo del examen</h2>
<p>El certificado oficial de ruso es el <strong>TORFL</strong> (ТРКИ en ruso), emitido por universidades rusas. En Colombia no hay una red de centros de examen comparable a la del DELF o el Goethe, así que muchos candidatos lo presentan en Rusia o en centros autorizados de otros países. Antes de planificar gastos conviene confirmar la sede y la fecha vigentes con el centro ruso de ciencia y cultura o directamente con la universidad examinadora, porque esto cambia de un año a otro.</p>
<p>Si tu objetivo es entrar a una universidad rusa, ten en cuenta que muchas ofrecen un año de <em>facultad preparatoria</em> en el que estudias ruso a tiempo completo antes de empezar la carrera. Eso puede sustituir buena parte de la preparación previa, pero no toda: llegar con un A2 sólido cambia por completo cómo aprovechas ese año.</p>

<h2>Qué rinde más</h2>
<p>Para el ruso, la respuesta es menos ambigua que en otros idiomas: <strong>clases individuales con corrección constante</strong>. En un idioma donde cada sustantivo cambia de forma seis veces, aprender sin nadie que te corrija produce errores que se fosilizan y que después cuestan más tiempo de desmontar que lo que ahorraste. Las apps sirven de complemento para el cirílico y el vocabulario; no sustituyen al profesor.</p>

<h2>Clases de ruso en WeLearn</h2>
<p>Damos clases de ruso, presenciales en Bucaramanga u online a cualquier ciudad, con la plataforma de práctica incluida. La primera sesión de diagnóstico es de pago. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20saber%20el%20precio%20de%20las%20clases%20de%20ruso%20en%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o mira la <a href="/clases-de-ruso">página de clases de ruso</a> y nuestros <a href="/precios">precios</a>.</p>
<p>Lee también: <a href="/blog/clases-de-ruso-online-colombia">Clases de ruso online en Colombia: guía para elegir bien</a> y <a href="/blog/estudiar-en-rusia-becas-y-nivel-de-ruso">Estudiar en Rusia: becas y nivel de ruso que piden</a>.</p>
    `,
  },
  // ── Article 129 ────────────────────────────────────────────────────────────
  {
    slug: 'aprender-ruso-desde-cero-alfabeto-cirilico',
    title: 'Aprender ruso desde cero: el alfabeto cirílico en dos semanas',
    description:
      'El cirílico es la parte fácil del ruso y se aprende en dos semanas. Cómo abordarlo por grupos de letras, qué trampas tiene y qué viene después.',
    metaTitle: 'Aprender ruso desde cero: el cirílico en dos semanas',
    metaDescription:
      'El cirílico se aprende en dos semanas si lo abordas por grupos de letras. Las trampas, el plan día a día y qué viene después.',
    date: '2026-08-18',
    readTime: 7,
    category: 'Ruso',
    tags: ['aprender ruso desde cero', 'alfabeto cirílico', 'ruso A1', 'cómo aprender ruso', 'ruso para hispanohablantes'],
    body: `
<h2>Empieza por donde parece imposible</h2>
<p>El cirílico asusta en la foto y se desmonta en la práctica. Son 33 letras y la mayoría de estudiantes lee palabras completas —despacio, pero las lee— dentro de la primera semana. La clave está en no atacarlas como una lista alfabética, sino por grupos según cuánto te van a engañar.</p>

<h3>Grupo 1: las que ya sabes leer</h3>
<p>А, К, М, О, Т suenan prácticamente como en español y se escriben igual. Es regalo: con ellas ya lees <em>кот</em> (gato) y <em>там</em> (allí).</p>

<h3>Grupo 2: las falsas amigas — el grupo peligroso</h3>
<p>Aquí está el 80 % de los errores de principiante, porque son letras que conoces con otro sonido:</p>
<ul>
  <li><strong>В</strong> suena «v», no «b».</li>
  <li><strong>Н</strong> suena «n», no «h».</li>
  <li><strong>Р</strong> suena «r», no «p».</li>
  <li><strong>С</strong> suena «s», no «k».</li>
  <li><strong>У</strong> suena «u», no «y».</li>
  <li><strong>Х</strong> suena como la «j» española, no «x».</li>
</ul>
<p>Con estas seis, la palabra <em>ресторан</em> deja de ser un jeroglífico y se lee «restarán». Merece la pena dedicarles dos o tres días solo a ellas.</p>

<h3>Grupo 3: las prestadas del griego</h3>
<p>Г (g), Д (d), Л (l), П (p), Ф (f), Э (e) te resultarán familiares si viste letras griegas alguna vez. No engañan: solo hay que memorizarlas.</p>

<h3>Grupo 4: las genuinamente nuevas</h3>
<p>Ж, Ц, Ч, Ш, Щ, Ы, Ь, Ъ, Ю, Я. Son las que no se parecen a nada. La buena noticia es que casi todas tienen un sonido único y estable, así que una vez aprendidas no vuelven a darte problemas. Las dos que más cuestan son la <strong>Ы</strong>, un sonido que no existe en español y hay que oír mucho antes de producir, y el <strong>Ь</strong> (signo blando), que no suena por sí mismo pero cambia la consonante anterior.</p>

<h2>Un plan de dos semanas</h2>
<table>
  <thead><tr><th>Días</th><th>Qué haces</th></tr></thead>
  <tbody>
    <tr><td>1–2</td><td>Grupo 1 y grupo 3. Leer palabras cortas en voz alta.</td></tr>
    <tr><td>3–5</td><td>Grupo 2, las falsas amigas. Es el bloque que hay que sobreaprender.</td></tr>
    <tr><td>6–9</td><td>Grupo 4, letra a letra, con audio.</td></tr>
    <tr><td>10–14</td><td>Leer rótulos, nombres de ciudades y menús. Sin traducir: solo descifrar.</td></tr>
  </tbody>
</table>
<p>El ejercicio que más rinde en esta fase es leer nombres propios: los nombres de estaciones del metro de Moscú, marcas internacionales escritas en cirílico, títulos de películas. Como ya sabes qué dicen, tu cerebro se concentra en el sistema de escritura y no en el significado.</p>

<h2>La trampa que casi nadie te avisa: el acento tónico</h2>
<p>En ruso el acento no se marca por escrito y no es fijo. Y cuando una <strong>о</strong> queda fuera del acento, se pronuncia como una «a». Por eso <em>молоко</em> (leche) no se dice «moloko» sino algo parecido a «malakó». Esto significa que <strong>saber leer no es saber pronunciar</strong>: cada palabra nueva hay que aprenderla con su acento, igual que en alemán se aprende el artículo con el sustantivo.</p>
<p>Por eso conviene aprender el alfabeto con audio desde el primer día, y no solo con tarjetas visuales.</p>

<h2>Qué viene después del alfabeto</h2>
<p>Aquí empieza el ruso de verdad, y conviene saberlo para no desanimarse al llegar:</p>
<ul>
  <li><strong>Los seis casos.</strong> El sustantivo cambia de terminación según su función en la frase. Se aprenden de uno en uno, por uso.</li>
  <li><strong>El género.</strong> Tres géneros —masculino, femenino y neutro—, deducibles casi siempre por la terminación.</li>
  <li><strong>El aspecto verbal.</strong> Dos verbos por cada acción, según esté en curso o terminada. Es lo que más tarda en volverse intuitivo.</li>
  <li><strong>Los verbos de movimiento.</strong> «Ir» se dice de formas distintas según vayas a pie o en vehículo, y según sea un viaje de ida o algo habitual.</li>
</ul>
<p>Ninguna de las cuatro es imposible; todas necesitan corrección de alguien que sepa. Es la razón por la que el ruso autodidacta se estanca tan a menudo en A2.</p>

<h2>Practica el cirílico ahora, gratis</h2>
<p>Tenemos el alfabeto cirílico como ejercicio interactivo, con audio y corrección inmediata, sin registro: <a href="/practica/ruso/a1/gramatica/alfabeto-cirilico">practicar el alfabeto cirílico</a>. Y si quieres seguir, toda la <a href="/practica/ruso">práctica de ruso de A1 a B1</a> está abierta.</p>
<p>Cuando quieras que alguien te corrija de verdad, la primera clase de diagnóstico es de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20empezar%20ruso%20desde%20cero%20en%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o mira las <a href="/clases-de-ruso">clases de ruso</a>.</p>
    `,
  },
  // ── Article 130 ────────────────────────────────────────────────────────────
  {
    slug: 'torfl-certificacion-ruso-colombia',
    title: 'TORFL: la certificación oficial de ruso explicada para colombianos',
    description:
      'Qué es el TORFL (ТРКИ), qué mide cada nivel, cuál necesitas para estudiar o trabajar en Rusia y cómo prepararlo desde Colombia.',
    metaTitle: 'TORFL: la certificación oficial de ruso, explicada',
    metaDescription:
      'Qué mide cada nivel del TORFL (ТРКИ), cuál te piden para universidad o trabajo en Rusia y cómo prepararlo desde Colombia.',
    date: '2026-08-18',
    readTime: 6,
    category: 'Ruso',
    tags: ['TORFL', 'ТРКИ', 'certificado de ruso', 'examen de ruso', 'estudiar en Rusia'],
    body: `
<h2>Qué es el TORFL</h2>
<p>El TORFL —<em>Test of Russian as a Foreign Language</em>, ТРКИ en ruso— es el sistema oficial de certificación de ruso para extranjeros. Lo administran universidades rusas acreditadas por el Ministerio de Educación de Rusia, y es el certificado que reconocen las universidades y las instituciones oficiales del país.</p>
<p>Es al ruso lo que el DELF al francés o el Goethe al alemán: un examen de estado, con niveles alineados al Marco Común Europeo, y con un diploma que no caduca.</p>

<h2>Los niveles</h2>
<table>
  <thead><tr><th>Nivel TORFL</th><th>Nombre ruso</th><th>Marco Europeo</th><th>Para qué sirve</th></tr></thead>
  <tbody>
    <tr><td>Elemental</td><td>ТЭУ</td><td>A1</td><td>Supervivencia básica. Primer hito, no sirve para trámites.</td></tr>
    <tr><td>Básico</td><td>ТБУ</td><td>A2</td><td>Conversación cotidiana simple.</td></tr>
    <tr><td>TORFL-I</td><td>ТРКИ-I</td><td>B1</td><td>El más pedido: admisión a carrera en universidades rusas.</td></tr>
    <tr><td>TORFL-II</td><td>ТРКИ-II</td><td>B2</td><td>Trabajo profesional; algunos posgrados.</td></tr>
    <tr><td>TORFL-III</td><td>ТРКИ-III</td><td>C1</td><td>Trabajo cualificado, filología, traducción.</td></tr>
    <tr><td>TORFL-IV</td><td>ТРКИ-IV</td><td>C2</td><td>Nivel casi nativo. Docencia universitaria de ruso.</td></tr>
  </tbody>
</table>
<p>Los requisitos concretos cambian según la universidad y el programa, y también según el tipo de trámite migratorio. Antes de fijar un nivel objetivo conviene pedir por escrito el requisito a la institución de destino: es el error más caro que se comete con este examen.</p>

<h2>Cómo es el examen</h2>
<p>Cada nivel se divide en cinco pruebas, y hay que aprobarlas todas:</p>
<ul>
  <li><strong>Vocabulario y gramática</strong> — la parte más temida, donde se juega el dominio de los casos y del aspecto verbal.</li>
  <li><strong>Comprensión lectora</strong></li>
  <li><strong>Comprensión auditiva</strong></li>
  <li><strong>Expresión escrita</strong></li>
  <li><strong>Expresión oral</strong></li>
</ul>
<p>Se suele exigir alrededor del 66 % en cada una. Suspender una sola prueba obliga a repetir esa parte, no todo el examen, dentro de un plazo determinado — otro punto que conviene confirmar con el centro examinador, porque varía.</p>

<h2>Presentarlo desde Colombia</h2>
<p>Aquí toca ser honesto: el ruso no tiene en Colombia la red de centros de examen que tienen el francés o el alemán. Muchos candidatos terminan presentándolo en Rusia —a menudo al final del año de facultad preparatoria— o en centros autorizados de otros países. La sede y el calendario cambian de un año a otro, así que el paso previo obligatorio es confirmarlo con el centro ruso de ciencia y cultura o con la universidad examinadora.</p>
<p>Esto tiene una consecuencia práctica: si tu meta es estudiar en Rusia, en muchos casos no necesitas el TORFL <em>antes</em> de salir. Necesitas nivel suficiente para aprovechar el año preparatorio y presentar el examen allí. Preparar el B1 desde Colombia sigue siendo la mejor inversión, pero el certificado en mano no siempre es el requisito de partida.</p>

<h2>Cómo se prepara</h2>
<p>El TORFL premia dos cosas que no se improvisan: precisión gramatical y velocidad de lectura. En la práctica, prepararlo bien significa:</p>
<ol>
  <li><strong>Cerrar el sistema de casos.</strong> No basta con reconocerlos: hay que producirlos sin pensar. Es lo que separa un B1 real de un A2 con vocabulario.</li>
  <li><strong>Dominar el aspecto verbal.</strong> Es el criterio que más penaliza en la parte escrita y oral.</li>
  <li><strong>Escuchar ruso a velocidad real.</strong> El audio del examen no está ralentizado.</li>
  <li><strong>Escribir con corrección.</strong> La expresión escrita se evalúa con criterios formales; errores que no impiden entender igualmente restan.</li>
</ol>

<h2>Preparación TORFL en WeLearn</h2>
<p>Preparamos ruso de A1 a B1 con plan personalizado y orientación al TORFL, presencial en Bucaramanga u online. La dirección académica está a cargo de una lingüista rusa nativa con formación universitaria en Rusia. La primera sesión de diagnóstico es de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20el%20TORFL%20de%20ruso%20con%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o mira las <a href="/clases-de-ruso">clases de ruso</a>.</p>
<p>Lee también: <a href="/blog/estudiar-en-rusia-becas-y-nivel-de-ruso">Estudiar en Rusia: becas y nivel de ruso que piden</a> y <a href="/blog/clases-de-ruso-online-colombia">Clases de ruso online en Colombia</a>.</p>
    `,
  },
  // ── Article 131 ────────────────────────────────────────────────────────────
  {
    slug: 'estudiar-en-rusia-becas-y-nivel-de-ruso',
    title: 'Estudiar en Rusia: becas, requisitos y nivel de ruso que piden',
    description:
      'Cómo funciona la cuota de becas del gobierno ruso, qué nivel de ruso necesitas, qué es la facultad preparatoria y cuánto cuesta estudiar en Rusia siendo colombiano.',
    metaTitle: 'Estudiar en Rusia: becas y nivel de ruso que piden',
    metaDescription:
      'La cuota de becas del gobierno ruso, el año de facultad preparatoria, el nivel de ruso exigido y los costos reales para un colombiano.',
    date: '2026-08-18',
    readTime: 7,
    category: 'Ruso',
    tags: ['estudiar en Rusia', 'becas Rusia colombianos', 'facultad preparatoria', 'universidad rusa', 'nivel de ruso'],
    body: `
<h2>Por qué Rusia aparece en el radar</h2>
<p>Rusia tiene una tradición universitaria fuerte en áreas concretas —medicina, ingeniería, física, matemáticas, música— y un costo de matrícula muy por debajo del de Europa occidental o Norteamérica, incluso pagando la carrera completa. A eso se suma una cuota anual de becas del gobierno ruso para estudiantes extranjeros, Colombia incluida.</p>
<p>Es una vía real, pero con un requisito que mucha gente descubre tarde: <strong>buena parte de los programas se imparten en ruso</strong>.</p>

<h2>La cuota de becas del gobierno ruso</h2>
<p>El gobierno ruso asigna cada año un número de plazas becadas por país, gestionadas a través de sus representaciones diplomáticas y de la plataforma oficial de admisión de estudiantes extranjeros. La beca típicamente cubre la matrícula y una asignación mensual, y en muchos casos incluye el año de facultad preparatoria.</p>
<p>Lo que la beca normalmente <strong>no</strong> cubre son los tiquetes aéreos, el seguro médico y la manutención completa. El número de plazas, los plazos y las condiciones cambian cada convocatoria, así que la fuente que vale es la representación oficial rusa en Colombia, no los blogs de terceros — este incluido.</p>

<h2>La facultad preparatoria: la pieza clave</h2>
<p>Es el mecanismo que hace viable todo lo anterior. Si no tienes nivel de ruso, la mayoría de universidades te admiten a un año de <em>подготовительный факультет</em> (facultad preparatoria): un curso intensivo de ruso a tiempo completo, más asignaturas de base de tu futura carrera en ruso — química y biología si vas a medicina, matemáticas y física si vas a ingeniería.</p>
<p>Al terminar ese año presentas un examen y, si lo apruebas, entras a primer curso. En la práctica es el año en que muchos estudiantes obtienen su TORFL-I.</p>

<h2>¿Con cuánto ruso hay que llegar?</h2>
<table>
  <thead><tr><th>Situación</th><th>Nivel de ruso al llegar</th><th>Qué implica</th></tr></thead>
  <tbody>
    <tr><td>Vas a facultad preparatoria</td><td>Cero es admisible; A1–A2 lo cambia todo</td><td>Aprovechas el año en vez de sobrevivirlo</td></tr>
    <tr><td>Entras directo a carrera en ruso</td><td>B1 (TORFL-I) o superior</td><td>Es el requisito habitual de admisión</td></tr>
    <tr><td>Programa impartido en inglés</td><td>No exigen ruso</td><td>Pero lo necesitarás para vivir fuera del campus</td></tr>
  </tbody>
</table>
<p>Merece la pena detenerse en la primera fila. Formalmente puedes llegar sin una palabra de ruso; el año preparatorio existe justo para eso. Pero hay una diferencia enorme entre pasar los primeros tres meses aprendiendo a leer el alfabeto y llegar leyendo con soltura y con dos o tres casos ya interiorizados. Los estudiantes que llegan con un A2 no van «adelantados»: van en condiciones de aprender química en ruso, que es lo que en realidad les van a exigir.</p>
<p>Y si tu programa es en inglés, sigue siendo cierto que el trámite del banco, el médico, el arriendo y la vida diaria ocurren en ruso.</p>

<h2>Cuánto cuesta</h2>
<p>Sin beca, las matrículas de universidades rusas suelen situarse muy por debajo de sus equivalentes en Estados Unidos o Europa occidental, y el costo de vida varía muchísimo entre Moscú o San Petersburgo y las ciudades de provincia, que son bastante más baratas. Como los precios y el tipo de cambio se mueven, no tiene sentido dar cifras cerradas aquí: pide el costo directamente a la universidad y súmale alojamiento, seguro y tiquetes.</p>

<h2>Los trámites que conviene prever</h2>
<ul>
  <li><strong>Homologación del título de bachillerato</strong> y de las notas.</li>
  <li><strong>Apostilla y traducción jurada al ruso</strong> de todos los documentos. Esto toma tiempo y es la causa más común de perder una convocatoria.</li>
  <li><strong>Visa de estudiante</strong>, que se tramita con la carta de invitación de la universidad.</li>
  <li><strong>Examen médico</strong> con requisitos específicos.</li>
</ul>
<p>Los plazos de las convocatorias suelen cerrarse con varios meses de antelación al inicio del curso. Si el ruso te va a hacer falta, ese es justamente el tiempo que puedes usar para llegar con A2 en vez de con cero.</p>

<h2>Prepara el ruso antes de irte</h2>
<p>En WeLearn damos clases de ruso orientadas a este objetivo, presenciales en Bucaramanga u online a cualquier ciudad, con dirección académica de una lingüista rusa nativa. La primera sesión es un diagnóstico de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20estudiar%20en%20Rusia%20y%20necesito%20prepararme%20en%20ruso." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o mira las <a href="/clases-de-ruso">clases de ruso</a>.</p>
<p>Lee también: <a href="/blog/torfl-certificacion-ruso-colombia">TORFL: la certificación oficial de ruso explicada</a> y <a href="/blog/aprender-ruso-desde-cero-alfabeto-cirilico">Aprender ruso desde cero: el cirílico en dos semanas</a>.</p>
    `,
  },
  // ── Article 132 ────────────────────────────────────────────────────────────
  {
    slug: 'clases-de-japones-online-colombia',
    title: 'Clases de japonés online en Colombia: guía para elegir bien',
    description:
      'Cómo elegir clases de japonés online en Colombia: qué debe incluir un programa serio, cuánto tiempo toma de verdad llegar al JLPT y por qué los kanji no son el problema que crees.',
    metaTitle: 'Clases de japonés online en Colombia: cómo elegir',
    metaDescription:
      'Qué debe incluir un programa serio de japonés, cuánto se tarda de verdad en cada nivel del JLPT y las señales de alerta al elegir.',
    date: '2026-08-18',
    readTime: 7,
    category: 'Japonés',
    tags: ['clases de japonés online Colombia', 'academia de japonés Colombia', 'aprender japonés Colombia', 'JLPT Colombia', 'japonés desde cero'],
    body: `
<h2>El japonés es difícil, pero no por donde se dice</h2>
<p>El japonés tiene fama de imposible y esa fama es a medias merecida. Vale la pena separar qué es realmente duro de qué solo lo parece, porque de eso depende que elijas bien un curso.</p>
<p><strong>Lo que es más fácil de lo que crees:</strong> la pronunciación. El japonés tiene cinco vocales que suenan casi exactamente como las españolas y una estructura silábica simple. Un colombiano suena decente en japonés mucho antes que un angloparlante. Tampoco hay género gramatical, ni artículos, ni concordancia de número, ni conjugación por persona: el verbo no cambia según quién hable.</p>
<p><strong>Lo que es realmente duro:</strong> el orden de la frase, que pone el verbo al final y funciona con partículas en vez de con posición; los niveles de cortesía, que obligan a decir la misma frase de tres o cuatro maneras según con quién hables; y el volumen puro de escritura, con tres sistemas conviviendo en la misma línea.</p>
<p>Un curso que te vende «japonés en 3 meses» está ignorando la segunda lista.</p>

<h2>Cuánto tiempo toma de verdad</h2>
<p>El japonés está en la categoría más exigente para un hispanohablante, junto al chino, el coreano y el árabe: se estiman más de 2.000 horas de estudio para un nivel profesional. Es entre tres y cuatro veces lo que cuesta el italiano.</p>
<table>
  <thead><tr><th>Meta</th><th>Qué implica</th><th>Tiempo con 2 clases semanales</th></tr></thead>
  <tbody>
    <tr><td>JLPT N5</td><td>~100 kanji, ~800 palabras. Frases básicas.</td><td>8–12 meses</td></tr>
    <tr><td>JLPT N4</td><td>~300 kanji, ~1.500 palabras. Conversación cotidiana.</td><td>16–24 meses</td></tr>
    <tr><td>JLPT N3</td><td>~650 kanji. El puente hacia el japonés real.</td><td>2,5–3,5 años</td></tr>
    <tr><td>JLPT N2</td><td>~1.000 kanji. Nivel que suelen pedir para trabajar.</td><td>4–5 años</td></tr>
    <tr><td>JLPT N1</td><td>~2.000 kanji. Trabajo cualificado, universidad.</td><td>6+ años</td></tr>
  </tbody>
</table>
<p>Estos plazos asumen práctica diaria por tu cuenta entre clases. Sin ella, se alargan bastante. El japonés castiga la irregularidad más que ningún otro idioma que enseñemos: dos semanas sin tocar kanji y se te caen.</p>

<h2>Qué distingue a un buen programa de japonés</h2>

<h3>1. Hiragana y katakana desde el primer mes, sin rōmaji</h3>
<p>El <em>rōmaji</em> —el japonés escrito con letras latinas— es una muleta que se convierte en trampa. Si a los dos meses sigues leyendo «arigatou» en vez de ありがとう, tu progreso se va a detener en seco cuando llegue el material real. Los dos silabarios se aprenden en cuatro a seis semanas y deben estar cerrados antes de avanzar.</p>

<h3>2. Kanji por componentes, no por repetición bruta</h3>
<p>Los kanji no son dibujos arbitrarios: están hechos de piezas que se repiten. Un buen programa te enseña a descomponerlos y a asociar lecturas, en vez de mandarte a copiar cada carácter cien veces. La diferencia entre los dos enfoques es de años.</p>

<h3>3. Cortesía enseñada como sistema, no como lista de frases</h3>
<p>En japonés no eliges solo las palabras: eliges el registro. Hablar con un amigo, con un profesor y con un cliente exige tres formas verbales distintas de decir lo mismo. Un programa que solo enseña la forma <em>-masu</em> te deja sin poder hablar con nadie de confianza ni con nadie de rango superior.</p>

<h3>4. Escucha desde el principio</h3>
<p>El japonés hablado va rápido y contrae mucho. Como el JLPT tiene una sección entera de escucha —y la vida real, más—, un programa sin audio constante produce estudiantes que leen bien y no entienden nada hablado.</p>

<h2>Señales de alerta</h2>
<ul>
  <li><strong>Rōmaji más allá de las primeras semanas.</strong> Es el indicador más fiable de un curso flojo.</li>
  <li><strong>«Aprende japonés con anime» como método único.</strong> El anime es buen combustible de motivación y mal libro de texto: el registro que usa es informal, masculino o directamente inventado, y te enseña a hablar de una forma que en la calle suena mal.</li>
  <li><strong>Kanji pospuestos «para más adelante».</strong> Si empiezan tarde, nunca se recupera el retraso.</li>
  <li><strong>Grupos grandes en nivel inicial.</strong> La pronunciación y el trazo de los caracteres necesitan corrección individual.</li>
</ul>

<h2>Presencial en Bucaramanga u online</h2>
<p>WeLearn tiene sede física en Bucaramanga, barrio Sotomayor, y da clases por videollamada a estudiantes de Bogotá, Medellín, Cali, Barranquilla y del exterior. En ambos formatos va incluida la plataforma: gramática de japonés de A1 a B1, lecturas, escucha con audio a velocidad real y vocabulario.</p>
<p>Puedes probar la <a href="/practica/japones">práctica de japonés</a> gratis y sin registro antes de hablar con nadie.</p>

<h2>Empieza con un diagnóstico</h2>
<p>La primera sesión es un diagnóstico de pago donde vemos tu punto de partida, tu objetivo y el tiempo real que necesitas. <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20saber%20m%C3%A1s%20sobre%20las%20clases%20de%20japon%C3%A9s%20en%20WeLearn." target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o mira la <a href="/clases-de-japones">página de clases de japonés</a>.</p>
<p>Lee también: <a href="/blog/aprender-japones-desde-cero-hiragana-katakana">Aprender japonés desde cero: hiragana y katakana</a> y <a href="/blog/jlpt-niveles-n5-a-n1-guia-colombia">JLPT: guía de los niveles N5 a N1</a>.</p>
    `,
  },
  // ── Article 133 ────────────────────────────────────────────────────────────
  {
    slug: 'cuanto-cuesta-aprender-japones-colombia-2026',
    title: '¿Cuánto cuesta aprender japonés en Colombia en 2026? Guía de precios',
    description:
      'Precios reales de clases de japonés en Colombia en 2026: apps, academias, tutores online y preparación JLPT. Cuánto invertir por nivel y qué opción rinde más.',
    metaTitle: 'Cuánto cuesta aprender japonés en Colombia en 2026',
    metaDescription:
      'Precios reales de apps, academias, tutores online y preparación JLPT, y cuánto hay que invertir para llegar a cada nivel.',
    date: '2026-08-18',
    readTime: 6,
    category: 'Japonés',
    tags: ['cuánto cuesta aprender japonés Colombia', 'precio clases de japonés', 'clases de japonés Bucaramanga', 'JLPT costo', 'aprender japonés 2026'],
    body: `
<h2>Por qué conviene mirar el costo por año, no por mes</h2>
<p>Con el inglés o el italiano, la pregunta «cuánto cuesta» se responde con una mensualidad. Con el japonés esa cifra engaña, porque el factor que determina el gasto total no es el precio de la clase sino <strong>cuántos años vas a necesitar</strong>. Una clase barata que te haga tardar el doble sale más cara.</p>
<p>Por eso en este artículo la tabla que importa es la segunda, no la primera.</p>

<h2>Comparación de opciones</h2>
<table>
  <thead><tr><th>Opción</th><th>Costo mensual (COP)</th><th>A favor</th><th>En contra</th></tr></thead>
  <tbody>
    <tr><td>Apps (Duolingo, Busuu)</td><td>$0–$60.000</td><td>Silabarios y vocabulario suelto</td><td>No enseña cortesía ni estructura; techo bajo</td></tr>
    <tr><td>Apps de kanji (Anki, WaniKani)</td><td>$0–$40.000</td><td>Excelentes para memorizar kanji</td><td>Son un complemento, no un curso</td></tr>
    <tr><td>YouTube y recursos libres</td><td>$0</td><td>Mucho material bueno</td><td>Sin progresión ni corrección</td></tr>
    <tr><td>Academia grupal</td><td>$180.000–$400.000</td><td>Estructura y compañeros</td><td>Grupos grandes, poca producción oral por estudiante</td></tr>
    <tr><td>Tutor particular online</td><td>$250.000–$600.000</td><td>Ritmo propio</td><td>Calidad dispar; pocos preparan JLPT específicamente</td></tr>
    <tr><td>WeLearn (con tutor especializado)</td><td>Según intensidad · diagnóstico de pago</td><td>Plan personalizado, orientación JLPT, plataforma incluida</td><td>Exige práctica diaria por tu cuenta</td></tr>
  </tbody>
</table>

<h2>Inversión total por nivel</h2>
<table>
  <thead><tr><th>Meta</th><th>Inversión total estimada</th><th>Tiempo con 2 clases/semana</th></tr></thead>
  <tbody>
    <tr><td>JLPT N5</td><td>$2,5M–$5M COP</td><td>8–12 meses</td></tr>
    <tr><td>JLPT N4</td><td>$5M–$10M COP</td><td>16–24 meses</td></tr>
    <tr><td>JLPT N3</td><td>$9M–$16M COP</td><td>2,5–3,5 años</td></tr>
    <tr><td>JLPT N2 (trabajo en Japón)</td><td>$15M–$26M COP</td><td>4–5 años</td></tr>
  </tbody>
</table>
<p>La variable que más mueve estos números no es el precio por hora: es cuánto estudias entre clases. Un estudiante que hace veinte minutos de kanji al día llega a N4 en la mitad de tiempo que uno que no toca nada entre sesiones, y por tanto paga la mitad.</p>

<h2>El costo del examen</h2>
<p>El <strong>JLPT</strong> (Japanese-Language Proficiency Test) se aplica dos veces al año, normalmente en julio y en diciembre, y en Colombia se ha venido presentando en Bogotá. No todos los niveles se ofrecen siempre en todas las sedes, y tanto la sede como las fechas de inscripción cambian de una convocatoria a otra: confírmalo con la embajada de Japón en Colombia o con la asociación que organice la aplicación ese año.</p>
<p>Dos cosas que conviene saber para presupuestar: la inscripción cierra con bastante antelación al examen —quedarse fuera por eso es muy común— y el diploma del JLPT no caduca.</p>

<h2>Qué rinde más según tu objetivo</h2>
<ul>
  <li><strong>Curiosidad y cultura, sin fecha límite:</strong> apps más recursos libres puede bastarte un tiempo. Llegarás a un techo, pero el techo tardará.</li>
  <li><strong>Quieres llegar a N5 o N4 con certificado:</strong> conviene un curso estructurado. Es donde se decide si los kanji se te vuelven un hábito o un muro.</li>
  <li><strong>Trabajo en Japón, universidad o beca:</strong> clases individuales con orientación al examen. En este tramo el costo de equivocarse de método se mide en años.</li>
</ul>

<h2>Clases de japonés en WeLearn</h2>
<p>Damos clases de japonés, presenciales en Bucaramanga u online a cualquier ciudad, con plataforma de práctica incluida y plan orientado al JLPT si ese es tu objetivo. La primera sesión de diagnóstico es de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20saber%20el%20precio%20de%20las%20clases%20de%20japon%C3%A9s%20en%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o mira la <a href="/clases-de-japones">página de clases de japonés</a> y los <a href="/precios">precios</a>.</p>
<p>Lee también: <a href="/blog/jlpt-niveles-n5-a-n1-guia-colombia">JLPT: guía de los niveles N5 a N1</a> y <a href="/blog/clases-de-japones-online-colombia">Clases de japonés online en Colombia</a>.</p>
    `,
  },
  // ── Article 134 ────────────────────────────────────────────────────────────
  {
    slug: 'aprender-japones-desde-cero-hiragana-katakana',
    title: 'Aprender japonés desde cero: hiragana y katakana en seis semanas',
    description:
      'Por qué el japonés usa tres sistemas de escritura, cómo aprender hiragana y katakana en seis semanas y por qué el rōmaji te frena más de lo que te ayuda.',
    metaTitle: 'Japonés desde cero: hiragana y katakana en 6 semanas',
    metaDescription:
      'Los tres sistemas de escritura del japonés, un plan de seis semanas para los dos silabarios y por qué el rōmaji te frena.',
    date: '2026-08-18',
    readTime: 7,
    category: 'Japonés',
    tags: ['aprender japonés desde cero', 'hiragana', 'katakana', 'kanji', 'japonés A1'],
    body: `
<h2>Tres sistemas en la misma línea</h2>
<p>Lo primero que descoloca del japonés escrito es que no usa un sistema, sino tres a la vez, y cada uno tiene un trabajo distinto:</p>
<ul>
  <li><strong>Hiragana</strong> (ひらがな) — 46 caracteres básicos. Es la escritura nativa: sirve para las palabras japonesas y, sobre todo, para las terminaciones gramaticales y las partículas. Es el primero que se aprende.</li>
  <li><strong>Katakana</strong> (カタカナ) — otros 46, con los mismos sonidos que el hiragana pero forma distinta. Se usa para palabras extranjeras, nombres propios de fuera, onomatopeyas y énfasis. Tu propio nombre se escribirá en katakana.</li>
  <li><strong>Kanji</strong> (漢字) — caracteres de origen chino que representan significados. El japonés de uso general maneja unos 2.136 de uso común.</li>
</ul>
<p>Una frase normal mezcla los tres. Suena caótico y no lo es: como el japonés no separa las palabras con espacios, la alternancia entre kanji y hiragana es justamente lo que te indica dónde empieza y termina cada palabra.</p>

<h2>Por qué el rōmaji te frena</h2>
<p>El <em>rōmaji</em> es el japonés escrito con nuestro alfabeto. Es cómodo la primera semana y perjudicial a partir de la tercera, por tres razones concretas: te ata a la pronunciación española de esas letras, te impide leer absolutamente cualquier material real, y te crea la ilusión de avanzar mientras la deuda crece. Todo lo que aprendas en rōmaji hay que volver a aprenderlo después.</p>
<p>La regla práctica: el rōmaji solo para las primeras clases, y fuera del cuaderno antes del segundo mes.</p>

<h2>Un plan de seis semanas</h2>
<table>
  <thead><tr><th>Semana</th><th>Qué haces</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Hiragana, filas あ a た. Trazo a mano y audio.</td></tr>
    <tr><td>2</td><td>Hiragana, filas な a ん. Leer palabras de dos y tres sílabas.</td></tr>
    <tr><td>3</td><td>Marcas y combinaciones: が/ざ/だ/ば/ぱ, ゃゅょ, y la doble consonante っ.</td></tr>
    <tr><td>4</td><td>Katakana, primera mitad. Comparar con su hiragana equivalente.</td></tr>
    <tr><td>5</td><td>Katakana, segunda mitad. Leer marcas y menús: コーヒー, レストラン.</td></tr>
    <tr><td>6</td><td>Lectura mixta y primeros 20 kanji de números y días.</td></tr>
  </tbody>
</table>
<p>El ejercicio que más rinde en katakana es leer préstamos del inglés: como ya sabes qué dicen, te concentras en descifrar el sistema. コーヒー es «coffee», テレビ es «televisión», アイスクリーム es «ice cream». Es casi un juego y consolida rapidísimo.</p>

<h2>Las trampas de los silabarios</h2>
<ul>
  <li><strong>Parejas que se confunden.</strong> En hiragana, さ/ち y は/ほ y ぬ/め. En katakana, ソ/ン y シ/ツ, que se distinguen solo por el ángulo del trazo. Hay que verlas juntas a propósito, no evitarlas.</li>
  <li><strong>La vocal larga cambia el significado.</strong> おばさん es «señora» y おばあさん es «abuela». No es un matiz: es otra palabra.</li>
  <li><strong>La っ pequeña.</strong> Marca una pausa que también cambia significados.</li>
  <li><strong>Escribir a mano importa.</strong> Aunque luego escribas todo en teclado, trazar a mano fija la forma de un modo que el reconocimiento visual no consigue.</li>
</ul>

<h2>Y entonces llegan los kanji</h2>
<p>Aquí es donde la mayoría abandona, casi siempre por el método y no por el idioma. Copiar cien veces un carácter es la peor forma de aprenderlo. Lo que funciona es:</p>
<ol>
  <li><strong>Descomponer.</strong> 休 (descanso) es 人 (persona) al lado de 木 (árbol): una persona apoyada en un árbol. Casi todos los kanji son combinaciones de piezas que se repiten.</li>
  <li><strong>Aprenderlos en palabras, no sueltos.</strong> Un kanji aislado tiene varias lecturas posibles; dentro de una palabra tiene una.</li>
  <li><strong>Repaso espaciado.</strong> Repasar justo antes de olvidar es lo que convierte 20 kanji en 200.</li>
  <li><strong>Poco y todos los días.</strong> Cinco kanji diarios son 1.800 al año. Cuarenta el domingo son cero el martes.</li>
</ol>

<h2>Practica ahora, gratis</h2>
<p>Tenemos hiragana y katakana como ejercicios interactivos con audio y corrección inmediata, sin registro: <a href="/practica/japones/a1/gramatica/hiragana-basico">hiragana básico</a> y <a href="/practica/japones/a1/gramatica/katakana-basico">katakana básico</a>. Toda la <a href="/practica/japones">práctica de japonés de A1 a B1</a> está abierta.</p>
<p>Cuando quieras corrección de verdad, la primera clase de diagnóstico es de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20empezar%20japon%C3%A9s%20desde%20cero%20en%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o mira las <a href="/clases-de-japones">clases de japonés</a>.</p>
    `,
  },
  // ── Article 135 ────────────────────────────────────────────────────────────
  {
    slug: 'jlpt-niveles-n5-a-n1-guia-colombia',
    title: 'JLPT: guía de los niveles N5 a N1 para colombianos',
    description:
      'Qué mide el JLPT, cuántos kanji y palabras pide cada nivel, por qué no evalúa hablar ni escribir y cuál necesitas para trabajar o estudiar en Japón.',
    metaTitle: 'JLPT: guía de los niveles N5 a N1 para colombianos',
    metaDescription:
      'Qué mide cada nivel del JLPT, cuántos kanji pide, por qué no evalúa hablar ni escribir y cuál te exigen en Japón.',
    date: '2026-08-18',
    readTime: 7,
    category: 'Japonés',
    tags: ['JLPT', 'JLPT N5', 'JLPT N2', 'examen de japonés', 'certificado de japonés Colombia'],
    body: `
<h2>Qué es el JLPT</h2>
<p>El JLPT (<em>Japanese-Language Proficiency Test</em>, 日本語能力試験) es la certificación oficial de japonés para extranjeros, organizada por la Fundación Japón y una agencia de servicios educativos japonesa. Es el certificado que piden universidades, empleadores y algunos trámites migratorios japoneses, y el diploma no caduca.</p>
<p>Se aplica dos veces al año, típicamente en julio y en diciembre. En Colombia se ha venido presentando en Bogotá, aunque la sede, los niveles ofrecidos y las fechas de inscripción cambian de una convocatoria a otra: hay que confirmarlo cada año con la embajada de Japón en Colombia o con la entidad organizadora. La inscripción cierra con meses de antelación y perderla es el tropiezo más frecuente.</p>

<h2>Lo que más sorprende: no evalúa hablar ni escribir</h2>
<p>Esto hay que decirlo pronto porque cambia cómo se prepara. El JLPT es <strong>enteramente de opción múltiple</strong> y tiene tres bloques:</p>
<ul>
  <li><strong>言語知識</strong> — conocimiento del idioma: vocabulario, kanji y gramática.</li>
  <li><strong>読解</strong> — comprensión lectora.</li>
  <li><strong>聴解</strong> — comprensión auditiva.</li>
</ul>
<p>No hay redacción ni entrevista oral. La consecuencia práctica es doble. Por un lado, se puede aprobar un JLPT alto sin ser capaz de sostener una conversación — y pasa. Por otro, si tu objetivo real es vivir o trabajar en Japón, preparar <em>solo</em> para el examen te deja cojo justo en lo que más vas a usar. Un buen programa prepara el examen y la producción oral en paralelo, aunque el examen no la mida.</p>

<h2>Los cinco niveles</h2>
<table>
  <thead><tr><th>Nivel</th><th>Kanji aprox.</th><th>Vocabulario aprox.</th><th>Qué te permite</th></tr></thead>
  <tbody>
    <tr><td>N5</td><td>~100</td><td>~800</td><td>Frases básicas, presentarte, leer hiragana y katakana con soltura</td></tr>
    <tr><td>N4</td><td>~300</td><td>~1.500</td><td>Conversación cotidiana sencilla, japonés de aula</td></tr>
    <tr><td>N3</td><td>~650</td><td>~3.700</td><td>El puente: japonés real a velocidad moderada</td></tr>
    <tr><td>N2</td><td>~1.000</td><td>~6.000</td><td>Nivel habitual para trabajar en Japón; prensa y televisión</td></tr>
    <tr><td>N1</td><td>~2.000</td><td>~10.000</td><td>Trabajo cualificado, universidad, textos abstractos</td></tr>
  </tbody>
</table>
<p>Los saltos no son parejos. De N5 a N4 hay un escalón; de N3 a N2 hay un abismo. N3 es el nivel donde más gente se atasca, porque es donde el japonés deja de ser «material para estudiantes» y empieza a ser japonés de verdad.</p>

<h2>Cómo se aprueba</h2>
<p>El JLPT no se aprueba solo con el puntaje total: hay que superar también un mínimo en cada sección por separado. Es decir, no puedes compensar una escucha desastrosa con una lectura brillante. Quien se prepara solo leyendo suele descubrirlo el día del examen.</p>

<h2>Qué nivel necesitas de verdad</h2>
<ul>
  <li><strong>Interés personal, viajes:</strong> N5 o N4 ya te da una experiencia distinta en Japón.</li>
  <li><strong>Universidad japonesa en japonés:</strong> normalmente N2 o N1, según el programa.</li>
  <li><strong>Trabajar en Japón:</strong> N2 es la referencia habitual para la mayoría de puestos con trato con clientes o compañeros. Algunos empleos técnicos y del sector IT aceptan N3 si el equipo trabaja en inglés.</li>
  <li><strong>Traducción o docencia:</strong> N1, y aun así el N1 es un piso, no un techo.</li>
</ul>
<p>Como siempre, el requisito que vale es el que te dé por escrito la universidad o la empresa concreta, no la regla general.</p>

<h2>Cómo prepararlo desde Colombia</h2>
<ol>
  <li><strong>Kanji todos los días, con repaso espaciado.</strong> Es el músculo que decide el resultado en dos de los tres bloques.</li>
  <li><strong>Escucha a velocidad real desde el primer nivel.</strong> El audio del examen no está ralentizado y la sección de escucha no se puede volver a oír.</li>
  <li><strong>Gramática en contexto.</strong> El bloque de conocimiento del idioma pregunta por matices entre estructuras parecidas; memorizar listas no basta.</li>
  <li><strong>Simulacros cronometrados.</strong> El tiempo es una dificultad real del JLPT, sobre todo en lectura de N2 y N1.</li>
</ol>

<h2>Preparación JLPT en WeLearn</h2>
<p>Preparamos japonés de A1 a B1 con plan personalizado y orientación al JLPT, presencial en Bucaramanga u online a cualquier ciudad, trabajando también la producción oral que el examen no mide pero la vida sí. La primera sesión de diagnóstico es de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20preparar%20el%20JLPT%20con%20WeLearn." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o mira las <a href="/clases-de-japones">clases de japonés</a>.</p>
<p>Lee también: <a href="/blog/becas-mext-estudiar-en-japon-nivel-japones">Becas MEXT: estudiar en Japón y el nivel de japonés que piden</a> y <a href="/blog/aprender-japones-desde-cero-hiragana-katakana">Aprender japonés desde cero</a>.</p>
    `,
  },
  // ── Article 136 ────────────────────────────────────────────────────────────
  {
    slug: 'becas-mext-estudiar-en-japon-nivel-japones',
    title: 'Becas MEXT: estudiar en Japón y el nivel de japonés que piden',
    description:
      'Cómo funciona la beca del gobierno japonés MEXT, qué modalidades hay, qué nivel de japonés exige cada una y cómo prepararte desde Colombia.',
    metaTitle: 'Becas MEXT: estudiar en Japón y el japonés que piden',
    metaDescription:
      'Modalidades de la beca MEXT, el año de japonés preparatorio, qué nivel exige cada vía y cómo prepararte desde Colombia.',
    date: '2026-08-18',
    readTime: 7,
    category: 'Japonés',
    tags: ['becas MEXT', 'estudiar en Japón', 'Monbukagakusho', 'beca gobierno japonés', 'nivel de japonés'],
    body: `
<h2>Qué es la MEXT</h2>
<p>La MEXT —también llamada Monbukagakusho, por el ministerio japonés que la otorga— es la beca del gobierno de Japón para estudiantes extranjeros. Es de las más completas que existen: suele cubrir matrícula, una asignación mensual de manutención y los tiquetes aéreos, sin exigir devolución.</p>
<p>Colombia participa en la convocatoria a través de la embajada de Japón. Las condiciones, los cupos y el calendario cambian cada año, así que la única fuente que vale para decidir es la convocatoria oficial publicada por la embajada.</p>

<h2>Las modalidades</h2>
<table>
  <thead><tr><th>Modalidad</th><th>Para quién</th><th>Duración típica</th></tr></thead>
  <tbody>
    <tr><td>Investigación (posgrado)</td><td>Graduados universitarios que quieren maestría o doctorado</td><td>2–4 años, con periodo inicial como estudiante de investigación</td></tr>
    <tr><td>Pregrado</td><td>Bachilleres</td><td>5 años, incluido 1 año de japonés preparatorio</td></tr>
    <tr><td>Colegio técnico (KOSEN)</td><td>Bachilleres orientados a ingeniería técnica</td><td>4 años, con año preparatorio</td></tr>
    <tr><td>Formación especializada</td><td>Bachilleres hacia carreras técnicas</td><td>3 años, con año preparatorio</td></tr>
  </tbody>
</table>
<p>Hay además dos rutas de postulación: por <strong>recomendación de la embajada</strong>, que es la vía habitual desde Colombia y la que tiene convocatoria pública anual, y por <strong>recomendación de universidad</strong>, en la que la universidad japonesa te postula directamente. Los requisitos y los plazos no son los mismos.</p>

<h2>El nivel de japonés que piden de verdad</h2>
<p>Esta es la pregunta que más se malinterpreta, porque la respuesta depende de la modalidad:</p>
<ul>
  <li><strong>Pregrado y modalidades técnicas:</strong> no se exige japonés previo, porque la beca incluye un año completo de japonés intensivo antes de empezar la carrera. Pero después estudias tu carrera en japonés, así que ese año no es un extra: es el cuello de botella del que depende todo lo demás.</li>
  <li><strong>Investigación (posgrado):</strong> hay programas que se cursan íntegramente en inglés, sobre todo en ciencias e ingeniería, y ahí el japonés no es requisito formal. En otros el laboratorio y el seminario funcionan en japonés.</li>
</ul>
<p>Ahora, el matiz que importa: aunque no sea requisito, <strong>el japonés pesa en la selección</strong>. El proceso incluye examen escrito y entrevista, y demostrar que ya empezaste el idioma comunica algo que ninguna carta de motivación comunica igual — que la intención es seria y que el año preparatorio no se va a desperdiciar. Entre dos candidatos equivalentes, es una diferencia real.</p>
<p>Y si entras a pregrado con un N5 o N4 ya cerrado, ese año preparatorio deja de ser una carrera por sobrevivir y se convierte en el año en que consolidas kanji y llegas a la carrera en condiciones.</p>

<h2>Cómo es el proceso</h2>
<ol>
  <li><strong>Convocatoria de la embajada</strong>, normalmente varios meses antes del inicio del curso japonés.</li>
  <li><strong>Documentación:</strong> notas, títulos, certificados, plan de investigación en el caso de posgrado. Todo con traducción y, según el documento, apostilla. Es la fase que más gente subestima.</li>
  <li><strong>Exámenes escritos</strong>, cuyo contenido depende de la modalidad — suelen incluir matemáticas, inglés y, en algunos casos, japonés.</li>
  <li><strong>Entrevista</strong> en la embajada.</li>
  <li><strong>Selección final en Japón</strong> y asignación de universidad.</li>
</ol>
<p>Entre la convocatoria y el viaje pasa cerca de un año. Ese año es exactamente el tiempo que hace falta para llegar con N5 en vez de con cero.</p>

<h2>Más allá de la MEXT</h2>
<p>La MEXT no es la única vía. Hay universidades japonesas con becas propias para extranjeros, programas de intercambio entre universidades colombianas y japonesas, y fundaciones privadas japonesas con convocatorias abiertas. En casi todas, el nivel de japonés es un factor de peso en la selección aunque el programa se dicte en inglés.</p>

<h2>Prepara el japonés mientras preparas la postulación</h2>
<p>En WeLearn damos clases de japonés orientadas a este objetivo, presenciales en Bucaramanga u online a cualquier ciudad, con plataforma de práctica incluida. La primera sesión es un diagnóstico de pago: <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20postular%20a%20una%20beca%20para%20Jap%C3%B3n%20y%20necesito%20japon%C3%A9s." target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> o mira las <a href="/clases-de-japones">clases de japonés</a>.</p>
<p>Lee también: <a href="/blog/jlpt-niveles-n5-a-n1-guia-colombia">JLPT: guía de los niveles N5 a N1</a> y <a href="/blog/cuanto-cuesta-aprender-japones-colombia-2026">¿Cuánto cuesta aprender japonés en Colombia en 2026?</a>.</p>
    `,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(p => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return BLOG_POSTS.map(p => p.slug);
}
