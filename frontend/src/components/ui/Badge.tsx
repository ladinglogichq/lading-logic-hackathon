import type { ClassificationLevel, RiskLevel, DeltaBadge } from '@/types'

const classificationStyles: Record<ClassificationLevel, string> = {
  unclassified: 'bg-[#dcfce7] text-[#166534]',
  official: 'bg-[#dbeafe] text-[#1e40af]',
  confidential: 'bg-[#fef3c7] text-[#92400e]',
  secret: 'bg-[#fee2e2] text-[#991b1b]',
}

const classificationLabels: Record<ClassificationLevel, string> = {
  unclassified: 'UNC',
  official: 'OFF',
  confidential: 'CON',
  secret: 'SEC',
}

export function ClassificationBadge({ level }: { level: ClassificationLevel }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-semibold uppercase tracking-wider ${classificationStyles[level]}`}>
      <span>{classificationLabels[level]}</span>
      <span className="font-normal capitalize">{level}</span>
    </span>
  )
}

const riskStyles: Record<RiskLevel, string> = {
  LOW: 'bg-[#dcfce7] text-[#166534]',
  MEDIUM: 'bg-[#fef3c7] text-[#92400e]',
  HIGH: 'bg-[#fee2e2] text-[#991b1b]',
}

export function RiskBadge({ level }: { level: RiskLevel }) {
  return (
    <span className={`inline-flex px-2 py-0.5 rounded text-xs font-mono font-semibold ${riskStyles[level]}`}>
      {level}
    </span>
  )
}

const deltaStyles: Record<DeltaBadge, string> = {
  NEW: 'bg-[#dcfce7] text-[#166534]',
  UPDATED: 'bg-[#fef3c7] text-[#92400e]',
  ESCALATED: 'bg-[#fee2e2] text-[#991b1b]',
}

export function DeltaBadgeComp({ type }: { type: DeltaBadge }) {
  return (
    <span className={`inline-flex px-2 py-0.5 rounded text-xs font-mono font-semibold ${deltaStyles[type]}`}>
      {type}
    </span>
  )
}
