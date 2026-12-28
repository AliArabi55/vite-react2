import { Nav } from './components/Nav'
import { Hero, Marquee } from './components/Hero'
import { About, Skills } from './components/About'
import { Achievements, Community } from './components/Community'
import { Events, Projects, Research } from './components/Work'
import { Beyond, Contact } from './components/Contact'
import { Cursor, ScrollProgress, useRevealOnScroll } from './components/Effects'

export default function App() {
  useRevealOnScroll()
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Community />
        <Achievements />
        <Research />
        <Projects />
        <Events />
        <Beyond />
        <Contact />
      </main>
    </>
  )
}
