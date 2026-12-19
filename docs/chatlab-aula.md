# ChatLab en el panel docente

## Para preparar la clase

En Administración, entra en **ChatLab** o en **Estudiantes → ChatLab · Progreso y guías**. Elige idioma y actividad. Puedes entrar a **Guías de clase** antes de que alguien empiece a jugar.

1. En **Errores frecuentes**, ordena por número de estudiantes o por porcentaje. Mira también el total de respuestas. Un error entre un único intento da 100 %.
2. Abre **Ver respuestas y estudiantes** para distinguir qué opción confundió a cada persona y si ya la corrigió. Los nombres abren el informe individual en otra pestaña.
3. Pulsa **Explicar en clase** para ir al turno exacto. Tienes los mensajes, el audio, las opciones, la reacción del personaje y las explicaciones. En el turno 2 se despliegan las tres posibles conversaciones privadas.
4. Abre **Modo clase** antes de compartir la pantalla. El grupo puede elegir una respuesta sin cambiar ninguna partida. Pulsa **Mostrar explicación** para revelar el resultado. Deja de compartir antes de volver a los informes.
5. **Vocabulario** permite buscar en el idioma del chat o en español y filtrar por categoría. **Repaso** incluye preguntas con solución desplegable y una actividad final para cada misión.

### Ejemplo para el estudio de diseño

En inglés, abre **Trabajo · Misión 1 → Turno 1**. Pide que identifiquen el archivo por color y después ordenen los destinatarios. Reproduce la nota de Dan y pregunta qué significa *run it by me*. La carpeta dorada contiene el *mockup* del carrito y la azul, el *deck* para presentar la propuesta o *pitch*. Dan debe ver el diseño antes de enviarlo al hotel. Reutiliza la estructura con *Can I run an idea by you?* y pide a la clase otro ejemplo de su trabajo.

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

Los [materiales de misión](../scripts/chatlab_handouts/README.md) se preparan fuera del servidor y se sirven desde una ruta privada de administración.

La ruta privada `/dashboard/admin/chatlab` valida al administrador, lee perfiles y partidas paginados y comprueba cada partida con el mismo validador del informe individual. No escribe datos ni crea tablas. La ruta de guías también exige administrador. La memoria compartida almacena únicamente contenido didáctico estático.

Los mensajes, el audio, las fotos y el glosario base proceden de las ocho versiones de ChatLab v4. Las notas docentes y los ejemplos adicionales viven en `src/data/practica/chatlab-lessons.ts` y `src/data/practica/chatlab-lexicon.ts`. Al cambiar un guion, conservar la correspondencia de los turnos y revisar los distractores por orden de opción en los datos originales. El orden visual puede cambiar.

Con Node 24, ejecuta `node --no-warnings --test tests/chatlab-*.test.mjs` desde la raíz del repositorio. La demo de revisión utiliza datos sintéticos en un simulador local externo al repositorio. El enlace de acceso de esa demo no forma parte de la aplicación.
