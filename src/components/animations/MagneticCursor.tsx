import { useEffect, useRef } from 'react'

export default function MagneticCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const media = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    )

    let cleanup = () => {}

    const setup = () => {
      cleanup()

      if (!media.matches) return

      const cursorDot = dot.current
      const cursorRing = ring.current

      if (!cursorDot || !cursorRing) return

      let x = 0
      let y = 0
      let smoothX = 0
      let smoothY = 0
      let visible = false
      let frame = 0

      const animate = () => {
        smoothX += (x - smoothX) * 0.16
        smoothY += (y - smoothY) * 0.16

        cursorRing.style.transform =
          `translate3d(${smoothX}px, ${smoothY}px, 0)`

        if (visible) {
          frame = requestAnimationFrame(animate)
        }
      }

      const hide = () => {
        visible = false
        cancelAnimationFrame(frame)

        cursorDot.classList.remove('cursor-visible')
        cursorRing.classList.remove('cursor-visible')
      }

      const move = (event: PointerEvent) => {
        if (event.pointerType === 'touch') {
          hide()
          return
        }

        x = event.clientX
        y = event.clientY

        cursorDot.style.transform =
          `translate3d(${x}px, ${y}px, 0)`

        if (!visible) {
          smoothX = x
          smoothY = y
          visible = true

          cursorDot.classList.add('cursor-visible')
          cursorRing.classList.add('cursor-visible')

          frame = requestAnimationFrame(animate)
        }

        const target = event.target

        const interactive =
          target instanceof Element &&
          Boolean(
            target.closest(
              'a, button, [role="button"]'
            )
          )

        cursorRing.classList.toggle(
          'cursor-interactive',
          interactive
        )
      }

      const visibility = () => {
        if (document.hidden) hide()
      }

      window.addEventListener('pointermove', move, {
        passive: true,
      })

      window.addEventListener('blur', hide)

      document.documentElement.addEventListener(
        'pointerleave',
        hide
      )

      document.addEventListener(
        'visibilitychange',
        visibility
      )

      cleanup = () => {
        hide()

        window.removeEventListener(
          'pointermove',
          move
        )

        window.removeEventListener('blur', hide)

        document.documentElement.removeEventListener(
          'pointerleave',
          hide
        )

        document.removeEventListener(
          'visibilitychange',
          visibility
        )
      }
    }

    setup()

    media.addEventListener('change', setup)

    return () => {
      cleanup()
      media.removeEventListener('change', setup)
    }
  }, [])

  return (
    <>
      <div
        ref={dot}
        className="magnetic-cursor-dot"
        aria-hidden="true"
      />

      <div
        ref={ring}
        className="magnetic-cursor-ring"
        aria-hidden="true"
      >
        <span />
      </div>
    </>
  )
}
