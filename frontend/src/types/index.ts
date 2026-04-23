export type ClassificationLevel = 'unclassified' | 'official' | 'confidential' | 'secret'
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH'
export type DeltaBadge = 'NEW' | 'UPDATED' | 'ESCALATED'
export type Pillar = 'Pillar 6' | 'Pillar 7'

export interface Jurisdiction {
  id: string
  name: string
  pillar6_score: number
  pillar7_score: number
  region: string
}

export interface CompliancePolicy {
  id: string
  jurisdiction_id: string
  pillar: Pillar
  effective_date: string
  affected_data_type: string[]
  transfer_restriction: string
  transfer_mechanisms_allowed: string[]
  penalty: string
  source_url: string
}

export interface ComplianceEvent {
  id: string
  jurisdiction_id: string
  event_type: 'court_ruling' | 'amendment' | 'adequacy_decision' | 'enforcement'
  description: string
  detected_at: string
}

export interface RiskAssessment {
  id: string
  corridor_id: string
  risk_level: RiskLevel
  recommendation: string
  created_at: string
}

export interface SanctionsCheck {
  id: string
  entity_name: string
  match_score: number
  lists_matched: string[]
  checked_at: string
}

export interface Document {
  id: string
  type: string
  status: string
  classification_level: ClassificationLevel
  storage_path: string
}

export interface AuditLog {
  id: string
  agent: string
  action: string
  decision: string
  solana_tx_hash: string
  created_at: string
}

export interface TradeCorridor {
  id: string
  source_jurisdiction: string
  destination_jurisdiction: string
  risk_level: RiskLevel
}

export interface AgentRun {
  id: string
  agent_name: string
  status: 'running' | 'completed' | 'failed'
  input: any
  output: any
  started_at: string
  ended_at: string | null
}
