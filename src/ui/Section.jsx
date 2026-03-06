import React, { useEffect, useRef, useState } from 'react'

export default function Section({ children, id, className = '', animate = true }) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    if (!animate) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [animate])

  const sectionClass = `ui-section ${isVisible ? 'ui-section--visible' : ''} ${className}`.trim()

  return (
    <section id={id} ref={sectionRef} className={sectionClass}>
      {children}
    </section>
  )
}
