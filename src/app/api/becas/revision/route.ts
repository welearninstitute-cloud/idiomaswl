import { reviewer, denied, unavailable } from '@/lib/becas/access.server'
import { listApplications } from '@/lib/becas/store.server'

export async function GET(request: Request) {
  if (!(await reviewer())) return denied()
  try {
    const applications = await listApplications()
    if (new URL(request.url).searchParams.get('count') === '1') {
      return Response.json({ count: applications.filter((a) => a.status === 'Nueva').length })
    }
    // Send the common text once per version. Never associate a historical
    // application that predates snapshots with the current form.
    const policies: Record<string, string> = {}
    for (const { authorization } of applications) {
      if (authorization?.policyCopy) {
        policies[authorization.policyDigest] = authorization.policyCopy
        delete authorization.policyCopy
      }
    }
    return Response.json({ applications, policies })
  } catch {
    return unavailable()
  }
}
