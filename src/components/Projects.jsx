import React from 'react'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Section from '../ui/Section'

const projects = [
  { id: 1, title: 'Portfolio Website', desc: 'Modern portfolio built with React + Vite featuring smooth animations and responsive design.', tags: ['React', 'Vite', 'CSS'], link: '#' },
  { id: 2, title: 'Todo App', desc: 'Feature-rich task manager with local storage, drag-and-drop, and priority levels.', tags: ['JavaScript', 'LocalStorage'], link: '#' },
  { id: 3, title: 'API Dashboard', desc: 'Real-time analytics dashboard with interactive charts and data visualization.', tags: ['React', 'Charts', 'API'], link: '#' },
  { id: 4, title: 'E-commerce Store', desc: 'Full-featured online store with cart, checkout, and payment integration.', tags: ['React', 'Node.js', 'Stripe'], link: '#' }
]

export default function Projects() {
  return (
    <Section id="projects" animate>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <Card hover key={p.id} className="project-card">
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>
            <div className="project-tags">
              {p.tags.map(t => <Badge key={t} variant="default">{t}</Badge>)}
            </div>
            <div className="project-footer">
              <Button href={p.link} variant="ghost" size="sm">View Project</Button>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
