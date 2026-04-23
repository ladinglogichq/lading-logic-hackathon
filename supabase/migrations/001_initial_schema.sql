-- Lading Logic: Supabase Schema Migration
-- Run in Supabase SQL Editor

create table jurisdictions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  region text not null,
  pillar6_score numeric(4,2) not null check (pillar6_score between 0 and 1),
  pillar7_score numeric(4,2) not null check (pillar7_score between 0 and 1),
  created_at timestamptz default now()
);

create table compliance_policies (
  id uuid primary key default gen_random_uuid(),
  jurisdiction_id uuid references jurisdictions(id) on delete cascade,
  pillar text not null check (pillar in ('Pillar 6', 'Pillar 7')),
  effective_date text,
  affected_data_type text[],
  transfer_restriction text,
  transfer_mechanisms_allowed text[],
  localization_requirement boolean default false,
  consent_required boolean default false,
  penalty text,
  data_retention_period text,
  dpo_required boolean,
  breach_notification_days integer,
  source_url text,
  created_at timestamptz default now()
);

create table compliance_events (
  id uuid primary key default gen_random_uuid(),
  jurisdiction_id uuid references jurisdictions(id) on delete cascade,
  event_type text not null check (event_type in ('court_ruling', 'amendment', 'adequacy_decision', 'enforcement')),
  description text not null,
  detected_at timestamptz default now()
);

create table trade_corridors (
  id uuid primary key default gen_random_uuid(),
  source_jurisdiction text not null,
  destination_jurisdiction text not null,
  risk_level text not null check (risk_level in ('LOW', 'MEDIUM', 'HIGH')),
  created_at timestamptz default now()
);

create table risk_assessments (
  id uuid primary key default gen_random_uuid(),
  corridor_id uuid references trade_corridors(id) on delete cascade,
  risk_level text not null check (risk_level in ('LOW', 'MEDIUM', 'HIGH')),
  recommendation text,
  created_at timestamptz default now()
);

create table sanctions_checks (
  id uuid primary key default gen_random_uuid(),
  entity_name text not null,
  match_score numeric(4,2),
  lists_matched text[],
  raw_response jsonb,
  checked_at timestamptz default now()
);

create table documents (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null,
  status text not null default 'Draft',
  classification_level text not null check (classification_level in ('unclassified', 'official', 'confidential', 'secret')),
  storage_path text,
  created_at timestamptz default now()
);

create table audit_log (
  id uuid primary key default gen_random_uuid(),
  agent text not null,
  action text not null,
  decision text,
  input_data jsonb,
  output_data jsonb,
  solana_tx_hash text,
  created_at timestamptz default now()
);

create table agent_runs (
  id uuid primary key default gen_random_uuid(),
  agent_name text not null,
  status text not null check (status in ('running', 'completed', 'failed')),
  input jsonb,
  output jsonb,
  started_at timestamptz default now(),
  ended_at timestamptz
);

-- Seed jurisdictions
insert into jurisdictions (name, region, pillar6_score, pillar7_score) values
  ('Indonesia', 'APAC', 0.82, 0.71),
  ('Singapore', 'APAC', 0.21, 0.18),
  ('Hong Kong', 'APAC', 0.35, 0.29);

-- Seed trade corridors
insert into trade_corridors (source_jurisdiction, destination_jurisdiction, risk_level) values
  ('Indonesia', 'Singapore', 'HIGH'),
  ('Hong Kong', 'Singapore', 'LOW'),
  ('Singapore', 'Australia', 'MEDIUM'),
  ('Indonesia', 'Hong Kong', 'MEDIUM');

-- Enable Realtime on key tables
alter publication supabase_realtime add table compliance_events;
alter publication supabase_realtime add table risk_assessments;
alter publication supabase_realtime add table agent_runs;
alter publication supabase_realtime add table audit_log;

-- Row Level Security
alter table jurisdictions enable row level security;
alter table compliance_policies enable row level security;
alter table compliance_events enable row level security;
alter table trade_corridors enable row level security;
alter table risk_assessments enable row level security;
alter table sanctions_checks enable row level security;
alter table documents enable row level security;
alter table audit_log enable row level security;
alter table agent_runs enable row level security;

-- Allow authenticated users to read all tables
create policy "Authenticated read" on jurisdictions for select using (auth.role() = 'authenticated');
create policy "Authenticated read" on compliance_policies for select using (auth.role() = 'authenticated');
create policy "Authenticated read" on compliance_events for select using (auth.role() = 'authenticated');
create policy "Authenticated read" on trade_corridors for select using (auth.role() = 'authenticated');
create policy "Authenticated read" on risk_assessments for select using (auth.role() = 'authenticated');
create policy "Authenticated read" on sanctions_checks for select using (auth.role() = 'authenticated');
create policy "Authenticated read" on documents for select using (auth.role() = 'authenticated');
create policy "Authenticated read" on audit_log for select using (auth.role() = 'authenticated');
create policy "Authenticated read" on agent_runs for select using (auth.role() = 'authenticated');
