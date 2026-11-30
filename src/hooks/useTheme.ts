import { useState } from 'react'

type Theme = 'dark' | 'light'

type TransitionDocument = Document & {
  startViewTransition?: (
    callback: () => void
  ) => unknown
}

function getTheme(): Theme {
  try {
    return localStorage.getItem('portfolio-theme') === 'light'
      ? 'light'
      : 'dark'
  } catch {
    return 'dark'
  }
}

export default function useTheme() {
  const [theme, setTheme] = useState<Theme>(getTheme)

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'

    const apply = () => {
      document.documentElement.dataset.theme = next
      setTheme(next)

      try {
        localStorage.setItem('portfolio-theme', next)
      } catch {
        // Theme still works without storage.
      }
    }

    const doc = document as TransitionDocument

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (doc.startViewTransition && !reduced) {
      doc.startViewTransition(apply)
    } else {
      apply()
    }
  }

  return { theme, toggleTheme }
}
