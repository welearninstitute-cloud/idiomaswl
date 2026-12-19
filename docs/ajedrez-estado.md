# Estado del entrenador de ajedrez

## Animaciones de táctica y celebración · 19 de diciembre de 2026 · Integración con ChatLab

La rama `codex/elo-ritmo-20261219` incorpora la corrección de caché de
Misión Elo. Esta versión del entrenador usa `matecraft-shell-v18`.
El conjunto de archivos nuevos y modificados se identifica con `20261219d`.

- En Tácticas, un acierto muestra el motivo sobre las casillas pertinentes.
  La respuesta automática deja tiempo para observarlo. Una jugada preparatoria
  se indica solo con su trayecto. Si hay mate, la onda precede al dibujo.
- En los ejercicios, **Show solution** inicia un repaso que no registra
  aciertos ni puntos. Las flechas recorren la línea, **Replay move** repite la
  jugada y **See the tactic** salta al motivo cuando ocurre en otro momento.
  **Restart** permite volver a intentarlo. Las piezas no aceptan jugadas durante
  el repaso. Se espera al giro del tablero antes de aceptar entradas.
- En Misión Elo se anotan las posiciones tácticas identificadas al confirmar
  un acierto o repasar su solución. En las variantes de juego libre se puede
  pulsar el nombre del motivo para ver el momento clave. La previsualización y
  las preguntas a ciegas no revelan las respuestas. La puntuación se conserva.
- El caballo, el alfil y la reina celebran con movimientos originales en el
  panel de respuesta. El entrenador celebra al resolver el ejercicio o la
  variante. Conceptos y Misión Elo celebran respuestas correctas. Consultar
  una solución no activa el baile. Con movimiento reducido se usa una pose
  fija y el diagrama permanece legible.
- `node scripts/test-tactic-geometry.mjs` recorre 1.241 ejercicios con
  chess.js y comprueba 1.595 diagramas. `tests/e2e/chess-tactical-feedback.spec.ts`
  cubre las nueve categorías, el bloqueo de puntos, la orientación, el
  movimiento reducido y el repaso sin celebraciones en Skills. Las pruebas
  locales usan los archivos públicos en sus marcos de práctica. El build del
  sitio completo queda para la preparación del lote.

## Producción del 19 de diciembre de 2026

[Versión publicada](https://vercel.com/idiomaswl/idiomaswl/4eyjxQooKHpoGnh7EuELjsQa1CXB)
en `www.idiomaswl.com`, `main@0a43cef4`. En una sesión nueva se probó la
selección de la torre, la vista previa, el impacto de Rc8#, el cambio entre
inglés y español y el tablero a ciegas. Al recargar en el reto 14 se recuperó
la posición. La ronda con seis pistas terminó sin ofrecer una cifra por falta
de evidencia y permitió repasar el Gambito de Rey.

### Regreso desde el entrenador anterior

En local se reprodujo un fallo si el navegador usó el entrenador con
`matecraft-shell-v15`, después abrió el test anterior y regresó directamente al
test nuevo. El script guardado de inicio entrega una función en lugar de las
posiciones de control. Al confirmar el reto 13 falla la preparación del 14.

Para recuperar una ronda en esa situación, abrir [Mates](https://www.idiomaswl.com/kids/ingles-ajedrez/practica/actividad/mate),
esperar a que cargue el tablero y volver a abrir [Misión Elo](https://www.idiomaswl.com/herramientas/ajedrez/test-elo)
en otra pestaña. Se comprobó en local que se conservan las primeras 12
respuestas y se puede repetir el reto 13 y llegar al 40 sin borrar datos.

La rama local `codex/elo-cache-20261219` incluye identificadores de versión
en las URL de los scripts y los dos bancos de datos para evitar la mezcla.
Se probaron la transición desde v15 y la ronda de 40 retos. La prueba de
navegador bloquea las URL sin versión de los recursos antiguos. La corrección
queda para el próximo despliegue autorizado.

## Integración con ChatLab en ocho idiomas · 19 de diciembre de 2026

Se integró `publish/main@6bf02f82` con `a5221fac`. La portada de Práctica,
el código de ChatLab y sus archivos públicos coinciden con la base de main.
Se comprobaron los enlaces de Historias, B1 y B2 en los ocho idiomas y se
abrió cada versión de ChatLab en el navegador. Kids enlaza al test y al menú
de Ajedrez. Herramientas → Ajedrez ofrece las siete opciones.

Al sustituir las piezas temporales por los gráficos definitivos o cambiar el
ancho, el entrenador mantiene elevada la pieza seleccionada. Deja de observar
el tablero al cancelar la selección o jugar. La prueba de regresión retrasa
la descarga del gráfico y cambia el ancho antes de completar el mate.
Los scripts modificados usan `20261219b` y la caché `matecraft-shell-v17`.

## Ubicación de los accesos · 19 de diciembre de 2026

Por decisión del propietario, `/practica` se dedica a idiomas y exámenes.
Mantener Misión Elo y las actividades de ajedrez en Herramientas y Kids.
Al integrar cambios de ajedrez, comprobar que no se reintroduzcan las tarjetas
ni la mención al tablero en `practica/PracticaClient.tsx`.

## Selección y mate · 19 de diciembre de 2026 · Solo local

En Herramientas → Ajedrez, Misión Elo y las seis actividades comparten colores,
piezas y disposición del tablero. Los tres retos para niños usan las mismas
piezas y conservan las instrucciones y el teclado. Las rutas y las claves de
progreso siguen iguales.

- `board-motion.js` eleva la pieza elegida. Anima el trayecto y, en un mate
  confirmado, la caída y una onda que levanta las piezas según su distancia.
  El entrenador comprueba el mate con chess.js. Conceptos y Misión Elo muestran
  el efecto al resolver o reproducir la solución. Las vistas previas ocultan
  los signos de jaque y mate. Al reiniciar o cambiar de ejercicio se cancela
  la animación. Se respeta el movimiento reducido del sistema.
- El entrenador permite coronar dama, torre, alfil o caballo desde el tablero.
  La prueba de FeurL cubre la coronación a caballo con negras, la cancelación
  por teclado y la finalización de la combinación.
- En 13 partidas de Lichess del bloque de cinco se avanzó el inicio una o dos
  jugadas por bando. Se completaron nueve líneas truncadas. Los identificadores
  y las puntuaciones de referencia originales se conservan. Se verificaron con
  chess.js los 800 mates únicos y su longitud. Se contrastaron con Stockfish 11
  las distancias de dos a cinco, incluida la revisión de las 13 líneas adaptadas.
  Estas posiciones son del entrenador. El cálculo del test de Elo sigue igual.
- Recursos del entrenador con versión `20261219a` y caché `matecraft-shell-v16`.
  Se comprobó la reapertura sin conexión después de la instalación local.

Validación en local con `npm run build`, catálogo, TypeScript, ESLint, 39 pruebas
de lógica y 36 de navegador en Chromium. Se revisaron ratón, tacto emulado,
teclado, temas claro y oscuro, cambio de orientación, carga lenta y ausencia
del gráfico de piezas. Se recorrieron las 32 demostraciones y las 144 opciones
de los 40 ejercicios de Conceptos a seis anchos. Sin cambios en servicios externos.

## Misión Elo adaptativa · 18 de diciembre de 2026 · Local sobre 900af083

Herramientas tiene una sola entrada de Ajedrez. En `/herramientas/ajedrez`
se elige entre Misión Elo, Mates, Tácticas, Conceptos, Aperturas, Gambitos
y Finales. Práctica ya no muestra ajedrez. Misión Elo conserva la ruta
`/herramientas/ajedrez/test-elo` y los enlaces existentes de Kids. El juego está en
`public/kids/ingles-ajedrez/practica/test-elo/`. La página entrega en HTML
la explicación, las preguntas frecuentes y los enlaces a las seis actividades
del entrenador. El iframe y la página se comunican solo entre ventanas del
mismo origen y validan la fuente de los mensajes.

### Un intento, cuatro posibles finales

`adaptive.js` reconstruye la selección con la semilla, las respuestas y la
lista de posiciones anteriores. Los aciertos sin ayuda suben la dificultad.
Se mantiene tras un fallo mientras haya posiciones disponibles del nivel.
Los repasos, los nombres y la práctica del repertorio no suman al Elo.
La prueba continúa automáticamente al cumplir los criterios.

| Retos resueltos o intentados | Posiciones que pueden aportar al cálculo | Para continuar |
| --- | --- | --- |
| 14 | 9 | 5 aciertos, incluidos 3 fuera del bloque a ciegas |
| 20 | 13 | 8 aciertos, 2 del tramo nuevo, 2 planes y una variante completa |
| 30 | 19 | 12 aciertos, 3 del tramo nuevo, 3 planes y 3 variantes completas |
| 40 | 26 | Fin del recorrido |

Solo cuentan para avanzar las posiciones nuevas de táctica, cálculo,
posición y visualización sin ayuda. El perfil completo de 40 incluye cinco
tácticas con opciones, siete planes, cuatro retos a ciegas, cinco mates de
profundidad adaptativa, cinco combinaciones sin opciones, un motivo táctico,
un juicio de jugada, cuatro preguntas de aperturas y ocho de gambitos.
En los gambitos se distingue reconocer una posición, plantear la oferta y
evaluar sus consecuencias. La partida de la Ópera y los otros diagramas de
reconocimiento se puntúan en el perfil, al margen del estimador.

### Cómo interpretar la estimación

`assessment.js` combina tres perfiles. Táctica y cálculo pesan el 50 %, los
planes el 40 % y la visualización el 10 %. El modelo usa la dificultad y una
probabilidad de adivinar. Cada variante completa o fallada aporta una única
observación. El último mate admite soluciones equivalentes verificadas.
Las respuestas con pistas o repetidas en el intento anterior se excluyen.
La dificultad de los problemas de Lichess sirve para ordenar el banco.

Se requieren al menos nueve observaciones, tres de táctica, tres de posición
y dos a ciegas. Desde v5 también hay que resolver una variante completa en
el tablero y acertar un plan posicional, ambos nuevos y sin ayuda. Si falta
alguno, se conserva el perfil con una explicación en el idioma elegido.
El juego omite el rango si las medias de táctica y posición
distan más de 800 puntos o si la probabilidad de igualar o superar los aciertos
de decisión al azar en las oportunidades observadas alcanza 0,10. Esta
comprobación es heurística. El centro se redondea a centenas y el margen a
pasos de 50, con un mínimo de 200. La dispersión del modelo se calcula bajo
independencia condicional. Se desconoce la cobertura empírica de ese margen.

Las cifras altas tienen requisitos acumulativos. Para 1500 hacen falta al
menos 20 retos y una variante resuelta. Para 1800 se requieren 30 retos,
tres variantes y un plan de nivel 4 o 5. Para 2000 hacen falta 40 retos,
dos variantes difíciles y dos planes de nivel 4 o 5. Los cortes y los pesos
son provisionales. Si falta evidencia se muestra el perfil y el motivo.
El rango de práctica sigue pendiente de validación con ratings de partidas.

### Datos, idiomas y pruebas

El selector empieza en inglés. Se puede cambiar entre en, es, it, fr, pt,
de, ru, ja y ko sin perder el turno. La clave local `wl.misionElo.v5`
conserva semilla, decisiones, selección y variante en curso. Si solo existe la partida v4,
recupera sus decisiones y recalcula el resultado con la regla nueva.
La copia v4 se conserva. Los intentos v3 de 15 retos permanecen separados.
Cuando cambien las posiciones o el protocolo, versionar la clave de nuevo.
El orden de las traducciones de `languages.js` debe coincidir con el de
`bank.json`. La página exterior emplea `copy.ts` y el mensaje de idioma.

- `node scripts/check-test-elo.mjs` verifica las 105 posiciones guiadas.
- `node scripts/extend-elo-plans.mjs` revisa los cinco planes avanzados.
- `node scripts/build-elo-control.mjs` valida 96 combinaciones.
- `node scripts/build-elo-skills.mjs` comprueba los cinco diagramas de
  práctica, los 25 mates de uno a cinco y las líneas de referencia.
- `node scripts/build-elo-repertoire.mjs` comprueba los 25 gambitos y
  15 aperturas. `gambit-ideas.js` contiene 12 posiciones de compensación.
- `node --test scripts/test-elo-*.mjs` cubre modelo, recorrido, idiomas,
  gambitos y piloto. Las pruebas de navegador son
  `tests/e2e/ajedrez-elo.spec.ts` y `tests/e2e/herramientas-ajedrez.spec.ts`.
  Ejecutar Playwright con `BASE_URL` en el servidor local.
- `node scripts/evaluate-elo-pilot.mjs --help` documenta el piloto de rápidas
  de Lichess y mantiene el formato anterior para la comparación histórica.
  Para v4 y v5 se informa el error del centro mostrado y la abstención total y
  por longitud. Evaluar cada versión por separado y excluir las simulaciones. Conservar los CSV anónimos fuera del repositorio. El juego
  no registra datos de cuentas ni transmite las jugadas a un servidor.

### Ensayo local de la regla v5

En 10.000 recorridos al azar con las mismas semillas se emitieron 173 cifras
con v4 y 60 con v5. En el escenario central de 8.812 intentos simulados
a partir de 2.203 cuentas, se emitieron 6.952 y 6.816 respectivamente.
Se mantuvieron los centros de las estimaciones conservadas. El ensayo mide
cuándo se omite una cifra. Para estimar el error del examen hacen falta
respuestas de jugadores con una referencia independiente de rápidas.
Los datos del ensayo y el laboratorio quedan fuera del sitio.

## Selección de actividades · 16 de diciembre de 2026

La tarjeta de ajedrez en Herramientas y el enlace del tablero de Kids llevan a
`/herramientas/ajedrez`. Cada tarjeta abre una página estática bajo
`/kids/ingles-ajedrez/practica/actividad/[mode]`. El menú, los parámetros de
generación estática y el mapa del sitio usan `src/data/herramientas/ajedrez.ts`.

El tablero recibe la actividad en la URL del iframe. La selección explícita
prevalece sobre el último modo guardado. **Cambiar actividad** vuelve a las
seis opciones. En los ejercicios de posiciones, el progreso y la dificultad
están en un desplegable. En aperturas y gambitos, el desplegable ofrece las
variantes. Conceptos abre la última lección guardada del recorrido de 40
ejercicios. Se mantienen el entrenador completo y el enlace `#principles`.

Las pruebas de `tests/e2e/herramientas-ajedrez.spec.ts` cubren el selector,
las seis actividades, el regreso y el progreso local a 320 px.

## Principios y estudios · 16 de diciembre de 2026

La rama `codex/ajedrez-estudio-20261216` continúa el trabajo de apertura de
`355366e8` en el mismo modo **Principles**. En
`/kids/ingles-ajedrez/practica#principles`, las ocho lecciones reúnen
32 ejemplos y 40 ejercicios. Se conserva el progreso local de la versión
anterior. Para abrir directamente una explicación, usa el número de la
lección, por ejemplo `/kids/ingles-ajedrez/practica?lesson=5#principles`.
El navegador retira ese parámetro al entrar para que recargar reanude el
ejercicio en curso.

- 1–20. Centro, desarrollo, enroque y conexión de torres.
- 21–25. Elección de un plan desde la posición de la Italiana tras 8...h6.
- 26–30. Ataques dobles, clavadas absolutas y relativas, y enfiladas.
- 31–35. Valor de las piezas, peones avanzados y compensación en el Benko.
- 36–40. Sacrificio de calidad y de dama en la partida de la Ópera. El
  último ejercicio cambia una sola pieza y permite probar ambas defensas
  tras comprobar la respuesta.

El tablero usa la copia local de chess.js para validar la notación y
deshacer capturas, enroques y variantes. Los ejercicios 39 y 40 ocultan
los signos de jaque y mate hasta acertar. Las jugadas y respuestas se
resuelven en el navegador.

Validación local completada con catálogo, TypeScript, compilación, 20 pruebas
de ajedrez en Node y las 13 pruebas de `tests/e2e/chess-practice.spec.ts`.
El recorrido de 40 ejercicios se comprobó a 320, 390, 768 y 1440 px. El
entrenador autónomo en `index.html` también permitió recargar y resolver
el ejercicio 21 sin conexión después de llenar la caché. Pendiente de
publicación.

## Principios de apertura · 16 de diciembre de 2026

En `/kids/ingles-ajedrez/practica#principles`, el modo **Principles** presenta
control del centro, desarrollo, enroque y conexión de torres. Cada tema tiene
cuatro ejemplos interactivos y cinco preguntas. Las opciones indican la jugada
y su lectura en inglés, por ejemplo «Nc3 · Knight to c3». Cada cambio de
opción deshace la jugada anterior, incluidas las dos piezas del enroque.

El alumno puede abrir la ayuda en español y comprobar la respuesta tras
explicarla en voz alta. El navegador guarda la posición del curso en
`matecraft.opening-principles.v1` cuando admite almacenamiento local.
Ninguna respuesta requiere una petición al servidor.

La base es `43c33105`. La prueba `node --test tests/chess-principles.test.mjs`
comprueba las opciones con la notación estricta de chess.js. Las pruebas
locales de la página compilada recorrieron los 20 ejercicios a 320, 390, 768
y 1440 px, el enlace directo, la detección de errores y la vuelta a mates.
El despliegue y la verificación pública se registran por separado.

## Historial

Fecha: 25 de noviembre de 2026. Ruta: `/kids/ingles-ajedrez/practica`.

## Experiencia

- El menú, las pistas y las explicaciones aparecen en inglés, como la práctica
  de Matecraft que ya está en `main`. Ofrece mates, nueve familias de tácticas,
  aperturas y finales.
- Los ejercicios de mates, tácticas y finales conservan los datos locales de
  Lichess, validación con chess.js, dificultad por ELO y progreso en el navegador.
- Aperturas contiene siete líneas de la Italiana jugando con blancas y ocho de
  la Caro-Kann jugando con negras. Cada tarjeta relaciona una respuesta rival
  con la jugada recomendada. Los selectores de apertura y variante aparecen
  encima del tablero, también en móvil. El rival reproduce sus movimientos; el
  estudiante mueve sus piezas, recibe una explicación y puede reiniciar o
  cambiar de línea.
- El tablero admite arrastre, clic y un selector de jugadas legales para teclado
  o pantalla táctil. Si el almacenamiento local está bloqueado, la sesión sigue
  funcionando sin persistencia. Se conservan el resaltado de la pieza elegida,
  los indicadores distintos para avances y capturas y el respaldo visual de
  piezas si un navegador no carga el sprite.

## Alcance del repertorio

La Italiana cubre Giuoco Piano tranquilo y central, Dos Caballos tranquilo y
agresivo, Defensa Húngara, `3...d6` y una respuesta a la Petroff cuando la
Italiana ya no puede alcanzarse. La Caro-Kann cubre Avance, Clásica con `3.Nc3`
y `3.Nd2`, Cambio, Panov, Fantasía, Dos Caballos y el sistema con `2.d3`.
No se presenta como repertorio universal frente a todas las primeras jugadas.

## Fuente y verificación

- La página está en `public/kids/ingles-ajedrez/practica/index.html`; su lógica
  está en `app.js` y las líneas pedagógicas en `openings.js`.
- chess.js 1.4.0 (BSD-2-Clause) y cm-chessboard 8.15.8 (MIT) se sirven como
  archivos locales con sus licencias. El sprite usado conserva su atribución a
  Wikimedia Commons (CC BY-SA 3.0); se excluyó un sprite alternativo con
  restricción no comercial. El service worker usa una caché versionada.
- Next.js quedó fijado en 16.4.5, versión que permite completar el build sin
  el bloqueo de seguridad de 16.4.3. El catálogo protegido, TypeScript y la
  compilación completa pasaron tras la actualización.
- `tests/chess-opening-lines.test.mjs` valida legalidad, unicidad y turno final
  de las 15 líneas. `tests/e2e/chess-practice.spec.ts` recorre una línea completa
  de cada apertura, cambia a tácticas y comprueba el ancho móvil.
- Validación manual automatizada con Playwright: Chrome, Firefox y WebKit
  terminaron las dos líneas, resolvieron un mate, conservaron el progreso al
  recargar y no produjeron errores de página ni desbordamiento a 390 px. El
  arrastre de `e2` a `e4` también avanzó en los tres motores.
- La ruta real de Next.js adapta la altura del iframe al contenido para que
  las variantes finales sean accesibles con el desplazamiento normal de la
  página. Se comprobó en Chrome, Firefox y WebKit a 390 px. Para Firefox y
  WebKit locales se usó un proxy HTTPS de prueba porque la política CSP del
  sitio actualiza las solicitudes HTTP a HTTPS; producción ya usa HTTPS.
  El toque de dos casillas para mover una pieza pasó en Chrome y WebKit móvil.

La validación se hizo con el servidor de archivos estáticos y con la ruta real
de Next.js. El [PR #73](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/73)
se integró en `main@25873b981e5cdda924faac71ed3407ac7a4215ff` el 26 de
noviembre de 2026. Vercel publicó ese commit y la ruta pública respondió HTTP
200. Chrome, Firefox y WebKit completaron en producción una línea de cada
apertura y un mate, conservaron el progreso tras recargar y no mostraron
errores ni desbordamiento a 390 px. La evidencia de despliegue está en el plan
operativo.

## Revisión visual del 27 de noviembre de 2026

- La auditoría adicional encontró que, a 320 px, la tarjeta de mates invadía la
  de tácticas y el selector de jugadas quedaba demasiado estrecho. El menú ahora
  coloca icono y texto en dos filas y apila el selector y el botón en ese ancho.
- Dentro de la ruta de Next.js, el desplazamiento vertical queda en la página
  principal. Así el ancho del contenido no cambia al aparecer una barra de
  desplazamiento en el iframe, que hacía oscilar su altura en WebKit.
- La ruta integrada pasó el recorrido de mates y aperturas y la revisión de
  320, 390, 768 y 1440 px en Chrome, Firefox y WebKit: las cuatro tarjetas, los
  controles, el tablero y la variante Fantasía de la Caro-Kann permanecen
  accesibles, sin desbordamiento horizontal ni recorte vertical después de
  estabilizarse el contenido. La prueba E2E dirigida pasó con tres casos.
- El [PR #80](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/80) quedó
  en `main@61bdfcdde4c7d475209811c55abfa5d6db2b962a`. El despliegue de
  Vercel terminó en verde. En producción se repitieron las doce combinaciones
  de cuatro anchos y tres motores; a 320 px se comprobó además el primer
  movimiento de la Caro-Kann con toque en Android Chrome y WebKit móvil.

## Corrección de mates y animaciones — 1 de diciembre de 2026

- Un movimiento erróneo activa una vibración breve en la pieza elegida y una
  señal roja en el tablero. Un movimiento correcto produce un impacto suave;
  el jaque mate añade una sacudida y la caída del rey. Las etiquetas de acierto
  y error siguen visibles para quienes reducen el movimiento en el navegador.
- Los tres retos introductorios de `/kids/ingles-ajedrez` también hacen vibrar
  la pieza elegida cuando falla y dan un impacto suave al tablero al acertar.
  Un segundo error vuelve a activar la respuesta; la instrucción y el foco de
  teclado siguen disponibles.
- En los ejercicios de mate se acepta cualquier jugada legal que dé jaque mate
  en la posición actual, aunque no sea la jugada guardada en la solución. También
  cuenta si llega antes del último paso previsto. La validación de otras líneas
  forzadas de varios movimientos sigue usando la solución del catálogo.
- La sesión evita las 24 posiciones recientes y los 10 patrones de mate
  recientes cuando el conjunto lo permite, y da prioridad a ejercicios no
  resueltos cercanos al ELO elegido. En 20 selecciones de mate en 1 se obtuvieron
  20 posiciones distintas y 14 patrones distintos con ELO 1200.
- La carga inicial del catálogo conserva la posición que el estudiante ya
  empezó a jugar. Una respuesta lenta de otra categoría no reinicia el tablero
  ni interrumpe la secuencia de mate.
- `tests/chess-puzzle-logic.test.mjs` recorre las soluciones de los 800 mates y
  comprueba las alternativas que ya dan mate. La prueba E2E cubre error,
  animación, mate alternativo en 1 y en 2, carga lenta simultánea, rotación de
  posiciones, movimiento reducido y el tablero introductorio. En las páginas
  locales, Chrome, Firefox y WebKit mostraron los efectos y pasaron la revisión
  de 320, 390, 768 y 1440 px sin errores de página ni desbordamiento una vez
  estabilizada la interfaz.

Los [PR #83](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/83) y
[PR #86](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/86) se
integraron en `main`; el segundo quedó en
`0af0f8b758c3cc510d89d86e8ccfdb98244e9021`. El
[despliegue de Vercel](https://vercel.com/idiomaswlduartekorzhs-projects/idiomaswl/7XKMfhN6Hy4WPCVTG9vMYTsS3XYF)
terminó correctamente. En producción pasaron los ocho casos E2E en Chrome.
Chrome, Firefox y WebKit comprobaron el mate alternativo con otra categoría
cargando, las animaciones, la variante Fantasía de la Caro-Kann y los retos de
Kids a 320 px, sin errores de página ni desbordamiento horizontal.

## Entrenamiento de gambitos — 1 de diciembre de 2026

- Se añadió un quinto modo, Gambits, con niveles Beginner, Intermediate y
  Advanced. Cada nivel ofrece tres familias, con práctica de blancas y negras.
  El nivel indica el orden pedagógico sugerido; no es una clasificación ELO.
- Hay 20 variantes guiadas en nueve familias: Gambito de Dama (aceptado,
  rechazado y Eslava), Danés, Budapest, Rey, ataque Fried Liver, Stafford,
  Portsmouth, Leonhardt y Benko. Las tarjetas distinguen la respuesta rival,
  la jugada a practicar y el plan. Se conserva la selección y el progreso en el
  navegador, separados de las 15 variantes de Italiana y Caro-Kann.
- La [base de aperturas de Lichess](https://github.com/lichess-org/chess-openings)
  sustenta los nombres y órdenes de jugadas. La [academia de Ígor
  Smirnov](https://chess-teacher.com/portsmouth-gambit/) llama Smirnov al
  Portsmouth (`1.e4 c5 2.Nf3 Nc6 3.b4`). El Fried Liver se rotula como ataque,
  no como gambito; [“Lionheart”](https://www.chessfriendsbooks.com/post/cat-chess)
  aparece como apodo del Leonhardt y se presenta como sorpresa de blitz, no
  como victoria forzada.
- `tests/chess-gambits.test.mjs` valida legalidad, turnos, cobertura de ambos
  bandos y ramas distintas. Las 20 secuencias se jugaron hasta completarse en
  Chrome. Los nueve E2E de ajedrez pasaron; Chrome, Firefox y WebKit revisaron
  el modo a 320, 390, 768 y 1440 px sin errores ni desbordamiento. El contenedor
  de Next se comprobó a 320 y 1440 px en los tres motores. En WebKit local se
  retiró temporalmente la directiva HTTPS del servidor de desarrollo HTTP;
  dicha directiva es apropiada en producción HTTPS.
- El 2 de diciembre se ajustaron localmente las explicaciones del Gambito de
  Dama rehusado, Budapest, Rey, Fried Liver, Stafford, Leonhardt y Benko. Las
  pistas describen la presión sobre d5, la columna semiabierta y el ataque a la
  descubierta del Leonhardt. La revisión se guardó en
  `codex/matecraft-local-review` y la publicación quedó en pausa.

## Explorador de respuestas y guía en el tablero — 3 de diciembre de 2026

- Aperturas ofrece 44 variantes. El repertorio de blancas cubre las diez
  primeras respuestas de negras a `1.e4`, distingue cuándo se llega a la
  Italiana y ofrece planes concretos para Petrov, Philidor, Escandinava,
  Siciliana, Francesa y otras defensas. Con Caro-Kann se elige la segunda
  jugada rival o su continuación tras `2.d4 d5`.
- Las variantes parten de la decisión clave. Una flecha verde indica la
  jugada del plan y, en posiciones seleccionadas, una flecha roja discontinua
  identifica una idea rival. La guía explica el objetivo y los riesgos, permite
  cambiar de plan desde una posición compartida y se puede ocultar.
- Los porcentajes públicos usan 50.000 partidas estándar puntuadas de la
  [base abierta de Lichess](https://database.lichess.org/). La muestra contiene
  las primeras partidas elegibles del archivo de noviembre de 2026, jugadas
  entre las 00:00 y las 01:52 UTC del 1 de noviembre, con ritmos blitz o rapid
  y ambos jugadores entre 1000 y 1799. Los denominadores son específicos
  del orden de jugadas. La muestra personal se importa como JSON al navegador.
- Las 44 líneas pasaron la validación SAN estricta y los siete casos de lógica
  pasaron. Los diez recorridos de ajedrez en Chrome verificaron las nuevas
  opciones y las regresiones de mates, animaciones y gambitos. También se
  comprobó el archivo personal y la interfaz a 320, 390, 768 y 1440 px.
  El trabajo quedó en la rama local `codex/matecraft-local-review`.
