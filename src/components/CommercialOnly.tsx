'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'

// Exclude even resource hints and the GTM fallback when rendering a
// scholarship page. The links entering this flow use full navigations.
export default function CommercialOnly({ children }: { children: ReactNode }) {
  const path = usePathname()
  if (!path || path === '/becas' || path.startsWith('/becas/')) return null
  return children
}
