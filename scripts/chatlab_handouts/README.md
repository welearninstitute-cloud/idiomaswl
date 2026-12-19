# Guías de misión de ChatLab

Las 6 misiones de grupo de cada uno de los 8 idiomas tienen una guía para el estudiante y otra para el docente. Los 11 chats independientes de cada idioma usan sus guías interactivas. La ruta de descarga solo acepta las 48 combinaciones de misión e idioma y las dos ediciones. El enlace antiguo del piloto sigue abriendo la primera misión de trabajo en inglés.

## Regenerar desde el contenido de clase

Desde la raíz del repositorio, usa Node 24 y Python 3.12 con ReportLab 4.4, fonttools, brotli y pypdf. Asigna a `NOTO_SANS_JP` la ruta de la fuente variable completa NotoSansJP[wght].ttf de Google Fonts, con licencia OFL. El subconjunto web de japonés carece de varios caracteres de las conversaciones. El generador recorta al incrustar y detiene la generación si detecta un glifo ausente. El coreano, el ruso y Geist ya se encuentran en el repositorio.

```sh
export D=scripts/chatlab_handouts
export JOB="$(mktemp -d)"
node --no-warnings "$D/catalog.mjs" "$JOB/catalog.json"
python3 "$D/generate.py" "$JOB/catalog.json" "$JOB/handouts" "$NOTO_SANS_JP" --cache "$JOB/fonts"
python3 "$D/verify.py" "$JOB/catalog.json" "$JOB/handouts"
mkdir -p "$JOB/rendered"
for f in "$JOB"/handouts/*.pdf; do
  pdftoppm -scale-to 1200 -png "$f" "$JOB/rendered/$(basename "$f" .pdf)"
done
```

Verifica las páginas renderizadas, las escenas, los botones y los QR. Para sustituir las guías ya aprobadas ejecuta lo siguiente.

```sh
cp "$JOB"/handouts/*.pdf private/chatlab-missions/
node --no-warnings --test tests/chatlab-*.test.mjs
```

El sitio sirve los archivos privados sin generarlos en Vercel. No copies los PDF en directorios públicos. La compilación local debe incluir los 96 PDF en la traza de archivos de la ruta de descarga.

## Criterios editoriales

- El catálogo sale de la misma función que usa la guía interactiva, con su revisión, vocabulario, ilustración, diálogos, audios y traducciones. Solo se leen los guiones estáticos del juego.
- Cada versión del estudiante y del docente comparte el orden de las respuestas, los turnos y las páginas de trabajo. Los turnos 1, 3 y 4 se evalúan por su contenido. En los turnos 2 y 5 se conversa sobre las consecuencias de las decisiones libres.
- Al modificar el guion, actualiza los ejemplos bilingües en `examples-*.json`, las consignas de lectura y voz en `prompts-*.json` y `oral-*.json`, las expresiones en `speech.json` y los modelos de producción en `practice.json`. El francés tiene sus propios turnos, objetivos y respuestas. Comprueba en la pestaña de vocabulario que cada término esté asociado a su turno.
- La colección comparte el [membrete transversal](../../docs/welearn-pdf-standard.md). La versión brasileña conserva el verde y el amarillo. Las instrucciones del ejercicio están en el idioma de aprendizaje y el acompañamiento pedagógico en español.
- Las ilustraciones nuevas se encuentran en `public/chatlab/v4/assets/scene-*.jpg`. El registro `scenes.json` conserva las indicaciones para el generador de imágenes integrado.
