# PDF descargables — estado

Qué hay publicado, qué lo comprueba y qué queda pendiente. Léelo antes de tocar
`src/lib/pdf/`, `public/fonts/` o cualquier botón de descarga.

## Qué hay

Cinco destrezas descargables en los ocho idiomas, todas sobre la misma plantilla
membretada. Los botones usan el acceso vigente a materiales. El PDF se genera al pulsar el botón.

| Destreza | Generador | Enganchado en |
|---|---|---|
| Gramática (465 temas) | `generateGrammarPdf.ts` | `GrammarTopicClient` |
| Lectura (720 lecturas A1–C2) | `generateReadingPdf.ts` | `ReadingLesson` |
| Escucha (480 episodios A1–B1) | `generateListeningPdf.ts` | `ListeningJourney` |
| Vocabulario | `generateVocabularyPdf.ts` | `VocabularyJourney` (páginas de BLOQUE) |
| Historias | `generateStoryPdf.ts` | `StoryEngine` (pantalla de entrada) |
| Escritura | `generateWritingPdf.ts` | `IntegratedWritingPractice` |
| Los 100 verbos irregulares | `generateVerbsResourcePdf.ts` | dentro de `ingles/a2/gramatica/past-simple-irregular` |

IELTS Listening ya ofrece 40 hojas de estudiante en sus prácticas por set. El
[PR #15](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/15), publicado en producción,
añadió hojas para Goethe A1 (10 sets, por destreza y por Teil) y TOEFL iBT 2026
(20 simulacros completos y 20 prácticas independientes de Listening). Los PDF
nacen del mismo mock que ve el estudiante:
`examWorksheetContent.ts` proyecta solo campos imprimibles y `generateExamWorksheetPdf.ts`
compone el PDF con la plantilla. No imprime claves, soluciones, transcripciones ni guiones de
Listen and Repeat. El audio se abre desde la práctica viva.

La ampliación de la rama de unificación añade botones por destreza en los 40 sets
TOEFL e IELTS, y por Task/Part/Pasaje en las prácticas independientes de IELTS.
Goethe A1–B1 ofrece dos escalas de descarga: cada Teil por separado y toda la
destreza reunida en un solo PDF. Los cuadernillos completos conservan el orden
oficial de los Teile y terminan con un `Antwortbogen` en alemán; Schreiben añade
hojas pautadas y Sprechen un `Notizblatt`. La composición de Goethe Lesen
Teil 1 intercala Text A con sus preguntas antes de Text B; Teil 2 coloca la
lámina de anuncios junto a cada pregunta, y Teil 3 presenta cada aviso como
recuadro. Los gráficos y diagramas de IELTS, incluidos los SVG, se imprimen
junto a sus tareas. La plantilla `brandedDoc.ts` sigue siendo la misma.

Las introducciones de práctica de IELTS (20 sets), Goethe A1 (7), Cambridge B2
First/FCE (10) y TOEFL (20) ofrecen además dos PDF editoriales por set: la
transcripción del audio y las claves con criterios para tareas abiertas. Son 57
pares descargables resueltos desde un registro común, sin enlaces manuales por
página. Las claves se generan desde el mismo catálogo que usa la corrección de
la plataforma. Las claves y transcripciones se entregan por
`/api/exam-materials` con los permisos de descarga de cada examen.

IELTS 21–40 añade 20 cuadernillos públicos de candidato y 20 paquetes privados
de revisión que reúnen clave y transcripción. Los cuadernillos se sirven desde
`public/downloads/ielts/`; los paquetes de staff nunca viven en `public/` y se
entregan mediante la ruta autenticada de materiales del examen.

`npm run check:exam-worksheets` comprueba los 70 sets, el recorte por Teil y por
destreza completa, la numeración continua de los Antwortbogen Goethe,
los grupos texto/preguntas de Goethe, las láminas públicas, la numeración 1–40
de IELTS Listening y Reading, las 34 preguntas de TOEFL Listening, el orden de
opciones y los canarios de privacidad. Corre en `prebuild`.

### ChatLab en el panel docente

Las seis misiones de grupo en cada uno de los ocho idiomas tienen [dos ediciones por misión](../scripts/chatlab_handouts/README.md). Las 96 guías se generan a partir de los guiones con el membrete horizontal y la paleta de cada idioma.

En la versión actual de Git las 48 parejas de la edición V2 se conservan cifradas con extensión `.pdf.enc`. Las notas, los modelos y el léxico docentes también se cifran. El [panel docente](chatlab-aula.md) entrega ambas ediciones con sus nombres PDF habituales. La ruta `/dashboard/admin/chatlab/handout` verifica al administrador con `requireAdmin` antes de descifrar cada documento. La clave de producción se mantiene fuera de Git. El cifrado no modifica el historial.

## Cómo está montado

- **`brandedDoc.ts`** es la plantilla: píldoras del logo en las esquinas, logo
  arriba a la derecha, copyright y licencia abajo, en TODAS las páginas. El
  membrete se dibuja al final, sobre las páginas ya creadas, porque es la única
  forma de que las que abre `jspdf-autotable` por su cuenta también salgan
  membretadas.
- **`sanitize.ts`** es el único sitio donde se decide qué se puede imprimir. Lo
  comparten el navegador y los guiones de `scripts/` **a propósito**: si el
  recorte de fuentes y el saneado salieran de sitios distintos, discreparían, y
  la discrepancia se ve como un hueco en blanco dentro del PDF de un estudiante.
- **`languages.ts`** dice qué idioma necesita qué alfabeto. Es también donde
  vive el interruptor de qué idiomas ofrecen descarga.
- **`PdfDownloadButton.tsx`** es el único punto por el que pasan todas las
  descargas del sitio. Cuando haya suscripción, el candado va ahí.
- **`ExamPracticeDownloads.tsx`** presenta los dos recursos editoriales ya
  generados de cada set. Sus rutas se obtienen de `transcript-resource.ts` y no
  se construyen desde texto visible ni desde datos de usuario.

## Lectura y escucha de idiomas

Las 720 fichas comparten el texto y el recuento de la web mediante
`src/lib/reading/layout.ts`. El encabezado utiliza el mismo dibujo de
`src/lib/reading/art.ts` que la lección. Si falta la ilustración, el título
aprovecha todo el ancho. La descarga mantiene el control de acceso y el
membrete común. La composición se realiza en el navegador al pulsar el botón.

Las 80 lecturas A1 integran la continuación de
`src/data/reading/worksheet-extensions/` en el pasaje, con los mismos párrafos
que la web. La pista de audio, cuando existe, sigue asociada al texto inicial.
El PDF ajusta la tipografía según la extensión y los saltos reales de página.
Los pasajes cortos dejan espacio para notas. En japonés, coreano y ruso, si
falla la fuente, el alumno puede reintentar la descarga para evitar una ficha
con caracteres perdidos.

Las preguntas comienzan en una página nueva. Se conservan dos preguntas de
selección y una inferencia en inglés con el apoyo previsto para cada nivel.
La actividad escrita usa la consigna original de la lección y deja renglones
para la respuesta. Los textos y las actividades largas pueden ocupar más
páginas. La ficha no incluye claves.

En “My Morning at the Café”, el desenlace ya revela dónde come Emma. La
inferencia de la zona de notas pregunta por la cena. El reverso reproduce
las cinco actividades de la muestra, incluida la secuencia desordenada, y
la escritura sobre la rutina de la mañana.

`node --test tests/reading-pdf.test.mjs` comprueba el caso del café y tres
fichas con fuentes incrustadas. Revisa el texto completo, las preguntas,
la paginación y la ausencia opcional de la ilustración.

Los datos de `src/data/reading/worksheet-questions-en/` conservan los ID y la
secuencia de opciones de las preguntas originales para que se puedan cotejar.
La traducción se preparó localmente y se revisó contra los textos. Al cambiar o
publicar una lectura no inglesa, mantén al día su entrada en inglés.
`check:reading-content` comprueba que cada lectura publicada tenga las tres
preguntas y opciones válidas. La plantilla cambia el orden de las opciones
de manera estable al componer el PDF.

La ficha de escucha permite descargar dos PDF separados, uno con las preguntas
y otro con la transcripción. Ambos abren el MP3 y el episodio correcto. Los datos
salen del mismo episodio que usa el reproductor. No se alojan copias nuevas de
los cuadernillos ni se generan en una función de Vercel.

## Tipografías

Los PDF en coreano, japonés y ruso llevan la tipografía dentro: Helvetica, la
que trae el formato, solo escribe latino, y esos alfabetos no se pierden, se
corrompen.

No son las Noto completas. La coreana entera son 10 MB y jsPDF no sabe recortar:
mete el archivo entero en cada documento. Nuestro contenido coreano usa 745
caracteres de los 11.000 del hangul, así que se recorta a esos y baja a 208 KB.

- Regenerar: `node scripts/build-pdf-fonts.mjs --src <carpeta>` (lee su cabecera;
  las Noto originales NO se commitean, son 22 MB).
- Vigilar: `npm run check:pdf-fonts`, dentro del prebuild. Para el build si el
  contenido estrena un carácter que el recorte no trae. **No lo silencies**: ese
  carácter saldría en blanco y no se nota hasta que alguien abre el PDF.

El japonés NO se sirve con la fuente coreana aunque esta cubra los dos
alfabetos: daría formas de trazo coreanas en algunos kanji a un estudiante de
japonés. El precio es que la lección de japonés A2 que compara con el coreano
pierde ese ejemplo en el PDF, y el propio PDF lo dice.

## Trampas comprobadas (no son teoría)

- `jspdf-autotable` **no hereda** la fuente del documento. Hay que pasarle
  `font: familia` en `styles` y `headStyles`, o el cuerpo del PDF coreano sale
  bien y sus tablas salen como basura.
- La `œ` francesa y las comillas curvas SÍ caben en CP1252. Filtrar por `> 255`
  escribía mal el francés.
- Media transcripción fonética enseña una pronunciación falsa: si dentro de
  `/…/` hay símbolos AFI, se quita el grupo entero, no los caracteres sueltos.
- Un recuadro (`callout`) más alto que una página se salía del papel y pisaba el
  copyright. Ahora se degrada a título + párrafo, que sí paginan.
- `.map(S)` pasa el índice como segundo argumento de `S`. Si algún día `S` gana
  un segundo parámetro, eso lo activa sin que nadie lo pida.
- `VocabularyJourney` vive en las páginas de bloque, no en el índice del nivel:
  buscar el botón en el índice da cero y parece un fallo que no existe.

## Cuadernos de la hora A1

Cada idioma de `/practica/la-hora` ofrece una guía ilustrada, un cuaderno de seis niveles y sus soluciones. Los 24 PDF se sirven desde `/api/site-materials` con el acceso habitual de los materiales. Las siete series nuevas viven en `private/site-materials/<idioma>-a1/grammar/relojes/`. La serie alemana conserva sus nombres y enlaces.

Para regenerar las siete series, exporta el contenido de la lección con el cargador del repositorio y ejecuta el generador con ReportLab y Pillow instalados. La guía incluye las escenas bilingües y el cuaderno deja los relojes de práctica sin resolver.

```sh
node --experimental-strip-types --loader ./tests/ts-paths-loader.mjs scripts/export-clock-lessons.mjs
python3 scripts/generate-clock-materials.py
```

## Pendiente

- El piloto de Reading B2–C2 añadió caracteres japoneses y coreanos. Los recortes `welearn-ja-{400,700}.ttf` y `welearn-ko-{400,700}.ttf` se regeneraron el 10 de noviembre de 2026 desde Noto Sans oficiales; `check:pdf-fonts` confirmó cobertura. Las fuentes rusas existentes ya cubrían el texto nuevo y se conservaron.

- **Vocabulario** solo tiene datos de inglés A1 y A2. El generador ya sirve para
  los ocho idiomas: en cuanto haya catálogo, sale solo.
- La lección `japones/b1/you-ni-naru-b1` compara con el coreano y ese ejemplo no
  se imprime. Se arregla escribiendo el coreano transcrito en letras latinas.

## Primer lote del membrete horizontal — histórico, 3 de diciembre de 2026

Los PDF nuevos de portugués y la ficha de Celpe-Bras usan el perfil verde y amarillo.
El perfil del primer lote se activa en el Writing Task 1 del IELTS 21, el Read in
Daily Life del TOEFL 1, The Grandfather’s Ledger, la ficha japonesa de は y が,
la ficha de habla de francés A1 y el caso de escritura italiano B2
`foto-evento-citta-errata`. La ficha de Celpe-Bras toma solo la Tarefa 3 del
simulacro 2, un texto y consigna originales. Las fichas de alumno se generan
desde los datos de práctica mediante el control de acceso existente.
El Writing Task 1 se encuentra en `/practica/ielts/writing`. El simulacro
IELTS 21 sigue sujeto a su aprobación de lanzamiento independiente. La ficha
francesa está en la portada de expresión oral A1 y la ficha TOEFL está
disponible desde la pantalla de entrada del simulacro.
La ficha japonesa se abre en Recursos. La guía anterior conserva la misma URL
porque incluye ejercicios distintos de la práctica web.

El cuadernillo público de candidato IELTS 21 conserva su URL, sus 21 páginas
y el contenido de cada una. Los paquetes privados de examen quedan fuera de
este lote. El cuaderno de dictado portugués conserva la URL autenticada,
usa las seis rondas de la lección y se genera sin guardar otro binario.
Las fichas llevan un vínculo a la práctica. El curso completo y el gabarito
de números conservan sus documentos existentes.

## Unificación transversal del formato 2.0 — 7 de diciembre de 2026

**Estado: validado localmente; pendiente publicar en `main` público.** Base
medida: `0812b29d177fb4b7f7c08d49fc0af0055c0dcf0e`. El inventario Git contenía
3.940 PDF (438.052.107 bytes); los 3.940 originales se regeneraron o
recompusieron y se añadió el PDF de ejercicios portugués que ya enlazaba la
página. Estado: 3.941 PDF y 658.572.727 bytes. La URL, el nombre de archivo y
el límite de acceso se mantuvieron en cada material existente.

| Entrega | Antes | Ahora | Diferencia |
|---|---:|---:|---:|
| PDF públicos estáticos | 70 · 8.483.989 B | 70 · 23.129.334 B | +14.645.345 B |
| `private/site-materials` | 3.736 · 410.879.284 B | 3.737 · 596.578.884 B | +185.699.600 B |
| `private/exam-materials` | 134 · 18.688.834 B | 134 · 38.864.509 B | +20.175.675 B |
| Total de PDF en Git | 3.940 · 438.052.107 B | 3.941 · 658.572.727 B | +220.520.620 B |

- **Regenerados desde datos estructurados:** 3.736 descargables privados del
  sitio; 57 claves de examen; los 50 PDF de phrasal verbs; gramática de los
  ocho idiomas; fichas de números y horas; materiales de referencia y de
  examen. Se añadió `idiomaswl-numeros-ditado-a1-exercicios.pdf` en la ruta
  privada que ya esperaba la ficha portuguesa.
- **Recompuestos conservando su contenido:** 100 PDF sin fuente de composición
  local: 20 cuadernillos públicos IELTS, 20 paquetes privados de equipo, 3
  guías japonesas de escritura y 57 transcripciones. PyMuPDF confirmó A4,
  número de páginas, texto y enlaces; se revisaron visualmente páginas
  representativas. Conservan rutas y controles de acceso.
- **Generados en navegador:** gramática, lectura, vocabulario, historias,
  escritura, habla, prácticas de examen, dictado y ambos informes de Nivel
  Radar usan `createBrandedDoc` con la paleta horizontal. Las fuentes incrustadas
  de japonés, coreano y ruso pasaron la verificación de cobertura.
- **Sin impresión HTML separada:** no se encontró un flujo `window.print()`
  que genere otro PDF. El reglamento de curso y la constancia firmada siguen
  siendo la excepción contractual ya establecida en el estándar 2.0.
- El primer intento de reencuadre con `pypdf` no preservó el cuerpo de algunos
  IELTS y se descartó antes de sustituir los originales. El reencuadre final
  usa dibujo directo con PyMuPDF y pasó la comprobación de texto por página.

### Validación para la integración en la rama de publicación

- Se reordenó el repaso de 29 guías de phrasal verbs para retirar páginas casi
  vacías sin cambiar el texto, los enlaces ni el tamaño A4. Las otras 21 guías
  conservan la versión validada.
- La ficha de hiragana mantiene el título y el inicio de su tabla
  en la misma página.
- El inventario no mide los PDF editoriales de Drive enlazados desde
  Administración, que requieren acceso individual.

### Ajustes de legibilidad de la edición de diciembre

Se corrigieron los pies de 1.465 PDF en 16.662 páginas. La numeración visible y los avisos de edición en japonés, coreano y ruso se verificaron conservando el contenido, las páginas, los enlaces y el tamaño A4.

### Tamaño medido en la compilación de la rama recuperada

Los PDF públicos son solo 21,66 MiB; todo `public/` ocupa 3.739.910.141 bytes
(3,48 GiB), principalmente audios, imágenes y otros recursos que ya existían.
El build Next.js 16.4.5 produjo 6.455 rutas estáticas; los HTML/RSC compilados
ocupan 2.755.230.985 bytes y `.next/static` 18.202.855 bytes. Los rastros de
función de la compilación contienen:

- `/api/site-materials`: 615.888.445 bytes (587,36 MiB), incluidos 3.737 PDF
  y 4 ZIP privados. Se fijó la ruta del logo para no duplicar dentro de la
  función los 3,48 GiB públicos.
- `/api/exam-materials`: 40.074.986 bytes (38,22 MiB), incluidos los 134 PDF
  privados de claves, transcripciones y paquetes del equipo.

La suma de esos componentes medidos es 7.169.307.412 bytes (6,68 GiB), antes
del resto del runtime y metadatos de la plataforma; el tamaño empaquetado de
Vercel puede variar. La función de materiales del sitio supera el límite
normal de 250 MB: necesita Large Functions (beta, hasta 5 GB) habilitado para
el proyecto. La función de examen queda bajo el límite normal. Vercel Hobby
retiene hasta 10 GB de despliegues, así que se eliminarán despliegues antiguos
solo después de comprobar el nuevo de producción.

Validaciones locales superadas: guardián de catálogo (486 temas), 50 rutas y
50 PDF de phrasal verbs, 70 juegos de examen, 185 sets de claves, relojes en
8 idiomas, fuentes, TypeScript, salvaguardas completas de `prebuild` y build
de producción local. Aún falta publicar desde `main` público y probar allí
las descargas públicas y privadas.
