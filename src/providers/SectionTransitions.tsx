import { useEffect } from 'react'

export default function SectionTransitions() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      'main > section:not(:first-child)'
    )

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-entered')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05 }
    )

    const marqueeObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          entry.target.classList.toggle(
            'marquee-visible',
            entry.isIntersecting
          )
        })
      }
    )

    sections.forEach(section => {
      observer.observe(section)
    })

    document.querySelectorAll('.technology-marquee')
      .forEach(element => marqueeObserver.observe(element))

    return () => {
      observer.disconnect()
      marqueeObserver.disconnect()

      sections.forEach(section => {
        section.classList.remove('section-entered')
      })
    }
  }, [])

  return null
}
