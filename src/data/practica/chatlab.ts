export const chatLabCard = {
  id: 'chatlab',
  name: 'ChatLab · Escucha y lectura',
  eng: 'Listening & reading',
  desc: 'Lee el chat, escucha las notas de voz y elige tu respuesta. Lo que digas en el grupo puede cambiar lo que te escriban en privado.',
  count: 'B1 y B2 · 2 grupos y 11 chats privados',
  href: '/practica/ingles/historias/chatlab',
  available: true,
};

export const chatLabCards = {
  ingles: chatLabCard,
  frances: {
    ...chatLabCard,
    name: 'ChatLab · Écoute et lecture',
    eng: 'Français en conversation',
    desc: 'Lisez les messages, écoutez les notes vocales et choisissez votre réponse. Vos échanges dans le groupe peuvent changer ce qu’on vous écrit en privé.',
    count: 'B1 et B2 · 2 groupes et 11 conversations privées',
    href: '/practica/frances/historias/chatlab',
  },
  portugues: {
    ...chatLabCard,
    name: 'ChatLab · Escuta e leitura',
    eng: 'Português em conversa',
    desc: 'Leia as mensagens, ouça os áudios e escolha sua resposta. O que você disser no grupo pode mudar o que as pessoas vão te escrever no privado.',
    count: 'B1 e B2 · 2 grupos e 11 conversas privadas',
    href: '/practica/portugues/historias/chatlab',
  },
  aleman: {
    ...chatLabCard,
    name: 'ChatLab · Hören und Lesen',
    eng: 'Deutsch im Chat',
    desc: 'Lies die Nachrichten, hör dir die Sprachnachrichten an und wähle deine Antwort. Was du in der Gruppe schreibst, kann sich auf deine privaten Chats auswirken.',
    count: 'B1 und B2 · 2 Gruppen und 11 Einzelchats',
    href: '/practica/aleman/historias/chatlab',
  },
  italiano: {
    ...chatLabCard,
    name: 'ChatLab · Ascolto e lettura',
    eng: 'Italiano in chat',
    desc: 'Leggi i messaggi, ascolta i vocali e scegli come rispondere. Quello che scrivi nel gruppo può cambiare i messaggi che ricevi in privato.',
    count: 'B1 e B2 · 2 gruppi e 11 chat private',
    href: '/practica/italiano/historias/chatlab',
  },
  japones: {
    ...chatLabCard,
    name: 'ChatLab · 聞く・読む',
    eng: 'チャットで学ぶ日本語',
    desc: 'メッセージを読んだり、音声を聞いたりして、返事を選びましょう。グループでの発言によって、個別に届くメッセージも変わります。',
    count: 'B1・B2 · グループチャット2件と個別チャット11件',
    href: '/practica/japones/historias/chatlab',
  },
  coreano: {
    ...chatLabCard,
    name: 'ChatLab · 듣기와 읽기',
    eng: '채팅으로 배우는 한국어',
    desc: '메시지를 읽고 음성 메시지를 들은 뒤 답장을 골라 보세요. 단체 채팅방에서 어떤 말을 하느냐에 따라 개인 메시지도 달라져요.',
    count: 'B1·B2 · 단체 채팅 2개와 개인 채팅 11개',
    href: '/practica/coreano/historias/chatlab',
  },
  ruso: {
    ...chatLabCard,
    name: 'ChatLab · Аудирование и чтение',
    eng: 'Русский в переписке',
    desc: 'Читай сообщения, слушай голосовые и выбирай ответ. От твоих слов в общем чате зависит, что тебе напишут в личку.',
    count: 'B1 и B2 · 2 группы и 11 личных чатов',
    href: '/practica/ruso/historias/chatlab',
  },
};

export function getChatLabCard(lang: string) {
  if (Object.hasOwn(chatLabCards, lang)) return chatLabCards[lang as keyof typeof chatLabCards];
}
