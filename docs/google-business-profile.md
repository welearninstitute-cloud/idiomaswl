# Perfil de Empresa de Google · WeLearn

## Alcance y estado

La ruta privada `/dashboard/admin/google-business` ofrece análisis de consultas, propuestas, guardado, registro manual, aprobación editorial y programación de actualizaciones de texto con el botón «Más información». El enlace aparece en el centro operativo como «Perfil de Google». La solicitud de programación se realiza solo cuando un administrador confirma el envío de una versión ya aprobada. Google gestiona la fecha mediante [scheduledTime](https://developers.google.com/my-business/reference/rest/v4/accounts.locations.localPosts). No hay publicación periódica desatendida, carga de fotos ni tareas nuevas de Vercel.

Estado inicial en validación local. El módulo se puede desplegar antes de obtener los permisos de Google. Si la tabla no existe, se mantiene disponible la consulta del catálogo y la copia de textos y enlaces, con almacenamiento desactivado. No se han aplicado migraciones en producción.

## Uso manual y consultas reales

1. En Rendimiento de Search Console seleccionar Web, un solo intervalo y el país de interés. Exportar CSV, descomprimir y abrir el archivo de consultas en el desplegable del administrador. Se admite el formato de España o Latinoamérica (`Consultas.csv`), inglés (`Queries.csv`) e italiano (`Query.csv`), hasta 1 MB o 5.000 filas. Se interpreta en la pestaña. La aplicación no almacena el archivo, no envía las consultas al servidor ni se conecta a Search Console.
2. Buscar consultas con impresiones y pocos clics, priorizando las relacionadas con los servicios ofrecidos. La posición es de búsqueda web. Las tablas de consultas son parciales. Para relacionar una búsqueda con la página que recibe sus impresiones, filtrarla por coincidencia exacta en Search Console antes de consultar Páginas. No sumar los dos informes.
3. Elegir «Buscar propuestas». Se buscan coincidencias literales y términos relacionados en el catálogo. La consulta no se incorpora al texto. Comprobar el idioma, la oferta y la página de destino. Guardar el borrador definitivo. La fecha es opcional para el registro de una publicación manual.
4. Usar «Publicar manualmente en la ficha». En «Preparar una imagen» se pueden copiar indicaciones para una ilustración adaptada al texto revisado. La generación se hace fuera del panel. Copiar texto y URL con UTM, ir a los perfiles de Google y comprobar la sede y los envíos existentes. Elegir Novedad, subir la imagen de la pieza e insertar la URL en Más información. Publicar o programar allí. El sistema de WeLearn no sube esa imagen ni hace la publicación cuando se elige esta vía.
5. Solo después de verificar la confirmación en Google, pulsar «Registrar envío manual» y confirmar la misma versión del texto. La cola guarda el estado `manual`, el responsable y el instante del registro, libera la reserva interna y bloquea edición y reenvío por la API. La fecha efectiva y la visibilidad se consultan en Google. El registro en WeLearn no cancela ni modifica la publicación.
6. Las dos migraciones reservan las claves de los envíos de campaña confirmados antes de instalar el módulo. Esas filas importadas tienen estado `manual`, revisión 1 y actor nulo porque no existía sesión de la aplicación en ese momento. Toda operación nueva en el panel guarda el identificador del administrador. Antes de activar la API, reconciliar la cola con la ficha y registrar los demás envíos. Ante un resultado incierto, revisar la ficha antes de cualquier intento adicional.

## Orden de puesta en marcha

1. En un entorno de prueba, aplicar `supabase/migrations/20261216181500_google_business_posts.sql`. Crea la tabla una sola vez y reserva tres publicaciones manuales. A continuación, aplicar `supabase/migrations/20261217130000_google_business_historial.sql` para añadir 18 registros y comprobar que hay 21 claves manuales distintas. La segunda migración admite una repetición idéntica. Ante una versión diferente, se detiene sin sobrescribirla. No reenviar esas publicaciones. RLS está habilitado. Los roles `anon` y `authenticated` no tienen permisos directos. Solo el servidor opera la tabla con el cliente administrativo después de verificar la sesión mediante `requireAdmin()`. Se usan las variables Supabase ya configuradas en el sitio.
2. Mantener `GBP_PUBLISH_ENABLED=false`. Confirmar acceso con administrador, denegación a no administradores, guardado, edición, aprobación y vuelta a borrador. En un segundo navegador, verificar que modificar una versión anterior no sobrescribe la última. Aplicar las migraciones pendientes en ese mismo orden en el entorno objetivo solo al aprobar la salida.
3. Confirmar la [aprobación del proyecto y sus cuotas](https://developers.google.com/my-business/content/prereqs). Comprobar el estado del trámite existente antes de iniciar cualquier nueva solicitud. La ficha debe cumplir la elegibilidad y quien tramite el acceso debe ser propietario o administrador. Seguir la [configuración oficial](https://developers.google.com/my-business/content/basic-setup). El cliente utiliza la API de información de empresa y Google My Business v4. Para identificar la cuenta se puede usar la API de administración de cuentas.
4. Utilizar un cliente OAuth del proyecto autorizado y el consentimiento del administrador para `https://www.googleapis.com/auth/business.manage` con acceso sin conexión. Este módulo consume una autorización ya otorgada. No incluye un flujo de inicio de sesión propio. Consultar [OAuth](https://developers.google.com/my-business/content/implement-oauth). No usar la cuenta de servicio de Calendar. Guardar fuera del repositorio y del navegador los valores de servidor `GBP_CLIENT_ID`, `GBP_CLIENT_SECRET` y `GBP_REFRESH_TOKEN`.
5. Identificar la cuenta y la sede con [accounts.list](https://developers.google.com/my-business/reference/accountmanagement/rest/v1/accounts/list) y [accounts.locations.list](https://developers.google.com/my-business/reference/businessinformation/rest/v1/accounts.locations/list), solicitando los campos de identificación. Configurar `GBP_ACCOUNT_ID` y `GBP_LOCATION_ID` con las partes numéricas. El Place ID de Maps es un identificador distinto. El módulo verifica en el servidor que `metadata.placeId` corresponda a la sede de WeLearn antes de enviar o consultar una publicación.
6. Usar «Comprobar acceso». Se renueva el token, se comprueba la ubicación y se intenta leer la lista de publicaciones. Esta verificación no envía contenido ni certifica que una publicación concreta vaya a ser aceptada. Conectar la cuenta no envía borradores anteriores.
7. Tras comprobar la lectura y autorizar la salida, activar `GBP_PUBLISH_ENABLED=true` únicamente en el entorno autorizado. Programar una sola pieza revisada y comprobar la ficha antes de ampliar el uso. La hora del editor se interpreta en Bogotá (UTC−5). Un clic en «Aprobar versión» solo reserva el horario en WeLearn. Para enviar hay que confirmar el segundo paso. La [política de la API](https://developers.google.com/my-business/content/policies) exige consentimiento previo y específico.
8. Revisar el estado con «Consultar estado en Google». Solo `live` indica publicación visible. No hay webhook ni sincronización automática en segundo plano. Los enlaces llevan `utm_source=google`, `utm_medium=organic`, `utm_campaign=welearn_gbp_piloto` y la clave estable de la publicación en `utm_content`. Comprobar la configuración de atribución del sitio antes de interpretar contactos.

## Contenidos y mantenimiento

`src/lib/google-business/catalog.server.ts` se compone al abrir el panel y al ejecutar una acción. Combina diez propuestas iniciales, cinco ejercicios editoriales sobre búsquedas y preguntas de rutas de examen publicadas, lecciones de la hora y ejercicios seleccionados de artículos vigentes. Se omiten fechas sugeridas pasadas. Hay una fila persistente por clave propia. Para una lección nueva sobre un mismo recurso, usar una clave diferente y un texto nuevo. Evitar transferir automáticamente precios, requisitos o fechas sin revisión. Comprobar la página de destino y editar el ejemplo antes de aprobar.

El servidor calcula el destino desde el catálogo. Si se retira o se reasigna una clave de origen, la pieza guardada conserva su estado y puede consultarse, pero se impide enviar la pieza hacia una ruta distinta. Los identificadores de Google, las credenciales y los datos del administrador no se entregan al cliente.

## Concurrencia y recuperación

Las escrituras de una versión incorporan la revisión y el estado anterior. La transición a `sending` debe completarse antes de invocar la creación de Google. Un conflicto por la misma clave, hora o revisión devuelve un aviso. Una denegación inequívoca vuelve a `approved` y requiere otra confirmación. El reintento automático queda bloqueado si se pierde una respuesta del proveedor o de la base de datos.

Si queda una fila en `sending` o `uncertain`, comprobar la ficha y el listado de Google por URL etiquetada, texto y hora con el propietario. Si la publicación existe, un operador autorizado debe vincular su nombre de recurso completo y estado en una sola actualización de esa fila, registrando actor, hora y nueva revisión. Si se comprueba que no existe y que no hay solicitudes en curso, se puede devolver la fila a borrador con revisión nueva. Ante duda, conservar el bloqueo. Una pieza rechazada queda como historial. Corregir el motivo antes de preparar una propuesta nueva.

Para detener salidas, establecer `GBP_PUBLISH_ENABLED=false` y aplicar la configuración. **Las publicaciones que ya aceptó Google siguen programadas allí.** Para cancelarlas se necesita una acción separada en la ficha. Si es necesario revertir el código, conservar la tabla restringida y sus referencias para reconciliar los envíos. No borrar registros para reintentar.

## Validaciones

- Pruebas del cliente con respuestas controladas de Google, catálogos, permisos de envío, horas y concurrencia.
- Validación del registro manual y de la lectura de CSV en tres idiomas, separadores, formato de números, límites y filtros. Los datos reales no forman parte del repositorio.
- Prueba de migración sobre PostgreSQL local en PGlite con roles de prueba, emisión de permisos, RLS, colisiones de horario y versión.
- TypeScript, ESLint de los archivos del módulo y controles de compilación de WeLearn.
- Pendientes en el entorno real la sesión administrativa con Supabase, el consentimiento y la comprobación de Google. No se requieren servicios externos para ejecutar las pruebas de código.

```sh
node --experimental-strip-types --no-warnings --experimental-loader ./tests/ts-paths-loader.mjs --test tests/google-business*.test.mts
npm run check:practica-catalog
npx tsc --noEmit
npm run build
```
