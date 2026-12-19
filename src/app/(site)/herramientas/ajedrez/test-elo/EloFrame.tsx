import { useEffect, useRef } from 'react'
import { isEloLanguage, type EloLanguage } from './copy'

type FrameProps = {
  title: string
  onLanguage: (language: EloLanguage) => void
}

export default function EloFrame({ title, onLanguage }: FrameProps) {
  const frame = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const game = frame.current
    if (!game) return
    const origin = window.location.origin

    const onGameMessage = (event: MessageEvent) => {
      if (event.origin !== origin || !event.source || event.source !== game.contentWindow) return
      if (event.data?.type === 'welearn-elo-language') {
        const language: unknown = event.data.language
        if (isEloLanguage(language)) onLanguage(language)
        return
      }
      if (event.data?.type === 'welearn-elo-preview') {
        const offset = event.data.offset
        if (!Number.isFinite(offset) || offset < 0 || offset >= game.clientHeight) return
        const top = game.getBoundingClientRect().top + offset
        const navBottom = document.querySelector('.wl-site-nav')?.getBoundingClientRect().bottom ?? 0
        const size = event.data.size
        const clipped = Number.isFinite(size) && size > 0 && size <= game.clientHeight && top + size > window.innerHeight
        if (top < navBottom || clipped) window.scrollBy({ top: top - navBottom - 8, behavior: 'instant' })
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
  }, [onLanguage])

  return (
    <iframe
      ref={frame}
      title={title}
      src="/kids/ingles-ajedrez/practica/test-elo/index.html"
      width="100%"
      height="640"
      style={{ display: 'block', border: 0 }}
    />
  )
}
