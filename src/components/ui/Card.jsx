import React from 'react'

const Card = ({ 
  children, 
  variant = 'default', 
  className = '',
  hoverable = false,
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-lg border border-gray-200'
  
  const variants = {
    default: 'shadow-sm',
    elevated: 'shadow-card',
  }
  
  const hoverClasses = hoverable ? 'card-hover cursor-pointer' : ''
  
  return (
    <div
      className={`${baseClasses} ${variants[variant]} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card