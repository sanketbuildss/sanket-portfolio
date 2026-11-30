import { useEffect, useState } from 'react'

import {
  House,
  UserRound,
  Code2,
  Layers,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  Sun,
  Moon,
} from 'lucide-react'

import useTheme from '../../hooks/useTheme'

const navigation = [
  { id: 'top', label: 'Home', icon: House },
  { id: 'about', label: 'About', icon: UserRound },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: Layers },
  {
    id: 'experience',
    label: 'Experience',
    icon: BriefcaseBusiness,
  },
  {
    id: 'education',
    label: 'Education',
    icon: GraduationCap,
  },
  { id: 'contact', label: 'Contact', icon: Mail },
]

export default function NavigationDock() {
  const [active, setActive] = useState('top')
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0

      let current = 'top'
      const position = window.innerHeight * 0.4

      for (const item of navigation.slice(1)) {
        const section = document.getElementById(item.id)

        if (
          section &&
          section.getBoundingClientRect().top <= position
        ) {
          current = item.id
        }
      }

      setActive(current)
    }

    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(update)
      }
    }

    window.addEventListener('scroll', schedule, {
      passive: true,
    })

    window.addEventListener('resize', schedule)

    schedule()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <nav
      className="navigation-dock"
      aria-label="Portfolio navigation"
    >
      {navigation.map(({ id, label, icon: Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-label={label}
          aria-current={active === id ? 'location' : undefined}
          className={`dock-item ${
            active === id ? 'dock-active' : ''
          }`}
        >
          <Icon size={20} strokeWidth={1.8} aria-hidden="true" focusable="false" />

          <span className="dock-tooltip">
            {label}
          </span>
        </a>
      ))}

      <span className="dock-divider" />

      <button
        type="button"
        onClick={toggleTheme}
        className="dock-item"
        aria-label={
          theme === 'dark'
            ? 'Switch to light theme'
            : 'Switch to dark theme'
        }
      >
        {theme === 'dark'
          ? <Sun size={20} aria-hidden="true" focusable="false" />
          : <Moon size={20} aria-hidden="true" focusable="false" />
        }

        <span className="dock-tooltip">
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </span>
      </button>
    </nav>
  )
}
