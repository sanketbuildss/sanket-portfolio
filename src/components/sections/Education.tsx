import { useRef } from 'react'
import {
  ChartNoAxesCombined,
  Zap,
  GraduationCap,
} from 'lucide-react'

import { gsap, useGSAP } from '../../lib/gsap'
import { profile } from '../../data/profile'

const icons = [
  ChartNoAxesCombined,
  Zap,
  GraduationCap,
]

export default function Education() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.from('.education-heading', {
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 85%',
            once: true,
          },
        })

        gsap.from('.education-progress', {
          scaleY: 0,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: '.education-timeline',
            start: 'top 85%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        })

        gsap.utils.toArray<HTMLElement>(
          '.education-item'
        ).forEach(item => {
          gsap.from(item, {
            x: 35,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              once: true,
            },
          })
        })
      }
    )

    return () => media.revert()
  }, { scope: root })

  return (
    <section
      ref={root}
      id="education"
      className="section-space overflow-hidden border-t border-border"
    >
      <div className="site-container">

        <div className="education-heading">
          <p className="mono mb-6 text-xs tracking-widest text-accent">
            EDUCATIONAL JOURNEY
          </p>

          <h2 className="text-[clamp(2.5rem,7vw,7rem)] font-bold leading-none tracking-tight">
            Always a
            <br />
            <span className="text-accent">Learner.</span>
          </h2>

          <p className="mt-6 max-w-lg leading-relaxed text-muted">
            A journey shaped by curiosity,
            technical education and continuous learning.
          </p>
        </div>

        <div className="education-timeline relative mt-16">

          <div className="education-track">
            <div className="education-progress" />
          </div>

          <div className="space-y-6">

            {profile.education.map((item, index) => {
              const Icon = icons[index]

              return (
                <article
                  key={item.title}
                  className="education-item relative pl-12 md:pl-20"
                >
                  <div className="education-node" />

                  <div className="education-card rounded-3xl border border-border bg-surface p-6 md:p-10">

                    <Icon
                      size={34}
                      strokeWidth={1.4}
                      className="mb-6 text-accent"
                    />

                    <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-relaxed text-muted">
                      {item.description}
                    </p>

                  </div>
                </article>
              )
            })}

          </div>
        </div>
      </div>
    </section>
  )
}
