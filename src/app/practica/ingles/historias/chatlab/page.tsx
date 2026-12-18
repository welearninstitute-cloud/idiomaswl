import type { Metadata } from 'next';
import Link from 'next/link';
import { chatLabCard } from '@/data/practica/chatlab';

export const metadata: Metadata = {
  title: 'ChatLab · English listening and reading B1–B2 | WeLearn',
  description: chatLabCard.desc,
  alternates: { canonical: chatLabCard.href },
};

// Fuera de (site) para que SiteNav y WhatsAppFloat no cubran el chat.
export default function ChatLabPage() {
  return (
    <main
      id="main" lang="en-US"
      style={{
        position: 'fixed', inset: 0, height: '100dvh',
        display: 'grid', gridTemplateRows: 'auto minmax(0, 1fr)',
        background: '#14215c', color: '#fff',
        fontFamily: 'var(--font-geist-sans, system-ui), sans-serif',
      }}
    >
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 12, paddingInline: 16, fontSize: 14, lineHeight: 1.4,
      }}>
        <Link
          href="/practica/ingles/historias"
          style={{ color: 'inherit', paddingBlock: 10, textDecoration: 'underline' }}
        >
          <span aria-hidden="true">← </span>Back to Stories
        </Link>
        <h1 style={{ fontSize: 14, lineHeight: 1.4, margin: 0, color: 'inherit' }}>
          ChatLab · B1–B2
        </h1>
      </div>
      <iframe
        title="ChatLab · English listening and reading"
        src="/chatlab/v4/index.html"
        style={{ width: '100%', height: '100%', display: 'block', border: 0 }}
      />
    </main>
  );
}
