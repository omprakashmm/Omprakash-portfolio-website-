import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import { useLenis } from './hooks/useLenis'

export default function App() {
  const [heroKey, setHeroKey] = useState(0)

  // Initialize Lenis smooth scrolling
  useLenis()

  const resetHero = () => {
    // Use Lenis for smooth scroll to top
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 3) })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    setTimeout(() => {
      setHeroKey(prev => prev + 1)
    }, 500)
  }

  return (
    <div className="app">
      <Header onLogoClick={resetHero} />
      <main>
        <Hero key={heroKey} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}
