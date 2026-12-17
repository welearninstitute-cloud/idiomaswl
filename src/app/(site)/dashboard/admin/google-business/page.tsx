import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/auth/require-admin.server';
import { buildCatalog } from '@/lib/google-business/catalog.server';
import { googleConfigured, sendingEnabled } from '@/lib/google-business/google.server';
import { loadPosts } from '@/lib/google-business/store.server';
import Publications from './Publications';
import s from './google-business.module.css';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Perfil de Google · Administración', robots: { index: false, follow: false } };

export default async function BusinessProfilePage() {
  try { await requireAdmin(); } catch { redirect('/dashboard'); }
  const posts = await loadPosts().catch(() => null);
  return <div className={s.root}>
    <div className={s.shell}>
      <nav className={s.nav}>
        <Link href="/dashboard/admin">← Centro operativo</Link>
        <Link href="/dashboard/admin/contactos">Origen de contactos ↗</Link>
      </nav>
      <header className={s.header}>
        <p className={s.eyebrow}>Idiomas WeLearn · Bucaramanga</p>
        <h1>Publicaciones de Google</h1>
        <p>Convierte una guía o práctica de la web en una actualización para la ficha de Sotomayor.</p>
      </header>
      <Publications catalog={buildCatalog()} initialPosts={posts} configured={googleConfigured()} enabled={sendingEnabled()} />
    </div>
  </div>;
}
