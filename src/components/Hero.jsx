import React, { useState, useEffect, useMemo } from 'react'
import avatar from '../assets/PROFILE1.jpg'
import Button from '../ui/Button'

const Icon = ({ name, size = 20 }) => {
  const paths = useMemo(() => ({
    github: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z',
    linkedin: 'M4 3C4 4.1 3.1 5 2 5S0 4.1 0 3s.9-2 2-2 2 .9 2 2zM0 6h4v10H0V6zm6 0h3.8v1.6h.1c.5-.9 1.8-1.9 3.7-1.9 3.9 0 4.6 2.6 4.6 6V16h-4V12c0-1 0-2.3-1.4-2.3S10 11 10 12v4H6V6z',
    mail: 'M1 3h14c.55 0 1 .45 1 1v8c0 .55-.45 1-1 1H1c-.55 0-1-.45-1-1V4c0-.55.45-1 1-1zm.5 2 6.5 4 6.5-4v-.5H1.5V5z'
  }), [])
  const d = paths[name]
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
  )
}

export default function Hero() {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const fullText = 'OMPRAKASH'
  const typingSpeed = 150

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index))
        index++
      } else {
        setIsComplete(true)
        clearInterval(timer)
      }
    }, typingSpeed)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="hero-card">
      <div className="hero-grid">
        <div className="hero-content">
          <span className="eyebrow"> FULL STACK WEB DEVELOPER • UI/UX DESIGNER</span>
          <h1 className="title">
            {displayedText}
            {!isComplete && <span className="cursor-blink">|</span>}
          </h1>
          <p className="subtitle">Creative developer building exceptional digital experiences with modern web technologies.</p>
          <div className="hero-ctas">
            <Button href="#projects" size="lg">View Work</Button>
            <Button href="#contact" variant="secondary" size="lg">Get In Touch</Button>
          </div>
        </div>
        <div className="hero-avatar-wrapper">
          <img src={avatar} alt="Omprakash" className="hero-avatar" />
        </div>
      </div>
    </div>
  )
}
