import React from 'react'

export default function Badge({ children, variant = 'default', className = '' }) {
  const baseClass = 'ui-badge'
  const variantClass = `ui-badge--${variant}`

  return (
    <span className={`${baseClass} ${variantClass} ${className}`.trim()}>
      {children}
    </span>
  )
}
