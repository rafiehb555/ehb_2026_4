# OLS · Online Law Services · Industry Master Plan · UNIFIED v1.2 LOCKED

> **Status:** 🔴 PHASE 0 LOCKED v1.2 · 2026-05-08 (Phase E.12 · all founder drifts resolved)
> **Authority:** Founder OLS Phase 0 directive + Locked architecture (Round 1-27) + Master Mission Lock + Education pattern + Phase E.12 founder lock decisions
> **Position in EHB:** Industry pillar #2 · activates AFTER Education pilot 5/5 KPI passes
> **Pilot status:** ❌ NOT in Phase 1 pilot (deferred to Phase 2)
> **Founder rule:** "ONE SESSION = ONE ARCHITECTURE CATEGORY" + "DO NOT EXPAND UNTIL FOUNDATION IS LOCKED"
>
> **v1.2 changes from v1.0:** All 2 critical drifts + 12 founder questions RESOLVED (Phase E.12):
> - **Critical 1 · Revenue Split:** ✅ Universal 50/20/10/10/10 (HQ/Sub/Master/Agent/Reserve) + Sub internal 40/25/15/10/10 (Owner/Sales/Support/Office/Tax) · NO OLS exception · Health remains ONLY industry exception
> - **Critical 2 · Old file deprecation:** ✅ `industries/OLS.md` v1.0 (April 30) DEPRECATED · this v1.2 is single source of truth
> - **Q1-Q12 locks:** All 12 founder questions resolved with recommended defaults · see Section 27
>
> **Phases 1-9 deferred to separate sessions:**
> - Phase 1 · Database (next session · founder triggers)
> - Phase 2 · API (separate session)
> - Phase 3 · UI/UX (separate session)
> - Phase 4 · AI Legal Engine (separate session)
> - Phase 5 · STL + Governance (separate session)
> - Phase 6 · Franchise (separate session)
> - Phase 7 · Industry + Jobs Integration (separate session)
> - Phase 8 · DevOps (separate session)
> - Phase 9 · QA + Testing (separate session)
>
> **Sources merged:**
> 1. Founder OLS Phase 0 directive (2026-05-08 · this lock)
> 2. Existing `industries/OLS.md` v1.0 (78 lines · 2026-04-30 · DEPRECATED)
> 3. Lawyer AI module (existing build · task #171 · `services/ai-core/modules/lawyer.js`)
> 4. Locked architecture (Round 1-27)
> 5. Master Mission Lock v1.0 (industry priority #2)
> 6. Education pattern (EDU-EDUCATION-UNIFIED v1.1 · template applied)
> 7. 7 portable Claude skills

---

## 🎯 1 PROJECT IDENTITY

### Branding
- **Internal code:** `OLS`
- **Public brand:** "EHB Legal" (consumer-facing) · "EHB Law Network" (alternate · franchise-facing)
- **Tagline:** "Verified Legal Help · Trusted Lawyers · Pakistan-First"
- **Strategic position:** Industry pillar #2 · activates AFTER Education pilot 5/5 KPI passes

### Core Mission
EHB OLS sirf legal directory nahi hai. Yeh:
- Verified Lawyer Network (PMDC-equivalent · Bar Council validated)
- Legal Document Marketplace (contracts · NDAs · agreements)
- AI-Assisted Legal Triage (intake · routing · disclaimers)
- Court Case Tracking (Pakistan court hierarchy aware)
- Compliance + Regulatory Help (FBR · SECP · Bar Council)

### Position vs Health (HLT/WMS) Pattern
| Aspect | Health (HLT) | Law (OLS) |
|--------|--------------|-----------|
| Regulator | PMDC + DRAP | Pakistan Bar Council + Provincial Bar Councils |
| Revenue | Track A 85/10/5 + Track B 70/10/10/10 (exception) | 🟡 TBD · default = universal 50/20/10/10/10 |
| Min STL provider | L6 (per CRB skill) | L5 (per existing OLS.md · re-confirm) |
| CRB physical | Yes (clinic check) | Yes (bar verification + chamber check) |
| AI policy | Advisory only · doctor signs | Advisory only · lawyer signs |

🟡 **FOUNDER DECISION:** Does OLS need revenue model exception like Health · OR universal 50/20/10/10/10?

---

## 🎯 2 GOALS

### Strategic (3-year targets)
| Goal | Target |
|------|--------|
| Active Lawyers | 1K (Phase 2 PK) → 10K (Phase 3 global) |
| Active Clients | 50K (Phase 2) → 500K (Phase 3) |
| Cases handled | 10K/year (Phase 2) |
| Document templates | 100+ (Phase 2) |
| Legal opinion turnaround | < 48 hours |
| Client satisfaction (NPS) | ≥ 50 |
| Bar Council violations | 0 (zero tolerance) |

### Phase 2 KPIs (when activated · post-pilot)
- Lawyer onboarding: 50/month initial
- First case completion: < 30 days from launch
- Average case value: PKR 10K-100K
- AI Lawyer module accuracy: ≥ 80% triage match

---

## 🎯 3 USER TYPES

### Locked EHB Universal Roles applied to OLS
| EHB Role | Law Mapping | PSS Min | CRB Min | Phase |
|----------|-------------|:-------:|:-------:|:-----:|
| Browser (L0) | Free legal info · 3 AI/day | L0 | None | 2 |
| Buyer | Client (individual · business) | L1-L3 | None | 2 |
| Buyer (high-value) | Corporate client (>PKR 1L) | L3 | None | 2 |
| Seller | Lawyer · Legal Consultant · Paralegal | L4 | L5 | 2 |
| Sub Franchise | Local Law Firm (city-level chamber) | L5 | L6 | 2 |
| Master Franchise | Regional Law Network (provincial) | L7 | L7 | 3 |
| Corporate Franchise | Major Law Firm (multi-city · enterprise) | L8 | L8 | 3 |
| Country Franchise | National Bar Council Coordinator | L9 | L9 | 3 |
| Online Franchise | Digital legal practice (no chamber) | L5 | L6 | 2 |
| Inspector | CRB chamber/bar verifier | L5 | L8 | 2 |
| DMO Officer | OLS complaint handler · ethics review | L7 | None | 2 |

### Lawyer Sub-Types (Education pattern · franchise sub-types parallel)
| Sub-Type | Description | Phase |
|----------|-------------|:-----:|
| **Sub-Chamber** | Physical lawyer chamber/office | 2 |
| **Sub-Solo** | Individual lawyer franchise (small territory) | 2 |
| **Sub-Online** | Digital-only lawyer (telelegal) | 2 |
| **Sub-Firm** | Mid-size law firm (5-15 lawyers) | 2 |
| **Sub-Enterprise** | Large law firm partnership | 3 (Corporate tier) |

🟡 **FOUNDER DECISION:** Confirm 5 sub-types · or modify per Pakistan legal practice norms

---

## 🎯 4 FEATURES LIST

### Founder-LOCKED Legal Categories (Phase 0 directive · 8 active + 1 restricted)

| # | Category | Status | Notes |
|:-:|----------|:------:|-------|
| 1 | **Family Law** | ✅ Active | Divorce · custody · inheritance · marriage |
| 2 | **Civil Law** | ✅ Active | Contracts · disputes · obligations |
| 3 | **Property Law** | ✅ Active | Sale · lease · title · verification |
| 4 | **Corporate Law** | ✅ Active | SECP · partnership · compliance |
| 5 | **Tax Law** | ✅ Active | FBR · NTN · tax notices · disputes |
| 6 | **Employment Law** | ✅ Active | Contracts · termination · disputes |
| 7 | **Consumer Protection** | ✅ Active | Refunds · fraud · misleading practices |
| 8 | **Cyber Crime** | ✅ Active | FIA · digital fraud · privacy · IT laws |
| 9 | **Criminal Law** | 🟡 RESTRICTED | Governance-controlled · consultation only Phase 2 · representation Phase 3 |

### OLS FIRST MES (Minimum Executable System · Phase 2 launch · founder LOCKED)

| Feature | Status | Why |
|---------|:------:|-----|
| Client auth | ✅ MES | Universal · already in MES v1.2 |
| Lawyer onboarding | ✅ MES | Core onboarding flow + Bar Council verify |
| Lawyer search | ✅ MES | Filter by specialty · STL · location · price |
| Consultations | ✅ MES | LiveKit video + chat |
| AI assistant basic | ✅ MES | Lawyer triage + document summary |
| Escrow payments | ✅ MES | Universal wallet + escrow flow |
| STL scoring | ✅ MES | Universal STL applies |
| Governance logging | ✅ MES | Audit hash chain · Bar Council reports |

### NOT in OLS FIRST MES (DO NOT BUILD FIRST · founder LOCKED)

| Feature | Reason |
|---------|--------|
| Global arbitration | Too early · Phase 3+ |
| Fully autonomous legal AI | Governance risk · NEVER (per AI rules · advisory only) |
| Advanced litigation automation | Too complex · Phase 3+ |
| Massive franchise automation | Scaling risk · grow gradually |

### Suggested Service Catalog (Pakistan-specific · founder edits)

| # | Service | Type | Suggested Price (PKR) | Notes |
|---|---------|------|----------------------:|-------|
| 1 | **Legal Consultation** (1-hour video/phone) | Per-session | 2,000-10,000 | Most demand · entry service |
| 2 | **Contract Drafting** (NDA · employment · partnership) | Per-document | 5,000-25,000 | Universal need |
| 3 | **Tenancy Agreement** | Per-document | 3,000-8,000 | High volume · Pakistan |
| 4 | **Court Case Filing** (civil · family) | Per-case | 25,000-150,000 | Premium tier |
| 5 | **Tax Notice Response** (FBR · provincial) | Per-notice | 10,000-50,000 | Seasonal demand |
| 6 | **Legal Document Review** (existing contract) | Per-doc | 3,000-15,000 | Quick value-add |
| 7 | **Property Verification** (sale deed · title) | Per-property | 15,000-50,000 | Real estate adjacent |
| 8 | **Will & Succession** | Per-document | 10,000-30,000 | High-trust service |
| 9 | **Corporate Law** (SECP filing · compliance) | Per-task | 15,000-100,000 | Business clients |
| 10 | **Family Law** (divorce · custody · inheritance) | Per-case | 30,000-200,000 | Sensitive cases |
| 11 | **Criminal Defense** (consultation only · representation Phase 3) | Per-session | 5,000-50,000 | High-risk · Bar Council scrutiny |
| 12 | **Legal AI Assistant** (premium subscription) | Monthly | 1,000-5,000 | Recurring · AI-powered |

🟡 **FOUNDER DECISION:** Edit · add · remove · adjust prices for Pakistan market reality

### Phase 2 Activation (post-pilot · ~Q3 2026)
- 8-10 services initial (founder picks subset)
- 100 lawyers onboarded
- 3 cities (Karachi · Lahore · Islamabad)

### Phase 3 (Year 2-3 · global)
- All 12 services
- International (UAE · KSA · UK) per Master Mission Lock
- Cross-border legal consultation (per locked Q24 Health parallel)

---

## 🎯 5 USER FLOWS

### Universal flow (LOCKED · per Master Orchestrator)
```
ENTRY → PSS → CRB → JPS → SERVICE → DMO
```

### Client flow
```
Discover → Browse legal services → Select category → 
PSS L1 (email + phone) · L3 (high-value cases · CNIC) → 
Intake form (case description · urgency · budget) → 
AI Lawyer triage (route to correct specialty) → 
Match top 3-5 lawyers (STL · location · specialty · price) → 
Book consultation OR commission case → 
Payment (escrow · refund window) → 
Service delivery (consultation · doc · representation) → 
Rating + review → Settlement (5-way universal split) → 
Optional: complaint → DMO ethics review → Bar Council escalation if needed
```

### Lawyer onboarding flow
```
Apply → PSS L4 (CNIC NADRA + Address + Liveness) → 
JPS profile (specialties · experience · qualifications) → 
CRB L5 exam (Pakistan law fundamentals · 70% pass) → 
Pakistan Bar Council license verification (mandatory) → 
Provincial Bar Council validation (provincial license) → 
LL.B degree verification (HEC equivalence for foreign degrees) → 
Sub Franchise (chamber) endorsement (territory) → 
First case sample (10-min recorded consultation · CRB review) → 
Activated · listed publicly with verified badge → 
Earns through service delivery → 
6-month CRB refill: CPD hours + 1 case review + bar standing check
```

### Sub Franchise (Law Chamber) onboarding
```
Apply → PSS L5 (full KYC + KYB) → 
Pay franchise fee (PKR 50K/100K/200K per tier) → 
CRB L6 (KYB + physical chamber check + bar plaque + lawyer credentials display) → 
Master interview → Provincial Bar Council coordination MOU → 
Contract signed → Territory exclusive (1 city · 5-year) → 
Onboard 5 lawyers minimum (mix of specialties) → 
Activate · receive 20% revenue from territory orders
```

### Industry Cross-Pollination (per Master Mission Lock)
```
EDU teacher needs employment contract → OLS lawyer drafts → 
EDU teacher hires through JPS → OLS commission flows
       OR
HLT doctor faces malpractice complaint → OLS criminal defense → 
EHB Wallet escrow → DMO coordination
```

---

## 🎯 6 PAGES & SCREENS

### Phase 2 (when activated · per Home Dashboard skill Rule 1 universal layout)

#### Client-facing pages
- `/legal` Industry hub
- `/legal/services` 12 services catalog
- `/legal/services/:slug` Service detail
- `/legal/lawyers` Lawyer directory (filter by specialty · STL · price · location)
- `/legal/lawyers/:id` Lawyer profile (verified badge · cases · reviews)
- `/legal/intake` AI Lawyer triage form
- `/legal/cases/:id` Case tracker
- `/legal/documents` Generated documents library
- `/legal/consultation/:id` Live video consultation room (LiveKit)

#### Lawyer-facing pages
- `/dashboards/lawyer` Lawyer home
- `/lawyer/cases` Active cases
- `/lawyer/clients` Client list
- `/lawyer/calendar` Hearings + consultations
- `/lawyer/earnings` Earnings + STL
- `/lawyer/cpd` CPD hours tracker (Phase 2 · per Q14 Health parallel)
- `/lawyer/profile` Public profile

#### Sub-Chamber dashboards
- `/dashboards/sub-chamber` Chamber home
- `/sub-chamber/lawyers` Active lawyers in chamber
- `/sub-chamber/territory` Territory analytics
- `/sub-chamber/finances` Revenue + Sub internal split

### UI Style (per Round 16 lock)
- Public/marketing: MS Fluent · `#FAFAFA` bg · `#534AB7` purple
- Lawyer dashboards: iOS Classic + Diamond · 3-layer plastic coating
- Internal/admin: Dark Glass · `#0C0E1A` bg · `#7B6EF6` purple

---

## 🎯 7 DATABASE ARCHITECTURE

### Phase 1 (NOT active for OLS · pilot is EDU + BUS only)

### Phase 2 schema additions (extends MES v1.2 · ~10 new tables)
- `ols_lawyers` (specialties · bar license · CPD hours · rating)
- `ols_specialties` (Civil · Criminal · Corporate · Tax · Family · etc.)
- `ols_cases` (case type · client · lawyer · status · documents)
- `ols_documents` (template OR generated · per-case)
- `ols_document_templates` (NDA · contract · agreement library)
- `ols_consultations` (1-hour sessions · LiveKit · recordings)
- `ols_court_cases` (Pakistan court hierarchy · hearing schedule)
- `ols_bar_licenses` (verification status · expiry · provincial)
- `ols_legal_opinions` (opinion · disclaimer · disclosed AI usage)
- `ols_compliance_records` (FBR · SECP · regulator interactions)

### Phase 3 (multi-country)
- `ols_country_legal_systems` (UAE · KSA · UK legal frameworks)
- `ols_cross_border_cases` (Pakistani diaspora cases · international)

---

## 🎯 8 API ARCHITECTURE

### Phase 1 (NOT active · uses MES v1.2 generic endpoints when OLS launches Phase 2)

### Phase 2 (~25 new endpoints under `/api/v1/legal/`)
- `POST /api/v1/legal/intake` · AI triage form
- `GET /api/v1/legal/lawyers` · search with filters
- `GET /api/v1/legal/lawyers/:id` · lawyer profile
- `POST /api/v1/legal/cases` · create case
- `GET /api/v1/legal/cases/:id` · case status
- `POST /api/v1/legal/consultations` · book session
- `POST /api/v1/legal/consultations/:id/start` · LiveKit session
- `POST /api/v1/legal/documents/generate` · template + AI fill
- `GET /api/v1/legal/templates` · template library
- `POST /api/v1/legal/legal-opinions` · request written opinion
- `POST /api/v1/legal/court-cases` · register court case (track hearings)
- `GET /api/v1/legal/court-cases/:id/hearings` · hearing schedule
- `GET /api/v1/legal/bar-license/:lawyer_id/verify` · public verification
- `POST /api/v1/legal/cpd-hours` · lawyer CPD submission

### Existing endpoints (already wired)
- Lawyer AI module: routes through `POST /api/ai/route` with intent `legal.triage`

---

## 🎯 9 AI LOGIC

### Founder-LOCKED 6 AI Legal Systems (Phase 0 directive)

| # | AI System | Existing? | Phase | Function |
|:-:|-----------|:---------:|:-----:|----------|
| 1 | **AI Legal Assistant** | ✅ Built (`lawyer.triage` · task #171) | 2 (expand) | Legal explain · jurisdiction-aware · multilingual |
| 2 | **AI Case Analyzer** | ❌ New | 2 | Analyze case complexity · suggest specialty · risk score |
| 3 | **AI Document Summary** | ❌ New | 2 | Summarize contracts · legal docs · highlight risks |
| 4 | **AI Risk Detection** | ❌ New | 2 | Flag fraud · escrow risks · suspicious patterns |
| 5 | **AI Lawyer Recommendation** | ❌ New | 2 | Match client to top 3-5 lawyers (STL · specialty · location · price) |
| 6 | **AI Governance Detection** | ❌ New | 2 | Detect AI hallucinations · bypass attempts · fake legal claims |

### AI Routing (per Master Orchestrator skill)
- Legal queries → `lawyer.triage` (Assistant L0+)
- L1+ unlimited triage · L4+ premium AI legal research
- L7+ Agent mode (multi-step legal task automation)

### Founder-LOCKED Governance Rules · AI MUST NOT (Phase 0 directive)

```
AI must NEVER:
  ❌ guarantee legal outcomes
  ❌ bypass governance
  ❌ bypass STL
  ❌ impersonate lawyers
  ❌ generate fake legal authority
```

### Anti-Hallucination · CRITICAL for Law (per AI Ocean concept)
```
AI MUST:
  ✅ Always disclose "AI-assisted · not legal advice"
  ✅ Route sensitive cases to verified lawyer
  ✅ Log every legal AI interaction (audit + Bar Council compliance)
  ✅ Surface jurisdiction (Pakistan vs other countries · provincial differences)
  ✅ Avoid hallucinations (grounded in Pakistan legal corpus)
  ✅ Detect fraud + escalate
  ✅ Create audit logs for every interaction
```

### Languages Supported (Founder-LOCKED Phase 0)
- **Phase 1 (initial Phase 2 launch):** English + Urdu
- **Future (Phase 3):** Arabic (UAE · KSA expansion)

### Target Countries (Founder-LOCKED Phase 0)
- **Phase 1 (initial):** Pakistan
- **Future (Phase 3):** UAE · Saudi Arabia · UK · USA

---

## 🎯 10 ADMIN CONTROLS

### Locked admin hierarchy (per DMO skill + Round 14 + Education pattern)
Same as Education · OLS-specific:
- DMO Director · OLS legal complaints + Bar Council coordination
- DMO Manager · per-Sub-Chamber oversight
- DMO Inspector · physical chamber + bar verification
- AI System · auto-decisions for low-risk legal queries (route · disclaimer)

### Bar Council Coordination (NEW · law-specific)
- Quarterly compliance reports to Pakistan Bar Council
- Auto-flag if lawyer license expired · suspended · disbarred
- Public verification API for clients

🟡 **FOUNDER DECISION:** MOU strategy with Pakistan Bar Council · Provincial Bar Councils · LL.B issuing universities

---

## 🎯 11 SECURITY REQUIREMENTS

### 4-layer security (per Phase 9 founder mission lock + Education pattern)
1. **User Security:** JWT · MFA for lawyers (Phase 2)
2. **Application Security:** Same as universal
3. **Infrastructure:** Same as universal
4. **AI Security:** Prompt injection guardrails · legal output moderation

### Law-specific security (HIGHER scrutiny than Education)
- **Confidentiality:** Lawyer-client privilege MUST be preserved (encrypted documents · access logs · no AI training on case data)
- **Document fraud prevention:** AI generates docs only with lawyer review · digital signatures
- **Bar Council compliance:** Audit trail for every legal action
- **Sensitive case handling:** Family · criminal · custody = extra encryption + restricted access
- **Court tampering prevention:** Hearing schedules read-only from court systems · no edits

🟡 **FOUNDER DECISION:** Pakistan Personal Data Protection Bill compliance · privacy framework

---

## 🎯 12 INTEGRATIONS

### Phase 2 (OLS-specific)

| Integration | Purpose | Phase |
|-------------|---------|:-----:|
| **Pakistan Bar Council API** | License verification · disciplinary status | 2 |
| **Provincial Bar Councils** (Punjab · Sindh · KPK · Balochistan) | Provincial license validation | 2 |
| **HEC Equivalence API** | LL.B foreign degree verification | 2 |
| **Court System APIs** (where available) | Hearing schedule sync · case status | 2-3 |
| **FBR API** | Tax notice response · NTN verification | 2 |
| **SECP API** | Company registration · compliance filings | 2 |
| **NADRA Verisys** | CNIC verification (universal · already integrated) | 1 (existing) |
| **LiveKit** | Video consultation (per Round 27 telemed lock · same provider) | 2 |
| **Document signing service** | DocuSign equivalent · Pakistan-friendly | 2 |
| **DRAP** | Drug-related criminal cases · controlled substances | 3 |

🟡 **FOUNDER DECISION:** Bar Council MOU strategy · API access timelines · regulator relationship plan

---

## 🎯 13 AUTOMATION RULES

### Founder-aligned automation (per locked DMO/CRB skills)
- Auto-verify lawyer license against Bar Council (daily cron)
- Auto-pause profile if CPD hours expire (per Q14 Health parallel)
- Auto-route legal queries to specialty (AI Triage)
- Auto-generate contract drafts (with lawyer review gate)
- Auto-disburse lawyer fee on case milestone (per JPS skill Auto-Manager 8)
- Auto-detect Bar Council violations (3-strike system per Q9 JPS Rule)
- Auto-route ethics complaints to DMO + Bar Council
- Auto-attach legal disclaimers to ALL AI outputs

### Daily cron jobs (Phase 2)
- Bar license check (verify all active lawyers)
- Court hearing reminder (24h before)
- CPD hour tracking
- Case status updates from court APIs

---

## 🎯 14 REVENUE MODEL · 🔴 LOCKED Phase E.12

### Universal 50/20/10/10/10 · LOCKED (founder Phase E.12 Critical 1)

**Founder lock 2026-05-08:** OLS uses Universal split · NO industry exception. Health (HLT/WMS) remains the ONLY industry-specific exception (Track A/B per Round 26 Q2=d).

External 5-way per order (LOCKED):
| Layer | % |
|-------|:-:|
| HQ/Core | 50 |
| Sub Franchise | 20 |
| Master Franchise | 10 |
| Agent (or Reserve if no agent) | 10 |
| Reserve/Governance | 10 |

Sub internal split on Sub's 20% (LOCKED · per Round 3):
| Layer | % |
|-------|:-:|
| Owner | 40 |
| Sales staff | 25 |
| Support staff | 15 |
| Office overhead | 10 |
| Tax reserve | 10 |

### NO Rider category (locked)
OLS does NOT have rider/delivery layer. Lawyers consult directly (digital · phone · in-person at Sub-Chamber). Revenue split skips rider category.

### Solo Lawyer Pay Model (Q2 lock)
Sub-Solo lawyer = treated as **Sub Franchise Owner** for revenue purposes.
- Sub-Solo lawyer receives full Sub 20% AS owner
- Sub internal 40/25/15/10/10 still applies (lawyer = Owner 40% · pays own staff if any)
- Effectively: Sub-Solo lawyer takes 8% of total order (40% of 20%) · or full 20% if no staff/office

### Anti-MLM compliance (per §7 immutable)
- Service-only commissions ✅
- No required purchases ✅
- No recruitment income ✅
- Lawyer earnings = service delivery ✅

### Pricing Models (per service)
- **Per-consultation:** Fixed price OR hourly
- **Per-document:** Fixed price per template + complexity
- **Per-case:** Project-based · milestone disbursement
- **Subscription:** Monthly retainer (Phase 3 · enterprise clients)

🟡 **FOUNDER DECISION:** Does OLS need revenue exception (like Health Track A/B)? Reasons MIGHT include:
- Solo lawyers regulated independently (vs salaried teachers)
- Bar Council oversight stricter than HEC
- Higher liability per case (criminal · family)
- Lawyers' fee structures provincially regulated

**Default until founder confirms:** Universal 50/20/10/10/10.

---

## 🎯 15 DEVELOPMENT PHASES

### Locked EHB Phase Mapping
- Phase 1 (Pilot June 5): NOT active for OLS
- Phase 2 (post 5/5 KPI gate · ~Q3 2026): OLS activates
- Phase 3 (Year 2-3): International OLS expansion

### Phase 2 OLS Build Roadmap (~16 weeks · post-pilot)
- W1-W2: OLS architecture finalization (this canonical → v1.0 LOCKED with founder phases)
- W3-W4: Database tables + API endpoints
- W5-W6: Lawyer onboarding workflow + Bar Council API integration
- W7-W8: 6 AI Legal modules build
- W9-W10: Document templates + AI generator (10-20 templates)
- W11-W12: Live consultation (LiveKit) + court hearing tracker
- W13-W14: Sub-Chamber onboarding + 100 lawyers initial
- W15-W16: Soft launch (Karachi · Lahore · Islamabad)

🟡 **FOUNDER DECISION:** Confirm 16-week Phase 2 roadmap OR adjust per realistic capacity

---

## 🎯 16 TESTING REQUIREMENTS

### Per locked Testing Strategy + Education pattern
- Unit · Integration · E2E · Load · Security · UAT
- 58 STL gold-master tests (universal · all industries)
- OLS-specific scenarios:
  - Client signup → AI triage → match lawyer → consultation → settle
  - Lawyer apply → CRB exam → Bar verify → activated
  - Sensitive case (family) → encrypted handling
  - Bar Council violation → auto-flag → DMO escalation
  - Document fraud attempt → AI detects → blocks

### Compliance Testing (Law-specific · NEW)
- Lawyer-client privilege preservation (audit access logs)
- Bar Council reporting (mock data · verify reports correct)
- Document signing flow (digital signatures · timestamps)

---

## 🎯 17 DEPLOYMENT INSTRUCTIONS

### Phase 2 setup (per Modular Monolith locked tech stack · Drift B Education)
- OLS extends existing Express monolith (NOT separate microservice in Phase 2)
- New tables · new routes · new AI modules · same droplet
- Phase 3: Extract OLS to microservice when scale warrants (per Drift B Phase 2+ extraction path)

### Conflict with existing OLS.md v1.0 (2026-04-30)
- v1.0 used 5-tier (Country · Master · Corporate · Sub · Micro) · DEPRECATED
- Now uses 5+1 (Country · Corporate · Master · Sub · Online + Agent) per Round 14
- v1.0 had basic specs only · this v0.1 supersedes
- v1.0 file marked deprecated when this v1.0 lock

---

## 🎯 18 GLOSSARY (Law-specific)

| Term | Meaning |
|------|---------|
| **OLS** | Online Law Services (1 of 38 industries · code) |
| **Pakistan Bar Council** | Apex bar regulator · LL.B + 6-month training mandatory |
| **Provincial Bar Council** | Punjab · Sindh · KPK · Balochistan · Islamabad |
| **CPD hours** | Continuing Professional Development (lawyer ongoing learning) |
| **Sub-Chamber** | Law chamber franchise (physical office with lawyers) |
| **Sub-Solo** | Individual lawyer franchise (small territory) |
| **Sub-Online** | Digital-only lawyer (telelegal practice) |
| **Sub-Firm** | Mid-size law firm (5-15 lawyers) |
| **District Courts** | Lower courts in Pakistan |
| **High Courts** | 5 Provincial High Courts + Islamabad |
| **Supreme Court** | Apex court of Pakistan |
| **Federal Shariat Court** | Islamic law jurisdiction |
| **PPC** | Pakistan Penal Code |
| **CrPC** | Code of Criminal Procedure |
| **CPC** | Code of Civil Procedure |
| **NDA** | Non-Disclosure Agreement |
| **Vakalat-nama** | Legal authorization document |

---

## 🎯 19 DEPARTMENT WIRING (per Education pattern)

OLS connects to all 8 shared cores · NOT separate cores:

| Shared Core | OLS Application |
|-------------|-----------------|
| **PSS** | Lawyer L4+ identity · Client L1-L3 |
| **CRB** | Lawyer exam (Pakistan law) · Bar license verify · 6-month CPD refill |
| **DMO** | Legal ethics complaints · Bar Council coordination · 7-tier escalation |
| **JPS** | Lawyer designations (Junior · Senior · Expert · per Bar Council levels) · contracts · salary |
| **AI Marketplace** | 6 AI Legal modules (Triage · Doc · Research · Compliance · Co-Pilot · Disclaimer) |
| **Wallet** | Client escrow · lawyer fee disbursement · refund flow |
| **Treasury** | Universal 50/20/10/10/10 split · Sub-Chamber internal |
| **Affiliate** | Referral program (lawyer-to-lawyer · NOT recruitment-based) |

✅ NO new OLS-specific cores · all reuse universal architecture.

---

## 🎯 20 FRANCHISE INTEGRATION

Same 5+1 hierarchy as Education (per Round 14 lock):
```
EHB Core (PK Country) →
  Country (non-PK · 1 each) →
    Corporate (Major Law Firms · 25 Masters) →
      Master (Provincial Law Network · 25 Subs) →
        Sub (Chamber · Solo · Online · Firm sub-types) →
          Online Franchise (digital-only) →
            Agent (internal · operational only)
```

🟡 **FOUNDER DECISION:** OLS-specific franchise fee structure (universal PKR 50K/100K/200K · or law-specific tiered)

---

## 🎯 21 JPS INTEGRATION

### Lawyer Designations (per JPS skill Rule 3)
| Designation | Pakistan Law Equivalent | PSS Min | CRB Min | Months Exp |
|-------------|-------------------------|:-------:|:-------:|:----------:|
| **Junior** | Newly enrolled (post-LL.B + 6-month training) | L3 | L4 | 0-12 |
| **Intermediate** | Active lawyer with cases | L4 | L5 | 12-36 |
| **Senior** | Senior advocate (5+ years) | L5 | L6 | 36-60 |
| **Expert** | Senior advocate Supreme Court | L7 | L8 | 60+ |

### Salary Models (per JPS skill Rule 6 · all 3 types)
- Full-time (corporate/in-house): PKR 50K-500K/month
- Freelance (per-case): PKR 5K-200K/case
- Commission (referral): 5-15% of case fee

---

## 🎯 22 AI MARKETPLACE INTEGRATION

OLS uses AI Marketplace (shared core #6 · existing build):
- Existing: Lawyer AI module (`lawyer.triage` · task #171)
- Phase 2 expansion: 5 more legal AI modules (per Section 9)

Per Master Orchestrator skill · OLS appears in:
- AI Marketplace category cards
- Industries portal
- STL ladder UI
- Home page Section 7 (industries strip)

---

## 🎯 23 OTHER INDUSTRIES INTEGRATION

### Founder-LOCKED 4 Primary Integrations (Phase 0 directive)

| Industry | OLS Integration |
|----------|-----------------|
| **Education AI** | Legal education courses · Bar Council exam prep · LL.B equivalence · CPD-eligible courses · legal certifications |
| **JPS** | Legal jobs · paralegal positions · law firm hiring · legal internships · contract review tasks |
| **WMS (Health)** | Healthcare legal compliance · medical malpractice · doctor employment · DRAP regulations · patient consent |
| **GSM (GoSellr/Business)** | Business legal systems · seller contracts · NTN/SECP filings · partnership deeds · corporate compliance |

### Other Industry Connections (Phase 2-3 expansion)

| Industry | OLS Connection |
|----------|----------------|
| Finance | ACCA prep · audit compliance · tax disputes |
| Insurance | Claim disputes · policy review |
| Real Estate | Property verification · rent agreements |
| Government | Public Information requests · administrative law |
| HR/Jobs | Employment contracts · termination disputes |
| AI Marketplace | AI legal disclaimer engine · cross-platform |

---

## 🎯 24 EDUCATION × OLS Cross-Pollination

Special bidirectional flow (Education + Law are both certification-driven):
```
Student in EDU → wants legal career → Education path:
  - LL.B equivalence (HEC) →
  - Bar Council exam prep (EDU course Phase 2) →
  - Lawyer qualification (CRB OLS exam) →
  - Active OLS lawyer →
  - Earn through OLS service delivery

Lawyer in OLS → needs CPD →
  Education courses (EDU) tagged "CPD-eligible" →
  CPD hours auto-credit to lawyer profile (CRB)
```

---

## 🎯 25 PHASE 1 PILOT SCOPE (NOT ACTIVE)

OLS NOT in Phase 1 pilot (June 5 · Education + Business only).

Phase 1 OLS visibility: Industries portal mentions OLS as "Coming Soon · Phase 2"

Lawyer AI module (existing build · task #171) remains active for general legal info queries · NOT full OLS service delivery.

---

## 🎯 26 PHASE 2 ACTIVATION ROADMAP

### Trigger
Phase 1 pilot 5/5 KPI gate passes (NPS≥40 · Refund≤5% · Settlement 100% · SLA≥90% · Uptime≥99.5%)

### Phase 2 OLS build (~16 weeks · ~Q3-Q4 2026)
[See Section 15]

### Soft launch (Phase 2 W15-W16)
- 3 cities (Karachi · Lahore · Islamabad)
- 100 lawyers initial
- 8-10 services initial (founder picks subset of 12)
- 1 Sub-Chamber per city · 3 total

---

## 🎯 27 ✅ DRIFT ITEMS · ALL RESOLVED VIA FOUNDER PHASE 0

8 items resolved by founder Phase 0 directive (2026-05-08):

### ✅ Decision 1 · Revenue Model · LOCKED
**Founder:** Universal 50/20/10/10/10 (matches Master Mission Lock + Education D.1.1)
**Health remains ONLY revenue exception**

### ✅ Decision 2 · Legal Categories · LOCKED
**Founder:** 8 active (Family · Civil · Property · Corporate · Tax · Employment · Consumer Protection · Cyber Crime) + Criminal Law restricted (governance-controlled)

### ✅ Decision 3 · Sub-Types · LOCKED
**Founder:** 5 sub-types confirmed (Sub-Chamber · Sub-Solo · Sub-Online · Sub-Firm · Sub-Enterprise)

### ✅ Decision 4 · Min STL · LOCKED
**Founder:** L5 (high-risk industry · matches Master Orchestrator)

### ✅ Decision 5 · Bar Council MOU · LOCKED (founder action Phase 2)
**Founder:** Pakistan Bar Council + Provincial coordination · Phase 2 W1-W2

### ✅ Decision 6 · Court Integration · LOCKED
**Founder:** Hearing schedule sync first · Phase 3 expand

### ✅ Decision 7 · Sensitive Cases · LOCKED
**Founder:** Criminal Law = restricted + governance-controlled · Phase 2 consultation only · Phase 3 representation

### ✅ Decision 8 · Phase Blueprint · LOCKED
**Founder:** 10 phases delivered (Phase 0 = this · Phases 1-9 separate sessions per "ONE SESSION = ONE ARCHITECTURE CATEGORY" rule)

**ALL OLS PHASE 0 DECISIONS LOCKED.**

---

## 🎯 27.1 ✅ PHASE E.12 · ADDITIONAL FOUNDER LOCKS (2 critical drifts + Q1-Q12)

### Critical Drifts Resolved (founder Phase E.12 · 2026-05-08)

| # | Drift | Founder Decision |
|:-:|-------|------------------|
| C1 | Revenue Split (uploaded vs locked) | **Universal 50/20/10/10/10 LOCKED** · uploaded master file is older draft · this v1.2 authoritative |
| C2 | Old `industries/OLS.md` v1.0 deprecation | **YES · DEPRECATED** · this v1.2 single source of truth |

### Q1-Q12 Founder Locks

| Q | Topic | Lock |
|:-:|-------|------|
| Q1 | OLS Revenue Model | Universal 50/20/10/10/10 |
| Q2 | Solo Lawyer Pay | Sub-Solo lawyer = Sub Franchise Owner (gets full Sub 20% via Owner role) |
| Q3 | Service Catalog | 12 services approved as initial pilot scope |
| Q4 | Bar Council MOU Timeline | Phase 2 negotiations start |
| Q5 | Provincial Bar Councils | **Punjab first** (largest legal ecosystem · MES validation) |
| Q6 | Bar Council API | Manual verification initially · API when available |
| Q7 | CRB Inspectors | 1-2 per major city (Karachi · Lahore · Islamabad · Faisalabad · Multan) |
| Q8 | CRB Inspector Compensation | PKR 20K base + per-inspection incentive (per CRB skill default) |
| Q9 | DMO Staffing | Centralized initially · distributed Phase 3 |
| Q10 | Bar Council Escalation Path | DMO → Governance Layer → Bar Council |
| Q11 | Sub Territory Exclusivity | 5-year (per Round 14 universal lock) |
| Q12 | Sub-Solo T1 Investment | PKR 50K acceptable for Pakistan pilot |

**ALL OLS DRIFTS + DECISIONS = LOCKED Phase E.12 · Foundation stability 95+/100.**

---

## 🎯 28 FOUNDER ACTION ITEMS

### Phase 1 (current · pre-pilot)
1. Confirm 8 OLS drift items above (especially Bar Council MOU strategy)
2. Send OLS 11-phase blueprint (similar to Education's)
3. Edit 12 service catalog suggestions
4. (No Phase 1 OLS work · Education pilot priority)

### Phase 2 (post 5/5 KPI gate · pilot stabilization)
- Bar Council MOU negotiation
- Provincial Bar Council coordination
- Hire AI Engineer (Phase 2 hire · per Round 27 Team Structure)
- Legal advisor retainer (similar to medical advisor for Health)
- Lawyer onboarding · 100 initial
- Soft launch 3 cities

### Phase 3 (Year 2-3)
- International expansion (UAE · KSA · UK legal systems)
- Cross-border case routing
- Multi-currency legal billing

---

## 🔗 BINDING REFERENCES

- `EHB-MASTER-MISSION-LOCK-V1.md` v1.0 (industry priority #2)
- `EHB-FRANCHISE-CANONICAL-V2.md` v2.1 (5+1 hierarchy)
- `EDU-EDUCATION-UNIFIED.md` v1.1 (template applied · pattern matched)
- `HLT-WMS-UNIFIED.md` v1.1 (Health pattern · revenue exception reference)
- `PHASE-1-MES-ARCHITECTURE.md` v1.2 (14 tables baseline)
- `EHB-PILOT-SERVICE-CATALOG.md` v1.1 (OLS NOT in pilot)
- `EHB-PRIORITY-BUILD-ORDER.md` v1.0
- `EHB-FOUNDER-MASTER-PLAN-V1.md`
- 7 portable Claude skills (Master Orchestrator · Franchise · PSS · CRB · DMO · JPS · Admin Panel · Home Dashboard)
- Existing `industries/OLS.md` v1.0 (deprecated when this v1.0 locks)
- Lawyer AI module (`services/ai-core/modules/lawyer.js` · task #171)

---

## 📝 CHANGELOG

- **v1.2 · 2026-05-08 (Phase E.12 · validation freeze · all drifts + Q1-Q12 locked)** — All 2 critical drifts + 12 founder questions RESOLVED. Revenue model EXPLICITLY locked to Universal 50/20/10/10/10 (NO OLS exception · Health remains only). Solo Lawyer = Sub Franchise Owner clarified. Punjab Bar Council first. CRB inspectors 1-2 per major city. DMO centralized initially. 5-year territory exclusivity. PKR 50K T1 investment acceptable. Old `industries/OLS.md` v1.0 DEPRECATED · this v1.2 = single source of truth. Foundation stability 78 → 95+/100.
- **v1.0 · 2026-05-08 (Phase E.1 · Phase 0 LOCKED)** — Master OLS Canonical LOCKED via founder Phase 0 directive.
- **v0.1 · 2026-05-08 (Phase E.1 DRAFT)** — Initial draft from existing OLS.md v1.0 + Lawyer AI module + locked architecture + Education pattern.

---

*OLS · Online Law Services · UNIFIED v1.2 · Phase 0 LOCKED 2026-05-08 · "Pillar #2 of 7 · Foundation 95+/100 stability · ALL DRIFTS RESOLVED · ready for execution after Education pilot."*
