import { useEffect, useState } from 'react'

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%'

export default function ScrambleText({
  text,
}: {
  text: string
}) {
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    let frame = 0
    let timer: ReturnType<typeof setInterval> | undefined

    const stop = () => {
      clearInterval(timer)
      setDisplay(text)
    }

    const start = () => {
      clearInterval(timer)

      if (media.matches) {
        stop()
        return
      }

      frame = 0

      timer = setInterval(() => {
        setDisplay(
          text.split('').map((char, index) => {
            if (char === ' ' || char === '&') {
              return char
            }

            if (index < frame) return char

            return characters[
              Math.floor(
                Math.random() * characters.length
              )
            ]
          }).join('')
        )

        frame += 0.65

        if (frame >= text.length) stop()
      }, 35)
    }

    start()
    media.addEventListener('change', start)

    return () => {
      clearInterval(timer)
      media.removeEventListener('change', start)
    }
  }, [text])

  return (
    <span>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  )
}
