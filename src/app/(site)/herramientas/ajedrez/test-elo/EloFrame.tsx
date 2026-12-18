'use client'

import { useEffect, useRef } from 'react'

export default function EloFrame() {
  const frame = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const game = frame.current
    if (!game) return
    const origin = window.location.origin

    const onGameMessage = (event: MessageEvent) => {
      if (event.origin !== origin || !event.source || event.source !== game.contentWindow) return
      if (event.data?.type === 'welearn-elo-preview') {
        const offset = event.data.offset
        if (!Number.isFinite(offset) || offset < 0 || offset >= game.clientHeight) return
        const top = game.getBoundingClientRect().top + offset
        const navBottom = document.querySelector('.wl-site-nav')?.getBoundingClientRect().bottom ?? 0
        if (top < navBottom) window.scrollBy({ top: top - navBottom - 8, behavior: 'instant' })
        return
      }
      if (event.data?.type === 'welearn-elo-step') {
        const top = game.getBoundingClientRect().top
        const navBottom = document.querySelector('.wl-site-nav')?.getBoundingClientRect().bottom ?? 0
        if (top < navBottom || top >= window.innerHeight) {
          game.style.scrollMarginTop = `${navBottom + 8}px`
          game.scrollIntoView({ block: 'start' })
        }
        return
      }
      if (event.data?.type !== 'welearn-elo-height') return
      const height = event.data.height
      if (typeof height !== 'number' || !Number.isFinite(height) || height < 160 || height > 6000) return
      game.height = String(Math.ceil(height))
    }

    window.addEventListener('message', onGameMessage)
    // El juego puede haber anunciado su tamaño antes de que React hidratara la página.
    game.contentWindow?.postMessage({ type: 'welearn-elo-ready' }, origin)
    return () => window.removeEventListener('message', onGameMessage)
  }, [])

  return (
    <iframe
      ref={frame}
      title="Misión Elo, test interactivo de ajedrez"
      src="/kids/ingles-ajedrez/practica/test-elo/index.html"
      width="100%"
      height="640"
      style={{ display: 'block', border: 0 }}
    />
  )
}
