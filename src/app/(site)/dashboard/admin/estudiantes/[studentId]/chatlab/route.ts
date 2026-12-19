import { randomBytes } from 'node:crypto';
import { requireAdmin } from '@/lib/auth/require-admin.server';
import { chatLabLanguage } from '@/lib/student-dashboard/chatlab-languages';
import { CHATLAB_COURSE, savedChatLab } from '@/lib/student-dashboard/chatlab-progress.server';
import { createAdminClient } from '@/lib/supabase/admin';
import { UUID, showReport, unavailable } from './report.server';

export const dynamic = 'force-dynamic';

// Independent of any assignment. This report is available to the same
// verified administrators as the student's academic record.
export async function GET(
  request: Request,
  { params }: { params: Promise<{ studentId: string }> },
) {
  if (!await requireAdmin().catch(() => null)) return unavailable();
  const { studentId } = await params;
  const language = chatLabLanguage(new URL(request.url));
  if (!language || !UUID.test(studentId)) return unavailable();

  const { data, error } = await createAdminClient().from('user_progress')
    .select('last_stage,completed_at')
    .eq('user_id', studentId)
    .eq('course_slug', CHATLAB_COURSE)
    .eq('step_id', language.id)
    .maybeSingle();
  const saved = error ? null : savedChatLab(data, language);
  if (!saved) return unavailable();

  const report = {
    format: 'ChatLab/1', alias: 'Estudiante', run: randomBytes(8).toString('hex'),
    created: Date.parse(saved.savedAt), snapshot: saved.snapshot,
  };
  return showReport(studentId, 'CL1.' + Buffer.from(JSON.stringify(report)).toString('base64url'), 'progress');
}
