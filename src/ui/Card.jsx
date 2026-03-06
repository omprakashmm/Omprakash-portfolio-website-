import React from 'react'

export default function Card({ children, hover = false, glow = false, className = '', ...props }) {
  const baseClass = 'ui-card'
  const hoverClass = hover ? 'ui-card--hover' : ''
  const glowClass = glow ? 'ui-card--glow' : ''

  const combinedClass = `${baseClass} ${hoverClass} ${glowClass} ${className}`.trim()

  return (
    <div className={combinedClass} {...props}>
      <div className="ui-card__content">
        {children}
      </div>
      {hover && <div className="ui-card__shine"></div>}
    </div>
  )
}
