import { useEffect } from 'react'

export default function PerformanceManager() {
  useEffect(() => {
    const update = () => {
      document.documentElement.classList.toggle(
        'page-hidden',
        document.hidden
      )
    }

    document.addEventListener('visibilitychange', update)

    update()

    return () => {
      document.removeEventListener(
        'visibilitychange',
        update
      )

      document.documentElement.classList.remove(
        'page-hidden'
      )
    }
  }, [])

  return null
}
