# 💰 WMS — Franchise & Revenue System

> **Module:** World Medical Services (WMS) — EHB Industry Code `9101`
> **Phase:** 13 of 14
> **Document Type:** Business Architecture · Franchise Operating Model · Revenue Distribution
> **Status:** 🔒 LOCKED — 2026-05-07
> **Audience:** Business Architects · Franchise Teams · Finance · Operations · Governance · Country Managers · Hospital Partnership Teams
> **Companion Documents:** `02-WMS_Roles_And_Permissions.md` · `08-WMS_Governance_STL_System.md` · `12-WMS_Infrastructure_DevOps.md`

---

## 🧭 GOLDEN RULE

> **Healthcare franchise ecosystem must be: Governance-Controlled · STL-Based · Region-Managed · Auditable · Scalable.**

This document defines **HOW WMS scales globally as a business** — who owns what territory, how revenue flows from patient payment to all stakeholders, how franchise operators are held accountable, and how growth happens without compromising trust.

---

## ⚠️ CANONICAL DECISION — HYBRID REVENUE MODEL (FOUNDER-CONFIRMED 2026-05-07)

WMS uses a **two-track revenue model** to reconcile transactional efficiency with franchise contract flexibility. The founder explicitly confirmed both models are canonical, applied in different scopes:

| Track | Model | When It Applies |
|---|---|---|
| **Track A — Transaction Split** | **85 / 10 / 5** | Per-transaction default (appointments, telemedicine, pharmacy, AI services, diagnostics) |
| **Track B — Franchise Contract Split** | **70 / 10 / 10 / 10** | Negotiated franchise contracts (country/regional level), enterprise hospital deals, special partnerships |

This resolves the previously-flagged drift between Phase 13 raw input (70/10/10/10) and canonical EHB memory (85/10/5). **Both are valid in their own scope.** Detailed mechanics in §5–§6.

---

## 📑 TABLE OF CONTENTS

1. [Franchise Overview](#1--franchise-overview)
2. [Franchise Architecture](#2--franchise-architecture)
3. [Franchise Hierarchy](#3--franchise-hierarchy)
4. [Franchise Roles](#4--franchise-roles)
5. [Revenue Model](#5--revenue-model)
6. [Revenue Distribution](#6--revenue-distribution)
7. [STL Integration](#7--stl-integration)
8. [Governance Rules](#8--governance-rules)
9. [Franchise Dashboards](#9--franchise-dashboards)
10. [Franchise Analytics](#10--franchise-analytics)
11. [Hospital Partnerships](#11--hospital-partnerships)
12. [Doctor Partnerships](#12--doctor-partnerships)
13. [Insurance Partnerships](#13--insurance-partnerships)
14. [Expansion Strategy](#14--expansion-strategy)
15. [Global Scaling](#15--global-scaling)
16. [Audit & Compliance](#16--audit--compliance)
17. [Business Infrastructure](#17--business-infrastructure)
18. [Pakistan Special Case](#18--pakistan-special-case)
19. [Open Questions](#19--open-questions)

---

## 1 🌍 FRANCHISE OVERVIEW

### 1.1 Why Franchise?

WMS cannot scale globally as a single centralized operation. Healthcare is regulated at the country level, requires local trust, and demands ground-level operations (hospital relationships, doctor onboarding, emergency coordination). The franchise model lets EHB **scale fast while keeping local accountability**.

### 1.2 Expansion Vehicles

WMS expands globally through:
- **Country Franchises** — National-level rights holders
- **Regional Franchises** (Master) — State/province-level operators
- **City Franchises** (Sub) — Metro-area operators
- **Hospital Partners** — Provider-level integrations
- **Medical Networks** — Multi-clinic groups, lab chains, pharmacy chains

### 1.3 Goals

- 🌐 **Global Healthcare Ecosystem** — One platform, every country, consistent quality
- 💵 **Scalable Revenue** — Each new franchise adds revenue without proportional HQ overhead
- 🏘️ **Localized Operations** — Local language, currency, regulations, emergency systems
- 🛡️ **Governance-Safe Growth** — STL gates and EGCF rules prevent quality erosion

---

## 2 🏗 FRANCHISE ARCHITECTURE

### 2.1 The Franchise Stack

```
┌──────────────────────────────────────────┐
│             EHB Core (HQ)                │  ← Sets policy, owns brand & tech
└──────────────────────────────────────────┘
                    ↓
┌──────────────────────────────────────────┐
│       Global WMS Authority               │  ← Industry-level oversight (9101)
└──────────────────────────────────────────┘
                    ↓
┌──────────────────────────────────────────┐
│    Country Franchise (Global tier)       │  ← National rights (40% of franchise pool)
└──────────────────────────────────────────┘
                    ↓
┌──────────────────────────────────────────┐
│    Regional Franchise (Master tier)      │  ← State/province (30% of franchise pool)
└──────────────────────────────────────────┘
                    ↓
┌──────────────────────────────────────────┐
│    City Franchise (Sub tier)             │  ← Metro/city (20% of franchise pool)
└──────────────────────────────────────────┘
                    ↓
┌──────────────────────────────────────────┐
│    Hospital Partners + Medical Agents    │  ← Provider tier (10% of franchise pool)
│    (operational layer + Agent equity)    │
└──────────────────────────────────────────┘
```

### 2.2 Franchise Types

| Type | Tier | Investment Range | Authority |
|---|---|---|---|
| **Country Franchise** | Global | 500K+ USD | Full national rights, regulatory liaison |
| **Regional Franchise** | Master | 500K USD | State/province operations |
| **City Franchise** | Sub | 50K–200K USD | Metro operations, hospital onboarding |
| **Hospital Partner** | Operational | Per-contract | Patient delivery, doctor management |
| **Medical Agent** | Individual | 10K–30K USD | Onboarding, retention, last-mile |

### 2.3 Reconciliation With Canonical 4-Tier Model

EHB's canonical franchise model defines **4 equity tiers** (Global / Master / Sub / Agent). WMS adds **Hospital Partners** as an **operational layer** alongside the Agent tier (not a separate equity tier). The 4-tier revenue split (40/30/20/10 within franchise pool) is preserved.

---

## 3 🔢 FRANCHISE HIERARCHY

### 3.1 Hierarchy Rules

| Rule | Description |
|---|---|
| **Single Country Franchise per country** | Exclusive national rights (PK is exception — see §18) |
| **Multiple Regional Franchises per country** | Based on geography/population |
| **Multiple City Franchises per region** | One per major metro |
| **Many Hospital Partners per city** | Open onboarding subject to STL ≥ threshold |
| **Cascading STL** | Lower-tier STL averaged into higher-tier STL |
| **Cascading Compliance** | A violation at hospital level affects city → region → country STL |

### 3.2 Territorial Authority

- **Country Franchise** owns the country's operating contract with EHB HQ
- **Regional Franchise** receives sub-license from Country Franchise
- **City Franchise** receives sub-license from Regional Franchise
- **Hospital Partners** sign service agreements with City Franchise (or Regional, where no city franchise exists)

### 3.3 Hierarchy Visual (Pakistan Example)

```
EHB HQ (Pakistan: NO Country Franchise — direct HQ operation)
    ↓
Regional: Punjab · Sindh · KPK · Balochistan · GB · AJK
    ↓
City: Lahore · Islamabad · Karachi · Peshawar · Quetta · Faisalabad · Multan · ...
    ↓
Hospital Partners: Aga Khan · Shifa · Indus · Liaquat · CMH · ...
    ↓
Medical Agents (individual onboarding/retention reps)
```

---

## 4 👥 FRANCHISE ROLES

### 4.1 Role Map

| Role | Tier | Reports To | Primary KPI |
|---|---|---|---|
| **Global Franchise Director** | EHB HQ | Founder/CEO | Total industry revenue, country count |
| **Country Franchise Owner** | Country | Global Director | National revenue, hospital count, compliance score |
| **Regional Franchise Manager** | Regional | Country Owner | Regional revenue, partnerships, STL average |
| **City Franchise Manager** | City | Regional Manager | Active doctors, monthly appointments, response times |
| **Hospital Partner Admin** | Hospital | City Manager | Patient throughput, doctor STL, revenue per provider |
| **Medical Agent** | Individual | City/Hospital | Onboarding count, retention rate, referral revenue |

### 4.2 Country Franchise Responsibilities

- Regional compliance with national health regulations (DRAP, PMC, etc.)
- Hospital onboarding and contract management
- Doctor verification and credential validation
- Emergency response coordination with national systems (1122 in PK, etc.)
- National analytics monitoring and reporting to EHB HQ
- Country-level dispute resolution and escalation
- Local marketing and brand management within EHB guidelines

### 4.3 Regional Franchise Responsibilities

- Local hospital and clinic partnerships
- City-level operational oversight
- Emergency response support and coordination
- STL monitoring across all city/hospital tiers in region
- Sub-licensing to City Franchises
- Regional financial reporting

### 4.4 City Franchise Responsibilities

- Day-to-day metro operations
- Direct relationship with Hospital Partners
- Medical Agent recruitment and management
- Local emergency response
- City-level STL maintenance
- Patient retention and NPS at city level

---

## 5 💰 REVENUE MODEL

### 5.1 Revenue Sources (8 Streams)

| # | Source | Description | Volume Profile |
|---|---|---|---|
| 1 | **Appointments** | In-person OPD bookings | High volume, low margin |
| 2 | **Telemedicine** | Remote consultations | High volume, medium margin |
| 3 | **Pharmacy Orders** | Medication delivery | Medium volume, medium margin |
| 4 | **Diagnostics** | Lab tests, imaging | Medium volume, higher margin |
| 5 | **Emergency Services** | Ambulance, urgent dispatch | Low volume, premium pricing |
| 6 | **AI Subscriptions** | Symptom checker pro, AI second-opinion | Subscription, recurring |
| 7 | **Hospital Partnerships** | Tech-platform fees from hospitals | Contract-based |
| 8 | **Insurance Integration** | Per-claim processing fees | B2B, recurring |

### 5.2 Revenue Type Classification

| Type | Track | Examples |
|---|---|---|
| **Transaction Revenue** | **Track A (85/10/5)** | Per-appointment, per-prescription, per-test |
| **Subscription Revenue** | **Track A (85/10/5)** | AI Pro, Telemedicine Plus |
| **Partnership Revenue** | **Track B (70/10/10/10)** | Hospital onboarding fees, enterprise deals |
| **Franchise Revenue** | **Track B (70/10/10/10)** | Franchise sale, renewal, territory expansion |

---

## 6 💸 REVENUE DISTRIBUTION

### 6.1 Master Flow

```
Customer Payment 
    ↓
Platform Processing (EHB Wallet — EHBGC)
    ↓
Track Selection (transaction vs contract)
    ↓
Auto Revenue Split (smart contract / settlement engine)
    ↓
Distribution to Stakeholders
    ↓
Audit Log (CRB blockchain anchor for Track B + high-value Track A)
```

### 6.2 Track A — Transaction Split (85/10/5)

**Applies to:** All per-transaction healthcare revenue (default).

| Stakeholder | Share | Notes |
|---|---|---|
| **Provider** (Doctor / Hospital) | **85%** | Direct service deliverer |
| **EHB HQ** | **10%** | Platform, AI, governance, R&D |
| **Franchise Chain** | **5%** | Distributed across 4 tiers per §6.4 |

**Why 85% to provider?** Healthcare margins are thin. To attract top-tier providers (and prevent leakage to competing platforms), WMS commits to a market-leading provider share. This is the founder-locked default.

### 6.3 Track B — Franchise Contract Split (70/10/10/10)

**Applies to:** Enterprise franchise contracts, hospital onboarding fees, country/regional partnership deals, sponsored corporate health programs.

| Stakeholder | Share | Notes |
|---|---|---|
| **Provider Pool** (Doctor / Hospital) | **70%** | Service deliverer share in contract revenue |
| **Franchise** | **10%** | Owning franchise tier (Country / Regional / City as contract specifies) |
| **Operations / Delivery** | **10%** | Local logistics, medical agents, support staff, dispatch |
| **EHB Core** | **10%** | HQ platform fee for contract origination & support |

**Why a different split for contracts?** Contract revenue typically bundles services beyond pure medical delivery (logistics, dispatch, on-site management, dedicated account support) — these need explicit allocation that the simpler 85/10/5 cannot capture.

### 6.4 Franchise Pool Sub-Distribution (Within the 5% Track A or 10% Track B Franchise Slice)

The franchise share is further distributed across the 4-tier hierarchy:

| Tier | Share of Franchise Pool |
|---|---|
| Country Franchise (Global) | **40%** |
| Regional Franchise (Master) | **30%** |
| City Franchise (Sub) | **20%** |
| Medical Agent (individual) | **10%** |

### 6.5 Worked Example — Track A (Transaction)

A patient pays **PKR 1,000** for a teleconsultation in Lahore (Pakistan = no Country Franchise).

| Step | Calculation | Amount (PKR) |
|---|---|---|
| Patient pays | — | 1,000.00 |
| Provider (doctor) — 85% | 1,000 × 0.85 | 850.00 |
| EHB HQ — base 10% | 1,000 × 0.10 | 100.00 |
| Franchise pool — 5% | 1,000 × 0.05 | 50.00 |
| → Country tier (PK has none → redirects to HQ) | 50 × 0.40 | 20.00 → HQ |
| → Regional Franchise (Punjab) | 50 × 0.30 | 15.00 |
| → City Franchise (Lahore) | 50 × 0.20 | 10.00 |
| → Medical Agent | 50 × 0.10 | 5.00 |
| **HQ effective gross take in PK** | 100 + 20 | **120.00 (12% gross)** |

> ⚠️ **Note:** Memory specifies "Pakistan: HQ effective take = 6.5% **net**". The 12% above is gross. The 6.5% net likely accounts for HQ's operational costs of running the country tier directly (staff, compliance, regional ops). Final reconciliation pending Finance team confirmation.

### 6.6 Worked Example — Track B (Enterprise Hospital Contract)

A 500-bed hospital signs a USD 200,000/year platform contract with WMS via the Lahore City Franchise.

| Step | Calculation | Amount (USD) |
|---|---|---|
| Annual contract value | — | 200,000 |
| Provider Pool — 70% | 200,000 × 0.70 | 140,000 |
| Franchise (Lahore City) — 10% | 200,000 × 0.10 | 20,000 |
| Operations / Delivery — 10% | 200,000 × 0.10 | 20,000 |
| EHB Core — 10% | 200,000 × 0.10 | 20,000 |

The "Provider Pool" here represents bundled services (doctor consultations, AI tools, etc.) which are then settled per-transaction within the hospital using Track A logic, ensuring downstream consistency.

### 6.7 Optional Models

- **Country-Specific Splits** — Adjusted for local economics (e.g., low-margin markets may shift more to provider)
- **Insurance Three-Way Splits** — Provider / platform / insurer negotiated per agreement
- **Promotional Splits** — Time-bound launch incentives (more share to early-adopter providers)
- **Volume-Based Adjustments** — Top-tier hospitals on Track B may negotiate up to 75% provider pool share

### 6.8 Settlement Cadence

| Stakeholder | Settlement | Notes |
|---|---|---|
| Provider | T+1 or T+7 (provider preference) | Direct to wallet |
| EHB HQ | Real-time | Internal accounting |
| Franchise tiers | Weekly (Mondays) | Roll-up of week's transactions |
| Medical Agents | Monthly | With detailed statement |
| Track B Operations Pool | Monthly | Reconciled against logistics costs |

---

## 7 📊 STL INTEGRATION

### 7.1 STL's Effect on Franchise Operations

| STL Range | Effect on Franchise/Provider |
|---|---|
| **Higher STL (≥ 90)** | Higher visibility in patient search, priority routing, more automation, more franchise authority |
| **Mid STL (75–89)** | Standard placement, manual review on edge cases |
| **Lower STL (60–74)** | Reduced visibility, mandatory governance review on actions, restricted authority |
| **Below 60** | Onboarding halt, escrow hold, mandatory remediation |

### 7.2 STL Score Cascading

The canonical STL formula (`PSS×0.4 + CRB×0.3 + DMO×0.3`) applies at the entity level. Cascading rules:

- Hospital STL = weighted average of its doctors' STL scores
- City Franchise STL = weighted average of its hospitals' STL
- Regional Franchise STL = weighted average of its cities' STL
- Country Franchise STL = weighted average of its regions' STL

### 7.3 STL-Linked Authority Matrix

| Authority | Min STL Required |
|---|---|
| Onboard a doctor | Hospital STL ≥ 70 |
| Onboard a hospital | City Franchise STL ≥ 75 |
| Onboard a city | Regional Franchise STL ≥ 80 |
| Pioneer new region | Country STL ≥ 85 |
| Acquire new country license | Demonstrated governance score ≥ 90 |

### 7.4 STL-Linked Revenue Bonuses

- **STL ≥ 90:** +2% provider share bonus on Track A (funded from EHB's 10% slice)
- **STL 80–89:** Standard share
- **STL 60–79:** Standard share + improvement plan required
- **STL < 60:** Revenue held in escrow pending review (per Phase 8 governance)

### 7.5 STL Anti-Fraud (MIN-Chain Rule)

Per canonical EHB formula, the MIN-chain anti-fraud rule applies: **a single PSS, CRB, or DMO sub-score below 50 caps the final STL at 50**, regardless of weighted average. This prevents franchise operators from gaming high STL by excelling in two pillars while neglecting one.

---

## 8 🛡 GOVERNANCE RULES

### 8.1 Required Controls

- **Mandatory Audits** — Quarterly per franchise tier, annually external
- **Compliance Checks** — Real-time, every transaction
- **AI Governance** — All AI-driven decisions logged and reviewable
- **Fraud Detection** — Per Phase 7 AI fraud module + per Phase 10 controls
- **Regional Approvals** — Country-specific actions need country franchise sign-off (HQ for PK)

### 8.2 Action Flow

```
Franchise / Hospital Action 
    ↓
STL Validation (entity STL above required threshold?)
    ↓
Governance Check (against EGCF policy)
    ↓
Fraud Detection (AAMPE + AI fraud module)
    ↓
Approval / Rejection
    ↓
Audit Log (CRB anchor for high-value or compliance-relevant actions)
```

### 8.3 Penalty System

| Violation | First Offense | Repeat |
|---|---|---|
| Doctor credential drift | Warning + 30-day fix window | STL −10, escrow hold |
| Hospital partnership rule break | STL −5 | Partnership review |
| Franchise SLA miss | Warning | Tier downgrade review |
| Fraud detected | Immediate freeze + investigation | License revocation |
| Patient data violation | Mandatory training + STL −15 | Termination |
| Track misclassification (Track A as B for tax avoidance) | Audit + correction | License revocation |

---

## 9 📈 FRANCHISE DASHBOARDS

Per Phase 11 (Analytics & Dashboards), each franchise tier has a tailored dashboard:

### 9.1 Country Franchise Dashboard

- National revenue trends (Track A vs Track B breakdown)
- Region-wise performance
- Hospital onboarding pipeline
- Compliance score (national average)
- Emergency response national stats
- Top-performing and at-risk regions

### 9.2 Regional Franchise Dashboard

- Regional revenue (with track split)
- City-wise breakdown
- Hospital STL trends
- Local emergency metrics
- Doctor activity heatmap

### 9.3 City Franchise Dashboard

- City revenue
- Hospital-by-hospital throughput
- Real-time appointment volume
- Active doctors and STL distribution
- Medical Agent leaderboard
- Patient NPS

### 9.4 Common Widgets Across All Dashboards

- Revenue Analytics (Track A / Track B segmented)
- STL Analytics
- Hospital Metrics
- Emergency Metrics
- AI Usage Stats

---

## 10 📊 FRANCHISE ANALYTICS

### 10.1 Tracked KPIs

| KPI | Definition | Target |
|---|---|---|
| **Revenue Growth (MoM)** | Month-over-month franchise revenue | ≥ 8% during scaling phase |
| **Track A vs Track B Mix** | % of revenue from each track | Healthy mix typically 70/30 to 85/15 |
| **Hospital Onboarding Rate** | New hospitals per quarter | ≥ 5 per major city |
| **Emergency Performance** | Avg dispatch-to-arrival time | ≤ 12 min urban, ≤ 25 min rural |
| **STL Trend** | Quarterly STL average movement | Trending upward, ≥ 75 baseline |
| **Doctor Activity** | Active doctors / registered doctors | ≥ 70% |
| **Patient Retention** | Returning patients / total | ≥ 60% (12-month window) |
| **Provider Satisfaction (NPS)** | Provider survey score | ≥ 50 |

### 10.2 Reporting Cadence

- **Daily:** Operational metrics (real-time dashboards)
- **Weekly:** Franchise tier roll-ups
- **Monthly:** EHB HQ executive review
- **Quarterly:** Board-level franchise performance review
- **Annually:** Strategic review and territory rebalancing

---

## 11 🏥 HOSPITAL PARTNERSHIPS

### 11.1 Partnership Types

| Type | Description |
|---|---|
| **Hospital** | Full-service medical facility |
| **Clinic** | Outpatient-focused, smaller scale |
| **Lab** | Diagnostic services (pathology, imaging) |
| **Pharmacy** | Medication dispensing & delivery |

### 11.2 Onboarding Requirements

- Valid healthcare license (verified with national authority)
- STL initial assessment ≥ 60 to onboard
- Governance approval from City Franchise (with regional escalation if needed)
- Audit compliance (last 2 years of operational records)
- Insurance verification
- Signed partnership agreement (Track B contract)

### 11.3 Partnership Tiers

| Tier | STL Range | Benefits |
|---|---|---|
| **Premier** | 90+ | Featured listing, priority routing, AI co-pilot access, lower platform fee |
| **Standard** | 75–89 | Standard placement, full feature access |
| **Provisional** | 60–74 | Limited feature set, mandatory monthly review |

---

## 12 👨‍⚕️ DOCTOR PARTNERSHIPS

### 12.1 Onboarding Requirements

- Medical degree verification (PMDC for PK, equivalent for other countries)
- Specialty certification (where applicable)
- Hospital affiliation (or independent practice license)
- STL initial assessment ≥ 60 to onboard
- Background check (clean malpractice history)
- Signed code of conduct (EHB Healthcare Provider Charter)

### 12.2 Doctor Benefits Package

- **Visibility:** Profile in patient search, ranked by STL
- **Telemedicine Access:** Built-in video consultation tools
- **AI Tools:** Symptom checker, drug interaction checker, AI second-opinion
- **Analytics Dashboards:** Personal practice analytics
- **Continuing Education:** AI-curated CME content
- **Revenue Transparency:** Real-time wallet, on-demand settlement
- **EHBGC Wallet:** Stable coin payouts, optional EHBGX growth allocation

### 12.3 Doctor STL Maintenance

Per Phase 8 governance — STL recalculated monthly based on:
- Patient ratings
- Compliance score
- Successful appointments
- AI second-opinion concordance
- Continuing education completion
- No-show / cancellation rate

---

## 13 🧪 INSURANCE PARTNERSHIPS

### 13.1 Purpose

Integrate insurance into the patient journey: pre-authorization, claim processing, coverage validation, and direct billing.

### 13.2 Integration Flow

```
Treatment Request 
    ↓
Insurance Validation (real-time API check)
    ↓
Coverage Check (procedure covered? balance sufficient?)
    ↓
Pre-Authorization (if required by policy)
    ↓
Approval / Rejection
    ↓
Treatment Delivered
    ↓
Claim Submission (auto-generated from treatment record)
    ↓
Insurer Settlement (T+30 typical)
    ↓
Billing Adjustment (patient pays only co-pay)
```

### 13.3 Insurer Onboarding Requirements

- Valid insurance license in country of operation
- API integration capability (or willingness to integrate)
- Claim settlement history (no excessive denial rates)
- Solvency verification
- Signed three-way agreement (insurer ↔ EHB ↔ provider network)

### 13.4 Revenue Impact

Insurance partnerships create **B2B per-claim processing fees** (Track B revenue). These do not affect the per-treatment provider share to patient — rather, they monetize the platform's role as claims processor. Three-way splits negotiated per insurer agreement.

---

## 14 🚀 EXPANSION STRATEGY

### 14.1 Country Selection Framework

Score each candidate country on:

| Factor | Weight | What to Look For |
|---|---|---|
| **Population** | 20% | Larger = more total addressable market |
| **Healthcare Need** | 25% | Underserved populations, rural gaps |
| **Regulations** | 20% | Telemedicine-friendly, foreign investment open |
| **Emergency Infrastructure** | 15% | Existing systems we can integrate |
| **Digital Adoption** | 10% | Smartphone penetration, payment digitization |
| **Local Partnerships** | 10% | Pre-identified hospital/insurer partners |

### 14.2 Country Launch Flow

```
Candidate Country Identified
    ↓
Compliance & Regulatory Research (2–3 months)
    ↓
Country Franchise Partner Selected (or HQ-direct decision like PK)
    ↓
Localization Sprint (language, currency, emergency #s, drug formulary)
    ↓
Hospital & Insurance Partnerships Signed
    ↓
Soft Launch (single city, beta users)
    ↓
Operations Refinement
    ↓
Full Country Availability
    ↓
Regional Expansion Within Country
```

### 14.3 Expansion Timeline (Reference)

- **Compliance research:** 60–90 days
- **Franchise partner selection:** 60–120 days (parallel)
- **Localization:** 90–180 days
- **Soft launch:** 90 days
- **Full launch:** 30–60 days post soft launch
- **Total:** ~12–18 months per country

---

## 15 🌎 GLOBAL SCALING

### 15.1 Required Capabilities

- **Multi-Language:** Urdu · English · Arabic · Hindi · Spanish · Mandarin · French (priority order)
- **Multi-Currency:** PKR · USD · AED · EUR · INR · CNY (initial set)
- **Regional Compliance:** DRAP/PMC (PK) · FDA/HHS (US) · EMA (EU) · MoH (UAE) · MOHFW (IN)
- **Local Emergency Systems:** Integration per country (1122/911/112/999)
- **Country Governance:** Local committees, country-specific Compliance Officer
- **Local Payment Rails:** Bank transfer + local wallets per country (Easypaisa/JazzCash in PK, etc.)
- **Currency Conversion:** EHBGC as cross-border settlement layer

### 15.2 Global Rollout Roadmap (Reference)

| Wave | Timeline | Countries |
|---|---|---|
| Wave 1 | 2026 | Pakistan (HQ-direct) |
| Wave 2 | 2027 | UAE · Saudi Arabia · Bangladesh |
| Wave 3 | 2028 | Egypt · Indonesia · Nigeria |
| Wave 4 | 2029 | India (subject to regulatory) · Turkey · Malaysia |
| Wave 5 | 2030+ | EU · UK · LATAM · expanded SAARC |

*Roadmap is indicative; subject to regulatory and partnership progress.*

---

## 16 📜 AUDIT & COMPLIANCE

### 16.1 Audit Categories

| Category | Frequency | Auditor |
|---|---|---|
| **Financial Audit** | Quarterly internal, Annual external | EHB Finance + Big-4 firm |
| **Operational Audit** | Quarterly | Country Franchise + EHB Ops |
| **AI Audit** | Continuous + quarterly review | EHB AI Department + DMO |
| **STL Audit** | Monthly automated | Governance Service |
| **Compliance Audit** | Annual + on-incident | Country Compliance Officer |

### 16.2 Audit Tracks

- **Revenue Distribution** — Verify split correctness (Track A vs B applied properly)
- **Track Misclassification** — Detect attempts to label transactions as contracts (or vice versa)
- **Fraud Attempts** — Detected, blocked, escalated
- **Compliance Violations** — Logged, remediated, reported
- **Emergency Misuse** — False alerts, abuse patterns
- **Provider Conduct** — Patient complaints, disciplinary actions

### 16.3 CRB (Blockchain) Anchoring

High-value or compliance-relevant events anchored on CRB:
- All Track B contracts signed
- Country license issuances
- Disciplinary actions on providers
- Major settlement events (≥ defined threshold)
- STL milestone changes (≥ 10-point movement)
- Franchise tier changes

---

## 17 ☁ BUSINESS INFRASTRUCTURE

### 17.1 Required Systems

- **Centralized Billing** — Single source of truth for invoicing
- **Automated Payouts** — No human-in-the-loop for routine settlements
- **Track Classification Engine** — Auto-tags revenue events as Track A or Track B based on rule set
- **Franchise Analytics** — Real-time dashboards (per Phase 11)
- **Scalable Payments** — Wallet (EHBGC) + traditional rails + EHBGX optionality

### 17.2 Settlement Engine Components

- Transaction journal (write-once, audit-ready)
- Track classification service (auto-routes to A or B logic)
- Split calculation service (Track A or Track B math)
- Multi-currency conversion engine
- Settlement scheduler (real-time / daily / weekly per stakeholder)
- Reconciliation service (auto-detect mismatches)
- Payout dispatcher (wallet credits, bank transfers)

### 17.3 Integration With EHB Wallet

- All transactions flow through EHB Wallet
- EHBGC used as primary settlement currency (stable)
- EHBGX optional for franchise/agent rewards (growth token, 1B supply, $0.01 launch)
- Cross-border settlement via blockchain rails (BSC → Mosaic → Polkadot per canonical roadmap)

---

## 18 🇵🇰 PAKISTAN SPECIAL CASE

### 18.1 Why Pakistan Is Different

EHB Technologies is **headquartered in Islamabad, Pakistan**. The founder's home market is treated as **HQ-direct** rather than a Country Franchise:

- **No Country Franchise** in Pakistan
- HQ operates the country tier directly
- Only **3 active franchise tiers** in PK: Regional · City · Agent
- Hospital Partners and Medical Agents operate normally

### 18.2 Revenue Implications (PK)

The 5% franchise pool's 40% Country slice (effectively 2% of gross transaction revenue under Track A) **redirects to EHB HQ** in Pakistan. This makes HQ's effective take:

> **HQ Base 10% + Redirected Country 2% = 12% gross**, *minus* operational costs of running the country tier directly.

> Memory specifies **HQ effective take = 6.5%** for Pakistan. This 6.5% is interpreted as **net** after country-tier operational costs are subtracted from the 12% gross. Final reconciliation pending Finance team confirmation.

### 18.3 PK Operational Implications

- Country compliance handled by HQ Compliance Officer (no separate Country Franchise officer)
- Regional Franchises (Punjab, Sindh, KPK, Balochistan, GB, AJK) report directly to HQ
- National emergency coordination (1122) handled by HQ Operations
- Faster decision-making (no country franchise approval layer)

### 18.4 When PK Becomes a Country Franchise

If at any future point HQ decides to franchise Pakistan, this section is revisited. Until then: **HQ-direct is canonical for PK**.

---

## 19 ❓ OPEN QUESTIONS

| # | Question | Owner | Resolution Target |
|---|---|---|---|
| Q1 | Confirm Pakistan HQ effective take: 6.5% net or 12% gross — final operational cost model? | Finance + Founder | Before PK launch |
| Q2 | Track classification edge cases — who decides Track A vs Track B when ambiguous? | Founder + Legal | Before first enterprise contract |
| Q3 | Insurance partnership three-way split — standard template or per-deal? | Finance + Insurance Lead | Before first insurance partner signs |
| Q4 | Promotional split rules — duration, max bonus, approval process | Founder + Marketing | Before launch promotions |
| Q5 | Country Franchise minimum investment thresholds — fixed or per-country? | Founder + Finance | Before second country selection |
| Q6 | STL bonus for top providers — funded from HQ slice or franchise slice? | Finance + DMO | Before full launch |
| Q7 | Cross-border patient (PK patient seeing UAE doctor) — which country's franchise gets the share? | Founder + Legal | Before second country launch |
| Q8 | Currency hedging strategy when local currency depreciates significantly | Finance | Before second country launch |
| Q9 | Track B contract minimum value threshold — below this, default to Track A? | Founder + Finance | Before 100 hospital contracts signed |

---

## 🧠 PROFESSIONAL FRANCHISE RULE

> This document defines the **business ecosystem and revenue logic** — not legal contracts, taxation rules, or accounting implementation. Finance, legal, and accounting teams will implement specific contracts, taxation handling, regional licensing, and bookkeeping in compliance with the architectural principles established here.

---

## 📎 RELATED DOCUMENTS

- `02-WMS_Roles_And_Permissions.md` — Role-level permissions including franchise roles
- `08-WMS_Governance_STL_System.md` — STL formula, EGCF, governance flow
- `11-WMS_Analytics_Dashboards.md` — Detailed franchise dashboard specs
- `12-WMS_Infrastructure_DevOps.md` — Multi-country technical infrastructure
- `14-WMS_Testing_QA_Deployment.md` — Country launch testing & QA

---

```yaml
document:
  id: WMS-PHASE-13
  title: WMS Franchise & Revenue System
  version: 1.0.0
  status: LOCKED
  locked_date: 2026-05-07
  module: World Medical Services (WMS)
  industry_code: 9101
  phase: 13 of 14
  audience: [Business Architect, Franchise Teams, Finance, Operations, Governance]
  canonical_alignment:
    revenue_model: "HYBRID — Track A (85/10/5) for transactions + Track B (70/10/10/10) for franchise contracts"
    franchise_tiers: "4 (Country/Regional/City/Agent) + Hospital Partner operational layer"
    franchise_pool_split: "Country 40 / Regional 30 / City 20 / Agent 10"
    pakistan_exception: "No Country Franchise — HQ direct; effective HQ take = 6.5% net"
    blockchain_anchor: "BSC → Mosaic → Polkadot"
  drift_resolutions:
    - issue: "70/10/10/10 vs 85/10/5"
      resolution: "HYBRID model adopted — both tracks valid in different scopes (founder-confirmed 2026-05-07)"
    - issue: "6 levels vs 4 levels"
      resolution: "4 equity tiers + Hospital Partner as operational layer"
  open_questions: 9
```

---

*EHB Technologies (SMC-Private) Limited · WMS Module · Phase 13 of 14 · v1.0 · 2026-05-07*
