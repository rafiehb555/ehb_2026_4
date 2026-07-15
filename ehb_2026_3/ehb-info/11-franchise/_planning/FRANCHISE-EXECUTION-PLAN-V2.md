# EHB Franchise — Execution Plan v2.0

> **Status:** WORKING DRAFT v0.1 · 2026-05-06
> **Canonical reference:** `../_active-v2.0/EHB-FRANCHISE-CANONICAL-V2.md`
> **Source docs:** `../_uploads-source/`
> **Purpose:** End-to-end actionable plan to build, launch, and scale the franchise system. Every section shows ✅ what's locked · ❓ what's missing · 🎯 decisions needed.

---

## 📋 PLAN STRUCTURE — 16 SECTIONS

```
01. Vision & Anti-MLM Positioning
02. The 4-Tier Hierarchy
03. Revenue Model & Settlement
04. Pricing & Investment Matrix
05. Performance Score System
06. Service Catalog
07. Application + Activation Flows
08. Operations & SLAs
09. Anti-MLM Legal Safeguards
10. Tech Build Sequence
11. Pilot Rollout Plan
12. Marketing & Customer Acquisition
13. Legal Foundation
14. Financial Projections
15. Risk Controls & Failure Modes
16. Roadmap & Milestones
```

---

## 01. VISION & ANTI-MLM POSITIONING

### ✅ Locked
- EHB is positioned as **Affiliate + Marketplace + Service Platform** · NOT MLM
- Pakistan-first launch · 3 pillars (Education · Health · Business)
- "Service-linked compensation only" — every PKR traces to a real customer service

### ❓ Missing
- **Tagline + elevator pitch** — single sentence to use across pitch deck, website, training
- **Brand voice guide** — formal vs casual? English-heavy or Urdu-heavy in marketing?
- **Customer-facing brand promise** — what guarantee does EHB offer customers (refund policy framing)?

### 🎯 Decision needed
- Q1.1: Public-facing brand name — "EHB" only? Or "EHB Pakistan"? Or sub-brand per pillar (e.g., "EHB Edu")?
- Q1.2: Founder personal brand vs corporate — does Rafi appear as the face, or stay back-office?

---

## 02. THE 4-TIER HIERARCHY

### ✅ Locked
- 4 tiers: **Head Office · Master · Sub · Agent**
- Master = 1 per territory · Sub = multiple per city · Agent = unlimited
- Master initial term: 5 years exclusive (renew 3-yr if Score ≥80)
- Sub initial term: 3 years (renew 2-yr if Score ≥80)
- Sub investment tiers: Entry PKR 50K · Standard PKR 100K · Premium PKR 200K (10/20/30 daily orders)

### ❓ Missing
- **HQ org structure** — final headcount + roles for Y1 (canonical says 27-38 people across 6 departments · but no actual hiring plan)
- **Inspector role** — was in v1.x · status in v2.0 unclear (auto-handled by score system? or separate role?)
- **Master backup/co-Master** rules — what if Master dies / quits / becomes incapacitated?
- **Agent → Sub promotion** — exact criteria (Level 3 sustained 6 months · 4.5★ · Score 85+ · PKR 50K capital · what else?)

### 🎯 Decision needed
- Q2.1: How many Subs per Master maximum? (v1.x said 25 max per Master · v2.0 unspecified)
- Q2.2: Can a Sub operate across all 3 pillars or must specialize? (Premium tier = all pillars · but what about Entry/Standard?)
- Q2.3: Multiple Masters per city allowed if first hits cap, or strict 1-per-territory?
- Q2.4: When does an Agent get to skip Sub and go direct to Master? (Currently no skip · always Agent → Sub → Master path · is that locked?)

---

## 03. REVENUE MODEL & SETTLEMENT

### ✅ Locked (per LOCKED v2.0)
```
Per PKR 10,000 order:
  HQ:        50% = PKR 5,000
  Sub:       20% = PKR 2,000 → internal split
  Master:    10% = PKR 1,000
  Agent:     10% = PKR 1,000 (if referred · else goes to Reserve)
  Reserve:   10% = PKR 1,000

Sub PKR 2,000 internal (mandatory):
  Owner:    40% = PKR 800
  ★ Sales:  25% = PKR 500
  ★ Support: 15% = PKR 300
  Office:   10% = PKR 200
  Tax:      10% = PKR 200
```

### ❓ Missing (4 RESOLVED · 2 still pending)
- ✅ **Q3.1 LOCKED**: Agent-less orders → **All 10% goes to Reserve Fund** (Reserve becomes 20% on direct-customer orders)
- ✅ **Q3.2 LOCKED**: Master-less territories (Phase 1 pre-Master) → **Hold in escrow till Master appointed** (retroactive release when Master onboarded)
- ✅ **Q3.3 LOCKED**: Sub solo (no staff) → **Pool sales 25% + support 15% in escrow till staff hired** (forces hiring discipline · prevents solo-shop loophole)
- ✅ **Q3.5 LOCKED**: Cross-territory orders → **Sub's Master earns** (the Master of the franchise that DELIVERED the order)
- ⏳ Q3.4 (pending): Refund payment gateway fees — who absorbs?
- ⏳ Q3.6 (new): Multi-service single-order — one order has 2+ services from different Subs · how split?
- ⏳ Q3.7 (new): Subscription/recurring orders (monthly bookkeeping) — fresh split each cycle, OR different rules?

---

## 04. PRICING & INVESTMENT MATRIX

### ✅ Locked
- Master fee: PKR 200,000 (one-time) · total investment ~PKR 700K
- Sub fee: PKR 100,000 (one-time non-refundable per Standard tier) · total ~PKR 400K
- Agent onboarding: PKR 2,000
- Renewal fee: 50% of original
- Probation refund: 75% if exit within 30 days

### ❓ Missing
- **Sub investment tiers fee differentiation** — Master Reference says Entry PKR 50K / Standard 100K / Premium 200K · Agreement Schedule C says Sub = PKR 100K only · which is canonical?
- **Working capital reserve** — recommended PKR 100K? PKR 200K? Mandatory or just suggestion?
- **EHBGC coin lock** — DEPRECATED but no replacement deposit/escrow defined · is there ANY refundable deposit beyond franchise fee?
- **Capital recovery** if Master/Sub terminated for cause — what % returned (after slashing)?

### 🎯 Decision needed
- Q4.1: Reconcile Sub fee — 3 tiers (50K/100K/200K) per Master Reference, OR single 100K per Agreement?
- Q4.2: Working capital — mandatory minimum or just guideline? If mandatory, where held (own bank · EHB escrow · neither)?
- Q4.3: Promotion path discount — when Agent promotes to Sub, do they pay full Sub fee OR get discount for proven track record?
- Q4.4: Sub upgrade (Entry → Standard → Premium) — pay difference only, or full new tier fee?

---

## 05. PERFORMANCE SCORE SYSTEM

### ✅ Locked
```
Score = (Rating × 30%) + (Speed × 25%) + (Completion × 25%) + (ComplaintInverse × 20%)

Bands:
  90-100 Excellent  → +5 daily orders · priority routing · promotion eligible
  80-89  Strong     → standard
  70-79  Acceptable → coaching recommended
  60-69  Warning    → mandatory 30-day improvement plan
  <60    Critical   → -50% routing · 30 days to recover or termination
```

### ❓ Missing (and 1 of 3 founder pending decisions)
- **Score below 50 policy** — strict auto-suspend / graduated 5-stage / custom? (PENDING founder reflection)
- **Score for new Sub/Agent** — first 30-60 days · everyone gets 75 baseline? Or earned from day 1?
- **Force majeure exclusions** — order delays from internet outage, JazzCash downtime, customer-side delay · how scored?
- **Dispute window for score** — is 14 days enough? Sub can file evidence?

### 🎯 Decision needed
- Q5.1: Score below 50 — pick: (a) Auto-suspend at 50 · (b) Graduated 5-stage · (c) Custom (specify)
- Q5.2: New franchise grace period — first 60/90/120 days · what's the floor score before penalties apply?
- Q5.3: Score weights — locked at 30/25/25/20 OR adjustable post-pilot?
- Q5.4: Customer rating threshold for Sub disqualification — 3.5★ warning · 3.0★ suspend (per Revenue Arch §06) · still locked?

---

## 06. SERVICE CATALOG

### ✅ Locked (Phase 1 launch · 8 services)
```
LLC / Pvt Ltd Registration   PKR 10K   5-7 days
NTN Registration              PKR 5K    2-3 days
Tax Filing (Annual)           PKR 8K    3-5 days
Trademark Registration        PKR 15K   7 days
Online Skill Course           PKR 3-15K Instant
Live Tutoring Session         PKR 2K/session Within 24h
Digital Marketing Setup       PKR 25K   7 days
Website Development (Basic)   PKR 45K   14-21 days
```

### ❓ Missing
- **Education pillar** — only 2 services so far · what's the full Phase 1 list? (cohort vs 1-on-1 · live vs recorded · what subjects? what age groups?)
- **Health pillar** — ZERO services launched yet · which first? (telemedicine? lab tests? pharmacy? specialist appointments?)
- **Pricing tiers per service** — Standard vs Premium SLA pricing (Premium SLA mentioned in Master Reference §08 but not priced)
- **Service variants** — e.g. LLC formation has variants (single member · multi-member · with bank account · without) · all PKR 10K or different?
- **Bundle offerings** — "Business Starter Pack" (NTN + LLC + bank account) · pricing?
- **Add-ons** — Tax filing + bookkeeping bundle?

### 🎯 Decision needed
- Q6.1: Health pillar Phase 1 — which 3-5 services to launch first?
- Q6.2: Education pillar — focus on test prep (FSc/MDCAT/CA) OR skill courses (digital marketing/coding/freelancing)?
- Q6.3: Premium SLA pricing — fixed +50% on all? Or per-service?
- Q6.4: Service catalog growth cadence — every quarter? Per-pillar?

---

## 07. APPLICATION + ACTIVATION FLOWS

### ✅ Locked
- Master: 6 weeks · 8 steps · 75/100 assessment · 2-round interview
- Sub: 3 weeks · 7 steps · 60/100 assessment · 30-min Master interview
- Agent: 3 days · CNIC + selfie + 4-hour training (80% pass)

### ❓ Missing
- **Background check provider** — NADRA Verisys mentioned · price per check?
- **Reference verification process** — who calls references? what questions?
- **Training delivery** — online platform? LMS? recorded video + quiz? in-person?
- **Master training content** — 8-day curriculum outline · who teaches?
- **Sub training content** — 5-day curriculum outline · who teaches?
- **Agent training** — 4-hour videos · already produced? If not, who creates?

### 🎯 Decision needed
- Q7.1: Training platform — build custom LMS · use Teachable/Thinkific · use YouTube unlisted · use WhatsApp groups?
- Q7.2: Training language — English only, Urdu only, or bilingual videos?
- Q7.3: Master training cost — included in PKR 50K training fee · or separate?
- Q7.4: Re-training / refreshers — annual mandatory? Per new service launch?

---

## 08. OPERATIONS & SLAs

### ✅ Locked
- Daily/weekly/monthly routines per tier (Master 30-60min daily · Sub full day · Agent 45min/day)
- SLA breach penalty schedule (1st warning · 2nd 10% cut · 3rd 25% cut · 4th termination review)
- Customer rating thresholds (3.5★ warning · 3.0★ suspend)
- Mystery customer audits quarterly (HQ duty)

### ❓ Missing
- **Customer support channel** — phone? WhatsApp? in-app chat? all three?
- **Customer support staffing** — at HQ level? at Sub level? mix?
- **Escalation hours** — only business hours, or 24/7?
- **Mystery customer budget** — how many test orders per quarter? Cost?
- **Operations dashboard** — built? Where? (Tech Architecture says yes · but built · staging · production?)
- **SLA timer logic** — calendar days or business days only?

### 🎯 Decision needed
- Q8.1: Customer support — primary channel? (WhatsApp Business · in-app · phone · other)
- Q8.2: Support hours — 9am-9pm? 24/7? business hours only?
- Q8.3: SLA calendar — business days excluding Sat/Sun + public holidays · or all calendar days?
- Q8.4: Force majeure events — locked list (internet outage · payment gateway down · power · weather) or per-case?

---

## 09. ANTI-MLM LEGAL SAFEGUARDS

### ✅ Locked
- No recruitment income (Agreement Clause 14.2)
- Service-only commissions
- No required purchases
- Transparent ledger
- Forbidden marketing phrases (8 specific)
- Approved phrases (3 specific)

### ❓ Missing
- **SECP review** — has the franchise model been reviewed by an SECP-registered franchise lawyer yet?
- **Trademark filing** — name "EHB" registered? Logo? Tagline?
- **Privacy Policy + ToS** — drafted? Lawyer-reviewed?
- **Health pillar disclaimer** — "EHB is not a doctor" · drafted?
- **Marketing approval workflow** — who approves Sub/Agent marketing materials before posting?

### 🎯 Decision needed
- Q9.1: Franchise lawyer — hired / shortlisted / not yet?
- Q9.2: Trademark filing — DIY via SECP portal · or law firm?
- Q9.3: Privacy Policy template — adapt PECA 2016 / PDPB 2023 standard · or custom drafted?
- Q9.4: Marketing pre-approval — every post requires approval · only above PKR 50K spend · spot audit only?

---

## 10. TECH BUILD SEQUENCE

### ✅ Locked
- Stack: Node.js 20 + Express + PostgreSQL + Redis + React (web) + Flutter (mobile)
- Hosting: DigitalOcean
- 8 microservices defined (Auth · Order · AI Match · Payment · Wallet · Settlement · Notification · Audit)
- **Settlement Engine v1** already built · 32 files · 17 unit tests passing · zip available at founder's local
- 7 PostgreSQL migrations defined (per Tech Arch v2.0 §05)

### ❓ Missing
- **GitHub repo** — not set up yet (Day 5 action item · Q10.2 pending)
- **CI/CD pipeline** — none yet (Q10.9)
- **Staging environment** — provisioned? (Q10.10)
- **Production environment** — provisioned?
- ✅ **Domain + SSL** — `www.ehb.com.co` LOCKED 2026-05-06
- **API gateway choice** — Q10.3 pending
- **Frontend repo** — Q10.14 pending
- **Mobile app priority** — Q10.4 pending

### 🎯 Decisions (8 RESOLVED · 0 critical/high pending in Section 10)
- ✅ **Q10.1:** Domain = **`www.ehb.com.co`** (LOCKED 2026-05-06)
- ✅ **Q10.2:** GitHub = **Private Org** (`ehb-tech` · paid Team plan) (LOCKED 2026-05-06)
- ✅ **Q10.3:** API gateway = **DigitalOcean Load Balancer** ($12/month · simple · adequate 6-12 months) (LOCKED 2026-05-06)
- ✅ **Q10.4:** Mobile timing = **Web only Phase 1 · Mobile Phase 2 (Q3 2026)** (LOCKED 2026-05-06)
- ✅ **Q10.5:** **Rebuild from scratch** (v1.x deprecated · greenfield PostgreSQL + React) (LOCKED 2026-05-06)
- ✅ **Q10.6:** **Tech team: 5+ devs already hired · ready to start** (LOCKED 2026-05-06)
- ✅ **Q10.7:** **Settlement Engine v1 zip** to be reviewed by Claude · GitHub push plan to follow (LOCKED 2026-05-06)
- ✅ **Q10.8:** Microservice build order = **Auth → Order → Wallet → Payment → [Settlement v1 ready] → Notification → AI Match → Audit** (LOCKED 2026-05-06)
- ⏳ Q10.9-Q10.17: Medium/low priority (CI/CD · staging · monitoring · backups · security · search · ML · multi-region) — defer to post-pilot

### 📋 SECTION 10 STATUS: 🟢 UNBLOCKED (all critical + high decisions locked)

Tech team can begin Week 1 build. Setup checklist (next concrete actions):
1. Register `www.ehb.com.co` (DO or Namecheap · ~$15/yr)
2. Create GitHub Org `ehb-tech` (Team plan · paid)
3. Provision DigitalOcean droplets (1 staging · 1 production · sized per Tech Arch v2.0 §11)
4. Provision DO Load Balancer + SSL cert (Let's Encrypt auto)
5. Provision DO Managed PostgreSQL 16 + DO Managed Redis
6. Founder uploads Settlement Engine v1 zip → Claude reviews + creates `_planning/SETTLEMENT-ENGINE-V1-REVIEW.md`
7. Tech team kickoff meeting · share architecture (Tech Arch v2.0) · assign service ownership
8. Build Auth service first (per Q10.8 sequence)

---

## 11. PILOT ROLLOUT PLAN

### ✅ Locked
- First 5 Subs in Rawalpindi/Islamabad (Week 3-4)
- 30-day live pilot (Month 2)
- Franchise Agreement v1.0 published (Month 3)
- Master applications open top 5 cities (Month 3-4)
- 100 active franchises by Month 6

### ❓ Missing
- **Current pilot Subs** — 1-3 already operational (founder kept confidential) · names? cities? volume? feedback so far?
- **Pilot KPIs** — what does "successful pilot" mean? (X orders? Y rating? Z customer satisfaction?)
- **Pilot cost budget** — PKR for marketing · training · tech · per pilot Sub
- **Failure threshold** — at what point do we stop and reassess (rather than scaling to 100)?
- **Top 5 Master cities** — Rawalpindi/Islamabad/Lahore/Karachi/Faisalabad? Or different?

### 🎯 Decisions (4 RESOLVED)
- ✅ **Q11.1 LOCKED**: **Strict 5-metric KPI set** for go/no-go:
  1. ≥5 Subs operational by Day 30
  2. ≥100 paid orders processed
  3. ≥4.0★ avg customer rating
  4. ≥0 Settlement Engine errors (perfect math)
  5. ≤80% Subs hitting Score 70+
  All 5 = green light scale · 4-of-5 = yellow review · <4 = red fix
- ✅ **Q11.2 LOCKED**: **30 days strict** pilot (Month 2) · per original canonical · fast iteration
- ✅ **Q11.3 LOCKED**: Top 5 Master cities = **Islamabad/Rawalpindi · Lahore · Karachi · Faisalabad · Multan** (covers 65% Pakistani urban market)
- ✅ **Q11.4 LOCKED**: **Internal only** during pilot · confidential till Month 3 · then aggregate public data for marketing

### 📋 SECTION 11 STATUS: 🟢 UNBLOCKED

Pilot launch checklist (Week 3-4):
1. Recruit 5 pilot Subs in Rawalpindi/Islamabad zone (1-3 already operational per founder)
2. Sign Sub Agreements (Franchise Agreement v1.0 + Team Commission Compliance Addendum)
3. Set up dashboards · Settlement Engine v1 wired to real bank accounts
4. Day 1: pilot starts · KPIs tracked daily
5. Day 30: KPI checkpoint · go/no-go decision
6. Month 3: publish anonymized aggregate results · open Master applications top 5 cities

---

## 12. MARKETING & CUSTOMER ACQUISITION

### ✅ Locked
- 3 pillars positioning (Education · Health · Business)
- Anti-MLM messaging (forbidden + approved phrase lists)
- Pakistani context (cricket · masala chips · charpai analogies for ELI5 etc.)

### ❓ Missing (HUGE area)
- **Brand guidelines** — colors, typography, voice, do/don't (Day 4 action item)
- **Logo files** — SVG, PNG, ICO in all formats
- **Marketing launch plan** — first 90 days
- **Customer acquisition strategy** — channels, budget, KPIs
- **Content calendar** — daily/weekly themes
- **Social media templates** — Instagram, Facebook, LinkedIn, TikTok, WhatsApp
- **Email templates** — welcome, reminder, promotional
- **Paid ads strategy** — Facebook/Google budget · CAC targets
- **Influencer strategy** — TikTok creators? educators? health experts?
- **Content production team** — in-house · agency · freelancer?

### 🎯 Decision needed
- Q12.1: Marketing budget Year 1 — PKR ___?
- Q12.2: Primary customer acquisition channel — paid ads, influencers, SEO, referrals (Agent network), partnerships?
- Q12.3: Brand colors — already chosen (Blue/Red/Green/Orange per ehb-uiux skill) · or rebrand?
- Q12.4: Tone of voice — formal-professional vs friendly-casual vs technical-expert?

---

## 13. LEGAL FOUNDATION

### ✅ Locked
- Pakistan jurisdiction · Islamabad arbitration · KCDR mediation
- Compliance frameworks: SECP · Competition Act 2010 · Contract Act 1872 · PECA 2016 · PDPB 2023
- Franchise Agreement Draft v1.0 in `_uploads-source/` (lawyer review pending)

### ❓ Missing (CRITICAL · Week 1 priority per Project Status §07)
- **Franchise lawyer hired** — not yet
- **Trademark filed** — no
- **Business bank account** — open? (for EHB Wallet escrow)
- **EHB Pvt Ltd registration** — already exists per "EHB Technologies (Pvt Ltd)" but verify SECP filings up to date
- **Tax structure** — sole prop · partnership · Pvt Ltd? (Pvt Ltd assumed · confirm)
- **DPIA (Data Protection Impact Assessment)** — required for handling customer data under PDPB 2023
- **Master + Sub + Agent agreement templates** — only Sub Agreement drafted · need Master & Agent versions
- **NDA template** for pilot Subs
- **Health pillar regulatory** — telemedicine licensing? Pharmacy distribution license? (PMC + DRAP)
- **Education pillar regulatory** — accreditation needed if certifying skills? (HEC if claiming degree-equivalent)

### 🎯 Decisions (4 RESOLVED)
- ✅ **Q13.1 LOCKED**: **Law firm on retainer** (ABS / Cornelius Lane Mufti / RIAA Barker Gillette tier) · PKR 50K-150K/month · covers all agreements + trademark + ongoing advice
- ✅ **Q13.2 LOCKED**: **Year 1 legal budget = PKR 8-12 Lakh** (lawyer retainer 6-9L + trademark 30-50K + agreements 50K-1L + filings 50K-1L + buffer 50K)
- ✅ **Q13.3 LOCKED**: **Health pillar DEFERRED to Phase 2** · Phase 1 = Education + Business only · Health launches after PMC + DRAP licensing complete (6-18 month timeline)
- ✅ **Q13.4 LOCKED**: Education = **"Skill courses + completion certificates" only** · NO degree claims · NO HEC required · safe legal posture

### 📋 SECTION 13 STATUS: 🟢 UNBLOCKED

Week 1 legal action plan:
1. Shortlist 3 law firms (ABS · Cornelius Lane Mufti · RIAA Barker Gillette · or local equivalents)
2. Get retainer quotes · pick one · sign engagement letter
3. Lawyer reviews Franchise Agreement Draft v1.0 (in `_uploads-source/`)
4. Lawyer drafts Master Agreement template · Agent Agreement template · NDA template
5. Lawyer files trademark application for "EHB" name + logo
6. Lawyer drafts Privacy Policy + ToS (PECA 2016 + PDPB 2023 compliant)
7. Lawyer completes DPIA (Data Protection Impact Assessment)
8. Confirm SECP filings up to date · Income Tax registration valid

### Major scope change (logged in CHANGE-LOG)
- 3 pillars → **2 pillars active in Phase 1** (Education + Business · Health deferred Phase 2)
- 8 services in Schedule A → **6 services (no Health)** for Phase 1 launch

---

## 14. FINANCIAL PROJECTIONS

### ✅ Locked (per `_active-v2.0/EHB-FRANCHISE-CANONICAL-V2.md` §10)
- Sub earnings table (50/100/200/400/800 orders per month)
- Master earnings table (5/10/20/40 Subs)
- Agent earnings table (10/25/50/100 referrals/month)

### ❓ Missing (HIGH priority)
- **3-year detailed financial model** — month-by-month Excel with assumptions, scenarios, sensitivity
- **Cash flow projections** — when does EHB go cash-flow positive?
- **Pre-launch burn rate** — how much PKR/month before first revenue?
- **Cap table + ownership** — founder %, employee pool, future investor allocation
- **Use of funds** — if raising PKR 1.5-3 Cr (per Project Status §01) · breakdown into tech/legal/marketing/team/runway
- **Investor data room** — pitch deck (already exists) + financial model + cap table + market research + agreements
- **Letter of intent template** for investors

### 🎯 Decision needed
- Q14.1: Year 1 funding need — bootstrap · friends-and-family round PKR ___ · seed round · later?
- Q14.2: Founder equity % — what's reserved for early team? Advisors?
- Q14.3: Revenue target Month 6 — PKR ___? (Currently locked: 100 active franchises · revenue not specified)
- Q14.4: Break-even timeline target — Month 12? Month 18? Month 24?

---

## 15. RISK CONTROLS & FAILURE MODES

### ✅ Locked
- Anti-fraud (device fingerprinting · IP · CNIC OTP · self-referral block)
- Performance score gating (auto-routing reduction)
- Score < 60 termination after 30-day cure
- Refund holdback during disputes
- DMO/HQ Operations escalation chain

### ❓ Missing
- **Cyber insurance** — coverage for data breach, system downtime?
- **Business interruption insurance** — what if hosting fails for days?
- **Founder key-person risk** — what if Rafi is incapacitated? Successor plan?
- **Customer dispute mass-event** — if one Sub has 50+ complaints in a week (rogue franchise) · auto-pause threshold?
- **Black swan events** — pandemic · gov regulation change · payment gateway shutdown · what's the playbook?
- **Settlement Engine catastrophic failure** — what if it splits wrong on 1000 orders? Rollback procedure?
- **Customer data leak** — incident response plan? PECA compliance reporting?

### 🎯 Decision needed
- Q15.1: Insurance — buy cyber + business interruption now (~PKR 200K/yr) or defer to post-launch?
- Q15.2: Founder succession — formal document with COO/co-founder named · or skip until needed?
- Q15.3: Settlement Engine rollback — manual override only · automated rollback if anomaly detected · third-party audit?
- Q15.4: Disaster recovery — daily backups (yes locked) · staging full restore drill quarterly · annual?

---

## 16. ROADMAP & MILESTONES

### ✅ Locked (per Tech Arch v2.0 §07 + Master Reference + Project Status)

```
Week 1-2:  Settlement engine on staging
Week 3-4:  5 pilot Subs (Rawalpindi/Islamabad)
Month 2:   30-day live pilot
Month 3:   Franchise Agreement v1.0 published
Month 3-4: Master applications open top 5 cities
Month 6:   100 active franchises (Phase 2 trigger)
```

### ❓ Missing
- **Pre-Week-1 prep** — what needs to happen FIRST before "Week 1" starts? (lawyer hired · GitHub set up · domain registered · bank account · tech team confirmed)
- **Phase 2 definition** — when 100 franchises hit, what changes? (Add Health fully? Open more cities? Raise external capital?)
- **Phase 3 definition** — international expansion? Multi-currency? When?
- **Quarterly OKRs** — what does Q3 2026 look like? Q4? Q1 2027?
- **Public launch announcement** — soft launch with pilot · or wait for 25 Subs · or wait for 100?

### 🎯 Decision needed
- Q16.1: Public launch trigger — pilot · 10 franchises · 50 · 100?
- Q16.2: International expansion timing — Year 2 · Year 3 · TBD?
- Q16.3: First international country — UAE · Saudi · UK · USA?
- Q16.4: Phase 2 funding — bootstrap from Phase 1 cash flow OR external Series A?

---

---

## 17. GOVERNANCE ARCHITECTURE (added 2026-05-06 · founder uploaded 4 docs)

### Source documents

| # | Doc | Title | Status |
|---|-----|-------|--------|
| 1 | EGCF v1 | Governance & Control Framework | Saved · pending integration |
| 2 | AAMPE v2 | AI Authority Matrix & Permission Engine | Saved · pending integration |
| 3 | ERFIS v1 | Risk Engine & Fraud Intelligence System | Saved · pending integration |
| 4 | UATIG v1 | Universal Audit Trail & Intelligence Graph | Saved · pending integration |
| 5 | SITES v1 | STL Intelligence & Trust Economy System | ⏳ Founder will share next |

Source location: `_uploads-source/_governance/01-04-*.md` (verbatim)
Integration plan: `_planning/GOVERNANCE-INTEGRATION-PLAN.md`

### ✅ Locked (founder verbatim · pending mapping)

- 5-tier governance stack: Policy → Authority → Risk → Execution → Audit → Feedback
- AI Authority levels A0-A6 (Phase 1 max = A4 · no autonomous financial)
- 4-tier permission hierarchy (Core → Country → Master → Sub → Agent · matches franchise tiers)
- Universal Risk Score 0-100 (7-factor formula)
- Fraud Classes F1-F5 with auto-actions
- Risk Levels R0-R5 with auto-actions (R4=freeze · R5=escalate)
- Incident Severity S1-S5 with response targets (S5 immediate · S4 2h · S3 6h · S2 24h · S1 72h)
- Audit retention: financial permanent · STL permanent · AI 5yr · device 3yr · operational 2yr
- Verification levels V0-V5 with delegation (Agent=none · Sub=V1-V2 · Master=V3 · Country=V4 · Core=V5)
- Permission tokens (JSON · scope · expiry · max_amount)
- Hash chain audit integrity
- Event sourcing model
- Intelligence graph (nodes + relationships)

### ❓ Critical drift to resolve (Q17.1)

**STL terminology conflict:**
- New governance docs reference STL L0-L10 (v1.x terminology)
- v2.0 canonical uses Performance Score 0-100
- Founder MUST pick: revert to L0-L10 · stay with Score 0-100 · OR run BOTH via mapping

### 🎯 Decisions (2 RESOLVED · 3 still pending)

- ✅ **Q17.1 LOCKED**: **Option C dual-mode mapping** · system stores Score 0-100 · UI/docs show BOTH (Score 0-9=L1 · 10-19=L2 · ... · 90-100=L10) · all 4 governance docs work as-is via translation table at `_active-v2.0/STL-SCORE-MAPPING-V2.md`
- ✅ **Q17.2 LOCKED**: **Basic permissions Phase 1 · Full governance Phase 2** · Phase 1 launches faster (4-6 weeks MVP) · governance modules Q3-Q4 2026
- ⏳ **Q17.3**: AI authority Phase 1 max — pending (default A2-A4 per docs)
- ⏳ **Q17.4**: Permission tokens — Phase 2 per Q17.2 · just confirm
- ⏳ **Q17.5**: Audit hash chain — Phase 2 per Q17.2 · just confirm

### 📋 SECTION 17 STATUS: 🟢 UNBLOCKED · Phase 1 basics + Phase 2 advanced split locked

### Phase 1 governance must-haves (Basic · in MVP)

| Concept | Source doc | Already in v2.0? |
|---------|------------|:---:|
| 4-tier role hierarchy (Core/Country/Master/Sub/Agent) | EGCF + AAMPE | ✅ |
| Per-role permission tables | AAMPE §4 | ⏳ NEW (add to canonical) |
| Basic audit log (Settlement Engine has this) | EGCF §5 | ✅ partial |
| Settlement Guard rules (already locked) | ERFIS §7 | ✅ |
| Escalation chain (User→Sub→Master→Country→Core) | AAMPE §13 | ✅ partial |
| Score↔STL dual-mode mapping | This new mapping doc | ✅ NEW |
| AI Authority Levels A0-A2 (informational + generate + recommend only) | EGCF §3 | ⏳ implement |
| Basic Risk Levels R0-R3 (clean to restricted · no auto-freeze) | EGCF §6 | ⏳ implement |
| Incident Severity S1-S3 (response targets) | EGCF §7 | ⏳ implement |
| Refund flow rules (already locked) | EGCF §3 | ✅ |
| Manual review queue for high-risk | ERFIS §14 | ⏳ implement |

### Phase 2 governance (Full · Q3-Q4 2026)

| Concept | Source doc | Phase |
|---------|------------|:-----:|
| Permission tokens (signed JSON) | AAMPE §14 | 2 |
| AI Authority A3-A4 (operational assistance · conditional execution) | EGCF §3 | 2 |
| Risk Levels R4-R5 (auto-freeze · escalation) | EGCF §6 | 2 |
| Incident Severity S4-S5 (immediate response) | EGCF §7 | 2 |
| Universal Risk Score (full 7-factor) | ERFIS §2 | 2 |
| 8 Risk Engine modules (Fraud · STL Integrity · Behavioral · Device · Settlement · Franchise · AI Abuse · Reserve) | ERFIS §1 | 2 |
| Verification Levels V0-V5 with delegation | AAMPE §12 | 2 |
| Hash chain audit integrity | UATIG §10 | 2 |
| Event sourcing (full) | UATIG §3 | 2 |
| EHB Intelligence Graph | UATIG §4 | 2 |
| Trust Lineage System | UATIG §5 | 2 |
| AI Explainability Layer | UATIG §6 | 2 |
| Forensic Reconstruction Engine | UATIG §7 | 2 |
| Relationship Risk Analyzer | UATIG §8 | 2 |
| Permission Tokens dynamic | AAMPE §14 | 2 |
| Emergency Override System O1-O3 | AAMPE §7 | 2 |
| Reserve Protection (multi-sig) | ERFIS §10 | 2 |
| Regional Risk Adapters | ERFIS §15 | 2 |

42 new concepts cannot integrate into canonical until STL terminology resolved.

---

## 📊 SUMMARY GAP COUNT

| Section | ❓ Missing items | 🎯 Decisions needed |
|---------|:---:|:---:|
| 01. Vision | 3 | 2 |
| 02. Hierarchy | 4 | 4 |
| 03. Revenue | 5 | 4 |
| 04. Pricing | 4 | 4 |
| 05. Performance Score | 4 | 4 |
| 06. Service Catalog | 6 | 4 |
| 07. Application Flow | 6 | 4 |
| 08. Operations | 6 | 4 |
| 09. Legal Safeguards | 5 | 4 |
| 10. Tech Build | 8 | 5 |
| 11. Pilot Plan | 5 | 4 |
| 12. Marketing | 10 | 4 |
| 13. Legal Foundation | 10 | 4 |
| 14. Financial | 7 | 4 |
| 15. Risk Controls | 7 | 4 |
| 16. Roadmap | 5 | 4 |
| **TOTAL** | **95** | **63** |

**~158 specific items** founder can fill in to make this plan production-ready.

---

## 🎯 PRIORITY ORDER (recommended)

Per Project Status Tracker (May 4 doc) + my judgment:

### Critical (Week 1-2 · blockers)
- Q13.1, Q13.2 — Lawyer hire + budget
- Q10.1, Q10.2 — Domain + GitHub
- Q4.1 — Reconcile Sub fee (50K/100K/200K vs single 100K)
- Q3.1, Q3.2 — Agent-less / Master-less revenue rules (Settlement Engine needs this)

### High (Month 1)
- Q5.1 — Score below 50 policy (founder pending decision)
- Q11.1, Q11.3 — Pilot KPIs + top 5 cities
- Q6.1, Q6.2 — Health/Education first services
- Q14.1, Q14.4 — Year 1 funding + break-even target
- Q12.3 — Brand colors lock (existing or rebrand?)

### Medium (Month 2-3)
- Q2.1, Q2.2 — Master/Sub limits + cross-pillar rules
- Q7.1, Q7.2 — Training platform + language
- Q8.1, Q8.2 — Customer support channel + hours
- Q10.4, Q10.5 — Mobile timing + existing v1.x code reuse

### Low (post-pilot)
- Q15.1, Q15.2 — Insurance + succession
- Q16.2, Q16.3 — International timing + first country
- Q1.1, Q1.2 — Brand naming details

---

## 📋 NEXT-STEP TEMPLATES (when founder fills a gap)

When you provide an answer, follow this format so I can integrate cleanly:

```
Q-number: [your answer]
e.g.
Q5.1: Graduated 5-stage recovery
Q10.1: ehb.com.pk (already owned)
Q14.1: Friends-and-family round PKR 2 Crore
```

Mai turant:
1. Update `_active-v2.0/EHB-FRANCHISE-CANONICAL-V2.md`
2. Append CHANGE-LOG entry
3. Update this execution plan (mark ✅ instead of ❓ / 🎯)
4. If structural impact → update related canonicals
5. Tell you what's still pending

---

## 🔁 CHANGE-LOG

- **v0.1 · 2026-05-06** — Initial draft. 16 sections · 158 gap items identified · priority-ordered. Pending founder input on Critical-tier questions before Week 1 execution can begin.

---

*Working draft · `ehb-info/11-franchise/_planning/FRANCHISE-EXECUTION-PLAN-V2.md` · Owner: Founder + Claude · Re-read fresh per Skill v2.0 Rule 1*
