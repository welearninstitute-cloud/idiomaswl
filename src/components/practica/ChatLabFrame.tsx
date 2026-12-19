import Link from 'next/link';

type Props = {
  lang: string;
  title: string;
  src: string;
  backHref: string;
  backLabel: string;
};

// Fuera de (site) para que SiteNav y WhatsAppFloat no cubran el chat.
export default function ChatLabFrame({ lang, title, src, backHref, backLabel }: Props) {
  return (
    <main
      id="main" lang={lang}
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
          href={backHref}
          style={{ color: 'inherit', paddingBlock: 10, textDecoration: 'underline' }}
        >
          <span aria-hidden="true">← </span>{backLabel}
        </Link>
        <h1 style={{ fontSize: 14, lineHeight: 1.4, margin: 0, color: 'inherit' }}>
          ChatLab · B1–B2
        </h1>
      </div>
      <iframe
        title={title}
        src={src}
        style={{ width: '100%', height: '100%', display: 'block', border: 0 }}
      />
    </main>
  );
}
