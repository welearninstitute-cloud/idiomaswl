import type { Metadata } from 'next';
import ChatLabFrame from '@/components/practica/ChatLabFrame';
import { chatLabCards } from '@/data/practica/chatlab';

const title = 'ChatLab · 한국어 듣기와 읽기';

export const metadata: Metadata = {
  title: title + ' B1–B2 | WeLearn',
  description: chatLabCards.coreano.desc,
  alternates: { canonical: chatLabCards.coreano.href },
};

export default function ChatLabPage() {
  return (
    <ChatLabFrame
      lang="ko-KR"
      title={title}
      src="/chatlab/v4/ko.html"
      backHref="/practica/coreano/historias"
      backLabel="이야기 목록으로 돌아가기"
    />
  );
}
