# OLS Law Services + Franchise + CRB Integration Flow · v1.0

> **Status:** 🟡 DRAFT v1.0 · 2026-05-08 (Phase E.11 · founder explicit request)
> **Authority:** Founder ask: "law ki services ko franchise model k sath throu crb b flow bnana ha · law ki services ki apna franchise model b ho ga · os ka flow b set krna ha"
> **Position:** Companion to OLS-LAW-UNIFIED.md v1.0 · gap-fill canonical
> **Founder rule:** Locked architecture preserved · no drift · OLS extends universal franchise + CRB pattern

---

## 🎯 PURPOSE

Founder identified gap: How do Law services flow through:
1. **Universal franchise model** (5+1 hierarchy locked Round 14)
2. **OLS-specific franchise sub-types** (Sub-Chamber · Sub-Solo · Sub-Online · Sub-Firm)
3. **CRB verification chain** (capability + refill + background per CRB skill)

This canonical defines the **complete bidirectional flow** so devs can implement in Phase 2.

---

## 🏗 1. UNIVERSAL FRANCHISE × OLS SUB-TYPE OVERLAY

### Locked 5+1 Universal Hierarchy (Round 14)
```
EHB Core (Pakistan Country)
   ↓
Country Franchise (UAE · KSA · UK · USA)
   ↓
Corporate Franchise (manages 25 Masters · enterprise/major law firms)
   ↓
Master Franchise (provincial · 25 Subs · 5-yr exclusive)
   ↓
Sub Franchise (city-level)
   ↓
Online Franchise (digital-only · no chamber)
       ↓
       Agent (internal · operational only · NOT public)
```

### OLS Sub-Type Overlay (Sub layer extended for Law)
```
Sub Franchise (locked tier)
   ├─ Sub-Chamber       (physical lawyer chamber/office · 5-15 lawyers)
   ├─ Sub-Solo          (individual lawyer franchise · small territory)
   ├─ Sub-Online        (digital-only · maps to Online Franchise tier)
   ├─ Sub-Firm          (mid-size law firm · 15-50 lawyers)
   └─ Sub-Enterprise    (maps to Corporate Franchise tier · large law firm partnership)
```

### Investment Tiers (per universal Round 14)
| Sub Type | Tier | Investment (PKR) | Annual Revenue Estimate |
|----------|:----:|:----------------:|------------------------:|
| Sub-Solo | T1 | 50,000 | 200K-500K |
| Sub-Chamber | T2 | 100,000 | 800K-2M |
| Sub-Firm | T3 | 200,000 | 2M-5M |
| Sub-Enterprise | Corporate | 1M-5M | 10M-50M |
| Master | Master | 5M-15M | 50M-150M |
| Country | Country | 50M-100M | 500M-1B |

---

## 🔄 2. THREE-WAY INTEGRATION FLOW (Law × Franchise × CRB)

### Flow A · Lawyer Onboarding (most complete · core integration)

```
═══════════════════════════════════════════════════════════════
STAGE 1 · CLIENT-SIDE (Lawyer applies)
═══════════════════════════════════════════════════════════════
Lawyer registers
   ↓
PSS L1 (email + phone)
   ↓
PSS L4 (CNIC NADRA + Liveness + Address + Custom Q)
   ↓
Selects role: "Lawyer"
   ↓
Selects affiliation type:
   ├─ Independent (Sub-Solo)
   ├─ Existing Sub-Chamber (joins existing)
   ├─ Sub-Firm employee
   └─ Online-only (Sub-Online)
   ↓
Submits: Bar Council ID + Provincial · LL.B + university · Specialties (max 5)

═══════════════════════════════════════════════════════════════
STAGE 2 · CRB VERIFICATION CHAIN (capability proof)
═══════════════════════════════════════════════════════════════
CRB L5 Required for lawyer (per CRB skill Rule 4)

Component 1 · DOC VERIFICATION
   ↓
   - LL.B degree upload + AI cross-check
   - HEC equivalence (foreign degrees · optional)
   - Bar Council enrollment certificate
   - National ID
   AI confidence > 80% · else manual review

Component 2 · COMPLIANCE
   ↓
   - Bar Council license status (manual Phase 1 · API Phase 2)
   - Provincial Bar Council validation
   - No active disciplinary actions
   - CPD hours current (lawyer self-declares · audit Phase 2)

Component 3 · EXAM (CRB-graded · per CRB Auto-Manager 1)
   ↓
   30-50 MCQs · Pakistan Law Fundamentals
   - PPC (Pakistan Penal Code) basics
   - CrPC (Criminal Procedure)
   - CPC (Civil Procedure)
   - Constitution
   - Specialty-specific (per chosen specialty)
   - Pass: 70% · 7-day cooldown if fail

Component 4 · MULTIMEDIA PROOF
   ↓
   - 10-min recorded mock consultation (CRB AI + human review)
   - Photo of bar plaque (if Sub-Chamber)
   - Photo of chamber/office (Sub-Chamber/Firm)
   - GPS-tagged · timestamp validated

═══════════════════════════════════════════════════════════════
STAGE 3 · FRANCHISE ROUTING (territory + endorsement)
═══════════════════════════════════════════════════════════════
CRB pass triggers franchise routing

For Sub-Solo (independent):
   ↓
   CRB Auto-Manager 3 routes to nearest Sub-Chamber owner
   ↓
   Sub-Chamber owner endorses (per Round 14 territory exclusivity)
   ↓
   Sub-Chamber gets affiliation revenue % (per universal split)

For Sub-Chamber/Firm employee:
   ↓
   Existing Sub owner approves application
   ↓
   Lawyer added to Sub's roster
   ↓
   Sub gets full affiliation revenue

For Sub-Online (digital-only):
   ↓
   Online Franchise tier owner endorses
   ↓
   No physical territory · global within Pakistan Phase 2

═══════════════════════════════════════════════════════════════
STAGE 4 · PHYSICAL VERIFICATION (CRB L6 if claimed)
═══════════════════════════════════════════════════════════════
If lawyer claims CRB L6+ (Sub-Chamber/Firm physical):

CRB Auto-Manager 3 (per CRB skill)
   ↓
   Routes to nearest qualified Sub-Master OR CRB Inspector
   ↓
   4-hour SLA escalation chain:
   Sub → Master (if 4h timeout) → Corporate → Country → HQ
   ↓
   On-site checklist (industry-specific):
   - Chamber sign visible
   - Bar Council plaque
   - Diploma/LL.B framed display
   - Active client files (privacy-respected)
   - GPS coordinates
   - 5+ photos
   - 30-min observation video
   ↓
   Inspector fee: PKR 1,500 (per CRB skill · routed via Settlement)

═══════════════════════════════════════════════════════════════
STAGE 5 · STL INITIAL ASSIGNMENT
═══════════════════════════════════════════════════════════════
Per locked STL formula: PSS×0.4 + CRB×0.3 + DMO×0.3 · max 100

Lawyer initial STL (Sub-Solo · L4 PSS · L5 CRB):
   = 4×4 + 5×3 + 0×3 = 31 + grace bonus 19 = 50 (L5 Trusted)

Lawyer initial STL (Sub-Chamber endorsed · L4 PSS · L6 CRB):
   = 16 + 18 + 0 = 34 + bonus 21 = 55 (L5)

Lawyer initial STL (Sub-Firm partner · L4 PSS · L7 CRB):
   = 16 + 21 + 0 = 37 + bonus 23 = 60 (L7)

═══════════════════════════════════════════════════════════════
STAGE 6 · CERTIFICATE ISSUANCE (per CRB Auto-Manager 5)
═══════════════════════════════════════════════════════════════
CRB pass triggers cert auto-issue:
   ↓
   "EHB Verified Lawyer · L5 · Bar Council #XXX" PDF
   ↓
   Includes: lawyer photo · specialties · STL · QR code · serial
   ↓
   QR links to: ols.ehb-tech.com/verify/<lawyer_id>
   ↓
   Phase 2: blockchain hash for tamper-proof
   ↓
   Public profile activated with verified badge

═══════════════════════════════════════════════════════════════
STAGE 7 · ONGOING REFILL (per CRB Rule 5)
═══════════════════════════════════════════════════════════════
6-month refill cycle for L5 lawyer:
   - 4 refills/window required
   - CPD hours updated (annual 30 hrs Pakistan typical)
   - 1 sample consultation review (CRB-graded)
   - 1 client survey aggregate
   - Bar Council license status re-check
   - No disciplinary actions

Miss handling (per CRB Rule 5):
   - Miss 1: Soft warning + 7-day grace
   - Miss 2: Downgrade L5→L4 + listing pause
   - Miss 3+: Downgrade L5→L3 + DMO review

CPD expiry handling (per Q14 lock):
   - Auto-pause profile
   - Renewal email + SMS
   - Cannot receive new bookings until refresh
```

---

## 🔄 3. LAW SERVICE × FRANCHISE × CRB FLOW

### Flow B · Client Books Legal Service (revenue + governance flow)

```
═══════════════════════════════════════════════════════════════
STAGE 1 · CLIENT DISCOVERY
═══════════════════════════════════════════════════════════════
Client visits /legal/services OR /legal/intake (AI Triage)
   ↓
Filters by: specialty · location · price · STL · language
   ↓
Lawyer search algorithm:
   - Priority 1: STL (highest first)
   - Priority 2: Specialty match
   - Priority 3: CRB level
   - Priority 4: Geographic proximity
   - Priority 5: Price match
   ↓
Top 5 lawyers shown

═══════════════════════════════════════════════════════════════
STAGE 2 · BOOKING + ESCROW LOCK
═══════════════════════════════════════════════════════════════
Client selects lawyer + service + time slot
   ↓
PSS gate check (L2 for consultation · L3 for high-value · per Auth API)
   ↓
STL gate check (≥30 standard · ≥50 criminal/family)
   ↓
Payment initiated (JazzCash/Easypaisa)
   ↓
Money locks in ESCROW WALLET (held until service confirmed)
   ↓
Booking confirmed · lawyer notified

═══════════════════════════════════════════════════════════════
STAGE 3 · SERVICE DELIVERY
═══════════════════════════════════════════════════════════════
Consultation occurs:
   - Video (LiveKit Phase 2)
   - In-person (Sub-Chamber/Firm)
   - Document drafting (asynchronous)
   ↓
Lawyer marks service complete
   ↓
Client confirms (or 30-day auto-confirm)
   ↓
30-day cooling period for refund

═══════════════════════════════════════════════════════════════
STAGE 4 · SETTLEMENT (revenue distribution)
═══════════════════════════════════════════════════════════════
On confirmation OR 30-day auto-confirm:

Per LOCKED Universal 50/20/10/10/10 (per Education D.1.1):

Example PKR 10,000 consultation:
   - HQ (EHB Core)         50% = PKR 5,000
   - Sub-Chamber (lawyer's) 20% = PKR 2,000
   - Master (provincial)    10% = PKR 1,000
   - Agent (referrer if any) 10% = PKR 1,000 (or Reserve if no referral)
   - Reserve                10% = PKR 1,000

⚠ NOTE: This is LOCKED universal split (NOT 70/10/10/10 from uploaded master).
Founder must confirm OLS uses universal vs custom exception.

Sub Internal split (on Sub's PKR 2,000 · per Round 3 lock):
   - Owner 40%   = PKR 800
   - Sales 25%   = PKR 500
   - Support 15% = PKR 300
   - Office 10%  = PKR 200
   - Tax 10%     = PKR 200

Lawyer receives: from Sub Owner cut OR direct (depends on employment model):
   - Sub-Solo: Lawyer = Sub Owner = PKR 800
   - Sub-Chamber employee: salary or commission per Sub's contract
   - Sub-Firm partner: per partnership agreement
   - Sub-Online: similar to Sub-Solo

═══════════════════════════════════════════════════════════════
STAGE 5 · STL UPDATE (post-service)
═══════════════════════════════════════════════════════════════
Service completion impacts STL:

Successful service:
   - Client rating ≥ 4: lawyer STL +1
   - Client rating ≥ 3 < 4: STL 0
   - Client rating < 3: STL -2

Complaint filed:
   - DMO route (per DMO skill)
   - Investigation
   - If lawyer at fault: STL -5 to -20 + slashing

═══════════════════════════════════════════════════════════════
STAGE 6 · GOVERNANCE TOUCHPOINTS
═══════════════════════════════════════════════════════════════
Multiple governance hooks:

DMO involvement:
   - Complaints route through 7-tier escalation
   - Bar Council violations → Bar Council notification
   - Slashing if confirmed misconduct

Bar Council coordination:
   - Daily license sync
   - Quarterly disciplinary report
   - Real-time violations alerts

Audit hash chain:
   - Booking event logged
   - Settlement event logged
   - Refund/dispute logged
   - All immutable
```

---

## 🔄 4. CRB × FRANCHISE BIDIRECTIONAL FLOW

### Sub-Chamber Owner CRB Requirements

```
Sub-Chamber Owner = small law chamber proprietor
   ↓
Required: PSS L5 + CRB L6
   ↓
PSS L5 components:
   - All L4 (CNIC · Liveness · Address)
   - AML screening
   - Ongoing monitoring active
   - Custom Q (KYB)

CRB L6 components:
   - LL.B + Bar enrollment (must also be lawyer)
   - Chamber physical visit (verified by Master)
   - KYB business reg (SECP if PVT LTD · or sole proprietor)
   - 5 refills/6mo
   - Min 2 lawyers under chamber
   - 1-year operational history
```

### Master Franchise CRB Requirements

```
Master Franchise = provincial law network coordinator
   ↓
Required: PSS L7 + CRB L7
   ↓
Additional:
   - Manages 25 Subs in territory
   - Bar Council provincial coordination
   - Quarterly compliance reports to HQ
   - Physical office in provincial capital
   - Business reg + ICAP audit annual
```

### Country Franchise CRB Requirements (non-PK · Phase 3)

```
Country Franchise = nation-level law network
   ↓
Required: PSS L9 + CRB L9
   ↓
Additional:
   - National Bar association MOU
   - Multi-region operational capacity
   - Localized legal expertise
   - 1-year continuous monitoring (CRB L9 requirement)
   - Country-specific regulator relationships
```

---

## 🚦 5. FRANCHISE CRB CASCADE (when one fails)

```
Lawyer CRB L5 fails refill (3 misses)
   ↓
Lawyer profile downgraded L5 → L3
   ↓
Sub-Chamber owner notified
   ↓
Sub-Chamber's aggregate CRB drops slightly
   ↓
If 5+ lawyers fail in same Sub: Sub flagged for Master review
   ↓
Master investigates · could downgrade Sub L6 → L5
   ↓
If Master fails too: Country Franchise alert
   ↓
HQ DMO Director ultimate review
```

---

## 🤖 6. AI INTEGRATION (per AI Ocean concept)

### AI Routing for Law-Franchise-CRB

```
Lawyer applies via /legal/lawyer-apply
   ↓
AI Legal Triage assesses:
   - Document authenticity (OCR · cross-check)
   - Specialty consistency
   - Bar number format validation
   ↓
AI confidence > 80% → auto-proceed to CRB exam
AI confidence 50-80% → manual CRB Officer review
AI confidence < 50% → reject + reapply guidance

Lawyer receives bookings:
   ↓
AI Lawyer Recommendation (per OLS Phase 0 #5):
   - Suggests this lawyer to clients matching specialty
   - Rank by STL · location · CRB level
   - Updates daily

Client books service:
   ↓
AI Risk Detection (per OLS Phase 0 #4):
   - Fraud transaction patterns
   - Suspicious booking volumes
   - AML patterns
   ↓
If flagged → governance freeze + DMO investigation
```

---

## 🚨 7. LAW-FRANCHISE-CRB GOVERNANCE NOT RULES

```
NEVER:
❌ Lawyer auto-listed without CRB exam pass
❌ Sub-Chamber operates without physical CRB verification
❌ Master Franchise without Bar Council MOU
❌ Lawyer earns without active Bar license
❌ AI auto-approves lawyer onboarding
❌ Franchise expansion bypasses governance review
❌ CRB level granted without all components verified
❌ Refill skipped without DMO approval
❌ STL recomputed without 58 gold-master pass
❌ Bar Council violation hidden from regulator

ALWAYS:
✅ Bar Council license verified before activation
✅ CRB physical verification for L6+
✅ Sub-Chamber territory exclusivity respected
✅ Refills enforce 6-month cycle
✅ CPD hours tracked (auto-pause if expired)
✅ Disciplinary actions immediately reflected
✅ Audit hash chain unbroken across all events
✅ Universal revenue split applied (or Health-style exception · founder decision)
```

---

## 📋 8. IMPLEMENTATION CHECKLIST (Phase 2 build · post-pilot)

### Phase 2 W1-W2 · Foundation
- [ ] Bar Council MOU signed (founder action)
- [ ] CRB Inspector hire (1-2 inspectors per major city)
- [ ] Sub-Chamber sample setup (5 chambers minimum · Karachi · Lahore · Islamabad · Faisalabad · Multan)
- [ ] Provincial Bar Council coordination established

### Phase 2 W3-W4 · Onboarding pipeline
- [ ] Lawyer application UI (/legal/lawyer-apply)
- [ ] CRB exam content (Pakistan Law fundamentals · 200+ MCQs across 8 specialties)
- [ ] Document verification AI integration
- [ ] Manual review queue UI

### Phase 2 W5-W6 · Service delivery
- [ ] Booking flow with escrow integration
- [ ] LiveKit consultation rooms
- [ ] Document upload + sharing
- [ ] Settlement engine (per universal 50/20/10/10/10)

### Phase 2 W7-W8 · Governance + Refill
- [ ] Refill cron jobs (6-month cycles)
- [ ] CPD hours tracker
- [ ] Bar Council violation alert system
- [ ] DMO 7-tier complaint queue (OLS-specific)

### Phase 2 W9-W12 · Scale
- [ ] 100 lawyers onboarded across 5 cities
- [ ] Regional analytics dashboard
- [ ] Master Franchise quarterly reporting
- [ ] First soft launch (Karachi)

---

## 🔗 BINDING REFERENCES

- `OLS-LAW-UNIFIED.md` v1.0 (Master Canonical · this extends Sections 19-21)
- `OLS-EXECUTION-OPERATING-SYSTEM.md` v1.0
- `01-AUTH-SYSTEM-PACKET.md` v1.0
- `01-USER-RBAC-PRISMA-SCHEMA.md` v1.0 (ols_lawyer_credentials table)
- `01-FOUNDATION-VALIDATION-REPORT.md` v1.0 (companion · drift detection)
- `EHB-FRANCHISE-CANONICAL-V2.md` v2.1 (5+1 hierarchy · revenue split)
- `EHB-MASTER-MISSION-LOCK-V1.md` v1.0
- 7 portable Claude skills:
  - **Franchise** skill (5+1 hierarchy · anti-MLM · revenue)
  - **PSS** skill (10-level identity · per-role requirements)
  - **CRB** skill (4 components · 8 auto-managers · physical routing)
  - **DMO** skill (governance · 7-tier escalation · Bar Council coordination)
  - **JPS** skill (lawyer designations Junior→Expert · 4 salary types)
  - **Admin Panel** skill (auto-extending dashboards)
  - **Home Dashboard** skill (uniform UX)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase E.11 · founder gap-fill request)** — Created. 8 sections covering universal franchise × OLS sub-types · 6 stages of lawyer onboarding (Client → CRB → Franchise → Physical → STL → Cert → Refill) · 6 stages of service booking flow · Sub-Chamber/Master/Country CRB requirements · franchise CRB cascade · AI integration · governance NOT rules · Phase 2 implementation checklist. Companion to validation report. Awaits founder decision on Revenue Split (Issue C1).

---

*OLS Law-Franchise-CRB Integration Flow · v1.0 · 2026-05-08 · "Bidirectional flow between universal franchise · OLS sub-types · CRB verification · governance · STL · revenue · production-ready Phase 2 spec."*
