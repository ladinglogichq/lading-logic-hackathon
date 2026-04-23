import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { Breadcrumbs } from './Breadcrumbs'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'

export function AppShell({ children }: { children: ReactNode }) {
  const { dark, toggle } = useTheme()

  return (
    <div className="flex min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-primary focus:px-3 focus:py-1 focus:text-white focus:text-sm">
        Skip to main content
      </a>
      <Sidebar />
      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <header className="no-print flex h-14 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6">
          <Breadcrumbs />
          <button
            onClick={toggle}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </header>
        <main id="main" className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
