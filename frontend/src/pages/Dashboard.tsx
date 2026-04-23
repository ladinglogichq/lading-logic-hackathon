import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { RiskBadge, DeltaBadgeComp } from '@/components/ui/Badge'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'

const corridors = [
  { corridor: 'ID → SG', risk: 'HIGH' as const, p6: 0.82, p7: 0.71 },
  { corridor: 'HK → SG', risk: 'LOW' as const, p6: 0.21, p7: 0.18 },
  { corridor: 'SG → AU', risk: 'MEDIUM' as const, p6: 0.55, p7: 0.42 },
  { corridor: 'ID → HK', risk: 'MEDIUM' as const, p6: 0.61, p7: 0.58 },
]

const agents = [
  { name: 'Compliance Agent', status: 'running' },
  { name: 'Risk Agent', status: 'completed' },
  { name: 'Sanctions Agent', status: 'completed' },
  { name: 'Documentation Agent', status: 'running' },
  { name: 'Customs Agent', status: 'completed' },
  { name: 'Finance Agent', status: 'completed' },
  { name: 'Monitoring Agent', status: 'running' },
]

const alerts = [
  { type: 'ESCALATED' as const, msg: 'Indonesia PDP Law cross-border framework upheld by Constitutional Court', time: '2h ago' },
  { type: 'NEW' as const, msg: 'Singapore PDPA adequacy decision update published', time: '5h ago' },
  { type: 'UPDATED' as const, msg: 'HK PDPO Section 33 commencement date revised', time: '1d ago' },
]

const rdtiiData = [
  { jurisdiction: 'Indonesia', p6: 82, p7: 71 },
  { jurisdiction: 'Singapore', p6: 21, p7: 18 },
  { jurisdiction: 'Hong Kong', p6: 35, p7: 29 },
  { jurisdiction: 'Regional', p6: 48, p7: 44 },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">Dashboard</h1>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Active Corridors', value: '4' },
          { label: 'High Risk', value: '1', accent: 'text-danger' },
          { label: 'Sanctions Checks Today', value: '142' },
          { label: 'Policies Tracked', value: '38' },
        ].map(s => (
          <Card key={s.label}>
            <p className="text-xs font-ui text-[var(--color-text-tertiary)] uppercase tracking-wider">{s.label}</p>
            <p className={`mt-1 font-mono text-3xl font-bold ${s.accent ?? 'text-[var(--color-text-primary)]'}`}>{s.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* RDTII Scores */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <h2 className="font-display text-base font-semibold">RDTII Pillar Scores by Jurisdiction</h2>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={rdtiiData} barSize={16}>
                <XAxis dataKey="jurisdiction" tick={{ fontSize: 12, fontFamily: 'DM Sans' }} />
                <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="p6" name="Pillar 6" fill="#1d4ed8" radius={[3, 3, 0, 0]} />
                <Bar dataKey="p7" name="Pillar 7" fill="#3b82f6" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Agent Status */}
        <Card>
          <CardHeader>
            <h2 className="font-display text-base font-semibold">Agent Status</h2>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {agents.map(a => (
                <li key={a.name} className="flex items-center justify-between text-sm font-ui">
                  <span className="text-[var(--color-text-secondary)]">{a.name}</span>
                  <span className={`flex items-center gap-1 text-xs font-mono ${a.status === 'running' ? 'text-info' : 'text-success'}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${a.status === 'running' ? 'bg-info animate-pulse' : 'bg-success'}`} />
                    {a.status}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Trade Corridors */}
        <Card>
          <CardHeader>
            <h2 className="font-display text-base font-semibold">Trade Corridor Risk</h2>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm font-ui">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-left text-xs text-[var(--color-text-tertiary)] uppercase tracking-wider">
                  <th className="pb-2">Corridor</th>
                  <th className="pb-2">P6 Score</th>
                  <th className="pb-2">P7 Score</th>
                  <th className="pb-2">Risk</th>
                </tr>
              </thead>
              <tbody>
                {corridors.map(c => (
                  <tr key={c.corridor} className="border-b border-[var(--color-border)] last:border-0">
                    <td className="py-2 font-mono text-xs">{c.corridor}</td>
                    <td className="py-2 font-mono text-xs">{(c.p6 * 100).toFixed(0)}</td>
                    <td className="py-2 font-mono text-xs">{(c.p7 * 100).toFixed(0)}</td>
                    <td className="py-2"><RiskBadge level={c.risk} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Alert Feed */}
        <Card>
          <CardHeader>
            <h2 className="font-display text-base font-semibold">Alert Feed</h2>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {alerts.map((a, i) => (
                <li key={i} className="flex flex-col gap-1 border-b border-[var(--color-border)] pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center gap-2">
                    <DeltaBadgeComp type={a.type} />
                    <span className="text-xs font-mono text-[var(--color-text-tertiary)]">{a.time}</span>
                  </div>
                  <p className="text-sm text-[var(--color-text-secondary)]">{a.msg}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
