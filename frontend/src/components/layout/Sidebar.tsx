import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, ShieldCheck, Search, FileText,
  ArrowLeftRight, Link2, Settings, ChevronLeft, ChevronRight,
} from 'lucide-react'
import { useState } from 'react'

const nav = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/compliance', icon: ShieldCheck, label: 'Compliance' },
  { to: '/sanctions', icon: Search, label: 'Sanctions' },
  { to: '/documents', icon: FileText, label: 'Documents' },
  { to: '/trade-corridors', icon: ArrowLeftRight, label: 'Trade Corridors' },
  { to: '/audit-trail', icon: Link2, label: 'Audit Trail' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <aside className={`no-print flex flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-300 ${collapsed ? 'w-16' : 'w-56'} min-h-screen`}>
      {/* Logo */}
      <div className="flex h-14 items-center gap-2 border-b border-[var(--color-border)] px-4">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-primary text-white text-xs font-bold font-mono">LL</span>
        {!collapsed && <span className="font-display font-bold text-[var(--color-text-primary)] text-sm leading-tight">Lading Logic</span>}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3" aria-label="Main navigation">
        {nav.map(({ to, icon: Icon, label }) => {
          const active = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex h-10 cursor-pointer items-center gap-3 px-4 text-sm font-ui transition-colors duration-150
                ${active ? 'bg-primary-light text-primary font-medium' : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text-primary)]'}`}
              aria-current={active ? 'page' : undefined}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          )
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(c => !c)}
        className="flex h-10 cursor-pointer items-center justify-center border-t border-[var(--color-border)] text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </aside>
  )
}
