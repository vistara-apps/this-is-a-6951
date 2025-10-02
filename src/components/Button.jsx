import { forwardRef } from 'react'
import { Slot } from './Slot'

const Button = forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md',
  asChild = false,
  ...props 
}, ref) => {
  const Comp = asChild ? Slot : 'button'
  
  const baseClasses = 'inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-bg disabled:opacity-50 disabled:pointer-events-none'
  
  const variants = {
    primary: 'bg-primary hover:bg-primaryHover text-white',
    secondary: 'border border-border hover:border-primary text-textMuted hover:text-text bg-transparent',
    ghost: 'text-textMuted hover:text-text hover:bg-surfaceElevated',
    danger: 'bg-error hover:bg-error/90 text-white',
  }
  
  const sizes = {
    sm: 'h-8 px-3 text-sm rounded-md',
    md: 'h-10 px-4 rounded-lg',
    lg: 'h-12 px-6 text-lg rounded-lg',
  }
  
  const classes = [
    baseClasses,
    variants[variant],
    sizes[size],
    className
  ].filter(Boolean).join(' ')

  return (
    <Comp
      className={classes}
      ref={ref}
      {...props}
    />
  )
})

Button.displayName = 'Button'

export { Button }