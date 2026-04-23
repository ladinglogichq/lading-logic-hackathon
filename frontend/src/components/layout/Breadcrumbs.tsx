import { useLocation, Link } from 'react-router-dom'

const labels: Record<string, string> = {
  compliance: 'Compliance',
  sanctions: 'Sanctions',
  documents: 'Documents',
  'trade-corridors': 'Trade Corridors',
  'audit-trail': 'Audit Trail',
  settings: 'Settings',
}

export function Breadcrumbs() {
  const { pathname } = useLocation()
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length === 0) return null

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-[var(--color-text-tertiary)] font-ui">
      <Link to="/" className="hover:text-primary transition-colors">Home</Link>
      {parts.map((part, i) => (
        <span key={part} className="flex items-center gap-1">
          <span aria-hidden>›</span>
          {i === parts.length - 1
            ? <span className="text-[var(--color-text-primary)]">{labels[part] ?? part}</span>
            : <Link to={`/${parts.slice(0, i + 1).join('/')}`} className="hover:text-primary transition-colors">{labels[part] ?? part}</Link>
          }
        </span>
      ))}
    </nav>
  )
}
