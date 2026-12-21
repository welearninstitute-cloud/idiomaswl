# ChatLab en el panel docente

## Para preparar la clase

En Administración, entra en **ChatLab** o en **Estudiantes → ChatLab · Progreso y guías**. Elige idioma y actividad. Puedes entrar a **Guías de clase** antes de que alguien empiece a jugar.

1. En **Errores frecuentes**, ordena por número de estudiantes o por porcentaje. Mira también el total de respuestas. Un error entre un único intento da 100 %.
2. Abre **Ver respuestas y estudiantes** para distinguir qué opción confundió a cada persona y si ya la corrigió. Los nombres abren el informe individual en otra pestaña.
3. Pulsa **Explicar en clase** para ir al turno exacto. Tienes los mensajes, el audio, las opciones, la reacción del personaje y las explicaciones. En el turno 2 se despliegan las tres posibles conversaciones privadas.
4. Abre **Modo clase** antes de compartir la pantalla. El grupo puede elegir una respuesta sin cambiar ninguna partida. Pulsa **Mostrar explicación** para revelar el resultado. Deja de compartir antes de volver a los informes.
5. **Vocabulario** permite buscar en el idioma del chat o en español y filtrar por categoría. **Repaso** incluye preguntas con solución desplegable y una actividad final para cada misión.

### Ejemplo para el estudio de diseño

En inglés, abre **Trabajo · Misión 1 → Turno 1**. Reproduce la nota de voz y pide que identifiquen el archivo y el orden de los destinatarios. Para revisar las opciones y las expresiones usa **Mostrar explicación**. El solucionario se consulta desde la sesión de administración.

### Descargar el material de clase

En **Guías de clase**, selecciona el idioma y una de las tres misiones de **Trabajo** o **Amigas**. Junto a la imagen aparecen **PDF del estudiante** y **PDF del docente**. Descárgalos antes de activar **Modo clase**. Solo el administrador puede descargarlos desde el panel. Comparte con el grupo el archivo que termina en `Estudiante.pdf`.

Cada misión incluye los cinco turnos de grupo, las tres posibles conversaciones privadas del turno 2, una escena ilustrada, el glosario de la misión con ejemplos bilingües y las ocho notas de voz. Los once chats independientes de cada idioma conservan su guía interactiva.

Los ejercicios de las páginas 1 a 4 y el repaso de las páginas 5 y 6 coinciden en ambas guías. La página 7 de tu copia explica qué pista pudo pasar por alto cada estudiante. Usa el texto de la respuesta si comparas la guía con una partida, porque el juego puede cambiar el orden de las opciones. Los ocho enlaces de audio y el QR necesitan conexión a internet.

## Qué se mide

- Se utiliza la última partida válida por estudiante e idioma. Al pulsar **Actualizar** se consultan los nuevos guardados. Una persona que juega en varios idiomas suma una sola vez en estudiantes con actividad. Su avance se muestra por separado para cada idioma.
- La precisión se calcula sobre los ejercicios que se intentaron. Los turnos 2 y 5 de cada misión, sus ramificaciones y las decisiones de la historia no se califican. Los turnos completados sí incluyen decisiones de grupo.
- Los errores se agrupan por idioma y ejercicio, usando la primera opción elegida. Cada estudiante cuenta una vez. **Con pista** indica que logró corregirse. **Por repasar** suma reintentos pendientes y casos en que el contacto terminó dando la solución.
- El listado incluye estudiantes sin partida y permite buscar por nombre o correo. Los filtros de búsqueda y estado del listado no alteran el resumen de la clase.
- El avance local de invitados y los códigos enviados manualmente quedan fuera de la clasificación automática. Para revisar códigos siguen disponibles los visores de cada idioma en Estudiantes.

## Mantenimiento

Los [materiales de misión](../scripts/chatlab_handouts/README.md) se preparan fuera del servidor. Para descargar cualquiera de las dos ediciones desde la web, el servidor comprueba la sesión de administrador con `requireAdmin`. Cada PDF se descifra en el servidor después de la comprobación. Ambas ediciones conservan sus nombres de descarga y se abren sin contraseña.

En la versión actual de Git, las 96 guías se guardan como `.pdf.enc`. Usa las dos copias con la marca V2 en el encabezado. El orden de las opciones cambió respecto de la primera edición. Si ya entregaste una copia anterior, corrígela con su pareja original. Las notas, los modelos y el léxico docentes también se cifran. Node.js utiliza AES-256-GCM con una clave exclusiva de ChatLab. En producción, `CHATLAB_GUIDES_KEY` se configura como secreto fuera del repositorio. Este cifrado protege la versión actual y deja intactos el historial de Git y las copias ya descargadas.

La ruta privada `/dashboard/admin/chatlab` valida al administrador, lee perfiles y partidas paginados y comprueba cada partida con el mismo validador del informe individual. No escribe datos ni crea tablas. La ruta de guías también exige administrador. La memoria compartida almacena únicamente contenido didáctico estático.

Los mensajes, el audio, las fotos y el glosario base proceden de las ocho versiones de ChatLab v4. Al cambiar un guion, conserva la correspondencia de los turnos y revisa los distractores según el orden de las opciones en los datos originales. El orden visual puede cambiar.

Con Node 24, sigue las [pruebas del material protegido](../scripts/chatlab_handouts/README.md) desde la raíz del repositorio. La demo de revisión utiliza datos sintéticos en un simulador local externo al repositorio. El enlace de acceso de esa demo no forma parte de la aplicación.
