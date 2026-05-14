# PHASE 2 — INDUSTRY SELECTION PLAN

**Document Version:** 1.0 (LOCKED)
**Date:** 2026-05-13
**Founder:** Muhammad Rafi
**Scope:** Industries 5-8 (next 4 verticals after Phase 1 pilots)
**Activation Window:** Day 85 to Day 180 (Months 4-6 post-pilot launch)
**Prerequisite:** Phase 1 GO decision passed at Day 84

---

## EXECUTIVE SUMMARY

Phase 1 proved 4 industries (HPS · GSM · OBS · ELS) can run on the same trust layer. Phase 2 must prove the trust layer scales to **fundamentally different** industries — healthcare with regulatory complexity, legal with high-stakes liability, travel with cross-border money, agriculture with rural distribution.

This document locks **Phase 2 industries**, their **selection rationale**, **risk profile**, **revenue potential**, **prerequisite Phase 1 milestones**, and **launch sequence**.

---

## PHASE 2 INDUSTRIES (LOCKED)

| # | Industry | Code | Sector | Launch Order | Phase 1 Dependency |
|---|---|---|---|---|---|
| 5 | Wellness Medical Services | WMS | Health | Day 85-100 (first) | PSS L4 · CRB L2 |
| 6 | Legal & Advisory Services | LAW | Legal | Day 100-120 (second) | PSS L5 · CRB L3 · AI Lawyer L3+ |
| 7 | Travel & Pilgrim Services | TPS | Travel | Day 120-150 (third) | Wallet AED/SAR · DMO cross-border |
| 8 | Agriculture & Rural Marketplace | AGR | Agriculture | Day 150-180 (fourth) | Franchise rural · GPS field agents |

---

## INDUSTRY 5 — WELLNESS MEDICAL SERVICES (WMS)

### Why First in Phase 2

Healthcare is the **highest-trust requirement** in Pakistan — fake doctors, fake medicines, and fake reports cause measurable harm. EHB's trust layer (PSS + CRB + STL + DMO) maps perfectly onto medical credentialing. Demand is universal; competition (Marham, Sehat Kahani) is fragmented.

### Sub-Services Within WMS

| Sub-Service | Provider Type | CRB Verification |
|---|---|---|
| Doctor consultations (in-person + telemedicine) | Doctors | PMDC cross-check + degree + 5-year experience minimum |
| Pharmacy (medicine ordering + delivery) | Licensed pharmacies | DRAP cross-check + storage license |
| Diagnostic labs (blood · imaging · genetic) | Labs | PNAC accreditation + ISO 15189 |
| Hospital admission booking | Hospitals | Provincial Health Dept registration |
| Home nursing services | Trained nurses | PNC cross-check + 2-year experience |
| Physiotherapy | Physios | PRC cross-check |
| Mental health (counselors + psychiatrists) | Licensed practitioners | PMDC psych specialist + 100-hour supervised practice |
| Dental services | Dentists | PMDC dental specialty |
| Veterinary | Vets | Pakistan Veterinary Medical Council |

### Phase 1 Prerequisites

| Phase 1 Milestone | Required Status | Why |
|---|---|---|
| PSS L4 verification working | ✅ live | Doctors require utility bill + address proof |
| AI Diagnosis flagship live | ✅ live | Symptom checker drives WMS bookings |
| Wallet handles PKR 1L+ txns | ✅ live | Hospital bills routinely exceed this |
| DMO Tier 3 specialist queue | ✅ live | Medical disputes need industry specialists |
| Blockchain certs working | ✅ live | Doctor licenses must be tamper-proof |
| 4 industries running stably | ✅ Day 84 GO criterion | Capacity for 5th industry |

### Regulatory Integrations Required

1. **PMDC** (Pakistan Medical Commission) — doctor license cross-check API
2. **DRAP** (Drug Regulatory Authority Pakistan) — pharmacy + medicine validity
3. **PNAC** (Pakistan National Accreditation Council) — lab accreditation
4. **Provincial Health Departments** — hospital and clinic registration
5. **PNC** (Pakistan Nursing Council) — nurse credentials
6. **NEPRA-like medical data privacy** — patient confidentiality compliance

**Risk:** PMDC and DRAP APIs may not exist or may be rate-limited. **Mitigation:** Manual verification fallback in Sprint 9 with paid PMDC researcher.

### AI Integrations

| AI Module | Use in WMS |
|---|---|
| AI Diagnosis | Symptom checker → recommends verified doctor |
| AI Fraud Detector | Catches fake prescriptions · cross-references DRAP |
| AI Lawyer | Patient consent forms · liability waivers |
| AI Business Advisor | For doctors: clinic analytics · pricing optimization |

### Revenue Model

- Doctor consultation: 15% commission (high-margin)
- Pharmacy: 5% commission (volume play)
- Lab tests: 10% commission
- Hospital bookings: PKR 500 flat fee + 2% commission
- AI Diagnosis subscription gate: L4+ (PKR 999/mo)
- Premium doctor listings: PKR 5,000/mo per doctor

### Phase 1 → Phase 2 Bridge Milestones (must complete Day 84-99)

```
Day 85: PMDC outreach begins (3 founders meet PMDC officials)
Day 88: API documentation request sent to DRAP
Day 92: First 10 doctor candidates contacted (Islamabad + Pindi)
Day 95: WMS-specific CRB exam designed (50 MCQs by medical advisor)
Day 100: WMS soft launch · 10 doctors · 3 pharmacies · 2 labs live
```

### Success Metrics (Day 100-130)

- 100 doctors verified
- 30 pharmacies onboarded
- 15 diagnostic labs live
- 500 consultations booked
- 0 patient-safety incidents
- AI Diagnosis subscription: 200 paid users at L4+

---

## INDUSTRY 6 — LEGAL & ADVISORY SERVICES (LAW)

### Why Second

Legal services have **catastrophic downside** when wrong (jail · loss of property · custody). Existing platforms (Pak Legal · Pakistan Bar Council site) are fragmented and don't verify. EHB's AI Lawyer flagship was built precisely for this market — Phase 2 monetizes it.

### Sub-Services Within LAW

| Sub-Service | Provider Type | CRB Verification |
|---|---|---|
| Document drafting (NDA · agreements · wills) | Lawyers + AI Lawyer | Bar Council license check |
| Property law (sales · transfers · disputes) | Property lawyers | Bar Council + property law specialty |
| Family law (divorce · custody · inheritance) | Family lawyers | Bar Council + family court bar member |
| Corporate law (SECP filings · contracts) | Corporate lawyers | Bar Council + SECP appearance record |
| Criminal defense | Criminal lawyers | Bar Council + criminal bar member |
| Tax law (FBR matters) | Tax lawyers | Bar Council + FBR ATIR appearance |
| Notary services | Notary publics | District registration |
| Legal translation | Certified translators | Cert from Ministry of Foreign Affairs |
| Will execution & estate planning | Estate lawyers | Bar Council + 5-year specialty |
| Pro bono legal aid | Verified lawyers · sliding fee | Same as above + pro bono pledge |

### Phase 1 Prerequisites

| Phase 1 Milestone | Required Status |
|---|---|
| PSS L5 (video KYC working) | ✅ live (lawyers must video-verify) |
| AI Lawyer flagship complete | ✅ live with templates |
| Wallet escrow for large amounts | ✅ live |
| Document upload + e-signature flow | ⚠️ Build in Sprint 7 |

### Regulatory Integrations Required

1. **Provincial Bar Councils** (Punjab · Sindh · KP · Balochistan · Islamabad)
2. **Pakistan Bar Council** (national)
3. **FBR ATIR** for tax appearance records
4. **District Bar Associations** for local verification

### AI Integrations

| AI Module | Use in LAW |
|---|---|
| AI Lawyer | Drafts contracts · answers legal Q&A · pre-screen for lawyer |
| AI Fraud Detector | Catches fake legal opinions · cross-references precedent DB |
| AI Resume Builder | Lawyer profile generator with case history |
| AI Business Advisor | Legal practice analytics for lawyers |

### Revenue Model

- Document drafting: PKR 500-5,000 per doc + 10% commission
- Consultation: 15% commission (PKR 1,000-10,000/hour rates)
- AI Lawyer subscription: L3 (PKR 599/mo · drives demand)
- Premium lawyer listings: PKR 10,000/mo (lawyers compete for visibility)
- Notary fees: 10% commission
- Legal aid: 0% commission (social good play · drives brand)

### Risk Profile

- **High:** Lawyer malpractice claims back to EHB
- **Mitigation:** Mandatory professional indemnity insurance for all LAW providers · DMO escalation tier 5 (Country Head) for all serious complaints
- **Mitigation:** Clear "EHB facilitates · doesn't practice law" disclaimer everywhere

### Bridge Milestones (Day 100-119)

```
Day 100: Bar Council outreach · sign MoU for license verification
Day 105: AI Lawyer template library expanded (50 templates · all 4 provinces)
Day 110: First 5 lawyers onboarded (Islamabad)
Day 115: LAW CRB exam designed by retired judge (advisor role)
Day 120: LAW soft launch · 20 lawyers · 5 specialties live
```

### Success Metrics (Day 120-150)

- 100 lawyers verified across 4 provinces
- 1,000 documents drafted via AI Lawyer
- 500 consultations booked
- 0 malpractice claims unresolved
- AI Lawyer subscription: 500 paid users at L3+

---

## INDUSTRY 7 — TRAVEL & PILGRIM SERVICES (TPS)

### Why Third

Pakistan has 4M+ diaspora in Gulf · annual Hajj of 100K+ · Umrah of 1M+ pilgrims · domestic tourism worth USD 5B/yr. Massive market · fragmented · scam-ridden (fake Hajj packages are common). EHB's trust layer is built for this.

### Sub-Services Within TPS

| Sub-Service | Provider Type | CRB Verification |
|---|---|---|
| Hajj packages | Approved Hajj operators | Ministry of Religious Affairs license |
| Umrah packages | Approved Umrah operators | MORA + Saudi visa quota |
| Domestic tour packages (Northern · Lahore · Karachi) | Tour operators | TPC/Sindh Tourism Dept registration |
| International tour packages | Travel agencies | IATA member or local equiv |
| Hotel bookings (Pakistan + Gulf) | Hotels · resorts | Tourism dept registration |
| Flight ticketing | IATA agents | IATA license |
| Visa processing | Visa consultants | OPF + lawyer cross-check (criminal misuse risk) |
| Tour guides (verified) | Local guides | Tourism dept + language certs |
| Cultural experiences (food tours · heritage) | Local hosts | Tourism dept + community references |
| Rental cars + drivers (multi-day trips) | Verified rental companies | Punjab/Sindh transport license |

### Phase 1 Prerequisites

| Phase 1 Milestone | Required Status |
|---|---|
| Multi-currency wallet (AED · SAR · USD) | ⚠️ Build in Sprint 8 |
| Cross-border DMO coordination | ⚠️ Build in Sprint 9 |
| AI Tutor for language phrase coaching | ✅ live |
| Hotel/airline integration (Skyscanner-style API) | ⚠️ Build in Sprint 10 |

### Regulatory Integrations Required

1. **MORA** (Ministry of Religious Affairs) — Hajj/Umrah operator list
2. **TPC** (Tourism Promotion Council) — domestic tour operator registration
3. **OPF** (Overseas Pakistanis Foundation) — visa consultant background
4. **IATA** — global travel agency credentials
5. **Saudi Hajj Ministry** — visa quota integration (Phase 3)

### AI Integrations

| AI Module | Use in TPS |
|---|---|
| AI Lawyer | Visa application help · refund disputes |
| AI Tutor | Arabic phrases for Hajj/Umrah · English for international travel |
| AI Fraud Detector | Catches fake Hajj packages · validates against MORA list |
| AI Business Advisor | Tour operator analytics · pricing optimization |

### Revenue Model

- Hajj/Umrah packages: 5% commission (lower margin · trust play · high volume)
- Domestic tours: 12% commission (high margin)
- International tours: 10% commission
- Hotel bookings: 8-12% commission
- Flight ticketing: 5% commission
- Visa consultancy: 15% commission (highest margin · highest scam risk)
- Tour guide bookings: 15% commission

### Risk Profile

- **High:** Hajj/Umrah package fraud is well-documented in Pakistan
- **Mitigation:** Only MORA-approved operators get listed · double-verification via 2 independent franchise field agents · escrow held until pilgrim returns
- **Mitigation:** "Hajj/Umrah Guarantee" — if package fails, EHB refunds within 7 days from Reserve Fund

### Bridge Milestones (Day 120-149)

```
Day 120: MORA list scraping + verification setup
Day 125: First 10 Hajj/Umrah operators onboarded
Day 130: Multi-currency wallet (PKR + AED + SAR) live in Wallet module
Day 135: First 50 hotel listings (Pakistan northern areas)
Day 140: AI Tutor Arabic phrasebook for Hajj live
Day 145: TPS CRB exam designed (by Hajj operator advisor)
Day 150: TPS soft launch · 30 operators · all 10 sub-services live
```

### Success Metrics (Day 150-180)

- 50 MORA-approved Hajj/Umrah operators
- 200 hotel listings
- 100 verified tour guides
- 1,000 bookings made
- 0 unresolved package failures
- USD 200,000 GMV in Phase 2 last 30 days

---

## INDUSTRY 8 — AGRICULTURE & RURAL MARKETPLACE (AGR)

### Why Fourth

60% of Pakistan is rural. Agriculture is 22% of GDP. Farmers are scammed routinely on seeds, fertilizers, pesticides, and equipment. Middlemen take 60% of farmer income. EHB's franchise model gives rural penetration that pure-digital startups (Tazah Technologies, etc.) lack.

### Sub-Services Within AGR

| Sub-Service | Provider Type | CRB Verification |
|---|---|---|
| Seed & fertilizer marketplace | Authorized dealers | Agriculture Dept dealer license |
| Pesticide & herbicide sales | Licensed pesticide sellers | Ministry of National Food Security license |
| Farm equipment (tractor · thresher · drip irrigation) | Equipment dealers | Local dealer registration + warranty proof |
| Livestock buying & selling (cattle · goats · poultry) | Livestock traders | Provincial livestock dept registration |
| Veterinary services for livestock | Vets | PVMC cross-check |
| Crop insurance | Insurance agents | SECP/Insurance Commission cross-check |
| Soil testing services | Soil labs | Provincial soil testing lab cert |
| Storage & cold chain (grain · vegetables) | Warehouses | Warehouse dept registration |
| Direct-to-consumer crop sales (farmer → city customer) | Verified farmers | Tehsil agriculture office registration |
| Agricultural credit (small loans for farmers) | Verified lenders | SBP microfinance license |

### Phase 1 Prerequisites

| Phase 1 Milestone | Required Status |
|---|---|
| Franchise model running (Sub L1 · Master) | ✅ live (rural Subs onboard farmers) |
| GPS field agent verification | ✅ live (verify farms physically) |
| Wallet supports rural banking (Easypaisa kiosk integration) | ⚠️ Build in Sprint 11 |
| Urdu-only voice UI (for low-literacy farmers) | ⚠️ Build in Sprint 12 |
| Offline-first mobile app mode | ⚠️ Build in Sprint 12 (poor connectivity in rural areas) |

### Regulatory Integrations Required

1. **Provincial Agriculture Departments** (4 provinces + AJK + GB) — dealer licensing
2. **MoNFS&R** (Ministry of National Food Security & Research) — federal level
3. **PVMC** (Pakistan Veterinary Medical Council) — livestock vets
4. **SBP** for microfinance providers
5. **Pakistan Insurance Institute** for crop insurance

### AI Integrations

| AI Module | Use in AGR |
|---|---|
| AI Diagnosis (re-purposed) | Crop disease identification from photo |
| AI Tutor | Farming techniques in Urdu/Punjabi/Sindhi |
| AI Fraud Detector | Detects fake fertilizer (matches barcode to MoNFS&R DB) |
| AI Business Advisor | Pricing · crop selection · weather-aware planning |
| AI Lawyer | Land disputes · cooperative formation |

### Revenue Model

- Marketplace commission: 3% (low margin · volume play · social good)
- Equipment commission: 5%
- Direct-to-consumer commission: 8% (farmer keeps more)
- Microfinance arrangement fee: 1% to EHB · 99% to lender
- AI Diagnosis for crop disease: free for L0 · part of subscription
- Premium farmer listings: PKR 500/mo (very cheap · accessibility)

### Risk Profile

- **High:** Rural payment infrastructure is fragile
- **Mitigation:** Easypaisa kiosk integration · cash-on-delivery option · Sub Franchise field collection
- **Risk:** Counterfeit agricultural inputs is the #1 fraud
- **Mitigation:** Every fertilizer/pesticide bag photographed at warehouse · AI verifies barcode against MoNFS&R database

### Bridge Milestones (Day 150-179)

```
Day 150: Sub Franchise rural expansion (target 10 rural Subs in Punjab + Sindh)
Day 155: Easypaisa kiosk API integration for rural cash deposits
Day 160: Voice-first UI for Urdu/Punjabi/Sindhi farmers prototyped
Day 165: First 20 farmer cooperatives onboarded
Day 170: AI Crop Disease Identifier trained on 1,000 crop disease photos
Day 175: Offline-first mobile app shipped
Day 180: AGR soft launch · 50 dealers · 100 farmers · all sub-services live
```

### Success Metrics (Day 180-210)

- 100 verified seed/fertilizer/pesticide dealers
- 500 farmers onboarded
- 50 livestock traders
- 20 cooperatives
- 100 direct-to-consumer crop sales completed
- AI Crop Disease Identifier used 5,000+ times
- 0 counterfeit input incidents

---

## CROSS-PHASE COORDINATION

### Phase 1 ↔ Phase 2 Industry Synergies

| Phase 1 | Phase 2 Industry | Synergy |
|---|---|---|
| HPS (Education) | LAW | Law students can intern via JPS |
| GSM (Marketplace) | AGR | Farmers can sell on GSM via D2C |
| OBS (Online School) | WMS | Medical lectures · CME credits |
| ELS (Local Services) | AGR | Rural ELS providers can sell ag services |

### Shared Infrastructure

All Phase 2 industries reuse:
- Same PSS L0-L10 system (no rebuild)
- Same CRB engine (industry-specific exams added)
- Same DMO 7-tier escalation
- Same Wallet (with multi-currency upgrade for TPS)
- Same Franchise revenue split
- Same Admin Panel (industry tabs added)
- Same Home Dashboard (industry icons added)
- Same 6 AI Flagships (industry-tuned prompts)

**Translation:** Phase 2 is **90% leverage** of Phase 1 build · only 10% new code per industry.

---

## PHASE 2 BUDGET (PKR 8M — 90 days)

| Category | PKR | % | Justification |
|---|---|---|---|
| Team salaries (7 → 12 people) | 5,400,000 | 67.5% | +5 industry specialists |
| Regulatory + legal | 600,000 | 7.5% | PMDC · Bar Council · MORA outreach |
| Cloud infra (scaling for 1,000 users) | 800,000 | 10% | DB read replicas · CDN · backups |
| Marketing + acquisition | 500,000 | 6.25% | Field agent recruitment · industry events |
| Tools + integrations | 300,000 | 3.75% | Multi-currency wallet · AI training |
| Industry advisor retainers | 200,000 | 2.5% | Retired doctor · judge · MORA insider · agriculture expert |
| Contingency | 200,000 | 2.5% | Always reserve 2-3% |
| **Total** | **8,000,000** | **100%** | |

**Funding source:** Seed round (PKR 100M target) closes Day 150 ideally.

---

## PHASE 2 RISK REGISTER

| # | Risk | Probability | Impact | Mitigation |
|---|---|---|---|---|
| 1 | PMDC API unavailable | H | Critical | Manual verification · paid researcher · 24-hr SLA |
| 2 | Hajj package fraud incident | M | Critical | MORA-only listings · double verification · guarantee fund |
| 3 | Legal malpractice claim | M | High | Mandatory indemnity insurance · clear disclaimers |
| 4 | Rural connectivity blocks AGR | H | High | Offline-first mode · USSD fallback · Sub Franchise visits |
| 5 | Seed round delayed beyond Day 150 | M | High | F&F bridge round · cut Phase 2 to 2 industries · pause |
| 6 | Multi-currency wallet regulatory issue (SBP) | M | High | SBP outreach early · law firm review · phased rollout |
| 7 | Counterfeit ag input incident | H | Medium | Barcode verification mandatory · DMO Tier 4 routing |
| 8 | Industry specialist hire delayed | M | Medium | Advisor network · part-time consultants · contractor pool |
| 9 | Phase 1 traction stalls during Phase 2 build | M | High | 30% engineering capacity stays on Phase 1 bug fixes |
| 10 | Founder burnout (now managing 8 industries) | H | Critical | 2 advisors hired · COO hire considered Day 120 |

---

## DECISION GATE FOR PHASE 3 (DAY 180)

To unlock Phase 3 (industries 9-12 · then 12-38 acceleration):

**GO if:**
- ≥1,500 paying users across 8 industries
- ≥PKR 5M cumulative GMV
- ≥4 of 4 Phase 2 industries showing traction (≥50 paying users each)
- Seed round closed (PKR 100M)
- Team at 15+ people
- 0 critical safety incidents
- NPS ≥ +40

**PAUSE if:**
- Users <1,000 · GMV <PKR 3M
- Only 2-3 of 4 Phase 2 industries working
- → Diagnostic 4-week sprint · refocus on best industries · pivot mix

**SHUTDOWN if:**
- Users <500 · GMV <PKR 1M
- Multiple critical safety incidents
- Team morale collapse
- → Founder makes call with advisors · honest market re-evaluation

---

## INDUSTRY 9-38 ROADMAP PREVIEW (Phase 3+)

For context · NOT part of Phase 2 commitment:

| Phase | Months | Industries to Add | Cumulative |
|---|---|---|---|
| Phase 3 | M7-9 | Real Estate · Auto · Tech Services · Finance | 12 |
| Phase 4 | M10-12 | Food · Fashion · Beauty · Fitness · Pets · Events | 18 |
| Phase 5 | M13-18 | Construction · Media · Books · Music · Gaming · Photo | 24 |
| Phase 6 | M19-24 | Translation · Performing Arts · Research · Govt · Religious · Logistics · Coaching · Childcare · Elderly · Disability · Transport · Repair · Design · Home Services | 38 |

**Lock:** No new industries added without 4-week customer validation sprint.

---

## PHASE 2 COMMUNICATION CADENCE

| Week | Action |
|---|---|
| Day 85 | Founder letter to all stakeholders announcing Phase 2 |
| Day 100 | WMS launch press release (use PR template #4) |
| Day 120 | LAW launch press release |
| Day 150 | TPS launch + Seed round closed press release |
| Day 180 | AGR launch + Phase 2 retrospective letter |
| Day 180+1 | Phase 3 announcement |

---

## DOCUMENT STATUS

- **Created:** 2026-05-13
- **Owner:** Founder + CTO (when hired) + Industry Specialists (Phase 2 hires)
- **Review:** Day 84 GO decision · Day 120 mid-Phase 2 · Day 180 retro
- **Change Control:** Industry selection LOCKED · sub-services may flex per real demand
- **Companion docs:**
  - PHASE-1-DETAILED-IMPLEMENTATION-ROADMAP.md (precedes this)
  - INDUSTRY-DEPARTMENT-INTEGRATION-MATRIX.md (proves scalability)
  - 00-INDUSTRY-CATALOG-COMPLETE.md (master catalog for all 38)

**Distribution:** Founder · CTO · Advisors · Lead Investor (post-close)
