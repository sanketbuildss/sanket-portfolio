import TechIcon from '../ui/TechIcon'
import { useRef } from 'react'
import {
  ArrowUpRight,
  Wallet,
  ChartNoAxesCombined,
  Target,
  Repeat,
  Layers,
  ShieldCheck,
} from 'lucide-react'

import { gsap, useGSAP } from '../../lib/gsap'
import { projects } from '../../data/projects'
import FinancePreview from '../visuals/FinancePreview'
import MagneticLink from '../interactive/MagneticLink'

const features = [
  {
    icon: Wallet,
    title: 'Smart Transactions',
    description: 'Track income and expenses.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Financial Analytics',
    description: 'Understand spending patterns.',
  },
  {
    icon: Target,
    title: 'Savings & Budgets',
    description: 'Plan and manage financial goals.',
  },
  {
    icon: Repeat,
    title: 'Recurring Payments',
    description: 'Manage repeated transactions.',
  },
  {
    icon: Layers,
    title: 'Digital Wallets',
    description: 'Organize multiple accounts.',
  },
  {
    icon: ShieldCheck,
    title: 'Authentication',
    description: 'Firebase-powered user accounts.',
  },
]

export default function Projects() {
  const root = useRef<HTMLElement>(null)
  const project = projects[0]

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.from('.project-heading', {
          y: 70,
          opacity: 0,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 85%',
            once: true,
          },
        })

        gsap.from('.project-device', {
          y: 100,
          scale: 0.9,
          opacity: 0,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.project-device',
            start: 'top 90%',
            once: true,
          },
        })

        gsap.from('.finance-chart-line', {
          strokeDashoffset: 1,
          duration: 2.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.finance-chart-line',
            start: 'top 90%',
            once: true,
          },
        })

        gsap.from('.finance-budget', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.5,
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.finance-budget',
            start: 'top 95%',
            once: true,
          },
        })

        gsap.from('.project-feature', {
          y: 45,
          opacity: 0,
          stagger: 0.12,
          duration: 0.9,
          scrollTrigger: {
            trigger: '.project-features',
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
      id="projects"
      className="section-space overflow-hidden border-t border-border"
    >
      <div className="site-container">

        <div className="project-heading">
          <p className="mono mb-6 text-xs tracking-widest text-accent">
            SELECTED WORK
          </p>

          <h2 className="text-[clamp(2.5rem,7vw,7rem)] font-bold leading-none tracking-tight">
            Ideas into
            <br />
            <span className="text-accent">Reality.</span>
          </h2>
        </div>

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-2">

          <div>
            <div className="mono inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {project.status}
            </div>

            <p className="mono mt-8 text-xs tracking-widest text-muted">
              {project.category}
            </p>

            <h3 className="mt-4 text-[clamp(3rem,7vw,7rem)] font-bold leading-none tracking-[-0.07em]">
              {project.name}
              <span className="text-accent">.</span>
            </h3>

            <p className="mt-5 text-xl font-medium text-accent">
              {project.tagline}
            </p>

            <p className="mt-6 max-w-lg leading-relaxed text-muted">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.technologies.map(tech => (
                <span
                  key={tech}
                  className="mono inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-muted"
                >
                  <TechIcon name={tech} />
                        {tech}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">

              {project.liveUrl && (
                <MagneticLink
                  href={project.liveUrl}
                  className="hero-cta inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-semibold"
                >
                  Launch Live App
                  <ArrowUpRight size={18} />
                </MagneticLink>
              )}

              <MagneticLink
                href="#kharchiq-features"
                className="project-secondary-btn inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-4 text-sm font-semibold"
              >
                Explore Project
                <ArrowUpRight size={18} />
              </MagneticLink>

            </div>
          </div>

          <div className="project-device relative">
            <div className="project-halo" aria-hidden="true" />
            <FinancePreview />
          </div>

        </div>

        <div
          id="kharchiq-features"
          className="project-features mt-24"
        >
          <p className="mono mb-8 text-xs tracking-widest text-accent">
            INSIDE THE PROJECT
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="project-feature rounded-2xl border border-border bg-surface p-6"
              >
                <Icon size={26} className="mb-6 text-accent" />

                <h4 className="text-lg font-semibold">
                  {title}
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
