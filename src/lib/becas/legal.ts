import { MIN_ATTENDANCE, MIN_SCORE } from './progress.ts';

// Texto versionado. Antes de habilitar la recepción, completar docs/becas-privacidad.md.
// Conservar la versión exacta mostrada a la familia, incluidos los datos de contacto.
export const LEGAL_VERSION = 'becas-2026-12-22-v8';
export const RETENTION_DAYS = 90;
export const RETENTION_MS = RETENTION_DAYS * 86_400_000;

export const RESPONSIBLE = 'José David Duarte Silva';
export const PRIVACY_CONTACT = 'Calle 47 # 29-33, Sotomayor, Bucaramanga, Santander, Colombia · info@idiomaswl.com · +57 300 500 4253';
export const PRIVACY_IDENTITY = RESPONSIBLE + ', profesional independiente que ofrece las becas bajo la marca Idiomas WeLearn, es el único responsable del tratamiento de los datos de la convocatoria. Tiene su domicilio en Bucaramanga y atiende personalmente las consultas, peticiones y reclamos.';
export const PRIVACY_BRIEF =
  `La participación es voluntaria. Puedes abstenerte de responder preguntas sobre el estudiante o sobre datos sensibles. Para evaluar la solicitud necesitamos verificar escolaridad, notas, residencia y estrato. No pedimos datos de salud ni documentos de identidad. Usamos los datos solo para la postulación, la comunicación con el representante y la atención de sus derechos. Puedes consultar y corregir los datos, pedir prueba de la autorización, revocarla o solicitar la eliminación cuando proceda. Conservamos el expediente solo mientras sea necesario, por un máximo de ${RETENTION_DAYS} días calendario desde que recibimos la solicitud.`;

export const CHILD_NOTICE =
  'Queremos saber qué te gustaría aprender. David revisará tus notas y un documento de tu vivienda para decidir sobre la beca. Puede confirmar la información escolar con tu colegio. Cuéntale al adulto que te representa si quieres participar, si tienes dudas o si prefieres decir que no. Si no quieres participar, pueden cerrar el formulario sin enviarlo. También puedes pedirle ayuda para corregir o borrar tus datos. Si obtienes la beca, tendrás pruebas y actividades. Si algo te cuesta, podrás pedir ayuda, revisar tus notas y volver a intentarlo.';

export const LEGAL_SECTIONS: { title: string; paragraphs: string[] }[] = [
  {
    title: 'Aviso de privacidad de las becas escolares',
    paragraphs: [
      PRIVACY_IDENTITY,
      PRIVACY_CONTACT,
      'Usa estos canales para consultas sobre privacidad. No envíes boletines, recibos ni documentos de identidad por correo, por WhatsApp ni por redes sociales. Los soportes de postulación solo se cargan en el formulario habilitado.',
      PRIVACY_BRIEF,
      'En esta página puedes consultar la política completa y sus actualizaciones, incluso cuando se cierre la convocatoria.',
    ],
  },
  {
    title: 'Antes de postular a un estudiante',
    paragraphs: [
      'Este programa está dirigido a menores de edad que estudian en un colegio en Colombia. Su bienestar, privacidad y derechos son prioritarios. Si eres su representante legal, explícale qué información vas a compartir y para qué. Escucha y valora su opinión según su edad, madurez y comprensión antes de autorizar el envío.',
      'Participar es voluntario. Puedes abstenerte de responder preguntas sobre el estudiante o datos sensibles. Si faltan datos indispensables para comprobar los requisitos, es posible que no podamos evaluar la solicitud. Nunca exigimos datos sensibles para participar. Si el estudiante expresa que no desea participar o hay dudas sobre quién puede representarlo, detén el envío. Puedes consultar a David sin incluir datos del estudiante ni enviar archivos.',
    ],
  },
  {
    title: 'Qué información pedimos',
    paragraphs: [
      'De ti, como representante legal, pedimos tu nombre, vínculo con el estudiante y correo electrónico o teléfono de contacto. Usa tus propios datos de contacto.',
      'Del estudiante pedimos nombre, colegio, grado, desempeño general, departamento, municipio y estrato de la vivienda. Si el colegio las incluye, puedes mostrar sus notas de idiomas como evidencia de esfuerzo. Queremos conocer sus iniciativas, su esfuerzo al aprender idiomas y sus metas. También pedimos que confirmes la necesidad de apoyo económico.',
      'Te preguntamos por el idioma o programa que le interesa y su modalidad preferida para organizar las clases. Puede elegir clases virtuales desde cualquier lugar de Colombia, presenciales en Bucaramanga o cualquiera de las dos opciones.',
      'Para acreditar la vivienda habitual, adjunta una constancia oficial o un recibo con la dirección y el estrato. Para las notas basta una constancia verificable del colegio que cubra los dos últimos períodos. También puedes presentar los boletines. El estrato describe la vivienda y por sí solo no demuestra los ingresos del hogar.',
      'Oculta fotos, números de identificación y de cuenta, valores y códigos de pago, datos de terceros y cualquier información ajena a la beca. Evita compartir información de salud, religión u otros datos íntimos, incluso en los textos libres.',
    ],
  },
  {
    title: 'Cómo evaluamos la solicitud',
    paragraphs: [
      'David revisa los documentos y las respuestas para evaluar la solicitud. Si hay dudas sobre la representación, suspende la revisión y pide aclaración al adulto por un canal privado antes de continuar. Puede contactar al representante legal para pedir aclaraciones o confirmar la asignación de la beca. Ningún algoritmo decide a quién se concede la beca. Registraremos la fecha, las autorizaciones y la versión de esta política para acreditar tu decisión y atender solicitudes sobre los datos. Si hay rectificaciones o reclamos, se registra lo necesario para tramitarlos sin sustituir la autorización original.',
      'Si hace falta, podremos confirmar con el colegio la matrícula escolar, los periodos y el desempeño, y con la entidad que emitió el soporte de vivienda su autenticidad, dirección y estrato. Usaremos sus canales oficiales. El colegio no necesita conocer la situación económica de tu familia y el emisor del soporte de vivienda no necesita conocer tus notas.',
      'No usaremos la postulación para ventas, publicidad, testimonios ni campañas. No publicaremos nombres, documentos ni resultados individuales. Si se otorga la beca, la matrícula y el seguimiento de asistencia y calificaciones se tramitarán por separado, con información y autorizaciones propias. Las notas del curso no forman parte del expediente de postulación.',
    ],
  },
  {
    title: 'Quién puede acceder y por cuánto tiempo',
    paragraphs: [
      'Solo José David Duarte Silva estará autorizado para revisar las postulaciones y abrir los documentos en el panel privado. El aviso interno de nueva postulación no incluirá nombres, datos de contacto de la familia, respuestas, referencia de la solicitud ni adjuntos.',
      'Vercel alojará el formulario y Supabase almacenará los expedientes cifrados. Resend gestionará los avisos internos. Si escribes al correo de privacidad, Cloudflare reenviará el mensaje al buzón institucional de Google. Estos servicios pueden procesar información fuera de Colombia. Los contratamos para sus funciones técnicas. Puedes consultar a David sobre el tratamiento por estos proveedores. Se atenderán también los requerimientos válidos de las autoridades competentes.',
      `La base de cada convocatoria funciona desde la primera solicitud hasta la eliminación de su último expediente. Conservamos cada solicitud, sus autorizaciones, documentos y anotaciones solo mientras sean necesarios para la convocatoria. El plazo máximo del expediente activo es de ${RETENTION_DAYS} días calendario desde que recibimos la solicitud. Corregir datos u obtener la beca no amplía este plazo. La matrícula se gestiona por separado.`,
      'Cuando el expediente deje de ser necesario, lo eliminaremos. Al vencer el plazo se bloquea el acceso y se ejecuta la limpieza programada. Las copias de seguridad quedan fuera del uso habitual hasta su eliminación. Si se restaura una copia, se aplican las supresiones y vencimientos antes de permitir consultas. Si existe una obligación legal de conservar algún dato, lo mantendremos aparte solo por el tiempo exigido.',
    ],
  },
  {
    title: 'Cómo ejercer tus derechos',
    paragraphs: [
      'Puedes acceder gratuitamente a tus datos y, como representante legal, a los del estudiante. Puedes conocer su uso, pedir prueba de la autorización, actualizar o corregir la información, revocar la autorización y solicitar la eliminación cuando proceda. Un deber legal o contractual puede exigir conservar ciertos datos.',
      'Dirige tu consulta o reclamo a José David Duarte Silva por medio de info@idiomaswl.com o de la dirección física indicada en este aviso. Puedes usar el asunto «Privacidad de becas». Para orientación, llama al +57 300 500 4253.',
      'Indica tu nombre, qué solicitas y dónde recibir la respuesta. Si tienes la referencia de postulación, inclúyela para localizarla. En un reclamo, explica los hechos e indica qué pruebas quieres aportar. David te indicará cómo acreditar de forma privada la identidad y la representación y cómo aportar pruebas. La referencia por sí sola no permite acceder al expediente.',
      'Si tu reclamo está incompleto, te avisaremos en los 5 días siguientes a su recepción. Si transcurren 2 meses desde ese aviso sin recibir la información solicitada, entenderemos que desististe del reclamo.',
      'Si no somos competentes para resolver un reclamo, lo trasladaremos a quien corresponda y te informaremos en un máximo de 2 días hábiles. Una vez recibido el reclamo completo, marcaremos el registro como «reclamo en trámite» e indicaremos su motivo en un máximo de 2 días hábiles. La anotación se mantendrá hasta resolverlo.',
      'Responderemos las consultas en un máximo de 10 días hábiles desde su recepción y los reclamos en 15 días hábiles desde el día siguiente a recibirlos. Si necesitamos más tiempo, te informaremos el motivo y la fecha de respuesta antes de vencer el plazo. La ampliación máxima es de 5 días hábiles para consultas y 8 para reclamos.',
      'Una vez agotado el trámite de consulta o reclamo, puedes presentar una queja ante la Superintendencia de Industria y Comercio de Colombia.',
    ],
  },
  {
    title: 'Vigencia y cambios',
    paragraphs: [
      'Esta política se aplica a las solicitudes recibidas durante su vigencia. Conservamos el texto que aceptaste. Avisaremos al representante legal de cualquier cambio importante antes de aplicarlo y solicitaremos una nueva autorización si cambia la finalidad. El cierre de postulaciones no impide ejercer tus derechos.',
    ],
  },
];

export const CONSENTS: { id: string; label: string }[] = [
  {
    id: 'representacion',
    label: 'Soy mayor de edad y tengo facultades para representar al estudiante en esta solicitud. Cuento con las autorizaciones que correspondan. Confirmo que es menor de 18 años y estudia en un colegio en Colombia. Le expliqué la postulación y el uso de sus datos, escuché su opinión y la tuve en cuenta según su madurez y comprensión. El estudiante quiere participar.',
  },
  {
    id: 'tratamiento',
    label: 'Leí el aviso y la política de privacidad. Autorizo expresamente a José David Duarte Silva a recoger, almacenar, consultar, verificar, actualizar y suprimir mis datos y los del estudiante según la política para evaluar esta solicitud, contactarme sobre la beca y atender el ejercicio de nuestros derechos.',
  },
  {
    id: 'verificacion',
    label: 'Autorizo la verificación de la escolaridad, el desempeño y los soportes de residencia y estrato con las entidades emisoras por sus canales oficiales, compartiendo solo lo necesario.',
  },
  {
    id: 'declaracion',
    label: 'Como representante legal identificado en este resumen, confirmo las autorizaciones anteriores. Declaro que la información y los documentos son veraces, que el estudiante vive habitualmente en la vivienda acreditada y que su familia necesita apoyo económico para acceder a estas clases.',
  },
  {
    id: 'condiciones',
    label: `Entiendo que postularse no garantiza un cupo. Para continuar se exige un ${MIN_ATTENDANCE} % de asistencia y al menos ${MIN_SCORE}/100 en cada componente (oral, escrito y trabajo en clase). Acepto las reglas de selección, recuperación, renovación, pausa del programa, suspensión y retiro de la beca. Puedo solicitar la revisión de una decisión.`,
  },
];
