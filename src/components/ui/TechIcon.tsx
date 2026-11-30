import type { IconType } from 'react-icons'

import {
  SiPython,
  SiC,
  SiCplusplus,
  SiR,
  SiPandas,
  SiNumpy,
  SiHtml5,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiFirebase,
  SiGit,
  SiGithub,
  SiVite,
} from 'react-icons/si'

import {
  FaCss3Alt,
  FaDatabase,
  FaChartLine,
  FaCode,
  FaTerminal,
} from 'react-icons/fa6'

const icons: Record<
  string,
  { icon: IconType; color: string }
> = {
  Python: { icon: SiPython, color: '#3776AB' },
  C: { icon: SiC, color: '#A8B9CC' },
  'C++': { icon: SiCplusplus, color: '#659AD2' },
  R: { icon: SiR, color: '#276DC3' },

  SQL: { icon: FaDatabase, color: '#60A5FA' },
  Pandas: { icon: SiPandas, color: '#A78BFA' },
  NumPy: { icon: SiNumpy, color: '#4DABCF' },
  Matplotlib: { icon: FaChartLine, color: '#F59E0B' },

  HTML: { icon: SiHtml5, color: '#E34F26' },
  CSS: { icon: FaCss3Alt, color: '#1572B6' },
  JavaScript: { icon: SiJavascript, color: '#F7DF1E' },
  TypeScript: { icon: SiTypescript, color: '#3178C6' },
  React: { icon: SiReact, color: '#61DAFB' },

  'Tailwind CSS': {
    icon: SiTailwindcss,
    color: '#38BDF8',
  },

  Firebase: { icon: SiFirebase, color: '#FFCA28' },
  Git: { icon: SiGit, color: '#F05032' },
  GitHub: { icon: SiGithub, color: 'var(--text)' },
  'VS Code': { icon: FaCode, color: '#007ACC' },
  Vite: { icon: SiVite, color: '#A78BFA' },
  Termux: { icon: FaTerminal, color: 'var(--accent)' },
}

export default function TechIcon({
  name,
  size = 18,
}: {
  name: string
  size?: number
}) {
  const item = icons[name] ?? {
    icon: FaCode,
    color: 'var(--accent)',
  }

  const Icon = item.icon

  return (
    <Icon
      size={size}
      color={item.color}
      className="tech-brand-icon shrink-0"
      aria-hidden="true"
      focusable="false"
    />
  )
}
