import { SiGithub } from 'react-icons/si'
import { useRef, useState, useEffect } from 'react'
import {
  ArrowUpRight,
  Mail,
  Copy,
  Check,
} from 'lucide-react'

import { gsap, useGSAP } from '../../lib/gsap'
import { profile } from '../../data/profile'
import KineticText from '../animations/KineticText'
import MagneticLink from '../interactive/MagneticLink'

export default function Contact() {
  const root = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)
  const [message, setMessage] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)

      setCopied(true)
      setMessage('Email copied to clipboard.')

      if (timer.current) clearTimeout(timer.current)

      timer.current = setTimeout(() => {
        setCopied(false)
        setMessage('')
      }, 2500)
    } catch {
      setMessage('Unable to copy. Please select the email manually.')
    }
  }

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.from('.contact-reveal', {
          y: 45,
          opacity: 0,
          stagger: 0.15,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 85%',
            once: true,
          },
        })

        gsap.from('.contact-title .kinetic-letter', {
          y: 90,
          rotateX: -80,
          opacity: 0,
          stagger: 0.055,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.contact-title',
            start: 'top 90%',
            once: true,
          },
        })

        gsap.from('.contact-link', {
          y: 35,
          opacity: 0,
          stagger: 0.15,
          duration: 0.9,
          scrollTrigger: {
            trigger: '.contact-links',
            start: 'top 90%',
            once: true,
          },
        })

        gsap.to('.contact-orbit', {
          rotation: 180,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }
    )

    return () => media.revert()
  }, { scope: root })

  return (
    <section
      ref={root}
      id="contact"
      className="section-space relative overflow-hidden border-t border-border"
    >

      <div
        className="contact-orbit pointer-events-none absolute right-[-15%] top-0 w-[75%] max-w-[700px] opacity-15"
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 400">
          {Array.from({ length: 18 }, (_, i) => (
            <ellipse
              key={i}
              cx="200"
              cy="200"
              rx="100"
              ry="180"
              transform={`rotate(${i * 10} 200 200)`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="0.8"
            />
          ))}
        </svg>
      </div>

      <div className="site-container relative z-10">

        <div className="contact-reveal mono flex items-center gap-3 text-xs tracking-widest text-accent">
          <span className="status-dot" />
          OPEN TO OPPORTUNITIES
        </div>

        <p className="contact-reveal mt-10 text-xl text-muted md:text-2xl">
          Have something in mind?
        </p>

        <h2 className="contact-title mt-6 text-[clamp(3.2rem,11vw,10rem)] font-bold leading-[0.9] tracking-[-0.075em]">

          <span className="block">
            <KineticText text="LET'S" />
          </span>

          <span className="flex items-center gap-3 text-accent">
            <KineticText text="CONNECT." />
            <ArrowUpRight
              className="contact-arrow shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </span>

        </h2>

        <p className="contact-reveal mt-10 max-w-lg text-lg leading-relaxed text-muted">
          Whether it's a project, a learning opportunity,
          a collaboration or simply a conversation,
          I'd love to hear from you.
        </p>

        <div className="contact-links mt-14">

          <div className="contact-link contact-row flex flex-wrap items-center gap-4 border-y border-border py-6">

            <Mail size={25} className="text-accent" />

            <div className="min-w-0 flex-1">
              <p className="mono text-[10px] tracking-widest text-muted">
                EMAIL ME
              </p>

              <a
                href={`mailto:${profile.email}`}
                className="mt-2 block break-all text-sm font-medium sm:text-lg"
              >
                {profile.email}
              </a>
            </div>

            <button
              type="button"
              onClick={copyEmail}
              aria-label={copied ? 'Email copied' : 'Copy email address'}
              className="contact-copy rounded-full border border-border p-3"
            >
              {copied
                ? <Check size={19} className="text-accent" />
                : <Copy size={19} />
              }
            </button>

          </div>

          <p
            role="status"
            className="mono min-h-8 py-2 text-xs text-accent"
          >
            {message}
          </p>

          <div className="contact-link">

            <MagneticLink
              href={profile.social.github}
              className="contact-row flex items-center gap-4 border-b border-border py-6"
            >
              <SiGithub size={26} className="text-accent"  aria-hidden="true" focusable="false" />

              <div className="flex-1">
                <p className="mono text-[10px] tracking-widest text-muted">
                  EXPLORE MY CODE
                </p>

                <p className="mt-2 text-lg font-medium">
                  GitHub
                </p>

                <p className="mt-1 text-xs text-muted">
                  @sanketbuildss
                </p>
              </div>

              <ArrowUpRight
                size={24}
                className="contact-link-arrow text-accent"
              />

            </MagneticLink>

          </div>

        </div>

        <div className="contact-reveal mt-12">

          <MagneticLink
            href={`mailto:${profile.email}`}
            className="hero-cta inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-sm font-semibold"
          >
            Start a conversation
            <ArrowUpRight size={20} />
          </MagneticLink>

        </div>

      </div>
    </section>
  )
}
