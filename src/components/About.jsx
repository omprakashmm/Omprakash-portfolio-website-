import React from 'react'
import Card from '../ui/Card'
import Section from '../ui/Section'

export default function About() {
  return (
    <Section id="about" animate>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h2 className="section-title">About</h2>
        <div className="about-content">
          <p className="lead-text">
            I'm a full-stack developer specializing in creating exceptional digital experiences. My work focuses on building accessible, performant web applications with attention to detail and user experience.
          </p>
          <p className="lead-text" style={{ color: 'var(--muted)' }}>
            I work with modern technologies like React, TypeScript, Node.js, and various design tools to bring ideas to life. Whether it's a complex web application or a simple landing page, I approach each project with the same level of care and craftsmanship.
          </p>
        </div>
      </div>
    </Section>
  )
}
