import './App.css'
import ParticleBackground from './components/ParticleBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Strengths from './components/Strengths'
import Spotlights from './components/Spotlights'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <ParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Strengths />
        <Spotlights />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
