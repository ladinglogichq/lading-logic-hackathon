# Product Requirements Document (PRD)
## Lading Logic — AI-Powered Digital Trade Compliance Platform

Version: 1.0
Date: 2026-04-23
Stack: React + Vite (Frontend) · Supabase (Backend) · LangGraph Multi-Agent System (AI
Layer)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## 1. Problem Statement

Digital trade across APAC corridors faces systemic friction rooted in two UN ESCAP 
RDTII pillars:

- **Pillar 6** — Cross-border data policies: data transfer restrictions, localization 
mandates, conditional flow regimes
- **Pillar 7** — Domestic data protection & privacy: retention periods, consent 
obligations, breach notification rules

Existing systems are paper-first, centralized, and jurisdiction-blind. Lading Logic 
replaces this with a Web3-secured, AI-agent-driven compliance intelligence platform 
that monitors, predicts, and automates trade compliance decisions in real time.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## 2. Target Users

| User | Role | Primary Need |
|------|------|--------------|
| Trade Compliance Officer | Reviews cross-border data flows | Real-time risk scores +
policy alerts |
| Legal Counsel | Interprets regulatory changes | Structured legal extractions + audit
trail |
| Operations Manager | Manages shipments & documents | Automated document processing +
customs |
| Finance Team | Handles payments & escrow | Conditional smart contract payments |
| Executive / CMO | Strategic oversight | Dashboard with RDTII scores + risk heatmaps 
|

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## 3. Core Features

### 3.1 Multi-Agent Swarm (7 Agents via LangGraph)

| Agent | Responsibility |
|-------|---------------|
| Compliance Agent | Continuously scrapes official portals (Kominfo, PDPC, HK e-
Legislation), parses legal text via LLM, extracts structured JSON compliance objects |
| Risk Agent | Ingests RDTII scores (Pillar 6 & 7), applies rule-based logic to 
generate risk levels (LOW/MEDIUM/HIGH), triggers workflows |
| Sanctions Agent | Screens counterparties, vessels, UBOs against OpenSanctions / 
Motiva / Watchman APIs |
| Documentation Agent | Automates bill of lading, certificates, e-invoicing, HS code 
validation |
| Customs Agent | Handles customs declarations, tariff lookups, e-invoicing mandates |
| Finance Agent | Manages conditional escrow smart contracts (Solana), payment rail 
compliance |
| Monitoring Agent | Ingests IoT/AIS vessel data, oracle feeds (weather, sanctions, 
schedules), triggers anomaly detection |

### 3.2 Compliance Intelligence Layer

- LLM-powered extraction of structured compliance objects per jurisdiction:
 
json
  {
    "jurisdiction": "Singapore",
    "pillar": "Pillar 6",
    "effective_date": "2026-01-01",
    "affected_data_type": ["personal data"],
    "transfer_restriction": "SCCs required",
    "transfer_mechanisms_allowed": ["SCCs", "adequacy decision"],
    "penalty": "SGD 1M max"
  }
  

- Dynamic event tracking: court rulings, law amendments, adequacy decisions, 
enforcement actions
- RDTII score-based trigger logic: 
IF Pillar6_score >= 0.7 AND data_type == "personal" THEN risk_level = HIGH

### 3.3 Sanctions Screening

- Prototype phase: OpenSanctions Direct API
- Scale phase: Motiva (Rust, high-throughput) or Watchman (Go, all-in-one)
- Plug-and-play option: Apify Full Sanctions Screener

### 3.4 Blockchain Audit Trail (Solana)

- Every compliance decision, document change, and agent action hashed on-chain
- Immutable audit trail for forensics and regulatory review
- Smart contract escrow: payment released only when compliance conditions met

### 3.5 Risk & Anomaly Detection Dashboard

- RDTII Pillar 6 & 7 heatmaps by jurisdiction
- Real-time anomaly scores per trade corridor (e.g., HK → SG)
- Alert feed: NEW / UPDATED / ESCALATED classification badges

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## 4. Frontend Specification (React + Vite)

### 4.1 Design System — "Paparan AI" (from DESIGN_GUIDELINES.md)

Aesthetic Direction: Institutional Authority — government-grade professionalism meets 
modern editorial design. Think official document repository: authoritative, 
trustworthy, deliberate.

Typography:
- Display/Headings: Libre Baskerville (serif — authority)
- Body: Source Serif 4 (serif — document-like)
- UI Controls: DM Sans (sans-serif — readability)
- Data/Code: DM Mono (monospace — precision)

Color Palette:
- Primary: #1d4ed8 (Navy Blue — trust)
- Accent: Gold (sparingly — official designations)
- Success/Unclassified: #16a34a
- Warning/Confidential: #d97706
- Danger/Secret: #dc2626
- Info/Official: #3b82f6

Classification Badge System:
[UNC] Unclassified  — Green
[OFF] Official      — Navy Blue
[CON] Confidential  — Amber
[SEC] Secret        — Red


Delta Badges: NEW (green) · UPDATED (amber) · ESCALATED (red)

### 4.2 Pages & Views

| Page | Description |
|------|-------------|
| / Dashboard | Risk heatmap, agent status, alert feed, RDTII scores |
| /compliance | Jurisdiction compliance tracker, Pillar 6/7 policy cards |
| /sanctions | Counterparty screening interface, screening history |
| /documents | Document management, bill of lading, e-invoicing |
| /trade-corridors | Per-corridor risk analysis (e.g., HK↔SG, ID↔SG) |
| /audit-trail | On-chain transaction log, Solana explorer links |
| /settings | Agent configuration, API keys, notification preferences |

### 4.3 Component Library

- Card variants: default, bordered, elevated, document, official
- Button variants: primary, secondary, outline, ghost, official
- Inputs: label-above pattern, helper text, error states
- Navigation: collapsible sidebar + breadcrumbs
- Icons: Lucide React (consistent 24px, 2px stroke)
- Charts: risk heatmaps, trend lines, compliance score gauges

### 4.4 UX Requirements

- Mobile-first, responsive at 375 / 768 / 1024 / 1440px
- Dark mode: class-based toggle, system preference respected, persisted
- WCAG 2.1 AA: 4.5:1 contrast, keyboard nav, ARIA labels, skip links
- Touch targets: minimum 44×44px
- Animations: 150–300ms micro-interactions, prefers-reduced-motion respected
- Print styles: clean document output for policy reports

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## 5. Backend Specification (Supabase)

### 5.1 Database Schema (Key Tables)

| Table | Purpose |
|-------|---------|
| jurisdictions | Country/region metadata, RDTII Pillar 6 & 7 scores |
| compliance_policies | Extracted compliance JSON objects per jurisdiction |
| compliance_events | Court rulings, amendments, adequacy decisions |
| risk_assessments | Per-corridor risk scores, triggered recommendations |
| sanctions_checks | Screening results, entity names, match scores |
| documents | Trade documents, status, classification level |
| audit_log | All agent actions, decisions, Solana tx hashes |
| trade_corridors | Source/destination pairs, active risk level |
| agent_runs | LangGraph agent execution logs, status, outputs |

### 5.2 Supabase Features Used

- **Auth:** Row-level security per user role (compliance officer, legal, ops, finance,
exec)
- **Realtime:** Live updates for alert feed, agent status, risk score changes
- **Storage:** Document uploads (bills of lading, certificates, legal texts)
- **Edge Functions:** Webhook receivers for agent outputs, Solana tx confirmations
- **PostgREST:** REST API consumed by React frontend

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## 6. Agent Architecture (LangGraph)

┌─────────────────────────────────────────────────────┐
│                  Orchestrator Node                  │
│         (routes tasks to specialized agents)        │
└──────────┬──────────────────────────────────────────┘
           │
    ┌──────┴──────┐
    ▼             ▼
Compliance     Risk          Sanctions     Documentation
  Agent        Agent           Agent          Agent
    │             │               │               │
    └─────────────┴───────────────┴───────────────┘
                          │
                   ┌──────┴──────┐
                   ▼             ▼
               Finance       Monitoring
                Agent          Agent
                   │
              Solana Smart
               Contracts


State persistence: LangGraph checkpointing → Supabase agent_runs table
Scraping: BeautifulSoup + Scrapy for static portals; RSS feeds; Apify for pre-built 
scrapers
LLM: GPT-4o for legal text extraction accuracy (fine-tuned Llama 3 8B for scale)
Vector store: Pinecone/Weaviate for semantic search over extracted compliance docs
Trigger engine: Rule-based Python logic + Supabase Realtime event streaming

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## 7. Security & Compliance

- Web3 decentralization: no single point of failure
- Immutable on-chain audit trail (Solana)
- Zero-trust counterparty verification via DID + on-chain history
- Smart contract escrow: automated dispute resolution
- Double-financing prevention via shared blockchain ledger
- DPAs with all third-party providers (GDPR Art. 28 compliant)
- ISO 27001 / SOC 2 aligned infrastructure
- Export control & sanctions screening before every transaction

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## 8. Jurisdictions in Scope (Phase 1)

| Jurisdiction | Pillar 6 Source | Pillar 7 Source |
|---|---|---|
| Indonesia | PDP Law Art. 55–58 | PDP Law (retention, consent, breach) |
| Singapore | PDPA transfer limit obligation | PDPA data protection provisions |
| Hong Kong | PDPO Cap. 486 Section 33 | PDPO data user obligations |
| Regional | APEC CBPR, ASEAN DEFA, RCEP | APEC Privacy Framework |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## 9. Success Metrics

| Metric | Target |
|--------|--------|
| Compliance policy update latency | < 24 hours from official publication |
| Sanctions screening response time | < 500ms per check |
| Risk score accuracy vs. RDTII baseline | ≥ 85% alignment |
| Audit trail completeness | 100% of agent decisions hashed on-chain |
| WCAG 2.1 AA compliance | 100% of UI components |
| Dashboard load time | < 2s on 4G |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


## 10. Out of Scope (Phase 1)

- Tax/VAT e-invoicing compliance engine (trade facilitation, not Pillar 6/7)
- Full KYC platform (Cascade AML — Phase 2 consideration)
- Non-APAC jurisdictions
- Mobile native apps (web-responsive only)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━