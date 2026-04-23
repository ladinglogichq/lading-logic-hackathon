import type { ReactNode } from 'react'

type CardVariant = 'default' | 'bordered' | 'elevated' | 'document' | 'official'

const variantStyles: Record<CardVariant, string> = {
  default: 'border border-[var(--color-border)] shadow-sm',
  bordered: 'border-2 border-[var(--color-border)]',
  elevated: 'border border-[var(--color-border)] shadow-md hover:-translate-y-0.5 transition-transform',
  document: 'border-2 border-[var(--color-border)] ring-1 ring-[var(--color-border)]',
  official: 'border-2 border-primary ring-2 ring-primary/20',
}

interface CardProps {
  variant?: CardVariant
  children: ReactNode
  className?: string
}

export function Card({ variant = 'default', children, className = '' }: CardProps) {
  return (
    <div className={`rounded-lg bg-[var(--color-surface)] p-4 ${variantStyles[variant]} ${className}`}>
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mb-3 flex items-center justify-between gap-2 ${className}`}>{children}</div>
}

export function CardContent({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>
}

export function CardFooter({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mt-4 flex items-center gap-2 border-t border-[var(--color-border)] pt-3 ${className}`}>{children}</div>
}
