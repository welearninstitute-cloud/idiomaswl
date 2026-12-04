# Biblioteca de libros del administrador

La pestaña **Libros** vive en el menú lateral de `/dashboard/admin`. El acceso al
panel exige una cuenta administradora verificada. Los archivos no se sirven desde
`public/`: están en la carpeta privada de Drive
[WeLearn · Libros (uso interno)](https://drive.google.com/drive/folders/1Mkn8P__Il6z52k9BtxNJMNC7I0i4y_kH).

## Progetto Italiano A1 · versión 1.1

José David Duarte Silva y Zhanna Korzh. La ficha de aula se identifica como
«En revisión editorial». La portada de la ficha sale de la primera página del
PDF del estudiante.

| Recurso | Archivo en Drive | Fuente local |
|---|---|---|
| Libro del estudiante, 302 páginas | [PDF](https://drive.google.com/file/d/1LTVvL3YbkPCO2veHMbWvUCNIEI0X2-EM/view?usp=drivesdk) | `output/pdf/welearn-italiano-a1-libro-del-estudiante-aula-admin.pdf` |
| Edición con soluciones, 414 páginas | [PDF](https://drive.google.com/file/d/1lVTNHlHRbSgcosaogFTI8ytvjunpX7wN/view?usp=drivesdk) | `output/pdf/welearn-italiano-a1-libro-con-soluciones-aula-admin.pdf` |
| Fuentes editables de los 24 capítulos | [ZIP](https://drive.google.com/file/d/1xWov6oUkYIDLMOsFQaBUSkbeTJPnQqG0/view?usp=drivesdk) | `output/italiano-a1/fuente-editable-hasta-capitulo-24.zip` |

Los dos PDF de Drive se comprimieron sin pérdida. Las 716 páginas coinciden
píxel por píxel con los maestros a 72 ppp y cada volumen conserva sus 88
anotaciones de enlace. Se cotejaron los MD5 de las tres cargas y se replicaron
los permisos individuales del corte anterior. Los archivos privados de
noviembre siguen disponibles para revertir el cambio de la ficha.

Drive concede lectura a `WeLearnInstitute@gmail.com` (propietario),
`josedavidduartesilva@gmail.com`, `david.duartes182@gmail.com` y
`zhanna.korzh@gmail.com`. Los correos `jose@welearn.com`,
`zhanna.duarte@mail.ru` y `zhanna@welearn.com` del registro de admins no tienen
una cuenta Google asociada y no se pudieron añadir sin enviar invitaciones.
Quien entre al panel con uno de ellos debe abrir Drive con una de las cuentas
anteriores. No se activó el acceso público mediante enlace.

La regresión editorial pasó 51 grupos de controles para los 24 capítulos y
20 pistas de audio. El registro editorial cuenta 694 actividades con respuesta.
La salida comercial queda pendiente de la prueba física y del pilotaje.

## WeLearn Portugués A1

| Recurso | Archivo en Drive | Fuente local |
|---|---|---|
| Libro del estudiante, 205 páginas | [PDF](https://drive.google.com/file/d/1PbfRmf4n1SYKDKdM01pim4GvNOgtCndQ/view?usp=drivesdk) | `output/portugues-a1/WeLearn_Portugues_A1_libro_del_estudiante.pdf` |
| Edición del profesor con soluciones, 260 páginas | [PDF](https://drive.google.com/file/d/1I4PXiO-uizyv0xVhuruLBzRkEel5ZIXb/view?usp=drivesdk) | `output/portugues-a1/WeLearn_Portugues_A1_libro_con_soluciones_para_profesor.pdf` |
| Fuente editable compacta, 20 capítulos | [ZIP](https://drive.google.com/file/d/1_o6N1DFGyrvGJiugMH-D9QypfAcuhiFi/view?usp=drivesdk) | `output/portugues-a1/WeLearn_Portugues_A1_editable_compacto.zip` |

El libro enseña portugués brasileño A1. El alfabeto y la pronunciación aparecen
antes del capítulo 01. Tiene 20 capítulos, cuatro repasos, 577 actividades de
capítulos y repasos, diez actividades iniciales de pronunciación y 20 audios A1
activos vinculados. La edición del estudiante no lleva el solucionario; la del
profesor sí. La portada del catálogo se renderizó del PDF del estudiante y no
usa una imagen externa.

Los tres archivos están en la misma carpeta privada que los de italiano, con
lectura para el propietario `WeLearnInstitute@gmail.com` y las mismas tres
cuentas del equipo indicadas arriba. No se activó el acceso público mediante
enlace. El harness editorial pasó para los 20 capítulos y los cuatro repasos;
la auditoría de las dos ediciones pasó en
`output/portugues-a1/ediciones/auditoria-ediciones.json`. Siguen pendientes la
lectura final del autor y una prueba física de imprenta.

La ficha se publicó mediante el [PR #72](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/72)
en `main@ab241cd449b71454045ddf968106048bf659dc9f`. Vercel informó
despliegue exitoso y la portada pública respondió HTTP 200 con la misma huella
que el archivo versionado. El panel sigue exigiendo sesión administradora.

## WeLearn Alemán A1

| Recurso | Archivo en Drive | Fuente local |
|---|---|---|
| Libro del estudiante, 203 páginas | [PDF](https://drive.google.com/file/d/1yCND10c1W_bpYR9ENSFeWYxX04LBIpFJ/view?usp=drivesdk) | `output/pdf/welearn-aleman-a1-libro-del-estudiante.pdf` |
| Edición del profesor, parte 1 de 2, páginas 1–129 | [PDF](https://drive.google.com/file/d/1Vjgeaj_FtpoKh83-QE8r-AxRc6TbBK0c/view?usp=drivesdk) | `output/pdf/welearn-aleman-a1-libro-del-profesor.pdf` |
| Edición del profesor, parte 2 de 2, páginas 130–260 | [PDF](https://drive.google.com/file/d/1RzEdMEt9HcsNjFqj3gke6ZzHP6cL0Lwe/view?usp=drivesdk) | `output/pdf/welearn-aleman-a1-libro-del-profesor.pdf` |
| Fuente editable de 24 capítulos | [ZIP](https://drive.google.com/file/d/1Z8DaJqDMszraAo78eDR0tT0lgtRDQ3I6/view?usp=drivesdk) | `output/aleman-a1/libro-final/WeLearn-Aleman-A1-fuente-editable.zip` |

El PDF original del profesor reúne 260 páginas en un solo archivo; se conserva
intacto en la ruta local. La copia de Drive se dividió después del capítulo 15
para respetar el límite de 100 MiB del conector. La segunda parte incluye los
capítulos 16–24, el material de consulta y 57 páginas de respuestas razonadas,
transcripciones y guiones. El estudiante no recibe esas soluciones.

El PDF de consulta del estudiante codificó 20 ilustraciones grandes como JPEG de
calidad 95 y sin submuestreo de color. Las partes docentes codificaron dos
ilustraciones cada una. Las 463 páginas resultantes conservaron el mismo texto,
los flujos de contenido, el tamaño A4 y todos los enlaces externos de sus
correspondientes páginas originales. La diferencia visual media máxima por
canal, en las páginas modificadas a escala 1,35×, fue 0,21 sobre 255; la portada
y dos páginas docentes se inspeccionaron. Los tamaños y SHA-256 se registran en
`output/aleman-a1/libro-final/entrega-admin-verificacion.json`.

Los cuatro archivos son privados: propietario `WeLearnInstitute@gmail.com` y
lectura para `josedavidduartesilva@gmail.com`, `david.duartes182@gmail.com` y
`zhanna.korzh@gmail.com`. No hay permiso «cualquiera con el enlace». La pestaña
del administrador es una biblioteca editorial interna; aún no publica el PDF
del estudiante a una cohorte matriculada. Ese acceso requiere una ruta con
control por matrícula independiente. La lectura final del autor y la prueba
física de imprenta siguen pendientes.

## WeLearn Noruego A1 · Bokmål

José David Duarte Silva y Zhanna Korzh. La ficha privada se identifica como
«En revisión editorial». La portada del panel se renderizó de la primera página
del PDF final del estudiante. El cierre interno está documentado en
`book_noruego_a1/CIERRE_FINAL_20261204.md` del workspace editorial.

| Recurso | Archivo privado en Drive | Fuente local |
|---|---|---|
| Libro del estudiante, 302 páginas | [PDF](https://drive.google.com/file/d/1riffFka9UllhTfM2wAVcvET3uoXxXL5M/view?usp=drivesdk) | `book_noruego_a1/output/pdf/WeLearn-Noruego-A1-estudiante.pdf` |
| Soluciones y guía docente, 113 páginas | [PDF](https://drive.google.com/file/d/1ObPLdNbHQBvHUniNClD9ET3X1FTpnorb/view?usp=drivesdk) | `book_noruego_a1/output/pdf/WeLearn-Noruego-A1-soluciones-guia.pdf` |
| Fuentes editables, manifiesto, acta y los cinco PDF | [ZIP](https://drive.google.com/file/d/1PCHeWWbxj4SUeDKWGCFabzFcbiWtoHTC/view?usp=drivesdk) | `book_noruego_a1/output/WeLearn-Noruego-A1-fuentes-editables.zip` |
| Cubierta del estudiante | [PDF](https://drive.google.com/file/d/14xrhmGSQXxDXYXPVzcEpQemUMB9qxhlG/view?usp=drivesdk) | `book_noruego_a1/output/pdf/WeLearn-Noruego-A1-cubierta-estudiante.pdf` |
| Cubierta de la guía | [PDF](https://drive.google.com/file/d/1-93dVKOZj7IvTl0-m8k7-LOF7Cm90hM8/view?usp=drivesdk) | `book_noruego_a1/output/pdf/WeLearn-Noruego-A1-cubierta-guia.pdf` |
| Contraportada | [PDF](https://drive.google.com/file/d/1IGNaFuM2eVFfBfA3FRpQM36-zBViXEXU/view?usp=drivesdk) | `book_noruego_a1/output/pdf/WeLearn-Noruego-A1-contraportada.pdf` |

El volumen tiene 24 unidades y 20 tareas de consulta: 1.060 tareas se localizan
en estudiante y guía. Estudiante y guía suman 415 páginas físicas y 414 de
contenido distinto, al descontar la cubierta docente variante. Las 49 pistas
son guiones de lectura docente; no hay MP3 ni QR. La segunda lectura de un
especialista externo en Bokmål y la prueba con alumnado adulto quedan para la
revisión posterior.

Los seis archivos se subieron a la carpeta privada de libros, se cotejaron
por tamaño con los maestros locales y se verificaron los permisos: propietario
`WeLearnInstitute@gmail.com`; lectura para
`josedavidduartesilva@gmail.com`, `david.duartes182@gmail.com` y
`zhanna.korzh@gmail.com`. No hay permisos de enlace público. Las concesiones
se hicieron sin correos de notificación.

## Lote de títulos para revisión interna

Las ediciones de Alemán A1 v1.1, Ruso A1, Start Deutsch 1, la serie TOEFL iBT
2026 y Celpe-Bras se registran en
`src/app/(site)/dashboard/admin/review-books.json`. El campo `driveId` de
cada recurso recibe el identificador del archivo de Drive. Verifica los bytes,
las huellas y los permisos individuales antes de completar el registro. La
tarjeta aparece solo cuando todos sus recursos tienen identificadores válidos.
Alemán v1.1 reemplaza la tarjeta alemana anterior al completar el registro.

El catálogo conserva el estado «En revisión editorial» y requiere una cuenta
administradora verificada. El catálogo se renderiza en el servidor tras
comprobar ese acceso. Los archivos requieren autorización individual de Drive. El repositorio contiene las portadas de referencia y los identificadores,
mientras que las descargas permanecen en Drive privado. La cubierta de la serie
TOEFL reúne las portadas de ambos volúmenes.

Manifiestos en el workspace editorial:

- Alemán: `output/aleman-a1/libro-final/ampliacion-aula-20261204/manifiesto-entrega.json`.
- Ruso: `book_ruso_a1/logs/manifest-aula-final.json`.
- Goethe A1: `handoff-local/goethe-a1-libro-20261204/MANIFIESTO-ENTREGA.json`.
- TOEFL iBT: `book_toefl_ibt_2026_vol2/evidence/manifest-serie.json`.
- Celpe-Bras: `handoff-local/celpe-bras-libro/MANIFIESTO-ENTREGA.json`.
