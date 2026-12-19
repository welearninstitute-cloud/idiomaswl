import type { Metadata } from 'next';
import ChatLabFrame from '@/components/practica/ChatLabFrame';
import { chatLabCards } from '@/data/practica/chatlab';

const title = 'ChatLab · Compréhension orale et écrite en français';

export const metadata: Metadata = {
  title: title + ' B1–B2 | WeLearn',
  description: chatLabCards.frances.desc,
  alternates: { canonical: chatLabCards.frances.href },
};

export default function ChatLabPage() {
  return (
    <ChatLabFrame
      lang="fr-FR"
      title={title}
      src="/chatlab/v4/fr.html"
      backHref="/practica/frances/historias"
      backLabel="Retour aux histoires"
    />
  );
}
