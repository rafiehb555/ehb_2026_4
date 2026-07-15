# EHB Dev AI — Master Plan (LOCKED)

> **Status:** LOCKED v2.0 · 2026-05-04
> **Type:** ⭐⭐⭐ SINGLE source of truth — read first for any AI work
> **Owner:** Founder + AI Lead
> **Sub-spec:** `PRODUCTION-BLUEPRINT.md` (deeper · 945 lines)
> **Filename note:** stored as `DEV-AI-MASTER-PLAN.md` (sandbox blocked the `EHB-DEV-AI-` prefix during save). Old refs to `EHB-DEV-AI-MASTER-PLAN.md` should resolve here.

---

## 🎯 Mission

EHB Dev AI is a **trust-verified AI operating system** that unifies 37 industries under one brain with three modes (Assistant / Agent / Robot) and six specialized modules — gated by STL trust score and AI Level subscription, available across web · mobile · API · edge · white-label tenants.

---

## 🔒 4 Locked Principles

| # | Principle | Why |
|---|-----------|-----|
| 1 | **One AI Core, no duplication** | Every AI call goes through `services/ai-core/router.js` |
| 2 | **Modules are pure functions** | They never own memory, STL gate, or LLM calls |
| 3 | **STL ≠ AI Level** | Trust score (PSS+CRB+DMO) is independent of AI subscription tier (L0–L10) |
| 4 | **Multi-AI transparency** | Every response carries Source · Service · STL · Type chips |

---

## 🏗 System Components

### Core (`services/ai-core/`)
- `router.js` — entry point · picks module + mode · calls memory + stl-check
- `context.js` — builds full context (user, STL, AI level, industry, history, quota)
- `memory.js` — 3-layer (Redis hot · Mongo warm · in-memory cold)
- `stl-check.js` — gate per industry risk
- `learning.js` — micro-learning + RAG
- `agentEngine.js` — multi-step planning + 8 tools
- `tools/` — 8 agent tools (search, rank, shortlist, extract, build, price, verify, notify)
- `country-kb/` — per-country KB configs (PK, AE, SA, TR, …)

### Modules (`services/ai-modules/`)
6 industry experts, each pure-function `(ctx) → response`:

| Module | Industry | LLM | Min STL | Risk |
|--------|----------|-----|---------|------|
| WMS | Health & Diagnosis | GPT-4 | L5 | high |
| OLS | Legal & Lawyer | GPT-4 | L5 | high |
| HPS | Education & Tutor | GPT-4o-mini | L1 | low |
| JPS | Career & Resume | GPT-4o-mini | L1 | low |
| GSM | Business & Sales | GPT-4o-mini | L1 | low |
| FRX | Franchise & ROI | GPT-4o-mini | L3 | medium |

Phase 4 split: each module ships as standalone HTTP microservice (`server.js` + `Dockerfile`) on ports 9101–9106. AI Core forwards intent-routed.

### Worker (`services/worker/`)
5 BullMQ queues for async work:

| Queue | Concurrency | Schedule |
|-------|-------------|----------|
| agent-runs | 4 | On-demand (L7+ users) |
| kb-index | 2 | On-demand (uploads) |
| daily-brief | 1 | 09:00 PKT cron |
| refunds | 3 | On-demand |
| migrate-ai-logs | 1 | 02:00 PKT cron (Mongo → ClickHouse) |

---

## 🧠 The 3 Modes

| Mode | Min level | Use case |
|------|-----------|----------|
| **Assistant** | L0+ (free) | Q&A · summary · explain · generate (single-shot) |
| **Agent** | L7+ Pro | Multi-step planning + 8 tools (find, schedule, etc.) |
| **Robot** | L9+ Elite | Fully autonomous · 24/7 cron jobs · custom tools |

---

## 🪜 11-Tier AI Subscription (`AI-LEVEL-SYSTEM.md`)

| Tier | Price/mo | Daily quota | Modes | Memory |
|------|----------|-------------|-------|--------|
| L0 | Free | 3 | Assistant | 24h |
| L1 | $5 | 10 | Assistant | 7d |
| L2 | $10 | 25 | Assistant | 14d |
| L3 | $20 | 50 | Assistant | 30d |
| L4 | $35 | 100 | Assistant + voice | 30d |
| L5 | $50 | 200 | Assistant + voice + RAG | 30d |
| L6 | $75 | 400 | Assistant + custom prompts | 60d |
| L7 | $100 | 800 | + **Agent Mode** | 90d |
| L8 | $250 | 2000 | + priority queue | 90d |
| L9 | $500 | 5000 | + **Robot Mode** | 180d |
| L10 | $1000 | Unlimited | + custom KB upload | 180d |

15-day free L10 trial available once per user.

---

## 🛡 4-Gate Access Control

Every AI call passes 4 gates in `aiAccessControl.js` middleware:

```
Gate 1: AUTH       → JWT valid? user exists?
Gate 2: AI LEVEL   → user tier ≥ required for this module/mode?
Gate 3: STL        → user STL ≥ required for this industry-risk?
Gate 4: QUOTA      → today's usage < tier daily cap?
+ Optional industry filter (PK/halal/age) for sensitive content
```

---

## 🎨 User Surfaces

### Web (`apps/web/app/`)
- `/` — premium dark home with Section 7.5 EHB Dev AI promo card + Section 2.5 banner
- `/dev-ai` — dedicated landing with full UX (sidebar · STL filter · mode chips · intent strip · file upload · Live Canvas · TTS · profile chip)
- `/ai-marketplace` — service catalog by trust tier
- `/ai-subscription` — 11-tier plans
- `/admin/ai-quality` — feedback dashboard
- Top nav has 🤖 EHB Dev AI gold pill

### Mobile (`apps/mobile/`)
- v1: hero · 6 modules · chat · TTS · haptics
- v2: biometric auth · push notifications · offline KB cache · typed API client

### API (`services/api/src/routes/ai.route.js`)
- `POST /api/ai/route` — single entry · Gate-protected · forwards to ai-core
- `POST /api/ai/quota` — check + decrement
- `GET /api/ai/intents` — list 8 user intents

### Edge (CloudFlare Workers · `infra/cloudflare/edge-ai-worker.js`)
- 270+ POPs · KV cache top 1000 queries · Workers AI Llama 3 8B for L0 simple queries · falls back to origin

### White-label (`apps/web/app/white-label/`)
- `/api/white-label/*` tenant management
- `/white-label` admin dashboard for founder
- Per-tenant: custom subdomain · branding · API key · usage quota

---

## 🌐 5-Phase Plan (all 100% shipped)

### Phase 1 — Core + Education AI ✅
AI Core + 6 modules + widget + Smart Boxes + Multi-AI Boxes + 11-tier sub + memory + agent + voice + 37 industry classification

### Phase 2 — Polish + feedback ✅
Anti-repetition · 👍/👎 · `/admin/ai-quality` · WhatsApp referral · home Section 2.5 + 7.5 + `/dev-ai` page

### Phase 3 — Growth + Founder dashboard ✅
`/founder` · backend + role gate · daily brief cron · approve actions · `/changelog` · `/beta` · `/growth` · onboarding 5-touchpoint · `/power` (L10)

### Phase 4 — Automation + scaling ✅
Worker BullMQ · KB ingestion · analytics aggregations · production Dockerfiles · Mongo replica set + Redis Sentinel · Fly.io configs · CI/CD · ClickHouse · microservice split · Mongo→CH migration cron · Mobile v2 · smoke test

### Phase 5 — Global expansion ✅
Multi-language (en · ur · ar · tr) · country KB (AE, SA) · Polkadot mainnet anchor · CloudFlare Workers edge AI · SOC 2 + GDPR + PDPL compliance · white-label SDK · region replicas

---

## 📋 Linked canonical files

- `PRODUCTION-BLUEPRINT.md` — 945-line execution blueprint (10 sections)
- `AI-ARCHITECTURE-PREMIUM.md` — code-level architecture
- `AI-LEVEL-SYSTEM.md` — STL ≠ AI Level lock + 11-tier
- `AI-MEMORY-SYSTEM.md` — 3-layer memory
- `AI-AGENT-MODE.md` — agent engine + 8 tools
- `AI-PROMPT-TEMPLATES.md` · `AI-PROMPTS.md` — module prompts
- `AI-SAFETY.md` — content moderation
- `AI-CAPABILITIES.md` — feature matrix
- `AI-COSTS.md` — token cost calc
- `EDUCATION-AI-QUALITY.md` — quality bar
- `WHATSAPP-REFERRAL-SYSTEM.md` — referrals
- `AI-QUALITY-DASHBOARD.md` — `/admin/ai-quality`
- `NEXT-PHASES-ROADMAP.md` — discipline lock
- `15-ui-system/DEV-AI-PAGE-UX-FLOW.md` — `/dev-ai` UX spec
- `15-ui-system/INDUSTRIES-PORTAL.md` — 🌐 top-nav Industries pill + `/industries` hub
- `15-ui-system/EDUCATION-AI-DASHBOARD.md` — flagship `/education` dashboard (5-step picker · split book reader · AI tutor · STL trust · exam)
- `15-ui-system/FOUNDER-CONTROL-PANEL.md` — `/founder` spec
- `15-ui-system/POWER-USER-PORTAL.md` — `/power` spec
- `15-ui-system/GROWTH-ENGINE.md` — `/growth` spec
- `15-ui-system/WHITE-LABEL-SDK.md` — `/white-label` spec
- `15-ui-system/PUBLIC-CHANGELOG.md` — `/changelog` spec
- `0-index/PRODUCTION-LAUNCH-CHECKLIST.md` — go/no-go gates
- `16-compliance/COMPLIANCE-CHECKLIST.md` — SOC 2 + GDPR + PDPL

---

## 📊 Success metrics (locked KPIs)

| Stage | KPI | Target |
|-------|-----|--------|
| Beta | First 50 users · 👍 ≥ 75% | ✅ ready |
| Public launch | Day-7 retention ≥ 35% · paid conv ≥ 5% | Q3 2026 |
| Scale | 10K daily AI calls · $5K MRR · 99.5% uptime | Q4 2026 |
| Global | 100K MAU · 3+ countries · $50K MRR | Q2 2027 |

---

## 🚫 Zero-tolerance rules

1. No duplicate AI systems — everything routes through `ai-core`
2. No module bypasses memory or STL gate
3. Never modify STL formula without regenerating 58 gold-master tests
4. Never store raw PII in `ai_logs` — hash userId, redact emails/phones
5. Every prompt change requires version bump in code comment + canonical doc update
6. Free L0 (3 calls/day) is non-negotiable forever
7. STL ≠ AI Level forever — never collapse them
8. Memory off toggle is sacred — when ON, NO writes to Redis or Mongo

---

*EHB Dev AI Master Plan v2.0 · LOCKED 2026-05-04 · Owner: Founder + AI Lead*
