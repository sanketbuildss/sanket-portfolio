import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import { gsap } from '../../lib/gsap'


function skipIntro() {
  if (typeof window === 'undefined') {
    return true
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return true
  }

  try {
    return sessionStorage.getItem('portfolio-intro') === 'seen'
  } catch {
    return false
  }
}

export default function CinematicIntro({
  children,
}: {
  children: ReactNode
}) {
  const root = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(skipIntro)
  const [finished, setFinished] = useState(skipIntro)

  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const previousOverflow = document.body.style.overflow

    const restoreScroll = () => {
      document.body.style.overflow = previousOverflow
    }

    if (skipIntro()) return

    document.body.style.overflow = 'hidden'

    const counter = { value: 0 }

    const timeline = gsap.timeline({
      onComplete: () => {
        restoreScroll()
        setFinished(true)
        try {
          sessionStorage.setItem('portfolio-intro', 'seen')
        } catch {
          // Storage unavailable.
        }
      },
    })

    timeline.to(counter, {
      value: 100,
      duration: 0.8,
      ease: 'power2.inOut',
      onUpdate: () => {
        setProgress(Math.floor(counter.value))
      },
    })

    timeline.to({}, {
      duration: 0.15,
    })

    timeline.to(root.current, {
      yPercent: -100,
      duration: 0.5,
      ease: 'power4.inOut',
      onStart: () => setReady(true),
    })

    const reduceMotion = () => {
      if (!media.matches) return

      timeline.kill()
      restoreScroll()
      setReady(true)
      setFinished(true)
        try {
          sessionStorage.setItem('portfolio-intro', 'seen')
        } catch {
          // Storage unavailable.
        }
    }

    media.addEventListener('change', reduceMotion)

    return () => {
      timeline.kill()
      restoreScroll()
      media.removeEventListener('change', reduceMotion)
    }
  }, [])

  return (
    <>
      {ready && children}

      {!finished && (
        <div
          ref={root}
          className="cinematic-intro"
          role="status"
          aria-label="Opening portfolio"
        >
          <div className="intro-content">

            <p className="mono text-xs tracking-[0.2em] text-accent">
              INITIALIZING EXPERIENCE
            </p>

            <div className="intro-counter" aria-hidden="true">
              {String(progress).padStart(3, '0')}
              <span className="text-accent">%</span>
            </div>

            <div className="intro-track">
              <div
                className="intro-progress"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mono mt-6 flex flex-wrap justify-between gap-3 text-[10px] text-muted">
              <span>SANKET SHARMA</span>
              <span>DIGITAL IDENTITY</span>
            </div>

          </div>
        </div>
      )}
    </>
  )
}
