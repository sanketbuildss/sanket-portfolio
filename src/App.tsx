import PerformanceManager from './providers/PerformanceManager'
import CinematicBackground from './components/animations/CinematicBackground'
import TechnologyMarquee from './components/animations/TechnologyMarquee'
import SectionTransitions from './providers/SectionTransitions'
import DeveloperTerminal from './components/sections/DeveloperTerminal'
import MagneticCursor from './components/animations/MagneticCursor'
import NavigationDock from './components/layout/NavigationDock'
import ScrollProgress from './components/layout/ScrollProgress'
import VisualEffects from './providers/VisualEffects'
import CinematicIntro from './components/animations/CinematicIntro'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import Education from './components/sections/Education'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'
import SmoothScroll from './providers/SmoothScroll'

export default function App() {
  return (
    <CinematicIntro>
    <SmoothScroll>
      <PerformanceManager />
      <VisualEffects>
      <CinematicBackground />
      <SectionTransitions />
      <main id="top">
        <Hero />
        <About />
        <Skills />
        <TechnologyMarquee />
        <Projects />
        <Experience />
        <Education />
        <DeveloperTerminal />
        <Contact />
      </main>

      <Footer />
      <MagneticCursor />
      <NavigationDock />
      <ScrollProgress />
    </VisualEffects>
    </SmoothScroll>
    </CinematicIntro>
  )
}
