import React from 'react'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Section from '../ui/Section'

const skillCategories = [
  {
    category: 'Frontend',
    skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux', 'Vue.js']
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs', 'GraphQL', 'Firebase']
  },
  {
    category: 'Tools & Others',
    skills: ['Git', 'GitHub', 'Vite', 'Webpack', 'Docker', 'AWS', 'Figma', 'Responsive Design']
  }
]

export default function Skills() {
  return (
    <Section id="skills" animate>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '60px' }}>Expertise</h2>
        <div className="expertise-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="expertise-category">
              <h3 className="expertise-category-title">{category.category}</h3>
              <div className="skills-grid">
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="default" className="skill-badge">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
