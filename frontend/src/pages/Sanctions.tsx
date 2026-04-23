import { useState } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

const history = [
  { entity: 'PT Maju Bersama', score: 0.02, lists: [], checked_at: '2026-04-23 18:00', result: 'CLEAR' },
  { entity: 'Horizon Shipping Ltd', score: 0.91, lists: ['OFAC SDN', 'EU Consolidated'], checked_at: '2026-04-23 17:30', result: 'MATCH' },
  { entity: 'Golden Gate Logistics', score: 0.05, lists: [], checked_at: '2026-04-23 16:45', result: 'CLEAR' },
]

export default function Sanctions() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)

  const handleScreen = () => {
    if (!query.trim()) return
    setLoading(true)
    setTimeout(() => setLoading(false), 1200)
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">Sanctions Screening</h1>

      <Card variant="elevated">
        <CardHeader>
          <h2 className="font-display text-base font-semibold">Screen Entity</h2>
          <span className="text-xs font-mono text-[var(--color-text-tertiary)]">via OpenSanctions API</span>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <div className="flex-1">
              <Input
                label="Entity Name"
                placeholder="Company name, vessel, or individual"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleScreen()}
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleScreen} loading={loading} disabled={!query.trim()}>
                Screen
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-display text-base font-semibold">Screening History</h2>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm font-ui">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-left text-xs text-[var(--color-text-tertiary)] uppercase tracking-wider">
                <th className="pb-2">Entity</th>
                <th className="pb-2">Match Score</th>
                <th className="pb-2">Lists Matched</th>
                <th className="pb-2">Checked At</th>
                <th className="pb-2">Result</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h, i) => (
                <tr key={i} className="border-b border-[var(--color-border)] last:border-0">
                  <td className="py-2 font-medium">{h.entity}</td>
                  <td className="py-2 font-mono text-xs">{(h.score * 100).toFixed(0)}%</td>
                  <td className="py-2 text-xs text-[var(--color-text-secondary)]">{h.lists.length ? h.lists.join(', ') : '—'}</td>
                  <td className="py-2 font-mono text-xs text-[var(--color-text-tertiary)]">{h.checked_at}</td>
                  <td className="py-2">
                    <span className={`font-mono text-xs font-semibold ${h.result === 'CLEAR' ? 'text-success' : 'text-danger'}`}>
                      {h.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
