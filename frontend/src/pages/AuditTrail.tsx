import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { ExternalLink } from 'lucide-react'

const logs = [
  { agent: 'Compliance Agent', action: 'policy_extracted', decision: 'Indonesia PDP Law Art.55 parsed', tx: '5xK9...mN2p', time: '2026-04-23 19:55' },
  { agent: 'Risk Agent', action: 'risk_assessed', decision: 'ID→SG corridor: HIGH risk', tx: '3aB7...qR4t', time: '2026-04-23 19:50' },
  { agent: 'Sanctions Agent', action: 'entity_screened', decision: 'Horizon Shipping: MATCH on OFAC SDN', tx: '8cD2...wL6u', time: '2026-04-23 19:30' },
  { agent: 'Finance Agent', action: 'escrow_locked', decision: 'Payment locked pending compliance clearance', tx: '1eF5...vM8x', time: '2026-04-23 18:00' },
  { agent: 'Monitoring Agent', action: 'anomaly_detected', decision: 'Vessel heading toward sanctioned area — paused', tx: '7gH3...nP0y', time: '2026-04-23 17:15' },
]

export default function AuditTrail() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">Audit Trail</h1>
        <span className="text-xs font-mono text-[var(--color-text-tertiary)]">All decisions hashed on Solana</span>
      </div>

      <Card variant="bordered">
        <CardHeader>
          <h2 className="font-display text-base font-semibold">On-Chain Decision Log</h2>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm font-ui">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-left text-xs text-[var(--color-text-tertiary)] uppercase tracking-wider">
                <th className="pb-2">Agent</th>
                <th className="pb-2">Action</th>
                <th className="pb-2">Decision</th>
                <th className="pb-2">Tx Hash</th>
                <th className="pb-2">Time</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((l, i) => (
                <tr key={i} className="border-b border-[var(--color-border)] last:border-0">
                  <td className="py-2 font-medium text-xs">{l.agent}</td>
                  <td className="py-2 font-mono text-xs text-[var(--color-text-tertiary)]">{l.action}</td>
                  <td className="py-2 text-xs text-[var(--color-text-secondary)] max-w-xs">{l.decision}</td>
                  <td className="py-2">
                    <a
                      href={`https://explorer.solana.com/tx/${l.tx}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 font-mono text-xs text-primary hover:underline"
                      aria-label={`View transaction ${l.tx} on Solana Explorer`}
                    >
                      {l.tx} <ExternalLink size={10} />
                    </a>
                  </td>
                  <td className="py-2 font-mono text-xs text-[var(--color-text-tertiary)]">{l.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
