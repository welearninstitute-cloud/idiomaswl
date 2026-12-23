import AuthForm from '../login/AuthForm';
import { catalogTime } from '@/lib/course-pricing/catalog-time.server';
import { parseRegistrationIntent } from '@/lib/student-onboarding/catalog';

export const metadata = { title: 'Registrarse', robots: { index: false, follow: false } };

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const initialIntent = parseRegistrationIntent(await searchParams);
  return <AuthForm mode="register" catalogTime={await catalogTime()} initialIntent={initialIntent} />;
}
