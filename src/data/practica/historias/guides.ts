// Las instrucciones son para estudiantes hispanohablantes. Cada adaptación
// conserva sus propios diálogos, preguntas, respuestas y vocabulario.
import type { StoryVoice } from './types';

type Prompts = Pick<StoryVoice, 'listenHint' | 'transcriptHint' | 'write1Prompt' | 'write2Prompt'>;

export interface Guide {
  icon: string;
  color: string;
  tagline: string;
  opening: string;
  tip: string;
  final: string;
  question: string;
  note: string;
  prompts: [Prompts, Prompts, Prompts];
}

function prompts(listenHint: string, transcriptHint: string, write1Prompt: string, write2Prompt: string): Prompts {
  return { listenHint, transcriptHint, write1Prompt, write2Prompt };
}

export const tipScreen: Guide = {
  icon: '🍦',
  color: '#0369a1',
  tagline: 'Dos helados, una pantalla que pide propina y una reseña de una estrella. ¿Qué escuchó cada uno en el mostrador?',
  opening: 'La fila espera. Una niña sostiene dos helados mientras su mamá busca la opción de pagar sin dejar propina. Una frase basta para que alguien termine en problemas.',
  tip: 'Distingue lo que aparece en la pantalla de lo que solo sabemos por las personas que estaban allí.',
  final: 'Vuelve al momento en que gira la pantalla. El dueño mantuvo la configuración original, la clienta tuvo que elegir y el empleado acabó sancionado.',
  question: 'Si fueras el dueño, ¿qué harías con la sanción, los salarios y la pantalla de pago?',
  note: 'Propón un cambio concreto. Explica qué les dirías a la clienta y al empleado, y qué costo aceptarías asumir.',
  prompts: [
    prompts('Fíjate en quiénes la rodean cuando llega la hora de pagar.', 'busca la frase que ella dice haber pronunciado y a quién iba dirigida.', '¿Por qué le molestó la pantalla si suele dejar propina?', 'Explica qué relación hay entre el tamaño del botón, la fila y la pregunta de su hija.'),
    prompts('Separa lo que piensa de la propina de lo que piensa del comentario.', 'localiza la despedida y escucha otra vez cómo describe su propio tono.', '¿Qué creyó escuchar el empleado y cómo respondió?', 'Explica qué puede decidir el empleado y qué decisiones toman otras personas por él.'),
    prompts('Sigue el recorrido del dinero desde la instalación del sistema.', 'compara lo que el dueño podría haber hecho con lo que promete hacer.', '¿Por qué dejó las opciones de propina tal como estaban?', 'Distingue el cambio que puede hacer esta semana del problema que seguirá pendiente.'),
  ],
};

export const cashBar: Guide = {
  icon: '🍷',
  color: '#7e22ce',
  tagline: 'En la boda hay 96 invitados. Una amiga pide dos copas de vino y le cobran 24 dólares.',
  opening: 'La invitación llegó hace meses. La sorpresa llega con dos copas de vino. Antes de que corten la torta, a la novia ya le han contado tres versiones de la misma frase.',
  tip: 'Compara la invitación impresa con la página de la boda y sigue lo que cambia esa noche en la barra.',
  final: 'Una frase viajó desde la barra hasta la novia. La cuenta también cambió de manos. Reconstruye esos dos recorridos.',
  question: '¿Quién debería dar el primer paso para arreglar la amistad después de la boda?',
  note: 'Redacta el mensaje que enviarías. Decide si incluirías el costo del viaje, la invitación y el pago de la última parte de la fiesta.',
  prompts: [
    prompts('Distingue el dinero que ya había gastado de lo que le cobran en la fiesta.', 'busca qué parte de la página web consultó antes de llegar.', '¿Qué esperaba la invitada cuando se acercó a la barra?', 'Cuenta por qué le costó sentirse invitada y clienta a la vez. ¿Qué admite sobre su propio comentario?'),
    prompts('Escucha quién redactó la invitación y cómo llegó el comentario a la novia.', 'marca cuándo empieza a dudar de la frase que le atribuyen a su amiga.', '¿Por qué eligieron esa modalidad de pago para las bebidas?', 'Relaciona el presupuesto, la decisión sobre la tarjeta y la reacción de la novia al rumor.'),
    prompts('Presta atención a lo que pregunta dos veces y a lo que decide por su cuenta.', 'identifica qué sabe su esposa y qué explicación da ella a lo sucedido.', '¿Qué averiguó el novio sobre el comentario de la invitada?', 'Reconstruye qué pagó, por qué lo hizo y qué sigue sin contar en casa.'),
  ],
};

export const interpreter: Guide = {
  icon: '💼',
  color: '#1e40af',
  tagline: 'Una línea del currículum lleva seis años sin cambiar. Mañana aterriza un directivo que necesita intérprete.',
  opening: 'Quedan pocas horas para una visita que puede decidir el futuro de la empresa. La directora ya prometió que un empleado acompañará al visitante en su idioma durante tres días.',
  tip: 'Anota la hora de la promesa, la de la reunión y el dato que aparece en el segundo currículum.',
  final: 'Ordena los hechos del lunes. ¿Qué sabía cada persona cuando se comprometió a algo o cuando decidió callar?',
  question: '¿Quién debería hacer la primera llamada antes de que aterrice el visitante? ¿A quién llamaría?',
  note: 'Propón una solución para los tres días. Explica qué responsabilidad conserva cada persona incluso si la visita termina bien.',
  prompts: [
    prompts('Escucha qué objeciones expresa en la reunión y cuál reserva para su amigo.', 'busca los ejemplos que da de lo que sí puede entender.', '¿Por qué le asusta tanto el encargo de la directora?', 'Contrasta lo que dice el currículum con lo que podría hacer en una reunión y explica cómo llegó a esa situación.'),
    prompts('Recuerda a quién va dirigido el mensaje. Fíjate en lo segura que parece la directora.', 'compara esta promesa con lo que se sabe de la visita anterior.', '¿Qué tipo de atención promete y por qué le importa tanto?', 'Describe dos compromisos concretos. ¿Qué información le falta para poder cumplirlos?'),
    prompts('Fíjate en la diferencia entre hacer una pregunta y dar algo por hecho.', 'localiza cuándo descubrió el problema y qué la hace dudar ahora.', '¿Qué podría aportar la compañera y por qué se ha quedado callada?', 'Explica el efecto de sentirse invisible en la empresa y qué cambiaría si enviara un mensaje esta noche.'),
  ],
};

export const rentReceipt: Guide = {
  icon: '🧾',
  color: '#0f766e',
  tagline: 'Tres amigos se turnan para pagar el último centavo de la luz. Un día, una de ellas encuentra el recibo del arriendo.',
  opening: 'En este apartamento llevan la cuenta hasta de los centavos. Basta con abrir una carpeta azul para que una de las compañeras empiece a preguntarse cuánto pagan de verdad los otros dos.',
  tip: 'Guarda dos pistas para después. ¿Dónde está cada vaso en la foto y qué cambió en mayo?',
  final: 'Haz las cuentas otra vez. Los pagos cambiaron con el tiempo y cada persona tenía acceso a una parte distinta de la información.',
  question: '¿Cuánto le tocaría pagar a cada uno el próximo mes? ¿Alguien debería devolver dinero?',
  note: 'El total debe sumar 1.800 dólares. Defiende el reparto con algo que hayas escuchado de cada persona y anticipa una objeción.',
  prompts: [
    prompts('Distingue las cantidades que lee de las que da por hechas.', 'busca cómo comprueba el total y a quién le escribe al final.', '¿Qué descubre en la carpeta? ¿Por qué recuerda una cena?', 'Reconstruye su cálculo inicial. Explica qué parte puede comprobar ella misma y cuál depende de otra persona.'),
    prompts('Escucha qué pagó al comienzo y qué ocurriría si sus compañeras se fueran.', 'vuelve al momento del brindis y fíjate en el gesto que recuerda.', '¿Cómo justifica el precio que puso a cada habitación?', 'Presenta su mejor argumento y explica por qué la foto del primer día complica su versión.'),
    prompts('Escucha cuándo cambió su pago y qué pudo hacer con el tiempo que recuperó.', 'revisa quién envió el mensaje sobre mantener el acuerdo en secreto.', '¿Qué trato hizo la amiga y por qué lo aceptó?', 'Explica cómo cambió el reparto y qué revela el mensaje que vuelve a leer al final.'),
  ],
};

export const secondDate: Guide = {
  icon: '🍷',
  color: '#9f1239',
  tagline: 'En la primera cita, ella pone una condición para que haya una segunda. Él tendría que pagar hasta el gimnasio.',
  opening: 'La cena va tan bien que ya pidieron un postre para compartir. Entonces él pregunta cuánto le costaría a ella dejar de trabajar los fines de semana. Ella abre el presupuesto que lleva en el celular.',
  tip: 'Fíjate en lo que pasa mientras la hermana sale por café y en el momento en que el mesero se acerca a la mesa.',
  final: 'Reconstruye la conversación sobre los fines de semana y el mensaje que se escuchó en el salón. ¿En qué momento pudo aclarar cada uno lo que entendía por pagar los gastos?',
  question: '¿Volverías a salir con esa persona si estuvieras en el lugar de ella? ¿Y si estuvieras en el de él?',
  note: 'Compara lo que implicaría compensar una o dos bodas con pagar todos los gastos del mes. Explica qué le responderías a la hermana sobre el sábado.',
  prompts: [
    prompts('Distingue la cuenta de la cena, la deuda anterior y el presupuesto de un mes.', 'fíjate en cómo responde a la pregunta de cuándo empezaría el acuerdo.', '¿Qué espera que él pague y por qué menciona a su ex?', 'Explica qué haría con su propio sueldo y por qué le molestó la manera en que terminó la cita.'),
    prompts('Imagina el plan que él tenía en mente para un fin de semana.', 'revisa cómo reacciona el mesero y qué dice él justo después.', '¿Qué ingresos pensaba compensarle durante el viaje? ¿Cómo acabó involucrado el mesero?', 'Compara los gastos que imaginaba con la lista que escucha. Explica por qué insiste en el final de su mensaje.'),
    prompts('La hermana recuerda dos momentos distintos. Fíjate en quién controla la reproducción del audio en cada uno.', 'compara lo que se oyó antes y después de la pausa.', '¿Qué hizo para que se conocieran? ¿Qué podía ganar ella?', 'Reconstruye la mañana del martes y la llamada del viernes. ¿Qué sabe del sábado y qué tendría que adivinar?'),
  ],
};

export const sixWeeks: Guide = {
  icon: '🐕',
  color: '#92400e',
  tagline: 'Le encargó su perro a su hermano por seis semanas. Cuando regresa a buscarlo, ya han pasado tres años.',
  opening: 'Hay una fecha escrita en una bolsa de comida para perros y espacio para otro número de teléfono en una placa. Todos quieren lo mejor para Bruno. Cada uno entiende algo distinto cuando oye la palabra «casa».',
  tip: 'Sigue los cambios de fecha y pregúntate qué acordaron realmente por teléfono sobre el sábado.',
  final: 'En la puerta hay una correa y un zapato. Vuelve a ese momento con lo que ahora sabes sobre el dinero, las visitas y la rutina de Bruno.',
  question: '¿Dónde debería dormir Bruno esta noche y cómo decidirías dónde vivirá a largo plazo?',
  note: 'Ten en cuenta el cuidado diario, las transferencias y el bienestar del perro. Propón qué hacer con el dinero y qué número debería ir en la placa.',
  prompts: [
    prompts('Escucha qué le sorprende de la pregunta de su padre.', 'busca un gasto que aceptó para volver a vivir con su perro.', '¿Qué esperaba que ocurriera al llegar y qué la hizo dudar?', 'Explica qué significan para ella las fotos, los pagos y el zapato que Bruno trae a la puerta.'),
    prompts('Fíjate en cómo una visita de fin de semana acaba cambiando una rutina.', 'revisa la respuesta sobre el sofá y la información que revelaría una foto de la cuenta.', '¿Qué decidió el hermano sobre el perro y las transferencias?', 'Cuenta qué vio en su padre, qué decidió por su hermana y por qué le cuesta mostrarle el dinero.'),
    prompts('Escucha qué pide para el almuerzo del domingo y qué todavía debe hacer.', 'localiza el cambio en la manera de guardar la comida de Bruno.', '¿Qué cambió en la vida del padre desde que llegó Bruno?', 'Explica cómo aprendió Bruno a traer el zapato y por qué importa lo que el padre dejó sin decir.'),
  ],
};

export const resignationLetters: Guide = {
  icon: '💼',
  color: '#6d28d9',
  tagline: 'Dos amigas renuncian juntas el viernes. El lunes, una descubre que la otra es la nueva jefa.',
  opening: 'Durante años, un bolígrafo verde ha sido la señal de que una amiga le cubre la espalda a la otra. Después de entregar dos cartas de renuncia, una firma pone en duda esa complicidad.',
  tip: 'Recuerda qué hacen una por la otra y qué responden cuando les niegan el aumento.',
  final: 'Compara lo que cada persona sabía el jueves, el viernes y el lunes. ¿En qué momento cambió el riesgo de renunciar para cada una?',
  question: 'Si las dos volvieran a sentarse juntas, ¿quién tendría que explicar primero lo que hizo?',
  note: 'Distingue la promesa entre amigas de la obligación del jefe. Propón un acuerdo de trabajo que las dos pudieran aceptar.',
  prompts: [
    prompts('Escucha qué quiere cambiar en la tarjeta de las flores.', 'revisa cuánto tiempo tuvieron para hablar durante el fin de semana.', '¿Cómo se enteró de la noticia y qué promesa recuerda?', 'Explica qué tiene que ver la torta de cumpleaños con el enojo que siente al devolver su identificación.'),
    prompts('Presta atención a lo que intenta negociar antes de aceptar.', 'busca lo que tenía en pantalla cuando dijo que sí.', '¿Qué le ofrece su jefe y qué le dice de su amiga?', 'Explica cómo cambia la oferta su vida familiar y a qué se refiere cuando habla de un paracaídas.'),
    prompts('Separa lo que le autorizaron a gastar de lo que decidió contar.', 'busca la condición para disponer del dinero y la petición que recibe al final.', '¿Qué sabía el jefe antes de recibir las renuncias?', 'Reconstruye cómo usó la información que tenía y por qué todavía le queda una llamada difícil.'),
  ],
};

export const divorce: Guide = {
  icon: '🎤',
  color: '#9d174d',
  tagline: 'Un video de comedia llega a ocho millones de reproducciones. La excuñada de la comediante reconoce su divorcio.',
  opening: 'Hay una broma sobre unas toallas, un comentario de una tía y una camiseta que alguien lleva al trabajo. La comediante cambió los nombres. ¿A quién reconoció el público?',
  tip: 'Sigue el orden en que aparecen los comentarios. Distingue lo que ya se sabía de lo que se confirma después.',
  final: 'Una frase pasó de una conversación privada al escenario y de ahí a una camiseta. Reconstruye quién la dijo, quién autorizó su uso y a quién terminó afectando.',
  question: '¿Qué harías con el video, con la próxima presentación y con las camisetas ya impresas?',
  note: 'Decide qué permiso hacía falta en cada caso. Aplica el mismo criterio a los videos que ella publicó después de la separación.',
  prompts: [
    prompts('Escucha qué sabe el nuevo compañero y qué dato personal todavía desconoce.', 'localiza qué partes del video dejaría intactas.', '¿Por qué compartió el video y qué quiere que se elimine?', 'Explica cómo intenta proteger a su ex y por qué a él podría costarle creerle.'),
    prompts('Fíjate en qué cambió para contar la historia y a quién consultó.', 'busca el dato que conecta el chiste con las ventas de camisetas.', '¿Por qué creyó que podía usar la anécdota?', 'Cuenta qué pasó cuando dejó fuera el chiste y qué dudas tenía antes de publicar el video.'),
    prompts('Presta atención a la diferencia entre el lugar donde lo contó y el lugar donde lo oyó.', 'vuelve a la última frase y busca de quién era la primera risa.', '¿De dónde salió la broma del calendario y para qué se inventó?', 'Explica por qué le dio permiso a su hermana y qué detalle recuerda cada vez que ve el video.'),
  ],
};
