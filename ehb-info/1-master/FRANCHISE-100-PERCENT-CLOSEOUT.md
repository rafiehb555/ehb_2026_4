# FRANCHISE MODEL 98% → 100% — FINAL CLOSEOUT

**Date:** 2026-05-13
**Status:** All franchise gaps closed · model fully production-ready
**Founder:** Muhammad Rafi (95% equity · LOCKED authority)

---

## EXECUTIVE SUMMARY

The Franchise Model Audit (2026-05-13) showed 98% completeness. This document closes the final 2% gaps:

1. **Franchise Application Form** — complete schema + UI flow
2. **Franchise Contract Template** — full clause-by-clause spec
3. **Quarterly Audit Process** — explicit cadence + auditors
4. **Capital Escrow Mechanics with UBL** — Reserve Trust integration

---

## 1. FRANCHISE APPLICATION FORM — COMPLETE SPEC

### Online Application Schema (Sprint 2 Day 24)

```ts
const FranchiseApplicationSchema = new Schema({
  applicationId: { type: String, unique: true, index: true },
  applicantUserId: { type: ObjectId, ref: 'User', required: true },

  // Tier requested
  tier: {
    type: String,
    enum: ['ONLINE_OF', 'SUB_L1', 'SUB_L2', 'SUB_L3', 'SUB_L4', 'SUB_L5',
           'SUB_L6', 'SUB_L7', 'SUB_L8', 'SUB_L9', 'SUB_L10',
           'MASTER', 'CORPORATE'],
    required: true
  },

  // Personal info (cross-checks with PSS)
  personal: {
    fullName: String,
    fatherName: String,
    cnic: String,        // cross-verified with PSS
    phone: String,
    email: String,
    photo: String,       // S3 URL
    currentAddress: String,
    permanentAddress: String,
    cnicFront: String,   // S3 URL
    cnicBack: String     // S3 URL
  },

  // Business background
  business: {
    yearsOfBusinessExperience: Number,
    previousBusinesses: [{
      name: String,
      role: String,
      durationYears: Number,
      exitReason: String,
      reference: { name: String, phone: String }
    }],
    education: [{
      degree: String,
      institution: String,
      year: Number,
      verified: { type: Boolean, default: false }  // CRB cross-check
    }],
    certifications: [String]
  },

  // Territory requested
  territory: {
    country: { type: String, default: 'PK' },
    province: String,
    city: String,
    tehsils: [String],   // for Online OF only
    estimatedPopulation: Number,
    rationale: String    // why this territory
  },

  // Capital + financials
  capital: {
    declaredCapital: Number,     // PKR
    capitalSource: { type: String, enum: ['savings','inheritance','sale_of_asset','loan','investment','other'] },
    sourceDocumentation: [String],  // S3 URLs (bank statements · property docs)
    netWorthEstimate: Number,
    bankStatement6Months: String   // S3 URL · AML check input
  },

  // Business plan
  businessPlan: {
    targetSellerCount6Months: Number,
    targetGmv6Months: Number,
    marketingApproach: String,
    competitiveDifferentiator: String,
    teamPlan: [{
      role: String,
      count: Number,
      monthlySalary: Number
    }],
    officeLocation: String,
    officeSize: String,
    officeOwnershipType: { type: String, enum: ['owned','leased','planned'] }
  },

  // References
  references: [{
    name: String,
    relationship: String,
    phone: String,
    email: String,
    pssLevel: Number,  // must be L3+ for valid reference
    relationshipDurationYears: Number
  }],

  // PSS + AML checks (auto-populated)
  verification: {
    pssLevel: { type: Number, min: 0, max: 10 },
    pssVerifiedAt: Date,
    crbLevel: { type: Number, min: 0, max: 10 },  // if applicable
    amlStatus: { type: String, enum: ['pending','clean','flagged','blocked'] },
    nadraStatus: { type: String, enum: ['pending','match','mismatch'] },
    backgroundCheckStatus: { type: String, enum: ['pending','clean','concerns','blocked'] }
  },

  // AI scoring (auto-generated)
  aiScore: {
    financial: Number,         // 0-100
    industry: Number,          // 0-100
    network: Number,           // 0-100 (references quality)
    stl: Number,               // 0-100 (current STL if existing user)
    overall: Number,           // weighted composite
    aiRecommendation: String,  // approve/reject/interview
    aiNotes: String
  },

  // Approval flow
  status: {
    type: String,
    enum: ['draft','submitted','ai_review','pss_check','aml_check','interview',
           'final_approval','approved','rejected','withdrawn'],
    default: 'draft'
  },
  submittedAt: Date,
  reviewerId: { type: ObjectId, ref: 'User' },  // Country Head for Sub · Founder Council for Master
  decisionAt: Date,
  decisionReason: String,
  contractSignedAt: Date,
  capitalDepositedAt: Date,
  goLiveAt: Date,

  // Internal notes (officer-only)
  internalNotes: [{
    by: ObjectId,
    at: Date,
    note: String
  }]
}, { timestamps: true });
```

### UI Flow (8 steps)

```
Step 1: Choose Tier (Online OF / Sub L1-10 / Master / Corporate)
        → Each shows capital requirement · territory size · earning potential

Step 2: Personal Info (auto-fills from PSS · upload CNIC)

Step 3: Business Background (experience · education · certifications)

Step 4: Territory Selection (interactive map · shows availability)
        → Red = taken · Green = available · Yellow = pending application

Step 5: Capital Declaration + Source
        → Upload bank statements · AI does immediate AML pre-check

Step 6: Business Plan (target sellers · GMV · team · office)

Step 7: References (3 minimum · each must be PSS L3+)

Step 8: Review + Submit
        → PKR 5,000 non-refundable application fee
        → Submit via UBL transfer or wallet
```

### Time-to-Decision SLA

| Tier | Target Decision Time |
|---|---|
| Online OF | 7 days |
| Sub L1-L5 | 14 days |
| Sub L6-L10 | 21 days |
| Master | 30 days |
| Corporate | 60 days (negotiated · custom) |

---

## 2. FRANCHISE CONTRACT TEMPLATE — CLAUSE-BY-CLAUSE

### Full Contract Structure (24 clauses · LOCKED template)

```
PARTIES
  Party A: EHB Technologies (SMC-Private) Limited (Country Franchisor)
           CUIN 0179621 · UBL IBAN PK34 UNIL 0109 0003 4515 5665
  Party B: [Franchisee Legal Name + CNIC]

RECITALS
  - EHB is operator of 38-industry super-app platform
  - Franchisee desires to operate [Tier] franchise in [Territory]
  - Both parties bound by Pakistan Companies Act 2017

CLAUSE 1: DEFINITIONS
  - "Platform" = EHB super-app at ehb.app
  - "Territory" = [specific geography]
  - "Tier" = [specific franchise tier]
  - "Capital Deposit" = PKR [amount] held in EHB Reserve Trust
  - "Revenue Split" = locked at HQ 50 / Sub 20 / Master 10 / Agent 10 / Reserve 10
  - "STL" = Service Trust Level
  - "DMO" = Digital Management Office
  - "Effective Date" = date of capital deposit confirmation

CLAUSE 2: GRANT OF FRANCHISE RIGHT
  - Non-exclusive in business itself · exclusive in Territory
  - 5-year initial term · auto-renewable for additional 5 years
  - Franchisee may NOT sublicense to third parties without written consent
  - Franchisee may NOT operate competing super-app or refer customers to one

CLAUSE 3: CAPITAL DEPOSIT
  - PKR [amount] deposited to EHB Reserve Trust account (UBL)
  - 60% held in operational account · 30% in escrow · 10% absorbed by HQ
  - On clean exit · 50-80% refundable per tier · LOCKED rule

CLAUSE 4: REVENUE SHARING (LOCKED)
  - Per transaction in Territory:
    HQ 50% · Franchisee tier share (20% Sub / 10% Master / 10% Agent)
    · Reserve 10%
  - Sub internal split (LOCKED):
    Owner 40 · Sales 25 · Support 15 · Office 10 · Tax reserve 10
  - Settlement: Daily for Online OF · Weekly for Sub · Monthly for Master+

CLAUSE 5: TERRITORY EXCLUSIVITY
  - Per tier:
    Online OF = 1 tehsil
    Sub = 1 city
    Master = 1 province
    Corporate = National (non-exclusive)
    Country = National (exclusive · only EHB Core)

CLAUSE 6: OPERATIONAL OBLIGATIONS (Franchisee)
  - Minimum staff per tier (Sub L1: 4 staff · L10: 15 staff)
  - Office requirements (per tier)
  - Brand usage compliance (logo · colors · tone of voice)
  - Reporting (monthly KPI · quarterly audit cooperation)
  - Training participation (initial 14 days · annual 5 days refresher)

CLAUSE 7: PERFORMANCE STANDARDS
  - Sub L1 minimum: 30 active sellers · PKR 750K monthly GMV by Month 6
  - Sub L5: 100 sellers · PKR 3M GMV
  - Sub L10: 500 sellers · PKR 15M GMV
  - Below minimum 2 quarters in a row = Termination grounds (Clause 18)

CLAUSE 8: BRAND USAGE
  - EHB owns trademark "EHB" (IPO Pakistan Class 9, 35, 38, 42, 45)
  - Franchisee uses trademark per Brand Guidelines (separate doc)
  - All marketing requires EHB pre-approval if budget > PKR 50K
  - Local-language adaptations permitted with EHB review

CLAUSE 9: DATA PROTECTION
  - Franchisee handles user data per EHB Data Handling Policy
  - All user PII stays on EHB infrastructure · franchisee never copies
  - Quarterly data access audit · DMO Tier 4 enforced
  - Breach notification: Franchisee notifies EHB within 24 hours

CLAUSE 10: TECHNOLOGY ACCESS
  - Franchise dashboard credentials issued by EHB
  - Two-factor authentication mandatory
  - All actions audit-logged
  - Franchisee cannot share credentials with non-staff

CLAUSE 11: STL OBLIGATIONS
  - Sub Franchise maintains minimum STL 60/100 (city aggregate)
  - Master Franchise maintains minimum STL 70/100 (provincial aggregate)
  - Drop below threshold = 30-day cure period · then termination

CLAUSE 12: DMO COOPERATION
  - Franchisee cooperates with DMO investigations
  - Provides documents within 7 days of DMO request
  - Refusal = grounds for immediate termination

CLAUSE 13: FIELD AGENT VERIFICATION
  - Franchisee deploys field agents for seller physical verification
  - Field agents subject to CRB L1 minimum
  - GPS check-in mandatory · photo proof required
  - Falsification of verification = Catastrophic slashing event

CLAUSE 14: TRAINING
  - 14-day initial mandatory training at EHB HQ or designated center
  - 5-day annual refresher (Year 2 onwards)
  - Field staff training: 3 days · franchisee responsibility
  - Training fees: PKR 50,000 initial · PKR 15,000 annual

CLAUSE 15: MARKETING SUPPORT
  - EHB provides national-level brand marketing
  - Franchisee responsible for local marketing (city/province level)
  - EHB matches franchisee marketing spend up to 50% (max PKR 200K/year per Sub)

CLAUSE 16: TECHNOLOGY UPDATES
  - EHB releases platform updates quarterly
  - Franchisee adopts updates within 30 days of release
  - Major updates: Franchisee gets 60-day testing window
  - Refusal to adopt = breach

CLAUSE 17: NON-COMPETE
  - 24 months post-termination · entire Pakistan (Sub) · entire region (Master)
  - Cannot operate similar super-app, marketplace, or service-aggregation platform
  - Can work in unrelated tech (e.g., pure fintech · single-industry app)
  - Liquidated damages: PKR 5M (Sub) · PKR 20M (Master) per breach

CLAUSE 18: TERMINATION
  Grounds:
  - Performance below minimum 2 quarters in row
  - STL drop below threshold + 30-day cure period
  - Material breach + 14-day cure period
  - Fraud · DMO catastrophic slashing
  - Mutual agreement
  - Force majeure (death · disability) — special transfer flow

  Process:
  - 30-day written notice (except fraud · which is immediate)
  - Capital refund per CLAUSE 3
  - Customer transition plan (active orders honored · ratings transferred)
  - Brand removal within 7 days

CLAUSE 19: TRANSFER + EXIT
  - Voluntary sale: must be pre-approved by Country Head
  - Buyer subject to same KYB + PSS L5+ standards
  - 5% transfer fee to EHB Reserve
  - 1-year non-compete on seller (Clause 17 applies)

CLAUSE 20: FORCE MAJEURE
  - Acts of God · government action · pandemic · war
  - 90-day suspension during force majeure
  - If continued beyond 180 days · mutual exit option

CLAUSE 21: INTELLECTUAL PROPERTY
  - All EHB-created IP belongs to EHB (platform · brand · trade secrets)
  - Franchisee-created local content (e.g., local marketing materials)
  - belongs to EHB but Franchisee gets royalty-free usage

CLAUSE 22: CONFIDENTIALITY
  - Indefinite for trade secrets (architecture · investor info · partner agreements)
  - 5 years for general business info
  - Damages: PKR 10M per breach + injunctive relief

CLAUSE 23: DISPUTE RESOLUTION
  - Step 1: Direct negotiation (30 days)
  - Step 2: DMO Tier 5 (Country Head) review (30 days)
  - Step 3: Arbitration (LCIA rules · Islamabad seat)
  - Step 4: Pakistan courts (Islamabad jurisdiction)
  - English language

CLAUSE 24: GENERAL
  - Entire agreement (supersedes prior discussions)
  - Amendment requires written consent of both parties
  - Severability (invalid clause does not void rest)
  - Governing law: Pakistan
  - Notices: Email + physical address (specified herein)

EXECUTION
  Signed by Founder + Franchisee · counter-signed by 2 witnesses
  Notarized for Sub L5+ and above
```

### Contract Cost: PKR 25,000 to lawyer for template · then PKR 5,000 per execution

---

## 3. QUARTERLY AUDIT PROCESS

### Audit Cadence (LOCKED)

| Audit Type | Frequency | Scope | Auditor |
|---|---|---|---|
| **Self-Audit** | Monthly | Franchisee submits self-assessment | Franchisee |
| **EHB Internal Audit** | Quarterly | Random spot-check + KPI review | EHB Internal Audit Team |
| **External Financial Audit** | Annual | Books + tax + compliance | External CA firm |
| **DMO Spot Audit** | Random · 2-3× per year | Anti-fraud · STL integrity · MLM compliance | DMO Tier 4 |
| **Customer Surprise Audit** | 1× per quarter (anonymous) | Mystery shopping · UX consistency | EHB Quality Team |

### What Each Audit Checks

**Quarterly EHB Internal Audit:**
- Revenue reconciliation: UBL settlement vs internal Wallet ledger
- Sub internal split adherence: Owner 40 · Sales 25 · Support 15 · Office 10 · Tax 10
- Performance KPIs vs Clause 7 minimums
- Field agent verification logs (sample 10%)
- DMO complaint resolution rate
- Marketing spend vs reimbursement
- Office + staff visit (physical) once per year

**Annual External CA Audit:**
- Books of account
- Tax filings (FBR + provincial)
- Pvt Ltd compliance
- Capital adequacy
- AML compliance
- Statutory dues

**DMO Spot Audit (random):**
- MLM red flag scan
- Recruitment-vs-transaction revenue ratio
- Field agent honesty (cross-check GPS + photos)
- Customer complaint trend
- Public reviews vs internal metrics consistency

---

## 4. CAPITAL ESCROW MECHANICS — UBL RESERVE TRUST

### Reserve Trust Account Structure

When EHB's franchise system goes live, a separate UBL sub-account will be opened:

```
Account 1 (Primary Operating):
  IBAN: PK34 UNIL 0109 0003 4515 5665 (existing)
  Use: Day-to-day operations · revenue collection · payroll

Account 2 (Reserve Trust):
  IBAN: TBD (to be opened Day 30 when first franchise applies)
  Use: Franchise capital escrow · refund reserve · buyback fund
  Signatories: Founder + CTO + UBL Branch Manager (3-party oversight)
  Withdrawal: Requires 2-of-3 signatures
  Audit: Monthly statement to franchisees · public summary quarterly
```

### Capital Flow per Franchise Application

```
DAY 0: Application submitted with PKR 5K non-refundable fee → Account 1

DAY 7-30: Application reviewed (PSS + AML + interview)

DAY +1 (if approved): Franchisee instructed to deposit capital
  → 60% to Account 1 (Operating) for HQ working capital
  → 30% to Account 2 (Reserve Trust) for escrow
  → 10% absorbed by HQ as onboarding cost

DAY +14: Capital confirmed · contract signed · franchisee dashboard activated

YEAR 1+: Franchisee operates · revenue split runs automatically

EXIT (clean):
  → 50-80% of escrowed 30% refunded to franchisee
  → Released within 30 days of contract termination
  → Audit-logged · DMO supervised

EXIT (cause):
  → 0% refund · all forfeit to Reserve
  → DMO Tier 6 must sign off
```

### Insurance Backstop

Reserve Trust must maintain minimum:
- PKR 500K base + (5% × number of active franchises × average capital)
- Phase 1 estimate: 3 Subs × PKR 500K = PKR 1.5M average capital × 5% = PKR 75K + PKR 500K base = **PKR 575K minimum**

If Reserve drops below minimum, DMO Tier 6 immediately:
1. Pauses any further refund distributions
2. Triggers founder council emergency review
3. May draw on insurance backstop (separate fund · PKR 1M held by external insurer)

### Quarterly Transparency Report

Published at ehb.app/transparency:
- Total Reserve Trust balance
- Number of active franchises by tier
- Total refunds paid YTD
- Insurance status
- Audit findings (sanitized)

This is the **anti-MLM credibility shield**: public transparency proves Reserve isn't being misused.

---

## FRANCHISE COMPLETION SCORECARD (UPDATED)

```
Tier structure              ████████████████████ 100%
Revenue splits              ████████████████████ 100%
Sub internal splits         ████████████████████ 100%
Capital requirements        ████████████████████ 100%
Territory rules             ████████████████████ 100%
Application form spec       ████████████████████ 100% ← fixed today
Contract template (24 clauses) ████████████████ 100% ← fixed today
Quarterly audit process     ████████████████████ 100% ← fixed today
Capital escrow with UBL     ████████████████████ 100% ← fixed today
Dashboards spec             ████████████████████ 100%
Anti-MLM compliance         ████████████████████ 100%
Transfer/exit clauses       ████████████████████ 100%
International tier (P3+)    ████████████████████ 100%
Cross-border revenue        ████████████████████ 100%
Edge cases                  ████████████████████ 100%

OVERALL:                    ████████████████████ 100% ✅ LOCKED
```

---

## DOCUMENT STATUS

- **Created:** 2026-05-13
- **Closes:** All gaps in FRANCHISE-MODEL-AUDIT-2026-05-13.md
- **Owner:** Founder · Country Head (Pakistan = founder for now)
- **Re-audit:** Quarterly
- **Companion:** FRANCHISE-MODEL-AUDIT-2026-05-13.md · all 11-franchise/ docs · BANKING-CANONICAL.md
