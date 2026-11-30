import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import SmoothScroll from './providers/SmoothScroll'

export default function App() {
  return (
    <SmoothScroll>
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
      </main>

      <footer className="border-t border-border py-8">
        <div className="site-container mono text-xs text-muted">
          SANKET SHARMA / DIGITAL IDENTITY
        </div>
      </footer>
    </SmoothScroll>
  )
}
