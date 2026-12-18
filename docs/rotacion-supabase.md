# Cambio de credenciales de Supabase

La preparación es local. Cambiar el código no invalida una clave ni retira las copias anteriores de Git. Una clave privada expuesta debe retirarse con prioridad. Si se detecta uso indebido activo, escalar el incidente para su revocación inmediata. Consultar la [guía de Supabase para credenciales expuestas](https://supabase.com/docs/guides/security/rotate-leaked-api-keys).

## Configuración para la siguiente versión

| Variable | Alcance y uso |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Conservar el mismo origen HTTPS del proyecto. El cliente usa este origen para la sesión. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Clave publicable del proyecto para navegador, servidor con sesión de usuario y proxy. Next.js la incorpora al compilar. |
| `SUPABASE_SECRET_KEY` | Crear una clave privada exclusiva para el servidor web. Usar credenciales distintas por integración para los procesos externos que lo necesiten. |
| `WELEARN_SIGNING_SECRET` | Generar al menos 32 bytes aleatorios en un gestor seguro. Conservar el valor estable entre versiones y al rotar Supabase. Las firmas se derivan por finalidad. |
| `EXAM_VERIFICATION_SECRET` | Conservarlo si ya existe y es independiente. Cuando falta, el sistema deriva una clave para verificar correos a partir de `WELEARN_SIGNING_SECRET`. |

Las tres variables privadas se guardan en el gestor de secretos, fuera de archivos versionados, mensajes, registros y argumentos de consola. Mantener la separación por entorno. No se necesitan migraciones SQL, cambios de permisos, políticas RLS, contraseñas de usuarios ni cambios en Google. Mantener `GBP_PUBLISH_ENABLED=false`.

La aplicación y las herramientas prefieren las claves modernas. Admiten temporalmente `NEXT_PUBLIC_SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY` en su ausencia. La compilación con `VERCEL_ENV=production` exige el par moderno, un origen HTTPS y la firma independiente. El control comprueba formatos y separación, pero la autenticación efectiva depende de Supabase. La firma de la aplicación nunca usa una clave de base de datos.

## Antes de autorizar la salida

1. Inventariar la web, los scripts locales, las tareas programadas, los webhooks, los procesos de CI, las Edge Functions y cualquier cliente externo que use las credenciales anteriores. Revisar actividad anómala y permisos. No incluir valores ni trazas con cabeceras en el informe.
2. Preparar claves de reemplazo en el mismo proyecto. Comprobar primero con consultas de lectura autorizadas que el cliente público respeta RLS y que el servidor puede leer las tablas y Storage esperados. Confirmar el estado de la firma de Auth y la duración máxima de los JWT aún válidos.
3. Usar el encabezado `apikey` para las claves modernas y conservar el JWT del usuario en `Authorization`. Revisar las integraciones que construyen sus propias peticiones siguiendo la [guía de migración de Supabase](https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys).
4. Ejecutar `npm run check:supabase-keys`, `npm run test:supabase-keys`, los controles del repositorio y `npm run build` con datos locales de prueba. Comprobar que solo la clave publicable de prueba llega al navegador. Para un ensayo de scripts usar datos aislados y solicitudes interceptadas. La carga de audios y la siembra de contenido escriben datos reales si se les da acceso.
5. Coordinar el cambio fuera de entregas en curso. Los comprobantes, códigos y cookies firmados con la credencial anterior dejarán de validar. Los tokens de entrega de IELTS y TOEFL duran dos horas y los de Goethe hasta treinta días. Ante una entrega incompleta verificar la identidad y el registro antes de permitir retomar o reemitir el acceso. Evitar cargos y envíos duplicados. Las firmas de correo que ya utilizaban un secreto dedicado se conservan.

## Salida y retirada con autorización

1. Configurar las variables de la nueva versión antes de compilar. Revisar el consumo y los controles del repositorio. Publicar el lote aprobado desde `main` una sola vez. Registrar el commit y el identificador de la versión.
2. Verificar sesión existente, renovación, entrada y salida, administración, lectura, progreso ICFES, audios privados, verificación por correo, entrega y recuperación de resultados, y persistencia de pagos sin cobros reales. Revisar el panel de Google sin publicar ni reenviar. Las pestañas abiertas con el paquete anterior pueden necesitar una recarga.
3. Comprobar errores 401, 403 y 5xx y el uso de las claves por cada consumidor. Corregir las dependencias pendientes. Retirar las variables antiguas de los entornos en cuanto sus consumidores hayan migrado.
4. Con permiso explícito para revocar, desactivar el par heredado `anon` y `service_role`. Comprobar también la retirada del secreto JWT heredado cuando haya expirado el último token legítimo de esa firma con el margen recomendado. Mantener la clave asimétrica vigente. Seguir la [guía de firmas JWT de Supabase](https://supabase.com/docs/guides/auth/signing-keys). Confirmar en el panel la revocación, repetir las pruebas y revisar los registros.
5. Si falla la preparación, detener la salida. Si falla la versión publicada, corregir con credenciales nuevas o recuperar una versión verificada que admita esas credenciales. Una vez revocado el par anterior, nunca reactivarlo. Un artefacto que requiera las claves retiradas deja de ser una alternativa de recuperación.

Tras revocar, coordinar por separado cualquier limpieza de historial, copias y artefactos. Una reescritura de Git no elimina las copias descargadas ni reemplaza la revocación.
