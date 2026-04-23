import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/Card'
import { ClassificationBadge, RiskBadge, DeltaBadgeComp } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

const policies = [
  {
    jurisdiction: 'Indonesia',
    pillar: 'Pillar 6',
    restriction: 'Cross-border transfer requires equivalent protection or SCCs',
    effective_date: '2024-10-01',
    risk: 'HIGH' as const,
    delta: 'ESCALATED' as const,
    classification: 'official' as const,
  },
  {
    jurisdiction: 'Singapore',
    pillar: 'Pillar 6',
    restriction: 'Transfer Limit Obligation — comparable protection required',
    effective_date: '2021-11-01',
    risk: 'LOW' as const,
    delta: 'UPDATED' as const,
    classification: 'official' as const,
  },
  {
    jurisdiction: 'Hong Kong',
    pillar: 'Pillar 6',
    restriction: 'PDPO Section 33 — pending commencement',
    effective_date: 'TBC',
    risk: 'MEDIUM' as const,
    delta: 'NEW' as const,
    classification: 'confidential' as const,
  },
  {
    jurisdiction: 'Indonesia',
    pillar: 'Pillar 7',
    restriction: 'Data retention max 5 years; DPO required; 14-day breach notification',
    effective_date: '2024-10-01',
    risk: 'HIGH' as const,
    delta: 'ESCALATED' as const,
    classification: 'official' as const,
  },
]

export default function Compliance() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">Compliance Tracker</h1>
        <div className="flex gap-2 text-xs font-mono text-[var(--color-text-tertiary)]">
          <span>Pillars: 6 & 7</span>
          <span>·</span>
          <span>4 jurisdictions</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {policies.map((p, i) => (
          <Card key={i} variant="document">
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2">
                <ClassificationBadge level={p.classification} />
                <DeltaBadgeComp type={p.delta} />
                <span className="text-xs font-mono text-[var(--color-text-tertiary)]">{p.pillar}</span>
              </div>
              <RiskBadge level={p.risk} />
            </CardHeader>
            <CardContent>
              <h2 className="font-display text-base font-semibold text-[var(--color-text-primary)]">{p.jurisdiction}</h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{p.restriction}</p>
              <p className="mt-2 text-xs font-mono text-[var(--color-text-tertiary)]">Effective: {p.effective_date}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm">View Details</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
