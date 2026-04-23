# Lading Logic

AI-powered digital trade compliance platform for APAC corridors. Monitors UN ESCAP RDTII Pillar 6 (cross-border data policies) and Pillar 7 (domestic data protection) in real time.

## Stack

- **Frontend:** React + Vite + TypeScript + Tailwind CSS
- **Backend:** Supabase (Postgres, Auth, Realtime, Storage, Edge Functions)
- **Agents:** Python + LangGraph (7-agent swarm)
- **Blockchain:** Solana (immutable audit trail + smart contract escrow)

## Structure

```
├── frontend/          # React + Vite app
├── agents/            # LangGraph agent pipeline
├── supabase/
│   └── migrations/    # SQL schema migrations
└── PRD.md             # Product Requirements Document
```

## Quick Start

### Frontend
```bash
cd frontend
cp .env.example .env   # fill in Supabase credentials
npm install
npm run dev
```

### Agents
```bash
cd agents
cp .env.example .env   # fill in credentials
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python orchestrator.py
```

### Database
Run `supabase/migrations/001_initial_schema.sql` in your Supabase SQL Editor.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Dashboard — risk heatmap, agent status, alert feed |
| `/compliance` | Pillar 6 & 7 policy tracker by jurisdiction |
| `/sanctions` | Entity screening against OpenSanctions |
| `/documents` | Bill of lading, certificates, e-invoicing |
| `/trade-corridors` | Per-corridor risk analysis with radar charts |
| `/audit-trail` | On-chain decision log with Solana tx hashes |
| `/settings` | API keys, agent config, notifications |

## Agents

| Agent | Role |
|-------|------|
| Compliance Agent | Scrapes portals, extracts structured compliance JSON via LLM |
| Risk Agent | RDTII score-based risk assessment per corridor |
| Sanctions Agent | OpenSanctions API screening |
| Documentation Agent | Bill of lading, HS code validation *(stub)* |
| Customs Agent | Customs declarations, tariff lookups *(stub)* |
| Finance Agent | Solana escrow smart contracts *(stub)* |
| Monitoring Agent | IoT/AIS vessel feeds, anomaly detection *(stub)* |
