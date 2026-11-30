import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger } from '../lib/gsap'

export default function SmoothScroll({
  children,
}: {
  children: ReactNode
}) {
  useEffect(() => {
    const preference = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    if (preference.matches) return

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const update = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)

    const onPreferenceChange = () => {
      if (preference.matches) {
        lenis.stop()
      } else {
        lenis.start()
      }
    }

    preference.addEventListener(
      'change',
      onPreferenceChange
    )

    return () => {
      preference.removeEventListener(
        'change',
        onPreferenceChange
      )
      gsap.ticker.remove(update)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
