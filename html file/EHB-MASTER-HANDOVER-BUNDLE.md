# EHB MASTER HANDOVER BUNDLE — v1.0

> **Generated:** 2026-06-04 · **Founder:** Muhammad Rafi · **Company:** EHB Technologies (Pvt.) Ltd.
> **Source machine:** Founder's primary development PC (D: drive)
> **Covers 4 projects:** `ehb_2026_3` · `EHB DEVELOPMENT 2026` · `ehb 2-2026` · `EHB-V1` (5-module monorepo)
>
> **Purpose:** This single file carries ALL development knowledge (architecture, flows, APIs, DB schemas,
> design systems, status, pending work) from the founder's existing EHB projects. It is meant to be given
> to an AI assistant (Claude) on a DIFFERENT PC where a NEW EHB project has been started, so that the AI
> can merge this legacy knowledge with the new project and redesign the combined system.

---

# SECTION 0 — MANDATORY INSTRUCTIONS FOR THE RECEIVING AI

You (the AI reading this on the new PC) MUST follow this protocol. Do not skip steps.

## 0.1 Who you are working with

- The founder, Muhammad Rafi, is **non-technical**. He expects you to think for him.
- Communicate with him in **Roman Urdu + English (bilingual, short sentences)**.
- All code, commits, docs and UI copy must be **English only**.
- Never dump walls of technical text on him — summarize, then ask one clear question at a time.

## 0.2 The Merge Protocol (STRICT ORDER)

**STEP 1 — Ingest both sides.**
Read this entire file. Then scan the NEW project on this PC (its docs, flows, schemas, code).
Build two internal pictures: (A) legacy system described in this file, (B) the new project as it exists here.

**STEP 2 — Extract flows from both sides.**
For each domain (onboarding, verification PSS→CRB→STL, marketplace/order, wallet/settlement,
franchise, complaints, jobs, AI services), write down the flow as implemented/specified in (A) and in (B).

**STEP 3 — COMPARE FIRST. DO NOT REDESIGN YET.**
Produce a **FLOW DIFFERENCE REPORT** and show it to the founder BEFORE doing any redesign or merge work.
The report must list, per flow:

| Flow | Legacy version (this file) | New project version | Difference type | Suggested resolution |
|---|---|---|---|---|
| (example) STL ladder | L0–L10, formula X | L1–L5, formula Y | CONFLICT | Founder must pick |

Difference types: `IDENTICAL` · `EXTENDED` (one side has more detail) · `CONFLICT` (they contradict) · `MISSING` (exists on one side only).

**STEP 4 — WAIT for the founder's decision.**
Present the differences in simple Roman Urdu + English. Ask him to choose per conflict
(or accept your recommended option, marked "Recommended"). Do not proceed silently.

**STEP 5 — Redesign the combined system.**
Only after approvals: merge both datasets and redesign flows so old + new data work together.
Honor the LOCKED items listed in §0.3. Keep an audit note of every decision taken.

**STEP 6 — Re-check.**
After redesign, re-run the comparison to confirm no flow was lost. List anything dropped and why.

## 0.3 LOCKED / PROTECTED items (do not change without explicit founder approval)

1. **STL formula** — protected by 58 gold-master regression tests in two projects (see §2.3 and §3.3). Any change must keep 58/58 passing or be explicitly re-approved.
2. **MIN-chain anti-fraud rule** — `FINAL_STL = MIN(productSTL, sellerSTL, companySTL, ownerSTL)`.
3. **Naming migrations** — `SQL → STL` (Service Trust Level) and `EDR → CRB` everywhere (except database-language words like PostgreSQL/MySQL). Auto-correct legacy text.
4. **Design tokens** — Dark glass theme `#0C0E1A / #13162A / #1A1D33`, purple `#7B6EF6`, DM Sans, radius 12/8/5-6 (see Section 6 for variants).
5. **Founder pivot 2026-05-06** (Project ehb_2026_3) — Pakistan-first Phase 1, 3 pillars, 4-tier franchise, PKR currency. The newest canonical direction; older 38-industry/5-tier material is context, not target.
6. **No "basic" UI** — auto-upgrade rule: every shipped UI element gets glass card + icon + chip + motion + drill-in.

## 0.4 Known internal conflicts ALREADY present between the four legacy projects

These four projects evolved over time and do NOT fully agree with each other. When you build your
difference report, also use this table — the founder must eventually unify these too:

| Topic | ehb_2026_3 | EHB DEVELOPMENT 2026 | ehb 2-2026 | EHB-V1 |
|---|---|---|---|---|
| STL ladder | L0–L10 (composite 0–100) | L0–L8 SUPREME (9 levels) | L1–L5 (UI) / L1–L10 (docs) | "SQ levels" (legacy naming) |
| STL formula | PSS/CRB/DMO ×40 each → /1.2 + MIN(lowest+1) | avg(PSS,CRB,DMO) + lock-level MIN chain → /8×100 | points-based (+20-30 PSS, +15 CRB, +5/order, staking bonus) | SQ engine (criteria + rule engine) |
| Franchise tiers | HeadOffice→Master→Sub→Agent (v2.0 pivot) | Country→Corporate→Sub (+Global admin) | Country→Corporate→Master→Sub | Franchise via PSS governance |
| Revenue split | HQ50/Sub20/Master10/Agent10/Reserve10; order split 70/10/10/10 | 40/25/20/15 wallet split; order split Seller45/Franchise15/EHB30/Affiliate10 | per-order CommissionSplit entities (EHBGC) | not implemented |
| Currency | PKR (post-pivot) | multi-currency wallet | EHBGC token (+ Trusty staking, BRS anchors) | none |
| Database | MongoDB 7 | MongoDB 7 + Prisma(Mongo) | **PostgreSQL** + Prisma | MongoDB (per-module DBs) + Redis (PSS) |
| Identity | single app | single app | single app | **central SSO** (ehb-main issues JWT; others verify) |
| AI backend | OpenAI service (8080), 6 modules | OpenAI service (8080), 6 modules | OpenAI search only (optional key) | none |
| Blockchain | Polkadot (mock adapter) | Polkadot hashes (pending) | EVM Sepolia testnet anchors (BRS) | none |

> **Recommended unification (you may propose this to the founder):** newest thinking wins —
> ehb_2026_3 v2.0 pivot for business model + ehb 2-2026 for shipped product surface +
> EHB DEVELOPMENT 2026 for DMO/industry registry depth + EHB-V1 for SSO architecture pattern.

---

# SECTION 1 — EXECUTIVE OVERVIEW

**Mission:** Unify 38 industries (Education · Health · Business) in one super-app with an
AI + blockchain trust backbone. Tagline: "One Platform. 38 Industries. 700+ Services. Infinite Trust."

**The five shared engines** (every project implements some subset):

1. **PSS** — Personal/Proof Security System: KYC, ID OCR, liveness, AML, address, device intel. Gate L0→L10.
2. **CRB** — Certification, Refill & Background: per-industry exams, periodic refills, physical inspection, certificate hashes on chain.
3. **STL** — Service Trust Level: the composite trust score controlling visibility, earnings, fees, limits.
4. **DMO** — Digital/Decentralized Management Office: governance brain — approvals, complaints, slashing, overrides, kill switches.
5. **JPS** — Jobs Platform & Skills: profiles, job matching, contracts, inspector routing.

Plus: **Franchise** network, **Wallet/escrow** with commission splits, **Affiliate** cascades, **AI Marketplace** (lawyer/diagnosis/tutor/resume/business/fraud).

**Project evolution timeline (oldest → newest thinking):**

| Order | Project | Role in the story |
|---|---|---|
| 1 | EHB-V1 (`ehb_2026_4/EHB-V1-001`) | First working multi-service build: central SSO identity + PSS scoring engine + GoSellr + JPS as separate NestJS/Next.js apps |
| 2 | EHB DEVELOPMENT 2026 | The big monorepo: 8 core systems, 38-industry registry, DMO scoring engine, 22 route files, living design system |
| 3 | ehb 2-2026 | Product-polish rebuild: PostgreSQL/Prisma backend + React 19 frontend; Phases A–AE shipped (full marketplace, wallet, franchise, chat, jobs) |
| 4 | ehb_2026_3 | Current canonical: Phase 1+2 complete + **founder pivot v2.0 (2026-05-06)** — Pakistan-first, 4-tier franchise, PKR, Performance Score 0–100 |

---

# SECTION 2 — PROJECT A: `ehb_2026_3` (CURRENT CANONICAL)

## 2.1 Identity & status

- Phase 1 + Phase 2 backend AND frontend complete (43 Next.js pages; 58/58 STL tests passing; demo data seeded).
- **Founder pivot 2026-05-06 (v2.0):** downscoped from 38-industry global / 5-tier franchise to
  **Pakistan-first Phase 1**: 3 pillars (Education, Health, Business), 4-tier hierarchy
  (Head Office → Master → Sub → Agent), Performance Score 0–100, PKR currency.
  Pivot doc: `ehb-info/0-index/EHB-MODEL-V2-PIVOT.md`. Legacy v1.x remains in code but is superseded.
- AI-Ocean Topology Lock (2026-05-08, FOUNDER APPROVED): EHB AI = AI-Native OS; 15 immutable safety
  locks; V1 scope = Education only, Islamabad+Rawalpindi, 6 months, 100–500 users.

## 2.2 Stack & layout

Next.js 14 + TS + Tailwind (web, port 3000) · Node 20 Express + Mongoose ESM + Socket.IO (api, 5000) ·
Node 20 Express + OpenAI (ai, 8080) · MongoDB 7 · Redis 7 · pnpm 9 + Turbo.
`apps/web` (43 pages) · `services/api` (19 models, 17 route groups, 18 services, swap-ready adapters
for wallet/blockchain/KYC) · `services/ai` (6 AI modules) · `packages/{types,config,ui,utils}` ·
`ehb-info/` (230+ canonical spec files — source of truth) · `ehb-status.json` (live pulse).

## 2.3 STL formula (PROTECTED — 58 gold-master tests)

```
PSS_points = (PSS_level / 10) * 40        // 0-40
CRB_points = (CRB_level / 10) * 40        // 0-40
DMO_points = (DMO_level / 10) * 40        // 0-40
Score      = PSS + CRB + DMO              // 0-120
Final_STL  = MIN(Score / 1.2, lowest_component + 1)   // 0-100
MIN-chain: FINAL_EHB_STL = MIN(productSTL, sellerSTL, companySTL, ownerSTL)
Source caps: PSS=L5, Franchise=L8, CRB=L9, DMO=L10
```

## 2.4 Departments (key rules)

- **PSS:** 27 verification features; L0 (email) → L10 (fully verified + clean 90-day history); gate-based access.
- **CRB:** MCQ certification exams per industry; refill renewals; inspector audits; certificate hash → Polkadot (mock in dev).
- **DMO:** 7 roles (Super Admin, Director, Manager, Analyst, Support, Inspector, AI System); 10 authority domains; `/dmo` dashboard with 13 modules.
- **JPS:** role marketplace; 6-month contracts; CRB-verified skills; affiliate bonus stream.
- **Franchise v2.0 (LOCKED 2026-05-06):** HQ 50% / Sub 20% / Master 10% / Agent 10% / Reserve 10%.
  Sub internal split: Owner 40 / Sales 25 / Support 15 / Office 10. Performance Score 0-100 =
  Rating 30% + Speed 25% + Completion 25% + Complaint-inverse 20%. Pilot: 5 Subs → 100 in 6 months (Rawalpindi/Islamabad). Anti-MLM: service-only commissions.
- **Wallet:** escrow lock on order → cooling-off (3–7 days) → split release. Order split: 70% seller / 10% rider / 10% EHB / 10% franchise (per-industry configurable). Settlement ≤60s via Raast/JazzCash/EasyPaisa.
- **AI Marketplace:** 6 modules (Lawyer, Diagnosis, Tutor, Resume, Business, Fraud); STL-gated quotas; sensitive subjects → human queue; model mix GPT-4o-mini 80% / GPT-4o 15% / GPT-4 5%.
- **Affiliate v3.13:** Track A product affiliate (2-level 10%/5%); Track B franchise ranks R1–R10 (Phase 2); bonus types: Fast Sale, STL Purchase, Matching, First Sale, Rank, Team; daily/monthly/per-tx caps, no lifetime cap.

## 2.5 Key flows

- **Onboarding:** L0→L1 email+CAPTCHA → L2 phone OTP → L3 CNIC/passport OCR + NADRA → L4 face liveness → L5 address proof → continuous monitoring.
- **Verification chain:** PSS gate (STL L3+ unlocks marketplace) → CRB exam for sellers/professionals → physical inspection for high-trust roles → service activation → DMO audit trail + chain anchor.
- **Order → settlement:** order → escrow lock (3-step validation) → rider assignment (STL+location+availability) → Socket.IO status events → buyer confirms → cooling-off → auto split release → ledger + optional chain anchor.
- **Complaints:** file → auto tier T1–T5 → SLA (T1 24h, T2 72h, T3 5d, T4 10d, T5 30d) → progressive penalties (warn → fine → STL-2 → suspension) → 7-day appeals → DMO human decision for T5.

## 2.6 API surface (route groups)

Auth (register/OTP) · PSS (verify-id/status) · CRB (exams/attempts/certificates) · STL (my/validate-product/leaderboard) ·
GoSellr (products L4+ gate/sellers) · Orders (create/pay/confirm-delivery) · Reviews · Complaints (file/my/pending-DMO) ·
Riders/Delivery (apply/online/assign) · Franchise (apply/my/:serial) · Wallet (escrow-lock/escrow-release) ·
Affiliate (stats/referral/leaderboard) · Notifications (+Socket.IO events) · AI (per-module) · DMO admin (complaints/stl-override/franchises).
Health: `GET /health`, `GET /api/v1/health`.

## 2.7 DB models (MongoDB, 19 core)

users (pssLevel/crbLevel/dmoLevel/stlScore/wallet) · wallets (balance/escrowLocked/transactions) ·
franchises (tier/serialNumber/performanceScore) · franchiseapplications (dmoBitmap) · products (sellerId/stl/category) ·
orders (escrowId/deliveryId/status) · reviews · riders (isOnline/location/rating) · deliveries (events[]) ·
complaints (tier/sla) · penalties (stlDelta) · notifications · crbexams (questions/passingScore) · crbattempts ·
transactions (immutable ledger) · aiinvocations (module/cost/feedback) · blockchainproofs (hash/blockNumber) ·
activitylogs (audit) · serialcounters. Plus education-AI: Progress, UserNote, Bookmark.

## 2.8 Status & pending

DONE: Phase 1+2 backend, Phase 2 frontend (43 pages), 58/58 STL tests, demo seed.
TOP PRIORITIES: Affiliate v3.2 MVP (backend+frontend, Track A only) · real KYC vendor swap (Jumio/Onfido/NADRA) ·
payment gateway (JazzCash/Easypaisa/Stripe) · real Polkadot integration.
BLOCKERS: 5 founder pendings on Affiliate v3.2 (EHBGC lock amounts, Global Pool weighting, withdrawal frequency by rank, A/B rules, SECP review).
Unique artifacts: `EHB-EXECUTION-OS-V1.md` · `EHB-EDUCATION-AI-V1-PRODUCTION-BLUEPRINT.md` (12-sprint plan) ·
`PHASE-0-SYSTEM-AUDIT-REPORT-V1.md` · `_master-3/` (8 master data files) · `_redesign-v1/` (redesign spec + HTML demos) ·
`ehb-info/11-franchise/_active-v2.0/` (17 execution specs).

---

# SECTION 3 — PROJECT B: `EHB DEVELOPMENT 2026` (DEPTH MONOREPO)

## 3.1 Identity & status

Mission: 32→38 industries super-app. Phase 1 at ~75-85%; DMO scoring engine complete; wallet escrow wiring pending.
Governance docs: `AGENTS.md`, `CLAUDE.md`, `EHB-FOLDER-FLOW-MASTER.md` (folder-flow contract — folders only via `scripts/add-industry.mjs`).

## 3.2 Stack & layout

Next.js 14 (+Prisma) web 3000 · Express+Mongoose `services/api/stl-replit` 5000 · OpenAI `services/ai` 8080 ·
MongoDB 7 (`ehb_dev`, `ehb_ai_memory`) · `apps/admin` · `services/workers` (BullMQ) ·
`packages/{ui,types,utils,trust-engine,industry-registry}` · `data/ehb-data/industries.json` (registry feeds everything).

## 3.3 The 8 core systems (completion %)

AI Department 45% (6 flagship modules) · Blockchain 35% (Polkadot hashes pending) · Finance/Wallet 75%
(40/25/20/15 split; escrow routes NOT wired = blocker UF-001) · Affiliate 70% · Franchise 70%
(Country→Corporate→Sub) · JPS 40% · Verification PSS/CRB/STL 65% · DMO 75%.

**DMO scoring:** `(Activity*0.30)+(Behavior*0.30)+(Performance*0.20)-(Risk*0.20)` → 10 tiers (FREE→SUPREME).
4 operating modes: FAST (e-commerce), BALANCED (24 industries), STRICT (medical/legal), CRITICAL (finance/insurance).
Files: `dmoScoringService.js`, `dmoDecisionEngine.js`, `dmoRoutes.js` (15 endpoints).

**STL formula here (L0–L8, 58 gold-master tests, `stlService.js`):**
```
avgScore = (pss + crb + dmo) / 3
finalLevel = MIN(scoreLevel, lockLevel, pssLevel, crbLevel, dmoLevel)
finalScore = round((finalLevel / 8) * 100)
```
Gate: `npm run test:stl` must be 58/58 before any commit touching STL.

## 3.4 38 industries

CORE-16: GSM WMS HPS OBS OLS LDS AGTS HMS ITS SOT ERS EFS EHB_TUBE EPS EAS ELS.
EXPANSION-16: RES FBS ATS CNS BCS FWS MAS GES PTS WES FIN TCS MFS EDS GSS DTS. NEW-6: INS LSM HCS SCS RRS CMS.
Registry-driven: `industries.json` → `packages/industry-registry` → routes `apps/web/app/(industries)/<code>/` + `services/api/src/modules/industries/<code>/`.

## 3.5 Key flows

- **DMO 8-step user flow:** Registration → JPS profile (if selling) → STL init 0 → PSS verify (6 types; +40 STL) → CRB certify (+15/skill) → DMO approval (L8+ manual only) → daily score batch 02:00 UTC → Active.
- **STL feeds:** PSS +40 ID +8 liveness +7 face +5 address +5 AML +5 device · CRB +15/skill · orders +2 seller, +1 buyer/10 · complaints -15 major / -5 minor · wallet limits by STL (L0-2 $0, L3-5 $100/day, L6-7 $500/day, L8-9 $5K/day).
- **Order:** AI-recommended sellers (STL+JPS match) → wallet check → escrow → soft release 24h, full 7d → split Seller45/Franchise15/EHB30/Affiliate10.
- **STL decay:** day 0-30 grace, 31-60 -1..2/day, 61-90 -3..5/day, 91+ -5..10/day. Refill: +2 order, +3 CRB exam, +5 30-day streak.
- **Complaints:** AI pre-screen → admin review 30-min SLA → dismiss/partial/full refund; seller -15, false complaint buyer -5.

## 3.6 API surface (22 route files in `services/api/stl-replit/routes/`)

auth, user, stl, pss, crb, dmo (15 endpoints), wallet, order, affiliate, commission, franchise, industry,
rider, ai (recommend/fraud-detect/diagnose/legal-brief), chat, notification, log, task, system (health/dev-status/metrics),
admin, upload, earning. LIVE: auth/stl/dmo/order core. PARTIAL: pss (2/6 types), crb, ai (stub). MISSING: wallet escrow routes, franchise routes.

## 3.7 DB models

Mongoose (18): User, Profile, PSS_Verification, PSSDocument, CRB_Certificate, Complaint, Order, Product,
Wallet (multi-income streams), Transaction, DmoScore, DmoDecision, Franchise, Task, Log, Notification,
Affiliate, Commission, Rider, Industry, AdminActionRequest.
Prisma (42 models, `apps/web/prisma/schema.prisma`): adds PSSRefill, PSSStepReview, CRBApplication/Document/Inspection,
DMO governance DAG (Application, Approval, RegistryRecord, AuditLog, AppDataRecord/Revision),
AutomationRule/Event, STLScore/STLLog, FraudSignal/PenaltyLog, Job/JobApplication, Industry/EntityIndustry/IndustryVerification/IndustryRefill.

## 3.8 Status, bugs, blockers

Phases: P0 100% · P1 85% · P2 55% · P3 30% · P4 15% · P5 5%.
Urgent fixes: UF-001 wallet escrow route missing (blocks ALL paid bookings) · UF-002 CRB→Polkadot hash ·
UF-003 AI recommend→marketplace · UF-004 franchise dashboard UI · UF-005 PSS liveness placeholder.
Top bugs: silent Mongo reconnect drop (db.js:42) · STL not recalculated after CRB approval (stlService.js:178) ·
industry map `any[]` · mobile nav hydration flicker · home grid 6x re-render.
Pending secrets: Polkadot contract, prod Mongo URI, prod JWT, OpenAI/Anthropic keys, payment gateway, SMTP, ToS/Privacy.
Sprint plan (4 weeks): S0 done · S1 PSS auth 60% · S2 PSS 6-type flows · S3 STL 10-level dashboard · S4 decay/refill + go-live.

---

# SECTION 4 — PROJECT C: `ehb 2-2026` (SHIPPED PRODUCT SURFACE)

## 4.1 Identity & status

Product-polish rebuild. **Phases A–AE ALL SHIPPED** — production-ready demo: auth, full marketplace,
wallet (EHBGC + Trusty staking + BRS chain anchors), STL page, verification demo, notifications,
complaints+SLA, jobs (JPS), seller workspace, buyer-seller chat, franchise + DMO admin + commission
settlement, delivery tracking, 5-step onboarding, i18n EN/UR. Design plan v2.0 is 100% complete (PART 0–16).

## 4.2 Stack

Backend: Express 5 + TypeScript (tsx watch) + **Prisma 7 + PostgreSQL** (`postgresql://localhost:5432/ehb`), JWT + refresh rotation. Port 5300 (changed from 3000 on 2026-06-04 to avoid clash).
Frontend: **Vite 8 + React 19 + Tailwind v4** + react-router 7 + i18next (EN/UR) + Lucide. Port 5173, `/api` proxied to backend.
`nest/` folder = stock NestJS scaffold, NOT in active use (archive or repurpose; do not merge).

## 4.3 Prisma schema (26 models — PostgreSQL)

User (stlLevel/stlScore/ehbgcAvailable/ehbgcLocked/trustyEhbgcLocked/pssVerificationDone/crbVerificationDone) ·
FranchiseUnit (COUNTRY/CORPORATE/MASTER/SUB, walletCreditUserId) · FranchiseApplication (fraudRiskScore 0-100) ·
CommissionSplit (orderId/beneficiaryKind/amountEhbgc/settledAt) · EmployerProfile · UserNotificationPrefs ·
SellerAccount (INDIVIDUAL/SMB/CHAIN/FRANCHISE/VIRTUAL) · Store (SINGLE/MULTI_BRANCH/FRANCHISE/VIRTUAL) ·
Notification · ComplaintTicket (slaDueAt +48h, escalationLevel) · JobListing (stlMin) · JobApplication ·
ChatThread/ChatMessage (BUYER/SELLER roles) · StlHistoryEntry · WalletLedgerEntry · TrustyLedgerEntry ·
BrsAnchor (ORDER/STL_HISTORY, Sepolia 11155111, STUB/PENDING/CONFIRMED) · RefreshToken ·
Product (priceEhbgc/sellerStlLevel/productKind PHYSICAL-DIGITAL-SERVICE) · Review (verifiedPurchase) ·
Order (PLACED/PAID/SHIPPED/COMPLETED/CANCELLED) · OrderItem (sellerShareEhbgc) · Rider · DeliveryAssignment (trackingCode) · Cart/CartItem.

## 4.4 API surface (`/api/v1/*`, 40+ endpoints)

auth (register/login/refresh) · users/me · products (list/detail/ai-search with OpenAI fallback-to-lexical/create) ·
cart + checkout (creates Order + DeliveryAssignment + BrsAnchor + CommissionSplit + settlement) · orders ·
wallet (ledger, trusty stake/unstake/claim + rules 1%/month 30-day cooldown, brs anchors) · stl (score/breakdown/history/calculate) ·
seller (account/products/orders/earnings/chat threads) · jobs (list/post/mine/applications) · chat (PDP-initiated buyer threads) ·
complaints (file/me + admin queue with slaOverdue filter) · notifications (+preferences) ·
franchise (units tree/applications + admin approve-reject with fraud banner ≥40 + commission-splits settle) ·
verification (pss submit/status/demo-complete) · admin CRUD.
Env flags: `EHB_FRANCHISE_CHECKOUT_SPLIT=1`, `OPENAI_API_KEY` optional.

## 4.5 Frontend (23 pages, deep-link hash anchors everywhere)

Home (industry rails LIVE/Coming-Soon) · Auth · GoSellr list/PDP (seller trust, chat, reviews, similar) ·
Cart/Orders/OrderDetail (delivery tracking) · buyer Messages + threads · Jobs (employer profile/post/mine/applications) ·
Seller dashboard/register/products/orders/earnings/inbox · Franchise (+DMO admin dashboard `#risk #queue #splits`) ·
Wallet (`#balances #trusty #brs #activity`) · STL (`#score #breakdown #benefits #history #roadmap`) ·
Verification (`#pss #crb`) · Onboarding 5-step · Complaints · Notifications · Profile hub.
Components: RootLayout (header AI-search/lang/notifications/wallet/profile; sidebar with STL user card; mobile bottom nav) ·
ProductCard · STLBadge · GlassCard · IndustryNavBar/CardsGrid. Guards: RequireAuth, PublicOnly. State: Context + localStorage.

## 4.6 Brand & design (EHB official — v2.0 design plan)

Colors: Education Red `#CC2200` · Health Blue `#29ABE2` · Business Green `#22B14C` · Energy Orange `#F7941D` ·
Power Black `#231F20` · Platform Purple `#7C3AED` · VIP Gold `#F59E0B` · Tech Teal `#06B6D4`.
Dark backgrounds: `#080A10 / #0D1017 / #181E2E / #252D40`. Type: Inter + JetBrains Mono (H1 48/800, H2 32/700, body 16/400).
Dark-only theme · glass cards · motion (page fade-in, card hover -2px 300ms, press 100ms) · i18n EN/UR.

## 4.7 Business model docs (`ehb-info/` + root plans)

EHB_ECOSYSTEM_MASTER_PLAN: 3-pillar trust platform; EHBGC unified wallet; seller hierarchy
Manufacturer→Dealer→Distributor→Wholesaler→Trader→Retailer→Online with GoSellr pricing ladder (+10/+15/+20/+30%);
STL governance with 6-month refill cycles; complaint locks block level-ups.
Also: EHB-MASTER-INFO (STL L1–L10 with coin locks, 70-day roadmap), EHB-API-SPEC, EHB-BUILD-BLUEPRINT (12 phases),
USER-FLOWS-COMPLETE, departments/ (17 specialist docs), EHB-INDUSTRIES-MAP (32 industries).

## 4.8 Pending

Multi-seller supply-chain routing · 7 seller-type onboarding · bulk product upload (CSV) · KYC/NADRA real integration ·
CRB inspector rotation rules · advanced AI (fraud models, embeddings) · mainnet chain broadcast (currently Sepolia STUB) ·
multi-tier per-product pricing · full PSS/CRB document pipeline (OCR/liveness).

---

# SECTION 5 — PROJECT D: `EHB-V1` (5-MODULE SSO ARCHITECTURE)

Location: `D:\ehb_2026_4\EHB-V1-001\EHB-V1-001`. Nx + NestJS backends, Next.js 13+ app-router frontends,
MongoDB per module, Redis for PSS. Launchers: SETUP.bat / START-ALL.bat / STOP-ALL.bat.

| Module | Ports (web/api) | Purpose | Status |
|---|---|---|---|
| ehb-landing | 3000 / — | Public marketing site (Industries, GlowCard, ParticleBackground) | 100% |
| ehb-main | 4000 / 5000 | **Central identity provider** — JWT issue/verify, token versioning (global logout), platform linking, Swagger | 95% |
| ehb-pss | 4001 / 3001 | Security scoring: platforms+API keys, criteria, SQ engine (emits `sq.scored`), rule engine → Franchise/EDR routing, audit trail, webhooks; officer dashboard | 80% |
| ehb-gosellr | 4002 / 3002 | Marketplace: products, seller/rider onboarding, cart, orders + WebSocket tracking, PSS+JPS clients, role-based signup (buyer/seller/rider), Redux+RTK Query | 60% |
| ehb-jps | 4006 / 3006 | Professional profiles: CRUD, public browsing, service-key guard for GoSellr calls, uploads | 70% |

**SSO flow (the reusable pattern):**
1. Sub-app frontend → `http://localhost:4000/login?redirect=jps|gosellr`
2. ehb-main authenticates → redirects back `…/callback?ehb_token=<JWT>`
3. Sub-app backend POSTs token to `ehb-main:5000/auth/verify-token` → `{valid, user:{ehb_user_id, email, full_name}}`
4. Sub-app issues its OWN JWT → frontend stores in Redux/sessionStorage → /dashboard.

**Service-to-service:** GoSellr→PSS (verify sellers/riders/products), GoSellr→JPS (rider profiles),
JPS→PSS, all→ehb-main (token verify). Setup scripts: `register-with-pss.ts`, `setup-gosellr-criteria.ts`, `setup-gosellr-rules.ts`.

**Root prototypes (D:\ehb_2026_4):** HTML master plans — EHB-HOME, EHB-MASTER-HUB, EHB-PSS-MASTER-PLAN v3.0
(SQ→STL unification), EHB-TRUST-ARCHITECTURE, EHB-FRANCHISE-MASTER-PLAN, EHB-DMO-DASHBOARD, EHB-WALLET-MASTER-PLAN,
EHB-AI-MARKETPLACE, EHB-CRB-MASTER-PLAN, EHB-STL-LEVEL, EHB-MULTI-ENTITY-ONBOARDING, EHB-VERIFY-PUBLIC, EHB-UIUX-PROTOTYPE.
Plus `ehb-info/` (60+ docs: vision, phases, 38 industry specs, flows, affiliate runbook, AI system, analytics).

---

# SECTION 6 — DESIGN SYSTEM VARIANTS (unify during redesign)

| Token | Projects A+B (dark glass) | Project C (EHB brand v2.0) |
|---|---|---|
| Background | `#0C0E1A` / card `#13162A` / nested `#1A1D33` | `#080A10` / `#0D1017` / `#181E2E` / `#252D40` |
| Primary | Purple `#7B6EF6` (+light `#A098F8`) | Platform Purple `#7C3AED` |
| Accents | Teal `#2BBFA0` · Amber `#F0A030` · Red `#F05858` · Green `#38C878` | Education Red `#CC2200` · Health Blue `#29ABE2` · Business Green `#22B14C` · Gold `#F59E0B` · Teal `#06B6D4` · Orange `#F7941D` |
| Font | DM Sans (iOS: SF Pro; Arabic: Cairo; Urdu: Noto Nastaliq) | Inter + JetBrains Mono |
| Radius | 12 cards / 8 inputs / 5-6 chips (999 buttons in A) | glass-card system |
| Special | 3-layer plastic coating (gloss+shimmer+depth) on DMO pages; STL gradients L1 slate → L10 gold-fire | hover lift -2px/300ms; `ehb-page-in` |
| Rules (both) | Dark glassmorphism · chips 15% bg + 30% border · auto-upgrade rule (never basic UI) · prefers-reduced-motion gated · focus-visible · lowercase component filenames, import from `@/components/ui/` | same philosophy |

---

# SECTION 7 — MERGE CHECKLIST & FOUNDER DECISION POINTS

## 7.1 Receiving-AI checklist

- [ ] Read this file fully; scan new project on this PC.
- [ ] Build FLOW DIFFERENCE REPORT (Section 0.2 Step 3 format) — present BEFORE any redesign.
- [ ] Include §0.4 internal conflicts in the report.
- [ ] Get founder decisions per conflict; record them.
- [ ] Redesign merged flows; keep LOCKED items (§0.3).
- [ ] Keep ONE source of truth each for: STL formula, industry registry, design tokens, DMO scoring.
- [ ] Copy AI-governance files into the new repo (CLAUDE.md/AGENTS.md pattern, folder-flow contract, backup-first rule, `.env` never committed, no `process.exit(1)` on optional deps).
- [ ] Re-verify nothing was lost (Step 6).

## 7.2 Decisions the founder must make during merge (prepared questions)

1. **STL ladder:** L0–L10 (A) vs L0–L8 (B) vs L1–L5 UI (C)? → Recommended: L0–L10 canonical with L1–L5 simplified public display.
2. **Currency:** PKR-first (A, post-pivot) vs EHBGC token economy (C)? → Recommended: PKR for Pakistan Phase 1; EHBGC as Phase-2 token layer (matches pivot).
3. **Franchise tiers & splits:** A's HQ/Master/Sub/Agent 50/20/10/10/10 vs B's Country/Corporate/Sub vs C's 4-tier units? → Recommended: A (v2.0 pivot is newest + founder-locked).
4. **Database:** MongoDB (A/B/V1) vs PostgreSQL (C)? → Decide per new project's existing choice; do not run both for the same data.
5. **Identity:** single-app auth vs EHB-V1's central SSO? → Recommended: adopt SSO pattern if the new project is multi-app.
6. **Blockchain:** Polkadot (A/B) vs EVM/Sepolia BRS (C)? → Founder choice; both are currently mock/testnet.
7. **Design tokens:** dark-glass purple `#7B6EF6` (A/B) vs EHB brand palette (C)? → Recommended: keep dark-glass base + adopt C's pillar colors (red/blue/green) for industry identity.

---

*End of EHB Master Handover Bundle v1.0 — EHB Technologies (Pvt.) Ltd. — generated by Claude (Cowork) on the founder's primary PC, 2026-06-04.*
