import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { loadChatLabClass } from '@/lib/student-dashboard/chatlab-class.server';
import { errorLabels } from './material.server';
import Classroom from './Classroom';

export const metadata: Metadata = {
  title: 'ChatLab · Panel docente',
  robots: { index: false, follow: false },
};

export default async function ChatLabAdminPage() {
  const data = await loadChatLabClass();
  if (!data) redirect('/dashboard');
  return <Classroom data={data} labels={await errorLabels(data)}
    demo={process.env.NEXT_PUBLIC_SUPABASE_URL?.startsWith('http://127.0.0.1:') === true && process.env.CHATLAB_DEMO === '1'} />;
}
