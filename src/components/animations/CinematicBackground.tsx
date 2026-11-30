import { useEffect, useRef } from 'react'

export default function CinematicBackground() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = root.current

    if (!element) return

    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const move = (event: PointerEvent) => {
      if (media.matches || event.pointerType === 'touch') return

      const x = (event.clientX / window.innerWidth - .5) * 45
      const y = (event.clientY / window.innerHeight - .5) * 45

      element.style.setProperty('--depth-x', `${x}px`)
      element.style.setProperty('--depth-y', `${y}px`)
    }

    const reset = () => {
      element.style.setProperty('--depth-x', '0px')
      element.style.setProperty('--depth-y', '0px')
    }

    window.addEventListener('pointermove', move, {
      passive: true,
    })

    window.addEventListener('blur', reset)
    media.addEventListener('change', reset)

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', reset)
      media.removeEventListener('change', reset)
    }
  }, [])

  return (
    <div
      ref={root}
      className="cinematic-background"
      aria-hidden="true"
    >
      <div className="cinematic-grid" />

      <div className="cinematic-depth">
        <div className="liquid-orb liquid-orb-one" />
        <div className="liquid-orb liquid-orb-two" />
        <div className="liquid-orb liquid-orb-three" />
      </div>

      <div className="cinematic-vignette" />
    </div>
  )
}
