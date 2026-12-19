import type { Metadata } from 'next';
import ChatLabFrame from '@/components/practica/ChatLabFrame';
import { chatLabCards } from '@/data/practica/chatlab';

const title = 'ChatLab · Аудирование и чтение на русском языке';

export const metadata: Metadata = {
  title: title + ' B1–B2 | WeLearn',
  description: chatLabCards.ruso.desc,
  alternates: { canonical: chatLabCards.ruso.href },
};

export default function ChatLabPage() {
  return (
    <ChatLabFrame
      lang="ru-RU"
      title={title}
      src="/chatlab/v4/ru.html"
      backHref="/practica/ruso/historias"
      backLabel="К списку историй"
    />
  );
}
