# Estándar transversal de PDF WeLearn

Versión 2.0 · 2026-12-07

Este estándar se aplica a todo material educativo original de WeLearn que se componga como PDF, sea descargable desde el navegador o esté guardado para una descarga protegida. La plantilla visual y sus paletas viven en `src/data/pdf/horizontal-letterhead.json`; las usan `src/lib/pdf/brandedDoc.ts` y `scripts/pdf_templates/horizontal_letterhead.py`.

## Identidad visual

- A4 vertical, con 17,2 mm laterales, 40 mm arriba y 28 mm abajo para el contenido.
- Motivo de cápsulas horizontales aprobado, con el sello WeLearn arriba a la derecha.
- Línea, marca de propiedad, página, aviso de uso y URL en el pie de cada página.
- Paleta según el idioma: `ingles`, `aleman`, `frances`, `italiano`, `portugues`, `coreano`, `japones` o `ruso`.
- Portugués brasileño y preparación propia de CELPE-Bras usan siempre la paleta verde y amarilla.
- El material de examen debe identificarse como preparación original de WeLearn, sin insinuar que sea oficial.

Los generadores JS validan el idioma y exigen explícitamente el membrete horizontal. Los generadores Python deben escoger la misma paleta con `horizontal_palette()` y usar `draw_horizontal_page()` en todas las páginas.

## Contenido y privacidad

- Mantener las respuestas, transcripciones y paquetes del equipo en sus rutas privadas actuales.
- Mantener los controles de `/api/site-materials` y `/api/exam-materials`, las URLs y los nombres de archivo existentes.
- No cambiar el contenido ni el diseño de documentos oficiales externos, materiales protegidos de terceros, contratos, comprobantes firmados o documentos sin permiso de modificación.
- Mantener fuentes con cobertura para japonés, coreano y ruso. `npm run check:pdf-fonts` es el control para los PDF creados en navegador.

## Entrega e indexación

Cada material debe continuar saliendo desde el acceso que ya tiene:

- Los materiales guardados en `private/site-materials` conservan el inicio de sesión y la suscripción que exige `/api/site-materials`.
- Las claves, transcripciones y paquetes de revisión conservan el acceso de examen o de administrador que exige `/api/exam-materials`.
- Los PDF públicos conservan sus rutas de `/public`.
- Las fichas creadas al descargar conservan el nombre de archivo y el enlace a la práctica de origen.

Un recurso público descargable debe enlazarse desde una página HTML canónica que explique qué incluye. Usar datos estructurados solo cuando describan el contenido visible. No inventar una página SEO para una respuesta privada ni hacer indexable una clave.

La actualización visual no autoriza cambios a contenido de exámenes, claves, audios, marcas de terceros o relaciones de acceso. La regeneración debe partir de la fuente estructurada; cuando esa fuente no exista, documentar la recomposición y comparar el texto y la paginación antes de reemplazar el PDF.
