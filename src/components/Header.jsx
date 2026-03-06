import React, { useEffect, useState } from 'react'
import { scrollToElement } from '../utils/scroll'

export default function Header({ onLogoClick }) {
  const [theme, setTheme] = useState('dark')
  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved) { setTheme(saved) }
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch (e) { }
  }, [theme])
  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  const handleLogoClick = (e) => {
    e.preventDefault()
    if (onLogoClick) {
      onLogoClick()
    }
  }

  const handleNavClick = (e, selector) => {
    e.preventDefault()
    scrollToElement(selector, {
      offset: -100, // Offset for fixed header
      duration: 1.2,
    })
  }

  return (
    <header className="site-header">
      <a href="#" onClick={handleLogoClick} className="logo-link">
        OP /&gt;
      </a>
      <nav className="nav-links">
        <a href="#about" onClick={(e) => handleNavClick(e, '#about')}>about</a>
        <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')}>work</a>
        <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>contact</a>
        <a href="/resume.pdf" download="Omprakash_Resume.pdf" className="resume-link">resume</a>
      </nav>
    </header>
  )
}
