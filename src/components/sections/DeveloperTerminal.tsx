import { useEffect, useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { Terminal, CornerDownLeft } from 'lucide-react'

type Entry = {
  type: 'command' | 'output'
  text: string
}

const initialEntries: Entry[] = [
  {
    type: 'output',
    text: 'Welcome to Sanket OS v1.0',
  },
  {
    type: 'output',
    text: 'Type "help" to explore my portfolio.',
  },
]

const responses: Record<string, string> = {
  help: [
    'AVAILABLE COMMANDS',
    '',
    'about       About me',
    'skills      Technical skills',
    'projects    Featured projects',
    'experience  Work experience',
    'education   Education',
    'contact     Contact details',
    'github      GitHub profile',
    'whoami      Current user',
    'date        Current date and time',
    'clear       Clear terminal',
    'help        Show commands',
  ].join('\n'),

  about:
    'Sanket Sharma\nProgramming Educator & Aspiring Data Analyst\nKota, Rajasthan, India',

  skills: [
    'Programming: Python, C, C++, R',
    'Analytics: SQL, Pandas, NumPy, Matplotlib',
    'Frontend: HTML, CSS, JavaScript, TypeScript',
    'Frameworks: React, Tailwind CSS',
    'Tools: Firebase, Git, GitHub, Vite, Termux',
  ].join('\n'),

  projects:
    'KHARCHIQ — Personal Finance Management App\nhttps://kharchiq-app.web.app/',

  experience:
    'Programming Educator\nSamyak Computer Classes\nTeaching Python, C and C++\nApril 2026 - Present',

  education:
    'Data Science Course\nITI - Electrician Trade\nSenior Secondary Education',

  contact:
    'Email: sanketsharma.web@gmail.com',

  github:
    'https://github.com/sanketbuildss',

  whoami:
    'guest@portfolio\nWelcome, curious developer.',
}

export default function DeveloperTerminal() {
  const [entries, setEntries] =
    useState<Entry[]>(initialEntries)

  const [command, setCommand] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(0)

  const outputRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const output = outputRef.current

    if (output) {
      output.scrollTop = output.scrollHeight
    }
  }, [entries])

  const execute = (value: string) => {
    const input = value.trim()
    const cmd = input.toLowerCase()

    if (!cmd) return

    setHistory(previous => [...previous, input])
    setHistoryIndex(history.length + 1)
    setCommand('')

    if (cmd === 'clear') {
      setEntries([])
      return
    }

    const response =
      cmd === 'date'
        ? new Date().toLocaleString()
        : Object.prototype.hasOwnProperty.call(
            responses,
            cmd
          )
          ? responses[cmd]
          : `Command not found: ${cmd}\nType "help" for available commands.`

    setEntries(previous => [
      ...previous,
      { type: 'command', text: input },
      { type: 'output', text: response },
    ])
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    execute(command)
  }

  const handleKeys = (
    event: KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault()

      const index = Math.max(0, historyIndex - 1)

      setHistoryIndex(index)
      setCommand(history[index] ?? '')
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()

      const index = Math.min(
        history.length,
        historyIndex + 1
      )

      setHistoryIndex(index)
      setCommand(history[index] ?? '')
    }
  }

  return (
    <section
      id="terminal"
      className="section-space"
    >
      <div className="site-container">

        <div className="terminal-heading">
          <span className="mono terminal-label">
            INTERACTIVE EXPERIENCE
          </span>

          <h2>
            Beyond the interface
            <span>.</span>
          </h2>

          <p>
            Explore my portfolio like a developer.
            Type a command and discover more.
          </p>
        </div>

        <div className="developer-terminal">

          <div className="terminal-header">
            <div className="terminal-dots">
              <span />
              <span />
              <span />
            </div>

            <span>sanket@portfolio — bash</span>

            <Terminal size={16} />
          </div>

          <div
            ref={outputRef}
            className="terminal-output"
            role="log"
            aria-live="polite"
            tabIndex={0}
          >
            {entries.map((entry, index) => (
              <div
                key={index}
                className={`terminal-${entry.type}`}
              >
                {entry.type === 'command' && (
                  <span>guest@portfolio:~$ </span>
                )}

                {entry.text}
              </div>
            ))}
          </div>

          <form
            className="terminal-input-row"
            onSubmit={submit}
          >
            <span>$</span>

            <input
              value={command}
              onChange={event =>
                setCommand(event.target.value)
              }
              onKeyDown={handleKeys}
              placeholder="Enter command..."
              aria-label="Terminal command"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={150}
            />

            <button
              type="submit"
              aria-label="Execute command"
            >
              <CornerDownLeft size={19} />
            </button>
          </form>

          <div className="terminal-quick-actions">
            {[
              'help',
              'about',
              'skills',
              'projects',
              'contact',
              'clear',
            ].map(item => (
              <button
                type="button"
                key={item}
                onClick={() => execute(item)}
              >
                {item}
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
