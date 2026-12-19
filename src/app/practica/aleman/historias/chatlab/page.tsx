import type { Metadata } from 'next';
import ChatLabFrame from '@/components/practica/ChatLabFrame';
import { chatLabCards } from '@/data/practica/chatlab';

const title = 'ChatLab · Hör- und Leseverstehen auf Deutsch';

export const metadata: Metadata = {
  title: title + ' B1–B2 | WeLearn',
  description: chatLabCards.aleman.desc,
  alternates: { canonical: chatLabCards.aleman.href },
};

export default function ChatLabPage() {
  return (
    <ChatLabFrame
      lang="de-DE"
      title={title}
      src="/chatlab/v4/de.html"
      backHref="/practica/aleman/historias"
      backLabel="Zurück zu den Geschichten"
    />
  );
}
