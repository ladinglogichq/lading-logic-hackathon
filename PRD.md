# Product Requirements Document (PRD)
## Lading Logic — AI-Powered Digital Trade Compliance Platform

**Version:** 1.0
**Date:** 2026-04-23
**Stack:** React + Vite (Frontend) · Supabase (Backend) · LangGraph Multi-Agent System (AI Layer)

---

## 1. Problem Statement

Digital trade across APAC corridors faces systemic friction rooted in two UN ESCAP RDTII pillars:

- **Pillar 6** — Cross-border data policies: data transfer restrictions, localization mandates, conditional flow regimes
- **Pillar 7** — Domestic data protection & privacy: retention periods, consent obligations, breach notification rules

Existing systems are paper-first, centralized, and jurisdiction-blind. Lading Logic replaces this with a Web3-secured, AI-agent-driven compliance intelligence platform that monitors, predicts, and automates trade compliance decisions in real time.

---

## 2. Target Users

| User | Role | Primary Need |
|------|------|--------------|
| Trade Compliance Officer | Reviews cross-border data flows | Real-time risk scores + policy alerts |
| Legal Counsel | Interprets regulatory changes | Structured legal extractions + audit trail |
| Operations Manager | Manages shipments & documents | Automated document processing + customs |
| Finance Team | Handles payments & escrow | Conditional smart contract payments |
| Executive / CMO | Strategic oversight | Dashboard with RDTII scores + risk heatmaps |

---

## 3. Core Features

### 3.1 Multi-Agent Swarm (7 Agents via LangGraph)

| Agent | Responsibility |
|-------|---------------|
| **Compliance Agent** | Scrapes official portals (Kominfo, PDPC, HK e-Legislation), parses legal text via LLM, extracts structured JSON compliance objects |
| **Risk Agent** | Ingests RDTII scores (Pillar 6 & 7), applies rule-based logic to generate risk levels (LOW/MEDIUM/HIGH), triggers workflows |
| **Sanctions Agent** | Screens counterparties, vessels, UBOs against OpenSanctions / Motiva / Watchman APIs |
| **Documentation Agent** | Automates bill of lading, certificates, e-invoicing, HS code validation |
| **Customs Agent** | Handles customs declarations, tariff lookups, e-invoicing mandates |
| **Finance Agent** | Manages conditional escrow smart contracts (Solana), payment rail compliance |
| **Monitoring Agent** | Ingests IoT/AIS vessel data, oracle feeds (weather, sanctions, schedules), triggers anomaly detection |

### 3.2 Compliance Intelligence Layer

LLM-powered extraction of structured compliance objects per jurisdiction:

```json
{
  "jurisdiction": "Singapore",
  "pillar": "Pillar 6",
  "effective_date": "2026-01-01",
  "affected_data_type": ["personal data"],
  "transfer_restriction": "SCCs required",
  "transfer_mechanisms_allowed": ["SCCs", "adequacy decision"],
  "penalty": "SGD 1M max",
  "source_url": "https://..."
}
```

Pillar 7 additional fields: `data_retention_period`, `data_protection_officer_required`, `breach_notification_days`

Dynamic event tracking triggers:

| Event Type | Example | Triggered Action |
|---|---|---|
| Court ruling | Constitutional Court upholds PDP Law | Update risk score, generate alert |
| New law / amendment | HK publishes Section 33 commencement | Re-evaluate all HK transfers |
| Adequacy decision | EU grants adequacy to Singapore | Update transfer mechanism to "adequacy" |
| Enforcement action | HK fines bank for data breach | Increase HK risk score |

RDTII score-based trigger logic:
```
IF destination_country.Pillar6_score >= 0.7 AND data_type == "personal"
THEN risk_level = "HIGH", recommendation = "Use SCCs or obtain explicit user consent"
```

### 3.3 Sanctions Screening

| Phase | Tool | Rationale |
|-------|------|-----------|
| Prototype | OpenSanctions Direct API | Zero infra, free non-commercial |
| Scale | Motiva (Rust) | High-throughput, low-latency, Yente-compatible |
| Alternative | Watchman (Go) | All-in-one, auto-downloads lists, in-memory search |
| Plug-and-play | Apify Full Sanctions Screener | Pay-per-use, sub-second, no cold starts |

### 3.4 Blockchain Audit Trail (Solana)

- Every compliance decision, document change, and agent action hashed on-chain
- Immutable audit trail for forensics and regulatory review
- Smart contract escrow: payment released only when compliance conditions met
- Double-financing prevention via shared blockchain ledger

### 3.5 Risk & Anomaly Detection Dashboard

- RDTII Pillar 6 & 7 heatmaps by jurisdiction
- Real-time anomaly scores per trade corridor (e.g., HK → SG)
- Alert feed with NEW / UPDATED / ESCALATED classification badges

---

## 4. Frontend Specification (React + Vite)

### 4.1 Design System — "Paparan AI"

**Aesthetic Direction:** Institutional Authority — government-grade professionalism meets modern editorial design.

**Typography:**

| Purpose | Font | Usage |
|---------|------|-------|
| Display/Headings | Libre Baskerville | Page titles, document titles |
| Body | Source Serif 4 | Long-form content |
| UI Controls | DM Sans | Buttons, navigation, labels |
| Data/Code | DM Mono | Timestamps, tables, code |

**Color Palette:**

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary` | `#1d4ed8` | Primary buttons, active states |
| `--color-primary-light` | `#dbeafe` | Hover backgrounds |
| `--color-primary-dark` | `#1e40af` | Pressed states |
| `--color-success` | `#16a34a` | Unclassified / positive |
| `--color-warning` | `#d97706` | Confidential / attention |
| `--color-danger` | `#dc2626` | Secret / errors |
| `--color-info` | `#3b82f6` | Official / informational |

**Classification Badge System:**
```
[UNC] Unclassified  — Green  (#dcfce7 / #166534)
[OFF] Official      — Navy   (#dbeafe / #1e40af)
[CON] Confidential  — Amber  (#fef3c7 / #92400e)
[SEC] Secret        — Red    (#fee2e2 / #991b1b)
```

**Delta Badges:** `NEW` (green) · `UPDATED` (amber) · `ESCALATED` (red)

**Spacing:** 8px baseline grid — `xs`=4px, `sm`=8px, `md`=16px, `lg`=24px, `xl`=32px, `2xl`=48px

### 4.2 Pages & Views

| Route | Page | Description |
|-------|------|-------------|
| `/` | Dashboard | Risk heatmap, agent status, alert feed, RDTII scores |
| `/compliance` | Compliance Tracker | Jurisdiction policy cards, Pillar 6/7 status |
| `/sanctions` | Sanctions Screening | Counterparty screening interface, history |
| `/documents` | Document Management | Bill of lading, certificates, e-invoicing |
| `/trade-corridors` | Trade Corridors | Per-corridor risk analysis (HK↔SG, ID↔SG) |
| `/audit-trail` | Audit Trail | On-chain transaction log, Solana explorer links |
| `/settings` | Settings | Agent config, API keys, notification preferences |

### 4.3 Component Library

- **Cards:** `default`, `bordered`, `elevated`, `document`, `official`
- **Buttons:** `primary`, `secondary`, `outline`, `ghost`, `official`
- **Inputs:** label-above pattern, helper text, error states, required asterisk
- **Navigation:** collapsible sidebar + breadcrumbs
- **Icons:** Lucide React (24px, 2px stroke, inherit color)
- **Charts:** risk heatmaps, trend lines, compliance score gauges

### 4.4 UX Requirements

- Mobile-first, responsive at 375 / 768 / 1024 / 1440px
- Dark mode: class-based toggle (`<html class="dark">`), system preference respected, persisted
- WCAG 2.1 AA: 4.5:1 contrast minimum, keyboard navigation, ARIA labels, skip links
- Touch targets: minimum 44×44px
- Animations: 150–300ms micro-interactions, `prefers-reduced-motion` respected
- Print styles: clean document output, remove backgrounds, expand collapsed content

---

## 5. Backend Specification (Supabase)

### 5.1 Database Schema

| Table | Key Columns | Purpose |
|-------|-------------|---------|
| `jurisdictions` | `id`, `name`, `pillar6_score`, `pillar7_score`, `region` | Country metadata + RDTII scores |
| `compliance_policies` | `id`, `jurisdiction_id`, `pillar`, `effective_date`, `transfer_restriction`, `source_url` | Extracted compliance objects |
| `compliance_events` | `id`, `jurisdiction_id`, `event_type`, `description`, `detected_at` | Court rulings, amendments, adequacy decisions |
| `risk_assessments` | `id`, `corridor_id`, `risk_level`, `recommendation`, `created_at` | Per-corridor risk scores |
| `sanctions_checks` | `id`, `entity_name`, `match_score`, `lists_matched`, `checked_at` | Screening results |
| `documents` | `id`, `type`, `status`, `classification_level`, `storage_path` | Trade documents |
| `audit_log` | `id`, `agent`, `action`, `decision`, `solana_tx_hash`, `created_at` | Immutable agent action log |
| `trade_corridors` | `id`, `source_jurisdiction`, `destination_jurisdiction`, `risk_level` | Active trade corridors |
| `agent_runs` | `id`, `agent_name`, `status`, `input`, `output`, `started_at`, `ended_at` | LangGraph execution logs |

### 5.2 Supabase Features

| Feature | Usage |
|---------|-------|
| **Auth + RLS** | Row-level security per role (compliance, legal, ops, finance, exec) |
| **Realtime** | Live alert feed, agent status updates, risk score changes |
| **Storage** | Document uploads (bills of lading, certificates, legal texts) |
| **Edge Functions** | Webhook receivers for agent outputs, Solana tx confirmations |
| **PostgREST** | REST API consumed by React frontend |

---

## 6. Agent Architecture (LangGraph)

```
┌─────────────────────────────────────────────────────┐
│                  Orchestrator Node                  │
│         (routes tasks to specialized agents)        │
└──────────┬──────────────────────────────────────────┘
           │
    ┌──────┴──────────────────────────────┐
    ▼             ▼            ▼          ▼
Compliance     Risk       Sanctions  Documentation
  Agent        Agent        Agent       Agent
    │             │              │          │
    └─────────────┴──────────────┴──────────┘
                          │
                   ┌──────┴──────┐
                   ▼             ▼
               Finance       Monitoring
                Agent          Agent
                   │               │
              Solana Smart     IoT/AIS
               Contracts        Feeds
```

| Component | Technology |
|-----------|-----------|
| Agent framework | LangGraph (stateful, checkpointed) |
| State persistence | LangGraph checkpoints → Supabase `agent_runs` |
| Scraping | BeautifulSoup + Scrapy (static); RSS feeds; Apify (pre-built) |
| LLM | GPT-4o (accuracy) / Llama 3 8B fine-tuned (scale) |
| Vector store | Pinecone or Weaviate (semantic search over compliance docs) |
| Trigger engine | Rule-based Python + Supabase Realtime event streaming |
| Audit hashing | Solana (every agent decision hashed on-chain) |

---

## 7. Security & Compliance

- **Decentralization:** No single point of failure; distributed blockchain nodes
- **Immutability:** Every change permanently recorded on Solana; cannot be altered
- **Zero-trust:** Counterparty verification via DID + cryptography
- **Smart contract escrow:** Payment locked until compliance conditions met
- **Double-financing prevention:** Shared ledger prevents duplicate invoice collateral
- **Data agreements:** DPAs with all third-party providers (GDPR Art. 28)
- **Standards:** ISO 27001 / SOC 2 aligned; ISO 37301 governance framework
- **Export controls:** Sanctions screening before every transaction

---

## 8. Jurisdictions in Scope (Phase 1)

| Jurisdiction | Pillar 6 Source | Pillar 7 Source |
|---|---|---|
| Indonesia | PDP Law Art. 55–58 | PDP Law (retention, consent, breach notification) |
| Singapore | PDPA transfer limit obligation, adequacy decisions | PDPA data protection provisions, Do Not Call |
| Hong Kong | PDPO Cap. 486 Section 33 (pending commencement) | PDPO data user obligations, DPPs |
| Regional | APEC CBPR, ASEAN DEFA, RCEP digital trade chapter | APEC Privacy Framework, OECD Guidelines |

---

## 9. Success Metrics

| Metric | Target |
|--------|--------|
| Compliance policy update latency | < 24 hours from official publication |
| Sanctions screening response time | < 500ms per check |
| Risk score alignment vs. RDTII baseline | ≥ 85% |
| Audit trail completeness | 100% of agent decisions hashed on-chain |
| WCAG 2.1 AA compliance | 100% of UI components |
| Dashboard load time | < 2s on 4G |

---

## 10. Out of Scope (Phase 1)

- Tax/VAT e-invoicing compliance engine (trade facilitation, not Pillar 6/7 — Phase 2)
- Full KYC platform (Cascade AML — Phase 2 consideration)
- Non-APAC jurisdictions
- Mobile native apps (web-responsive only)
