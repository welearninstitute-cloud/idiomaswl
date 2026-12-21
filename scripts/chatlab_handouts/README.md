# Guías de misión de ChatLab

Las 6 misiones de grupo de cada uno de los 8 idiomas tienen una guía para el estudiante y otra para el docente. Los 11 chats independientes de cada idioma usan sus guías interactivas. La ruta de descarga solo acepta las 48 combinaciones de misión e idioma y las dos ediciones. El enlace antiguo del piloto sigue abriendo la primera misión de trabajo en inglés.

## Edición V2

Las dos copias llevan la marca V2 junto al número de misión. Cada una de las 144 respuestas evaluadas ocupa una letra distinta de la edición anterior. Mantén juntas las dos copias de una misma edición. El juego sigue cambiando el orden al practicar.

Git almacena cifrados los 96 documentos, el archivo de notas y léxico y el archivo de ejercicios con modelos y orden de opciones. La primera edición queda en el historial por decisión del propietario. El panel sirve los PDF solo después de verificar al administrador. El archivo descargado se abre sin contraseña y quien lo recibe puede compartirlo. No compartas la edición docente con estudiantes.

## Regenerar desde el contenido de clase

Usa Node 24, Python 3.12, ReportLab 4.4, fonttools, brotli y pypdf. Asigna a `NOTO_SANS_JP` la fuente variable completa de japonés con licencia OFL. Define `GUIDES_ENV` con la ruta al archivo privado de configuración fuera del repositorio. La variable de servidor `CHATLAB_GUIDES_KEY` contiene 32 bytes aleatorios en hexadecimal. En Vercel usa tipo Secret y alcance Production. Nunca la copies a Git, registros, variables públicas ni entornos de prueba compartidos.

```sh
umask 077
export D=scripts/chatlab_handouts
export JOB="$(mktemp -d)"
node --env-file="$GUIDES_ENV" "$D/protect.mjs" export "$JOB"
node --env-file="$GUIDES_ENV" "$D/catalog.mjs" "$JOB/catalog.json"
python3 "$D/generate.py" "$JOB/catalog.json" "$JOB/handouts" "$NOTO_SANS_JP" --cache "$JOB/fonts"
python3 "$D/verify.py" "$JOB/catalog.json" "$JOB/handouts"
mkdir -p "$JOB/rendered"
for f in "$JOB"/handouts/*.pdf; do
  pdftoppm -scale-to 1200 -png "$f" "$JOB/rendered/$(basename "$f" .pdf)"
done
```

Si modificas `$JOB/teaching.json`, ejecuta `node --env-file="$GUIDES_ENV" "$D/protect.mjs" notes "$JOB"` antes de crear el catálogo. Así el catálogo y el panel usarán las mismas notas. Revisa páginas, ilustraciones y códigos QR. El empaquetado actualiza el manifiesto de integridad. Conserva en Git solo los archivos cifrados y el manifiesto. Elimina los materiales temporales al terminar.

```sh
node --env-file="$GUIDES_ENV" "$D/protect.mjs" pack "$JOB"
node --env-file="$GUIDES_ENV" "$D/protect.mjs" check
node --env-file="$GUIDES_ENV" --no-warnings --test tests/chatlab-*.test.mjs
```

Las pruebas sin clave cubren la sesión, la denegación de acceso, el inventario y la integridad con material simulado. Las de contenido completo requieren el secreto. En producción, antes de compilar se verifican los 96 archivos y los dos recursos editoriales. Una clave ausente o incorrecta impide promover una versión que deje las descargas inutilizables.

## Criterios editoriales

- El catálogo sale de la misma función que usa la guía interactiva, con su revisión, vocabulario, ilustración, diálogos, audios y traducciones. Solo se leen los guiones estáticos del juego.
- Cada versión del estudiante y del docente comparte el orden de las respuestas, los turnos y las páginas de trabajo. Los turnos 1, 3 y 4 se evalúan por su contenido. En los turnos 2 y 5 se conversa sobre las consecuencias de las decisiones libres.
- Al modificar el guion, actualiza los ejemplos bilingües en `examples-*.json`, las consignas de lectura y voz en `prompts-*.json` y `oral-*.json`, las expresiones en `speech.json` y los modelos de producción en `$JOB/practice.json`. El francés tiene sus propios turnos, objetivos y respuestas. Comprueba en la pestaña de vocabulario que cada término esté asociado a su turno.
- La colección comparte el [membrete transversal](../../docs/welearn-pdf-standard.md). La versión brasileña conserva el verde y el amarillo. Las instrucciones del ejercicio están en el idioma de aprendizaje y el acompañamiento pedagógico en español.
- Las ilustraciones nuevas se encuentran en `public/chatlab/v4/assets/scene-*.jpg`. El registro `scenes.json` conserva las indicaciones para el generador de imágenes integrado.
