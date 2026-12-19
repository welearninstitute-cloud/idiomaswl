import type { Metadata } from 'next';
import ChatLabFrame from '@/components/practica/ChatLabFrame';
import { chatLabCards } from '@/data/practica/chatlab';

const title = 'ChatLab · 日本語の聴解と読解';

export const metadata: Metadata = {
  title: title + ' B1–B2 | WeLearn',
  description: chatLabCards.japones.desc,
  alternates: { canonical: chatLabCards.japones.href },
};

export default function ChatLabPage() {
  return (
    <ChatLabFrame
      lang="ja-JP"
      title={title}
      src="/chatlab/v4/ja.html"
      backHref="/practica/japones/historias"
      backLabel="ストーリー一覧に戻る"
    />
  );
}
