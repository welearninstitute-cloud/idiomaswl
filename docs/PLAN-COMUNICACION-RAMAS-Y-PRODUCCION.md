# Plan operativo de comunicación entre ramas y protección de producción

Estado: activo. La línea base, la plantilla de PR y las puertas de CI se implementaron en
`codex/branch-recovery-plan-20260825`; su vigencia en producción empieza al integrarse en `main`.

Fecha de corte: 25 de agosto de 2026.

## Tarifas de clases de 2027 · 23 de diciembre de 2026 · Integración

- La rama `codex/tarifas-2027-20261223` parte de `publish/main@67bc4a63`. La publicación conserva la versión de becas y sus restricciones. El respaldo verificado es [C9gSFtqay6tLW3msPnVuYLtezRBA](https://vercel.com/idiomaswl/idiomaswl/C9gSFtqay6tLW3msPnVuYLtezRBA).
- El servidor cambia la tarifa el 1 de enero de 2027 a las 00:00 de Bogotá. Los ciclos de 4, 8, 12, 16 y 20 clases pasan a $350.000, $590.000, $830.000, $1.060.000 y $1.290.000 COP. No hay comparación pública, tarea periódica, migración ni publicación de material de WhatsApp.
- Se respeta cada orden emitida hasta su vencimiento y el precio anterior al renovar el mismo plan. Un cambio de plan usa la lista vigente. Este lote no modifica las condiciones de renovación, inscripción o plataforma.
- Pasaron catálogo de práctica, TypeScript, 84 pruebas relacionadas, compilación de 6.520 páginas y 22 solicitudes HTTP locales con un reloj simulado a ambos lados del cambio de año. El control adicional de SEO conserva un fallo anterior en el recuento de plantillas de gramática, 48 existentes frente a 24 esperadas.
- Verificar en el dominio público el identificador de la versión, los cinco precios, la inscripción, los planes de exámenes, el registro y la renovación sin crear pedidos. Registrar la comprobación fuera de la rama para evitar un segundo despliegue.

## Becas escolares · 23 de diciembre de 2026 · Publicación informativa

- El propietario autorizó publicar únicamente la información, con aviso previo y comprobación de costos. El formulario queda cerrado y la vigencia y las fechas siguen pendientes. Se conserva la pausa en Vercel. El enlace está en Quiénes somos después de las acciones comerciales.
- La publicación mantiene sin cambios las tareas de pagos y recordatorios. No se programó el mantenimiento de becas porque la tabla está vacía y la recepción está en pausa. Antes de abrir, [activar y probar el mantenimiento](becas-almacenamiento.md) y verificar los permisos con la sesión personal designada y con una sesión de control. No enviar documentos reales para probarlo.
- Rama de publicación `codex/becas-informacion-20261223` sobre `publish/main@59692454`. Verificar el dominio con el commit de integración. Si falla una ruta crítica, conservar o recuperar el despliegue anterior de producción.

### Preparación anterior al lanzamiento

- Versión 8, sin publicar. Portada, página institucional y datos estructurados distinguen los nueve idiomas del catálogo de los ocho de la biografía. El alcance y duración del ciclo se comunican antes de aceptarlo. La vigencia, la versión y la ventana de postulaciones se validan por separado. Solo la cuenta verificada y designada de David puede revisar registros en producción. Se conservan la identidad original y las autorizaciones. Las rectificaciones requieren comprobación manual cuando cambia la identidad. La marca de reclamo es independiente del resultado y la pausa mantiene el borrado y los reintentos.
- Pasaron las 51 pruebas de becas y acceso, PGlite, ESLint, TypeScript, los 486 temas del catálogo y la compilación completa de 6.520 páginas. La prueba compilada bloqueó el alta, las consultas privadas y el mantenimiento sin autorización. Precios coincide con la página pública al activar COURSE_PRICING_ENABLED en local. Se redujo el sondeo del contador a una vez cada cinco minutos visibles, con actualización al volver a la pestaña.
- Rama `codex/becas-escolares-local-20261222` sobre `publish/main@59692454`. Se aplicó únicamente la migración privada en Supabase y se prepararon el cifrado, el revisor y la pausa en Vercel. La tabla quedó vacía. El responsable dejó la vigencia y las fechas pendientes. No abrir la recepción hasta probar ambas sesiones y los controles operativos. El único correo adicional autorizado ya llegó a Recibidos. No repetirlo sin nueva autorización. [Controles de apertura](becas-almacenamiento.md).
- Entrada discreta en `/quienes-somos#comunidad` hacia `/becas/escolares`. El formulario y la bandeja privada se encuentran en `/becas/postulacion` y `/becas/revision`.
- Revisar [privacidad](becas-privacidad.md) y [almacenamiento](becas-almacenamiento.md) antes de abrir. Recepción real desactivada. El modo local usa expedientes ficticios, sin conexión al correo del equipo.
- Actualización del catálogo para los nueve idiomas y once programas. La familia elige clases virtuales en Colombia, presenciales en Bucaramanga o cualquiera de las dos modalidades. El formulario, las condiciones, la política y los filtros de la bandeja contemplan ambas. Se ofrecen varias becas según disponibilidad, sin publicar una cantidad fija.
- La prueba de descubrimiento protege 14 rutas comerciales, el enlace institucional, la URL canónica, el mapa del sitio, la indexación privada y la correspondencia entre HTML y datos estructurados. La página pública responde a las mismas preguntas para familias, Googlebot y OAI-SearchBot.
- Pruebas locales con el servidor en el puerto 3217 mediante `BECA_HTTP_TEST=local node --experimental-strip-types --no-warnings --experimental-loader ./tests/ts-paths-loader.mjs --test tests/becas-*.mjs tests/admin-access.test.mjs`. Pasaron 38 pruebas, incluidos archivos de 4 MB, reintentos, registro y eliminación de ejemplos propios. Se ensayó la migración por separado con PGlite desechable. Faltan pruebas del entorno remoto con permisos efectivos y correo automático al registrar una solicitud ficticia.
- Esta revisión no requiere publicar ni introducir secretos en la copia local. Verificar el alcance del destinatario, las condiciones y la autorización de apertura antes de integrar.
- El borrador 4 de privacidad renueva las autorizaciones si cambia la identidad o el vínculo y guarda en cada expediente cifrado la versión de los textos y fechas vistos. Las pruebas locales validan el rechazo de versiones anteriores, el acceso restringido y la conservación del texto tras rectificar los datos. José David Duarte Silva es el único responsable del tratamiento, quien responde a las familias y quien revisa los soportes. Se confirmaron los canales de atención, la cobertura completa del ciclo y un tope de 90 días calendario para el expediente activo. Se retiró la duración provisional tanto del contenido visible como de los datos estructurados. Duración, clases, constancia y fechas quedan expresamente pendientes. Falta validar la operación y realizar la revisión jurídica antes de abrir.
- El borrador 5 incorpora las reglas de selección, renovación, pausa, interrupción de clases, retiro y revisión en la convocatoria y en los pasos inicial y final del formulario. Se verificó la igualdad de las reglas, la evidencia cifrada, el rechazo del borrador 4 y el bloqueo de solicitudes sin aceptación de condiciones. La comprobación visual del paso final se hizo solo con el ejemplo ficticio. Las decisiones y comunicaciones a las familias son manuales. Sin cambios en el reglamento comercial.
- Borrador 6 de permanencia con 90 % de asistencia y 80/100 en cada componente, confirmados por el propietario. Las reglas y la aceptación familiar registran los mínimos. La calculadora sin identificadores se abre desde la bandeja privada en `/becas/revision?evaluacion=1`. Se validaron permisos, concordancia de textos y cálculos con datos ficticios. La herramienta no guarda notas, califica pruebas por sí sola ni decide una suspensión. Falta aprobar las rúbricas, los períodos, el proceso de apoyo y el tratamiento de notas en la matrícula.
- Borrador 7. La convocatoria resume cobertura, selección y continuidad. La página de condiciones en `/becas/condiciones` está accesible antes de la postulación y lleva instrucciones de no indexar. Comparte el contenido con el formulario y se mantiene fuera del mapa del sitio. Se retiraron las afirmaciones de disponibilidad permanente, publicación de fechas y respuesta individual a todas las solicitudes. La admisión y la renovación dependen de los criterios y cupos. Quedan sin definir el calendario, la duración y las clases del ciclo. Comprobados el recorrido local, los enlaces y la coincidencia del resumen con el formulario. Sin publicación.

## Historias en ocho idiomas · Integración aprobada el 21 de diciembre de 2026

- Se integran `07ab573d`, `0523a2c1` y `fbaf1aa3` sobre `publish/main@2842018a`. El propietario aprobó la revisión local y solicita una sola publicación desde Git. Tras comprobar el dominio se retirarán los despliegues anteriores y quedará la recuperación por Git desde `2842018a961eafc09194e5d04aa4e6368efab68e`. El panel de comparación de voces es local.
- Inglés incorpora `the-rent-receipt`, `the-price-of-a-second-date`, `just-six-weeks`, `two-resignation-letters` y `thats-my-divorce`. Alemán, francés, italiano, portugués de Brasil, coreano, japonés y ruso conservan sus dos historias anteriores y reciben ocho adaptaciones cada uno. En la versión italiana de El intérprete, la visita exige francés.
- Cada catálogo reúne 10 historias, 28 notas de voz y 230 preguntas. El lote contiene 183 audios estáticos nuevos. Se sirven desde el sitio y se piden al entrar en la escucha. El reproductor retrocede o avanza diez segundos. El navegador guarda los borradores, las palabras, la primera respuesta, el paso y la posición de cada escucha por idioma e historia.
- Validación local con las pruebas de progreso, catálogo, comprobación de Historias, revisión de guiones, SEO, tipografías, TypeScript y compilación. Se probaron los recorridos en Chrome, la reanudación y las solicitudes parciales de audio. El control de Historias detecta rutas duplicadas y audios locales ausentes o vacíos.
- La verificación de producción se registra aparte para no crear otro despliegue. Debe confirmar el SHA de `main`, el destino de `www.idiomaswl.com`, los ocho catálogos, el acceso a ChatLab y una muestra de ejercicios y audios.

## Protección de las guías de ChatLab · 21 de diciembre de 2026

- Se conserva el historial. La edición V2 cifra ambas copias de las 48 misiones, las notas, el léxico, los modelos y el orden de las alternativas. Las copias de ediciones previas siguen en el historial.
- Los PDF se abren desde [Administración](chatlab-aula.md) tras comprobar la sesión. Cada documento mantiene su nombre. Para comparar respuestas de una pareja de guías se requiere la misma edición.
- El proceso de [preparación y validación](../scripts/chatlab_handouts/README.md) mantiene los originales fuera de Git. Producción comprueba la clave y el inventario antes de compilar. Sin migraciones ni nuevas dependencias de almacenamiento.

## Publicación conjunta de ChatLab y Ajedrez · 19 de diciembre de 2026

Se integran `9e59faa5` y `b0b47c5f` sobre `0a43cef4`. Ambos comparten una sola publicación por Git desde `main`. Verificar las dos ediciones de las guías de los ocho idiomas desde la sesión de administración y las animaciones del entrenador en el dominio de producción antes de limpiar despliegues.

### ChatLab · Panel docente

- `codex/chatlab-aula` parte de `publish/main@0a43cef4` y mantiene la integración de Ajedrez.
- [Progreso de grupo y guías](chatlab-aula.md) desde Administración y Estudiantes, con filtros por idioma y actividad, errores, vocabulario y modo clase.
- La colección de 48 misiones incluye 96 PDF privados en ocho idiomas y sus escenas. Las descargas del estudiante y del docente requieren acceso de administrador y se ocultan al proyectar la clase.
- Validación local con estudiantes ficticios y las 96 descargas. El panel utiliza los datos existentes, sin migraciones.

### Ajedrez · Animación táctica y celebración

- La rama `codex/elo-ritmo-20261219` incluye la corrección de caché local
  `5e51293e` sobre `0a43cef4`.
- Nueve motivos, revisión paso a paso sin crédito y tres personajes para
  los aciertos. El motor comprueba la geometría en la posición que se muestra.
  [Alcance y validación](ajedrez-estado.md).
- La vista de prueba y el video quedan fuera del sitio. Se conserva el progreso.

## Ajedrez y ChatLab · 19 de diciembre de 2026 · DESPLEGADO

- `main@0a43cef47ab5a5a369ec03df895c2c1a3b700fcd`. [Producción en Vercel](https://vercel.com/idiomaswl/idiomaswl/4eyjxQooKHpoGnh7EuELjsQa1CXB)
  en www.idiomaswl.com, confirmada a las 08:56 COT. Se conserva el
  [despliegue anterior de ChatLab](https://vercel.com/idiomaswl/idiomaswl/72cCcLbpMfUVVMMsTM3cS8dStBiU).

- La rama `codex/elo-poliglota-20261218` combina `a5221fac` y `publish/main@6bf02f82`.
  Mantiene el catálogo de Práctica y las ocho versiones de ChatLab de main.
- El menú de Herramientas tiene una entrada de Ajedrez con siete opciones.
  Kids conserva los accesos al entrenador y a Misión Elo. Las pruebas de navegación
  cubren esas rutas y la ausencia de ajedrez en la portada de Práctica.
- Tras publicar se comprobaron `/herramientas`, `/herramientas/ajedrez`,
  `/herramientas/ajedrez/test-elo`, `/kids`, `/kids/ingles-ajedrez`,
  `/kids/ingles-ajedrez/practica/actividad/mate`, `/practica` y
  `/practica/italiano/historias/chatlab`, además de once recursos del juego.
  Se completó y repasó una ronda de 14 retos en producción.

## Actualización de caché de Misión Elo · 19 de diciembre de 2026

- `codex/elo-cache-20261219` parte de `0a43cef4`. Incluida en la publicación conjunta. [Diagnóstico y recuperación](ajedrez-estado.md).

## ChatLab en ocho idiomas y portada de Práctica · 19 de diciembre de 2026

- Base `publish/main@50fa044f`. Una sola publicación por Git para el lote autorizado.
  El propietario solicita conservar solo producción una vez verificado el dominio.
  La versión anterior se puede recuperar desde el historial de `main`.
- Alemán, italiano, japonés, coreano y ruso se suman a inglés, portugués y francés
  en Historias, B1 y B2. Cada idioma tiene su propia partida e informe docente.
  Se mantienen los audios originales de Dan. Los MP3 se piden al reproducirlos
  y las fotos y tipografías de las guías reutilizan los materiales aprobados.
- Las tarjetas de Misión Elo y Práctica de ajedrez se mantienen fuera de `/practica`
  por indicación del propietario. El entrenador, el test y los accesos de Herramientas
  y Kids conservan sus rutas. El equipo de ajedrez confirmó la ubicación.

## Tableros de Ajedrez · 19 de diciembre de 2026 · Solo local

- `codex/elo-poliglota-20261218` integra la base `50fa044f` y unifica el menú
  de Herramientas, Misión Elo, los entrenadores y la introducción de Kids.
- Se adaptaron 13 ejercicios de mate en cinco, se añadió la coronación desde
  el tablero y se probaron las animaciones de selección, jugada y mate.
  [Validaciones y alcance](ajedrez-estado.md).
- Se conserva el progreso. La rama queda local, sin despliegue ni cambios en main.

## Ajedrez en Herramientas y Misión Elo v5 · 18 de diciembre de 2026 · Solo local

- En `codex/elo-poliglota-20261218` se retiran las tarjetas de Práctica.
  Herramientas reúne los siete accesos en Ajedrez y conserva las rutas.
- Para mostrar un rango se requiere resolver una variante y acertar un plan,
  ambos nuevos y sin pistas. Se recuperan las decisiones de v4.
- [Pruebas y límites de la simulación](ajedrez-estado.md). Los datos de
  partidas y el laboratorio se mantienen fuera del repositorio. Sin despliegue.

## Misión Elo adaptativa · 18 de diciembre de 2026 · Solo local

- La rama `codex/elo-poliglota-20261218` incorporó `publish/main@900af083`
  y conservó las dos entradas anteriores de ChatLab y Misión Elo.
- El test multilingüe se amplía a 14, 20, 30 o 40 retos. Se integraron
  cálculo, aperturas, gambitos y compensación. El resultado separa la
  práctica de la estimación. Se actualizó el evaluador del piloto local.
- [Reglas, bancos y pruebas del entrenador](ajedrez-estado.md).
  La precisión en jugadores reales sigue pendiente de medición.
- Sin despliegues, cambios de servicios ni migraciones.

## Misión Elo multilingüe · 18 de diciembre de 2026 · Solo local

- `codex/elo-poliglota-20261218` nace de `publish/main@40ded57e`.
- Interfaz y textos en nueve idiomas. Inglés al iniciar, cambio sin
  reiniciar, ocho retos opcionales y cuatro líneas de apertura.
- El modelo muestra el centro y un margen orientativo. Su error real sigue
  pendiente de medición. Véase [estado de ajedrez](ajedrez-estado.md).
- Pasaron el catálogo de práctica, TypeScript, compilación y pruebas locales
  del banco, modelo, selector, navegación y tablero.
- Sin publicación, cambios en servicios ni migraciones.

## ChatLab en tres idiomas · 18 de diciembre de 2026

- Rama local `codex/chatlab-pausa` sobre `publish/main@900af083`. Una publicación autorizada por Git
  tras revisar el crédito de Vercel. Conservar solo el despliegue de producción verificado.
  Los nueve estados previos de producción siguen en el historial de Git.
- Inglés, portugués de Brasil y francés se abren en Práctica → Historias y en B1/B2.
  Cada idioma incluye 11 chats, 2 grupos, 6 misiones, 6 historias cruzadas, 244 notas de voz
  y guías de repaso con la plantilla de WeLearn y traducciones al español.
- Las visitas sin sesión guardan en el dispositivo. Al guardar con sesión se valida el recorrido
  en `/api/chatlab/progress` y se actualiza una partida por idioma en `user_progress`.
  La ficha del estudiante muestra el avance y el acceso al informe. Siguen disponibles el
  intercambio manual y las entregas de asignaciones. Sin migración ni síntesis de voz en servidor.
- Pruebas locales con datos ficticios de los tres idiomas, recuperación y conflictos de sesión,
  rutas alternativas, decisiones sin nota, correcciones y descarga de las 18 guías de ejemplo.

## ChatLab de inglés · 18 de diciembre de 2026

- Rama local `codex/chatlab-profe` sobre `publish/main@40ded57e`. Lote autorizado para
  una publicación por Git dentro del crédito del equipo. Sin migraciones ni cambios de plan.
- `/practica/ingles/historias/chatlab` conserva las partidas y el audio de la versión
  anterior, presenta los controles en inglés y permite descargar la guía bilingüe de
  cada misión. Las fotos y el generador de PDF se cargan a demanda.
- `/chatlab/v4/profe.html` abre un ejemplo ficticio y procesa entregas de forma local.
  El estudiante comparte su archivo o un código `CL1.` desde «Report for your teacher».
  En asignaciones, el administrador que creó la tarea puede ver su entrega. Solo las
  preguntas de comprensión se califican. No se registran escuchas ni actividad en vivo.
- Verificación local de catálogo, prebuild, TypeScript, compilación, rutas y reproductor.
  Se probaron las seis guías, las 18 ramas privadas, el visor con datos ficticios,
  el intercambio por código y archivo y los permisos con respuestas simuladas.
  La demo brasileña se mantiene fuera del sitio.

## Misión Elo · 18 de diciembre de 2026

- Versión anterior publicada en `main@40ded57e` sobre `ebb3834d`. Se verificaron
  [el despliegue](https://vercel.com/idiomaswl/idiomaswl/EksEPyWpRkd8ghxTD7kYaeM9c8SS),
  `/practica`, `/herramientas/ajedrez` y `/herramientas/ajedrez/test-elo` en el dominio público.

- Rama local `codex/welearn-test-elo-20261218` sobre `845c7577`. Lote autorizado para una
  única publicación por Git si la compilación queda cubierta por el crédito
  del equipo. Sin migraciones, nuevas credenciales ni cambios de plan.
- `/herramientas/ajedrez/test-elo` enlaza un test gratuito desde Práctica, el menú de ajedrez y Kids.
  Incluye la metodología visible, preguntas frecuentes, metadatos de búsqueda y
  una única URL en el mapa. El juego guarda el progreso en el navegador.
- Pasaron TypeScript, ESLint de los archivos cambiados, el control SEO, el
  validador de 100 posiciones y los 10 recorridos de navegador de ajedrez.
  El rango de práctica queda pendiente de calibración frente a partidas reales.
  Véase la [ficha del entrenador](ajedrez-estado.md).

## Rotación de Supabase · 17 de diciembre de 2026

- Rama local `codex/welearn-claves-20261217`, base `publish/main@8287d2dd`.
  Estado `BLOQUEADO` para producción hasta disponer de las credenciales nuevas,
  comprobar los permisos reales y recibir autorización. Sin cambios en servicios
  externos ni en `main`. Mantener los envíos de Google desactivados.
- La web y los scripts prefieren credenciales modernas. Se separan las firmas de
  la web y se comprueba la configuración antes de compilar. Sin migraciones SQL ni
  cambios de RLS. La [guía de rotación](rotacion-supabase.md) detalla variables,
  compatibilidad, caducidad de comprobantes y recuperación.
- En local pasaron las 37 pruebas específicas. De 1.264 pruebas de Node pasaron
  1.257. Los mismos siete fallos se reprodujeron con el código de la base en
  acceso a exámenes, ICFES, IELTS y SEO. Los seis fallos de registro y panel
  en las pruebas originales de navegador también se reprodujeron en la base.
  En la copia temporal con las expectativas de interfaz actualizadas pasaron
  25 de 25 recorridos con credenciales ficticias y servicios simulados.
- Pasaron la comparación con la base, el catálogo, TypeScript y la compilación
  de 6.443 páginas. ESLint no encontró errores y mantuvo tres advertencias.
  Entre 36.710 archivos generados para el cliente se identificó la clave pública
  de prueba y ninguna de las tres credenciales privadas de prueba. Se verificaron
  ocho respuestas HTTP en la compilación local, entre ellas la redirección de
  administración sin sesión y las tres respuestas 404 de ICFES previstas.

## Lote de práctica, guías y Perfil de Google · 17 de diciembre de 2026

- Rama local `codex/lote-welearn-20261216`, base `publish/main@43c33105`.
  Estado `LISTO_PARA_INTEGRAR`. Decisión `MERGE` en una sola entrega cuando
  se autorice. La rama `archive/lote-welearn-antes-de-integrar-20261217`
  conserva los commits `63bf7a7f` y `3a5b695b` de la preparación anterior.
- Se conservan Improvisación, ajedrez, los selectores, presencia manual,
  lecturas y PDF del día 16. En Escucha, el índice se pliega y el reproductor
  carga el MP3 bajo demanda. Se puede volver a las etapas recorridas y
  responder una pregunta a la vez. Se mantienen las claves de progreso,
  los enlaces de episodio y la comprobación de acceso a los dos PDF.
- Se integraron el administrador de Google de `aabe4667` y `f0714e89`,
  las guías de italiano y francés, y las equivalencias de CILS y CELI.
  Se mantienen los simulacros. La duración y la puntuación dependen de la
  versión del examen. Se conservan las 134 direcciones del blog.
- Las dos migraciones de Google están en el repositorio y se probaron en
  una base efímera. Hay 21 registros manuales distintos. No reenviarlos.
  Mantener `GBP_PUBLISH_ENABLED=false`. La consulta del catálogo y la copia
  de propuestas funcionan sin instalar la cola. Para habilitar el guardado,
  quedan pendientes las migraciones del 16 y del 17, en ese orden. La API
  requiere además autorización de Google, OAuth y verificación de la sede.
  Ver [la guía de operación](google-business-profile.md).
- Pasaron el catálogo y la comparación con la base, TypeScript, ESLint de
  los cambios del 17, 103 pruebas automatizadas, 33 pruebas de navegador
  y 3 pruebas aisladas de presencia. La compilación local generó 6.443
  páginas estáticas. Se verificaron los 480 MP3 y se reprodujo un ejemplo
  de cada una de las 24 series. Se comprobaron 720 lecturas, 30 variantes
  de interfaz en inglés y 48 recorridos móviles. El acceso anónimo al panel
  redirige a inicio de sesión en la prueba con configuración local.
- No se aplicaron migraciones reales ni se activaron envíos. Quedan pendientes
  la autorización de publicación, la revisión de consumo previa a la salida,
  el SHA en `main`, el identificador del despliegue y la prueba de producción.

## Publicaciones del Perfil de Empresa — 16 de diciembre de 2026

- Rama `codex/welearn-google-20261216`, base `publish/main@43c331057bc2`. Estado
  `EN_VALIDACION`. Reserva del enlace en JoseDashboard, sección privada
  `/dashboard/admin/google-business`, migración de la cola editorial, configuración
  de ejemplo y pruebas. Sin despliegue de la web ni envíos por API.
- Pasaron 15 pruebas del módulo, catálogo, TypeScript, ESLint del módulo,
  prebuild y compilación local de 6.435 páginas. Se probó el acceso anónimo
  con redirección a `/login`, la cola con PostgreSQL local y el editor en Chrome
  con datos en memoria. Pendientes Supabase real, OAuth y validación con la ficha.
- Segunda etapa sobre `aabe4667` en la misma rama. Reservados el módulo
  privado, la migración local y sus pruebas para importar consultas de
  Search Console y registrar envíos manuales con credenciales de administrador.
- La segunda etapa valida 26 pruebas, PostgreSQL local, ESLint del módulo,
  TypeScript, catálogo y compilación de 6.435 páginas. El importador se probó
  con una exportación de 1.000 consultas fuera del repositorio. Pendientes el
  despliegue, la migración real, la aprobación de Google y el consentimiento OAuth.
- La migración inicial reserva las tres piezas enviadas manualmente desde la
  ficha antes de desplegar la cola. Se validaron los enlaces con el código de
  atribución de WhatsApp sobre el catálogo completo. Los tres registros externos
  no activan nuevos envíos.
- [Activación, permisos, pruebas y reversión](google-business-profile.md).

## Lectura y fichas imprimibles · 16 de diciembre de 2026

- Codex incorporó el rediseño en `codex/lote-welearn-20261216` a partir de
  `63bf7a7f`, con base `publish/main@43c33105`. Estado `LISTO_PARA_INTEGRAR`.
  Decisión `MERGE` mediante el mismo PR del lote. La autorización, el SHA en
  `main`, el despliegue y la comprobación del sitio público siguen pendientes.
- Los 720 textos de A1 a C2 en ocho idiomas se abren con la lectura, la
  consigna y el vocabulario. El índice queda plegado. Se puede elegir solo
  texto, cambiar el tamaño y responder una pregunta a la vez. Se preservan
  el audio disponible, la grabación local, la escritura y el acceso a los PDF.
- La pantalla y la ficha usan los mismos párrafos y 15 ilustraciones por tema.
  Las 80 continuaciones A1 se integran en el relato y en su recuento. Las
  grabaciones parciales se identifican como tales. El evaluador acepta tanto
  las claves booleanas como los identificadores de verdadero y falso.
  Véase [la composición de las fichas](pdf-descargables-estado.md).
- Se ajustó el menú de tableta solo en las páginas de lectura. Las rutas de
  Práctica y la autorización de descargas no cambian. El lote no requiere
  migraciones, servicios externos nuevos ni variables adicionales.
- Verificación local del 16 de diciembre. Pasaron TypeScript, ESLint de los
  módulos, el catálogo, la línea base, 24 pruebas de lectura y la compilación
  de 6.443 páginas. Se cotejaron las 720 rutas principales y 30 adicionales,
  48 recorridos móviles a 320 px y 48 PDF generados. Pasaron cinco pruebas
  de navegador de lectura, con el acceso al PDF simulado en la prueba local.

## Lote local de Improvisación y Herramientas · 16 de diciembre de 2026

- Codex preparó `codex/lote-welearn-20261216` sobre `publish/main@43c33105`.
  Estado `LISTO_PARA_INTEGRAR`. El respaldo local de la base es
  `archive/antes-de-lote-welearn-20261216`.
- Se tomaron los 21 archivos de Improvisación de `56d0fea8`. Las 960 consignas
  abarcan ocho idiomas y seis niveles. Cada reto conserva sus seis palabras y
  su posición en el progreso guardado. Quedan fuera los cambios de registro,
  la migración de Supabase y las correcciones con IA de IELTS y TOEFL.
- El lote incorpora también los selectores de Herramientas y el entrenador
  de ajedrez de `51327cd3`, junto con la consulta manual de presencia de
  `74bcafc4`. Las ramas originales se conservan para consulta.
- La integración local de los tres trabajos comparte el registro de ramas.
  Se actualizaron el mapa del sitio y las rutas de Herramientas y ajedrez.
  No se requieren otras ramas, variables nuevas ni cambios de base de datos.
- El 16 de diciembre pasaron el catálogo, la comparación con la base, TypeScript,
  41 pruebas unitarias y la compilación local de 6.443 páginas. Se verificaron
  los 48 listados y los 960 enlaces de Improvisación. Pasaron 23 pruebas de
  navegador y tres pruebas aisladas de presencia con respuestas simuladas.
  Se comprobaron los enlaces canónicos y el mapa del sitio en 17 rutas.
- Decisión `MERGE` del lote completo. El SHA de producción, el identificador
  de despliegue y las pruebas en el sitio público quedan pendientes.
- La publicación está pendiente de autorización. Antes de integrar, comprobar
  la base de `main`, el consumo y las alertas de Vercel. Tramitar solo este
  lote en un PR y dejar que Git publique una vez al integrar en `main`.

## Consulta manual de actividad en el panel administrativo · 16 de diciembre de 2026

La rama `codex/presencia-manual-20261216` parte de `43c33105`. La tarjeta
«Actividad en el sitio» consulta `/api/admin/presence` al pulsar «Actualizar».
La hora de Bogotá identifica la última medición correcta. La recogida de
actividad de visitantes y la autorización del administrador siguen intactas.
Se verificaron la carga sin consultas, la actualización manual y el reintento
tras un error en móvil y escritorio con respuestas simuladas.

## Herramientas de conjugación y ajedrez · 16 de diciembre de 2026

La rama `codex/herramientas-conjugador-20261216` incorpora los cambios de
Matecraft hasta `7ac5f7c4`. Las tarjetas de Herramientas abren dos selectores
con el diseño de Quizes. Los ocho enlaces por idioma y el acceso al
conjugador general están en el HTML de `/herramientas/conjugador`. Las URL
de las fichas se mantienen. En `/herramientas/ajedrez` cada actividad abre
su propio tablero y se conserva el acceso al entrenador completo.
[Detalle del entrenador](ajedrez-estado.md). Publicación pendiente.

## Principios y estudios en Matecraft · 16 de diciembre de 2026

La rama `codex/ajedrez-estudio-20261216` incorpora el trabajo de
`codex/apertura-interactiva-20261216` sobre la base canónica `43c33105`.
Incluye el bloque de apertura y su continuación en un único recorrido
de 32 ejemplos y 40 ejercicios bilingües. Pasaron las validaciones locales.
La publicación sigue pendiente. Véase [el estado de ajedrez](ajedrez-estado.md).

## Lectura y escucha imprimibles — 10 de diciembre de 2026

- Trabajo `codex/practica-lectura-escucha-unificadas-20261210` sobre `e1e350e`.
  La lectura comparte una presentación en ocho idiomas y seis niveles. Sus
  720 fichas publicadas imprimen el pasaje original seguido de preguntas en
  inglés. Los 480 episodios de escucha ofrecen preguntas y transcripción por
  separado. [Estado de los PDF](pdf-descargables-estado.md)
- El navegador usa la plantilla y el acceso existentes. No se añaden funciones,
  archivos PDF de respaldo, proveedores de traducción en producción ni
  variables de Vercel. Los casos de accesibilidad y el despliegue se registran
  en el PR de integración.

## Unificación transversal de PDF WeLearn — 7 de diciembre de 2026

- Trabajo `codex/pdf-format-unification-20261207`, responsable Codex. Estado
  `EN_VALIDACION`; base privada `0812b29d1`. Falta publicar la rama aprobada
  en `main` de `welearninstitute-cloud/idiomaswl` y verificar `www.idiomaswl.com`.
- Alcance medido desde Git: 3.940 PDF anteriores, todos regenerados o
  recompuestos; 3.941 PDF finales con la hoja de ejercicios portuguesa nueva.
  Los detalles por familia, idioma, origen, bytes y URLs están en
  [`pdf-descargables-estado.md`](pdf-descargables-estado.md).
- La lectura directa del logo en `/api/site-materials` ahora usa una ruta fija:
  el build local confirmó que ya no duplica los 3,48 GiB de `public/` dentro de
  esa función. El rastro de `/api/site-materials` pesa 587,36 MiB y el de
  `/api/exam-materials` 38,22 MiB. La primera excede el límite normal de
  250 MB y requiere Large Functions de Vercel (beta, hasta 5 GB). Antes de
  publicar hay que habilitar `VERCEL_SUPPORT_LARGE_FUNCTIONS=1` para producción.
- Validación local: catálogo, 50/50 PDF de phrasal verbs, contratos de hojas
  de examen, claves, ocho idiomas de relojes, alfabetos, controles de dictado,
  TypeScript y `npm run build` pasaron. El build generó 6.455 rutas estáticas.
- Los accesos y URLs existentes se conservaron. El reglamento y la constancia
  firmada permanecen en la excepción contractual del estándar 2.0.
- Después de comprobar producción y el acceso privado, retirar los despliegues
  viejos del proyecto Vercel `Idiomaswl/idiomaswl`; mantener el deployment
  activo de `main` y el respaldo Git `archive/pdf-format-unification-20261207`.

## Primer lote de fichas WeLearn — 3 de diciembre de 2026

- Trabajo `codex/welearn-pdf-lote-1`, responsable Codex. Estado
  `DESPLEGADO`. Base privada `517ebf458`, integrada hasta `131ba381e`.
  Los [PR #2](https://github.com/welearninstitute-cloud/idiomaswl/pull/2)
  y [PR #3](https://github.com/welearninstitute-cloud/idiomaswl/pull/3)
  llevaron el lote y sus accesos a `main@19bf96615` de la copia pública.
  Sin migraciones, variables ni dependencias nuevas.
- Alcance. IELTS Writing Task 1 y cuadernillo del set 21, TOEFL 1,
  Celpe-Bras 2, la historia *The Grandfather's Ledger*, gramática
  japonesa A1, habla francesa A1, escritura italiana B2 y dictado
  portugués A1. Los cambios compartidos tocan el membrete, el generador
  de hojas de examen y la ruta de materiales protegidos.
  [Estado de los descargables](pdf-descargables-estado.md).
- Validación. Pasaron el catálogo, los contratos de los exámenes y el
  dictado, TypeScript, la compilación completa y la generación de las
  ocho fichas A4. Se verificaron localmente las respuestas de acceso y
  la generación del PDF de números para una sesión autorizada de prueba.
- Producción. El [despliegue de Vercel](https://vercel.com/idiomaswl/idiomaswl/BbCat1MQi4jKDZNsrpcEt6CSQcHH)
  sirve `www.idiomaswl.com`. Se verificaron las ocho rutas, los controles
  de descarga, los dos audios de la historia, el cuadernillo IELTS en su
  URL original y el bloqueo de descargas protegidas sin sesión.
  La rama `archive/pre-welearn-pdf-lote-1-20261203` conserva las bases
  anteriores en los dos repositorios.

## Matecraft: respuesta visual y variedad de mates — 1 de diciembre de 2026

- Trabajo `matecraft-feedback-mates-20261201`, responsable Codex. Estado
  `DESPLEGADO`. El [PR #83](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/83)
  entró en `main@862f94473`; el [PR #86](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/86)
  corrigió la carga tardía en `main@0af0f8b758c3cc510d89d86e8ccfdb98244e9021`.
  Sin migraciones, variables nuevas ni dependencias añadidas.
- Alcance. Animar el rechazo de una pieza y el impacto de una jugada correcta
  tanto en Matecraft como en los retos introductorios de Kids; mostrar la caída
  del rey en jaque mate y respetar movimiento reducido. Aceptar mates legales
  alternativos inmediatos y evitar posiciones y patrones recientes. La carga
  tardía de otra categoría no debe reiniciar una partida en curso.
  [Estado técnico](ajedrez-estado.md).
- Validación local. Pasaron el catálogo protegido, TypeScript, ESLint del
  componente de Kids, la compilación integral, las pruebas de lógica y ocho
  casos E2E en las rutas de Next.js. Chrome, Firefox y WebKit mostraron los
  efectos en ambas rutas a 320 px y no presentaron errores de página ni
  desbordamiento estable a 320, 390, 768 y 1440 px.
- Producción. [Vercel publicó el SHA de `main`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/7XKMfhN6Hy4WPCVTG9vMYTsS3XYF).
  Los ocho casos E2E pasaron en `www.idiomaswl.com`. Chrome, Firefox y WebKit
  resolvieron un mate alternativo mientras terminaba de cargar otra categoría;
  comprobaron la respuesta visual, la Caro-Kann Fantasía y los retos
  introductorios a 320 px, sin errores de página ni desbordamiento horizontal.
  Se verificaron `/kids/ingles-ajedrez` y `/kids/ingles-ajedrez/practica`.

## Revisión de búsqueda de tiempos verbales en los ocho idiomas

- Trabajo `seo-tiempos-ocho-idiomas`, responsable Codex. Estado
  `EN_VALIDACION`. Rama `codex/seo-tiempos-ocho-idiomas`,
  actualizada sobre `origin/main@67b968c65`.
- Alcance. 212 lecciones, 157 explicaciones en español, metadatos por
  página y registro de 204 consultas. Se conservan las URL canónicas,
  las tablas, los diagramas y las láminas.
  [Auditoría](SEO-TIEMPOS-VERBALES.md).

## Conjugación visual de los ocho idiomas — 1 de diciembre de 2026

- Trabajo `conjugacion-visual-ocho-idiomas`, responsable Codex. Estado
  `DESPLEGADO`. Rama `codex/conjugacion-visual-ocho-idiomas`, base
  `origin/main@f55387930`.
- Alcance. 510 lecciones de A1 a C2 con tablas y diagramas en inglés,
  italiano, portugués de Brasil, ruso, japonés y coreano. Las 195 lecciones
  con material propio en francés y alemán conservan su presentación.
  Se mantienen las láminas de cada tema y sus URL canónicas.
- Las 167 lecciones que comparan paradigmas usan modelos del conjugador.
  Las demás muestran estructuras y ejemplos propios de cada tema. El
  prebuild verifica las tablas y la cobertura de las rutas de tiempos.
  Sin migraciones, variables ni dependencias nuevas.
- Validación. Pasaron catálogo, generación de tablas, prebuild, TypeScript,
  ESLint y la compilación de Vercel del mismo commit en vista previa.
- Producción. `main@6e0ff26237567a6746c8dbe30fa59441a2c7e27d`
  y el [despliegue de Vercel](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/95DEDDjFRaDzPBSxzBpkUmnqtNHo)
  verificados. Las 705 lecciones respondieron HTTP 200 con sus tablas o
  material especializado y URL canónica. Chromium y WebKit pasaron las
  muestras a 320 px y en escritorio con y sin JavaScript. Se comprobó la
  lámina italiana, la entrada a su práctica y la ausencia de la guía
  verbal en la lección de artículos de inglés.

## Plusquamperfekt en la lección de narración B2

- Trabajo `plusquamperfekt-b2`, responsable Codex. Estado `DESPLEGADO`.
  Rama `codex/plusquamperfekt-b2`, base `origin/main@327f1c45c`.
- Alcance. Línea de tiempo, conjugación de los auxiliares, diagrama de
  elección y texto en español en la lección existente `erzaehlzeiten-b2`.
  Compartidos. Componentes de gramática alemana y metadatos. Integración
  prevista por fast-forward. Sin migraciones ni variables nuevas.
- Validación. Catálogo, gramática alemana B2–C2, fragmentos SEO,
  TypeScript, prebuild y compilación de Vercel pasaron. Se verificaron
  el HTML sin JavaScript, los metadatos, las seis formas de los auxiliares
  y el recorrido entre la guía visual y la práctica.
- Producción. `main@330472d17b9f1781a6fcd577f28c9fdce7e4edb3` y
  [despliegue de Vercel](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/8cpgguPpgcRUnJKoohhFHZrugoVA).
  La página B2 respondió con la guía, la tabla completa a 320 px y el
  flujo de hatte y war. También pasó la muestra del flujo de Perfekt.

## Orden del Präsens y ejemplos TDMN — 1 de diciembre de 2026

- Trabajo `orden-prasens-tdmn`, responsable Codex. Estado `DESPLEGADO`.
  Rama `codex/orden-prasens-tdmn`, base `origin/main@1beb723e8`.
- Alcance. Diagramas de conjugación, etiquetas del recorrido interactivo
  y ejemplos compartidos con las tablas del Präsens. Integración prevista
  mediante fast-forward. Sin migraciones, variables ni dependencias externas.
- Validación. Catálogo, gramática alemana, fragmentos SEO, TypeScript,
  prebuild y compilación pasaron. Las dos rutas de Präsens se comprobaron
  sin JavaScript y a 320 px. También pasaron las muestras de Präteritum
  y Partizip II.
- Producción. `main@327f1c45c85062c2b9798a588e9b6ce2aade5bbb` y
  [despliegue de Vercel](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/7hZ3jHKiZv1PjtzUbm7aKiwM8tRz) verificados.
  El dominio público muestra el orden 1, 2, 3 y 7, y un ejemplo por
  excepción TDMN. La ruta interactiva y las pruebas de móvil pasaron.

## Diagramas y búsqueda de tiempos verbales — 1 de diciembre de 2026

- Trabajo `mapas-y-seo-verbos`, responsable Codex. Estado `DESPLEGADO`.
  Rama `codex/mapas-y-seo-verbos`, base `origin/main@26aa178b4`.
- Alcance. Diagramas y guías de alemán y revisión de intención de búsqueda
  de las lecciones de tiempos verbales. Compartidos. Componentes de
  gramática y metadatos. Integración prevista mediante fast-forward a
  `main` tras validar. Sin dependencias con otras ramas, migraciones,
  variables nuevas ni activos externos requeridos.
- Validación. Pasaron el catálogo, fragmentos de búsqueda, TypeScript,
  prebuild y compilación. Recorrido local en ocho lecciones de alemán,
  con y sin JavaScript y a 320 px, y muestra de enlaces en los ocho idiomas.
- Producción. `main@1beb723e8d08f215ea715e5a466c706c339328ea`,
  [despliegue de Vercel](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/Ev5Mf5K5qM1Xmeg3CQnpqRvKwD6a).
  El dominio público sirvió las etapas nuevas de Partizip II. Pasó el
  recorrido de las ocho rutas de alemán y de los 26 caminos interactivos.
  [Revisión de búsqueda por idioma](SEO-TIEMPOS-VERBALES.md).

## Revisión visual de Matecraft — 27 de noviembre de 2026

- Trabajo `chess-ui-320px-fix-20261127`, responsable Codex. Estado
  `DESPLEGADO`; rama `codex/chess-ui-320px-fix-20261127`, actualizada sobre
  `origin/main@88f483fbd` e integrada por squash en el
  [PR #80](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/80) como
  `main@61bdfcdde4c7d475209811c55abfa5d6db2b962a`.
- Alcance. Corregir el solapamiento de tarjetas del menú y la estrechez del
  selector de jugadas en teléfonos de 320 px. Hacer estable la altura del
  iframe en WebKit al pasar de mates a una variante de apertura. Se versionó
  la caché del service worker para entregar el diseño nuevo.
- Validación local. Pasaron catálogo de Práctica, TypeScript, el build completo
  y tres pruebas E2E dirigidas, incluidos los controles a 320 px. La ruta
  integrada se recorrió en Chrome, Firefox y WebKit a 320, 390, 768 y 1440 px,
  sin desbordamiento horizontal ni recorte vertical tras estabilizarse el
  contenido. La revisión adicional de tarjetas entre 320 y 390 px pasó en los
  tres motores.
  [Estado técnico](ajedrez-estado.md).
- Producción. [Vercel](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/82yS6QzKv17Tp2kSBhD5dgBa16UF)
  publicó ese commit. La [ruta pública](https://www.idiomaswl.com/kids/ingles-ajedrez/practica)
  sirvió el HTML nuevo. Chrome, Firefox y WebKit pasaron las doce combinaciones
  de ancho y motor, con menú, tablero y variante Fantasía de la Caro-Kann sin
  desbordamiento horizontal ni recorte vertical. Android Chrome y WebKit móvil
  permitieron jugar `1...c6` con toque a 320 px; no hubo errores de página.

## La hora en los ocho idiomas de gramática A1 — 26 y 27 de noviembre de 2026

- Estado `DESPLEGADO`. El [PR #67](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/67) se integró en [`main@f62a67464`](https://github.com/idiomaswlduartekorzh/idiomaswl/commit/f62a674641fd1710e78fc57d7d4c690eeaecbe9a). Desde Práctica se llega a [La hora en ocho idiomas](https://www.idiomaswl.com/practica/la-hora). Cada colección A1 enlaza a su taller y la de alemán conserva [su lección de la hora](https://www.idiomaswl.com/practica/aleman/a1/gramatica/uhrzeit).
- Inglés, francés, italiano, portugués de Brasil, coreano, japonés y ruso tienen ejemplos y explicaciones propios. Los ocho talleres incluyen seis relojes seleccionables, una lámina, conversaciones bilingües en tres escenas y práctica en seis niveles. Coreano, japonés y ruso añaden una lectura en letras latinas.
- Las guías, los cuadernos y las soluciones usan los mismos ejemplos que la web. Se añadieron 21 PDF a los tres de alemán. Se revisaron los caracteres, las manecillas y la paginación de las siete series nuevas.
- Las respuestas escritas se comprueban por hora y contexto. En alemán se admiten «Um drei.» y «Es ist zehn Minuten nach fünf.» donde corresponden. El último nivel comprueba la hora indicada en cada situación.
- El recorrido local de Chromium completó los 48 niveles, con 328 respuestas modelo y un segundo intento con horas erróneas en el nivel final de cada idioma. WebKit verificó el selector y el avance de la primera pregunta en los ocho talleres.
- El 27 de noviembre se preparó la integración desde `main@e238a3395`. El control de producción comprueba el índice público y las ocho lecciones, y conserva la auditoría de relojes en el proceso de compilación.
- Vercel publicó el commit de `main` en [`dpl_2ZsB6g2u9pg1NhriwYyNpEJyTvms`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/2ZsB6g2u9pg1NhriwYyNpEJyTvms), entorno `Production`. El índice y las ocho lecciones respondieron HTTP 200 con el contenido y la URL canónica esperados en `www.idiomaswl.com`.
- Desde Práctica, en sesiones anónimas de WebKit móvil y Chromium de escritorio, se abrieron las ocho lecciones, se cambió la hora y se avanzó hasta la segunda pregunta de cada una. También se comprobaron las entradas de los ocho índices A1, las láminas en seis anchos de pantalla y la redirección al registro de dos descargas protegidas.
- La prueba de producción pasó con 65 rutas y 17 audios. También respondieron correctamente el blog, el acceso a la cuenta y la lección alemana de los verbos modales.

## La hora en alemán A1 — actualización del 25 de noviembre de 2026

- La rama `codex/german-time-clocks-20261119` parte de la lección auditada en `3a6e2a38d`. La revisión visual incorpora `main@c4e8e2c79`. El 25 de noviembre estaba en `EN_VALIDACION`.
- Codex respaldó la entrega `c2e44c867` en GitHub. El [PR #67](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/67) se abrió en borrador para revisar la calificación antes de la integración.
- La lección 21 incluye seis relojes explicados, 41 ejercicios en seis niveles, una infografía y tres PDF (guía, cuaderno y soluciones). Veinte ejercicios muestran un reloj de agujas.
- La validación original pasó el catálogo, los controles editoriales y de SEO, TypeScript y la compilación de producción. Se comprobaron la lección y su infografía en móvil y escritorio, el paso entre niveles y la representación de los tres PDF.
- El 25 de noviembre pasaron la comparación con la línea base de producción, el catálogo (486 temas), el control de gramática alemana y TypeScript. La compilación terminó al segundo intento tras un aviso de seguridad de Next.js 16.4.3. El índice de gramática A1, la lección y la infografía con sus seis relojes respondieron HTTP 200 en local.
- La auditoría local del 19 de noviembre recorrió los seis niveles. Las soluciones modelo obtuvieron 41/41. En el nivel 6, cuatro respuestas que omitían la hora o indicaban otra también recibieron 4/4. Los niveles 4 y 5 rechazaron respuestas válidas como «Um drei.» y «Es ist zehn Minuten nach fünf.».
- Tras revisar las capturas del propietario, la lección presenta seis horas seleccionables, tres conversaciones ilustradas con traducción y una comparación entre las 2:30 y las 3:30. Los rótulos de la lámina comparten alineación y las secciones se abren desde un índice en español. La guía impresa incorpora las mismas escenas y ejemplos. Se corrigieron «um ocho» y las cruces junto a frases correctas.
- El recorrido en navegador pasó a 320, 390, 768, 1020 y 1440 píxeles. Se probaron el selector con teclado y con JavaScript desactivado, el modo oscuro, los tres diálogos, la primera actividad y los 18 rótulos de la lámina. La guía de nueve páginas se renderizó para revisar los ejemplos impresos.
- La revisión visual se entregó en el mismo borrador. La ampliación del 26 de noviembre recoge el ajuste de calificación detectado el 19.

## Dilemas de Speaking en los ocho idiomas — 26 de noviembre de 2026

- Estado `DESPLEGADO`. Francés, alemán, italiano, portugués de Brasil, ruso,
  japonés y coreano tienen 20 dilemas por nivel de A1 a C2. Las 840 fichas nuevas
  suman 960 con el catálogo de inglés. Cada ficha tiene cuatro tarjetas de
  vocabulario con ejemplos y tres respuestas modelo independientes.
- La vista previa `dpl_BPgk2gMRyJgKqjyHadZcVrjpc94Y` pasó TypeScript y la
  compilación de Vercel. En esa vista se verificó un catálogo y una ficha de
  cada idioma nuevo. Los controles locales de Práctica, Improvisa, Habla
  acompañada, la línea base y ESLint también pasaron.
- Vercel publicó `main@de87af02a0ea63247eb8fdfacabeee6c992caff6` en
  `dpl_J4cMyiw48Epem3gmMzTJTnwKkz5g` (`READY`). En el dominio público se
  recorrieron los 42 catálogos y las 840 fichas, con pruebas de teclado de los
  tres desplegables en una ficha por catálogo. Pasaron las 120 rutas de inglés
  y el smoke de producción de 56 rutas y 17 audios.

## Dilemas de Speaking en inglés A1–C2 — 26 de noviembre de 2026

- Estado `DESPLEGADO`. Los seis niveles de inglés tienen 20 dilemas cada uno.
  Se añadieron 100 fichas para A1, A2, B1, B2 y C2. El catálogo C1 y su piloto
  conservan sus URL. La duración sugerida y la tarea oral cambian con el nivel.
  Las glosas de A1 y A2 aparecen en español y los ejemplos en inglés.
- Los controles verificaron 120 fichas, 1.920 entradas con ejemplos, 360 modelos
  distintos y tres posturas por dilema. Pasaron TypeScript, ESLint y los controles
  de Práctica, Improvisa y Habla acompañada.
- Vercel publicó `main@26aa55a02a7e56f259d7fd9781354a30db3fcf92` en
  `dpl_FoS1UNmC7FXJkdB7HtgH5nUXV2bj` (`READY`). El dominio público sirvió las
  120 fichas. El recorrido de móvil verificó los tres modelos por separado en
  cada nivel. La prueba de producción pasó con 49 rutas y 17 audios.

## Speaking C1 y piloto de dilemas — 26 de noviembre de 2026

- Estado `DESPLEGADO`. La tarjeta Speaking del nivel C1 de inglés abre dos
  ejercicios. Improvisation enlaza al banco existente de 20 preguntas y
  Speaking Dilemmas abre un debate sobre mérito académico e impacto profesional
  con cuatro tarjetas de vocabulario y un modelo de respuesta oral.
- Pasaron los catálogos de Práctica e Improvisa, ESLint de las rutas editadas,
  la línea base y TypeScript en GitHub Actions, y la compilación de Vercel.
  El recorrido público pasó en escritorio y móvil, incluida la selección
  con teclado, la apertura del modelo y el acceso al banco de improvisación.
- Vercel publicó `main@e9b1029bada447b5159a5d7cf4f7e5549ad60b8c` en
  `dpl_J6i2znWGnh3Vd4eU2x3Qb7bXipyU` (`READY`). Verificados
  [Speaking C1](https://www.idiomaswl.com/practica/ingles/c1/habla) y
  [el dilema](https://www.idiomaswl.com/practica/ingles/c1/habla/dilemas).
  La prueba de producción pasó con 49 rutas y 17 audios.

- Revisión del dilema. Los candidatos son estudiantes de último año y el
  impacto ocurre durante una práctica supervisada. Las 16 expresiones tienen un
  ejemplo debajo de la definición. Vercel publicó
  `main@402ea98393ef4fdf963aba4d91c19b7dfdc53017` en
  `dpl_9bpBbX8iBPiQ38QSaa6Q9gb87eDm` (`READY`). El recorrido público verificó
  el nuevo caso, los ejemplos, su contraste en modo claro y oscuro y el modelo
  en escritorio y móvil.

- Segunda revisión. La pregunta compara el desempeño académico durante la
  carrera con el desempeño en las prácticas del último semestre. Cada postura
  tiene un modelo desplegable que usa el vocabulario de las tarjetas. Vercel
  publicó `main@49b98f5c7d5dc00781df949b0e34bac34b1c6802` en
  `dpl_ECmZpbekC6rrXkEaxhpi4RKV39sP` (`READY`). Pasaron la compilación y el
  recorrido público en escritorio y móvil, incluida la apertura y el cierre
  independiente de los dos modelos.

- Modelo de postura intermedia. Explica qué evidencia inclinaría la decisión
  hacia A o B y cómo resolver un empate, con expresiones de las cuatro tarjetas.
  Vercel publicó `main@b7975368cd933997b203ee5544cf07e70ac443fb` en
  `dpl_EwpMfMJVojRKLDJxMdCaGs63618F` (`READY`). Los tres modelos se abrieron
  por separado con ratón y teclado en el sitio público. Pasaron el recorrido
  en escritorio y móvil y la prueba de producción de 49 rutas y 17 audios.

- Colección de 20 dilemas C1. La tarjeta Speaking Dilemmas abre
  [el catálogo](https://www.idiomaswl.com/practica/ingles/c1/habla/dilemas/temas).
  El piloto conserva su URL y las 19 fichas nuevas comparten su formato. Se
  verificaron 320 ejemplos y 60 modelos distintos con lenguaje de las cuatro
  tarjetas. Vercel publicó `main@54ca1b979f85fc34b4b987dc2eecffd6bd6af69b` en
  `dpl_6ZuFdWykHM6WmLmmntKdF4BpTP5E` (`READY`). Pasaron TypeScript, la
  compilación completa, las 20 fichas públicas, la navegación móvil y la
  prueba de producción de 49 rutas y 17 audios.

## Matecraft en Herramientas y página comercial de ajedrez en español — 26 de noviembre de 2026

- Trabajo `chess-tools-spanish-seo-20261126`, responsable Codex. Estado `DESPLEGADO`.
  Rama `codex/chess-tools-spanish-seo-20261126@b255f65b`, base `origin/main@43297ba2`.
  Integrada por squash en el [PR #74](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/74).
- Alcance. Añadir acceso directo a Matecraft en `/herramientas` y restaurar el
  español en la página comercial `/kids/ingles-ajedrez`, incluida su
  demostración y los metadatos de búsqueda y redes. La práctica
  `/kids/ingles-ajedrez/practica` conserva su interfaz en inglés.
- Archivos compartidos. Navegación, accesibilidad, WhatsApp y componentes de
  Kids. Sin dependencias nuevas ni cambios en la aplicación de práctica.
- Validación. Pasaron la línea base, el catálogo de Práctica, la navegación,
  los controles de SEO, TypeScript y la compilación de producción.
  [Content integrity](https://github.com/idiomaswlduartekorzh/idiomaswl/actions/runs/45913871808).
- Producción. Vercel publicó `main@38a9d5ce026fa71b18550338d4478a726240a91d`.
  Las tres rutas respondieron HTTP 200. Chrome y WebKit táctil abrieron la
  práctica en inglés desde Herramientas y volvieron a la página comercial en
  español. Se comprobó el título y la descripción comerciales en español, el
  locale `es_CO` y la URL canónica en el sitemap. Pasaron las 49 rutas y los
  17 audios de la prueba pública del sitio.
  [Despliegue de Vercel](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/14bGdo3H5XCYFnPfisruDKrDPPRu).

## Ajedrez Kids y Matecraft en inglés — 25 de noviembre de 2026

- Trabajo `chess-kids-english-20261125`, responsable Codex. Estado `DESPLEGADO`.
  Rama `codex/chess-kids-english-20261125@1cfc747e`, base `origin/main@c4e8e2c7`.
  Integrada por squash en el [PR #68](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/68).
- Alcance. Traducir la página de Ajedrez Kids, su demostración interactiva y la
  práctica de Matecraft, incluidos los mensajes que aparecen durante un puzzle.
  Rutas `/kids/ingles-ajedrez` y `/kids/ingles-ajedrez/practica`.
- Archivos compartidos. Navegación, enlace de salto, botón flotante de WhatsApp
  y componentes de Kids, con inglés limitado a las rutas de ajedrez. Sin
  migraciones, variables, dependencias nuevas ni cambios al banco de posiciones.
- Validación. [Content integrity](https://github.com/idiomaswlduartekorzh/idiomaswl/actions/runs/45729521068)
  pasó la línea base, el catálogo, TypeScript y la compilación completa. Chrome
  de escritorio y WebKit táctil verificaron la carga, las pistas, las capturas,
  el mate en uno y en dos y la recuperación del progreso.
- Producción. `main@612425dcb63c67e278f0e923f64a6c38046f936b` en el
  [despliegue de Vercel](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/GE69G2duKASPfYRkCHV1VxG46V3p)
  con estado exitoso y comprobado en `www.idiomaswl.com`. Ambas páginas
  respondieron HTTP 200 y el recorrido inglés pasó en Chrome y WebKit móvil.
  Una sesión abierta con la versión en español conservó su puzzle resuelto
  tras recargar en inglés y actualizar su caché. La prueba pública del sitio
  pasó las 49 rutas y los 17 audios protegidos.

## Biblioteca interna de libros — 25 de noviembre de 2026

- Trabajo `admin-books-italiano-a1-20261125`, responsable Codex. Rama
  `codex/admin-books-italiano-a1`, creada desde `origin/main@c4e8e2c79`.
  Estado: `DESPLEGADO` mediante [PR #69](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/69),
  integrado por squash en `main@0ce3274a04ced02af01d096da30234f5c9ad5bdf`.
- El menú lateral del centro operativo añade **Libros**. Su primera ficha guarda
  *Progetto Italiano A1* con portada propia, PDF del estudiante (272 páginas),
  PDF con soluciones (372 páginas) y fuente editable. Los tres archivos están en
  Drive privado; no se añadieron PDF grandes al repositorio ni al directorio
  público del sitio. [Registro y permisos](admin-books.md).
- Pasaron TypeScript, ESLint del panel, `check:practica-catalog`,
  `check:site-navigation`, `check:production-baseline`,
  `check:admin-exam-copy` y el build completo de 5.368 páginas. Los controles de
  GitHub y la vista previa de Vercel del PR también pasaron. El despliegue de
  producción del commit integrado terminó con éxito en
  [Vercel](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/9z7USTFm9TGACsLDTgw7yUdrzP44).
  La portada pública respondió 200 y su SHA-256 coincidió con el archivo local;
  `/dashboard/admin` redirigió a `/login` sin sesión. Sin migraciones, variables
  nuevas ni cambios de acceso del panel. Next 16.4.3 mostró un aviso de
  actualización de seguridad; requiere una actualización específica.
- La aprobación del libro para venta sigue pendiente de lectura final del autor
  y prueba física de imprenta. Integrar la biblioteca no cambia ese estado.

### Portugués A1 — 26 de noviembre de 2026

- Estado `DESPLEGADO`. El [PR #72](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/72)
  añadió la segunda ficha de **Libros** y se integró por squash como
  `main@ab241cd449b71454045ddf968106048bf659dc9f`.
- La ficha enlaza desde el panel privado al PDF del estudiante (205 páginas),
  la edición del profesor con soluciones (260 páginas) y la fuente editable.
  Los tres archivos siguen en Drive privado con los permisos del equipo.
  [Registro y permisos](admin-books.md).
- La auditoría de las dos ediciones y el harness de 20 capítulos y cuatro
  repasos pasaron. La rama pasó catálogo, TypeScript, ESLint del panel y build
  completo de 5.497 páginas; los tres controles del PR terminaron en verde.
- [Vercel](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/Bb6bHE8gZ5U5DhosptDyJE5Q2EWe)
  publicó ese commit. La [portada](https://www.idiomaswl.com/images/books/welearn-portugues-a1.png)
  respondió HTTP 200 y su SHA-256 coincidió con el archivo versionado:
  `4ca8b2ec73bcd98f01293706a81f62a4987f8cbe293faf459a52475493c3d792`.
  `/dashboard/admin` redirigió a `/login` sin sesión. No se inspeccionó la
  vista autenticada porque el navegador de este equipo no estaba disponible.
  La lectura final del autor y la prueba física de imprenta siguen pendientes.

### Alemán A1 — 27 de noviembre de 2026

- Trabajo `admin-books-german-a1-20261127`, responsable Codex. Estado
  `DESPLEGADO`; rama `codex/admin-books-german-a1-20261127`, creada desde
  `origin/main@e238a3395` y actualizada hasta `origin/main@038ac7375`.
  El [PR #78](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/78)
  se integró por squash en
  [`main@88f483fbd`](https://github.com/idiomaswlduartekorzh/idiomaswl/commit/88f483fbd435213483b253389114185827f2da23).
- La tercera ficha de **Libros** enlaza el PDF del estudiante de 203 páginas,
  dos partes de la edición docente que juntas conservan las 260 páginas y la
  fuente editable. Las cuatro piezas están en Drive privado con permisos del
  equipo. La parte docente con soluciones no se ofrece a estudiantes.
- La comprobación local cotejó tamaño A4, texto, flujos de contenido y enlaces
  externos con los originales; inspeccionó la portada y dos páginas docentes.
  Pasaron el catálogo de práctica, TypeScript, ESLint del panel y la compilación
  completa local. Los cuatro controles del PR, incluidos CI y preview de
  Vercel, terminaron en verde.
- [Vercel](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/3XKEhqrKBCsqCnaeaxG8fpn1h2cb)
  publicó el commit. La [portada](https://www.idiomaswl.com/images/books/welearn-aleman-a1.png)
  respondió HTTP 200 y su SHA-256 coincidió con el archivo versionado:
  `dd1a84de7225d541b919f6badc3d550accd2d0cac5ffdf64852ec4d57a26654e`.
  `/dashboard/admin` redirigió a `/login` sin sesión. No se inspeccionó la vista
  autenticada porque el navegador de este equipo no tenía una sesión activa.
  La distribución a una cohorte matriculada no forma parte de esta biblioteca
  editorial interna. [Registro y permisos](admin-books.md).

## Práctica de ajedrez: mates, tácticas y aperturas — 25 de noviembre de 2026

- Trabajo `ajedrez-mates-tacticas-aperturas-20261125`, responsable Codex. Estado
  `DESPLEGADO`; rama `codex/ajedrez-mates-tacticas-aperturas-20261125@445f401aa`,
  creada desde `origin/main@5793e1f24` y actualizada hasta
  `origin/main@ab241cd44`. Integrada por squash en el
  [PR #73](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/73) como
  `main@25873b981e5cdda924faac71ed3407ac7a4215ff`.
- Alcance: menú funcional de mates, tácticas, aperturas y finales; siete líneas
  guiadas de la Italiana con blancas y ocho de la Caro-Kann con negras; respuesta
  rival automática, explicación por jugada, selector accesible de movimientos y
  recursos del tablero servidos desde el propio sitio. La interfaz y las
  explicaciones mantienen el inglés incorporado en `main`. Sin migraciones ni secretos.
- Validación local: 15 líneas legales con chess.js; recorrido completo de una
  línea de cada apertura y un mate en Chrome, Firefox y WebKit; arrastre de una
  pieza y resaltado de jugadas en los tres motores; progreso tras recarga y
  ancho móvil de 390 px. Pasaron la prueba E2E dirigida, el catálogo protegido,
  TypeScript y el build completo de Next.js 16.4.5, después
  de reconciliar la rama con `main`. La actualización puntual de Next.js evita
  el bloqueo de CI por la [alerta corregida en 16.4.5](https://github.com/advisories/GHSA-mfr8-8qww-v76h).
  [Estado técnico](ajedrez-estado.md).
- Producción: Vercel marcó exitoso el
  [despliegue de `main@25873b981`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/ATT3rb1prK6wRfdvi2h9kZApzmpq).
  La [práctica pública](https://www.idiomaswl.com/kids/ingles-ajedrez/practica)
  sirvió el menú nuevo y la atribución de las piezas. En Chrome, Firefox y
  WebKit se completaron una línea Italiana, una Caro-Kann y un mate; el progreso
  persistió tras recargar y no hubo errores de página ni desbordamiento móvil.
  La ruta integrada de Next.js respondió HTTP 200 en los tres motores.

### Gambitos por nivel — 1 de diciembre de 2026

- Trabajo `matecraft-gambit-training-20261201`, responsable Codex; rama
  `codex/matecraft-gambit-training-20261201`, nacida de `main@e61ff5168`.
  Integrada en `main@517ebf458` mediante el PR #89. Publicación en pausa
  por instrucción del usuario.
- Alcance: quinto modo con nueve familias y 20 variantes guiadas, tres niveles,
  blancas y negras, progreso independiente y notas que distinguen el ataque
  Fried Liver y los nombres Portsmouth/Smirnov/Ígor y Leonhardt/Lionheart.
  Sin migraciones, variables de entorno ni dependencias nuevas.
- Validación local: legalidad de las 20 líneas, recorrido completo de todas en
  Chrome, nueve E2E de ajedrez y revisión de 320, 390, 768 y 1440 px en Chrome,
  Firefox y WebKit. [Estado técnico](ajedrez-estado.md).
- El 2 de diciembre se corrigieron pistas en la rama local
  `codex/matecraft-local-review`. Pasaron las seis pruebas de ajedrez y se
  completaron en Chrome móvil el Gambito de Dama rehusado y el Leonhardt
  con las pistas actualizadas.
- El 3 de diciembre, la misma rama local incorporó un explorador por respuesta
  rival, 44 líneas de Italiana y Caro-Kann con flechas y riesgos, y una muestra
  pública con importación opcional de recuentos personales. Pasaron 10 pruebas
  de navegador en Chrome, siete pruebas de lógica y el catálogo protegido.
  El recorrido de la Italiana también se probó en Safari. Publicación
  autorizada desde la rama `codex/matecraft-aperturas-produccion-20261203`
  sobre `main@7f83da7bd` de la copia pública de despliegue, siguiendo el
  flujo de los PR #2 y #3. Estado `EN_VALIDACION`.
  [Estado técnico](ajedrez-estado.md).

## Preparación con tutor desde Exámenes — 24 de noviembre de 2026

- Trabajo `preparacion-tutor-examenes-20261124`, responsable Codex. Estado `DESPLEGADO`.
  Rama `codex/preparacion-tutor-examenes-20261124@736ef4dd`, base `origin/main@1bcec454`.
  Integración por squash del [PR #65](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/65).
- Alcance. El catálogo enlaza las ofertas de IELTS, TOEFL e ICFES Inglés. Cambridge
  B2 First incorpora una consulta específica después de los simulacros. Goethe,
  CILS/CELI y Celpe-Bras enlazan los apartados existentes de preparación. Seis
  archivos de rutas y estilos. Sin migraciones, variables ni dependencias entre ramas.
- [Content integrity #666](https://github.com/idiomaswlduartekorzh/idiomaswl/actions/runs/45516586988)
  pasó catálogo, línea base, TypeScript y compilación completa. Pasaron 45 pruebas
  de ICFES y los recorridos en modo claro y oscuro a 390 y 1440 px en la vista previa.
- Producción. `main@5f7ab61429ef1f4251404bfc9d0dc3ce6f9a0a4f` en
  `dpl_2A35N647EZqSNhFZTHeKhDVP5EWz` (`READY`, alias `www.idiomaswl.com`).
  Las 25 rutas de comprobación respondieron 200. Se compararon los metadatos,
  datos estructurados, accesos de práctica de las diez fichas y el sitemap de
  3.839 URLs. El smoke oficial verificó 49 rutas y 17 audios en producción.

## Inglés presencial y francés en Bucaramanga — 24 de noviembre de 2026

- Trabajo `seo-ingles-frances-20261124`, responsable Codex. Estado `DESPLEGADO`.
  Rama `codex/seo-ingles-frances-20261124@11aa3d8b`, base `origin/main@4237f681`.
  Integración por squash del [PR #63](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/63).
- Alcance. Horarios y planes de inglés presencial, tres enlaces del blog local,
  consulta de francés, práctica A1 y FAQ de precios. Los enlaces existentes de
  IELTS y TOEFL indican preparación con tutor. Cinco archivos de rutas y estilos.
  Datos de sede fuera del alcance. Sin migraciones, variables ni dependencias entre ramas.
- Validación del 24 de noviembre. [Content integrity #662](https://github.com/idiomaswlduartekorzh/idiomaswl/actions/runs/45500974077)
  pasó línea base, catálogo, TypeScript y compilación completa. Los botones y destinos
  pasaron a 390 y 1440 px en la vista previa y en el sitio público.
- Producción. `main@ed5db4926335eb3a76195ab736279c16f16e1b2e`, deployment
  `dpl_EMjW9funnD5iQowSVxQnSsEzUp2Z` en estado `READY` con `www.idiomaswl.com`.
  El smoke oficial verificó 49 rutas y 17 audios. Otras 17 páginas se compararon
  con la captura previa para comprobar títulos, H1, canónicas, robots y datos
  de sede. Las cinco páginas editadas están en el sitemap de 3.839 URLs.
- La prueba adicional de gramática espera 24 plantillas y encuentra las 48
  ya presentes en la base. Las entradas de esa prueba coinciden con la base.

## Agenda de clases, pagos y correo — 24 de noviembre de 2026

- Agenda y pagos desplegados desde `main@8216abf2` en
  `dpl_nRqxye67fBneBVx9LEExCFqWMec7`. Se verificaron el menú, Agenda y Pagos
  con una sesión de propietario y la redirección sin sesión.
- Google Calendar API está activa. Las variables de la agenda privada están
  cifradas en Vercel para producción. Se verificaron creación, lectura,
  resincronización sin duplicados y cancelación de un evento privado en Google
  desde el código de la rama. El panel desplegado mostró la sincronización activa.
- Cloudflare Email Routing entrega `info@idiomaswl.com` a la bandeja de WeLearn.
  Se confirmó la recepción con un mensaje de prueba. El propietario eligió
  mantener su Gmail como acceso principal de Workspace. Sigue pendiente el
  envío con remitente institucional.
- La migración `20261124161345_admin_agenda_and_recorded_payments.sql` se aplicó
  en Supabase de producción. Se comprobaron los permisos y la consulta del
  registro de pagos en línea. Se importaron los movimientos validados de Numbers
  y se comprobó que el historial solo aparezca en el acceso de propietario.
- Las métricas mensuales de Pagos se verificaron en producción desde `main@1b18ad1b`
  en `dpl_E4jxbDyaTMGbkR5UiNpKYYM679no`. Incluyen filtro por origen y Excel.
- `codex/revision-pagos-numbers` agrega una bandeja de propietario para los
  movimientos de Numbers pendientes de cotejar. La confirmación conserva la
  celda original y contabiliza con la fecha efectiva del comprobante.
  [Guía de operación](admin-operations.md).

## Reading B2–C2 multilingüe — 12 de noviembre de 2026

- Rama: `codex/reading-b2-c2-pilot-20261110`, actualizada contra `origin/main` antes de la auditoría. Estado: `EN_VALIDACION`; **no integrada ni desplegada**.
- Inventario: 480/480 borradores (20 por nivel B2/C1/C2 e idioma en ocho lenguas), 2.880 preguntas. El guardián de cantidad, variedad y longitud mínima pasa en las 24 combinaciones; la distribución de extensión de las respuestas falla en 16. Tras una corrección editorial, en 19 lecturas la respuesta correcta es la única más larga en las seis preguntas.
- Las 480 fichas carecen de revisión lingüística, pedagógica y nivelación independiente aprobadas. La guía de lectura impide publicarlas como `published` o indexables sin esas evaluaciones reales.
- Auditoría y plan de salida: [`reading-advanced-quality-audit-2026-11-12.md`](reading-advanced-quality-audit-2026-11-12.md). El guardián de escala fue reforzado para detectar la pista de longitud por lectura. Pendiente corregir opciones con criterio semántico, recibir revisores competentes, pasar todos los controles y build, integrar en `main` y verificar el deployment de Vercel.
- Actualización del 13 de noviembre: se corrigieron fechas de revisión y comprobaciones declaradas prematuramente en los 480 borradores; el validador exige datos reales para publicar. Una segunda lectura asistida de 24 combinaciones confirmó tres fallos de clave, opciones o texto, corregidos en su fuente. Continúan pendientes el sesgo de longitud en 16 combinaciones y la revisión humana completa. La rama sigue `EN_VALIDACION`.

## Visibilidad local de clases por idioma — 11 de noviembre de 2026

- Trabajo: `seo-local-idiomas-20261111`; responsable: Codex.
- Rama: `codex/seo-local-idiomas-20261111`, integrada mediante PR #56 desde
  `origin/main@95e9e9bb`. Estado: `DESPLEGADO`.
- Alcance: hero de `/clases-de-frances`, `/clases-de-italiano`,
  `/clases-de-portugues`, `/clases-de-aleman`, `/clases-de-japones`,
  `/clases-de-coreano` y `/clases-de-ruso`; generador e
  índice de gramática que bloqueaban el build de `main` antes de compilar.
  Archivos compartidos: `scripts/build-reading-grammar-index.mjs` y
  `src/data/reading/grammar-index.json`. Sin migraciones ni variables nuevas.
- Search Console, datos completos hasta el 9 de noviembre: las consultas con
  «bucaramanga» tuvieron 164 impresiones, 1 clic y posición media 17,5 en
  28 días; en tres meses, 567 impresiones, 5 clics y posición 21,1. La URL de
  francés está indexada, admite rastreo y usa la canónica esperada.
  Estas cifras muestran visibilidad local débil antes de la actualización
  principal de Google iniciada el 10 de noviembre; no prueban una caída causada
  por ella.
- Perfil de Empresa verificado: se añadieron los servicios de francés, inglés,
  portugués, alemán y japonés, y servicios personalizados de italiano, coreano
  y ruso. Google los dejó pendientes de revisión; su publicación y efecto en
  posicionamiento siguen sin confirmar.
- Validación local: `check:practica-catalog`, `check:landings-locales`,
  `check:seo-foundation`, `check:seo-snippets`, `check:reading-content` y
  TypeScript global pasaron. Next compiló y verificó tipos; el build local se
  detuvo en prerender por falta de espacio en disco (`ENOSPC`). El build completo
  pasó en GitHub Actions para el commit final de la rama `41b8225e`. Las siete
  rutas se revisaron en navegador y en la vista previa de Vercel.
- Integración: squash del PR #56 en `main@fb2989af2622cb3081fe29edf8eac75a275eeaec`.
  Vercel publicó ese SHA desde `main` en
  `dpl_4BSyKTsY9WevW66M63Qb8vR1SBqg` (`READY`, Production, alias
  `www.idiomaswl.com`). Smoke: HTTP 200 y H1 esperado en las siete rutas
  comerciales y en `/clases-de-ingles-bucaramanga`; las siete páginas nuevas
  conservaron canónica propia y `index, follow`. Home, `/practica`,
  `/precios`, `/blog`, `/robots.txt` y `/sitemap.xml` respondieron 200.
  `/dashboard` mostró el acceso sin exponer datos privados.
- Search Console: `/clases-de-frances` sigue indexada. El sitemap enviado tuvo
  estado correcto y última lectura el 10 de noviembre. La solicitud manual de
  reindexación falló por un error de conexión con reCAPTCHA; no se cuenta como
  enviada. El objetivo es mejorar relevancia y claridad local; no hay garantía
  de una posición concreta en Google.

## Escritura laboral B2–C2 multilingüe — 11 de noviembre de 2026

Rama `codex/writing-b2-workplace-preview-20261110`, integrada mediante
[PR #57](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/57) en
`main@d4c956a5bc7d33a08a4d50a5f8b087558749c5e4`.
Estado: `DESPLEGADO`. Vercel publicó ese SHA desde `main` en
`dpl_Ddf65kmigogECTtsLEPdwQGqCnDa` (`READY`, Production, alias
`www.idiomaswl.com`).
El propietario aprobó el preview de tres casos B2 inglés y pidió que **todo el
recorrido visible esté en el idioma estudiado**. Hay 20 casos jugables en cada
nivel B2, C1 y C2 de inglés, francés, alemán, italiano, portugués, ruso, japonés
y coreano: 480 casos y 24 rutas. El harness exige cuatro casos por cada una de
cinco áreas, evidencia referenciada y claves variadas. Las rutas ya se enlazan
desde los niveles B2–C2 y se incluyen en el sitemap; se retiró el `noindex`
temporal de preview.

Pasaron el harness de los 480 casos, las 13 pruebas de sus reglas, el catálogo
protegido, ESLint, TypeScript global con 4 GB de heap y toda la batería `prebuild`.
El guardián comprueba las 24 rutas, enlaces desde hubs, sitemap, metadatos e
imágenes OG nativas. Tres informes enumeran y documentan la lectura completa de
los 480 casos; se cruzaron independientemente otros 157 que habían sido revisados
por su autor. Se corrigieron cronología, evidencia, registro, originalidad,
traducción de cifras y promesas no respaldadas. Los nueve pares semejantes entre
japonés/coreano C1 quedan registrados como riesgo de repetición para estudiantes
multilingües; cada banco mantiene variedad interna. Se recorrieron en navegador
inglés B2–C2, francés B2, alemán B2 y japonés B2, además del foco y ancho móvil.

El primer build local con Webpack agotó el límite de 2 GB de Node. Un segundo
intento con 4 GB se detuvo durante la optimización para preservar espacio en
el portátil. El build completo pasó en GitHub Actions y la vista previa remota
de Vercel compiló el commit final `eebda811`. El smoke remoto pasó 72/72:
GET/HEAD de las 24 rutas de escritura y GET de los 24 hubs. Detectó que
italiano B2 usaba una página especial y carecía del enlace a escritura; se
corrigió y se volvió a comprobar antes de integrar. Los workflows de GitHub
Actions `baseline-and-types` y `production-build` pasaron en el SHA integrado.
En el dominio público pasaron 72/72 comprobaciones de rutas y 24/24 entradas
del sitemap. El smoke general de producción, ampliado con las 24 rutas nuevas,
pasó 49/49 rutas y 17/17 audios. El fallo previo de
`check:reading-grammar-index` provenía de dos
auxiliares existentes de inglés A1/A2; se distinguieron de las lecciones y se
actualizó el índice, sin reducir los controles de temas. Contrato y estado:
[`writing-workplace-agent-harness.md`](writing-workplace-agent-harness.md).

## IELTS Academic Set 1 gratuito y Writing OpenAI — 31 de octubre de 2026

Rama `codex/aleman-a1-ai-feedback`, actualizada desde `origin/main@e6c9a1448`.
Estado: `PRUEBA_LOCAL`, sin integración, PR ni despliegue. El acceso gratuito sin
cuenta y la revisión opcional de Writing solo se habilitan en desarrollo local;
producción permanece cerrada. El estudiante entrega nombre y correo, sin
WhatsApp, y la cuota de OpenAI usa el limitador duradero de Supabase. Alcance,
pruebas y decisiones pendientes: [`ielts-mock1-openai-local.md`](ielts-mock1-openai-local.md).

## Separación de intención comercial de inglés — 31 de octubre de 2026

Rama `codex/english-commercial-seo-20261031`, creada desde `origin/main@a6463926`
y actualizada contra el mismo `main` antes de integrar. Estado:
`LISTO_PARA_INTEGRAR`, pendiente de acceso de escritura al repositorio canónico,
PR, CI, deployment de Vercel y smoke productivo. No se declara desplegada.

`/clases-de-ingles` se concentra en clases de inglés general online para
conversación, trabajo, estudio y viajes. `/clases-de-ingles-bucaramanga` conserva
la intención local y dirige a rutas específicas de examen. Se agregan las páginas
comerciales `/preparacion-ielts` y `/preparacion-toefl`, con contenido propio,
canonicals y CTA diferenciados; `/preparacion-icfes` ya existía. Los hubs
`/examenes/*` mantienen la intención de simulacro gratuito y enlazan a las
preparaciones con tutor. No se crean variantes locales duplicadas de cada examen.

La verificación local pasó: catálogo protegido de 465 temas, TypeScript, ESLint
dirigido, controles de landings, navegación y snippets SEO, build completo de
Next.js y revisión visual en navegador de las páginas de inglés general,
Bucaramanga, IELTS y TOEFL. No hay migración ni variables nuevas. Se acortó un
título portugués preexistente que excedía el límite del control de snippets.

Auditoría SEO focalizada del HTML de producción local: las cinco rutas comerciales
tienen un solo H1, título y descripción propios, canonical a sí mismas, robots
indexables y datos estructurados válidos. Los títulos miden 44–53 caracteres y
las descripciones 135–152; estas longitudes son un control interno, no una
garantía de que Google muestre el fragmento tal cual. Se eliminó `meta keywords`
del layout global porque Google lo ignora. En la página ICFES se sustituyó un
reparto 60/40 no respaldado por la guía oficial de siete partes, se añadió la
fuente del ICFES y se enlazó la ruta de inglés general. En una guía de TOEFL se
corrigió la afirmación de que no existe sede iBT en Bucaramanga: la UPB se
identifica como centro aplicador y la agenda de ETS confirma la disponibilidad.
El barrido SEO rápido del sitio completo encontró 28 problemas preexistentes de
paridad FAQ en páginas de gramática japonesa; ninguna de las cinco rutas quedó
señalada. PageSpeed Insights respondió HTTP 429, así que no hay puntuación de
Lighthouse comprobada. Search Console requiere renovar la sesión de Google para
medir consultas, indexación y posición después del despliegue. Ningún control
local garantiza aparecer en la primera página.

## Prueba local de feedback IA en lectura alemana A1 — 31 de octubre de 2026

Rama `codex/aleman-a1-ai-feedback`, creada desde `origin/main@a6463926` en un
worktree aislado. Estado: `PRUEBA_LOCAL`, sin PR, integración ni despliegue. El
endpoint solo responde con `NODE_ENV=development` y el indicador local
`OPENAI_READING_FEEDBACK_ENABLED=1`. Pasaron cinco pruebas simuladas, el guardián
del catálogo, TypeScript y un recorrido local en navegador. Se hizo una única
llamada real con texto sintético: 295 tokens de entrada y 85 de salida; costo
estimado USD 0,000072 con la tarifa estándar de GPT-6 Luna consultada ese día.
Una revisión posterior añadió al envío el contexto editorial de la consigna
desde el servidor y retiró «IA» de la etiqueta del botón; se mantiene el aviso
explícito sobre el envío a OpenAI.
Antes de publicar hay que decidir presupuesto, cuota duradera por identidad,
revisión pedagógica y política de privacidad. Instrucciones y límites en
[`lectura-feedback-ia-local.md`](lectura-feedback-ia-local.md).

## Paneles de estudiante y administración — 26 de octubre de 2026

La [PR #48](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/48), rama
`codex/dashboard-redesign-20261026`, se integró por squash en
`main@b5dbe33dc76822b5eba0f58f3ecc57dfe2e3411e` y rediseña ambos paneles.
El estudiante puede filtrar resultados por examen y
periodo, comparar su evolución y abrir el reporte más reciente. El centro
administrativo ofrece filtros, actividad diaria, prioridades y seguimiento del
estado de leads, con la escritura protegida por `requireAdmin` y la verificación
del origen de cada solicitud.

Estado: `DESPLEGADO`. Vercel publicó
[`dpl_GrRwbNfwRW4s6iu4bgfZmp9qiJ2o`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/GrRwbNfwRW4s6iu4bgfZmp9qiJ2o)
desde `main@b5dbe33`, estado `READY`, con `www.idiomaswl.com` asignado el
28 de octubre de 2026. Pasaron la CI,
la vista previa de Vercel, el catálogo protegido, la línea base frente a `main`,
TypeScript, ESLint focalizado, las 12 pruebas del panel de estudiante, el build
optimizado y una revisión visual de escritorio y móvil. El 28 de octubre se
actualizó la rama desde `main` y se repitieron catálogo, línea base, pruebas,
TypeScript y build. Con una sesión administradora real se comprobaron los filtros
del resumen y de leads y el guardado del estado `contacted` en la vista previa y
en Supabase. El lead sintético de la prueba se eliminó. Para completar el acceso
con Google se autorizó temporalmente la URL exacta de retorno de la vista previa;
se retiró después y Supabase conserva solo sus dos URLs de producción.

Smoke en producción: `/dashboard/admin` abrió con sesión administradora;
los filtros de periodo y examen actualizaron las métricas, la vista de leads
mostró búsqueda y estados editables, y la gráfica de actividad se dibujó.
`/dashboard/student` abrió con sesión estudiantil; mostró correctamente el
estado sin resultados y aceptó el filtro de periodo. No se modificaron
contactos reales durante el smoke. Los registros de ejecución del deployment
mostraron cero errores y dos avisos de tamaño inicial del gráfico administrativo;
la gráfica se visualizó tras la hidratación del cliente.

## Parche de seguridad Next.js y decisión de inscripción — 26 de octubre de 2026

La [PR #46](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/46) actualizó Next.js a
16.4.3 y las dependencias transitivas vulnerables. Entró en
`main@15b634965357a5ab6ca704b059508a305870bf44`. Vercel publicó
`dpl_CA1SJYdKr3PvigwrA84ZrBQm6kaS` desde ese SHA, estado `READY`, con
`www.idiomaswl.com`, `idiomaswl.com` e `idiomaswl.vercel.app` asignados.
Pasaron auditoría npm sin avisos conocidos, catálogo protegido, TypeScript,
build completo, pruebas Wompi, pruebas de registro y controles de GitHub.
El smoke público confirmó 200 en inicio, precios, inscripción y registro, y
401 para consultar órdenes sin sesión. Estado: `DESPLEGADO`.

La propuesta de tarifa única de inscripción de $99.000 COP y exención por
continuidad está guardada en
[`decision-tarifa-inscripcion-2026-10-26.md`](decision-tarifa-inscripcion-2026-10-26.md),
sin activarse ni modificar cobros. La evidencia de seguridad, las fuentes y
los límites están en
[`auditoria-seguridad-php-next-2026-10-26.md`](auditoria-seguridad-php-next-2026-10-26.md).

## Conversión de las clases de español — 26 de octubre de 2026

La rama `codex/spanish-hub-conversion-audit-20261026` se integró mediante PR #44
en `main@c75d823a29400e8aa9a5f9b45c9ab08845ab842c`. Vercel publicó
`dpl_HA4Pro9cTgXJyV7K6uw8t9CGwKLR` desde ese commit y la rama `main`;
estado `READY`, con `www.idiomaswl.com` asignado. Estado: `DESPLEGADO`.
Las seis páginas comerciales ahora explican cómo consultar, conocer tutor,
horario, duración y precio antes de reservar. La orientación inicial por chat
es gratuita; la clase y el diagnóstico con tutor son pagos. Los mensajes de
WhatsApp piden nivel, objetivo, modalidad y zona horaria cuando aplica.

Pasaron el catálogo protegido, TypeScript, ESLint focalizado, build local,
`baseline-and-types`, `production-build` y Vercel. El smoke público confirmó
las seis páginas comerciales con la sección nueva, CTA y canonical propios;
el smoke completo confirmó HTTP 200, metadatos, canonicals y `hreflang` en las
doce páginas localizadas y doce entradas en el sitemap. La página inglesa se
revisó visualmente en el navegador público.
La auditoría de contenido y el límite de medición constan en
[`espanol-extranjeros-superhub-2026-10-25.md`](espanol-extranjeros-superhub-2026-10-25.md).

## Rediseño y seis idiomas del hub de español — 26 de octubre de 2026

La rama `codex/spanish-colombia-visual-multilingual-20261026` partió de `origin/main` actualizado.
Estado: `DESPLEGADO` mediante PR #42; squash en
`main@2427f418975abadb5ce768b26044c34005a62e56`. Vercel publicó el deployment
de producción `dpl_Hxnpkn7thesdERuWCWosM7HoWWdY` desde `main` y ese SHA.
Rediseña las portadas editorial y comercial, corrige el tamaño y
encuadre de las fotos de los fundadores, y publica contenido de ambas páginas en seis idiomas
(inglés, español, francés, italiano, ruso y chino simplificado). Cada una de las doce URL
tiene canonical propio y `hreflang` recíproco; las guías largas existentes siguen en inglés.
El alcance SEO, las palabras semilla y los límites de la medición están en
[`espanol-extranjeros-superhub-2026-10-25.md`](espanol-extranjeros-superhub-2026-10-25.md).
El catálogo protegido, TypeScript, ESLint focalizado, las comprobaciones SEO y la
batería `prebuild` pasaron. La primera ejecución de `prebuild` falló de forma
intermitente en una simulación de diagnóstico ajena a estas rutas; la prueba aislada
y la segunda ejecución completa pasaron sin modificar el diagnóstico. El guardián
de fragmentos SEO detectó además una descripción japonesa demasiado corta ya presente
en `main`; se amplió de forma puntual y el guardián pasó.
La vista previa pasó tras habilitar las funciones grandes de Vercel para la ruta ya existente
de materiales PDF protegidos, cuyo paquete superó el límite estándar de 250 MB. La
configuración está versionada en `vercel.json`. En producción, las doce rutas respondieron
`200` con título, descripción, canonical propio y siete anotaciones `hreflang` recíprocas;
el sitemap contiene las doce URL. Se revisó en navegador el diseño y los retratos servidos
desde el dominio público.

Fuente canónica de la publicación: `origin/main` en
`2427f418975abadb5ce768b26044c34005a62e56`.

## Superhub de español para extranjeros — 25 de octubre de 2026

`codex/spanish-colombia-hub-20261025` se actualizó sobre `origin/main@aabc9223` en un
worktree aislado. Estado: `DESPLEGADO` mediante PR #41; squash en
`main@90a07f3e73362678085f17bca165afd8ed49f93d`. Vercel publicó el deployment
de producción `dpl_34vymnMc9zQ9k1gJs9navpJYHsMM` de ese SHA.
Añade una entrada editorial en inglés, otra en español, una página comercial de
clases presenciales en Bucaramanga y online, y tres guías de intención distinta,
con canonicals, `hreflang` recíproco para las dos portadas editoriales, sitemap y enlaces desde
el catálogo de idiomas y el menú móvil. El mapa de búsquedas y sus límites están en
[`espanol-extranjeros-superhub-2026-10-25.md`](espanol-extranjeros-superhub-2026-10-25.md).

El propietario confirmó clases de español online y presenciales en Bucaramanga el
25 de octubre de 2026. La rama incluye una página comercial y una tarjeta de español
en el catálogo; no anuncia precios, horarios, visados ni sedes fuera de Bucaramanga.
La ampliación pasó catálogo protegido (465 temas), TypeScript, ESLint focalizado,
navegación, SEO y build completo; tras el rebase generó 3.054 páginas. Smoke local: seis rutas de español,
catálogo y sitemap responden `200`; títulos, descripciones y canonicals se comprobaron
en el HTML renderizado. Se revisó la landing comercial en escritorio y móvil sin
desbordamiento horizontal. Catálogo, TypeScript y build completo pasaron de nuevo
sobre `origin/main@aabc9223`. En producción, las seis rutas nuevas y el catálogo
respondieron `200` en `www.idiomaswl.com`. Las seis páginas tienen título, descripción,
H1 y canonical correctos; las dos portadas tienen `hreflang` recíproco en inglés y
español. El catálogo enlaza la oferta y el sitemap contiene las seis rutas.

## Perfil y notificaciones del estudiante — 25 de octubre de 2026

`codex/student-profile-settings-20261025` partió de `origin/main` en `f5d514db`.
El estudiante puede editar nombre, teléfono, ciudad, foto, correo de acceso sujeto a
confirmación, contraseña y preferencias de correo desde `/dashboard/student/perfil`.
Los recordatorios son optativos (diarios o semanales, alrededor de las 8:00 a. m. de
Colombia); las correcciones de tareas y revisiones IELTS, TOEFL, Goethe y Xpress
respetan la preferencia correspondiente. La foto aparece también en el panel.

Las migraciones `20261026005430`, `20261026005856` y `20261026010235` se aplicaron
al proyecto Supabase productivo. Se verificaron RLS, permisos de columnas,
políticas de Storage, bucket y el trigger que sincroniza el correo confirmado.
Catálogo protegido, TypeScript, ESLint, pruebas existentes del panel y build Webpack
pasaron. Código integrado en `main` mediante `46a441e3`. Vercel publicó ese SHA
desde `main` en el despliegue de producción `dpl_Eqi16ZquW4UtEwTFYDgQm2jD4KAR`
con estado `READY` y dominio `www.idiomaswl.com`. El smoke confirmó que la ruta
interna de recordatorios responde `401` sin el secreto de cron y que
`/dashboard/student/perfil` redirige a `/login` sin sesión. El guardado y la
entrega de correo con una cuenta real quedan sin prueba manual para evitar
alterar los datos o la bandeja de un estudiante.

## Recuperación de contraseña — 25 de octubre de 2026

`codex/password-recovery-20261025` partió de `origin/main` en `a7d96133` y se integró
en `main` mediante `1a8564eb`. El enlace de la página de acceso abre ahora
`/recuperar-contrasena`; Supabase envía un enlace al correo y el callback conduce a
`/restablecer-contrasena` para elegir una contraseña nueva. Los enlaces vencidos
regresan al formulario. El formulario no revela si existe una cuenta.

Validación previa: catálogo protegido íntegro (465 temas), TypeScript y build Next.js
de 2.951 páginas, incluidas las dos rutas nuevas. Despliegue de producción
`dpl_33d2Q6swqHEsLsRnuhujf1tcyGeU`: `READY`, fuente GitHub `main`, SHA `1a8564eb`.
`/login`, `/recuperar-contrasena` y `/restablecer-contrasena` respondieron `200` en
`www.idiomaswl.com`; el enlace de login apunta al nuevo formulario. Supabase registró
un envío de correo de recuperación a la cuenta reportada. La recepción en la bandeja
de la alumna y la apertura del enlace requieren confirmación de ella.

Registro vivo asociado: [`RECUPERACION-PRODUCCION-2026-08-25.md`](RECUPERACION-PRODUCCION-2026-08-25.md).

## Conexión entre idiomas, práctica y exámenes — 24 de octubre de 2026

`codex/language-practice-links-20261024` parte de `origin/main` en `5661967a`.
Estado: `EN_VALIDACION`; integración y despliegue pendientes. Las ocho páginas de idiomas
incluyen un acceso secundario a sus ejercicios por nivel. Inglés, coreano, francés, alemán,
italiano y portugués enlazan además sus catálogos de exámenes existentes. Los hubs de
práctica muestran las rutas hacia clases y exámenes, y los hubs de exámenes enlazan de
regreso a la práctica del idioma. Ruso y japonés solo apuntan a su práctica porque no
tienen catálogo de exámenes publicado. No cambian URL, títulos, H1 ni canonicals.
Validaciones locales: catálogo protegido, navegación, TypeScript, build Webpack de 2.764
páginas y respuesta HTTP 200 de páginas representativas. Se revisó la presentación de
inglés, práctica de inglés e IELTS en navegador local.

## Consultas desde SEO y conciliación de WhatsApp — 24 de octubre de 2026

`codex/seo-message-funnel-20261024` parte de `origin/main` en `68f28b6e`.
Estado al abrir [PR #39](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/39):
`EN_VALIDACION`; integración y despliegue de producción pendientes. Se añadieron
enlaces contextuales a la práctica TOPIK gratuita y a la oferta con tutor desde
dos guías que ya reciben visitas, sin cambiar sus URL, títulos, H1 ni canonicals.
La landing de francés, de alcance reducido, aclara la oferta presencial y online
en el H1. El panel privado explica cómo confirmar solo mensajes efectivamente
recibidos; los clics de WhatsApp continúan separados de los mensajes. No hay
migración ni variables nuevas. Pasaron línea base, catálogo, TypeScript, ESLint
sin errores y build Webpack de 2.764 páginas. El diagnóstico y el protocolo de
seguimiento están en [`SEO-MENSAJES-2026-10-24.md`](SEO-MENSAJES-2026-10-24.md).

## Remodelación gramatical A1–B1 e imágenes educativas — 24 de octubre de 2026

### Gramática inglesa completa B2–C2 — 25 de octubre de 2026

`codex/english-b2-c2-complete-curriculum` sustituye el piloto de doce lecciones por un
currículo operativo integral de 90 temas: 30 B2, 30 C1 y 30 C2. Estado: `DESPLEGADO`
desde `main` mediante la implementación `c947fae7` y la promoción `981afa2b`. La
cobertura recorre tiempo y aspecto, modalidad, voz y reporte, arquitectura de cláusulas
y sintagmas nominales, énfasis y estructura informativa, cohesión, referencia, registro
y control editorial. Cada tema conserva URL única, metadatos, datos estructurados,
enlaces internos y entrada de sitemap sin modificar las rutas A1–B1 existentes.

Las 90 páginas y sus interfaces son monolingües en inglés. Cada lección incluye cuatro
bloques explicativos, mapa visual con propósito pedagógico y seis etapas de práctica
progresiva con al menos 30 decisiones. Cada tema ofrece tres PDF separados con el estilo
editorial aprobado: guía completa, ejercicios y `answer key`; son 270 documentos en
total, de 8 a 20 páginas, revisados por texto extraíble, tamaño y render representativo.
Por decisión del propietario, el alcance no publica ni anuncia audios y el JSON-LD omite
`AudioObject`.

El guardián `check:english-advanced-grammar` exige 30 temas por nivel, slugs y órdenes
únicos, contenido en inglés, seis etapas y tres PDF mayores de 50 KB por tema. Pasaron
además TypeScript, catálogo protegido de 465 temas, protección SEO de 17 índices y 17
plantillas, 467 snippets y build Next.js completo de 2.949 páginas. Se renderizaron y
revisaron muestras B2, C1 y C2, incluidas guía, ejercicios y soluciones; no se observaron
recortes, superposiciones ni preguntas duplicadas. GitHub Actions y Vercel finalizaron
en éxito; el smoke público confirmó las 90/90 lecciones con HTTP 200, tres PDF por
página y 30 enlaces únicos en cada índice B2, C1 y C2.

### Corrección del banco visual por propósito — 24 de octubre de 2026

`codex/grammar-visual-purpose` parte de `origin/main` en `5661967a`. Estado:
`LISTO_PARA_INTEGRAR`; integración y despliegue pendientes. La revisión visual confirmó
que el primer banco cambiaba el texto, pero repetía la misma composición de título,
regla y tres ejemplos en todos los temas. La corrección sustituye esa plantilla única
por siete familias pedagógicas: mapa de escritura, comparación, tabla de referencia,
transformaciones, línea temporal, constructor de oraciones y mapa de uso.

Hiragana y katakana muestran sus 46 formas básicas; hangeúl separa vocales,
consonantes y formación de bloques; el cirílico organiza letras familiares, trampas y
nuevas; ser/estar compara las conjugaciones en paralelo; los irregulares muestran
cambios reales, y `〜ようになる` representa antes, proceso y resultado. El resto se
clasifica usando el modo visual, título, categoría, objetivo, fórmula y consigna gráfica
ya revisados en cada lección. No se generan escenas decorativas ni texto mediante IA en
tiempo de ejecución.

Se conserva la ruta visual anterior para compatibilidad y se publica la versión
pedagógica bajo `/recursos-visuales/gramatica/v2/`; páginas, `ImageObject`, Open Graph,
Twitter Card y sitemap apuntan a la versión nueva para romper la caché inmutable del
banco anterior sin perder URLs existentes. Validaciones locales: TypeScript, catálogo
protegido de 465 temas, protección SEO, build Next.js de 2.764 páginas y render HTTP 200
`image/png` de las 482 URLs visuales del sitemap, sin fallos.

`codex/korean-grammar-pages-20261013` conserva las URLs, canonicals, títulos y contenido
rastreable de gramática y completa la fachada nueva de japonés A2–B1. Estado:
`DESPLEGADO` mediante el PR #37 y el commit de `main`
`9bd3304c2c44d54b974cd70c80003f8eca3a0533`; sin migraciones ni variables nuevas. Los
audios que no existían siguen explícitamente pendientes y no se anuncian como publicados.

Cada entrada del registro de gramática incorpora una infografía educativa original de
1200 × 630 construida con la fórmula y los ejemplos revisados del tema. La imagen aparece
en la lección con texto alternativo y pie contextual, se declara como `ImageObject`,
Open Graph y Twitter Card, y entra en el sitemap de imágenes. El sitemap de producción
local generó 482 URLs visuales únicas, todas bajo una ruta rastreable fuera de `/api/`.
También se sustituyó el barajado aleatorio durante render por uno determinista para evitar
fallos de hidratación en los ejercicios sin fijar la respuesta correcta en la primera
posición.

Validaciones: TypeScript y ESLint focalizado sin errores; catálogo protegido de 465 temas;
protección SEO de 17 índices y 17 plantillas; 467 snippets; build Webpack completo de 2.764
páginas; checks de GitHub y despliegue Vercel
`HLj95gyySxnzZr4VnCNdUFkgigDm` completados. El smoke público confirmó HTTP 200 en la
lección japonesa B1, PNG 1200 × 630 y `image/png` en muestras de los ocho idiomas, HTML
con `ImageObject`, `og:image` y `twitter:image`, caché inmutable y sitemap con 482 recursos
visuales únicos.

## Auditoría WhatsApp y corrección de oferta SEO — 23 de octubre de 2026

### Retiro de promesas de modalidad individual y oferta gratis — 23 de octubre de 2026

`codex/copy-offer-audit` parte de `origin/main` en `8148b4ed`.
Estado: `VALIDADO_PENDIENTE_DE_PR`. El propietario pidió retirar transversalmente la promesa
«1:1 / uno a uno», mantener a WeLearn fuera de la categoría de academia y
eliminar «diagnóstico gratis» como posible promesa de sesión humana. Se ajustan
landings, metadatos, JSON-LD, imágenes OG, precios, preparación ICFES, el panel
de estudiante y los artículos que describen la oferta. Las pruebas de nivel
automáticas siguen siendo gratuitas y se nombran como tales; clases y
diagnósticos con tutor son pagos. Las comparaciones sobre academias ajenas y
la cita textual atribuida se conservan. Permanecen las URL, títulos y
canonicals de las diez páginas de clases. El reporte privado del propietario
contrasta 15 conversaciones codificadas de WhatsApp, alcance del panel y
clics orgánicos de Search Console, sin equiparar clics con mensajes enviados.
Pasaron TypeScript, landings locales, fragmentos SEO y el build Webpack de
2.764 rutas. La ejecución del prebuild completo se detuvo en la máquina local
por un enlace faltante del paquete `jiti`; los checks específicos de esta
corrección y la compilación de la aplicación sí completaron.

### Identidad de marca en páginas de idiomas — 23 de octubre de 2026

`codex/tutores-no-academia` parte de `main` en `819d4ba`.
Estado: `DESPLEGADO` mediante PR #34, SHA de `main`
`38f7a61893b5580872dacd1e901058be8e45f2a3` y Vercel
`dpl_H7A8xXjARTEEZJyX96aDcLHUBSX9` (`READY`). El propietario aclaró que WeLearn es un
servicio de clases particulares con tutores, no una academia. Esta rama
reemplaza la autodescripción incorrecta en las páginas de idiomas, Inicio,
Quiénes somos, Kids, textos de IA, OG y JSON-LD. Conserva los títulos y
canonicals de las nueve páginas específicas de idiomas; cambia el título del
hub y de Quiénes somos para que describan el servicio real. El esquema local
mantiene `LocalBusiness` y la ficha NAP, sin `LanguageSchool` ni el alias
«Academia». Las comparaciones con academias ajenas y citas textuales
atribuidas se conservan. La regla de marca quedó en `AGENTS.md` y `CLAUDE.md`.
Pasaron TypeScript, catálogo, línea base, navegación, SEO foundation, landings
locales, snippets y build Webpack de 2.764 rutas, además de cuatro checks de
GitHub. En producción respondieron HTTP 200 con canonical Inicio, el hub, las
nueve páginas específicas, Quiénes somos, Kids y dos artículos. En Chrome se
verificó la redacción del hub; el JSON-LD de Inicio, inglés, coreano y Quiénes
somos conservó `LocalBusiness` y dejó de declarar `LanguageSchool`.

### Hiperoptimización SEO y consultas — 23 de octubre de 2026

`codex/seo-hyperopt-20261023` parte del `main` desplegado en `817aca8b`.
Estado: `DESPLEGADO` mediante PR #33, SHA de `main`
`819d4bafb0b55eb9c034343db41a4ff4ef5456b0` y Vercel
`dpl_9h7vtXtirikNvdatnyCaRLBAGP5s` (`READY`). El plan y las fuentes del diagnóstico están en el
informe privado del propietario, fuera del repositorio. Dos revisores
independientes de SEO técnico y conversión aprobaron el alcance tras exigir
conservar URL, títulos, H1 y canonical de páginas ganadoras, así como retirar
afirmaciones no acreditadas.

La comparación lunes–viernes 19–23 frente a 12–16 octubre muestra 10 frente a
15 clics de contacto, y 5 frente a 5 con referido Google; el viernes 23 sigue
en curso. Son clics hacia WhatsApp, no mensajes enviados. Search Console
registra 926 frente a 708 clics orgánicos en periodos sucesivos de 28 días.
La hipótesis de caída general del posicionamiento no está demostrada; se
trabaja la conversión y la medición por ubicación de CTA. La redacción aclara
que la orientación inicial por chat es gratuita, las sesiones con tutor son
pagas y las herramientas automáticas son gratuitas y orientativas. No hay
migración, cambio de precios ni cambio de canonical.
Pasaron TypeScript, catálogo, línea base, navegación, SEO foundation, landings
locales, snippets, revisión de señales SEO de nueve landings y build Webpack
completo de 2.764 rutas. Dos revisores independientes dieron visto bueno al
diff final. Las diez páginas de clases y el artículo de italiano A1–B2
respondieron HTTP 200 con canonical en producción; el hub se verificó en Chrome.

### Fase previa: auditoría y corrección de oferta

`codex/seo-contact-audit-20261023` parte de `origin/main` en `d7c48068`.
Estado: `DESPLEGADO` mediante PR #31, SHA de `main`
`bf2a86a91d83146f61de2eb02cef5d7d6515552a` y Vercel
`dpl_5hkh8d98isJKFjk3f4KXm1EiTSpi` (`READY`). Se comprobaron HTTP 200,
encabezados y metadatos en cinco páginas públicas.
La revisión de la lista principal de WhatsApp (sin abrir Archivados), el panel de
contactos y el alcance por página, y Search Console no respaldan una caída general
del tráfico orgánico: los clics de búsqueda subieron de 708 a 926 en dos ventanas
consecutivas de 28 días. El panel guarda clics a WhatsApp, pero aún no recibe
mensajes entrantes ni confirmaciones manuales, por lo que no cuantifica la caída
percibida de conversaciones. Se localizaron 14 referencias de Google en la lista
principal; son un mínimo observado, no un censo exhaustivo.

El propietario confirmó que las clases y los diagnósticos con tutor son pagos; las
pruebas automáticas de la web siguen gratis. Esta rama corrige las promesas de
sesiones gratuitas en páginas, blog, enlaces de WhatsApp y datos estructurados, y
ajusta las páginas de inglés online, inglés en Bucaramanga, coreano, italiano y
japonés según el rendimiento observado. Sin migración ni cambio de precios.
Validaciones: `check:practica-catalog`, TypeScript, navegación, SEO foundation,
landings locales, snippets y build Webpack completo de 2.764 rutas. El informe
privado con referencias de chats se conserva fuera del repositorio para no publicar
identificadores de conversaciones.

## Seguimiento de intención inglesa y conciliación de contactos — 23 de octubre de 2026

`codex/seo-english-intent-20261023` parte del `main` anterior en `bf2a86a9`.
Estado: `DESPLEGADO` mediante PR #32, SHA de `main`
`817aca8b831508a507bb986a532f31d0ee559a6b` y Vercel
`dpl_5ryVggVPKMjBm5Lfnh7D1yJt4XC7` (`READY`). Pasaron TypeScript,
catálogo, línea base, snippets SEO y build Webpack completo de 2.764 rutas.
Search Console muestra que `/clases-de-ingles` recibe impresiones de búsquedas
locales aunque su intención principal es online nacional. Se retira «Bucaramanga»
del título y las palabras clave de esa página, se aclara el enlace desde la
página local y se corrige una afirmación contradictoria sobre sedes de TOEFL.
La búsqueda de WhatsApp confirmó 3 referencias de Google entre el 25 de
septiembre y el 8 de octubre y 5 entre el 9 y el 22 de octubre; son mínimos
observados. El panel no recibe mensajes de la IA nativa de WhatsApp Business.

## Guía autónoma IELTS Set 1 — 20 de octubre de 2026

`codex/ielts-guided-review-20261020` parte de `origin/main`. Estado:
`LISTO_PARA_INTEGRAR`, sin despliegue. Alcance: recorrido guiado de Listening y
Reading con corrección pregunta por pregunta y evidencia exacta; referencias
originales de Writing y Speaking para bandas aproximadas 5.5 y 9; y acceso al
modo guiado desde el simulacro IELTS Set 1.

Los audios provisionales de Speaking fueron retirados. Los dos guiones finales,
el manifiesto, el estado de publicación y el generador reproducible quedaron
preparados para `ResembleAI/chatterbox`; la interfaz no crea reproductores ni
solicita archivos inexistentes mientras el lote siga pendiente. El paso final
requiere una muestra de voz inglesa autorizada y revisión auditiva humana. Ver
[`ielts-guided-speaking-audio.md`](ielts-guided-speaking-audio.md).

Validaciones: prueba focalizada 3/3, `check:practica-catalog`, TypeScript, chequeo
del manifiesto Chatterbox, QA funcional y visual local sin errores de consola, y
build Next.js completo de 2.743 páginas. No requiere migración, variables ni
servicios externos para la guía; Chatterbox solo se usa en el lote final de audio.

## Cierre de acceso a claves y corrección — 12 de octubre de 2026

`codex/exam-server-gating` partió del `main` en `1812fb710336d6dbbe8535ba6de0666d8d82e84c`
y se integró en `main` como `26006f5eb4db3756972d6e9284ea90fd27550afb`.
Estado: `DESPLEGADO` en Vercel `dpl_54VGW5r8cpSLp4W3V8KgwvuxwyqN` (`READY`,
producción desde `main`, mismo SHA); `www.idiomaswl.com` apuntó a ese deployment.
Los simulacros públicos entregan primero preguntas sin claves;
el servidor devuelve la revisión completa solo con un comprobante firmado tras guardar
el lead. Las API de puntuación de prácticas IELTS/TOEFL y las entregas completas exigen
acceso concedido tras ese registro. Las prácticas puntuadas independientes capturan el
contacto antes de empezar y se distinguen de entregas terminadas en el panel.
No requiere migración ni nueva variable. Auditoría y límites en
[`exam-lead-gate-audit-2026-10-12.md`](exam-lead-gate-audit-2026-10-12.md).
Validaciones: `check:practica-catalog`, TypeScript, build Webpack de 2.599 páginas,
pruebas de claves y firmas, seis API de puntuación y tres API de entrega con HTTP
403 sin registro. Smoke público: HTTP 200 en Home, Cambridge B2 Set 3 y práctica
TOEFL; HTTP 307 en admin anónimo. Playwright confirmó el formulario previo en
producción. No se creó un contacto ficticio.

## Captura obligatoria de leads en simulacros — 12 de octubre de 2026

`codex/exam-lead-result-gates` se integró en `main` en
`89c47486aaa3e0d7c94ef8dce53cefb4b10f7f49`. Estado: `DESPLEGADO` en
Vercel `dpl_A8FhPgWVrveBLKwUqGSdPh4WqJQB` (`READY`, producción desde
`main`, mismo SHA). `www.idiomaswl.com` apuntó a ese deployment.

Se auditó el despacho de los diez catálogos de simulacros completos. TOPIK ya
no admite la marca local `wl_lead_captured` como prueba de contacto; todos los
formularios obligatorios comprueban el ID persistido del lead antes de abrir
la nota. El motor TOEFL antiguo sin barrera quedó fuera de la ruta pública y
el TOEFL 2026 calcula las secciones después de confirmar la entrega. IELTS
rechaza sets sin contrato de entrega. El admin incluye la fuente nueva
`exam-results` y conserva las históricas.

Validaciones: 23 pruebas dirigidas, `check:practica-catalog`, TypeScript y
build Webpack local de 2.599 páginas. Vercel compiló y generó las mismas
2.599 páginas. Smoke público: HTTP 200 en Home, TOPIK set 1 y Cambridge B2
set 3; HTTP 307 en admin sin sesión; HTTP 405 en GET de la API ICFES.
Playwright completó las 30 preguntas de TOPIK en producción con la marca local
forzada: el formulario apareció y el resultado no estaba en el DOM. No se
envió un contacto ficticio. El alcance y los límites de las prácticas por
destreza y de claves presentes en el cliente están en
[`exam-lead-gate-audit-2026-10-12.md`](exam-lead-gate-audit-2026-10-12.md).

## Acceso lateral al hub de claves — 12 de octubre de 2026

`codex/exam-answer-hub` actualizó el centro operativo para mostrar **Claves de
exámenes** en el menú lateral y retiró el enlace horizontal y la tarjeta
promocional. Las respuestas y el sistema de corrección no cambiaron. Estado:
`DESPLEGADO` desde `main` en `3ed22e9ed2c60518d8274ede79d63a020465ad5d`,
deployment de Vercel `dpl_74GiJczMJnQX1GHb75QVH3pa7QGj` (`READY`). Pasaron
`check:practica-catalog`, TypeScript y el build Webpack de 2.599 páginas. La
auditoría de claves conservó 165 sets, 10 exámenes, 7.172 claves y cero alertas
estructurales. El alias `www.idiomaswl.com` apuntó a ese deployment y la ruta
`/dashboard/admin/claves` redirigió a `/login` sin sesión (HTTP 307).

## Inicio de métricas y operación de exámenes — 12 de octubre de 2026

`codex/admin-metrics-exam-ops` partió de `origin/main` en `da69405e`. Estado:
`DESPLEGADO` en `39e3bdf2f5ffe25eedc91ee817433de2785222fb`, deployment
`dpl_EFFryhfB8vEqo3QYL4WLWJoGRWgE` (`READY`) desde `main`. El inicio
administrativo muestra visitantes diarios, llegadas e
inactividad aproximadas, páginas con más y menos alcance, y distingue visitas a
simulacros, entregas y leads. La nueva tabla de alcance diario registra únicamente
identificadores anónimos hash y páginas públicas; la migración aditiva
`20261012172320_site_daily_page_reach.sql` está aplicada en Supabase producción.
Las URLs de resultados con identificadores privados se agrupan por ruta base
antes de guardar la visita; las páginas de revisión con token no se registran.
El historial de páginas comienza al publicar el tracker: los días anteriores se
marcan sin dato. Se verificó RLS habilitado, sin lectura de `anon` ni
`authenticated`, con inserción de `service_role`.

Corrección de exámenes, revisiones Xpress, claves, códigos, pagos y contactos se
acceden desde el menú lateral. La API ICFES ahora exige y guarda el contacto
consentido antes de devolver el marcador básico. El módulo de pagos muestra la
causa concreta si las credenciales deshabilitan el botón y errores específicos
de autorización o validación de Wompi; queda pendiente confirmar con el
administrador el síntoma exacto y el origen deseado de los links. Validaciones:
17/17 pruebas ICFES, catálogo protegido, TypeScript y build Webpack de 2.599
páginas. Vercel compiló las mismas 2.599 páginas y pasó TypeScript. El alias
`www.idiomaswl.com` quedó en este deployment. Smoke público: HTTP 200 en `/` y
`/examenes/cambridge-b2/practica/set-3`; HTTP 307 a `/login` para el centro
operativo, claves y pagos sin sesión; HTTP 405 en GET de la API de calificación.
La tabla de alcance recibió dos navegadores reales después de publicar.
El refuerzo de privacidad de rutas se integró en `main` como
`b724261e19f956b46752a6aea83370b5d006b5c9` y Vercel lo publicó en
`dpl_HfAXv9k7LdQ2xzLvs3awbNE3pCkQ` (`READY`). El alias `www.idiomaswl.com`
apuntó a este segundo deployment. Pasaron 27/27 pruebas focalizadas,
`check:practica-catalog`, TypeScript y el build local de 2.599 páginas; el
build de Vercel generó las mismas 2.599. El smoke público repitió los HTTP 200,
307 y 405 anteriores sobre el nuevo alias. Antes del cambio no había rutas
privadas de resultados en la tabla nueva.

## Tracker financiero y links de pago administrativos — 30 de septiembre de 2026

`codex/admin-payment-tracker-20260930` parte de `origin/main` en `2361475c`.
Estado: `DESPLEGADO`. Responsable: Codex. Alcance: nueva ruta privada
`/dashboard/admin/pagos`, ledger normalizado de planes, clases, Xpress, ICFES y
links personalizados, indicadores de recaudo bruto, filtros y CSV; creación de
links Wompi de monto fijo, un solo uso y vencimiento; y conciliación por webhook
mediante consulta autenticada a Wompi. No se almacenan datos de tarjeta ni se
estiman comisiones, retenciones o desembolsos.

Las migraciones aditivas `20261001043031_admin_payment_links_and_ledger.sql` y
`20261001044506_admin_payment_links_hardening.sql` están aplicadas en Supabase
producción. La comprobación remota confirmó RLS, tres políticas de denegación,
cero privilegios de navegador, acceso exclusivo de `service_role`, cero hallazgos
de seguridad del asesor y tres registros históricos visibles en el ledger; todavía
no existen tickets personalizados. Validaciones: 36/36 pruebas del módulo y sus
regresiones Wompi/comercio/admin, TypeScript, ESLint focalizado, navegación,
catálogo protegido y build Next.js de 2.596 páginas. El baseline de archivos
multimedia no pudo ejecutarse en el clon liviano porque `public/audio` no se
descargó; el catálogo de 465 temas sí pasó. Decisión de integración: `MERGE`.
La implementación y este registro entraron en `main` como `a63374f`. GitHub
Actions aprobó `baseline-and-types` y `production-build`; Vercel publicó ese SHA
en el deployment `Dyyji1ZPkZkd7jZt5KW4pHe4UZrk`, estado `success`, con artefacto
`idiomaswl-ecut7lo1y-idiomaswlduartekorzhs-projects.vercel.app`. El smoke público
confirmó `200` en `www.idiomaswl.com`, redirección anónima de
`/dashboard/admin/pagos` a `/login` y `405` para intentos GET contra el webhook.

## Ecosistema de vocabulario y phrasal verbs — 28 de septiembre de 2026

`codex/phrasal-verbs-main-integration` parte de `origin/main` en `f4019feb`.
Estado: `INTEGRADO`. Responsable: Codex. Alcance: nueva entrada
`Herramientas → Vocabulario`, selector de ocho idiomas, colección de inglés y el
banco existente de phrasal verbs en rutas limpias bajo
`/herramientas/vocabulario/ingles/phrasal-verbs`. No se amplió el corpus durante
esta integración: se conservaron 334 expresiones únicas, 672 usos, 40 rutas de
aprendizaje, 1.344 ejemplos, 42 guías PDF y 42 páginas SEO con imágenes WeLearn.
El sitemap registra las 42 páginas y sus imágenes para descubrimiento web y en
Google Images. No requiere migraciones, variables ni servicios externos.

Validaciones previas: guardián específico del ecosistema, navegación, base SEO,
catálogo de práctica, vocabulario, baseline productivo, TypeScript y build Webpack
de 2.587 páginas; smoke HTTP de HTML, PDF, imagen y sitemap; recorrido funcional
desktop y móvil a 390 × 844; quiz con retroalimentación y avance; trazabilidad
entre contextos; cero errores o advertencias de consola. Decisión de integración:
`MERGE`. La implementación se integró inicialmente en `main` como `d4ab165e`.
El deployment definitivo de Vercel y el smoke público se registrarán al terminar
la publicación.

## Hojas PDF Goethe y TOEFL — 19 de septiembre de 2026

`codex/goethe-toefl-worksheets-20260919` partió de `origin/main` en `d729dbc3`.
Estado: `DESPLEGADO`. Alcance: hojas PDF de estudiante Goethe A1 y TOEFL iBT 2026,
botones de descarga en sus prácticas y guardián `check:exam-worksheets`. No requiere
variables ni migraciones. El [PR #15](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/15)
pasó baseline, catálogo, TypeScript y build completo en GitHub Actions; se integró por
squash a `main` como `d5c01dc6670308da89262e7b64b3aaf5f9f3f71a`.
Vercel publicó ese commit desde `main` con deployment
[`dpl_C1k3HiYByqxzRgTrEz7NtEzADGpM`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/C1k3HiYByqxzRgTrEz7NtEzADGpM)
en estado `Ready` y asignó `www.idiomaswl.com` e `idiomaswl.vercel.app`.
El smoke productivo pasó en 25 rutas y 17 audios protegidos. En el navegador público
se descargaron y comprobaron Goethe Hören Teil 1 (5 páginas), TOEFL completo
(36 páginas) y TOEFL Listening independiente (16 páginas). Vercel mostró 0 % de
errores en el resumen del proyecto tras el despliegue. El preview del PR fue omitido
por la configuración de build; la validación previa se hizo en CI y navegador local.

## Parche activo de seguridad — 19 de septiembre de 2026

`codex/private-cycle-audio-20260919` parte de `origin/main` en `9cc951a8`.
Estado: `EN_VALIDACION`. Alcance: bucket `cycle-audio`, rutas de audio del ciclo
coreano y panel administrativo. Dependencia externa: migración de Supabase
`20260920032155_private_cycle_audio.sql`, que solo se aplica después de
desplegar y verificar las nuevas rutas. Validaciones: catálogo, TypeScript,
pruebas de privacidad de audio y build Webpack aprobados. No requiere nuevas
variables. Orden, pruebas de permisos y reversión:
[`SEGURIDAD-AUDIO-CICLO-2026-09-19.md`](SEGURIDAD-AUDIO-CICLO-2026-09-19.md).

## Expansión Goethe A1 a diez sets — 24 de septiembre de 2026

`codex/goethe-a1-sets-8-10` parte de `origin/main` en `57fcb34b`.
Estado: `DESPLEGADO`. Responsable: Codex. Alcance: sets originales A1 8–10,
catálogo de examen y práctica por destreza, imágenes, scoring, guiones y fábrica de
audio. Compartidos: `package.json`, registros centrales de mocks y este documento.
No requiere migraciones ni variables nuevas. Dependencia externa: créditos de
ElevenLabs para producir Hören; hasta entonces los tres sets publican Lesen,
Schreiben y Sprechen y bloquean automáticamente Hören y el simulacro completo.
Validaciones del 24 de septiembre: banco Goethe y originalidad 3–10, scoring,
práctica por Teil, PDFs estudiantiles, catálogo protegido, TypeScript, prebuild
global y build Webpack de 2.563 páginas; smoke local 200 en hub, biblioteca,
Lesen del set 8 y Sprechen del set 10, con redirecciones protegidas para Hören y
los simulacros sin audio. Decisión de integración: `MERGE` desde la base vigente.
La rama quedó respaldada en GitHub y se integró por fast-forward en `main` como
`05ae3e5e`. Vercel publicó ese commit desde `main` en el deployment
[`Bi5txHMcTQSfgjFZhnxQ3Wc6k14p`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/Bi5txHMcTQSfgjFZhnxQ3Wc6k14p),
estado `success` a las 22:13:54 UTC. El smoke público devolvió HTTP 200 en el hub,
la portada y las bibliotecas Goethe, Lesen Set 8, Schreiben Set 9 y Sprechen Set 10;
la imagen de tarjetas del Set 10 respondió `image/png`. El catálogo mostró Set 10
y `Audio pendiente`, Hören no enlazó los sets 8–10 y las rutas directas sin audio
emitieron los meta-redireccionamientos protegidos esperados.
Detalle editorial, prompts de imagen, hashes de audio y procedimiento:
[`GOETHE-A1-SETS-8-10.md`](GOETHE-A1-SETS-8-10.md).

## Práctica Goethe A2 y catálogo A1–B2 — 24 de septiembre de 2026

`codex/goethe-a2-production` partió de `origin/main` en `092fefda` e integra la
fábrica editorial A2 aprobada. Estado: `DESPLEGADO`. Responsable: Codex.
Alcance: navegación de práctica Goethe A1, A2, B1 y B2; bibliotecas A2 por set y
Teil para Lesen, Schreiben y Sprechen; y diez simulacros A2 visibles pero
bloqueados en Exámenes. Hören A2 y cualquier acceso al examen completo permanecen
cerrados hasta producir y aprobar sus audios. La práctica por destreza es gratuita;
el flujo de resultados, acceso y pagos de los exámenes completos no se modifica.
No requiere migraciones ni variables nuevas. La publicación está protegida por un
registro separado de release de práctica, de modo que habilitar una destreza nunca
habilita accidentalmente un mock completo. Validaciones: 21/21 pruebas de
estructura, scoring, originalidad y sesgos; guardianes Goethe y catálogo; TypeScript;
ESLint focalizado; build Webpack de 2.584 páginas; y recorrido visual local del hub,
bibliotecas, tiempos por Teil, redirección heredada de A1 y niveles bloqueados.
La implementación se integró en `main` como `b794f4f9`; los ajustes finales de copy
y límite SEO quedaron en `841761d1`. Vercel publicó este último commit en
[`dpl_FXafrB1G88nkZZBsz7T9LkUHUfqd`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/FXafrB1G88nkZZBsz7T9LkUHUfqd),
estado `success`. El smoke público confirmó el hub A1–B2, diez sets de Lesen,
Schreiben y Sprechen A2, editor de escritura, grabador oral, resultado gratuito sin
muro de pago, redirección heredada de A1 y cierre efectivo de Hören y de las rutas de
examen completo. Los diez simulacros A2 aparecen bloqueados en el catálogo de
Exámenes con audio pendiente.

Actualización editorial del 24 de septiembre: `codex/goethe-a2-editorial-ui`
rediseña exclusivamente la práctica A2 como hojas de candidato WeLearn, sin usar
logos ni páginas oficiales. Lesen distingue visualmente artículo, directorio,
correo y anuncios; las preguntas recuperan numeración y casillas A/B/C; Schreiben
y Sprechen comparten la misma jerarquía de Teil y papel editorial. Estado:
`DESPLEGADO`. Vercel publicó desde `main` el mismo commit que contiene este registro
y el smoke público se ejecutó sobre
`/examenes/goethe/practica/a2-2?mode=practice&skill=reading` y `skill=writing`.
Validaciones: 21/21 harness A2, guardianes Goethe y catálogo, TypeScript, build
Webpack de 2.584 páginas y recorridos visuales desktop y móvil sin desbordamiento.
No cambian respuestas, scoring, pagos ni los bloqueos de Hören y examen completo.

Actualización responsive del 25 de septiembre: `codex/goethe-a2-official-layout`
mantiene Schreiben sin cambios y corrige la respiración visual de Lesen en móvil.
El directorio de Teil 2 apila rótulo y descripción sin colisiones; Teil 4 separa
los enunciados 16–20 y elimina los ordinales duplicados del contenido. Sprechen
recupera el control de aleatoriedad de A1 en sus tres Teile y evita repetir la
selección consecutiva. Estado: `DESPLEGADO`. La implementación quedó en
`569db5be` y el árbol publicado en `main` en `08c848db`. Vercel publicó este SHA
como `Ready` y `Current` en
[`dpl_4mo2ZS3rmeU2VU1j7jqS1fKH91LZ`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/4mo2ZS3rmeU2VU1j7jqS1fKH91LZ),
asignado a `www.idiomaswl.com`. Validaciones: 21/21 harness A2, guardianes
Goethe y catálogo, TypeScript, build Webpack de 2.584 páginas, prueba responsive
local a 390 × 844 sin desbordamiento y smoke público de Lesen y Sprechen. En el
smoke, Lesen mostró numeración limpia 16–20 y Sprechen ofreció tres controles de
azar con cambio verificado de tarjeta. Hören y el examen completo siguen
bloqueados; pagos, scoring y rutas protegidas no cambian.

Actualización web nativa del 27 de septiembre: `codex/goethe-a2-web-native`
mantiene el cuadernillo A2 aprobado como referencia opcional (`layout=sheet`),
pero presenta por defecto Lesen, Schreiben y Sprechen dentro de la experiencia
web de IdiomasWL. El contenido, la estructura Goethe, las respuestas y el scoring
no cambian. Lesen usa paneles de lectura y preguntas coordinados; Schreiben usa un
espacio de consigna y respuesta; Sprechen conserva los tres controles aleatorios
de A1. Estado: `DESPLEGADO`. La implementación entró en `main` en `cbdeebe3`.
Validaciones: harness A2 y guardianes de catálogo, TypeScript, build Webpack de
2.584 páginas, y recorridos funcionales desktop y móvil. Hören y el examen
completo siguen bloqueados; pagos y rutas protegidas permanecen sin cambios.

## Mock maestro Goethe B1 — 27 de septiembre de 2026

`codex/goethe-b1-master-20260927` partió de `origin/main` en `ce6eee65`.
Estado: `DESPLEGADO`. Responsable: Codex. Alcance: primer mock maestro B1 original,
navegación por módulos, presentación web IdiomasWL y cuadernos PDF. En Exámenes,
el mock completo aparece bloqueado y sin enlace porque Hören todavía no dispone de
guiones ni pistas aprobadas. En Práctica B1 están publicados Lesen, Schreiben y
Sprechen; Hören muestra únicamente su arquitectura de cuatro partes y 30 tareas,
sin reproductores ni acceso ejecutable. No cambian pagos ni se añaden variables,
migraciones o servicios externos.

La implementación y la corrección de visibilidad entraron en `main` mediante los
commits `37a05d97` y `1271c72a`. Vercel publicó el segundo desde `main` en el
deployment
[`5JnedE7ZJ83LTzGhf5cXYZsapH9a`](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/5JnedE7ZJ83LTzGhf5cXYZsapH9a),
estado `success`. Pasaron 6/6 pruebas B1, catálogo protegido de 465 temas, contrato
PDF de 60 sets, TypeScript, build Webpack local y los jobs de GitHub
`baseline-and-types` y `production-build`. El smoke público confirmó la tarjeta B1
bloqueada y sin enlace en Exámenes; los enlaces de Lesen, Schreiben y Sprechen en
Práctica; un botón PDF en cada destreza; tres áreas de respuesta en Schreiben;
cuatro partes de Hören sin controles; cero errores de consola y cero desbordamiento
horizontal a 390 × 844.

## Presencia en tiempo real del sitio — 24 de septiembre de 2026

`codex/live-presence-admin-20260924` parte de `origin/main` en `bfebab2d`.
Estado: `DESPLEGADO_PRODUCCION`. Responsable: Codex. Alcance: medición anónima de sesiones
activas, detección estimada de bots, API administrativa y tarjeta en
`/dashboard/admin`. Compartidos reservados: `src/app/layout.tsx`, `src/proxy.ts`,
migraciones de Supabase y este documento. Requiere una migración nueva, sin
variables adicionales. La medición no conserva IP, correo ni user-agent; solo un
identificador irreversible, el tipo estimado, la ruta actual y marcas de tiempo.
La migración `20260924233546_live_site_presence.sql` se aplicó en Supabase
producción. Verificación: seis columnas esperadas, RLS activo, `anon` y
`authenticated` sin privilegios, `service_role` con acceso explícito, tres
índices y cero filas iniciales. Los asesores de seguridad y rendimiento no
reportaron errores ni advertencias para `site_presence`. Validación local:
5/5 pruebas de presencia, TypeScript, ESLint focalizado, catálogo de prácticas,
build completo de Next.js y smoke visual/HTTP. Integrado en `main` por el commit
`2e608ac0`; el deployment productivo final también contiene el commit posterior
`38f46db8`. Vercel `3LKF2yaNEyLhfwuQDof8zknsmRPm` quedó `Ready`, `Latest` y
`Current` para `www.idiomaswl.com`. Smoke final: página pública `200`, heartbeat
humano `204`, visita bot `200`, API administrativa anónima `403` y panel anónimo
redirigido a `/login`. Supabase confirmó filas recientes tanto `person/heartbeat`
como `bot/request`.

## 1. Resultado que debe producir este plan

El sistema de trabajo debe garantizar simultáneamente que:

1. todo trabajo sabe si está en borrador, listo, integrado o desplegado;
2. ninguna rama antigua puede borrar silenciosamente contenido que ya vive en `main`;
3. producción siempre corresponde a un commit identificable de `origin/main`;
4. el trabajo local, incluidos los archivos sin commit y los worktrees de `/tmp`, tiene respaldo recuperable;
5. cada subsistema tiene guardianes que detectan desapariciones antes del merge y pruebas de humo después del despliegue;
6. una rama no se declara terminada hasta registrar commit de `main`, despliegue y verificación de producción.

`main` remoto es la fuente de verdad de producción. Una rama, un worktree, un documento o una captura de pantalla nunca sustituyen esa evidencia.

## 2. Problemas que corrige

El estado auditado mostró cinco fallos de proceso:

- ramas activas creadas cientos de commits antes de `origin/main`;
- trabajos terminados que solo existen en ramas o en archivos sin commit;
- ramas cuyo nombre ya no describe los parches únicos que conservan;
- documentos que dicen «no desplegado» aunque el trabajo sí está en `main`;
- CI que hoy comprueba catálogo y TypeScript, pero no ejecuta el build completo ni verifica producción después del despliegue.

Por eso no se debe responder «¿está publicado?» mirando el nombre de una rama. La única respuesta válida se construye con alcance Git, SHA de `main`, metadatos de Vercel y una prueba de ruta.

## 3. Protocolo de comunicación entre ramas

### 3.1 Estados obligatorios

Todo trabajo debe tener exactamente uno de estos estados en el registro central:

| Estado | Significado | Puede mezclarse en `main` |
|---|---|---|
| `BORRADOR` | Contenido incompleto o exploratorio. | No |
| `EN_CURSO` | Implementación activa con alcance definido. | No |
| `EN_VALIDACION` | Código completo; faltan guardianes, revisión editorial o prueba visual. | No |
| `LISTO_PARA_INTEGRAR` | Actualizado desde `origin/main` y todas las puertas están en verde. | Sí, mediante PR o integración controlada |
| `INTEGRADO` | El commit es alcanzable desde `origin/main`; aún no se ha probado producción. | Ya está en `main` |
| `DESPLEGADO` | Vercel sirve el commit esperado y las pruebas de humo pasaron. | Estado final publicable |
| `BLOQUEADO` | Falta una decisión, migración, secreto, activo o permiso externo. | No |
| `SUSTITUIDO` | Otro trabajo en `main` reemplaza esta propuesta. | No |
| `ARCHIVADO` | Conservado únicamente para recuperación o auditoría. | No |

La palabra «hecho» queda reservada para `DESPLEGADO`. Un commit de una rama limpia puede estar listo, pero no está hecho en producción.

### 3.2 Registro central

Cada rama activa debe tener una fila en el registro con estos campos:

- identificador del trabajo;
- rama y SHA actual;
- SHA de `origin/main` usado como base;
- estado;
- responsable o agente activo;
- subsistemas y rutas afectadas;
- archivos compartidos que puede modificar;
- dependencias con otras ramas;
- migraciones, variables o activos externos;
- validaciones ejecutadas y fecha;
- decisión de integración: `MERGE`, `CHERRY_PICK`, `REIMPLEMENTAR` o `ARCHIVAR`;
- SHA final en `main`;
- ID/URL del despliegue de producción;
- resultado de las pruebas de humo.

El registro se actualiza al iniciar trabajo, al entregar una rama, al integrar y al verificar producción. Una fila sin actualización durante 72 horas se marca para reconciliación.

### 3.3 Inicio de una rama

Secuencia obligatoria:

```bash
git fetch origin
git switch main
git pull --ff-only origin main
git switch -c <tipo>/<alcance>-<fecha>
git push -u origin HEAD
```

Si `main` está ocupado por otro worktree, la rama se crea directamente desde `origin/main` en un worktree nuevo. Nunca se parte de una rama de trabajo antigua para ahorrar tiempo.

Al crearla se registra:

```text
Base: <sha de origin/main>
Alcance: <rutas y subsistemas>
Compartidos: <archivos que pueden chocar>
Estado: EN_CURSO
Dependencias: <ramas o ninguna>
```

### 3.4 Reserva de archivos compartidos

Antes de tocar cualquiera de estas áreas, la rama debe declararlo en el registro:

- `package.json`, `package-lock.json` y `vercel.json`;
- `src/app/sitemap.ts`, `src/app/layout.tsx` y navegación global;
- `src/styles/practica-ui.css` y motores compartidos de Práctica;
- registros centrales de Habla, Lectura, Escucha, quizzes y simulacros;
- acciones de pagos, autenticación, Supabase y migraciones;
- scripts incluidos en `prebuild`;
- documentos de estado de producción.

Dos ramas pueden avanzar en paralelo, pero no pueden integrar cambios incompatibles sobre un archivo compartido sin una reconciliación explícita sobre el `main` más reciente.

### 3.5 Entrega entre agentes o sesiones

Toda entrega debe incluir este bloque:

```text
Rama/SHA:
Base origin/main:
Estado:
Objetivo logrado:
Pendiente real:
Rutas afectadas:
Archivos compartidos:
Validaciones:
Migraciones/variables:
Riesgos conocidos:
Siguiente acción exacta:
```

No se entrega una tarea diciendo solamente «está en la rama». La persona que recibe debe poder decidir si rebasar, validar, integrar, sustituir o archivar sin reconstruir la historia.

### 3.6 Comunicación entre ramas

- Las ramas no se usan como buses de integración permanente.
- `origin/main` es el único punto de convergencia.
- Un `cherry-pick` entre ramas se registra con SHA de origen y razón.
- Una rama no puede incorporar otra rama antigua completa si solo necesita uno o dos parches.
- Si una rama está más de 20 commits detrás de `origin/main`, entra en `RECONCILIACION_OBLIGATORIA`.
- Si está más de 100 commits detrás, no se mezcla: se extraen parches y se reimplementan sobre una rama nueva.
- Los worktrees bajo `/tmp` deben tener rama remota desde el primer bloque funcional; el directorio temporal no es respaldo.

## 4. Plan de configuración

### 4.1 GitHub y protección de `main`

Configuración objetivo del repositorio canónico:

| Ajuste | Objetivo |
|---|---|
| Rama de producción | `main` únicamente |
| Force-push | Deshabilitado |
| Eliminación de `main` | Deshabilitada |
| PR antes de integrar | Obligatorio salvo recuperación urgente documentada |
| Rama actualizada | Exigir que el HEAD del PR incluya `origin/main` reciente |
| Historial | Lineal o fast-forward verificable |
| Conversaciones | Resueltas antes del merge |
| Checks requeridos | Baseline, catálogo, TypeScript, build y smoke de preview |
| Administración | Las reglas también aplican a administradores |

La plantilla de PR debe pedir base SHA, rutas afectadas, eliminaciones, guardianes, migraciones, capturas relevantes y plan de rollback.

### 4.2 CI obligatoria

Implementado el 25 de agosto de 2026 en `.github/workflows/content-integrity.yml`,
`config/production-baseline.json` y `scripts/check-production-baseline.mjs`.

El workflow actual de integridad cubre `check:practica-catalog` y TypeScript. Debe dividirse en cuatro puertas requeridas:

1. **Baseline de producción**
   - comprueba rutas, componentes, datos y cantidades mínimas declaradas en un manifiesto versionado;
   - falla ante la eliminación de cualquier activo protegido;
   - comprueba que no bajaron umbrales ni se retiraron scripts del `prebuild`.

2. **Integridad rápida**
   - `npm ci`;
   - `npm run check:practica-catalog`;
   - `npx tsc --noEmit --pretty false`;
   - guardianes específicos según las rutas modificadas.

3. **Build completo**
   - `npm run build`, que ejecuta todo el `prebuild`;
   - conserva el resumen de rutas y el resultado de los guardianes como artefacto del PR.

4. **Preview y humo**
   - prueba las rutas tocadas;
   - prueba una muestra fija de rutas protegidas no relacionadas con el cambio;
   - comprueba código HTTP, canonical, contenido marcador y ausencia de errores críticos.

No se permite «arreglar» CI bajando mínimos, quitando checks de `prebuild` o excluyendo el subsistema que falla. Una excepción exige decisión explícita en el registro.

### 4.3 Manifiesto de baseline

Implementado en `config/production-baseline.json`. La comparación contra la rama base impide
retirar rutas, archivos, marcadores, checks o mínimos protegidos dentro de un PR.

Debe existir un manifiesto legible por máquina con, al menos:

- las 24 rutas y 480 audios de Escucha;
- las colecciones publicadas de Habla y sus rutas;
- los 465 o más temas de gramática;
- Lectura, Escritura, Vocabulario, Historias y PDFs;
- IELTS, TOEFL, ICFES, SAT y Nivel Radar;
- Home, resultados, navegación, landings, blog, precios y pagos;
- sitemap, canonicals, metadatos y rutas locales;
- migraciones de Supabase requeridas por funcionalidades visibles.

Cada adición a producción actualiza el manifiesto en el mismo PR. Un despliegue nuevo no puede reducirlo salvo una retirada aprobada y documentada.

### 4.4 Vercel

Configuración y comprobaciones objetivo:

- proyecto conectado únicamente a `idiomaswlduartekorzh/idiomaswl`;
- rama de producción: `main`;
- ningún despliegue directo desde un árbol local sin commit;
- previews para ramas de integración; ramas de generación pesada pueden deshabilitar previews de forma explícita;
- el despliegue de producción debe registrar `gitSource.ref=main` y el SHA esperado;
- los dominios `idiomaswl.com`, `www.idiomaswl.com` e `idiomaswl.vercel.app` deben apuntar al mismo despliegue aprobado;
- después de cada despliegue se ejecutan pruebas de humo y se registra el deployment ID;
- si falla una ruta protegida, se revierte el commit o se hace rollback del artefacto; nunca se corrige con force-push.

### 4.5 Supabase y configuración externa

Un trabajo con migración, RLS, webhook, secreto o variable no puede pasar de `EN_VALIDACION` a `LISTO_PARA_INTEGRAR` hasta registrar:

- migración exacta y orden de aplicación;
- entorno donde se verificó;
- compatibilidad hacia atrás;
- rollback o corrección hacia delante;
- variables requeridas sin exponer valores;
- prueba de permisos y webhook cuando corresponda.

El código visible no se despliega antes de que la dependencia externa esté preparada o sea tolerante a su ausencia.

## 5. Plan de restablecimiento

### Fase 0 — Congelar y respaldar

Durante la ventana de recuperación no se integran nuevas funcionalidades en `main`.

1. Actualizar referencias remotas.
2. Crear ramas `archive/recovery-<fecha>-<origen>` para commits locales únicos.
3. Respaldar por separado el diff binario y los archivos sin seguimiento del árbol sucio.
4. Empujar a `origin` todas las ramas activas que viven en `/tmp`.
5. Registrar SHA, estado y worktree de cada trabajo.
6. No hacer `reset`, `clean`, `stash drop` ni borrar worktrees hasta cerrar la recuperación.

Los archivos de salida, capturas y auditorías se separan del código de producto. Un respaldo puede contenerlos; una rama de publicación no.

### Fase 1 — Confirmar la línea base

1. Verificar que Vercel sirve el SHA actual de `origin/main`.
2. Ejecutar guardianes y build sobre un worktree limpio de ese SHA.
3. Probar las rutas protegidas y registrar el resultado.
4. Corregir documentos de estado obsoletos.
5. Crear el manifiesto de baseline desde lo que realmente está en producción.

### Fase 2 — Integrar protección antes que contenido

Orden recomendado:

1. plan, registro y plantilla de PR;
2. guardrails SEO y de landings, reconciliados con el `package.json` actual;
3. baseline de producción y CI completa;
4. smoke tests posteriores al despliegue;
5. protección de rama y configuración Vercel.

Así, los trabajos recuperados después quedan protegidos inmediatamente.

### Fase 3 — Recuperar trabajos limpios y actuales

Cada unidad se integra por separado desde una rama nueva basada en `origin/main`:

1. confirmar intención de publicación;
2. rebase o recreación sobre el SHA actual;
3. revisión de diferencias contra producción;
4. guardianes específicos, TypeScript y build;
5. preview y prueba visual;
6. integración en `main`;
7. despliegue y smoke;
8. actualización a `DESPLEGADO`.

Las primeras candidatas se enumeran en el registro: Ideas avanzadas, protecciones SEO y, cuando complete su colección y auditoría, Habla Alemán A2.

### Fase 4 — Extraer parches de ramas antiguas

No se mezclan ramas con cientos de commits de atraso. Para cada parche:

1. identificar los commits `+` de `git cherry origin/main <rama>`;
2. comprobar si la funcionalidad ya existe de otra forma en `main`;
3. clasificar como `SUSTITUIDO`, `CHERRY_PICK` o `REIMPLEMENTAR`;
4. aplicar solo el cambio mínimo en una rama de recuperación nueva;
5. validar contra el baseline actual.

Esto aplica a rendimiento del home, canonicals SEO, puentes comerciales, mejoras históricas de gramática, SAT adaptativo y el piloto de registro/pagos.

### Fase 5 — Separar el árbol local mezclado

El árbol principal auditado contiene tres clases de cambios y no debe convertirse en un solo commit:

1. archivos idénticos a `origin/main`, que se descartan del rescate;
2. correcciones pequeñas posiblemente válidas, que se reimplementan una por una;
3. versiones antiguas que eliminarían Wompi, multilingüismo o el sistema PDF actual, que no se integran.

Cada corrección válida recibe su propia rama, prueba y fila del registro. El respaldo original se conserva hasta verificar producción.

### Fase 6 — Archivar y cerrar

Una rama solo se archiva cuando:

- su trabajo está `DESPLEGADO`, `SUSTITUIDO` o rechazado explícitamente;
- el registro contiene la decisión y evidencia;
- no tiene commits o archivos sin respaldo;
- el documento del subsistema refleja el estado final.

Las ramas `archive/` no se borran. Las ramas de trabajo pueden eliminarse del remoto después de crear la referencia de archivo necesaria.

## 6. Puertas de aceptación por integración

Puertas comunes:

```bash
git fetch origin
git rebase origin/main
npm run check:practica-catalog
npx tsc --noEmit --pretty false
npm run build
```

Además:

- Habla: `npm run check:habla-acompanada` y el `check:habla-release:<objetivo>` correspondiente;
- SAT: catálogo, fábrica, examen, superhub y adaptativo;
- TOEFL/IELTS/ICFES: guardianes y pruebas específicas, más migraciones si existen;
- SEO/landings: auditoría de snippets, canonicals, rutas locales y sitemap;
- pagos: configuración, checkout, webhook, persistencia, RLS y entorno;
- UI: preview responsive, teclado, contraste, reducción de movimiento y errores de consola.

Si el `prebuild` o el build generan archivos, el árbol debe quedar limpio o el PR debe incluir los derivados esperados.

## 7. Prueba posterior al despliegue

Dentro de los diez minutos posteriores a Vercel `READY`:

1. confirmar deployment ID, `gitSource.ref` y SHA;
2. probar las rutas nuevas;
3. probar Home, Práctica, Precios, Blog y autenticación básica;
4. probar una ruta por subsistema protegido;
5. revisar respuestas 4xx/5xx y errores de runtime;
6. registrar resultado en el inventario.

Si falla algo protegido:

1. detener nuevas integraciones;
2. marcar el trabajo `BLOQUEADO_PRODUCCION`;
3. ejecutar rollback/revert;
4. comprobar que el baseline anterior volvió;
5. corregir desde una rama nueva sin reescribir `main`.

## 8. Responsabilidades

| Responsabilidad | Quién la asume |
|---|---|
| Decisión de producto: publicar, aplazar o retirar | José David |
| Exactitud pedagógica/editorial | Responsable académico del subsistema |
| Registro de rama y entrega | Agente que crea o modifica la rama |
| Reconciliación con `origin/main` | Autor de la integración |
| Validaciones y evidencia | Autor de la integración |
| Configuración GitHub/Vercel/Supabase | Responsable técnico con acceso |
| Smoke de producción y cierre del registro | Responsable del despliegue |

Ningún agente puede declarar una tarea `DESPLEGADA` solo porque el build terminó o porque hizo push.

## 9. Orden de ejecución recomendado

1. Respaldar la rama principal antigua y su árbol sucio.
2. Publicar este plan y el registro en una rama basada en `origin/main`.
3. Corregir estados documentales obsoletos.
4. Integrar guardrails y baseline.
5. Configurar checks requeridos y protección de `main`.
6. Recuperar candidatos actuales, uno por uno.
7. Auditar parches únicos de ramas antiguas.
8. Separar y rescatar cambios locales válidos.
9. Archivar lo sustituido.
10. Ejecutar una auditoría final producción ↔ `origin/main` ↔ registro.

## 10. Definición de terminado

La recuperación termina cuando:

- no existen ramas activas sin fila de registro;
- no existen worktrees temporales sin respaldo remoto;
- todo trabajo revisado está `DESPLEGADO`, `BLOQUEADO`, `SUSTITUIDO` o `ARCHIVADO`;
- producción sirve exactamente un SHA de `origin/main`;
- CI impide reducir el baseline;
- el smoke posterior al despliegue está automatizado;
- los documentos de subsistema coinciden con Git y producción;
- un despliegue nuevo puede añadir trabajo, pero no hacer desaparecer trabajo aprobado sin una retirada explícita.

## 11. Entrega activa — gramática francesa B2–C2

- Rama: `codex/french-b2-c2-complete-curriculum`.
- Alcance: 90 lecciones, 30 por nivel B2, C1 y C2, con interfaz y contenido en
  francés, explicación pedagógica, mapa visual específico, seis etapas de
  práctica y al menos 30 decisiones de aprendizaje por tema.
- Recursos: 270 PDF editoriales (cours complet, cahier d’exercices y corrigé),
  entre 8 y 20 páginas, con texto extraíble. Los audios quedan expresamente
  aplazados y no se anuncian todavía.
- SEO/GEO: canonicals estables, metadatos franceses, `LearningResource`,
  `ImageObject`, `HowTo`, breadcrumbs, sitemap derivado del registro e
  interlinking de A1 a C2.
- Puertas locales superadas: guardián francés 90/270, controles de catálogo y
  SEO, regresión inglesa, TypeScript y build Next.js de 3.048 páginas.
- Integración: implementación `92a943b24d532dcc5c186d2297c2fd6c089f6f95`,
  promoción exclusiva de `main` `6b1923a53d5f17ab883e1d875e789068698f9ff0`
  y revisión editorial final
  `aabc9223ca07b13f4e30033d89ae732914c883e4`.
- Evidencia de producción: GitHub `baseline-and-types` y `production-build` en
  verde; Vercel deployment `EStoG3v2am1tWXCSzWgetDvBE5Gu` completado. El smoke
  confirmó HTTP 200 en 90/90 lecciones, tres PDF y un recurso visual por tema,
  además de 30 enlaces únicos en cada índice B2, C1 y C2.
- Estado: `DESPLEGADO`.

## Conjugador de ocho idiomas — 1 de diciembre de 2026

- Estado `DESPLEGADO`. Responsable Codex. Rama `codex/conjugador-en-fr`, actualizada desde `origin/main@797d1289c` e integrada por avance rápido como `main@f5538793086a5e89ac3d1ef9d774d4068784c181`.
- `/conjugador` y `/api/conjugador` cubren 85.171 fichas en inglés, francés, alemán, portugués de Brasil, italiano, ruso, japonés y coreano. Herramientas muestra ocho tarjetas con enlaces HTML directos. Cada idioma tiene título, descripción, URL canónica y migas de navegación propias, y figura en el sitemap. Cada lista incluye las atribuciones y licencias de sus datos.
- Pasaron 14 pruebas de regresión, la auditoría estructural de las 85.171 fichas, los índices reproducibles, ESLint y TypeScript de los archivos afectados. Pasaron los controles de catálogo, navegación y SEO. En Chromium se abrió una ficha de cada idioma desde una forma conjugada, incluidos los tres idiomas nuevos a 320 px. Se comprobó el manejo de composición IME y de rutas con caracteres nativos.
- Producción. El [despliegue de Vercel](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/7nhANuhEhfR1M3aeaXSPi49ajLQs) compiló ese commit y se asignó a `www.idiomaswl.com`. Se verificaron los ocho enlaces en el HTML de Herramientas, las canónicas, las migas estructuradas, `robots.txt` y el sitemap. En Chromium pasaron los ocho recorridos públicos desde Herramientas hasta la ficha, incluidas pruebas a 320, 390 y 1280 px.

### Resaltado de las formas verbales

- Estado `EN_VALIDACION`. Rama `codex/conjugador-en-fr`, con base actualizada a `origin/main@6e0ff2623`.
- Las fichas muestran las terminaciones en rojo con subrayado continuo y los cambios de la forma en azul con subrayado punteado. El resaltado se genera al renderizar las formas existentes y se omite cuando no hay una separación reconocible.
- Verificación local en Chromium de las 32 combinaciones de ocho idiomas, anchos de 320 y 1280 px y modos claro y oscuro. Las muestras incluyeron `harnesses`, `harnessed`, `harnessing` y `arbeitet`. Contraste mínimo 7:1, ocho enlaces desde Herramientas y cero errores de JavaScript. Pasaron las 15 pruebas del conjugador, ESLint, TypeScript de los archivos afectados y el control del catálogo de práctica.
