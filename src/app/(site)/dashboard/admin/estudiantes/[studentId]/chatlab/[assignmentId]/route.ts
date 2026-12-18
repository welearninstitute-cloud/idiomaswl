import { requireAdmin } from '@/lib/auth/require-admin.server';
import { isChatLabCode } from '@/lib/student-dashboard/chatlab-code';
import { createAdminClient } from '@/lib/supabase/admin';
import { UUID, showReport, unavailable } from '../report.server';

export const dynamic = 'force-dynamic';

// A standalone document keeps the submitted code out of site analytics and URLs.
// A route handler does not inherit dashboard layout checks. Authorize every read.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ studentId: string; assignmentId: string }> },
) {
  const admin = await requireAdmin().catch(() => null);
  if (!admin) return unavailable();
  const { studentId, assignmentId } = await params;
  if (!UUID.test(studentId) || !UUID.test(assignmentId)) return unavailable();

  const { data, error } = await createAdminClient().from('student_assignments')
    .select('submission_text')
    .eq('id', assignmentId)
    .eq('student_id', studentId)
    .eq('created_by', admin.id)
    .eq('status', 'completed')
    .not('submitted_at', 'is', null)
    .maybeSingle();
  if (error || !isChatLabCode(data?.submission_text)) return unavailable();

  return showReport(studentId, data.submission_text, 'assignment');
}
