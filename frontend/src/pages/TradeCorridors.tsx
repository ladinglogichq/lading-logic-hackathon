import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { RiskBadge } from '@/components/ui/Badge'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts'

const corridors = [
  { id: 'ID→SG', source: 'Indonesia', dest: 'Singapore', risk: 'HIGH' as const, p6: 82, p7: 71, recommendation: 'Use SCCs; obtain explicit user consent for personal data transfers.' },
  { id: 'HK→SG', source: 'Hong Kong', dest: 'Singapore', risk: 'LOW' as const, p6: 21, p7: 18, recommendation: 'No additional safeguards required. Log rationale for audit.' },
  { id: 'SG→AU', source: 'Singapore', dest: 'Australia', risk: 'MEDIUM' as const, p6: 55, p7: 42, recommendation: 'Review APPs compliance; consider adequacy assessment.' },
  { id: 'ID→HK', source: 'Indonesia', dest: 'Hong Kong', risk: 'MEDIUM' as const, p6: 61, p7: 58, recommendation: 'Monitor HK Section 33 commencement; prepare SCCs.' },
]

const radarData = (c: typeof corridors[0]) => [
  { subject: 'P6 Score', value: c.p6 },
  { subject: 'P7 Score', value: c.p7 },
  { subject: 'Sanctions Risk', value: c.risk === 'HIGH' ? 80 : c.risk === 'MEDIUM' ? 50 : 20 },
  { subject: 'Doc Compliance', value: 70 },
  { subject: 'Payment Risk', value: c.risk === 'HIGH' ? 75 : 30 },
]

export default function TradeCorridors() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">Trade Corridors</h1>

      <div className="grid gap-4 md:grid-cols-2">
        {corridors.map(c => (
          <Card key={c.id} variant="elevated">
            <CardHeader>
              <div>
                <h2 className="font-mono text-lg font-bold text-[var(--color-text-primary)]">{c.source} → {c.dest}</h2>
                <p className="text-xs text-[var(--color-text-tertiary)]">Pillar 6: {c.p6} · Pillar 7: {c.p7}</p>
              </div>
              <RiskBadge level={c.risk} />
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={160}>
                <RadarChart data={radarData(c)}>
                  <PolarGrid stroke="var(--color-border)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fontFamily: 'DM Mono' }} />
                  <Radar dataKey="value" stroke="#1d4ed8" fill="#1d4ed8" fillOpacity={0.2} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
              <p className="mt-2 text-xs text-[var(--color-text-secondary)] border-t border-[var(--color-border)] pt-2">
                <span className="font-semibold">Recommendation:</span> {c.recommendation}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
