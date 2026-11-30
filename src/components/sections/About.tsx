import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'

export default function About() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.fromTo('.fill-line', {
          backgroundSize: '0% 100%',
        }, {
          backgroundSize: '100% 100%',
          stagger: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 85%',
            end: 'center 45%',
            scrub: 0.6,
          },
        })

        gsap.from('.about-reveal', {
          y: 45,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 80%',
            once: true,
          },
        })
      }
    )

    return () => media.revert()
  }, { scope: root })

  return (
    <section
      ref={root}
      id="about"
      className="section-space border-t border-border"
    >
      <div className="site-container">

        <p className="about-reveal mono mb-6 text-xs text-accent">
          ABOUT ME
        </p>

        <h2 className="max-w-5xl text-[clamp(2.5rem,7vw,7rem)] font-bold leading-none tracking-tight">

          <span className="fill-line block">
            I teach.
          </span>

          <span className="fill-line block">
            I build.
          </span>

          <span className="fill-line fill-accent block">
            I keep learning.
          </span>

        </h2>

        <p className="about-reveal mt-8 max-w-xl leading-relaxed text-muted">
          Exploring the intersection of programming,
          education and data through meaningful
          digital experiences.
        </p>

      </div>
    </section>
  )
}
