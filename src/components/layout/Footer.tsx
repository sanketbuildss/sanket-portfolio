import { useRef } from 'react'
import { ArrowUp, MapPin } from 'lucide-react'

import { gsap, useGSAP } from '../../lib/gsap'
import { profile } from '../../data/profile'

export default function Footer() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.from('.footer-name', {
          y: 70,
          opacity: 0,
          duration: 1.4,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.footer-name',
            start: 'top 95%',
            once: true,
          },
        })

        gsap.from('.footer-line', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.5,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 90%',
            once: true,
          },
        })
      }
    )

    return () => media.revert()
  }, { scope: root })

  return (
    <footer
      ref={root}
      className="relative overflow-hidden border-t border-border pt-12"
    >
      <div className="site-container">

        <div className="flex flex-wrap items-center justify-between gap-6">

          <div>
            <p className="mono text-xs tracking-widest text-accent">
              DIGITAL IDENTITY
            </p>

            <p className="mt-3 text-sm text-muted">
              Designed with purpose. Built with passion.
            </p>
          </div>

          <a
            href="#top"
            aria-label="Back to top"
            className="back-to-top inline-flex items-center gap-3 rounded-full border border-border px-5 py-3"
          >
            <span className="mono text-[10px]">
              BACK TO TOP
            </span>
            <ArrowUp size={19} />
          </a>

        </div>

        <div className="footer-line mt-10 h-px bg-border" />

        <div className="overflow-hidden py-10">

          <p
            className="footer-name select-none whitespace-nowrap text-center font-bold leading-none tracking-[-0.07em]"
            aria-hidden="true"
          >
            {profile.name.toUpperCase()}
            <span className="text-accent">.</span>
          </p>

        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-6">

          <p className="mono text-[10px] text-muted">
            © {new Date().getFullYear()} {profile.name}.
            All rights reserved.
          </p>

          <p className="mono flex items-center gap-2 text-[10px] text-muted">
            <MapPin size={13} className="text-accent" />
            {profile.location}
          </p>

        </div>

      </div>
    </footer>
  )
}
