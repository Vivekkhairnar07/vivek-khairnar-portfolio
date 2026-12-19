import { LazyMotion, domAnimation } from 'framer-motion'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Education } from './components/sections/Education'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'

function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[60] rounded-lg bg-accent px-4 py-3 font-semibold text-background focus:not-sr-only"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-background text-text-primary">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
    </LazyMotion>
  )
}

export default App
