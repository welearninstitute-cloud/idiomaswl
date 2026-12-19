import type { Metadata } from 'next';
import ChatLabFrame from '@/components/practica/ChatLabFrame';
import { chatLabCards } from '@/data/practica/chatlab';

const title = 'ChatLab · Comprensione orale e scritta in italiano';

export const metadata: Metadata = {
  title: title + ' B1–B2 | WeLearn',
  description: chatLabCards.italiano.desc,
  alternates: { canonical: chatLabCards.italiano.href },
};

export default function ChatLabPage() {
  return (
    <ChatLabFrame
      lang="it-IT"
      title={title}
      src="/chatlab/v4/it.html"
      backHref="/practica/italiano/historias"
      backLabel="Torna alle storie"
    />
  );
}
