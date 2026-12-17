-- Historial de Idiomas WeLearn comunicado desde la ficha de Google.
-- Requiere 20261216181500_google_business_posts.sql. No envía contenido.
-- updated_at indica la comprobación administrativa en Bogotá, no la fecha
-- de publicación. Los horarios y el estado efectivo se gestionan en Google.
-- Se permite repetir una carga idéntica sin sobrescribir trabajo existente.
do $historial$
declare
  pieza record;
begin
  for pieza in
    select * from (values
      (
        'coreano_casa',
        'Una primera palabra en coreano',
        '/clases-de-coreano',
        '¿Necesitas saber leer hangul para empezar clases de coreano? Puedes empezar desde cero. Prueba con 집, que significa «casa».

A la izquierda está ㅈ y a la derecha, ㅣ. Juntas forman 지. Añade ㅂ debajo y obtienes 집. Aunque ves tres letras, el bloque se lee como una sola sílaba.

En Idiomas WeLearn puedes practicar lectura y pronunciación con un tutor en Sotomayor, Bucaramanga, o por videollamada. Consulta las opciones para empezar.',
        '2026-12-17T08:08:16-05:00'
      ),
      (
        'frances_futur_proche',
        'Cómo contar tus planes en francés',
        '/practica/frances/a1/gramatica/futur-proche',
        '¿Cómo dices «vamos a viajar» en francés? Nous allons voyager.

Para formar el futur proche, conjuga aller en presente y deja la acción en infinitivo. «Je vais voyager» significa «voy a viajar». Al cambiar de je a nous, cambia vais por allons. Voyager se queda igual.

Ahora inténtalo con «vamos a estudiar». ¿Te salió «Nous allons étudier»? Practica con más personas y verbos en la lección de francés A1 de WeLearn.',
        '2026-12-17T08:08:16-05:00'
      ),
      (
        'ielts_bga',
        'Preparación del IELTS en Bucaramanga',
        '/preparacion-ielts',
        '¿Buscas dónde preparar el IELTS en Bucaramanga? Antes de elegir un plan, revisa qué versión te piden, el puntaje global y el mínimo por habilidad.

Por ejemplo, si tu requisito incluye un mínimo de 6,0 en Writing y en el simulacro obtuviste 5,5, esa diferencia te da una prioridad concreta para estudiar.

En WeLearn puedes preparar el examen por videollamada o consultar disponibilidad presencial en Sotomayor. La inscripción al examen se hace aparte con el proveedor oficial. Revisa las opciones de preparación.',
        '2026-12-17T08:09:09-05:00'
      ),
      (
        'ingles_sede',
        'Clases de inglés en Sotomayor',
        '/clases-de-ingles-bucaramanga',
        '¿Dónde estudiar inglés en Bucaramanga si tu horario cambia cada semana?

La sede de Idiomas WeLearn está en la calle 47 # 29-33, en Sotomayor. Puedes consultar cómo alternar clases presenciales y sesiones por videollamada según la disponibilidad de tu tutor.

Para elegir un horario sostenible, lleva dos franjas posibles y una meta concreta. Por ejemplo, «puedo los martes en la tarde o los sábados en la mañana y quiero responder llamadas de trabajo en inglés». Consulta las modalidades y horarios.',
        '2026-12-17T08:09:09-05:00'
      ),
      (
        'portugues_ter',
        'Ter, tem y têm en portugués',
        '/practica/portugues/a1/gramatica/verbo-ter',
        '¿Se escribe tem o têm en portugués? Mira quién tiene la llave.

«Ela tem a chave» significa «ella tiene la llave». Si son varias personas, escribe «Elas têm a chave». El acento circunflejo distingue la forma plural del verbo ter.

Completa «Os alunos ___ uma dúvida». La respuesta es têm porque «os alunos» está en plural. Practica las demás formas de ter con la lección de portugués A1 de WeLearn.',
        '2026-12-17T08:09:09-05:00'
      ),
      (
        'legal_english_nda',
        'Legal English para leer correos',
        '/blog/ingles-para-abogados-y-profesionales-del-derecho',
        '«Could you send us the NDA?» Si recibes este correo en inglés, ¿qué documento te están pidiendo?

En inglés jurídico, NDA significa non-disclosure agreement, un acuerdo de confidencialidad. Si el correo menciona una LOI, se refiere a una letter of intent, una carta de intención.

Prueba a responder «I’ve attached the NDA for your review» cuando adjuntes el acuerdo para revisión. En la guía de Legal English de WeLearn encontrarás más vocabulario para trabajar en inglés.',
        '2026-12-17T08:10:17-05:00'
      ),
      (
        'cils_celi_italiano',
        'Qué cambia entre CILS y CELI',
        '/clases-de-italiano',
        '¿Qué diferencia hay entre CILS y CELI? Ambos son exámenes de italiano para extranjeros. CILS lo expide la Universidad para Extranjeros de Siena y CELI, la de Perugia.

Antes de escoger, pide a la institución que recibirá tu certificado el nombre de la prueba, la versión y el nivel que acepta. Después compara una muestra oficial de cada examen.

Consulta cómo preparar el CILS o el CELI con un tutor de italiano de WeLearn por videollamada o en Bucaramanga.',
        '2026-12-17T08:10:17-05:00'
      ),
      (
        'ingles_wh_clase',
        'Dónde o cuándo en inglés',
        '/practica/ingles/a1/gramatica/wh-questions',
        '¿Cómo eliges entre where y when en las preguntas en inglés? Piensa primero en la respuesta que necesitas.

«Where is the class?» pregunta por el lugar. Puedes responder «In Sotomayor».
«When is the class?» pregunta por el momento. Puedes responder «On Monday».

Si la respuesta es «At the library», ¿con cuál empiezas? Con where, porque la biblioteca es un lugar. Sigue con las preguntas de la práctica de inglés A1 de WeLearn.',
        '2026-12-17T08:10:17-05:00'
      ),
      (
        'italiano_andare',
        'Cómo conjugar andare en italiano',
        '/conjugador/italiano',
        'Si «voy» se dice «vado», ¿cómo dices «vamos» en italiano?

El verbo es andare. Compara «Vado in bicicletta» con «Andiamo in bicicletta». Al pasar de yo a nosotros, vado cambia a andiamo.

Prueba ahora con la tercera persona. «Lei ___ in bicicletta». La respuesta es va.

Escribe andare en el conjugador de italiano de WeLearn y compara las seis formas del presente.',
        '2026-12-17T08:11:27-05:00'
      ),
      (
        'niveles_ingles_mcer',
        'Qué significa tu nivel de inglés',
        '/blog/niveles-de-ingles-a1-a2-b1-b2-c1-c2',
        '¿Qué significan A1, A2, B1, B2, C1 y C2 cuando te preguntan por tu nivel de inglés?

El Marco Común Europeo agrupa los niveles en tres franjas. A corresponde al uso básico del idioma, B al uso independiente y C al uso competente.

Piensa en un viaje. Una cosa es pedir un pasaje y otra es explicar que perdiste una conexión y negociar una alternativa. ¿Cuál de esas situaciones puedes resolver hoy?

Explora los ejemplos por nivel de WeLearn. Son una orientación para estudiar.',
        '2026-12-17T08:11:27-05:00'
      ),
      (
        'frances_mon_ma_mes',
        'Mon, ma y mes en francés',
        '/practica/frances/a1/gramatica/adjectifs-possessifs',
        '¿Por qué en francés se dice mon livre, ma trousse y mes crayons aunque todo sea tuyo?

El posesivo se ajusta al objeto. Livre es masculino, trousse es femenino y crayons está en plural. En español dirías «mi libro», «mi cartuchera» y «mis lápices».

Hay un detalle al hablar. Se dice «mon amie» porque amie empieza por vocal, aunque sea femenino.

Prueba con «___ livres». La respuesta es mes. Practica más posesivos con WeLearn.',
        '2026-12-17T08:11:27-05:00'
      ),
      (
        'ingles_precio_hora',
        'Comparar precios de clases de inglés',
        '/clases-de-ingles',
        '¿Cómo comparar precios de cursos de inglés si las clases duran tiempos distintos?

Ocho sesiones de 45 minutos suman seis horas. Ocho sesiones de 60 minutos suman ocho. Divide el precio total de cada plan por las horas de clase que incluye y revisa qué materiales y correcciones cubre.

En Idiomas WeLearn puedes consultar los planes de inglés por videollamada en ciclos de cuatro semanas. Abre «Ver planes y precios» y elige la frecuencia que puedes mantener.',
        '2026-12-17T08:12:39-05:00'
      ),
      (
        'topik_hora_coreano',
        'Preparar el TOPIK I desde Colombia',
        '/examenes/topik',
        '¿Cómo empezar a preparar el TOPIK I desde Colombia? Trabaja por separado la comprensión auditiva y la lectura.

Prueba esta pregunta de práctica. Si escuchas «세 시에 만나요», ¿a qué hora es el encuentro? 세 시 significa «las tres». La frase propone verse a las tres.

Al practicar con audio, anota la hora que entendiste antes de leer la transcripción. En WeLearn puedes seguir con ejercicios de escucha, lectura y simulacros de TOPIK I.',
        '2026-12-17T08:12:39-05:00'
      ),
      (
        'ingles_plural_boxes',
        'Boxes, cities y toys',
        '/practica/ingles/a1/gramatica/plural-nouns',
        '¿Cómo se forma el plural de box, city y toy en inglés?

Una caja es one box y dos son two boxes. Después de la x, añade -es.

En city, la y sigue a una consonante. Cambia la y por -ies y obtienes cities. En toy, la y sigue a una vocal. Basta con añadir -s para formar toys.

¿Y el plural de baby? Babies. Pon a prueba estas reglas y descubre los plurales irregulares en la práctica de inglés de WeLearn.',
        '2026-12-17T08:12:39-05:00'
      ),
      (
        'frances_nominalisation',
        'Del verbo al sustantivo en francés',
        '/practica/frances/b1/gramatica/nominalisation-b1',
        '¿Qué es la nominalisation en francés? Es una forma de expresar una acción o una cualidad mediante un sustantivo.

«La bibliothèque ouvre à neuf heures» significa que la biblioteca abre a las nueve. Para anunciarlo en un cartel puedes escribir «Ouverture de la bibliothèque à neuf heures». El verbo ouvrir se convirtió en ouverture.

Prueba el mismo cambio con «Le train arrive». ¿Qué sustantivo usarías? L’arrivée. Practica más transformaciones en la lección B1 de WeLearn.',
        '2026-12-17T08:13:28-05:00'
      ),
      (
        'goethe_wann',
        'Escucha para el Goethe-Zertifikat',
        '/examenes/goethe',
        '¿Estás preparando el Goethe-Zertifikat A1? Entrena el oído para distinguir una hora de un lugar.

«Wann beginnt der Kurs?» pregunta cuándo empieza el curso. ¿Responderías «In Raum drei» o «Um neun Uhr»?

La segunda opción significa «a las nueve». La primera indica un lugar, el salón tres. Escuchar la primera palabra de la pregunta te ayuda a elegir.

Consulta la guía de WeLearn y prueba los ejercicios de alemán para tu nivel.',
        '2026-12-17T08:13:28-05:00'
      ),
      (
        'ingles_present_continuous',
        'Lo habitual y lo que ocurre ahora',
        '/practica/ingles/a1/gramatica/present-continuous',
        '¿Cuándo usas el present continuous en inglés? Compara una rutina con lo que está pasando ahora.

«She reads every night» significa que ella lee todas las noches.
«She is reading now» significa que está leyendo ahora.

Para describir la acción en curso, combina am, is o are con el verbo terminado en -ing. ¿Cómo dirías «Estamos leyendo»? We are reading.

Haz el siguiente ejercicio con preguntas y negaciones en la práctica A1 de WeLearn.',
        '2026-12-17T08:15:17-05:00'
      ),
      (
        'celpe_bras_correo',
        'Escritura para Celpe-Bras',
        '/examenes/celpe-bras',
        '¿Cómo practicar la escritura para el Celpe-Bras? Antes de redactar en portugués, identifica a quién escribes, qué pasó y qué necesitas que haga la otra persona.

Imagina que una reunión pasó del martes al jueves. Para avisarle a un compañero y pedirle confirmación, podrías escribir «Oi, Pedro! A reunião passou de terça para quinta. Você pode confirmar se vai participar?».

Ahora adapta el mensaje para tu directora. En WeLearn encontrarás más prácticas de comprensión y producción en portugués.',
        '2026-12-17T08:16:22-05:00'
      )
    ) as origen(clave, titulo, ruta, texto, verificado)
  loop
    insert into public.google_business_posts
      (source_key, title, source_path, summary, status, updated_at)
    values
      (pieza.clave, pieza.titulo, pieza.ruta, pieza.texto, 'manual', pieza.verificado::timestamptz)
    on conflict (source_key) do nothing;

    if not exists (
      select from public.google_business_posts
      where source_key = pieza.clave and status = 'manual'
        and source_path = pieza.ruta and title = pieza.titulo and summary = pieza.texto
    ) then
      raise exception 'Revisar versión existente de % antes de importar el historial de Google.', pieza.clave;
    end if;
  end loop;
end
$historial$;
