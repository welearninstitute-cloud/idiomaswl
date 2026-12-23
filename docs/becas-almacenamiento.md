# Becas escolares · Registro privado y avisos

**Prueba local con datos ficticios.** Las pruebas automáticas simulan Supabase y Resend. Se comprobó la migración en una base PostgreSQL local desechable con PGlite. Los roles anónimo y autenticado no pudieron consultar ni modificar filas. El rol de servicio registró los tres archivos cifrados con 4 MB originales, actualizó estados y eliminó el expediente de prueba. Esa prueba inicial fue exclusivamente local.

El 22 de diciembre de 2026 se autorizó una prueba externa independiente. La herramienta oficial de Resend envió un único mensaje generado por `prepareTestNotice` con el remitente transaccional verificado. Se comprobó la entrega en el proveedor y en la bandeja de entrada de destino. El mensaje carecía de datos y documentos de familias. Se revocó la conexión temporal. El flujo completo de una inscripción hasta el buzón con la configuración definitiva del servidor sigue pendiente.

El 23 de diciembre de 2026 se comprobó el recorrido con una segunda autorización, ya utilizada. La ruta HTTP local aceptó dos PDF ficticios, registró una sola fila cifrada en PostgreSQL desechable y generó el aviso. Un adaptador validó el contenido fijo, lo marcó como prueba y usó la herramienta oficial de Resend con permiso temporal de solo envío para el dominio. Se confirmó una entrega en Resend y en Recibidos de Gmail. Se eliminó la fila, se cerró el perfil y se revocó el permiso. Esta prueba no certifica la configuración de Supabase ni las credenciales de Vercel en producción.

## Almacenamiento instalado el 23 de diciembre de 2026

David confirmó que solo él tiene acceso al buzón. Se comprobó una única cuenta personal coincidente, confirmada y no anónima. Se configuraron `BECA_REVIEWER_USER_ID` y una clave nueva de 32 bytes para `BECA_ENCRYPTION_KEY` como secretos de producción en el proyecto de Vercel. Se guardaron `BECA_MODE=supabase` y `BECA_PAUSED=1` en el mismo entorno. No se asignaron fechas ni vigencia. No se tocó el secreto de las tareas comerciales. No se hizo un despliegue.

La [migración](../supabase/migrations/20261222230000_becas_escolares.sql) se aplicó en el editor SQL de Supabase, sin ejecutar otras migraciones. No volver a crear la tabla. Si se adopta la CLI para sincronizar el historial, contrastar primero el esquema existente y el historial de migraciones. Se revocaron los privilegios predeterminados de los roles de la API antes de conceder al servicio las cuatro operaciones necesarias. El [control transaccional](../supabase/checks/becas_acceso.sql) comprobó permisos de tabla y columna, denegación de lecturas de ambos roles públicos y operaciones del servicio sobre una fila ficticia. La prueba se revirtió. El resultado fue RLS forzada, cero políticas, cero publicaciones de replicación y cero filas. El plan siguió en Free.

El permiso para revisar expedientes se controla en el servidor tras validar la sesión con Supabase Auth, el correo verificado de propietario y el identificador individual. La cuenta del estudiante, otra administración o una coincidencia de correo sin el identificador no habilitan el panel. El rol técnico puede operar con datos cifrados. La confianza incluye la administración del servidor y de la infraestructura. Conservar bajo control exclusivo las cuentas de administración, el repositorio de producción y el gestor de secretos.

La [prueba de acceso a expedientes](../tests/becas-access.test.mjs) ejecuta los manejadores y el cifrado de la aplicación con identidad y respuestas de la base simuladas. Prueba lista, contador, tres descargas, edición y borrado con la convocatoria en pausa. Debe rechazar las otras identidades antes de consultar datos.

La clave de cifrado no se guardó en Git, en archivos locales, en SQL ni en el informe. No regenerarla si existen expedientes. Antes de abrir hay que comprobar la recuperación de claves, los accesos efectivos en el primer despliegue y la supresión automática. Mantener la pausa mientras se prueba la sesión de David y otra identidad de control, con ejemplos ficticios. La tarea de mantenimiento aún no se ha desplegado.

## Publicación informativa con recepción cerrada

La edición informativa se publica sin un cron de becas. No hay registros activos. Para la apertura, añadir a la lista de tareas de `vercel.json` la entrada `{"path":"/api/becas/mantenimiento","schedule":"37 * * * *"}` junto a las dos existentes. Configurar la autenticación, comprobar el mantenimiento con la recepción pausada y proteger la eliminación también durante pausas posteriores. No quitar la tarea mientras queden registros, avisos pendientes o datos por suprimir.

## Preparación de la versión 8

La página informativa y los canales de derechos pueden estar visibles con las postulaciones cerradas. La configuración por defecto es cerrada y la simulación con `BECA_MODE=local` queda inhabilitada en producción. La [política de datos](becas-privacidad.md) y la configuración de privacidad requieren confirmación de David antes de habilitar la recepción. Ninguna de las pruebas locales abre la convocatoria.

1. Comprobar región, permisos, tratamiento y retención en [Vercel](https://vercel.com/legal/dpa) y [Supabase](https://supabase.com/legal/customer-resources/data-processing-addendum), así como los accesos reales al buzón. Usar la migración, las claves y los controles descritos más abajo. No reutilizar secretos de demostración.
2. Verificar en el primer despliegue que la cuenta configurada en `BECA_REVIEWER_USER_ID` es la única que puede revisar expedientes. Probar con la sesión de David y otra cuenta de control, sin habilitar la recepción pública.
3. Registrar `BECA_APPROVED_VERSION` con la versión aprobada de [legal.ts](../src/lib/becas/legal.ts) y `BECA_POLICY_EFFECTIVE_ON` con la fecha real en formato AAAA-MM-DD, hora de Bogotá. Cada modificación de la política requiere una nueva versión. Introducir dos instantes ISO con zona para la recepción, `BECA_OPENS_AT` y `BECA_CLOSES_AT`. El inicio debe ser igual o posterior a la vigencia y el fin exclusivo posterior al inicio. No son las fechas del curso.
4. En caso de pausa, poner `BECA_PAUSED=1` sin cambiar la clave de cifrado, el modo de almacenamiento ni el mantenimiento. Reanudar con `0` dentro del plazo aprobado. Conservar la política aceptada. Las [variables de producción](https://vercel.com/docs/environment-variables) deben estar incluidas en la versión desplegada para que la configuración surta efecto.
5. El [verificador sin red](../scripts/check-becas-release.mjs) detecta configuración ausente o inválida sin imprimir valores. Se ejecuta con el entorno efectivo del servidor. Devuelve código 1 si faltan requisitos, lo esperado en local. No acredita titularidad, migración, recepción de correo ni cumplimiento legal.

```sh
node --experimental-strip-types --no-warnings --experimental-loader ./tests/ts-paths-loader.mjs scripts/check-becas-release.mjs
```

La prueba local [del formulario y del aviso](../tests/becas-notification.test.mjs) llama por HTTP a las rutas reales dentro del equipo. Supabase y Resend se sustituyen en memoria por respuestas de prueba, incluidos fallos y reintentos simultáneos. La aceptación del envío y la entrega se comprueban por separado. El [límite de idempotencia del proveedor](https://resend.com/docs/dashboard/emails/idempotency-keys) justifica detener el reenvío automático de solicitudes antiguas sin confirmar.

En el entorno final, con autorización de envío y acceso restringido durante la prueba, registrar una familia ficticia con dos PDF de ejemplo. Verificar una sola fila cifrada, el acceso de David, la denegación a los demás, un único correo sin información de la familia y el estado de entrega o la llegada al buzón. Revisar qué se registró en los proveedores y borrar el ejemplo de forma controlada. No probar con datos de menores y no repetir el envío si hay duda sobre el resultado del primero.

## Cómo funciona el registro

El servidor valida los datos, las autorizaciones y los archivos antes de llamar a [store.server.ts](../src/lib/becas/store.server.ts). El almacenamiento admite un soporte de residencia y uno o dos soportes de notas con un máximo total de 4 000 000 bytes. El identificador interno es un UUID v4. Un identificador repetido se rechaza sin sustituir la solicitud anterior.

Cada expediente y cada documento se cifra por separado con AES-256-GCM, un vector aleatorio de 12 bytes por operación y una etiqueta de autenticación de 16 bytes. El contexto autenticado vincula el contenido con el expediente y con el tipo de archivo. La lista de revisión solo lee los expedientes y sus metadatos. Cada archivo exige una consulta autorizada independiente. Las correcciones conservan el identificador, las aceptaciones y su versión, los adjuntos y el vencimiento. Véase [la documentación de cifrado de Node.js](https://nodejs.org/api/crypto.html#cryptocreatecipherivalgorithm-key-iv-options).

## Prueba local

- Activar únicamente con `BECA_MODE=local` en desarrollo, sin Vercel. Ejecutar Next sobre `127.0.0.1`. El código de acceso `BECA_LOCAL_CODE` y la clave de cifrado `BECA_ENCRYPTION_KEY` son secretos independientes del servidor. Mantenerlos fuera de Git, del cliente y de los registros. La clave requiere 32 bytes aleatorios en Base64 estándar con relleno.
- Los archivos viven en `.becas-local/` con permisos 0700 en carpetas y 0600 en documentos. Al completar el registro, una única operación de cambio de nombre coloca el expediente en la bandeja. La marca `local` indica ese canal. El adaptador local no invoca Supabase ni Resend.
- Los registros nuevos incluyen `inbox.receipt`, una entrada cifrada y autenticada que contiene únicamente el evento de recepción local y la hora. Se guarda atómicamente junto al expediente. Para comprobarla en servidor, usar `(await localStore(key)).receipt(id)` en el adaptador local. Se verifica su integridad y asociación con el expediente. Las correcciones dejan intacta la entrada. El borrado la elimina y la ausencia de evidencia devuelve `null`, incluso en registros antiguos que nunca la generaron. La bitácora acredita el registro en la bandeja local, sin dar por probada la lectura de un revisor ni la entrega de correo.
- A los 90 días desde el registro, el expediente deja de estar disponible. La siguiente lectura de ese registro, consulta de la bandeja o ejecución de mantenimiento elimina los datos vencidos. La vista local no ejecuta un proceso autónomo cuando el servidor está apagado. Borrar las solicitudes de ejemplo desde el panel al finalizar las pruebas.
- Para repetir las pruebas en una carpeta temporal aislada, ejecutar desde la raíz del proyecto el siguiente comando.

```sh
node --experimental-strip-types --no-warnings --experimental-loader ./tests/ts-paths-loader.mjs --test tests/becas-store.test.mjs
```

## Preparación para una posible publicación

1. Completar la [revisión legal y operativa](becas-privacidad.md), las pruebas de permisos y la aprobación del propietario antes de habilitar la recepción real. La configuración y las fechas de apertura son independientes del permiso de revisión y del trabajo de limpieza.
2. En un entorno nuevo y autorizado, aplicar una sola vez la [migración de becas](../supabase/migrations/20261222230000_becas_escolares.sql). Una fila contiene los datos y adjuntos cifrados y el estado del aviso. La misma inserción protege contra anexos huérfanos. Fuera del cifrado quedan el UUID, las fechas operativas, una revisión aleatoria, el identificador del mensaje de Resend y su estado. La API de revisión omite el identificador del proveedor. Se emplean [RLS de Supabase y permisos de tabla](https://supabase.com/docs/guides/database/postgres/row-level-security). Solo el cliente del servidor con privilegios de servicio debe acceder a esta tabla. Probar que las claves públicas y las sesiones ordinarias no pueden leer ni modificar registros.
3. Usar credenciales separadas de las de prueba. Configurar las claves existentes del cliente Supabase del servidor, `BECA_ENCRYPTION_KEY`, `BECA_MODE=supabase`, `BECA_OPENS_AT`, `BECA_CLOSES_AT` y `CRON_SECRET`. Usar fechas ISO con zona horaria. Guardar la clave de cifrado en un gestor de secretos. Para rotarla con solicitudes activas se necesita primero una migración de recifrado verificada. Su pérdida impediría recuperar expedientes.
4. Configurar `RESEND_API_KEY`, `BECA_NOTIFY_FROM` con remitente verificado y `BECA_NOTIFY_TO` con una única bandeja administrativa restringida. El [correo de aviso](https://resend.com/docs/api-reference/emails/send-email) solo anuncia una nueva postulación y remite a la ruta común `/becas/revision`. No lleva datos de familias, documentos, enlace de acceso, código de expediente ni credenciales. Para consultar su entrega, revisar los permisos descritos a continuación.
5. Verificar la ejecución programada y protegida de `/api/becas/mantenimiento` al menos cada hora, también fuera de las convocatorias. Eliminará las filas vencidas y procesará hasta ocho avisos por ejecución, entre reintentos y consultas de estado. Un fallo de envío conserva la solicitud. Vigilar los avisos pendientes y las ejecuciones fallidas sin registrar datos de los solicitantes.
6. Ensayar el ciclo completo con documentos ficticios, incluido el máximo de 4 MB. Validar capacidad, límites de transporte y costo antes de abrir. La codificación Base64 del envío interno a la base de datos puede ocupar cerca de 5,34 MB por solicitud, más metadatos. Definir los plazos de conservación de copias de seguridad y registros técnicos. El borrado quita la fila y los adjuntos del sistema activo. Los respaldos y las copias descargadas necesitan controles propios.

### Seguimiento de entrega

La [consulta de un mensaje](https://resend.com/docs/api-reference/emails/retrieve-email) usa `BECA_RESEND_STATUS_KEY` en el servidor. La clave debe pertenecer a la misma cuenta. [Resend no permite leer el estado con una clave de solo envío](https://resend.com/docs/dashboard/api-keys/permissions). El permiso de acceso completo abarca también otros recursos. Evaluar el riesgo antes de concederlo y mantener la clave de envío restringida e independiente. Si no se aprueba el acceso de lectura, dejar la variable vacía y verificar la entrega desde el panel privado del proveedor.

| Estado | Evidencia disponible |
|---|---|
| `local` | Se registró el aviso en la bandeja del equipo de prueba. |
| `pending` | Aún no se ha registrado aceptación por el proveedor. |
| `sent` | Resend devolvió el identificador del correo. La entrega al servidor de destino sigue sin confirmarse. |
| `delivered` | Se observó el evento de entrega al servidor de destino. El correo aún podría ir a spam o a una regla de reenvío. |
| `bounced` | El servidor de destino rechazó el mensaje. |
| `failed` | La API rechazó el envío o Resend informó fallo, cancelación o supresión. |
| `complained` | El correo se marcó como spam. Revisar la configuración con el destinatario. |

La reserva de un aviso dura 30 minutos. Los reintentos ante errores transitorios usan la misma [clave de idempotencia](https://resend.com/docs/dashboard/emails/idempotency-keys). La ventana del proveedor es de 24 horas. Para evitar envíos duplicados, al cumplirse 23 horas desde el registro, la siguiente ejecución detiene el reintento automático de un aviso sin confirmación y lo deja pendiente de revisión manual. Antes de considerar otro envío, consultar los registros del proveedor.

Una vez guardado el identificador de Resend, el proceso solo consulta [el último evento disponible](https://resend.com/docs/dashboard/emails/manage-emails). Una demora, un error de consulta, la apertura de un píxel o un clic no acreditan entrega. Sin clave de lectura, el aviso aceptado queda sin confirmar. Con acceso de lectura, la primera comprobación se habilita al minuto para la siguiente ejecución. Un resultado sin confirmar vuelve a comprobarse aproximadamente cada hora hasta 48 horas desde la aceptación. Tras confirmar la entrega se programan comprobaciones cada seis horas durante el primer día por posibles quejas o devoluciones. El rebote, el rechazo y la queja detienen el seguimiento. Las fechas dependen del horario y del volumen de la cola. El sistema consulta el último estado, no conserva un historial completo de eventos. Un incidente posterior a la última consulta puede quedar fuera del panel.

### Repetir una prueba con autorización expresa

1. Confirmar el buzón autorizado y la configuración de privacidad del dominio remitente. Desactivar el seguimiento de aperturas y clics si está habilitado. Mantener las credenciales en el servidor.
2. Solo después de autorizar el envío, usar `sendTestNotice(confirmedRecipient, testId)` en [el módulo de avisos](../src/lib/becas/store-notify.server.ts). El destinatario debe coincidir exactamente con `BECA_NOTIFY_TO`. Elegir un UUID v4 de prueba independiente y reutilizarlo para un reintento de esa misma prueba dentro de las 24 horas. El mensaje de prueba no incluye enlaces, datos de estudiantes ni archivos.
3. Consultar `checkNoticeDelivery(providerId)` con el identificador devuelto o revisar el estado en el panel de Resend. Confirmar aparte la presencia efectiva del mensaje en la bandeja final, incluidos filtros y reenvíos. El asunto de prueba incluye los ocho primeros caracteres del UUID en mayúsculas. Evitar registrar credenciales, direcciones o respuestas completas del proveedor.

El [comando de verificación](../scripts/check-becas-notification.mjs) no carga variables de otros entornos ni abre inscripciones. Ejecutarlo en un proceso privado con las variables de servidor correspondientes. El primer comando requiere autorización para el destinatario exacto. El segundo solo consulta el estado. No guardar claves en comandos, archivos de registro o Git.

```sh
node --experimental-strip-types --no-warnings --experimental-loader ./tests/ts-paths-loader.mjs scripts/check-becas-notification.mjs --send-test-to "$BECA_NOTIFY_TO" "$UUID_PRUEBA"
node --experimental-strip-types --no-warnings --experimental-loader ./tests/ts-paths-loader.mjs scripts/check-becas-notification.mjs --status "$ID_RESEND"
```

### Comprobaciones antes de aceptar archivos reales

- Limitar el tráfico por origen y tamaño en el perímetro. El contador de la aplicación sirve por proceso y se reinicia con cada instancia. Configurar un control distribuido y validar el comportamiento con familias que comparten una conexión.
- Mantener la revisión de archivos en un entorno aislado y aprobar un mecanismo de detección de contenido malicioso antes de abrir. La comprobación de formato, las restricciones para PDF, la recodificación de imágenes y las descargas como adjuntos no reemplazan el análisis antimalware. No subir documentos de niños a escáneres públicos. Véase la [guía de OWASP para carga de archivos](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html).
- Archivar en cada versión aprobada el texto completo de las condiciones y de la política. El expediente cifrado registra los textos de las cinco declaraciones, la fecha de recepción, la versión, la huella del contenido presentado y el nombre y vínculo declarados originalmente. Desde el borrador 4 guarda también una copia de los textos y fechas de la convocatoria mostrados al autorizar. Los expedientes anteriores no se completan con textos nuevos. Una corrección posterior de los datos operativos conserva esa evidencia hasta el vencimiento. La declaración por sí sola no acredita la identidad.
