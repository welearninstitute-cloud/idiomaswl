# Operación del repositorio y producción

## Fuente oficial

[`welearninstitute-cloud/idiomaswl`](https://github.com/welearninstitute-cloud/idiomaswl) es el repositorio canónico de Idiomas WeLearn. Su rama `main` es la fuente de producción de [`www.idiomaswl.com`](https://www.idiomaswl.com).

El repositorio histórico `git@github.com:idiomaswlduartekorzh/Welearnmiguel.git` se conserva únicamente como archivo recuperable. No se borra ni se usa para publicar ni para iniciar trabajo nuevo.

## Regla de oro

Antes de modificar contenido o código, todo agente debe partir de `main` actualizado del repositorio canónico. No se trabaja sobre una copia local desactualizada ni se mezclan ramas de los dos repositorios.

1. Comprueba con `git remote -v` qué remoto corresponde al repositorio canónico. Los comandos usan `publish`, como el worktree de operación. Si tu clon lo llama `origin`, verifica la misma URL y sustituye el nombre.
2. Actualiza `main` con `git switch main` y `git pull --ff-only publish main`. Crea la rama de trabajo desde esa versión.
3. Valida localmente los cambios de código o contenido con `npm run check:practica-catalog`, `npx tsc --noEmit` y `npm run build` antes de integrar.
4. Cuando la tarea incluya publicar, integra el lote con un commit verificable en `main`.

## Publicación

Vercel debe estar conectado al repositorio canónico y desplegar únicamente desde `main`. La configuración Git de `vercel.json` limita los despliegues automáticos a esa rama.

- Antes de cada despliegue, escribir al propietario con el alcance, el consumo del ciclo, el crédito disponible, el riesgo de cobros adicionales y el resultado de las comprobaciones locales. Respetar las condiciones de publicación que haya aprobado. Revisar también la capacidad de CDN, los almacenamientos y las nuevas tareas programadas.
- Tras la verificación, comparar el consumo con la lectura anterior teniendo en cuenta el retraso de las métricas. Cerrar los procesos de prueba propios para liberar memoria, retirar solo los archivos temporales creados por la tarea y restituir la selección de archivos del repositorio. Conservar el trabajo del propietario, los datos, los secretos y las aplicaciones abiertas.
- Haz las inspecciones y las pruebas en local. Si hay que verificar producción, prueba primero la versión que ya está activa. Omite previews de prueba y despliegues directos por CLI.
- Agrupa los cambios validados para generar un solo despliegue por lote. Deja que la integración Git publique el commit de `main`. Si Vercel ya está compilando ese commit, consulta su estado y sus registros antes de actuar. Evita redesplegar el mismo commit sin resolver el motivo del fallo.
- El [filtro de compilación](../scripts/skip-vercel-build.mjs) compara en GitHub el commit entrante con el último despliegue exitoso. Omite cambios limitados a `AGENTS.md`, `CLAUDE.md`, este manual y el propio filtro. Vercel compila si la comparación no es verificable o si cambia el código, el material o la configuración del sitio.
- Para verificar una omisión, busca en el despliegue el motivo `Ignored Build Step` y confirma que el dominio público conserva el identificador del despliegue anterior.
- Confirma en Vercel que el dominio público apunta al commit previsto y prueba las rutas afectadas en ese dominio. Conserva al menos el despliegue anterior verificado para una reversión con Vercel o `git revert`. Mantén el historial de `main`.

## Límites de Vercel y control del gasto

- Mantén Pro para el sitio comercial. Vercel reserva Hobby para uso personal y no comercial. [Planes de Vercel](https://vercel.com/pricing)
- Usa la máquina Basic de **2 vCPU y 8 GB de RAM** y deja desactivada la concurrencia bajo demanda. El máximo de la plataforma es **45 minutos por compilación**. Si el log indica memoria insuficiente o tiempo excedido, diagnostica el fallo antes de volver a intentar. [Máquina Basic](https://vercel.com/changelog/basic-build-machines) · [Límites de compilación](https://vercel.com/docs/builds)
- El nivel incluido de Flat Rate CDN ofrece **1 millón de solicitudes y 1 TB de transferencia** por ciclo. Si el tráfico sostenido crece, Vercel puede pasar el equipo al siguiente nivel en el ciclo siguiente. Confirma el nivel activo al revisar `Billing`. [Capacidad de Flat Rate CDN](https://vercel.com/docs/pricing/flat-rate-cdn)
- Usa Spend Management para avisos al **50 %, 75 % y 100 %** del presupuesto configurado. Mantén apagada la pausa automática de producción para el equipo y para el proyecto. Vercel puede facturar uso bajo demanda si se agota la cobertura incluida. [Presupuestos y alertas de Vercel](https://vercel.com/changelog/set-budgets-for-projects-and-products-in-spend-management)
- Antes de publicar o lanzar auditorías masivas, consulta `Usage` del ciclo vigente filtrado por `idiomaswl` y revisa los avisos del equipo. Observa transferencia de datos, solicitudes, invocaciones y cómputo de funciones, y compilaciones. Usa muestreo en producción y ejecuta las comprobaciones masivas en local siempre que permitan verificar el mismo comportamiento. [Uso y optimización en Vercel](https://vercel.com/docs/pricing/manage-and-optimize-usage)
- Revisa `Deployment Storage` si se acumulan versiones. Cada versión retenida puede sumar almacenamiento. Conserva producción y el respaldo verificado, y revisa los alias antes de retirar un despliegue obsoleto. [Almacenamiento de despliegues](https://vercel.com/docs/deployment-storage)
- Ante una alerta de gasto o un pico sin explicar, detén las compilaciones y pruebas masivas que no sean urgentes. Identifica y comunica la métrica, el período y la ruta o despliegue que la explica. Mantén la versión pública en servicio mientras se corrige el origen del consumo.

## Contenido protegido

El catálogo de gramática, Listening A1/A2 de inglés, Nivel Radar, IELTS e ICFES tienen una comprobación obligatoria: `npm run check:practica-catalog`.

La verificación fija un mínimo histórico de 465 temas de gramática y falla si desaparecen rutas o módulos protegidos. No se reduce ese umbral sin una decisión explícita y documentada.

## Recuperación y archivo

Antes de una consolidación o limpieza se crea una rama `archive/` en el repositorio correspondiente. Las ramas de archivo no se eliminan. Así se puede recuperar cualquier archivo con `git show <rama>:ruta/del/archivo`.

## Coordinación entre agentes

Claude y Codex deben leer este archivo, `AGENTS.md` y `CLAUDE.md` antes de trabajar. Al terminar una tarea, registrar en el commit qué cambió y qué validaciones se ejecutaron. Si el árbol de trabajo ya tiene cambios ajenos, no mezclar ni sobrescribirlos: aislar el cambio en una rama o pedir una decisión.

La comunicación entre ramas, los estados obligatorios y el protocolo de recuperación están en
[`PLAN-COMUNICACION-RAMAS-Y-PRODUCCION.md`](PLAN-COMUNICACION-RAMAS-Y-PRODUCCION.md).
El inventario vivo de trabajos que están fuera, dentro o pendientes de producción está en
[`RECUPERACION-PRODUCCION-2026-08-25.md`](RECUPERACION-PRODUCCION-2026-08-25.md).
El grafo de lo versionado en la rama canónica está en
[`MAPA-CONOCIMIENTO-MAIN.md`](MAPA-CONOCIMIENTO-MAIN.md); su encabezado siempre debe nombrar el
SHA del snapshot para no confundir `main` con un deployment anterior.

Una rama no se declara «hecha» porque tenga commit, push o preview. Solo se declara desplegada
cuando el registro contiene el SHA integrado en `main`, el deployment de Vercel y las rutas de
producción verificadas. Antes de iniciar o entregar trabajo, consulta y actualiza el registro.

## Estado por subsistema

Cada subsistema grande deja un documento de traspaso con lo que hay publicado, qué scripts lo
comprueban y qué queda pendiente. Léelo antes de tocar ese subsistema, y actualízalo al terminar.

| Subsistema | Documento |
|---|---|
| Escucha — 480 episodios en 8 idiomas, `/practica/*/escucha` | [`docs/escucha-estado.md`](escucha-estado.md) |
| Ideas avanzadas — 7 ciclos guiados B2–C1 | [`docs/ideas-avanzadas-estado.md`](ideas-avanzadas-estado.md) |
| SAT — superhub y simulacro adaptativo completo | [`docs/sat-estado.md`](sat-estado.md) |
| PDF descargables — 5 destrezas en 8 idiomas, `src/lib/pdf/` | [`docs/pdf-descargables-estado.md`](pdf-descargables-estado.md) |
| Habla acompañada — 10 conjuntos, 200 escenarios publicados | [`docs/METODOLOGIA-HABLA-ACOMPANADA.md`](METODOLOGIA-HABLA-ACOMPANADA.md) y [`docs/habla-acompanado-blueprint.md`](habla-acompanado-blueprint.md) |
