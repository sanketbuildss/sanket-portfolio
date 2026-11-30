import { useEffect, useRef } from 'react'

export default function GravityWaves() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    let width = 0
    let height = 0
    let frame = 0
    let visible = true
    let pointerX = -1000
    let pointerY = -1000
    let scrollEnergy = 0
    let previousScroll = window.scrollY

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

      width = rect.width
      height = rect.height

      canvas.width = width * dpr
      canvas.height = height * dpr

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()

      pointerX = event.clientX - rect.left
      pointerY = event.clientY - rect.top
    }

    const reset = () => {
      pointerX = -1000
      pointerY = -1000
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)

      const currentScroll = window.scrollY

      scrollEnergy += (
        Math.min(
          Math.abs(currentScroll - previousScroll),
          30
        ) - scrollEnergy
      ) * 0.08

      previousScroll = currentScroll

      const mobile = width < 768
      const lines = mobile ? 16 : 30
      const points = mobile ? 48 : 90

      const accent = getComputedStyle(
        document.documentElement
      ).getPropertyValue('--accent').trim() || '#c6f85a'

      for (let j = 0; j < lines; j++) {
        ctx.beginPath()

        for (let i = 0; i <= points; i++) {
          const x = i * width / points

          let y = height * 0.24 +
            j * height * 0.52 / lines

          const wave =
            Math.sin(
              i * 0.09 +
              time * 0.0008 +
              j * 0.15
            ) * (22 + scrollEnergy) +
            Math.cos(
              i * 0.12 -
              time * 0.0005 +
              j * 0.1
            ) * 14

          const distance = Math.hypot(
            x - pointerX,
            y + wave - pointerY
          )

          const force =
            Math.exp(
              -distance * distance / 8000
            ) * 65

          y += wave + force *
            Math.sin(distance * 0.04 - time * 0.003)

          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }

        ctx.strokeStyle = accent

        ctx.globalAlpha =
          0.08 + 0.24 *
          Math.sin(j / lines * Math.PI)

        ctx.lineWidth = 0.8
        ctx.stroke()
      }

      ctx.globalAlpha = 1
    }

    const loop = (time: number) => {
      frame = 0

      if (!visible || document.hidden || media.matches) {
        return
      }

      draw(time)
      frame = requestAnimationFrame(loop)
    }

    const update = () => {
      cancelAnimationFrame(frame)
      frame = 0

      if (visible && !document.hidden) {
        if (media.matches) draw(0)
        else frame = requestAnimationFrame(loop)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        update()
      }
    )

    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (media.matches) draw(0)
    })

    resize()
    resizeObserver.observe(canvas)
    observer.observe(canvas)

    window.addEventListener('pointermove', move, {
      passive: true,
    })

    window.addEventListener('pointerdown', move, {
      passive: true,
    })

    window.addEventListener('pointerup', reset)
    window.addEventListener('pointercancel', reset)
    window.addEventListener('blur', reset)

    document.addEventListener(
      'visibilitychange',
      update
    )

    media.addEventListener('change', update)

    update()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()

      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', move)
      window.removeEventListener('pointerup', reset)
      window.removeEventListener('pointercancel', reset)
      window.removeEventListener('blur', reset)

      document.removeEventListener(
        'visibilitychange',
        update
      )

      media.removeEventListener('change', update)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
    />
  )
}
