import { useEffect, type ReactNode } from 'react'

export default function VisualEffects({
  children,
}: {
  children: ReactNode
}) {
  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const selector = [
      '.skill-card',
      '.project-feature',
      '.experience-main',
      '.teaching-card',
      '.education-card',
      '.finance-preview',
    ].join(',')

    let active: HTMLElement | null = null

    const cards = document.querySelectorAll<HTMLElement>(selector)

    const visibilityObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          entry.target.classList.toggle(
            'effect-visible',
            entry.isIntersecting
          )
        })
      },
      { threshold: 0.15 }
    )

    cards.forEach(card => visibilityObserver.observe(card))

    const reset = () => {
      if (!active) return

      active.style.setProperty('--rotate-x', '0deg')
      active.style.setProperty('--rotate-y', '0deg')
      active.classList.remove('effect-active')

      active = null
    }

    const move = (event: PointerEvent) => {
      if (media.matches) {
        reset()
        return
      }

      const target = event.target

      if (!(target instanceof Element)) return

      const card = target.closest<HTMLElement>(selector)

      if (card !== active) {
        reset()
        active = card
      }

      if (!card) return

      const rect = card.getBoundingClientRect()

      if (!rect.width || !rect.height) return

      const x = Math.max(
        0,
        Math.min(rect.width, event.clientX - rect.left)
      )

      const y = Math.max(
        0,
        Math.min(rect.height, event.clientY - rect.top)
      )

      card.style.setProperty('--spot-x', `${x}px`)
      card.style.setProperty('--spot-y', `${y}px`)

      card.classList.add('effect-active')

      if (card.classList.contains('finance-preview')) {
        const rotateX = (0.5 - y / rect.height) * 10
        const rotateY = (x / rect.width - 0.5) * 12

        card.style.setProperty(
          '--rotate-x',
          `${rotateX}deg`
        )

        card.style.setProperty(
          '--rotate-y',
          `${rotateY}deg`
        )
      }
    }

    window.addEventListener('pointermove', move, {
      passive: true,
    })

    window.addEventListener('pointerdown', move, {
      passive: true,
    })

    window.addEventListener('pointerup', reset)
    window.addEventListener('pointercancel', reset)
    window.addEventListener('blur', reset)
    window.addEventListener('scroll', reset, {
      passive: true,
    })

    document.documentElement.addEventListener(
      'pointerleave',
      reset
    )

    media.addEventListener('change', reset)

    return () => {
      visibilityObserver.disconnect()
      cards.forEach(card => {
        card.classList.remove('effect-visible')
      })
      reset()

      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', move)
      window.removeEventListener('pointerup', reset)
      window.removeEventListener('pointercancel', reset)
      window.removeEventListener('blur', reset)
      window.removeEventListener('scroll', reset)

      document.documentElement.removeEventListener(
        'pointerleave',
        reset
      )

      media.removeEventListener('change', reset)
    }
  }, [])

  return <>{children}</>
}
