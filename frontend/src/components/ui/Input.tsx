import type { InputHTMLAttributes, ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  helperText?: string
  error?: string
}

export function Input({ label, helperText, error, id, required, className = '', ...props }: InputProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={inputId} className="text-sm font-medium font-ui text-[var(--color-text-primary)]">
        {label}{required && <span className="ml-0.5 text-danger" aria-hidden>*</span>}
      </label>
      <input
        id={inputId}
        required={required}
        className={`h-10 rounded border px-3 text-sm font-ui bg-[var(--color-surface)] text-[var(--color-text-primary)] transition-colors
          ${error ? 'border-danger focus:border-danger' : 'border-[var(--color-border)] focus:border-primary'}
          focus:outline-none focus:ring-1 ${error ? 'focus:ring-danger/30' : 'focus:ring-primary/30'}
          disabled:opacity-50 ${className}`}
        {...props}
      />
      {helperText && !error && <p className="text-xs text-[var(--color-text-tertiary)]">{helperText}</p>}
      {error && <p className="text-xs text-danger" role="alert">{error}</p>}
    </div>
  )
}

export function InputWrapper({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-4">{children}</div>
}
