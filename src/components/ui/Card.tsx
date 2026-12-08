
import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  variant?: 'default' | 'outlined' | 'dark'
  padding?: 'sm' | 'md' | 'lg'
  className?: string
}

const variants = {
  default: 'bg-cream-100 border border-cream-300',
  outlined: 'bg-transparent border border-cream-300',
  dark: 'bg-forest-900 text-cream-50 border border-forest-800',
}

const paddings = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  className = '',
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl
        ${variants[variant]}
        ${paddings[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
