import { useRef } from 'react'
import {
  GraduationCap,
  Code2,
  BrainCircuit,
  BookOpen,
  MapPin,
} from 'lucide-react'

import { gsap, useGSAP } from '../../lib/gsap'
import { profile } from '../../data/profile'
import { calculateExperience } from '../../utils/experience'

const teachingAreas = [
  {
    icon: Code2,
    title: 'Programming Fundamentals',
    description:
      'Helping students understand programming concepts through practical examples.',
  },
  {
    icon: BrainCircuit,
    title: 'Logical Thinking',
    description:
      'Encouraging problem-solving and algorithmic thinking.',
  },
  {
    icon: BookOpen,
    title: 'Practical Learning',
    description:
      'Connecting theoretical concepts with hands-on coding exercises.',
  },
]

export default function Experience() {
  const root = useRef<HTMLElement>(null)
  const experience = profile.experience[0]

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.from('.experience-heading', {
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

        gsap.from('.experience-main', {
          y: 80,
          opacity: 0,
          scale: 0.96,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.experience-main',
            start: 'top 90%',
            once: true,
          },
        })

        gsap.utils.toArray<HTMLElement>(
          '.teaching-card'
        ).forEach(card => {
          gsap.from(card, {
            y: 45,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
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
      id="experience"
      className="section-space border-t border-border"
    >
      <div className="site-container">

        <div className="experience-heading">
          <p className="mono mb-6 text-xs tracking-widest text-accent">
            MY PROFESSIONAL JOURNEY
          </p>

          <h2 className="text-[clamp(2.5rem,7vw,7rem)] font-bold leading-none tracking-tight">
            Beyond the code.
            <br />
            <span className="text-accent">
              Building minds.
            </span>
          </h2>
        </div>

        <div className="mt-16 grid items-start gap-8 lg:grid-cols-2">

          <article className="experience-main relative overflow-hidden rounded-3xl border border-border bg-surface p-7 md:p-10">

            <div className="experience-decoration" />

            <div className="relative z-10">

              <div className="flex flex-wrap items-center justify-between gap-4">
                <GraduationCap
                  size={42}
                  strokeWidth={1.3}
                  className="text-accent"
                />

                <span className="mono inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-[10px] text-accent">
                  <span className="status-dot" />
                  CURRENTLY TEACHING
                </span>
              </div>

              <p className="mono mt-10 text-xs tracking-widest text-muted">
                APRIL 2026 — PRESENT
              </p>

              <h3 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                {experience.role}
              </h3>

              <p className="mt-3 text-lg text-accent">
                {experience.company}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm text-muted">
                <MapPin size={16} />
                Kota, Rajasthan
              </div>

              <p className="mt-6 leading-relaxed text-muted">
                {experience.description}
              </p>

              <div className="mt-8 border-t border-border pt-8">

                <p className="text-[clamp(2rem,5vw,4rem)] font-bold leading-none tracking-tight text-accent">
                  {calculateExperience(experience.startDate)}
                </p>

                <p className="mono mt-3 text-xs text-muted">
                  TEACHING EXPERIENCE
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {experience.subjects.map(subject => (
                  <span
                    key={subject}
                    className="mono rounded-full border border-border px-4 py-2 text-xs"
                  >
                    {subject}
                  </span>
                ))}
              </div>

            </div>
          </article>

          <div className="teaching-stack space-y-5">
            {teachingAreas.map(
              ({ icon: Icon, title, description }, index) => (
                <article
                  key={title}
                  className="teaching-card rounded-3xl border border-border bg-surface p-7 md:p-9"
                  style={{ top: `${24 + index * 20}px` }}
                >
                  <Icon
                    size={32}
                    strokeWidth={1.5}
                    className="mb-6 text-accent"
                  />

                  <h3 className="text-2xl font-bold">
                    {title}
                  </h3>

                  <p className="mt-4 leading-relaxed text-muted">
                    {description}
                  </p>
                </article>
              )
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
