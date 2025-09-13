import React from 'react'

const FormInput = ({ 
  label,
  type = 'text',
  variant = 'default',
  className = '',
  error,
  ...props 
}) => {
  const baseClasses = 'w-full px-4 py-3 border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
  
  const variants = {
    default: 'border-gray-300',
    textarea: 'border-gray-300 resize-vertical min-h-[120px]',
  }
  
  const errorClasses = error ? 'border-red-500 focus:ring-red-500' : ''
  
  const Component = variant === 'textarea' ? 'textarea' : 'input'
  
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <Component
        type={variant !== 'textarea' ? type : undefined}
        className={`${baseClasses} ${variants[variant]} ${errorClasses} ${className}`}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

export default FormInput