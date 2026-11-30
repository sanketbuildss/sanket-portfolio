import { useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

import { gsap, useGSAP } from '../../lib/gsap'

import GravityWaves from '../visuals/GravityWaves'
import KineticText from '../animations/KineticText'
import ScrambleText from '../animations/ScrambleText'
import MagneticLink from '../interactive/MagneticLink'

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const timeline = gsap.timeline()

        timeline.from('.kinetic-letter', {
          y: 65,
          rotateX: -80,
          opacity: 0,
          duration: 1.1,
          stagger: 0.065,
          ease: 'power4.out',
        })

        timeline.from('.hero-reveal', {
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
        }, '-=0.7')

        const orbit = gsap.to('.hero-orbit', {
          rotation: 360,
          duration: 40,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        })

        gsap.to('.hero-content', {
          y: -80,
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onLeave: () => orbit.pause(),
            onEnterBack: () => orbit.resume(),
          },
        })
      }
    )

    return () => media.revert()
  }, { scope: root })

  return (
    <section
      ref={root}
      className="relative flex min-h-svh items-center overflow-hidden"
    >
      <GravityWaves />

      <div className="pointer-events-none absolute right-0 top-1/2 w-[65%] max-w-[650px] -translate-y-1/2 opacity-30">
        <svg
          className="hero-orbit w-full"
          viewBox="0 0 400 400"
          aria-hidden="true"
        >
          {Array.from({ length: 24 }, (_, i) => (
            <ellipse
              key={i}
              cx="200"
              cy="200"
              rx="95"
              ry="175"
              transform={`rotate(${i * 7.5} 200 200)`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="0.8"
            />
          ))}
        </svg>
      </div>

      <div className="site-container hero-content relative z-10 py-32">

        <p className="mono mb-8 text-xs tracking-[0.2em] text-accent">
          <ScrambleText text="DEVELOPER & EDUCATOR" />
        </p>

        <h1 className="text-[clamp(3.5rem,12vw,11rem)] font-bold leading-[0.85] tracking-[-0.075em]">

          <span className="block">
            <KineticText text="SANKET" />
          </span>

          <span className="block">
            <KineticText text="SHARMA" />
            <span className="kinetic-letter inline-block text-accent">
              .
            </span>
          </span>

        </h1>

        <p className="hero-reveal mt-8 text-lg font-medium tracking-widest text-accent">
          TEACH. BUILD. ANALYZE.
        </p>

        <div className="hero-reveal mt-8 flex flex-wrap items-center gap-6">

          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Programming educator, developer and aspiring
            data analyst. Turning curiosity into code
            and knowledge into impact.
          </p>

          <MagneticLink
            href="#about"
            className="hero-cta inline-flex items-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-semibold"
          >
            Explore my world
            <ArrowUpRight size={18} />
          </MagneticLink>

        </div>

        <a
          href="#about"
          className="hero-reveal mono mt-16 inline-flex items-center gap-3 text-xs text-muted"
        >
          <ArrowDown
            size={18}
            className="scroll-arrow"
          />
          SCROLL TO EXPLORE
        </a>

      </div>
    </section>
  )
}
