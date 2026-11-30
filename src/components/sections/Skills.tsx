import TechIcon from '../ui/TechIcon'
import { useRef } from 'react'
import {
  Code2,
  ChartNoAxesCombined,
  Globe,
  Terminal,
} from 'lucide-react'

import { gsap, useGSAP } from '../../lib/gsap'
import { skillGroups } from '../../data/skills'

const icons = [Code2, ChartNoAxesCombined, Globe, Terminal]

export default function Skills() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.from('.skills-heading', {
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

        gsap.from('.skill-card', {
          y: 70,
          opacity: 0,
          scale: 0.95,
          stagger: 0.15,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 85%',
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
      id="skills"
      className="section-space border-t border-border"
    >
      <div className="site-container">

        <div className="skills-heading">
          <p className="mono mb-6 text-xs tracking-widest text-accent">
            MY TECHNICAL TOOLKIT
          </p>

          <h2 className="text-[clamp(2.5rem,7vw,7rem)] font-bold leading-none tracking-tight">
            Built with curiosity.
            <br />
            <span className="text-accent">
              Driven by logic.
            </span>
          </h2>
        </div>

        <div className="skills-grid mt-14 grid gap-4 md:grid-cols-2">

          {skillGroups.map((group, index) => {
            const Icon = icons[index]

            return (
              <article
                key={group.id}
                className="skill-card group relative overflow-hidden rounded-3xl border border-border bg-surface p-7 md:p-10"
              >
                <div className="skill-glow" />

                <div className="relative z-10">

                  <Icon
                    size={38}
                    strokeWidth={1.4}
                    className="mb-8 text-accent transition-transform duration-500 group-hover:scale-110"
                  />

                  <h3 className="text-2xl font-bold">
                    {group.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {group.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {group.skills.map(skill => (
                      <span
                        key={skill}
                        className="skill-tag mono inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-muted"
                      >
                        <TechIcon name={skill} />
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>
              </article>
            )
          })}

        </div>
      </div>
    </section>
  )
}
