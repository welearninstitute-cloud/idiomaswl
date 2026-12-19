// Keys match the group and episode number, then the clip in the v4 packs.
// Traps follow the original choices[1] and choices[2], independent of display order.
// Turns 2 and 5 are free decisions. Their teaching notes explore the consequences.
type TurnNote = {
  focus: string;
  explain: string;
  ask: string;
  answer: string;
  traps?: [string, string];
};

type Lesson = {
  title: string;
  objective: string;
  warmup: string;
  practice: string;
  model: string;
  turns: Record<string, TurnNote>;
};

export const lessons: Record<string, Lesson> = {
  office1: {
    title: 'Un sol en bata de baño',
    objective: 'Combinar las pistas de varios mensajes para confirmar qué enviar, a quién y en qué orden.',
    warmup: 'Si dos archivos se llaman «Final», ¿qué le preguntarías a tu equipo antes de enviar uno al cliente?',
    practice: 'En parejas, graben dos notas de voz en el idioma de la misión. Dan pide revisar el diseño y la otra persona confirma el archivo, el orden del envío y el reparto de los letreros.',
    model: '¿Me muestras el carrito antes de mandarlo al hotel? — Claro, te paso el de la carpeta dorada. Cuando lo apruebes, lo envío. Dejamos el sol clásico abajo y el de la bata en la terraza.',
    turns: {
      off_a: {
        focus: 'El archivo y el orden de envío',
        explain: 'Pide que unan cada color con un archivo en el mensaje de Leo. Luego vuelvan a escuchar a Dan y localicen la expresión que usa para pedir una revisión antes del envío.',
        ask: '¿Qué contiene la carpeta azul y cuál quiere ver Dan?',
        answer: 'La azul contiene la presentación para el hotel. Dan quiere revisar primero la maqueta del carrito, que está en la dorada.',
        traps: [
          'El orden es correcto, pero la carpeta azul contiene la presentación. La maqueta está en la dorada.',
          'La carpeta es la correcta. Enviarla primero al hotel dejaría a Dan sin tiempo para revisarla.',
        ],
      },
      off_b: {
        focus: 'Delegar una tarea',
        explain: 'Distingue la broma de Ben de su preocupación. Según a quién le pidan ayuda, en privado podrán revisar los correos con Ben, cambiar el dibujo con Leo o preparar la llamada al hotel con Dan.',
        ask: 'Si solo quieres saber qué versión salió del estudio, ¿a quién le escribirías y qué le pedirías?',
        answer: 'A Ben. Le pediría que revise el hilo de correos y confirme qué archivo se envió.',
      },
      off_f: {
        focus: 'Una versión para cada lugar',
        explain: 'Dibuja dos pisos. Pide que sitúen primero la terraza y luego el vestíbulo. Al oír la segunda parte, haz que digan qué objeto se sobreentiende cuando Leo menciona la bata.',
        ask: '¿Qué sol ve una persona al entrar al hotel? ¿Y si sube a la terraza?',
        answer: 'Al entrar ve el sol clásico. Arriba ve el sol en bata de baño.',
        traps: [
          'Intercambia las ubicaciones. El hotel eligió el sol en bata para la terraza.',
          'Repite el diseño clásico en los dos pisos y deja por fuera el que eligieron para arriba.',
        ],
      },
      off_g: {
        focus: 'Ruta de entrada y lugar de entrega',
        explain: 'Pide dos gestos distintos al escuchar a Dan. Que señalen por dónde pasan los letreros y dónde se quedan los menús. La anchura de las puertas explica el recorrido.',
        ask: '¿Qué se lleva por detrás y qué se entrega en recepción?',
        answer: 'Los dos letreros entran por detrás. Los menús se dejan en recepción.',
        traps: [
          'Invierte los objetos. Los letreros son demasiado grandes para la entrada principal.',
          'Los letreros siguen la ruta correcta, pero los menús quedarían en el vehículo. Los esperan en recepción.',
        ],
      },
      off_h: {
        focus: 'Insinuar sin revelar',
        explain: 'Compara lo que deja adivinar cada imagen. El nudo insinúa la bata, el vapor sugiere café y el amanecer juega con la idea del sol. Lean la reacción de Ben a la que eligieron.',
        ask: '¿Cómo mostrarías una pista sobre el vestuario sin revelar al personaje?',
        answer: 'Haría un primer plano del nudo del cinturón para que la gente intente adivinar qué es.',
      },
    },
  },
  office2: {
    title: 'La fila del café',
    objective: 'Reconocer límites de cantidad y actualizar un horario cuando solo cambia una de las actividades.',
    warmup: 'Si un local abre antes de que empiece una promoción, ¿qué dos horas anunciarías en la puerta?',
    practice: 'Una persona atiende la fila y otra llega de visita. Representen una conversación breve sobre el regalo, el color de la taza y el cambio de hora de la foto.',
    model: '¿Todavía alcanzo a recibir una taza? — A las nueve les damos una naranja a los primeros diez clientes. La foto pasó a las diez y media y la degustación sigue a las once.',
    turns: {
      off_i: {
        focus: 'Hora de inicio y cupo',
        explain: 'Haz que anoten un verbo junto a cada hora y encierren la cantidad que limita el regalo. Pide que expliquen qué le dirían al cliente número once.',
        ask: 'Si las puertas abren a las ocho y media, ¿cuándo comienza la promoción y quién se lleva una taza?',
        answer: 'La promoción empieza a las nueve. Hay tazas para los diez primeros clientes.',
        traps: [
          'Conserva la hora, pero extiende el regalo a toda la fila. Leo limita las tazas a diez clientes.',
          'Toma la hora de apertura como inicio de la promoción. Hay media hora de diferencia.',
        ],
      },
      off_j: {
        focus: 'Proponer un plan alternativo',
        explain: 'Pide que identifiquen la urgencia. Las tazas aún no aparecen. Ben puede buscarlas, Leo puede imprimir vales y Dan puede explicar la demora. Cada uno pide una ayuda distinta en privado.',
        ask: '¿Qué solución permite dejar constancia de quién tiene derecho al regalo mientras llega la caja?',
        answer: 'Pedirle a Leo que imprima vales y entregarlos a los diez primeros clientes.',
      },
      off_n: {
        focus: 'Relacionar caja, color y destinatario',
        explain: 'Reconstruyan la frase de Ben sustituyendo «las de la caja pequeña» por el color que mencionó Leo. Luego identifiquen a quién se refiere cuando habla del personal.',
        ask: '¿De qué caja salen las tazas para los huéspedes y quién recibe las otras?',
        answer: 'De la pequeña salen las naranjas para los huéspedes. Las azules van al personal del hotel.',
        traps: [
          'Cambia los colores de destinatario. Leo confirma que las tazas de la caja pequeña son naranjas.',
          'Acierta con los huéspedes, pero asigna las azules a un grupo externo. Ben habla de quienes trabajan en el hotel.',
        ],
      },
      off_o: {
        focus: 'Aplazar una sola actividad',
        explain: 'Anota la foto a las diez y la degustación a las once. Pide que tachen únicamente la hora que depende del fotógrafo y apliquen el cambio de media hora.',
        ask: '¿Cuánto tiempo habrá entre la nueva hora de la foto y el inicio de la degustación?',
        answer: 'Media hora. La foto queda a las diez y media y la degustación se mantiene a las once.',
        traps: [
          'Aplaza la degustación y deja la foto a las diez. El retraso es del fotógrafo.',
          'Aplica la media hora a las dos actividades. Dan pide mantener la degustación a las once.',
        ],
      },
      off_p: {
        focus: 'Dar indicaciones para una foto',
        explain: 'Pide que describan la pose sin nombrar la opción elegida. La invitada puede imitar el gesto de tomar café, atarle el cinturón al sol o copiar su sonrisa. El resto adivina qué foto salió.',
        ask: '¿Qué le pedirías a la invitada para que parezca la gemela del sol?',
        answer: 'Que copie su sonrisa de sueño y pose al lado del letrero con la misma bata.',
      },
    },
  },
  office3: {
    title: 'Un premio en secreto',
    objective: 'Distinguir un rumor de una confirmación y comunicar con precisión quién ganó cada premio.',
    warmup: 'Una periodista pregunta por un premio y solo tienes un rumor. ¿Cómo responderías sin comprometer al equipo?',
    practice: 'Simulen una entrevista breve. La periodista pregunta si el estudio ganó el premio principal. La persona entrevistada precisa el resultado y cuenta de dónde salió la idea de la bata.',
    model: 'Ganamos la votación del público. El premio principal fue para otro estudio. Lo curioso es que el sol en bata apareció por error y terminó encantándole a la gente.',
    turns: {
      off_q: {
        focus: 'Guardar un secreto hasta la confirmación',
        explain: 'Pide que distingan lo que Ben oyó de lo que el jurado ya confirmó. Luego identifiquen la condición que permite contar la noticia fuera del chat.',
        ask: '¿Se le puede adelantar la noticia en privado a la periodista?',
        answer: 'Todavía no. Ben pide esperar a que el jurado haga oficial la selección.',
        traps: [
          'Contárselo a la periodista también divulgaría el rumor, aunque aún no haya una publicación.',
          'Etiquetar al jurado al publicar se adelanta a su anuncio. El equipo debe esperar la confirmación.',
        ],
      },
      off_r: {
        focus: 'Contar un error con tacto',
        explain: 'Comparen tres maneras de reconocer el accidente. Ben puede citar el chat, Leo enseñar bocetos y Dan presentar la propuesta. En privado tendrán que decidir qué detalles conviene compartir.',
        ask: '¿A quién elegirías para mostrar cómo evolucionó el dibujo y qué material le pedirías?',
        answer: 'A Leo. Le pediría los primeros bocetos para enseñar cómo apareció la bata por accidente.',
      },
      off_v: {
        focus: 'Quién decidió cada premio',
        explain: 'Haz dos columnas, una para el público y otra para el jurado. Al escuchar a Dan, pide que escriban el ganador debajo de cada una y redacten un titular preciso.',
        ask: '¿Qué puede celebrar el estudio y qué premio se llevó otro equipo?',
        answer: 'El estudio ganó la votación del público. El jurado concedió el premio principal a otro estudio.',
        traps: [
          'Intercambia los resultados. Al equipo lo eligió el público y el premio principal fue para otro estudio.',
          'Suma dos victorias. Dan atribuye al equipo únicamente la del público.',
        ],
      },
      off_w: {
        focus: 'Adelantar una cita',
        explain: 'Traza las siete y las nueve en una línea de tiempo. Pide que muevan solo la ceremonia y comprueben si ahora queda más tiempo entre los dos inicios, como dice Leo.',
        ask: '¿A qué hora empieza cada evento tras el cambio?',
        answer: 'La ceremonia empieza a las seis y la fiesta a las nueve. Entre las dos horas de inicio hay tres horas.',
        traps: [
          'Pasar de las siete a las ocho retrasa la ceremonia. Leo dice que la adelantaron una hora.',
          'Adelanta también la fiesta. Su hora original se mantiene a las nueve.',
        ],
      },
      off_x: {
        focus: 'Entender una referencia informal',
        explain: 'Sustituye la forma coloquial que usa Ben por el nombre del objeto. Luego comparen quién vería el trofeo junto a la cafetera, en el hotel durante una semana o al lado del primer boceto.',
        ask: '¿Qué lugar permite contar de un vistazo cómo empezó la idea premiada?',
        answer: 'Junto al boceto original. Así se ven el primer dibujo y el trofeo que recibió el equipo.',
      },
    },
  },
  girls1: {
    title: 'Un plan de última hora',
    objective: 'Organizar una salida entre amigas y confirmar el turno, la parte de la cuenta y el punto de encuentro.',
    warmup: 'Si una amiga reserva y paga por todo el grupo, ¿qué datos necesitas para devolverle tu parte?',
    practice: 'Envíen a una amiga que acaba de abrir el chat una nota de voz con la hora del taller, el costo por persona y cómo encontrar la puerta correcta.',
    model: 'Reservamos para el domingo a las siete. Pásale a Mia los 18 dólares de tu entrada. Entra por la puerta lateral, junto a las bicicletas y frente a la panadería.',
    turns: {
      grl_a: {
        focus: 'Reservar el turno siguiente',
        explain: 'Pide que identifiquen la hora de referencia en el mensaje de Zoe. Al oír a Mia, que marquen esa sesión como llena y avancen exactamente una hora.',
        ask: 'Si la primera sesión empieza a las seis, ¿cuál pide reservar Mia?',
        answer: 'La de las siete del domingo por la noche. La de las seis está llena.',
        traps: [
          'Elige justo la sesión que ya se llenó. Mia pide la de una hora después.',
          'Las ocho quedan dos horas después de las seis. Mia quiere avanzar una sola hora.',
        ],
      },
      grl_b: {
        focus: 'Elegir y recordar',
        explain: 'Relacionen cada nombre con el mensaje privado que provoca. El flequillo le recuerda una foto a Mia. Milo lleva a un dibujo de Zoe y el coro a una anécdota de su solo.',
        ask: '¿Qué nombre elegirías si quisieras que Zoe te mostrara algo que ha estado dibujando?',
        answer: 'El de Milo y los pinceles. Zoe ha estado practicando cómo dibujar al perro.',
      },
      grl_f: {
        focus: 'Devolver la parte individual',
        explain: 'Pide que separen lo que adelantó Mia de lo que le debe cada amiga. Antes de calcular, que tachen el plato de comida que decidieron omitir.',
        ask: '¿Cuánto pagó Mia por las tres entradas y cuánto debes enviarle tú?',
        answer: 'Mia pagó 54 dólares en total. Mi entrada cuesta 18 dólares.',
        traps: [
          'Los 24 dólares incluyen seis de comida. El grupo decidió saltarse ese gasto.',
          'Los 54 dólares cubren las tres entradas. Mia pide que cada amiga le devuelva su propia parte.',
        ],
      },
      grl_g: {
        focus: 'Frente a un lugar y junto a otro',
        explain: 'Dibuja dos lados de una calle. Pide que ubiquen la puerta, las bicicletas y la panadería según las expresiones de lugar que usa Zoe.',
        ask: 'Si estás en la puerta de la panadería, ¿hacia dónde miras para encontrar a Zoe?',
        answer: 'Al otro lado de la calle, hacia la puerta lateral del taller que queda junto a las bicicletas.',
        traps: [
          'La escalera señala la entrada principal, que está cerrada al paso.',
          'La panadería es la referencia al otro lado de la calle. La cita es en la puerta lateral del taller.',
        ],
      },
      grl_h: {
        focus: 'Reconocer una broma entre amigas',
        explain: 'Pide que digan con sus palabras el requisito del taller. Las camisas de bolos, los delantales y las camisetas de campamento lo cumplen. Comparen las bromas que provoca cada elección.',
        ask: '¿Qué tienen en común las prendas y por qué hace gracia hablar de un código de vestuario?',
        answer: 'Todas se pueden manchar. Mia habla como si fuera una ocasión elegante cuando van a ensuciarse pintando.',
      },
    },
  },
  girls2: {
    title: 'Una cara conocida',
    objective: 'Distinguir nombres parecidos y seguir instrucciones que combinan posición, acción y momento.',
    warmup: 'Ves a alguien idéntico a una antigua profesora. ¿Cómo comprobarías quién es antes de saludarla?',
    practice: 'Por turnos, una persona da las reglas del retrato y otra las representa. Hagan una pausa en la música, cambien de color y pónganle un título al resultado.',
    model: 'Dibuja a quien está a tu derecha. Mírale la cara sin bajar la vista al papel. Cuando pare la música, cambia de color y conserva tu pincel. ¡Podríamos llamarlo «Mi mejor ángulo»!',
    turns: {
      grl_i: {
        focus: 'Dos nombres muy parecidos',
        explain: 'Divide la pizarra en «lo que recuerda Zoe» y «lo que lee Mia». Pide que repitan cada nombre con su contexto antes de decidir si reconocen a la mujer.',
        ask: '¿Cómo se llamaba la profesora y qué nombre aparece en el delantal?',
        answer: 'La profesora se llamaba June. En el delantal se lee Jane.',
        traps: [
          'Reconoce los dos nombres, pero los intercambia. Zoe recuerda a June y Mia lee Jane.',
          'Repite el nombre del delantal para ambas personas. Zoe recuerda que su profesora era June.',
        ],
      },
      grl_j: {
        focus: 'Salir de una situación incómoda',
        explain: 'Ensayen los tres inicios posibles. Admitir que miraban preocupa a Zoe, preguntar el nombre despierta la curiosidad de Mia y elogiar los aretes le recuerda a Zoe los que perdió.',
        ask: '¿Cómo preguntarías el nombre de la mujer sin dar por hecho que es la profesora?',
        answer: 'Disculpa, nos recuerdas mucho a una profesora que tuvimos. ¿Cómo te llamas?',
      },
      grl_n: {
        focus: 'A quién dibujar y dónde mirar',
        explain: 'Coloca una tarjeta de Zoe a la izquierda y una de Mia a la derecha de quien dibuja. Pide que señale a la modelo y muestre con la mirada cómo debe hacer el retrato.',
        ask: '¿A quién dibujas y qué haces con la mirada mientras mueves la mano?',
        answer: 'Dibujo a Mia, que está a mi derecha. Mantengo la mirada en su cara sin mirar el papel.',
        traps: [
          'Respeta la regla de la mirada, pero Zoe está a la izquierda. La modelo debe estar a la derecha.',
          'Elige a Mia, pero mirar el papel mientras dibujas obliga a apartar los ojos de su cara.',
        ],
      },
      grl_o: {
        focus: 'La señal para cambiar de color',
        explain: 'Simula que suena música y córtala de golpe. Pide que representen la instrucción de Zoe y que nombren tanto lo que conservan como lo que cambian.',
        ask: '¿Qué haces al llegar el silencio y qué queda en tu mano?',
        answer: 'Cambio de color y conservo el mismo pincel.',
        traps: [
          'Reconoce el momento correcto, pero cambia el pincel. Lo que se comparte es la pintura.',
          'Cambia de color al empezar la música. La señal llega cuando deja de sonar.',
        ],
      },
      grl_p: {
        focus: 'Entusiasmo y humor',
        explain: 'Invita a leer la primera frase de Mia como una queja y luego con entusiasmo. La petición de un título y las bromas sobre la nariz, el perfil o su mejor lado ayudan a decidir qué tono encaja.',
        ask: '¿Qué detalle del dibujo divierte a Mia y cómo sabes que le gusta el resultado?',
        answer: 'La nariz quedó detrás de la oreja. Mia celebra la ocurrencia y quiere ponerle título a la obra.',
      },
    },
  },
  girls3: {
    title: 'El retrato sorpresa',
    objective: 'Identificar una obra, respetar los límites de una publicación y aclarar un malentendido con tacto.',
    warmup: 'Si alguien te permite mostrar su cuadro, ¿qué tendrías que preguntar antes de publicar una foto donde también aparece esa persona?',
    practice: 'Trabajen en parejas. Una persona es Mia y la otra le pide permiso para publicar la foto. Acuerden el encuadre, identifiquen la obra y recuerden el plazo para votar.',
    model: '¿Puedo subir la foto del cuadro 40? — Sí, pero recórtala para que solo se vea la pintura. Y acuérdate de votar antes de las ocho y cuarenta y cinco.',
    turns: {
      grl_q: {
        focus: 'Números y pistas visuales',
        explain: 'Haz que el grupo diga en voz alta los tres números con su detalle visual. Luego oculta la lista y pregunta qué rasgo usa Mia para reconocer la obra que pintaste.',
        ask: '¿Cuál es el número del retrato de Mia y qué detalle permite identificarlo?',
        answer: 'Es el 40. Tiene la nariz detrás de la oreja.',
        traps: [
          'El 14 corresponde a la obra con dos mentones. Mia menciona la oreja.',
          'El 4 muestra unos ojos flotantes. El retrato con la nariz detrás de la oreja es el 40.',
        ],
      },
      grl_r: {
        focus: 'Elegir quién cuenta la historia',
        explain: 'Pide que escriban una frase para el cuadro desde tres voces. Tú lo pintaste, Mia posó y Zoe vio cómo lo hicieron. Comparen qué anécdota podría aportar cada una.',
        ask: '¿A quién citarías para contar cómo se veía la escena desde fuera?',
        answer: 'A Zoe. Como testigo, puede contar hasta cómo sostenía el pincel la artista.',
      },
      grl_v: {
        focus: 'Permiso para publicar una parte',
        explain: 'Dibuja un marco que incluya a Mia sosteniendo el cuadro. Pide que marquen qué debe quedar visible tras el recorte y expliquen por qué a ella le importa ese límite.',
        ask: '¿Qué autoriza Mia a publicar y qué debe quedar fuera del encuadre?',
        answer: 'Autoriza mostrar la pintura. Debe quedar fuera toda la figura de Mia, incluido su nuevo tatuaje.',
        traps: [
          'Deja visible a Mia y elimina la obra. Eso invierte el permiso que dio.',
          'Mantener a Mia en la foto incumple su petición de quedar fuera y podría revelar el tatuaje.',
        ],
      },
      grl_w: {
        focus: 'Hora límite para votar',
        explain: 'Señala las nueve en un reloj y retrocede un cuarto de hora con el grupo. Pide que propongan un voto que llegue a tiempo y otro que ya no cuente.',
        ask: 'Si Zoe intenta votar a las ocho y cincuenta, ¿todavía alcanza?',
        answer: 'Ya cerró la votación. Debía votar antes de las ocho y cuarenta y cinco, quince minutos antes del anuncio.',
        traps: [
          'Usa como límite la hora del anuncio. La votación termina un cuarto de hora antes.',
          'Suma quince minutos en lugar de restarlos. A las nueve y cuarto ya se conocen los resultados.',
        ],
      },
      grl_x: {
        focus: 'Corregir con tacto',
        explain: 'Comparen las consecuencias. Al presentar a Mia reciben un premio de comedia. Si muestran a Milo, el perro se queda con las golosinas. Si hablan con Jane en privado, obtienen tres entradas.',
        ask: '¿Cómo explicarías a Jane en privado por qué el retrato quedó en la categoría equivocada?',
        answer: 'Jane, creo que hubo una pequeña confusión. La modelo es nuestra amiga Mia. ¿Podríamos revisar la categoría?',
      },
    },
  },
};

// French v4 has its own plot, timings and distractors under the same clip IDs.
export function lessonsFor(locale: string): Record<string, Lesson> {
  return locale === 'fr-FR' ? frenchLessons : lessons;
}

const frenchLessons: Record<string, Lesson> = {
  office1: {
    title: 'Un sol en bata de baño',
    objective: 'Identificar el archivo solicitado, coordinar su revisión y proteger la sorpresa de la campaña.',
    warmup: 'Un cliente ya aprobó el precio y quiere ver el diseño. ¿Qué archivo le prepararías y qué revisarías antes?',
    practice: 'En parejas, una persona hace de Dan y la otra de Léo. Confirmen el archivo que se revisa primero, dónde instalar cada diseño y qué pueden mostrar esta noche.',
    model: 'Pásame la maqueta de la carpeta amarilla antes de enviarla al hotel. — Listo. El sol clásico va en el vestíbulo y el de la bata en la terraza. Esta noche solo mostramos la taza.',
    turns: {
      off_a: {
        focus: 'Pedir una revisión previa',
        explain: 'Recupera la pista de la carpeta amarilla. Pide que sustituyan «jeter un œil» por «regarder» y que identifiquen a quién señalan «me» y «je» en el mensaje de Dan.',
        ask: '¿Qué quiere ver Dan antes de que el archivo llegue al hotel?',
        answer: 'La maqueta del puesto de café. Léo confirma que está en la carpeta amarilla.',
        traps: [
          '«Le devis» es la cotización. El precio ya está aprobado y Dan quiere ver el diseño.',
          'Enviar el archivo directamente al cliente se salta la revisión que pide Dan con «avant de».',
        ],
      },
      off_b: {
        focus: 'Aclarar hasta dónde llegó una broma',
        explain: 'Retoma «en interne» y «entre nous». Ben pide que lo cubran, Léo sugiere guardar las dos versiones y Dan invita a defender la idea. Comparen qué respuesta abriría cada conversación privada.',
        ask: 'Cuando Ben pregunta si el dibujo ya salió del estudio, ¿qué puedes confirmar gracias al mensaje de Dan?',
        answer: 'Hasta ese momento el dibujo se había quedado dentro del equipo. El hotel aún no lo había recibido.',
      },
      off_f: {
        focus: 'Una elección para cada espacio',
        explain: 'Haz que completen «le peignoir» con la idea de «le soleil en peignoir». Pide que ubiquen los dos diseños al oír «dans le hall» y «en terrasse».',
        ask: '¿Qué versión eligió la clienta para la terraza y dónde queda la otra?',
        answer: 'El sol en bata va en la terraza. El clásico queda en el vestíbulo.',
        traps: [
          'Lleva el diseño clásico a la terraza. La clienta lo quiere dentro, en el vestíbulo.',
          'Manda los dos diseños arriba. La clienta eligió uno para cada espacio.',
        ],
      },
      off_g: {
        focus: 'Dar la vuelta y dejar un encargo',
        explain: 'Pide que repitan «les panneaux passent pas» añadiendo el «ne» que suele omitirse al hablar. Luego tracen el recorrido que indica «faites le tour par derrière».',
        ask: '¿Por dónde entran los letreros y en qué punto se entregan los menús?',
        answer: 'Los letreros pasan por detrás. Los menús se quedan en recepción.',
        traps: [
          'Invierte los destinos. Los letreros grandes deben entrar por detrás y recepción espera los menús.',
          'Acierta con los letreros, pero lleva los menús a la terraza. «À l’accueil» indica recepción.',
        ],
      },
      off_h: {
        focus: 'Mantener la sorpresa',
        explain: 'Relaciona «vendre la mèche» con revelar un secreto. Comparen qué se vería al encuadrar la taza completa, acercarse a la espuma o enfocar solo el asa.',
        ask: '¿Qué debe quedar fuera de la historia de esta noche y hasta cuándo?',
        answer: 'El sol en bata debe seguir siendo una sorpresa hasta mañana. Esta noche se puede mostrar un detalle de la taza.',
      },
    },
  },
  office2: {
    title: 'La fila del café',
    objective: 'Coordinar una promoción y preparar una foto que respete los horarios y la privacidad del cliente.',
    warmup: 'Si una persona que aparece en la foto pide quedar fuera, ¿cómo cambiarías el encuadre?',
    practice: 'Dejen una nota de voz para quien se encarga de las redes del hotel. Confirmen la nueva hora de la foto, el recorte, la hora de publicación y la cuenta que hay que etiquetar.',
    model: 'La foto se hará a las diez y cuarto. Recórtala para que el cliente quede por fuera. Publícala al mediodía en la cuenta del hotel y etiqueta al estudio.',
    turns: {
      off_i: {
        focus: 'Dos horas para dos acciones',
        explain: 'Relaciona «on ouvre» con las puertas y «ça démarre» con el café gratis. Pide que expliquen cómo «pile» refuerza la hora exacta.',
        ask: 'Si llegas a las ocho y media, ¿qué puedes hacer ya y cuánto te falta para el café gratis?',
        answer: 'Ya puedes entrar. Falta media hora para que empiece la promoción a las nueve en punto.',
        traps: [
          'A las ocho y media abren las puertas. El café gratis empieza treinta minutos después.',
          'Esperar hasta las nueve y media retrasaría el café treinta minutos. «Neuf heures pile» indica las nueve en punto.',
        ],
      },
      off_j: {
        focus: 'Repartir tareas y regalos',
        explain: 'Pide que identifiquen a quiénes se refiere «les autres». Asignar las calcomanías a Ben, el conteo a Léo o preparar las tazas con Dan lleva a tres consultas privadas distintas.',
        ask: '¿Qué recibe la décima persona de la fila y qué recibe la siguiente?',
        answer: 'La décima recibe una taza. La siguiente recibe una calcomanía.',
      },
      off_n: {
        focus: 'Aplazar un cuarto de hora',
        explain: '«Décaler» indica un cambio de hora. Pregunta qué sentido le da «la journaliste a du retard» y cuánto dura «un quart d’heure».',
        ask: 'Si la foto estaba prevista para las diez, ¿qué hora anotas ahora?',
        answer: 'Las diez y cuarto. La periodista llega tarde y hay que sumar quince minutos.',
        traps: [
          'Moverla a las nueve y cuarenta y cinco adelantaría la foto, aunque la periodista viene retrasada.',
          'Pasar de las diez a las diez y media supone un cambio de treinta minutos. Ben pide un cuarto de hora.',
        ],
      },
      off_o: {
        focus: 'Quedar fuera del encuadre',
        explain: 'Dibuja un marco con la silueta del cliente de espaldas. Pide que lo recorten hasta cumplir «hors champ» y que expliquen qué cambia al difuminar una cara.',
        ask: '¿Basta con que no se vea la cara del cliente?',
        answer: 'El cliente pidió quedar fuera de la foto. Hay que recortar toda su figura, incluso si está de espaldas.',
        traps: [
          'Mantener la espalda en la imagen sigue dejando al cliente dentro del encuadre.',
          'Difuminar el rostro deja la silueta a la vista. Además, el cliente ya está de espaldas.',
        ],
      },
      off_p: {
        focus: 'Publicar y etiquetar',
        explain: 'Comparen qué dato confirma cada respuesta y cuál añade Dan al contestar. En redes, «identifier» permite enlazar otra cuenta desde la publicación.',
        ask: '¿Desde qué cuenta sale la foto, cuándo y a quién se etiqueta?',
        answer: 'Sale al mediodía desde la cuenta del hotel. Hay que etiquetar al estudio.',
      },
    },
  },
  office3: {
    title: 'Un premio para el sol',
    objective: 'Precisar el resultado de un concurso, pedir permiso para anunciarlo y atribuir el trabajo a sus autores.',
    warmup: 'Una periodista te pregunta si ya ganaron. Por ahora sabes que hay tres finalistas. ¿Qué puedes afirmar?',
    practice: 'Simulen el intercambio entre el estudio y el hotel. Preparen un anuncio con el premio y los créditos. Acuerden quién lo publica primero y cuándo lo comparte el hotel.',
    model: 'Nuestro sol ganó el premio del público. Léo hizo la ilustración y Ben tomó la foto. Publicamos ahora en la cuenta del estudio y el hotel lo comparte esta noche.',
    turns: {
      off_q: {
        focus: 'Cantidad y posición en un concurso',
        explain: 'Subraya «faire partie des trois finalistes». Contrasta «trois» con «troisième» y pide que localicen la frase que deja pendiente el resultado.',
        ask: '¿Qué nos dice el número tres sobre el concurso?',
        answer: 'Hay tres finalistas y el estudio está entre ellos. Aún se desconoce el orden de los ganadores.',
        traps: [
          'Convierte la selección como finalistas en una victoria. El jurado todavía tiene que decidir.',
          'Confunde los tres finalistas con un tercer puesto. Ben habla del tamaño del grupo.',
        ],
      },
      off_r: {
        focus: 'Esperar autorización',
        explain: 'Usa un semáforo para representar «le feu vert». Ben puede avisar al equipo, Léo redactar un borrador y Dan esperar noticias del jurado. Pide que indiquen qué acción sigue en rojo.',
        ask: 'Si el hotel ya dio permiso, ¿por qué aún no se puede contestar a la periodista?',
        answer: 'Falta la autorización del jurado. Hasta recibirla, la noticia se queda dentro del equipo.',
      },
      off_v: {
        focus: 'Quién avisa y quién elige',
        explain: 'En «pas celui du jury», pide sustituir «celui» por el sustantivo al que se refiere. Luego distingue quién dio permiso para publicar de quién votó por el diseño.',
        ask: '¿Qué premio consiguió el equipo y quién lo eligió?',
        answer: 'Consiguió el premio del público gracias a los votos de la gente.',
        traps: [
          'El jurado comunicó el resultado y autorizó la publicación. El premio del estudio lo decidió el público.',
          'Cuenta dos premios, aunque «pas celui du jury» excluye explícitamente el del jurado.',
        ],
      },
      off_w: {
        focus: 'Atribuir los créditos',
        explain: 'Pide que reemplacen «moi» por el nombre de quien envía el mensaje. Luego asocien el lápiz y la cámara con una persona del equipo.',
        ask: '¿Qué nombres deben aparecer bajo la imagen y en qué funciones?',
        answer: 'Léo hizo el dibujo y Ben tomó la foto.',
        traps: [
          'Invierte los papeles. Ben dice «moi à la photo» porque él tenía la cámara.',
          'La foto sí es de Ben. Dan pidió añadir los créditos y el dibujo lo hizo Léo.',
        ],
      },
      off_x: {
        focus: 'Publicar y volver a compartir',
        explain: 'Distingue «dès maintenant» de «ce soir». Las tres respuestas inician la publicación del estudio. Pide que reconstruyan qué hace después el hotel y qué espera la periodista.',
        ask: '¿Hay que esperar hasta la noche para enviarle el enlace a la periodista?',
        answer: 'El estudio publica de inmediato y ya puede pasarle el enlace. El hotel compartirá el anuncio esta noche.',
      },
    },
  },
  girls1: {
    title: 'Un gato en una taza',
    objective: 'Coordinar una reserva, calcular un anticipo y seguir las instrucciones del taller de cerámica.',
    warmup: 'Si reservan tres cupos en un taller y piden un anticipo por persona, ¿cómo averiguas cuánto pagar hoy?',
    practice: 'Graben un mensaje para una amiga que llega tarde. Incluyan la hora de la sesión, el anticipo de las tres, qué partes de la taza se pintan y cuándo pasarán a recogerlas.',
    model: 'Reservé a las cuatro y adelanté 18 euros por las tres. Pinta solo los lados de la taza. El sábado paso a recogerlas a las cinco, una hora antes del cierre.',
    turns: {
      grl_a: {
        focus: 'El primer horario disponible',
        explain: 'Pide que conviertan «trois heures» al formato de 24 horas usando la lista de Zoé. Luego señalen a qué sesión se refiere «celle juste après».',
        ask: '¿Qué turno quiere Mia si el de las tres está lleno?',
        answer: 'Quiere el turno inmediatamente siguiente, el de las cuatro de la tarde, es decir, las 16:00.',
        traps: [
          'Las 15:00 son las tres de la tarde. Esa sesión está llena.',
          'Reservar a las 17:00 deja pasar la sesión de las 16:00, que todavía tiene cupos.',
        ],
      },
      grl_b: {
        focus: 'Adelantar dinero por persona',
        explain: 'Distingue «acompte» del precio completo y pide que calculen el anticipo «par tête». Las tres respuestas cubren al grupo y abren un mensaje sobre la sorpresa, el reembolso o una invitación.',
        ask: 'Si cada taza cuesta doce euros y el anticipo es de seis por persona, ¿cuánto adelantas por las tres?',
        answer: 'Adelanto 18 euros. Los 36 euros corresponden al precio completo de las tres tazas.',
      },
      grl_f: {
        focus: 'Respetar dos restricciones',
        explain: 'Señala el borde, la base y los lados de una taza. Recupera la instrucción de Mia y añade la de Zoé. Pide que expliquen qué deben conservar «tel quel».',
        ask: '¿Qué parte de la taza queda disponible para pintar?',
        answer: 'Los lados. Hay que dejar el borde como está y conservar la base blanca.',
        traps: [
          'El borde es precisamente la parte que la encargada pidió dejar intacta.',
          'Pintar la parte de abajo cubriría la base que Mia indicó que debía quedar blanca.',
        ],
      },
      grl_g: {
        focus: 'El día siguiente y la hora de cierre',
        explain: 'Pide que señalen en un calendario el viernes y «le lendemain». Después conviertan los horarios de la tarde al mismo formato que usa Zoé para el cierre.',
        ask: '¿Cuándo puedes recoger las tazas con una hora de margen?',
        answer: 'El sábado hacia las cinco de la tarde. El taller cierra a las seis.',
        traps: [
          'El viernes es el día en que estarán listas. Mia pide pasar al día siguiente.',
          'El sábado es correcto, pero a las siete de la tarde el taller ya habrá cerrado.',
        ],
      },
      grl_h: {
        focus: 'Calcular cuántas entradas faltan',
        explain: 'Haz que reemplacen el coloquial «nous file» por «nous donne». Luego comparen cómo las tres respuestas se ofrecen a conseguir la entrada que falta.',
        ask: '¿Por qué hablan de comprar una sola entrada si van las tres?',
        answer: 'El taller les da dos invitaciones. Una entrada adicional completa los tres cupos.',
      },
    },
  },
  girls2: {
    title: 'Las tazas en el concierto',
    objective: 'Actualizar dos horarios seguidos, acordar un punto de encuentro y elegir el momento para entregar una sorpresa.',
    warmup: 'Si adelantan el concierto y quieres llegar con tiempo, ¿desde qué hora calculas la cita con tus amigas?',
    practice: 'Organicen la sorpresa en dos mensajes. En el chat del grupo confirmen lugar y hora. En privado, acuerden con Mia dónde guardar la taza y cuándo dársela a Zoé.',
    model: 'Nos vemos a las 19:15 en la entrada de la plaza. — Mia, escondo la taza de Zoé en mi bolso y se la damos cuando termine su canción favorita.',
    turns: {
      grl_i: {
        focus: 'Dos cambios seguidos de hora',
        explain: 'Dibuja una línea de tiempo. Parte de las 20:00 y resta media hora por «est avancé». Desde el nuevo inicio, retrocede otro cuarto de hora por «avant le début».',
        ask: '¿A qué hora comienza ahora el concierto y a qué hora se encuentran?',
        answer: 'El concierto empieza a las 19:30 y las amigas se encuentran a las 19:15.',
        traps: [
          'Las 19:45 quedarían quince minutos después del nuevo inicio. Zoé quiere llegar antes.',
          'Las 20:15 quedan incluso después de la hora impresa en la entrada. Ambos cambios van hacia una hora más temprana.',
        ],
      },
      grl_j: {
        focus: 'Identificar una entrada por su ubicación',
        explain: 'Pide que señalen qué acceso sustituye «celle» en «celle qui donne sur la place». Zoé puede preguntar cómo reconocerte o qué secreto guardan. Si eliges a Mia, te pedirá que escondas la taza.',
        ask: '¿Por qué acceso se entra y qué punto cercano podrían usar para encontrarse?',
        answer: 'Por el acceso que da a la plaza. Pueden verse junto al quiosco.',
      },
      grl_n: {
        focus: 'Ubicación y protección de la lluvia',
        explain: 'Relaciona «se mettre à l’abri» con el cambio de clima. Pide que dibujen las dos carpas y marquen cuál permite ver al grupo musical sin mojarse.',
        ask: '¿Qué carpa propone Zoé y qué hay cerca?',
        answer: 'La grande, junto al escenario. La pequeña está al lado del puesto de bebidas.',
        traps: [
          'La carpa del bar ofrece techo, pero es la pequeña. Zoé quiere la grande junto al escenario.',
          'Frente al escenario seguirían a la intemperie. Zoé propone ponerse a cubierto.',
        ],
      },
      grl_o: {
        focus: 'El final de una canción',
        explain: 'Pide que identifiquen a quién se refiere «lui» y qué significa «morceau» en un concierto. Comparen la duración de la canción actual con la del evento completo.',
        ask: '¿Qué señal esperan para entregarle la taza a Zoé y por qué?',
        answer: 'Esperan a que termine la canción que está sonando porque es su favorita.',
        traps: [
          'Darle la taza antes de que termine interrumpiría su canción favorita.',
          'Esperar al final del concierto alarga demasiado la espera. Mia se refiere a esta canción.',
        ],
      },
      grl_p: {
        focus: 'Aceptar una invitación',
        explain: 'Transforma «ça vous dit» en una invitación más explícita. Comparen la respuesta que confirma el plan con las dos que añaden una oferta concreta para el pícnic.',
        ask: '¿Cómo confirmarías el lugar y te ofrecerías a llevar algo que haga falta?',
        answer: 'Me apunto al pícnic del domingo junto al canal. Yo llevo el mantel.',
      },
    },
  },
  girls3: {
    title: 'Un pícnic junto al canal',
    objective: 'Acordar un cambio de hora, seguir una ruta y distinguir entre enviar una foto y dar permiso para publicarla.',
    warmup: 'Si compartes una foto con un taller por mensaje privado, ¿qué tendría que hacer el taller antes de subirla a sus redes?',
    practice: 'En parejas, una persona explica cómo llegar al pícnic y la otra da instrucciones para tomar la foto y enviarla al taller. Incluyan cuándo podrán publicarla.',
    model: 'Cruza el puente, gira a la izquierda y busca la primera embarcación. — Perfecto. Pondré las tres tazas en fila con las asas hacia nosotras. Enviaré la foto por privado y les pediré que esperen nuestro permiso.',
    turns: {
      grl_q: {
        focus: 'Cambiar la hora de encuentro',
        explain: 'Pide que relacionen «j’ai raté mon bus» con la dirección del cambio. Partan de «midi pile» y sumen el tiempo que Mia necesita para llegar.',
        ask: '¿Qué hora deben confirmar en el chat para darle a Mia los veinte minutos que necesita?',
        answer: 'Las 12:20. Habían quedado al mediodía y Mia necesita llegar un poco más tarde.',
        traps: [
          'Las 11:40 adelantan el encuentro. Mia perdió el bus y necesita tiempo adicional.',
          'Las 12:40 retrasan el encuentro cuarenta minutos, el doble de lo pedido.',
        ],
      },
      grl_r: {
        focus: 'Repartirse el menú',
        explain: 'Pide que clasifiquen la bebida, el postre y «du salé». La elección abre una conversación privada sobre el queso de cabra, el pan o el deseo de Zoé de quedar fuera de la foto.',
        ask: 'Si Mia lleva té y Zoé lleva el postre, ¿qué te corresponde llevar?',
        answer: 'Algo salado para compartir. Puedo llevar dos quiches, un pastel salado o sándwiches.',
      },
      grl_v: {
        focus: 'El orden de las indicaciones',
        explain: 'Dibuja el puente entre las dos orillas. Haz avanzar una ficha al oír «traversez», gírala con «puis» y marca el punto de llegada con «juste après».',
        ask: '¿En qué momento giras y qué referencia te indica dónde está Mia?',
        answer: 'Primero cruzo el puente y luego giro a la izquierda. Mia está justo después de la primera embarcación.',
        traps: [
          'Cruza en el momento correcto, pero gira a la derecha hacia la ciclorruta. Mia está a la izquierda.',
          'Gira a la izquierda demasiado pronto. Antes de cruzar, las amigas siguen en orillas distintas.',
        ],
      },
      grl_w: {
        focus: 'Distribución y orientación de los objetos',
        explain: 'Pon tres tazas sobre una mesa. Pide que representen «côte à côte» y luego «les anses vers nous». Comprueben si se ven los tres dibujos en una foto horizontal.',
        ask: '¿Cómo deben quedar las tazas y hacia dónde apuntan las asas?',
        answer: 'Las tres van una al lado de otra con las asas hacia las amigas.',
        traps: [
          'La fila está bien, pero las asas miran al agua. Zoé pide que apunten hacia ellas.',
          'Las asas apuntan en la dirección correcta, pero al apilar las tazas se ocultan los dibujos.',
        ],
      },
      grl_x: {
        focus: 'Enviar por privado y autorizar la publicación',
        explain: 'Pide que identifiquen a quién sustituye «leur» y de quién es «notre accord». Las tres respuestas eligen un canal privado. El permiso para publicar sigue pendiente.',
        ask: '¿Qué puede hacer ahora el taller con la foto y qué debe esperar?',
        answer: 'Puede recibirla por privado. Antes de publicarla debe esperar el permiso de las tres amigas.',
      },
    },
  },
};
