import React from 'react'

export default function Button({ children, variant = 'primary', size = 'md', href, onClick, className = '', ...props }) {
  const baseClass = 'ui-button'
  const variantClass = `ui-button--${variant}`
  const sizeClass = `ui-button--${size}`

  const combinedClass = `${baseClass} ${variantClass} ${sizeClass} ${className}`.trim()

  if (href) {
    return (
      <a href={href} className={combinedClass} {...props}>
        <span className="ui-button__content">{children}</span>
        <span className="ui-button__glow"></span>
      </a>
    )
  }

  return (
    <button onClick={onClick} className={combinedClass} {...props}>
      <span className="ui-button__content">{children}</span>
      <span className="ui-button__glow"></span>
    </button>
  )
}
