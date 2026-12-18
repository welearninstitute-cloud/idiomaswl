# Práctica de exámenes abierta

En producción, `EXAM_PRACTICE_ACCESS=open` abre el catálogo comprobado sin cuenta. Configurar `EXAM_PRACTICE_ACCESS=plans` y volver a publicar el commit de `main` restaura el acceso por plan, las compras y las renovaciones programadas. La configuración no modifica órdenes, accesos pagados ni códigos institucionales. La tarea de pagos sigue conciliando transacciones previas en modo abierto.

## Catálogo

| Examen | Simulacros habilitados |
| --- | ---: |
| IELTS Academic | 20 |
| TOEFL iBT 2026 | 20 |
| ICFES Inglés | 20 y el recorrido guiado de 55 preguntas |
| Goethe A1 | 10 |
| CILS/CELI | 18 |
| DELF/DALF | 2 |
| TOPIK | 10, incluido el diagnóstico de lectura |
| CELPE-Bras | 19 |
| Cambridge B2 | 10 |
| SAT Reading and Writing | 5 |

Los sets IELTS 21–40 están pendientes de aprobación de release. Goethe A2–C1, los bancos históricos ICFES sin cotejo, las versiones sin estímulos completos y los videos externos sin verificar quedan cerrados. Los guiados disponibles reutilizan su propio catálogo. En IELTS, los audios de ejemplo de Speaking quedan pendientes según su manifiesto. La práctica guiada conserva el audio de Listening y la realimentación de cada respuesta.

## Captura y verificación

El servidor envía el código a través de la integración existente con Resend. Usa `RESEND_API_KEY` y `COURSE_FROM_EMAIL` para el envío. Las comprobaciones firmadas usan `EXAM_VERIFICATION_SECRET` si está configurado o una clave derivada de `WELEARN_SIGNING_SECRET`. Consulta la [guía de rotación](rotacion-supabase.md). El código vence en diez minutos y el servidor limita los envíos y la comprobación. Un correo confirmado puede desbloquear el resultado de ese set después de persistir el lead. Las APIs siguen comprobando el acceso en el servidor.

Los registros entran a la tabla `leads` por la función existente `capture_public_lead`. El panel administrativo filtra por `exam_slug`. Las fuentes `<examen>-practica` y `<examen>-guided-practica` mantienen registros de ambos modos para un mismo contacto. Los metadatos guardan la confirmación del correo, el modo y el set. El flujo no requiere una migración.
