import type { Metadata } from 'next';
import ChatLabFrame from '@/components/practica/ChatLabFrame';
import { chatLabCards } from '@/data/practica/chatlab';

const title = 'ChatLab · Compreensão oral e escrita em português';

export const metadata: Metadata = {
  title: title + ' B1–B2 | WeLearn',
  description: chatLabCards.portugues.desc,
  alternates: { canonical: chatLabCards.portugues.href },
};

export default function ChatLabPage() {
  return (
    <ChatLabFrame
      lang="pt-BR"
      title={title}
      src="/chatlab/v4/pt.html"
      backHref="/practica/portugues/historias"
      backLabel="Voltar às histórias"
    />
  );
}
