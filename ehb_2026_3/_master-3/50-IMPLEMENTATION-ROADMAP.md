# 🛠️ EHB · Implementation Master Roadmap V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Use:** Dev team · Sprint-by-Sprint execution · all 7 architecture decisions mapped to code
> **Period:** 14 weeks · Sprint S0 → S6
> **Output:** Production-ready EHB platform · Education AI + GoSellr alpha + 5-7 industries
> **Companion:** `47-ARCHITECTURE-DECISIONS.md` (locked) · `22-SPRINT-S0-TICKETS.md` (S0 detailed)

---

## 1 · Why this doc

Architecture is locked (Decisions #1-7). Now: **how does dev team execute?**

This roadmap:
- Breaks 7 architecture decisions into Sprint-by-Sprint code work
- Specific file paths · dev roles · test strategy
- Day-by-day clarity for 14 weeks
- Founder + senior advisor track progress weekly

**Without this:** Devs improvise · architecture drifts.
**With this:** Execution disciplined · architecture preserved.

---

## 2 · 14-Week Sprint Overview

```
WEEK 1-2  · Sprint S0 · Foundation Hardening (per `22-SPRINT-S0-TICKETS.md`)
WEEK 3-4  · Sprint S1 · Pillars Layer (Decision #3)
WEEK 5-6  · Sprint S2 · Industry Engine (Decisions #1 + #2)
WEEK 7-8  · Sprint S3 · Education + GoSellr Plugins (Decisions #1 + #4)
WEEK 9-10 · Sprint S4 · Workers + Events (Decision #7)
WEEK 11-12· Sprint S5 · UI Shell + Industry Modules (Decision #5)
WEEK 13-14· Sprint S6 · Alpha Launch Prep (5/5 KPI tracking · per `44-METRICS-ANALYTICS.md`)

TOTAL: 14 weeks
TOTAL HOURS: ~1,400 (4 devs × 14 weeks × ~25hrs effective)
TOTAL COST: ~₨50L (3 devs × ₨100K + senior advisor × ₨80K × 14 weeks)
```

---

## 3 · Sprint Goal Mapping

| Sprint | Architectural Goal | Functional Goal |
|--------|-------------------|-----------------|
| **S0** | Cleanup · CI/CD · monitoring · staging | Foundation production-ready |
| **S1** | Decision #3 (Shared + Hooks) | Pillars services live |
| **S2** | Decision #1 + #2 (Plugin + Modular) | Industry engine working |
| **S3** | Decision #1 + #4 (Plugins + Data) | Education + GoSellr plugins live |
| **S4** | Decision #7 (Sync + Events) | Background workers live |
| **S5** | Decision #5 (UI Shell) | All industry UIs · seamless |
| **S6** | Decision #6 + Metrics | Alpha launch · KPI tracking |

---

## 4 · SPRINT S0 · Foundation Hardening

> **Status:** Already detailed in `22-SPRINT-S0-TICKETS.md` · 25 tickets · 252 hours

### Brief recap (per existing doc)

```
Week 1-2 · 4 devs · 14 days

Must-ship (P0 · 8 tickets):
[ ] Fix pnpm broken symlinks
[ ] Fix 2 EHBGC failing STL tests (56→58 pass)
[ ] GitHub Actions CI on every PR
[ ] MongoDB Atlas + Redis Cloud
[ ] OpenAI API real integration · streaming
[ ] DigitalOcean staging deploy
[ ] All 11 routes smoke test

Should-ship (P1 · 10 tickets):
[ ] Health endpoints · Sentry · UptimeRobot · Cloudflare
[ ] TypeScript strict · ESLint · structured logs · rate limiting · JWT real
```

### Architecture Decisions implemented

```
Decision #2 · Modular Monolith → Initial folder structure set up
Decision #6 · REST + OpenAPI → Existing routes hardened
```

### S0 Success Criteria (from `22-SPRINT-S0-TICKETS.md`)

```
[ ] CI green · all tests passing
[ ] Lighthouse >85 on all routes
[ ] No SEV1 incidents during sprint
[ ] Production-ish: anyone can git pull + run locally in 10 min
[ ] staging.ehb.ai live · investor-demoable
```

---

## 5 · SPRINT S1 · Pillars Layer (Week 3-4)

### Goal

Implement Decision #3 (Shared + Hooks pattern) for all 6 pillars.

### Architecture Decisions Implementation

```
Decision #3 · Shared + Hooks (PRIMARY)
Decision #4 · Shared Core tables (foundation)
```

### File structure to build

```
services/api/src/pillars/
│
├── pss/                                  ← Personal Security Score
│   ├── service.ts                        ← Core PSS logic
│   ├── policy-loader.ts                  ← Reads industry config
│   ├── verification-engine.ts            ← NADRA · selfie · address
│   ├── hooks/
│   │   ├── education.ts                  ← Education-specific (mostly empty)
│   │   ├── health.ts                     ← Health: PMDC check
│   │   └── gosellr.ts                    ← GoSellr: seller verification
│   └── tests/
│       ├── pss.test.ts                   ← Unit tests
│       └── hooks.test.ts                  ← Hook integration tests
│
├── crb/                                  ← Cumulative Record Book
│   ├── service.ts
│   ├── exam-loader.ts
│   ├── exam-engine.ts                    ← AI-graded · per `30-AI-PROMPT-LIBRARY.md`
│   ├── refill-scheduler.ts               ← 6-month refill (per F.4)
│   ├── hooks/
│   │   ├── education.ts                  ← FBISE syllabus exams
│   │   └── health.ts                     ← Medical specializations
│   └── tests/
│
├── dmo/                                  ← Decentralized Manage Org
│   ├── service.ts
│   ├── escalation-loader.ts              ← 7-tier per industry
│   ├── tier-router.ts                    ← AI suggests tier
│   ├── hooks/
│   │   ├── education.ts                  ← Child safeguarding · POSH
│   │   └── health.ts                     ← Medical malpractice
│   └── tests/
│
├── jps/                                  ← Jobs Platform & Skills
│   ├── service.ts
│   ├── matcher.ts                        ← STL > Skills > CRB priority
│   ├── contract-builder.ts               ← Industry-specific contracts
│   ├── hooks/
│   └── tests/
│
├── stl/                                  ← Service Trust Level
│   ├── service.ts                        ← PROTECTED · 58 gold-master tests
│   ├── min-chain.ts                      ← MIN-chain rule (per F.4)
│   ├── refill-detector.ts                ← Watches CRB · DMO · etc.
│   └── tests/
│       └── (58 gold-master tests · DON'T BREAK)
│
└── wallet/                               ← Universal Wallet
    ├── service.ts
    ├── transaction-engine.ts             ← 50/20/10/10/10 split (F.4)
    ├── settlement.ts                     ← Sub-tutor · sub-doctor commissions
    ├── jazzcash-adapter.ts               ← Pakistani payment
    ├── easypaisa-adapter.ts
    └── tests/
```

### Database tables (Decision #4)

```sql
-- Shared core tables (universal · all industries)
users (id · phone · email · created_at · pss_level · industry_signups)
wallets (user_id · balance · currency · last_transaction)
transactions (id · from_user · to_user · amount · type · industry · timestamp)

-- Pillar tables (industry-aware via industry field)
pss_records (user_id · industry · level · evidence · verified_at)
crb_records (user_id · industry · subject · level · expires_at · score)
dmo_complaints (id · industry · tier · status · officer_id · created_at)
jps_jobs (id · industry · title · description · matched_users)
stl_scores (user_id · industry · score · components · last_updated)
audit_logs (id · user_id · industry · action · metadata · timestamp)
```

### Tickets

| # | Title | Owner | Hours | Decision |
|---|-------|-------|-------|----------|
| S1-01 | Build PSS service core | Backend | 8 | D#3 |
| S1-02 | Build PSS policy-loader | Backend | 6 | D#1 + D#3 |
| S1-03 | Build PSS verification-engine | Backend | 8 | D#3 |
| S1-04 | Build PSS hook system | Backend | 6 | D#3 |
| S1-05 | Write 30 PSS unit tests | Backend | 8 | D#3 |
| S1-06 | Build CRB service core | Backend | 8 | D#3 |
| S1-07 | Build CRB exam-loader + engine | Backend + AI | 12 | D#3 |
| S1-08 | Build CRB refill-scheduler | Backend | 4 | D#3 |
| S1-09 | Build DMO service core | Backend | 8 | D#3 |
| S1-10 | Build DMO escalation-loader | Backend | 6 | D#3 |
| S1-11 | Build DMO tier-router (AI) | AI | 8 | D#3 |
| S1-12 | Build JPS service core | Backend | 8 | D#3 |
| S1-13 | Build JPS matcher (STL > Skills priority) | Backend | 8 | D#3 |
| S1-14 | STL service · keep 58 tests passing | Backend | 4 | D#3 |
| S1-15 | Build Wallet service core | Backend | 8 | D#3 |
| S1-16 | Build Wallet transaction-engine (F.4) | Backend | 8 | D#3 |
| S1-17 | Build JazzCash adapter | Backend | 8 | D#3 |
| S1-18 | Build Easypaisa adapter | Backend | 8 | D#3 |
| S1-19 | Database tables · MongoDB schemas | Backend | 8 | D#4 |
| S1-20 | Pillar service tests · integration | Backend | 12 | D#3 |
| S1-21 | Senior advisor architecture review | Senior | 4 | D#3 |

**Total: 156 hours · ~13 person-days · across 4 devs · 2 weeks**

### Dependencies

```
S1 depends on:
- S0 complete (foundation hardening)
- Decision #3 confirmed (locked ✓)

S2 depends on:
- S1 pillars working
- Industry engine to consume them
```

### Success Criteria

```
[ ] All 6 pillars have working core service
[ ] All hook patterns implemented
[ ] PSS verifies user via NADRA stub
[ ] CRB exam pulls template from config
[ ] DMO routes complaints to tiers
[ ] STL · 58 gold-master tests passing
[ ] Wallet · settle 50/20/10/10/10 transaction
[ ] JazzCash + Easypaisa adapters working
[ ] 100+ unit tests · 80%+ coverage
[ ] Senior advisor approves architecture review
```

---

## 6 · SPRINT S2 · Industry Engine (Week 5-6)

### Goal

Implement Decision #1 (Approach C · Plugin) + Decision #2 (Modular Monolith).

### Architecture Decisions Implementation

```
Decision #1 · Industry Onboarding (PRIMARY)
Decision #2 · Modular Monolith (file structure enforcement)
```

### File structure to build

```
services/api/src/industry-engine/
│
├── config-loader/
│   ├── loader.ts                        ← Reads /config/industries/*.yaml
│   ├── schema-validator.ts              ← Validates YAML structure
│   ├── cache.ts                         ← Caches configs in-memory
│   └── tests/
│
├── plugin-loader/
│   ├── loader.ts                        ← Loads /plugins/*.ts
│   ├── lifecycle.ts                     ← init · setup · teardown
│   ├── registry.ts                      ← Tracks loaded plugins
│   └── tests/
│
├── routing/
│   ├── route-builder.ts                  ← Builds /api/v1/{industry}/* routes
│   └── industry-resolver.ts              ← Resolves request → industry plugin
│
├── lifecycle/
│   ├── init.ts                          ← Boot all industries
│   └── teardown.ts                      ← Graceful shutdown
│
└── tests/
    └── e2e.test.ts                      ← End-to-end industry add test

config/industries/                       ← Decision #1 YAML configs
├── education.yaml                        ← Education AI config
└── gosellr.yaml                          ← GoSellr config
```

### Module boundary enforcement (Decision #2)

```
.eslintrc rules:

- "no-restricted-imports": [
    error,
    {
      patterns: [
        // Prevent cross-module internal imports
        '../*/internal/*',
        '../core/*/internal/*',
        '../pillars/*/internal/*'
      ]
    }
  ]

- "import/no-relative-parent-imports" (within plugins folder)

- Pre-commit hook · runs ESLint · blocks bad imports
```

### Sample YAML config validation

```typescript
// config-loader/schema-validator.ts
const industrySchema = z.object({
  industry: z.object({
    id: z.string(),
    name: z.string(),
    display_name_ur: z.string().optional(),
    display_name_roman: z.string().optional(),
    category: z.string(),
  }),
  pss: z.object({
    required_level: z.enum(['L1','L2','L3','L4','L5','L6','L7','L8','L9','L10']),
    evidence: z.array(z.string()),
  }),
  crb: z.object({
    exam_template: z.string(),
    refill_period_months: z.number(),
    pass_mark: z.number(),
  }),
  // ... rest of schema
});

export function validateConfig(yaml: any): IndustryConfig {
  return industrySchema.parse(yaml);
}
```

### Tickets

| # | Title | Owner | Hours | Decision |
|---|-------|-------|-------|----------|
| S2-01 | Build config-loader | Backend | 8 | D#1 |
| S2-02 | Build schema-validator | Backend | 6 | D#1 |
| S2-03 | Build config cache | Backend | 4 | D#1 |
| S2-04 | Write education.yaml + gosellr.yaml | Backend + Founder | 4 | D#1 |
| S2-05 | Build plugin-loader | Backend | 8 | D#1 + D#2 |
| S2-06 | Build plugin lifecycle | Backend | 6 | D#1 + D#2 |
| S2-07 | Build plugin registry | Backend | 4 | D#1 + D#2 |
| S2-08 | Build route-builder | Backend | 8 | D#6 |
| S2-09 | Build industry-resolver | Backend | 8 | D#1 |
| S2-10 | ESLint module boundary rules | Backend | 6 | D#2 |
| S2-11 | Pre-commit hooks setup | Backend | 4 | D#2 |
| S2-12 | Industry-engine integration tests | Backend | 12 | D#1 + D#2 |
| S2-13 | Add new industry test (e.g., real-estate.yaml) | Backend | 8 | D#1 |
| S2-14 | Senior advisor review · industry engine | Senior | 4 | D#1 + D#2 |

**Total: 90 hours · ~7 person-days · 2 weeks**

### Success Criteria

```
[ ] config-loader reads education.yaml + gosellr.yaml
[ ] plugin-loader loads plugins from /services/api/src/plugins/
[ ] Industry routes auto-generated · /api/v1/education/* · /api/v1/gosellr/*
[ ] ESLint blocks cross-module internal imports
[ ] Adding 3rd industry (real-estate.yaml) takes <1 hour
[ ] Senior advisor approves
```

---

## 7 · SPRINT S3 · Education + GoSellr Plugins (Week 7-8)

### Goal

Build first 2 industry plugins · per Decision #1 (Approach C).

### Architecture Decisions Implementation

```
Decision #1 · Plugin (PRIMARY)
Decision #4 · Industry extension tables (PRIMARY)
Decision #5 · Industry-specific UI (foundation)
```

### File structure

```
services/api/src/plugins/
│
├── education/
│   ├── plugin.ts                        ← Plugin entry point
│   ├── routes.ts                        ← /api/v1/education/* routes
│   ├── controllers/
│   │   ├── learn-controller.ts
│   │   ├── teach-controller.ts          ← Sub-tutor onboarding
│   │   └── quiz-controller.ts
│   ├── models/
│   │   ├── education-progress.ts        ← Industry extension table
│   │   ├── education-quizzes.ts
│   │   ├── education-notes.ts
│   │   └── education-bookmarks.ts
│   ├── services/
│   │   ├── ai-tutor-service.ts          ← Per `30-AI-PROMPT-LIBRARY.md`
│   │   ├── progress-tracker.ts
│   │   └── recommendation-engine.ts     ← AGT_RECO
│   └── tests/
│
└── gosellr/
    ├── plugin.ts
    ├── routes.ts                        ← /api/v1/gosellr/* routes
    ├── controllers/
    │   ├── product-controller.ts
    │   ├── order-controller.ts
    │   ├── seller-controller.ts          ← Sub-seller onboarding
    │   └── checkout-controller.ts
    ├── models/
    │   ├── gosellr-products.ts          ← Industry extension table
    │   ├── gosellr-orders.ts
    │   ├── gosellr-listings.ts
    │   └── gosellr-cart.ts
    ├── services/
    │   ├── inventory-service.ts
    │   ├── pricing-service.ts
    │   └── shipping-service.ts
    └── tests/
```

### Tickets · Education plugin

| # | Title | Owner | Hours |
|---|-------|-------|-------|
| S3-01 | Education plugin entry point | Full-stack | 4 |
| S3-02 | Education routes | Backend | 6 |
| S3-03 | Learn controller (existing route logic) | Backend | 6 |
| S3-04 | Teach controller (per `38-SUB-TUTOR-EMAILS.md`) | Backend | 8 |
| S3-05 | Quiz controller | Backend | 6 |
| S3-06 | Education progress model + table | Backend | 6 |
| S3-07 | AI tutor service (real OpenAI) | AI | 12 |
| S3-08 | Progress tracker | Backend | 6 |
| S3-09 | Recommendation engine (AGT_RECO) | AI | 8 |
| S3-10 | Education plugin integration tests | Backend | 8 |

**Education subtotal: 70 hours**

### Tickets · GoSellr plugin

| # | Title | Owner | Hours |
|---|-------|-------|-------|
| S3-11 | GoSellr plugin entry point | Full-stack | 4 |
| S3-12 | GoSellr routes | Backend | 6 |
| S3-13 | Product controller | Backend | 8 |
| S3-14 | Order controller | Backend | 8 |
| S3-15 | Seller controller (PSS+CRB+DMO) | Backend | 8 |
| S3-16 | Checkout controller | Backend | 8 |
| S3-17 | GoSellr products model + table | Backend | 6 |
| S3-18 | GoSellr orders model + table | Backend | 6 |
| S3-19 | Inventory service | Backend | 6 |
| S3-20 | Pricing service | Backend | 6 |
| S3-21 | GoSellr plugin integration tests | Backend | 8 |

**GoSellr subtotal: 74 hours**

### Founder dependency · per `42-FOUNDER-ACTION-GUIDE.md`

```
Founder must complete (parallel to S3):
[ ] OpenAI billing live (Item #16)
[ ] WhatsApp Business setup (Item #11)
[ ] JazzCash + Easypaisa merchant accounts (Items #12 + #13)

Without these · S3 demos limited.
```

### Success Criteria

```
[ ] Education plugin live · 11 routes work via plugin pattern
[ ] GoSellr plugin live · core e-commerce flows
[ ] Both share PSS · CRB · DMO · STL · Wallet (per Decision #3)
[ ] Real OpenAI streaming for Education AI Tutor
[ ] Sub-tutor onboarding flow end-to-end
[ ] Sub-seller onboarding flow end-to-end
[ ] 80%+ test coverage per plugin
```

---

## 8 · SPRINT S4 · Workers + Events (Week 9-10)

### Goal

Implement Decision #7 (Sync + Event-Driven Hybrid).

### Architecture Decisions Implementation

```
Decision #7 · Sync + Event-Driven Hybrid (PRIMARY)
```

### File structure

```
services/api/src/workers/
│
├── notifications/
│   ├── whatsapp-handler.ts              ← Process "send_whatsapp" events
│   ├── sms-handler.ts                   ← Process "send_sms" events
│   ├── email-handler.ts                 ← Process "send_email" events
│   ├── push-handler.ts                  ← Process "send_push" events
│   └── tests/
│
├── analytics/
│   ├── event-tracker.ts                 ← Tracks events · per `44-METRICS-ANALYTICS.md`
│   ├── kpi-aggregator.ts                ← 5/5 KPI gate
│   ├── cohort-analyzer.ts
│   └── tests/
│
├── ai-routing/
│   ├── ai-orchestrator.ts               ← Routes AI requests
│   ├── cost-tracker.ts                  ← Tracks per-request cost
│   ├── prompt-cache.ts                  ← Caches common prompts
│   └── tests/
│
├── audit/
│   ├── audit-logger.ts                  ← Per F.13
│   └── tests/
│
└── digest/
    ├── weekly-digest-builder.ts         ← Sunday 8 PM
    ├── monthly-investor-digest.ts       ← Per `41-ANNUAL-INVESTOR-LETTER.md`
    └── tests/
```

### Event bus setup (BullMQ + Redis)

```typescript
// services/api/src/core/events/bus.ts
import { Queue } from 'bullmq';

export const eventBus = {
  notifications: new Queue('notifications', { connection: { host: 'redis' } }),
  analytics: new Queue('analytics', { connection: { host: 'redis' } }),
  ai_routing: new Queue('ai_routing', { connection: { host: 'redis' } }),
  audit: new Queue('audit', { connection: { host: 'redis' } }),
  digest: new Queue('digest', { connection: { host: 'redis' } }),
};

// Plugins emit events · don't await
export async function emit(event: string, data: any) {
  const queue = getQueueForEvent(event);
  await queue.add(event, data);
}
```

### Tickets

| # | Title | Owner | Hours |
|---|-------|-------|-------|
| S4-01 | Set up BullMQ + Redis event bus | Backend | 8 |
| S4-02 | WhatsApp handler · per `15-WHATSAPP-REPLY-PLAYBOOK.md` | Backend | 8 |
| S4-03 | SMS handler · per `10-NOTIFICATION-TEMPLATES.md` | Backend | 6 |
| S4-04 | Email handler · per `10-NOTIFICATION-TEMPLATES.md` | Backend | 6 |
| S4-05 | Push handler (basic stub V1) | Backend | 4 |
| S4-06 | Event tracker | Backend | 6 |
| S4-07 | KPI aggregator (5/5 gate) | Backend | 8 |
| S4-08 | Cohort analyzer | Backend | 6 |
| S4-09 | AI orchestrator (cost-aware) | AI | 10 |
| S4-10 | AI cost tracker | AI | 6 |
| S4-11 | AI prompt cache | AI | 6 |
| S4-12 | Audit logger (per F.13) | Backend | 6 |
| S4-13 | Weekly digest builder | Backend + Founder | 8 |
| S4-14 | Monthly investor digest | Backend | 8 |
| S4-15 | Workers integration tests | Backend | 12 |

**Total: 108 hours · ~9 person-days · 2 weeks**

### Success Criteria

```
[ ] BullMQ + Redis event bus working
[ ] Plugins emit events · workers process async
[ ] WhatsApp · SMS · email handlers live
[ ] AI orchestrator routes via 80/15/5 cost rule
[ ] 5/5 KPI metrics tracked daily
[ ] Cohort analysis working
[ ] Sunday 8 PM digest sent automatically
[ ] Monthly investor digest auto-generates
[ ] Audit logs · 7-year retention setup
```

---

## 9 · SPRINT S5 · UI Shell + Industry Modules (Week 11-12)

### Goal

Implement Decision #5 (Shell + Dynamic Modules).

### Architecture Decisions Implementation

```
Decision #5 · Shell + Dynamic Modules (PRIMARY)
Decision #1 · Industry-aware UI (config-driven branding)
```

### File structure

```
apps/web/
│
├── app/
│   ├── (shared)/                        ← Shell
│   │   ├── layout.tsx                   ← Universal shell · per `43-FAMILY-FRIENDLY-UI.md`
│   │   ├── login/
│   │   ├── otp-verify/
│   │   ├── profile/
│   │   ├── settings/
│   │   ├── home/                        ← Multi-industry dashboard
│   │   └── industries/                  ← Industry picker
│   │
│   ├── education/                        ← Education industry module
│   │   ├── layout.tsx                   ← Education-themed
│   │   ├── learn/[subjectId]/
│   │   ├── teach/                       ← Sub-tutor onboarding
│   │   ├── dashboard/
│   │   └── progress/
│   │
│   ├── gosellr/                          ← GoSellr industry module
│   │   ├── layout.tsx
│   │   ├── browse/
│   │   ├── product/[id]/
│   │   ├── seller/                      ← Seller dashboard
│   │   ├── orders/
│   │   └── checkout/
│   │
│   ├── dmo/                              ← DMO admin (cross-industry)
│   │   ├── v2/
│   │   ├── complaints/
│   │   └── kill-switches/
│   │
│   ├── founder/                          ← Founder dashboard (cross-industry)
│   │   ├── v2/
│   │   ├── cost-dashboard/
│   │   └── kpi-dashboard/
│   │
│   └── ai-marketplace/                   ← AI tools (cross-industry)
│       └── v2/
│
├── components/
│   ├── shell/                            ← Universal shell components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   ├── IndustrySwitcher.tsx
│   │   └── ProfileButton.tsx
│   │
│   ├── pillars/                          ← Pillar UI components (per Decision #3)
│   │   ├── stl/                          ← STL display · ladder · etc.
│   │   ├── pss/                          ← PSS verification UI
│   │   ├── crb/                          ← CRB exam UI
│   │   └── dmo/                          ← DMO complaint UI
│   │
│   ├── industry-shell/                   ← Universal industry layout
│   │   ├── IndustryLayout.tsx
│   │   ├── IndustryNav.tsx
│   │   └── IndustryFooter.tsx
│   │
│   └── shared/                           ← Form · button · card · modal
│       ├── ui/
│       ├── forms/
│       └── modals/
│
├── lib/
│   ├── industry-config/
│   │   ├── loader.ts                    ← Reads /config/industries/*.yaml
│   │   ├── hooks.ts                     ← React hooks for industry data
│   │   └── types.ts
│   │
│   ├── pillars/                          ← Frontend interfaces to pillar APIs
│   │   ├── stl-client.ts
│   │   ├── pss-client.ts
│   │   ├── crb-client.ts
│   │   └── ...
│   │
│   └── industries/
│       ├── education-client.ts          ← Education-specific API client
│       └── gosellr-client.ts             ← GoSellr-specific API client
│
└── public/
    └── industries/                       ← Industry-specific assets
        ├── education-logo.svg
        ├── gosellr-logo.svg
        └── (per Decision #1 brand config)
```

### Tickets

| # | Title | Owner | Hours |
|---|-------|-------|-------|
| S5-01 | Universal shell layout · per `43-FAMILY-FRIENDLY-UI.md` | Frontend | 12 |
| S5-02 | Header · sidebar · footer · industry switcher | Frontend | 8 |
| S5-03 | Multi-industry home dashboard | Frontend | 8 |
| S5-04 | Profile + settings · cross-industry | Frontend | 8 |
| S5-05 | Pillar UI components · STL ladder · etc. | Frontend | 12 |
| S5-06 | PSS verification UI · NADRA flow | Frontend | 8 |
| S5-07 | CRB exam UI · industry-aware | Frontend | 8 |
| S5-08 | DMO complaint UI · cross-industry | Frontend | 8 |
| S5-09 | Industry config loader · React hooks | Frontend | 8 |
| S5-10 | Education industry layout · refresh existing | Frontend | 8 |
| S5-11 | GoSellr industry layout · build new | Frontend | 12 |
| S5-12 | Cross-industry navigation · single login | Frontend | 6 |
| S5-13 | UI integration tests | Frontend | 10 |
| S5-14 | Mobile responsive · 320-1280px | Frontend | 12 |

**Total: 128 hours · ~11 person-days · 2 weeks**

### Success Criteria

```
[ ] Single login · navigate all industries seamlessly
[ ] Pakistani family-friendly (per `43-FAMILY-FRIENDLY-UI.md`)
[ ] Industry-specific branding via config
[ ] Pillar UI components reused across industries
[ ] Mobile responsive (320 · 768 · 1280)
[ ] WCAG 2.1 AA · per `06-MOBILE-A11Y-AUDIT.md`
[ ] Code-split per industry · bundle <250KB per industry
[ ] Cross-industry user flows tested
```

---

## 10 · SPRINT S6 · Alpha Launch Prep (Week 13-14)

### Goal

5/5 KPI tracking + alpha launch · per `36-ALPHA-SELECTION.md` + `44-METRICS-ANALYTICS.md`.

### Architecture Decisions Implementation

```
All 7 Decisions · final integration
Decision #6 · OpenAPI documentation finalized
Metrics + observability complete
```

### File structure

```
services/api/src/
├── metrics/                               ← Per `44-METRICS-ANALYTICS.md`
│   ├── kpi-tracker.ts                    ← 5/5 KPI gate
│   ├── retention-calculator.ts
│   ├── cohort-builder.ts
│   ├── cost-aggregator.ts
│   └── tests/
│
└── docs/
    └── openapi.yaml                       ← Decision #6 · Swagger spec

apps/web/app/
├── founder/                               ← Founder dashboards (per Decision #5)
│   ├── kpi-dashboard/                    ← Per `44-METRICS-ANALYTICS.md`
│   │   └── page.tsx                      ← Daily 60-second check
│   ├── cost-dashboard/                   ← Per cost dashboard mockup
│   │   └── page.tsx
│   └── alpha-tracker/                    ← Per `36-ALPHA-SELECTION.md`
│       └── page.tsx
│
└── alpha/                                 ← Alpha user flow
    ├── invite/[code]/                    ← Per founder action #10
    └── onboarding/                       ← Per `12-DEV-DAY1-ONBOARDING.md` adapted
```

### Tickets

| # | Title | Owner | Hours |
|---|-------|-------|-------|
| S6-01 | KPI tracker · 5 metrics · auto-track | Backend | 12 |
| S6-02 | Retention calculator · WoW + cohort | Backend | 8 |
| S6-03 | Cost aggregator · per industry | Backend | 6 |
| S6-04 | Founder KPI dashboard UI | Frontend | 12 |
| S6-05 | Founder cost dashboard UI | Frontend | 8 |
| S6-06 | Founder alpha tracker UI | Frontend | 8 |
| S6-07 | OpenAPI spec · all routes documented | Backend | 8 |
| S6-08 | Alpha invite flow · invite codes | Backend + Frontend | 8 |
| S6-09 | Alpha onboarding · per `36-ALPHA-SELECTION.md` | Backend + Frontend | 12 |
| S6-10 | End-to-end alpha launch test | All | 12 |
| S6-11 | Soft launch to 50 alpha users | Founder + All | 16 |
| S6-12 | First customer interviews · per `31-CUSTOMER-INTERVIEW-SCRIPT.md` | Founder | 16 |

**Total: 126 hours · ~10 person-days · 2 weeks**

### Success Criteria · WEEK 14 END

```
[ ] 5/5 KPI gate live · daily founder dashboard
[ ] Cost dashboard · daily $100 cap monitored
[ ] Alpha invite codes generated
[ ] 10-15 alpha users onboarded successfully
[ ] OpenAPI spec · all routes documented
[ ] First customer interviews · 5 done
[ ] Public-ish soft launch ready (5/5 gate measurement begins)
```

---

## 11 · Dev Team Allocation

### Per-sprint owner mapping

```
SPRINT S0 (Foundation): All 4 (Backend lead · Frontend · AI · Senior advisor 4hr)
SPRINT S1 (Pillars): Backend lead + Backend 2 + AI · Senior 4hr
SPRINT S2 (Industry Engine): Backend lead + Backend 2 · Senior 4hr
SPRINT S3 (Plugins): Full team · Senior 4hr
SPRINT S4 (Workers): Backend + AI · Senior 4hr
SPRINT S5 (UI): Frontend lead + Frontend 2 · Senior 4hr
SPRINT S6 (Alpha Prep): Full team + Founder
```

### Specialized roles · per Sprint

```
Backend lead (₨120K · senior dev)
├── Decisions #2 · #3 · #4 · #6 · #7 implementation
├── Module boundary enforcement
└── Senior advisor partnership

Frontend lead (₨100K · mid)
├── Decision #5 · UI shell
├── Industry modules
└── Pakistani family UI

AI/Full-stack dev (₨120K · specialist)
├── AI Prompt Library implementation
├── OpenAI integration
├── Cost tracking
└── AGT_INTEGRITY · AGT_GOV_ASSIST

Backend 2 (₨80K · mid)
├── Pillar services support
├── Plugin support
└── Testing
```

### Senior advisor role per Sprint

```
Sprint S0: Architecture review (4 hr)
Sprint S1: Pillar architecture review · senior advisor + lead pair-program (8 hr)
Sprint S2: Industry engine architecture review (4 hr)
Sprint S3: Plugin pattern verification (4 hr)
Sprint S4: Event architecture review (4 hr)
Sprint S5: UX review with Pakistani family lens (4 hr)
Sprint S6: Alpha launch readiness review (8 hr)

Total senior advisor: ~36 hours over 14 weeks · ~2.5 hrs/week
```

---

## 12 · Test Strategy Per Sprint

### Sprint S0 · Foundation

```
- Smoke tests (per `22-SPRINT-S0-TICKETS.md`)
- All routes return 200
- CI green on every PR
- Lighthouse >85
```

### Sprint S1 · Pillars

```
- Unit tests · 30-50 per pillar service
- Hook integration tests
- STL · 58 gold-master MUST pass
- 80%+ coverage required
```

### Sprint S2 · Industry Engine

```
- Config validation tests
- Plugin lifecycle tests
- Module boundary tests (ESLint)
- E2E "add new industry" test
```

### Sprint S3 · Plugins

```
- Education plugin · 30+ unit tests
- GoSellr plugin · 30+ unit tests
- Plugin integration with pillars
- API contract tests (OpenAPI)
```

### Sprint S4 · Workers

```
- Event emission tests
- Handler processing tests
- BullMQ retry logic
- Cost tracking accuracy
- KPI aggregation tests
```

### Sprint S5 · UI

```
- Component tests (Jest + React Testing Library)
- E2E user flows (Playwright)
- WCAG 2.1 AA accessibility
- Mobile responsive (320 · 768 · 1280)
- Pakistani family flow tests
```

### Sprint S6 · Alpha

```
- E2E alpha invite flow
- Real user testing (5-10 founder network)
- KPI tracking accuracy
- Cost monitoring active
- Crisis scenarios (per `39-CRISIS-RUNBOOK.md`)
```

---

## 13 · Risk Mitigations Per Sprint

### Sprint S0 · Foundation Risks

```
Risk: pnpm install fails
Mitigation: Document workaround · backup npm install path

Risk: STL tests don't pass after EHBGC fix
Mitigation: Senior advisor pair-programs with backend lead
```

### Sprint S1 · Pillars Risks

```
Risk: STL formula change breaks 58 tests
Mitigation: NEVER touch stl/service.ts without senior advisor approval
Per `23-CODE-REVIEW-CHECKLIST.md` · Section 5.2

Risk: Pakistani lawyer compliance review delays
Mitigation: Submit drafts early Sprint S1 · 14-day SLA
```

### Sprint S2 · Industry Engine Risks

```
Risk: Senior dev architecture for industry-engine wrong
Mitigation: Senior advisor reviews · iterate
Per Decision #1 + #2 · architecture locked · just implement

Risk: ESLint module boundary rules too strict (devs frustrated)
Mitigation: Senior advisor calibrates · find balance
```

### Sprint S3 · Plugin Risks

```
Risk: Education + GoSellr plugins diverge architecturally
Mitigation: Code review · "plugins look similar"
Per `23-CODE-REVIEW-CHECKLIST.md`

Risk: GoSellr existing code needs migration
Mitigation: Founder shares structure first · planning
```

### Sprint S4 · Workers Risks

```
Risk: BullMQ + Redis configuration complex
Mitigation: Use managed Redis (Redis Cloud) · simpler

Risk: Event bus over-engineering
Mitigation: Start with 5 event types · expand only when needed
```

### Sprint S5 · UI Risks

```
Risk: UI inconsistency across industries
Mitigation: Strict reuse of /components/shared · /components/pillars

Risk: Pakistani family UX missed
Mitigation: Founder + senior advisor review · per `43-FAMILY-FRIENDLY-UI.md`
```

### Sprint S6 · Alpha Risks

```
Risk: 5/5 KPI gate not measured correctly
Mitigation: Senior advisor + founder review week 1

Risk: First alpha user experience bad
Mitigation: Founder personally onboards each (per `35-CUSTOMER-SUCCESS-PLAYBOOK.md`)
```

---

## 14 · Daily/Weekly Cadence (per `16-STANDUP-REVIEW-TEMPLATES.md`)

```
DAILY · 9:30 AM standup (15 min)
WEEKLY MON · 11 AM team review (30 min)
WEEKLY SAT · founder solo retro (30 min)
SPRINT END · Friday 4 PM demo + retro
```

### Sprint demo schedule

```
Friday end of S0 · Foundation demo (founder + advisor)
Friday end of S1 · Pillars demo
Friday end of S2 · Industry engine demo (add real-estate.yaml in 1 hour live)
Friday end of S3 · Education + GoSellr demo
Friday end of S4 · Workers demo
Friday end of S5 · UI demo
Friday end of S6 · Alpha launch demo (with first investor invited)
```

---

## 15 · Cost Tracking Per Sprint

```
Sprint S0 · ~₨5L (4 devs × 2 weeks · ₨80-120K/week each)
Sprint S1 · ~₨5L
Sprint S2 · ~₨4L (smaller team focus)
Sprint S3 · ~₨5L
Sprint S4 · ~₨4L
Sprint S5 · ~₨5L
Sprint S6 · ~₨5L
SENIOR ADVISOR · ~₨5L (₨80K × 14 weeks)

DEV TEAM TOTAL · ~₨33L (4 devs × 14 weeks)
SENIOR ADVISOR · ₨11.2L
TOOLS + CLOUD · ~₨3L (per `40-COMPLIANCE-CHECKLIST.md` Year 1 split · 14 weeks)
LAWYER + CA · ₨5L (allocated · 14 weeks)
PAID MARKETING · ~₨3L (post-S5 · soft launch)

TOTAL 14-WEEK COST: ~₨55L
```

**Per ₨3 crore · this is ~18% of capital. Within budget.**

---

## 16 · Total Output by End of S6 (Day 98 from Start)

```
✅ All 7 architecture decisions implemented
✅ 6 pillars services live (PSS · CRB · DMO · JPS · STL · Wallet)
✅ Industry engine live (config + plugin loader)
✅ 2 industries live (Education + GoSellr)
✅ Cross-industry UI shell · Pakistani-family-friendly
✅ Background workers (notifications · analytics · AI · audit)
✅ 5/5 KPI tracking live
✅ OpenAPI documentation complete
✅ Alpha launch ready · 50 users onboarded
✅ First customer interviews started
```

---

## 17 · Beyond S6 · Sprint S7+ (Year 1 H2)

```
Sprint S7-S8 (Week 15-18): Add 2 more industries (Health + Real Estate)
Sprint S9 (Week 19-20): Mobile app (React Native) · skeleton
Sprint S10 (Week 21-22): Analytics deep-dive · cohort tracking
Sprint S11 (Week 23-24): Series A demo prep
Sprint S12+ (Week 25+): Series A close · scale prep
```

**Year 2 onwards:** Per Compressed 3-Stage Plan + Ultra Scale Roadmap.

---

## 18 · Founder Role Per Sprint

```
Sprint S0: Provide answers · review · daily checkins
Sprint S1: Senior advisor · pillar architecture review (4 hr)
Sprint S2: Test "add new industry" yourself (1 hr)
Sprint S3: First demo · weekly review (4 hr)
Sprint S4: KPI metric design review (2 hr)
Sprint S5: Pakistani family UX review (8 hr · multiple)
Sprint S6: Alpha user onboarding (40+ hr · personal touch)

Founder time: ~80 hours over 14 weeks · ~5.5 hrs/week
```

---

## 19 · Aap kya karna hai NEXT (founder)

### Today (Day 0)

```
[ ] Read this roadmap · understand 14-week sprint plan
[ ] Confirm with senior advisor (when engaged)
```

### Tomorrow

```
[ ] Per `42-FOUNDER-ACTION-GUIDE.md` Item #1
[ ] 5 critical answers (30 min)
```

### This Week (Days 1-7)

```
[ ] Founder action items #1-5 (5 critical answers · OpenAI · domain · WhatsApp · lawyer engage)
```

### Next Week (Days 8-14 · Sprint S0 starts)

```
[ ] Dev team Day-1 onboarding (per `12-DEV-DAY1-ONBOARDING.md`)
[ ] Sprint S0 kickoff
```

---

## 20 · Update protocol

This roadmap updates:
- **End of every sprint** · adjust based on velocity
- **As architecture refinements** · per code reviews
- **Weekly** · senior advisor + founder retro

---

## Version log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-09 | Initial · 14-week Sprint S0-S6 · all 7 decisions implementation mapped |

---

*EHB · Implementation Master Roadmap v1.0 · 2026-05-09 · Claude*

**14 weeks · all 7 architecture decisions implemented · alpha launch ready · ₨55L cost · within ₨3cr budget.**
