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
};

export function getChatLabCard(lang: string) {
  if (lang === 'ingles' || lang === 'frances' || lang === 'portugues') return chatLabCards[lang];
}
