<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Repositorio, producción y consumo de Vercel

Lee [`docs/OPERACION-REPOSITORIO.md`](docs/OPERACION-REPOSITORIO.md) antes de cambiar contenido, integrar, publicar o cambiar remotos. `www.idiomaswl.com` se publica desde `main` de `welearninstitute-cloud/idiomaswl`.

Haz las inspecciones y validaciones en local. Cuando la tarea incluya publicar, consulta primero el consumo de Vercel y deja que la integración Git genere un solo despliegue por lote validado. Evita previews de prueba, despliegues por CLI y redeploys duplicados. Conserva el despliegue anterior verificado para recuperación.

Mantén el proyecto comercial en Pro y los presupuestos como alertas, con la pausa automática desactivada. Si llega una alerta de gasto o aparece un pico sin explicar, detén las compilaciones y verificaciones masivas que no sean urgentes, informa del consumo y mantén producción activa.

## Identidad de WeLearn

El propietario confirmó que WeLearn no es una academia. Al describir la marca en contenido visible, metadatos, datos estructurados o prompts, usar «clases particulares de idiomas con tutores», «equipo de tutores» o una descripción específica y verificable del servicio. Conservar la sede en Bucaramanga, la opción online y el método diseñado por sus fundadores cuando corresponda. «Academia» solo puede aparecer al hablar de otras entidades, consultas comparativas o citas textuales atribuidas; no debe presentarse como identidad de WeLearn ni usarse `LanguageSchool` en sus datos estructurados.

El propietario también pidió retirar la promesa de clases «1:1» o «uno a uno» de la oferta comercial. Describir el acompañamiento del tutor sin afirmar una modalidad individual. Ninguna clase, asesoría o diagnóstico con tutor es gratis; las pruebas automáticas de la web sí pueden ser gratuitas, siempre identificadas claramente como herramientas automáticas.

## PDF educativos de WeLearn

Todo PDF educativo original de WeLearn, sea público, privado, local o generado en el navegador, debe usar la [plantilla transversal](docs/welearn-pdf-standard.md). Antes de crear o cambiar una descarga, lee también [el estado de PDF](docs/pdf-descargables-estado.md). Utiliza el membrete de cápsulas horizontales, el sello oficial, los márgenes, el pie completo y la paleta del idioma de `src/lib/pdf/brandedDoc.ts`. Para portugués brasileño, usa verde y amarillo. Comprueba páginas renderizadas antes de entregar. Conserva las restricciones de acceso y respeta las excepciones para documentos externos del estándar.

## Antes de integrar tu rama en `main` — léelo

Si tu rama nació antes del **7 de agosto de 2026**, `main` lleva por delante trabajo que no
está en ella. Integrar sin actualizar primero **borra ese trabajo de producción**, y lo hace
en silencio: nadie lo borra a propósito, se pierde al resolver el merge.

Usa `publish` en el worktree de operación. En un clon que lo llame `origin`, confirma primero que apunta al mismo repositorio y sustituye el nombre. Haz esto en orden antes de integrar código o contenido de producción:

```bash
git fetch publish main
git rebase publish/main
npm run check:practica-catalog
npx tsc --noEmit
npm run build
```

Si `check:practica-catalog` falla, **no lo silencies ni bajes ningún umbral**: te está
diciendo que tu rama se llevó por delante algo publicado. Recupéralo con
`git checkout publish/main -- <ruta>`.

### Lo que hay en `main` y no debe caerse

**Escucha — 480 lecciones de audio, 8 idiomas × 3 niveles.** Es la parte más fácil de
tirar sin querer, porque son 24 rutas y 480 mp3 que ninguna página de IELTS ni de ICFES
importa, así que un merge puede quitarlas sin que nada se ponga rojo a simple vista.

Protegido por el guardián (el build se para si desaparecen):

- las 24 series en `src/data/practica/series/`, con sus 20 episodios cada una
- las 24 rutas `src/app/(site)/practica/<idioma>/<nivel>/escucha/page.tsx`
- `src/components/practica/ListeningPlayer.tsx` y `ListeningJourney.tsx`
- `src/data/practica/listening-shuffle.ts`
- los 480 mp3 de `public/audio/<idioma>/<nivel>/`

Contexto completo en [`docs/escucha-estado.md`](docs/escucha-estado.md). Dos cosas que
conviene saber antes de tocar nada de ahí:

1. **La serie es la única fuente de verdad.** El generador de audio lee los mismos turnos
   que se pintan en pantalla. No edites un `*-listening.ts` para cambiar contenido: deriva
   de su serie.
2. **La duración de cada episodio sale del mp3**, no se escribe a mano. Si cambias audio,
   corre `node scripts/sync-listening-durations.mjs --write`. Si la inventas, la barra de
   progreso del reproductor miente.

**IELTS e ICFES** tienen sus propios marcadores protegidos en el mismo guardián
(`IELTSHubClient`, `IcfesAdaptiveGame`, `ICFES_SMART_BANK_SUMMARY`, Task 1, Nivel Radar).
Valen la misma regla: si el guardián se queja de ellos, tu rama se llevó algo por delante.

**Habla acompañada — 200 escenarios publicados.** Antes de tocarla, lee
[`docs/METODOLOGIA-HABLA-ACOMPANADA.md`](docs/METODOLOGIA-HABLA-ACOMPANADA.md) y
[`docs/habla-acompanado-blueprint.md`](docs/habla-acompanado-blueprint.md). El runtime en
`src/data/practica/habla-acompanado/` es la única fuente ejecutable; `artifacts/`, `outputs/` y
ramas `archive/*` son evidencia histórica, no contenido recuperable por copia. Un cambio de ficha
invalida su auditoría. Antes de integrar exige 20/20 escenarios, cinco perfiles frescos con
`check:habla-release:<objetivo>`, `check:habla-acompanada`, catálogo, TypeScript y build. Nunca
bajes pisos ni publiques un `12/12` como si certificara un conjunto de 20.

### Respaldo de ramas de trabajo

Antes de dar una rama `codex/*` por respaldada, comprueba si ya está en GitHub con
`git ls-remote --exit-code --heads publish <rama>`. Si necesitas respaldarla, usa el remoto canónico:

```bash
git push -u publish HEAD
```
