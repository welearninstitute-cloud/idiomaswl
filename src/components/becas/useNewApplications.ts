'use client'

import { useEffect, useEffectEvent, useState } from 'react'

const refreshInterval = 5 * 60_000

// The general dashboard receives only a count. Its scripts must never see a
// student's name, application ID or any part of the private review payload.
export function useNewApplications(enabled: boolean, onCount?: (count: number) => void, fetchOnStart = true) {
  const [count, setCount] = useState<number | null>(null)

  const update = useEffectEvent((value: number | null) => {
    if (value !== null) onCount?.(value)
    setCount(value)
  })

  useEffect(() => {
    if (!enabled) return
    let request: AbortController | undefined
    async function refresh() {
      request?.abort()
      if (document.hidden) return
      const controller = new AbortController()
      request = controller
      try {
        const response = await fetch('/api/becas/revision?count=1', {
          cache: 'no-store', signal: controller.signal, redirect: 'error',
        })
        const value = response.ok ? (await response.json()).count : null
        if (!controller.signal.aborted) update(Number.isSafeInteger(value) && value >= 0 ? value : null)
      } catch {
        if (!controller.signal.aborted) update(null)
      }
    }
    // The review list already contains the count. Only the general dashboard
    // needs an immediate request. A hidden tab makes no background requests.
    let timer: number | undefined
    function schedule(immediate: boolean) {
      window.clearInterval(timer)
      if (document.hidden) {
        request?.abort()
        return
      }
      if (immediate) void refresh()
      timer = window.setInterval(refresh, refreshInterval)
    }
    function onVisibilityChange() { schedule(true) }
    schedule(fetchOnStart)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      request?.abort()
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [enabled, fetchOnStart])
  return enabled ? count : null
}
