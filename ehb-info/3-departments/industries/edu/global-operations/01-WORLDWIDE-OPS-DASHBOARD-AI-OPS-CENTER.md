# EDU Global Operations 01 · Worldwide Operations Dashboard + AI Operations Center

> **Phase:** F.12 · EDU Global Operations Center
> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Authority:** Founder Muhammad Rafi · "Worldwide Operations Dashboard + AI Operations Center"
> **Scope:** ONE PACKET · TWO modules — (1) Worldwide Operations Dashboard, (2) AI Operations Center
> **NOT:** STL Intelligence Center · Governance Command · Infrastructure Ops · Franchise Ops · Rollout Ops · Incident Command · Global Analytics · Emergency Ops · Executive Command (those are F.12.2-F.12.10)

---

## 0. Founder Lock (immutable)

```
GLOBAL EDUCATION AI
MUST BE
CENTRALLY GOVERNED
BUT REGIONALLY INTELLIGENT.
```

**Five non-negotiable rules:**
1. ONE centralized AI Core (NOT regional AI clones)
2. Governance-first (DMO control extends globally · regional officers report to global)
3. Multilingual EN/UR Phase 1 · Arabic Phase 3 · all metrics support locale
4. Full audit visibility (no regional dark zones)
5. STL restrictions enforced globally (region cannot bypass quality gates)

**Anti-goals (forbidden):**
- ❌ Decentralized governance (each country running its own AI policy)
- ❌ Isolated regional operations (no cross-region visibility)
- ❌ Bypassed AI oversight ("region too small to matter" reasoning)
- ❌ Fragmented intelligence (data silos per country/region)
- ❌ Reactive-only operations (no predictive/early-warning capability)

---

## 1. Scope & Boundaries

### 1.1 IN SCOPE (this canonical)
- **Module A · Worldwide Operations Dashboard** — single command surface for global ops leadership
- **Module B · AI Operations Center** — quality · hallucination · routing · multilingual · degradation · rollback control

### 1.2 OUT OF SCOPE (separate canonicals · later F.12.x)
- F.12.2 Regional Operations Control
- F.12.3 STL Intelligence Center
- F.12.4 Governance Command Center
- F.12.5 Infrastructure Operations
- F.12.6 Franchise Operations
- F.12.7 Rollout Operations
- F.12.8 Incident Command Systems
- F.12.9 Global Analytics
- F.12.10 Emergency Operations
- F.12.11 Executive Command Systems

### 1.3 ONE-PACKET RULE
Per founder governance: this canonical only covers Modules A + B (paired because Worldwide Dashboard surfaces AI Ops KPIs). Other 10 modules will follow as separate phases.

---

## 2. Persona & Access Matrix

| Persona | Role Code | Dashboard Access | AI Ops Access | Action Authority |
|---|---|---|---|---|
| Global Ops Lead | `GOC_LEAD` | Full · all regions | Full · all models | Stop AI · pause region |
| Regional Ops Officer | `RO_PK`, `RO_AE`, ... | Own region only | Read · own region routes | Pause own region |
| AI Operations Engineer | `AI_OPS` | Read all | Full · model routing · cache config | Hot-swap model · rollback |
| AI Quality Reviewer | `AI_QC` | Read all | Quality + Hallucination only | Flag content · escalate |
| DMO Officer Global | `DMO_GLOBAL` | Read all + governance overlay | Read all | Order pause via governance ticket |
| Founder | `FOUNDER` | Read all | Read all | Override anything |
| Auditor External | `AUDIT_EXT` | Read frozen snapshot | Read frozen snapshot | None (read-only) |

**Cross-reference:** PSS L8+ required for all GOC roles · CRB role-specific cert (`crb_ai_ops`, `crb_dmo_global`) · DMO governance approval for activation.

---

## 3. Module A · Worldwide Operations Dashboard

### 3.1 Top-level layout

```
┌────────────────────────────────────────────────────────────────────┐
│ EHB GOC · Worldwide Operations  [🌐 Global ▾] [🕐 Live] [👤 Lead] │
├────────────────────────────────────────────────────────────────────┤
│  ┌─ Health Strip (live · 3-second refresh) ───────────────────┐   │
│  │ 🟢 PK · 🟢 AE · 🟡 SA · ⚪ KSA-prep · ⚪ UK-prep         │   │
│  │ AI Quality 91% · Hallucination 1.2% · Avg Latency 740ms   │   │
│  │ Active Sessions 142,847 · STL p50 = 56 · Incidents 0      │   │
│  └────────────────────────────────────────────────────────────┘   │
│                                                                    │
│  ┌─ World Map (heat overlay) ──────────────┐ ┌─ Live Stream ───┐  │
│  │   [vector world map]                    │ │ 19:42 PK 5-A   │  │
│  │   PK ▓▓▓▓▓ (active)                     │ │   STL +2 evt    │  │
│  │   AE ▓▓▓ (warming)                      │ │ 19:42 AE 9-B   │  │
│  │   Heat = STL momentum + AI quality      │ │   AI quality dip│  │
│  │   Click country → drill                 │ │ 19:43 PK 7-C   │  │
│  └─────────────────────────────────────────┘ └─────────────────┘  │
│                                                                    │
│  ┌─ Operational KPI Tiles (4-col · refresh 30s) ───────────────┐  │
│  │ AI Quality   │ STL Movement │ Franchise   │ Governance      │  │
│  │ 91% · ↑0.3%  │ +247 today   │ 132 active  │ 3 open tix      │  │
│  │ [drill]      │ [drill]      │ [drill]     │ [drill]         │  │
│  ├──────────────┼──────────────┼─────────────┼─────────────────┤  │
│  │ Infra Health │ Active Users │ AI Cost/day │ Multilingual mix│  │
│  │ p99 740ms    │ 142K live    │ $4,210      │ 71% UR / 29% EN │  │
│  └──────────────┴──────────────┴─────────────┴─────────────────┘  │
│                                                                    │
│  ┌─ Alert Inbox (severity-sorted · persistent) ──────────────────┐│
│  │ 🟡 PK · LHR · AI quality dip subject=Math · 12 min            ││
│  │ 🟢 AE · DXB · STL momentum +14% · 4 min                       ││
│  │ ⚪ Info · Rollout F.6 stage 3 → 5/5 KPI hold day 22/30        ││
│  └────────────────────────────────────────────────────────────────┘│
└────────────────────────────────────────────────────────────────────┘
```

### 3.2 Refresh cadence
- Health strip → 3s WebSocket push
- KPI tiles → 30s polling fallback
- World map heat → 60s aggregate
- Live stream → push (filtered by region role)
- Alert inbox → push (severity-routed)

### 3.3 Drill-in pattern
- **Country click** → side drawer with country sheet (institutions count · STL distribution · AI quality regional · governance tickets)
- **Tile click** → full module open (e.g., AI Quality opens AI Ops Center filtered)
- **Live event click** → event detail with audit trail link

### 3.4 Heatmap dimensions

| Layer | Color signal | Source |
|---|---|---|
| STL momentum | green = rising · red = falling | F.8 Executive KPI feed |
| AI quality | green ≥90% · amber 80-90% · red <80% | F.7 AI Quality loop |
| Hallucination rate | inverse — red high · green low | F.7 |
| Active sessions density | brightness | F.10 cache layer |
| Governance load | red = many open tickets | DMO feed |

User can toggle which layer is active (radio).

### 3.5 Filters & saved views
- Region · Country · Time range (live · 1h · 24h · 7d · 30d)
- Persona-saved views (e.g., GOC_LEAD has "Morning Brief" preset)
- Localization: dashboard chrome EN+UR Phase 1 · Arabic Phase 3
- All exports include audit hash · timestamp · operator ID

---

## 4. Module B · AI Operations Center

### 4.1 Section structure

```
AI Operations Center
├── Quality Pulse           — live AI quality KPIs
├── Hallucination Lab       — flagged content · trends · model breakdown
├── Routing Analytics       — model mix (4o-mini · 4o · 4) · region · cost
├── Multilingual Health     — per-language quality · drift detection
├── Degradation Alerts      — early-warning rules · auto-pause triggers
└── Rollback Control        — model version · prompt version · cache flush
```

### 4.2 Quality Pulse panel

| Metric | Target | Source | Alert threshold |
|---|---|---|---|
| AI quality score (rubric-weighted) | ≥90% | F.7 feedback loop | <85% → 🟡 · <80% → 🔴 |
| Hallucination rate | <2% | F.7 detector | >3% → 🟡 · >5% → 🔴 |
| Response latency p95 | <1500ms | F.10 telemetry | >2000ms → 🟡 · >3000ms → 🔴 |
| User satisfaction (👍/👎) | ≥80% positive | Feedback API | <75% → 🟡 |
| Stale cache rate | <10% | Redis stats | >20% → 🟡 |

### 4.3 Hallucination Lab

```
┌─ Hallucination Lab ─────────────────────────────────────────────┐
│ Today: 1,247 flags · auto-resolved 982 · pending review 265     │
│                                                                 │
│ Top flagged subjects:                                           │
│ 1. Pakistan Studies G9    [127 flags]  [open queue →]          │
│ 2. Math G7 word problems  [ 89 flags]  [open queue →]          │
│ 3. Islamiat G6            [ 41 flags]  [open queue →]          │
│                                                                 │
│ Model breakdown:                                                │
│   GPT-4o-mini:  1.4% rate (highest · expected · 80% volume)    │
│   GPT-4o:       0.6% rate                                       │
│   GPT-4:        0.2% rate                                       │
│                                                                 │
│ [Trigger retrain queue] [Export to QA] [Quarantine prompt v]   │
└─────────────────────────────────────────────────────────────────┘
```

**Workflow:** flagged item → auto-classifier → if confident → auto-fix prompt v · else → human queue (AI_QC role) → resolve · escalate · or quarantine.

### 4.4 Routing Analytics

Visualizes Phase F.10 multi-model routing in production:

```
Routing Mix Today (1.2M queries):
  GPT-4o-mini  ████████████████████ 79.1%   (target 80%)
  GPT-4o       ███▌                  15.6%   (target 15%)
  GPT-4        █▏                     5.3%   (target  5%)

Cost: $14,820 / $15,000 daily budget = 98.8% utilization · 🟢 on-target

Per-region routing:
  PK: 4o-mini 82% · 4o 14% · 4 4%
  AE: 4o-mini 76% · 4o 18% · 4 6%

Anomalies:
  🟡 AE seeing higher 4o-mini fallback to 4o (expected ~14%, actual 18%)
     Likely cause: bilingual UR↔EN context switching · investigate
```

### 4.5 Multilingual Health

| Language | Quality % | Hallucination % | Sessions | Drift Δ vs baseline |
|---|---|---|---|---|
| English | 93.1 | 1.0 | 41,287 | -0.1 (stable) |
| Urdu | 89.4 | 1.6 | 98,421 | -0.4 (mild drift 🟡) |
| Bilingual EN+UR | 91.2 | 1.3 | 12,803 | +0.2 |
| Arabic | n/a | n/a | n/a | (Phase 3) |

**Drift detector:** rolling 7-day vs 30-day quality baseline · >0.5% drop = 🟡 · >1.0% = 🔴.

### 4.6 Degradation Alerts (early-warning)

| Rule | Trigger | Action |
|---|---|---|
| Quality drop > 3% in 1h | auto | 🟡 alert + sample 100 responses to AI_QC |
| Hallucination spike > 2× baseline 1h | auto | 🔴 alert + auto-pause new sessions on subject |
| Latency p95 > 3000ms 15min | auto | 🔴 alert + auto-route fallback to lighter model |
| Cost overrun > 110% daily budget | auto | 🟡 alert + auto-throttle non-critical inference |
| Cache hit rate < 50% | auto | 🟡 alert + cache audit task |
| Single-prompt-version flag rate > 10% | auto | 🔴 alert + quarantine prompt version |

### 4.7 Rollback Control

```
Active versions (PROD):
  Model:      gpt-4o-mini-2024-07-18    [Pin] [Roll back]
  Prompt set: edu-tutor-v1.42            [Pin] [Roll back to v1.41]
  Cache:      stable                     [Flush region ▾] [Full flush]

Recent rollbacks: 0 in last 7d
Standby version: edu-tutor-v1.41 (last known-good)

Rollback runbook:
  1. Click [Roll back to v1.41]
  2. System pauses new inference (5s)
  3. Hot-swaps prompt version
  4. Resumes inference
  5. Auto-monitors quality 30 min · auto-revert if worsens
  6. Audit-logged · DMO notified
```

**Authority gate:** Rollback requires `AI_OPS` role + 4-eyes approval (second AI_OPS or GOC_LEAD).

---

## 5. Data Architecture

### 5.1 Telemetry pipeline

```
[App / API tier]
   ↓ structured event (JSON · OpenTelemetry)
[Vector / Fluent Bit]
   ↓ region-tagged
[Kafka · ehb-ai-events]
   ↓ stream split
[Real-time aggregator (Materialize / Flink)]   →  WebSocket to dashboards
   ↓ aggregates                                    [3s health · 30s tiles]
[ClickHouse (long-term · analytics)]            →  drill-in queries
[S3 / Parquet (cold archive 365d)]              →  compliance / audit
```

### 5.2 Data classes

| Class | Examples | Retention | Privacy |
|---|---|---|---|
| Op metrics | latency · throughput · cost | 365d | Internal |
| AI quality samples | response text + rubric score | 90d | PII-redacted |
| Hallucination flags | flagged response + reason | 365d | PII-redacted |
| User feedback | thumbs · 1-line text | 365d | User-anon ID |
| Governance events | tickets · escalations · pauses | 7y | Internal hashed audit |
| Audit chain | every operator action | Indefinite | Hash-chain |

### 5.3 Privacy locks
- No raw student PII in dashboards
- All response samples tokenized (named entities scrubbed)
- Region operators see only their region's user IDs (anonymized)
- Founder + global auditors see global aggregates · drill into specific cases requires DMO ticket

---

## 6. Alert Routing

| Severity | Channel | Acknowledge SLA | Escalation if unack |
|---|---|---|---|
| ⚪ Info | Dashboard inbox · email digest | n/a | none |
| 🟡 Warn | Dashboard · email · Slack #goc-warn | 30min | escalates to 🔴 |
| 🔴 Critical | Dashboard · phone (PagerDuty) · SMS | 5min | auto-page GOC_LEAD |
| 🆘 Founder | All above + WhatsApp to founder | 2min | manual only |

**Severity rules ladder:** any 🔴 unack 15min → 🆘 auto-promote.

---

## 7. Cost Model (this module)

| Item | Daily | Monthly |
|---|---|---|
| Kafka stream | $40 | $1,200 |
| ClickHouse cluster (Phase 1) | $80 | $2,400 |
| Real-time aggregator | $30 | $900 |
| Dashboard hosting + WebSocket | $15 | $450 |
| PagerDuty + Slack alerts | $5 | $150 |
| **Total operations module** | **$170/d** | **~$5,100/mo** |

**Cross-ref:** F.10 Optimization is for student-facing AI cost; this is the OPS observability cost layer (separate budget).

---

## 8. Phasing

| Stage | Scope | Timeline | Gate |
|---|---|---|---|
| F.12.1-Alpha | Single region (PK) · 5 KPI tiles | Wk 1-2 | Internal smoke pass |
| F.12.1-Beta | PK + AE shadow · all KPIs · AI Ops Center | Wk 3-6 | All alert rules verified |
| F.12.1-GA | All Phase-1 regions · 4-eyes rollback live | Wk 7-12 | DMO approval · 5/5 KPI hold |

---

## 9. Anti-Patterns (FORBIDDEN)

- ❌ Region-only dashboards (must roll up to global)
- ❌ Single-operator rollback authority (4-eyes mandatory)
- ❌ Raw PII in any dashboard view
- ❌ Per-region AI model fine-tunes (centralized AI Core preserved)
- ❌ Manual cost overrun without auto-throttle
- ❌ Suppressing 🔴 alerts ("noisy" justification)
- ❌ DMO bypass for "operational urgency"
- ❌ Founder-only kill switch (must be replicable by GOC_LEAD per runbook)

---

## 10. Cross-References (no duplication)

| Topic | Source canonical |
|---|---|
| EDU master spec | `EDU-EDUCATION-UNIFIED.md` v1.1 |
| AI Memory | F.4 |
| Identity + AI Safety | F.5 |
| Rollout SOP | F.6 |
| AI Quality + Hallucination | F.7 (primary feed for AI Ops) |
| Executive KPI | F.8 (primary feed for Worldwide Dashboard) |
| PK→UAE Localization | F.9 |
| AI Cost + Memory Optimization | F.10 (target metrics) |
| Institution Foundation | F.11 |
| DMO governance | `3-departments/DMO.md` + DMO skill |
| Admin Panel auto-extension | `ehb-admin-panel-auto-architect` skill |

---

## 11. Founder Sign-off Block

```
APPROVED BY:    Muhammad Rafi (Founder)
DATE:           2026-05-08
LOCK STATE:     v1.0 LOCKED
NEXT REVIEW:    Post-pilot (12 weeks) or after F.12.4 Governance Command lock
SCOPE BOUNDARY: This canonical = Modules A + B only · DO NOT add Modules C-K
```

---

## 12. What's NOT in this canonical (next phases queued)

| Sub-Module | Phase |
|---|---|
| Regional Operations Control | F.12.2 |
| STL Intelligence Center | F.12.3 |
| Governance Command Center | F.12.4 |
| Infrastructure Operations | F.12.5 |
| Franchise Operations | F.12.6 |
| Rollout Operations | F.12.7 |
| Incident Command | F.12.8 |
| Global Analytics | F.12.9 |
| Emergency Operations | F.12.10 |
| Executive Command | F.12.11 |

---

*EHB Technologies (Pvt.) Ltd. — Phase F.12 · EDU Global Operations · Canonical 01 · 2026-05-08*
