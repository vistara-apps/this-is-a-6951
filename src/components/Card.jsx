import { forwardRef } from 'react'

const Card = forwardRef(({ 
  className, 
  variant = 'default',
  interactive = false,
  ...props 
}, ref) => {
  const baseClasses = 'bg-surface border border-border rounded-lg shadow-card'
  
  const variants = {
    default: '',
    elevated: 'bg-surfaceElevated shadow-cardHover',
  }
  
  const interactiveClasses = interactive ? 'hover:shadow-cardHover hover:border-primary/50 cursor-pointer transition-all duration-200' : ''
  
  const classes = [
    baseClasses,
    variants[variant],
    interactiveClasses,
    className
  ].filter(Boolean).join(' ')

  return (
    <div
      className={classes}
      ref={ref}
      {...props}
    />
  )
})

Card.displayName = 'Card'

const CardHeader = forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`flex flex-col space-y-1.5 p-6 ${className || ''}`}
    {...props}
  />
))

const CardTitle = forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={`text-2xl font-semibold leading-none tracking-tight ${className || ''}`}
    {...props}
  />
))

const CardContent = forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={`p-6 pt-0 ${className || ''}`} {...props} />
))

CardHeader.displayName = 'CardHeader'
CardTitle.displayName = 'CardTitle'
CardContent.displayName = 'CardContent'

export { Card, CardHeader, CardTitle, CardContent }