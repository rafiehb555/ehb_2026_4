# EHB Technologies (Pvt.) Ltd. — Founder Master Plan v1.0

> **Status:** 🔴 LOCKED v1.0 · 2026-05-06 (Round 16) · 17-section professional standard
> **Authority:** Founder Round 1-15 verbal locks + Round 16 default acceptance
> **Audience:** Founder · Investors · Legal counsel · Dev team · Master applicants
> **Pilot launch:** **June 5, 2026**
> **Document purpose:** Single share-ready document covering the entire EHB franchise model end-to-end

---

## 📋 TABLE OF CONTENTS

1. [Project Overview](#1-project-overview)
2. [Project Goals](#2-project-goals)
3. [User Types](#3-user-types)
4. [Features List](#4-features-list)
5. [User Flow](#5-user-flow)
6. [Pages & Screens](#6-pages--screens)
7. [Database Structure](#7-database-structure)
8. [API Structure](#8-api-structure)
9. [AI Logic](#9-ai-logic)
10. [Admin Controls](#10-admin-controls)
11. [Security Requirements](#11-security-requirements)
12. [Integrations](#12-integrations)
13. [Automation Rules](#13-automation-rules)
14. [Revenue Model](#14-revenue-model)
15. [Development Phases](#15-development-phases)
16. [Testing Requirements](#16-testing-requirements)
17. [Deployment Instructions](#17-deployment-instructions)
18. [Glossary](#18-glossary)
19. [Founder action items](#19-founder-action-items)
20. [Pilot launch checklist](#20-pilot-launch-checklist)

---

## 1. PROJECT OVERVIEW

**Name:** EHB Technologies (Pvt.) Ltd.

**Tagline:** *"Education + Business super-app · One Platform · 38 Industries · Infinite Trust"*

**Founder:** Muhammad Rafi

**One-line definition:**
> EHB is a Pakistan-first, AI-governed, multi-industry trust marketplace that connects customers with verified service providers through a 5+1 tier franchise hierarchy, with built-in compliance, dispute resolution, and reputation systems.

**What it is:**
- **Education + Business** super-app (Phase 1 · Health deferred to Phase 2)
- **5+1 tier franchise hierarchy**: Country → Corporate → Master → Sub → Online + Agent (internal)
- **Pakistan = EHB Core** (single legal entity for Phase 1)
- **Performance Score** based trust system (0-100 with STL L1-L10 dual mapping)
- **Anti-MLM hardened**: service-only commissions · no recruitment income · transparent ledger
- **Federated global ecosystem** ready (Phase 3 multi-country expansion)

**What it is NOT:**
- ❌ NOT a marketplace clone (FoodPanda · Daraz · Careem)
- ❌ NOT MLM (no recruitment income · no binary)
- ❌ NOT a single-industry platform (38 industries planned · 2 in pilot)
- ❌ NOT a payment-only platform (full ecosystem governance)

**Tech stack:** Node.js 20 + Express + PostgreSQL 16 + Next.js 14 + Tailwind CSS · single Express monolith for Phase 1 · UUID PKs · /api/v1/ versioned APIs · JWT + sessions auth.

**Domain:** `www.ehb.com.co`
**Repository:** `github.com/ehb-tech` (private · Team plan)
**Hosting:** DigitalOcean Droplet (Phase 1) → Load Balancer + scaling Phase 2

---

## 2. PROJECT GOALS

### Phase 1 (this 30-day sprint)
- ✅ Ship **MES v1.2** (14 tables · 15 endpoints · 4 components) by **June 5, 2026**
- ✅ **5 Subs onboarded** in Islamabad/Rawalpindi · Lahore · Karachi · Faisalabad · Multan
- ✅ **2 industries active**: Education + Business (~16 services live · ~50 offerings)
- ✅ Pass **5/5 pilot KPIs** for 30 consecutive days:
  - NPS ≥ 40
  - Refund rate ≤ 5%
  - Settlement accuracy 100%
  - Complaint SLA ≥ 90% within 48h
  - System uptime ≥ 99.5%

### Phase 2 (post-pilot · 5/5 KPI gate triggers unlock)
- Activate full F1-F5 governance (15 governance docs implementations)
- Build LW1 Leaders Wallet system
- Expand CRB to 8 verification entity types
- Add Health pillar
- Multi-country expansion (UAE · KSA anchors)

### Phase 3 (year 2-3)
- Blockchain validator network
- EHBGC token utility activation (international)
- Full 38-industry rollout
- Federated AI governance per country

### Long-term vision
- Globally federated, AI-governed, multi-industry, trust-based operational ecosystem

---

## 3. USER TYPES

### Public-facing tiers (5 visible)

| Tier | Role | Investment | Revenue share | Quantity |
|------|------|------------|---------------|----------|
| **EHB Core** (= Pakistan Country) | Founder · global authority | Founder capital | 50% | 1 globally |
| **Country Franchise** (non-PK) | National operator | TBD Phase 2 | 10% | 1 per country |
| **Corporate Franchise** | Multi-region operator (manages 25 Masters) | TBD Phase 2 | TBD Phase 2 | 1 per multi-region cluster |
| **Master Franchise** | Territory holder (manages 25 Subs) | PKR 700K total | 10% | 1 per territory · 5-yr exclusive |
| **Sub Franchise** | Operational layer (3 tiers: Entry/Standard/Premium) | PKR 50K-200K + setup | 20% | Multiple per city |
| **Online Franchise** | Digital/remote layer · no office required | TBD Phase 2 (lower than Sub) | TBD Phase 2 | Unlimited |

### Internal-only tier (1 hidden)

| Tier | Role | Visibility |
|------|------|:----------:|
| **Agent** | Operational support · onboarding helpers · field operators · AI support · verification assistants | **Hidden from public** · NOT in marketing UI · NOT MLM-style |

### Other actor types

| Actor | Role |
|-------|------|
| **Customer** | End consumer · buys services |
| **Service Provider** | Teacher · CA · designer · etc · onboards via Sub |
| **DMO Operator** | Compliance officer (online or franchise-based) |
| **CRB Verifier** | Physical/digital verification specialist |
| **PSS Officer** | Internal security · emergency override authority |
| **AI Agents** | Sub AI · Master AI · CRB AI · etc · per layer |

**Total:** 5 public franchise tiers + 1 internal + 6 actor types = 12 user-type categories.

---

## 4. FEATURES LIST

### Pilot (Phase 1) features

#### Authentication
- CNIC + phone OTP registration
- JWT-based login with sessions table
- Logout with session revocation
- 4-tier role enum (customer · agent · sub · master · core)

#### Franchise hierarchy
- 5+1 tier CRUD operations
- Auto-generated extended serial: `EHB-{COUNTRY}-{INDUSTRY}-{REGION}-{PHASE}-{TIER}-{SEQ}`
- Custom display name (editable once · serial immutable)
- Pakistan special: 1 row representing EHB Core

#### Order flow
- Customer browses by industry/region/Sub
- Order placement with JazzCash payment
- Escrow hold (separate table per order)
- 8-step lifecycle: Discovery → Selection → AI Routing → Payment → Assignment → Delivery → Confirmation → Settlement

#### Settlement Engine
- 5-way external split (HQ 50 / Sub 20 / Master 10 / Agent 10 / Reserve 10)
- Sub internal 5-way split (Owner 40 / Sales 25 / Support 15 / Office 10 / Tax 10)
- Edge cases Q3.1-Q3.5 (agent-less · master-less · solo Sub · cross-territory)
- Refund matrix (non-delivery 50/50 · quality 100% Sub · etc.)
- Compensating txn pattern (no in-place balance edits)

#### Performance Score (STL)
- Daily cron at 00:00 PKT
- Formula: Rating × 30% + Speed × 25% + Completion × 25% + ComplaintInverse × 20%
- Dual-mode display: Score 0-100 + STL L1-L10
- Band consequences: 90-100 = Excellent +5 daily orders · <60 = -50% routing

#### Complaints
- Customer files via UI
- 48h SLA (Sub responds → Master review → HQ binding)
- 4h escalation cron (auto-escalates if Sub doesn't respond)
- Audit log on every state change

#### CRB Basic (Phase 1)
- User CNIC verification (NADRA Verisys mock in W2 · real Phase 2)
- Verification status visible on profile

#### Anti-fraud
- 4 hard-coded fraud rules: DUP_DEVICE · HIGH_REFUND · COMPLAINT_CLUSTER · VELOCITY
- Daily fraud scan cron at 00:30 PKT

#### Audit
- Append-only `audit_events` table
- Hash chain integrity (each row references previous row's hash)
- All authenticated mutations logged

#### Dashboards
- 4 dashboard pages (User · Sub · Master · Admin)
- 3 cards + 1 chart + 1 table pattern
- Role-aware data scoping

### Phase 2 features (post-pilot · deferred)

- Leaders Wallet (LW1)
- 8 CRB entity types (users · products · brands · profiles · companies · teachers · doctors · service providers)
- Public Trust Profile (sharable URLs · QR codes)
- Premium compliance plans
- Auto-license generation
- AI auto-enforcement (with explainability)
- Recovery / rehabilitation flow
- Blacklist sharing across industries
- Remote compliance workforce
- Multi-country support
- Multi-currency + crypto
- EHBGC token utility
- 38 industries full rollout
- Auto-opportunity creation
- Dynamic pricing engine

---

## 5. USER FLOW

### Customer happy path (pilot)

```
1. Visit ehb.com.co (Home page · marketing)
   ↓
2. Browse services by industry/city
   ↓
3. Select service → see pricing + Sub details + reviews
   ↓
4. Click "Book" → register if not logged in (CNIC + phone OTP)
   ↓
5. Place order → JazzCash payment
   ↓
6. Funds enter escrow → Sub gets notified
   ↓
7. Sub assigns service provider · executes service
   ↓
8. Customer marks delivered + rates 1-5★
   ↓
9. Settlement runs → splits credited to wallets
   ↓
10. (If complaint) Customer files via UI → 48h SLA → resolution
```

### Sub onboarding flow (3-week · 7 steps)

```
Day 1     · Apply via Master portal + PKR 2K refundable fee
Day 2-5   · Master review · CNIC NADRA Verisys · 2 references
Day 6-8   · 90-min online assessment (60/100 minimum)
Day 9-10  · 30-min Master interview
Day 11-13 · Sign Sub Agreement · pay franchise fee + initial deposit
Day 14-19 · 5-day training (Master + HQ content team)
Day 20-21 · Setup dashboard · hire team · test order flow → GO LIVE
```

### Master onboarding flow (6-week · 8 steps)

See `EHB-FRANCHISE-CANONICAL-V2.md` §5 for full detail.

### Complaint flow

```
Customer files → status=open · sla_due_at=NOW()+48h
   ↓ (Sub responds within 4h)
status=sub_response
   ↓ (if unresolved · 4h cron auto-escalates)
status=master_review
   ↓ (Master decides)
resolved · escalated · refunded
```

### Settlement flow

```
Order delivered → settlement engine triggered
   ↓
Insert settlements row (total)
   ↓
Insert settlement_splits rows (5-way external + 5-way Sub internal)
   ↓
Update wallet balances per split
   ↓
escrow.status = 'released'
   ↓
audit_events row 'settlement_completed' with hash chain
```

---

## 6. PAGES & SCREENS

### Pilot customer-facing pages (5 LOCKED · Round 16)

| Page | Path | Purpose |
|------|------|---------|
| **Home / Landing** | `/` | Marketing · service browse · trust signals |
| **Service detail** | `/service/[id]` | Description · price · Sub info · reviews |
| **Order placement** | `/order/new` | Cart · address · JazzCash payment |
| **Order tracking** | `/order/[id]` | Status timeline · delivery proof · rate button |
| **Complaint filing** | `/complaint/new` | File complaint with order context · attach proof |

### Pilot dashboard pages (4 LOCKED · MES v1.1)

| Page | Path | Audience |
|------|------|----------|
| **User dashboard** | `/dashboard/user` | Customer's orders · complaints · profile |
| **Sub dashboard** | `/dashboard/sub` | Revenue · score · open complaints · queue |
| **Master dashboard** | `/dashboard/master` | Subs in territory · region revenue · escalations |
| **Admin dashboard** | `/dashboard/admin` | All-region · system health · DMO queue |

**Pattern (locked):** 3 cards (Revenue · Score · Open Complaints) + 1 chart (revenue trend 30d) + 1 table (last 10 complaints).

### UI Style (LOCKED · Round 16 hybrid)

| Page set | Style |
|----------|-------|
| Homepage / marketing / public-facing | **Microsoft Fluent / MS Store style** |
| Franchise dashboards (Sub/Master/Country) | **iOS Classic + Diamond Dual Theme** (plastic coating · 3-layer gloss) |
| Internal/admin/DMO/CRB | **Dark Glass legacy** (#0C0E1A · purple/teal accents) |

### Phase 2 pages (deferred)
- Wallet details · Premium subscriptions · Trust profile public sharing · Blockchain proof viewer · Multi-language · Map heatmap · Auto-opportunity carousel · Brand registry · Education AI book reader (existing · not in pilot)

---

## 7. DATABASE STRUCTURE

**See:** `_active-v2.0/PHASE-1-MES-ARCHITECTURE.md` v1.2 for full DDL with indexes and constraints.

### 14 tables in Phase 1

| # | Table | Rows expected (pilot) | Purpose |
|---|-------|----------------------:|---------|
| 1 | `users` | ~500 | Identity (CNIC + phone) |
| 2 | `sessions` | ~3000 (rolling) | JWT session tracking with revoke |
| 3 | `franchises` | ~10 | 5+1 tier hierarchy · Pakistan = Core row · 5 Master rows · 5 Sub rows |
| 4 | `orders` | ~2000 (pilot 30d) | Customer orders |
| 5 | `wallets` | ~50 | Per-user/franchise/reserve balances |
| 6 | `wallet_txns` | ~20,000 | Every credit/debit (append-only) |
| 7 | `escrow` | ~2000 (rolling) | Per-order escrow state |
| 8 | `settlements` | ~2000 | Per-order settlement summary |
| 9 | `settlement_splits` | ~20,000 | Normalized split rows (5-way × 2 = 10 per order) |
| 10 | `score_history` | ~300 (10 franchises × 30 days) | Daily score per franchise |
| 11 | `complaints` | ~100 (5% rate) | Customer complaints |
| 12 | `fraud_flags` | ~10-50 | Daily fraud detector hits |
| 13 | `audit_events` | ~50,000 | Hash-chained audit log |
| 14 | `entity_links` | <100 | Phase 2 graph placeholder + manual fraud-ring entries |

### Key columns
- All PKs = UUID (`gen_random_uuid()`)
- All timestamps = `TIMESTAMPTZ DEFAULT NOW()`
- Schema versioning via migration tool
- `franchises.tier` ENUM: country · corporate · master · sub · online_franchise · agent
- `franchises.is_core` BOOLEAN: TRUE only for the 1 Pakistan-Country row
- `franchises.is_internal` BOOLEAN: TRUE for Agent rows (hidden from public UI)

---

## 8. API STRUCTURE

**See:** `_active-v2.0/PHASE-1-MES-ARCHITECTURE.md` v1.2 §"BASIC API DESIGN" for endpoint specs.

### 15 endpoints (Phase 1 · /api/v1/ versioned)

| Group | Endpoints |
|-------|-----------|
| **Auth (4)** | `POST /auth/register` · `POST /auth/verify-otp` · `POST /auth/login` · `POST /auth/logout` |
| **Franchise (3)** | `POST /franchises` · `GET /franchises/:id` · `GET /franchises/:id/children` |
| **Order + Settlement (4)** | `POST /orders` · `POST /orders/:id/pay` · `POST /orders/:id/deliver` · `GET /orders/:id` |
| **Score (1)** | `GET /franchises/:id/score` |
| **Complaints (3)** | `POST /complaints` · `PATCH /complaints/:id` · `GET /complaints` |
| **Dashboard (1)** | `GET /dashboard` |

### Standard response format (LOCKED)

**Success:** plain JSON · HTTP 200/201

**Error:**
```json
{ "error": { "code": "PERMISSION_DENIED", "message": "...", "request_id": "uuid" } }
```

### 9 locked error codes
`AUTH_REQUIRED` · `INVALID_TOKEN` · `PERMISSION_DENIED` · `NOT_FOUND` · `VALIDATION_FAILED` · `SETTLEMENT_LOCKED` · `ESCROW_INVALID` · `RATE_LIMITED` · `INTERNAL_ERROR`

### Express middleware stack (LOCKED)
```
requestId → auth → rbac → handler → audit → error
```

### Phase 2 endpoints (deferred · ~25 more)
CRB verification · pricing · traffic projection · auto-opportunities · licenses · brand registry · industry phase status · LW1 leader credits · etc.

---

## 9. AI LOGIC

### Phase 1 AI scope (minimal · scope-disciplined)

**Active in pilot:**
- 4 hard-coded fraud rules (no ML · just SQL pattern-match)
- Daily Score cron (4-factor formula)
- Daily fraud scan cron

**NOT in pilot:**
- Real ML / LLM integration
- AI Match (routing engine)
- AI Marketplace
- EHB Dev AI
- AI auto-enforcement

### Phase 2 AI architecture (post-pilot)

| AI Layer | Purpose |
|----------|---------|
| **Sub AI Agent** | Complaint sorting · local support · onboarding · translations |
| **Master AI Agent** | Sub performance · territory analytics · escalation routing |
| **Corporate AI Agent** | Cross-Master analytics · fraud detection · compliance review |
| **Country AI Agent** | National-scale insights · regulatory tracking |
| **CRB AI Agent** | Verification scoring · doc analysis · anomaly detection |
| **Online AI Agent** | 24/7 operator augmentation · remote workforce coordination |

### AI auto-enforcement (Phase 2 only · per F4 lock)

| Action | AI authority |
|--------|:-----------:|
| Auto-freeze payouts | ✅ |
| Auto-suspend ≤7 days | ✅ |
| Risk escalation | ✅ |
| Generate compliance reports | ✅ |
| Recommend penalties | ✅ |
| **Permanent ban** | ❌ Core only |

### Explainability requirement (Phase 2 lock)
Every AI action MUST log: model version · confidence · trigger factors · recommendation → `audit_events.payload_json`. Compatible with future UATIG governance graph.

---

## 10. ADMIN CONTROLS

### Authority matrix (LOCKED · F1 + F4)

| Action | Master | Corporate | Country | Core | PSS |
|--------|:------:|:---------:|:-------:|:----:|:---:|
| Suspend lower tier (≤7 days) | ✅ | ✅ | ✅ | ✅ | ✅ Emergency |
| Freeze payouts | ✅ (4h) | ✅ (4h) | ✅ (4h) | ✅ Final | ✅ Emergency |
| Revoke session access | ✅ lower | ✅ lower | ✅ lower | ✅ All | ✅ Emergency |
| Manual STL override | ❌ | ❌ | ❌ | ✅ (with admin review) | ✅ Emergency |
| **Permanent ban** | Recommend only | Recommend only | Investigate | ✅ Final | Recommend only |
| Reset entire country STL | ❌ | ❌ | ❌ | ✅ (with admin review) | ❌ |
| Disable country | ❌ | ❌ | ❌ | ✅ Sole | ✅ Emergency |
| AI rule changes | ❌ | Propose | Propose | ✅ Approve | ❌ |

### Termination flow (LOCKED)
```
Master/Corporate recommendation → Country investigation → HQ + PSS review → Core final approval → Permanent termination
```

### Emergency global controls (Core only · LOCKED · F5)
- Emergency shutdown ecosystem
- Freeze global payouts
- Disable countries
- Isolate regions
- Force STL reset (with admin review)
- Invalidate verifications globally

---

## 11. SECURITY REQUIREMENTS

### Authentication
- JWT (HS256) with `jti` claim
- Sessions table tracks `jti` · supports revoke
- bcrypt cost 12 (if password used · OTP-only in Phase 1)
- CNIC NADRA Verisys mandatory all tiers

### Authorization
- RBAC middleware in 6 enum tiers (customer · agent · sub · master · corporate · country · core)
- Region-scoped data (Master sees own region · Sub sees own zone · Country sees own country)
- 403 returned with standard error envelope on permission deny

### Network
- HTTPS-only (TLS 1.3)
- helmet middleware (CSP · HSTS · X-Frame-Options)
- CORS configured (allow `ehb.com.co` + dev origins only)
- Rate limiting per endpoint (locked tiers in W1-T10)

### Application
- All SQL parameterized (no string concat)
- XSS protection in frontend
- npm audit clean
- `.env` never committed
- 256-bit JWT secret · rotated quarterly

### Audit
- Append-only `audit_events` table
- Hash chain integrity (verify pass mandatory pre-launch)
- All authenticated mutations logged
- PII never logged

### Compliance
- Pakistan SECP · Competition Act 2010 · Contract Act 1872 · PECA 2016 · PDPB 2023
- Phase 2: GDPR readiness (when expanding)
- OWASP Top 10 checklist signed off pre-launch

---

## 12. INTEGRATIONS

**See:** `_active-v2.0/EHB-INTEGRATIONS.md` for full canonical.

### Phase 1 LOCKED

| Service | Provider | Use |
|---------|----------|-----|
| **Email** | AWS SES | OTP backup · welcome · alerts · payouts |
| **SMS** | Local Pakistan provider (Telenor recommended) | Phone OTP · order confirmations |
| **Maps** | Google Maps Platform | Location · tracking · "near me" |
| **Payment** | JazzCash sandbox (W3) → live | Customer payments · webhook |
| **KYC** | NADRA Verisys (mock W2 · real Phase 2) | CNIC verification |

### Phase 2 (deferred)
WhatsApp Business · Stripe · Binance Pay · Twilio · Plaid

### Cost projection (pilot)
~$23 + PKR 5K monthly = ~PKR 12K/month total integration cost

---

## 13. AUTOMATION RULES

### 3 critical crons (LOCKED)

| Cron | Schedule | What it does |
|------|----------|--------------|
| **Score recompute** | `0 0 * * *` (00:00 PKT daily) | 4-factor formula per franchise · update `franchises.performance_score` · insert `score_history` |
| **Fraud scan** | `0 30 0 * * *` (00:30 PKT daily) | Run 4 hard-coded fraud rules · insert `fraud_flags` |
| **Escalation** | `*/5 * * * *` (every 5 min) | Auto-escalate complaints past 4h SLA |

### Per-event automations
- Order paid → escrow row created · audit log
- Order delivered → settlement engine triggered · settlement_splits inserted · wallets updated · audit log
- Complaint filed → notification to Sub · SLA timer started
- Score band crossed → routing % adjusted · audit log
- Fraud flag raised → relevant tier notified
- Session revoked → subsequent JWT auth fails

### Edge cases (LOCKED · Q3.1-3.5)
- Q3.1 Agent-less → Reserve gets 20%
- Q3.2 Master-less → Master share held in escrow per-territory
- Q3.3 Solo Sub → Internal pools held until staff hired
- Q3.5 Cross-territory → Sub's Master earns

---

## 14. REVENUE MODEL

### Per PKR 10,000 order (illustrative)

```
Customer pays PKR 10,000 → escrow held
                              ↓
            Service delivered + customer confirms
                              ↓
                    Settlement engine runs
                              ↓
   ┌──────────┬──────────┬──────────┬──────────┬──────────┐
   HQ 50%    Sub 20%   Master 10%  Agent 10%  Reserve 10%
   PKR 5K   PKR 2K    PKR 1K       PKR 1K     PKR 1K
              ↓
              Sub internal split (PKR 2K · mandatory):
              Owner profit  40% = PKR 800
              Sales pool    25% = PKR 500
              Support pool  15% = PKR 300
              Office ops    10% = PKR 200
              Tax + reserve 10% = PKR 200
```

### Pilot revenue projection (30 days)

| Scenario | Orders | GMV | HQ revenue (50%) |
|----------|-------:|----:|------------------:|
| Conservative | 100 | PKR 500K | PKR 250K |
| Realistic | 250 | PKR 1.25M | PKR 625K |
| Optimistic | 500 | PKR 4M | PKR 2M |

### Master earnings (annual · Year 1 realistic)

| Subs under Master | Monthly city revenue | Master earns (10%) | Annual |
|------------------:|--------------------:|--------------------:|-------:|
| 5 | PKR 5M | PKR 500K | PKR 6M |
| 10 | PKR 10M | PKR 1M | PKR 12M |
| 20 | PKR 20M | PKR 2M | PKR 24M |
| 40 | PKR 40M | PKR 4M | PKR 48M |

### Franchise fees (one-time)
- Master: PKR 200K + ~500K setup (~PKR 700K total)
- Sub: PKR 50K (Entry) / 100K (Standard) / 200K (Premium) + ~200K setup
- Agent: PKR 2K onboarding
- Renewal: 50% of original

### Phase 2 additional revenue
- DMO subscription monthly (Phase 2)
- Premium compliance plans
- Auto-license fees
- Premium AI tier subscriptions

---

## 15. DEVELOPMENT PHASES

### 4-week sprint plan to pilot (LOCKED)

| Sprint | Window | Theme | Deliverable |
|--------|--------|-------|-------------|
| **W1** | May 7-13 | Foundation | Login · users · franchises · 14-table schema · audit · RBAC · security |
| **W2** | May 14-20 | Trust & Compliance | STL daily cron · complaints · CRB basic · 4h escalation · 4 fraud rules · trust profile · compliance dashboard |
| **W3** | May 21-27 | Treasury | Wallets · escrow · JazzCash · Settlement Engine wiring · 5-way + Sub internal splits · refunds · payout cron |
| **W4** | May 28 - Jun 3 | Stabilization | Monitoring · 5 pilot Subs onboarding · dashboard polish · E2E test · backup/DR · runbook · launch checklist · sign-off |
| **PILOT** | June 5 | Launch | 5 Subs go live in 5 cities |

**See:** `_planning/W1-FOUNDATION-TICKETS.md` (10 tickets · 83 SP) and `_planning/W2-TRUST-COMPLIANCE-TICKETS.md` (8 tickets · 75 SP) for detailed dev work.

### Phase 2 unlock trigger
**5/5 KPIs for 30 consecutive days** post-launch (NPS≥40 · refund≤5% · settlement 100% · SLA≥90% · uptime≥99.5%) → Core authorizes Phase 2 work begins.

### Phase 2 build queue
- LW1 Leaders Wallet
- CRB 8 entity types
- F4 advanced compliance
- F5 multi-country
- 38 industries expansion
- AI agents per layer
- Advanced governance docs (15 docs in `_uploads-source/_governance/`)

---

## 16. TESTING REQUIREMENTS

**See:** `_active-v2.0/EHB-TESTING-STRATEGY.md` for full strategy.

### 6-layer approach
1. **Unit tests** (Jest · 80% coverage target)
2. **Integration tests** (Supertest)
3. **E2E tests** (Playwright)
4. **Load tests** (k6 · 50 concurrent users · 30 RPS pilot scale)
5. **Security tests** (OWASP Top 10 + external pentest)
6. **UAT** (5 pilot Subs + 5 friendly customers · W4)

### Per-sprint focus
- W1: Unit tests (auth · users · franchises · RBAC · audit · schema)
- W2: Integration (Score cron · complaints · escalation · CRB · fraud)
- W3: **CRITICAL** Settlement (58 gold-master tests + Q3.1-3.5 + load test)
- W4: E2E + UAT + pentest + mobile responsive

### Pilot launch gates (Jun 4)
- All E2E paths green
- Load test pass · OWASP Top 10 ✓ · UAT signed off · mobile ✓ · pentest ≤medium issues only

---

## 17. DEPLOYMENT INSTRUCTIONS

### Phase 1 setup (W1-W2)

**Hosting:** DigitalOcean Droplet (Ubuntu 22.04 · 2GB RAM · $24/mo)
- PostgreSQL 16 with `pgcrypto` extension
- Node.js 20 + Express monolith
- Next.js 14 frontend (same droplet · or Vercel for frontend if budget allows)
- HTTPS via Let's Encrypt
- Domain `ehb.com.co` pointed to droplet IP

### CI/CD (W2-W3)
- GitHub Actions on push to `main`
- Run: lint · unit tests · integration tests · build
- Deploy: SSH to droplet · pull · run migrations · restart with PM2/systemd

### Database (W1)
- Daily Postgres backup cron (7-day retention)
- Backup destination: DO Spaces (S3-compatible · ~$5/mo)
- Manual restore tested before pilot launch

### Monitoring (W4)
- Prometheus + Grafana on droplet
- Alerting via email (AWS SES) for:
  - Uptime drop
  - Error rate spike
  - DB CPU > 80%
  - Disk > 80%

### Backup + Disaster Recovery
- Daily Postgres dump
- Weekly off-site copy
- Manual restore drill before pilot launch
- RPO: 24 hours · RTO: 4 hours

### Phase 2 deployment evolution
- DigitalOcean Load Balancer
- Multi-droplet (or DO App Platform)
- Read replicas
- Redis cache layer
- CDN for static assets

---

## 18. GLOSSARY

| Term | Definition |
|------|------------|
| **EHB** | Education + Health + Business · the parent ecosystem brand |
| **EHB Core** | The Pakistan-based legal entity that operates as Country Franchise of Pakistan + global authority |
| **Country Franchise** | National-level franchise · 1 per country (Pakistan = EHB Core directly) |
| **Corporate Franchise** | Multi-region franchise managing 25 Masters |
| **Master Franchise** | Territory holder · 1 per city/zone · manages 25 Subs · 5-yr exclusive |
| **Sub Franchise** | Operational franchise · 3 tiers · multiple per city |
| **Online Franchise** | Digital/remote franchise · no physical office · global-friendly |
| **Agent** | Internal operational role · NOT public · NO commission chain visibility |
| **STL** | Service Trust Level · L1-L10 dual-mapped from Performance Score 0-100 |
| **Performance Score** | 0-100 score · daily cron · 4-factor formula |
| **MES** | Minimum Executable System · Phase 1 pilot scope (14 tables · 15 endpoints · 4 components) |
| **DMO** | Operations / dashboard / online compliance office · platform-level operational tier |
| **CRB** | Compliance + Reputation + Branding · ecosystem-wide trust verification authority |
| **PSS** | Internal security/enforcement authority · operates under HQ · emergency override |
| **JPS** | Jobs / Placement / Skills · employment marketplace |
| **LW1** | Leaders Wallet v1 · performance incentive reserve wallet |
| **EHBGC** | EHB Global Coin · token utility (Phase 2 international optional) |
| **GERSF** | Global Expansion & Regional Sovereignty Framework · F5 governance |
| **Anti-MLM** | No recruitment income · service-only commissions · transparent ledger · anti-pyramid |

---

## 19. FOUNDER ACTION ITEMS

### Critical · before May 7 (W1 start)
- [ ] Hire/confirm 2 devs (1 backend · 1 frontend) · receive W1 ticket pack
- [ ] Provision DigitalOcean account
- [ ] Provision GitHub Org `ehb-tech` Team plan
- [ ] Decide: AWS account creation (or use Pakistan AWS partner)

### Critical · before May 21 (W3 start)
- [ ] Upload Settlement Engine v1 zip (Q10.7 lock)
- [ ] Provision JazzCash sandbox credentials
- [ ] Decide: SMS provider (Telenor / Jazz / Brevo)
- [ ] Confirm Pakistan SECP business account ready

### Critical · before May 28 (W4 onboarding)
- [ ] Identify 5 pilot Subs (CNIC verified · diverse cities)
- [ ] Sign legal Master + Sub agreements (Q13.1 retainer)
- [ ] Confirm pilot industries (Education + Business per Round 16 lock · or expand)
- [ ] Edit `_active-v2.0/EHB-PILOT-SERVICE-CATALOG.md` (24 services drafted · founder edits)

### Critical · before June 5 (Pilot launch)
- [ ] Marketing soft-launch in 5 pilot cities
- [ ] Customer service team ready (1-2 people)
- [ ] Founder demo + sign-off (Jun 4)
- [ ] Pentest report received and addressed

### Phase 2 preparation (post-pilot)
- [ ] Legal review batch (12 items in F5 canonical)
- [ ] Foreign capital decisions (F5-Q12)
- [ ] Country expansion country list (F5)
- [ ] EHBGC token activation review

---

## 20. PILOT LAUNCH CHECKLIST (June 4 · go/no-go)

### Technical (all required)
- [ ] All W1-W4 tickets at `done` status
- [ ] All 14 tables migrated to production DB
- [ ] All 15 endpoints respond correctly
- [ ] All 3 crons running on schedule
- [ ] Daily backup tested (restored once successfully)
- [ ] Monitoring stack alerting verified
- [ ] HTTPS working on `ehb.com.co`
- [ ] Load test pass (50 concurrent · 30 RPS · <500ms P95)
- [ ] OWASP Top 10 checklist signed
- [ ] Pentest report received (medium-or-better risks fixed)

### Operational (all required)
- [ ] 5 pilot Subs onboarded (CNIC verified · Master assigned · trained)
- [ ] Master(s) trained and active
- [ ] Customer service team ready
- [ ] Operations runbook printed and shared
- [ ] On-call rotation set
- [ ] Founder demo completed (Jun 4)

### Legal + financial (all required)
- [ ] Master agreements signed (notarized)
- [ ] Sub agreements signed
- [ ] Pakistan SECP business account active
- [ ] JazzCash live merchant account active (post-sandbox)
- [ ] Q13.1 law firm retainer engaged
- [ ] Insurance reviewed (Phase 2 commitment OK)

### Marketing (all required)
- [ ] Home page polished (Microsoft Fluent style)
- [ ] 16 services listed across Education + Business
- [ ] Pricing visible (range public · exact post-KYC)
- [ ] Social media accounts set up (Facebook · Instagram for PK market)
- [ ] WhatsApp business number active
- [ ] Anti-MLM compliant marketing copy reviewed

### Founder sign-off
- [ ] **Founder authorizes pilot launch** ← FINAL GATE

---

## 🎯 SUCCESS DEFINITION

Pilot is successful if:

1. **5/5 KPIs pass for 30 consecutive days** post-launch (Q11.1 lock)
2. **Pilot Subs report platform usable** (UAT signed off + ongoing satisfaction)
3. **Customers complete full lifecycle** (signup → order → delivery → review)
4. **No P0 incidents** (no money lost · no auth bypasses · no data leaks)
5. **Founder authorizes Phase 2** based on data

**On success → Phase 2 unlocks:**
- LW1 Leaders Wallet build
- CRB 8 entity types build
- 38 industries expansion
- Multi-country setup (UAE · KSA anchors)
- F4 advanced compliance
- AI agent topology
- Blockchain progressive activation
- 15 governance docs implementation

---

## 🔗 BINDING REFERENCES (canonical files)

### Active v2.0 (LOCKED)
- `_active-v2.0/PHASE-1-MES-ARCHITECTURE.md` v1.2 — execution scope
- `_active-v2.0/EHB-FRANCHISE-CANONICAL-V2.md` v2.1 — franchise model
- `_active-v2.0/STL-SCORE-MAPPING-V2.md` — Score formula
- `_active-v2.0/EHB-LEADERS-WALLET-V1.md` — LW1 (Phase 2 build)
- `_active-v2.0/EHB-CRB-INDUSTRY-FOUNDATION.md` — CRB Foundation (Phase 2 build)
- `_active-v2.0/EHB-F4-OPERATIONS-COMPLIANCE.md` — F4 (Phase 2 build)
- `_active-v2.0/EHB-F5-INTERNATIONAL-GOVERNANCE.md` — F5 (Phase 2 build)
- `_active-v2.0/EHB-INTEGRATIONS.md` — third-party integrations
- `_active-v2.0/EHB-PILOT-SERVICE-CATALOG.md` — pilot services (founder edit pending)
- `_active-v2.0/EHB-TESTING-STRATEGY.md` — 6-layer testing

### Planning (sprint-level)
- `_planning/IMPLEMENTATION-ROADMAP.md` — W1-W4 + pilot
- `_planning/W1-FOUNDATION-TICKETS.md` — 10 dev tickets
- `_planning/W2-TRUST-COMPLIANCE-TICKETS.md` — 8 dev tickets
- `_planning/F1-F5-MASTER-PLAN.md` — F1-F5 governance map

### System
- `0-index/EHB-MODEL-V2-PIVOT.md` — system pivot (parent)
- `0-index/AGENT-CONTEXT-BUNDLE.md` — agent navigation
- `0-index/CHANGE-LOG.md` — full audit trail (16 rounds · 233 tasks)

### Source documents (verbatim)
- `_uploads-source/EHB_Franchise_Master_Reference.docx`
- `_uploads-source/EHB_Revenue_Commission_Architecture.docx`
- `_uploads-source/EHB_Franchise_Agreement_Draft_v1.docx`
- `_uploads-source/_governance/01-15-*.md` (15 governance docs · Phase 2 reference)
- `_uploads-source/_execution-artifacts/2026-05-06-execution-artifacts.pdf` (294-page execution PDF)
- `_uploads-source/_governance-phases/2026-05-06-F1-F5-roadmap.docx` (F1-F5 source)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-06 (Round 16)** — LOCKED. Comprehensive 17-section founder master plan. Consolidates 16 rounds of governance + implementation work. Investor-share-ready · dev-team-handoff-ready · legal-review-ready. Built from 10 active canonicals + 4 planning docs + source archives. Pilot June 5 target.

---

*EHB Founder Master Plan v1.0 · LOCKED 2026-05-06 · "From idea to execution · 17 sections complete · pilot in 30 days"*
