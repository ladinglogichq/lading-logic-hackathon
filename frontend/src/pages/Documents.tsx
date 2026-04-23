import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/Card'
import { ClassificationBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { FileText, Upload } from 'lucide-react'

const docs = [
  { name: 'Bill of Lading — MV Pacific Star', type: 'Bill of Lading', status: 'Verified', classification: 'official' as const },
  { name: 'Certificate of Origin — Batch #4421', type: 'Certificate', status: 'Pending', classification: 'unclassified' as const },
  { name: 'Letter of Credit — HSBC SG', type: 'Letter of Credit', status: 'Verified', classification: 'confidential' as const },
  { name: 'E-Invoice — INV-2026-0042', type: 'E-Invoice', status: 'Draft', classification: 'unclassified' as const },
]

export default function Documents() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">Document Management</h1>
        <Button variant="primary" size="sm">
          <Upload size={14} /> Upload Document
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {docs.map((d, i) => (
          <Card key={i} variant="document">
            <CardHeader>
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-[var(--color-text-tertiary)]" />
                <ClassificationBadge level={d.classification} />
              </div>
              <span className={`text-xs font-mono font-semibold ${d.status === 'Verified' ? 'text-success' : d.status === 'Pending' ? 'text-warning' : 'text-[var(--color-text-tertiary)]'}`}>
                {d.status}
              </span>
            </CardHeader>
            <CardContent>
              <h2 className="font-display text-sm font-semibold text-[var(--color-text-primary)]">{d.name}</h2>
              <p className="mt-1 text-xs text-[var(--color-text-tertiary)]">{d.type}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm">View</Button>
              <Button variant="ghost" size="sm">Download</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
