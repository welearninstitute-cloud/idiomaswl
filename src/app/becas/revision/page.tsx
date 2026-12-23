import { notFound, redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { reviewer, isLocalHost } from '@/lib/becas/access.server'
import { storageMode } from '@/lib/becas/config.server'
import ReviewPanel from '@/components/becas/ReviewPanel'
import EvaluationPanel from '@/components/becas/EvaluationPanel'
import LocalAccess from './LocalAccess'
export const metadata = {
  title: 'Revisión privada de becas | WeLearn',
  robots: { index: false, follow: false },
}
export const dynamic = 'force-dynamic'
export default async function Review({ searchParams }: { searchParams: Promise<{ evaluacion?: string }> }) {
  const mode = storageMode()
  if (mode === 'off' || (mode === 'local' && !isLocalHost((await headers()).get('host')))) notFound()
  if (await reviewer()) {
    const local = mode === 'local'
    if ((await searchParams).evaluacion === '1') return <EvaluationPanel local={local} />
    return <ReviewPanel local={local} />
  }
  if (mode === 'local') return <LocalAccess />
  redirect('/login')
}
