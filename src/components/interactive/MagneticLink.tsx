import { useRef, type ReactNode } from 'react'
import { gsap } from '../../lib/gsap'

export default function MagneticLink({
  children,
  href,
  className = '',
}: {
  children: ReactNode
  href: string
  className?: string
}) {
  const ref = useRef<HTMLAnchorElement>(null)

  return (
    <a
      ref={ref}
      href={href}
      target={href.startsWith('https://') ? '_blank' : undefined}
      rel={href.startsWith('https://') ? 'noopener noreferrer' : undefined}
      className={className}
      onPointerMove={(event) => {
        if (
          event.pointerType !== 'mouse' ||
          window.matchMedia(
            '(prefers-reduced-motion: reduce)'
          ).matches
        ) return

        const rect =
          event.currentTarget.getBoundingClientRect()

        gsap.to(ref.current, {
          x: (
            event.clientX -
            rect.left -
            rect.width / 2
          ) * 0.2,
          y: (
            event.clientY -
            rect.top -
            rect.height / 2
          ) * 0.25,
          duration: 0.35,
          overwrite: true,
        })
      }}
      onPointerLeave={() => {
        gsap.to(ref.current, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.4)',
          overwrite: true,
        })
      }}
    >
      {children}
    </a>
  )
}
