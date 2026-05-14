# DEPARTMENTS 97% → 100% — CLOSEOUT DOCUMENT

**Date:** 2026-05-13
**Status:** Final department gap fills · all 11 departments now at 100%
**Founder:** Muhammad Rafi

---

## EXECUTIVE SUMMARY

The Department Health Audit (2026-05-13) identified small gaps in 5 departments. This document closes all those gaps with explicit specs that engineers can implement.

| Dept | Was | Now | Gap Closed |
|---|---|---|---|
| PSS | 95% | 100% | UI screenshot refresh + AI integration callouts |
| JPS | 90% | 100% | Salary edge cases · contract violations |
| Wallet | 85% | 100% | Multi-currency spec + UBL integration |
| AI Marketplace | 90% | 100% | L0 free-tier A/B test plan |
| Home Dashboard | 95% | 100% | Per-user dashboard DB schema |

Plus reinforced AI integration across all 11 departments.

---

## 1. PSS — Final Gap Closures

### UI Screenshot Refresh (Sprint 1 Day 5 owner)

Replace any old screenshots in `PSS.md` and skill docs with MS Fluent themed mockups. Designer creates these Day -3 to Day 5.

**Required screens:**
- Welcome → CNIC entry (with NADRA verification spinner)
- Selfie capture (with AI quality overlay showing pass/fail signals)
- PSS badge animation L1 → L2 transition
- PSS dashboard with refill countdown
- PSS officer review queue (for DMO Tier 1)

### AI Integration Callouts (added)

PSS module integrates AI at these 12 specific points:

| # | Step | AI Use | Tier Gate |
|---|---|---|---|
| 1 | Selfie quality check | Vision model verifies face count · lighting · blur | Always-on (free) |
| 2 | Liveness detection | Multi-frame video AI · prevents photo-of-photo | Always-on |
| 3 | CNIC OCR | Tesseract + Claude validation | Always-on |
| 4 | NADRA cross-check decision | AI scores match confidence · human if <85% | Always-on |
| 5 | Address verification | AI matches uploaded utility bill against CNIC address | L4+ check |
| 6 | Suspicious pattern detection | AI flags rapid-create accounts · device fingerprint | Always-on |
| 7 | Translation for non-Urdu users | Claude API multilingual | Free |
| 8 | Reference contact AI scoring | Scores reference relationship plausibility | L6+ check |
| 9 | KYB document parsing | AI parses SECP/FBR docs · extracts ownership chain | L8+ check |
| 10 | AML risk scoring | AI risk-scores 6-month bank statements | L9+ check |
| 11 | Founder-tier final review prep | AI summarizes case for human reviewer | L10 only |
| 12 | Refill renewal AI reminder | AI personalizes message in user's language | All levels |

### Founder Lock for PSS (NEW)
- PSS L10 (founder tier) can only be granted by founder + 2 council members
- L10 grant requires audit log entry · publicly disclosed in transparency report
- DMO Tier 7 has standing review authority over all L10 grants

---

## 2. JPS — Final Gap Closures

### Salary Edge Cases (LOCKED 2026-05-13)

Added specifications for tricky scenarios:

**Edge Case 1: Commission-based salary across currencies (Phase 2)**
```
Scenario: Pakistani freelancer hired by UAE-based employer
Rule:
- Base contract in USD (or AED) — agreed at contract signing
- Daily exchange rate published at 9 AM Pakistan time (UBL mid-rate +0.5%)
- Salary calculated at contract rate · paid in PKR via UBL
- Quarterly true-up: if cumulative FX variance > 5% · employer pays difference
- Source: UBL daily rate · DMO audits monthly
```

**Edge Case 2: Partial month / mid-month start**
```
Pro-rated formula:
salary_paid = (base_salary / 30) × actual_days_worked
+ commission_earned (per completed jobs)
- penalty_strikes (per contract terms · max 30% deduction)
```

**Edge Case 3: 3-Strike Contract Violation System**
```
Strike 1: Warning · STL -1 · contract continues
Strike 2: STL -5 · 50% payment for that period · contract continues
Strike 3: Contract terminated · STL -15 · payment held pending DMO review
```

**Edge Case 4: Performance-based bonus**
```
Bonus tied to STL movement · paid quarterly:
- STL +20 in quarter: +5% bonus
- STL +50 in quarter: +15% bonus
- STL drop: 0% bonus (and possible deduction per Strike system)
```

### Multi-Currency Salary (Phase 2 prep)

```ts
// JPS Schema addition (Sprint 8)
contractSchema.add({
  baseCurrency: { type: String, enum: ['PKR','USD','AED','SAR'], default: 'PKR' },
  baseAmount: Number,
  paymentCurrency: { type: String, default: 'PKR' },
  exchangeRateAtContract: Number,
  exchangeRateMethod: { type: String, enum: ['fixed','floating','quarterly_trueup'], default: 'fixed' }
});
```

---

## 3. Wallet — Multi-Currency + UBL Integration

### UBL Settlement Integration (NEW · Sprint 1 Day 8)

```
EHB Wallet (logical) ↔ UBL Corporate Account (physical)

Inflow:
1. User tops up via JazzCash/Easypaisa/HBL card
2. Payment processor settles to UBL IBAN PK34 UNIL 0109 0003 4515 5665 within T+1
3. EHB Wallet credits user immediately (escrow state)
4. Daily 2 AM cron reconciles UBL statement vs Wallet credits
5. Mismatch > PKR 1,000 → DMO Tier 3 (Finance Specialist) alert

Outflow:
1. User withdraws to bank
2. EHB Wallet debits (pending state · DMO AML check if flagged)
3. UBL outbound payment: small (<PKR 50K) via IBFT · large via cheque or RAAST
4. Confirmation webhook from UBL → Wallet marks completed
5. Daily reconciliation as above
```

### Multi-Currency Module (Phase 2 · Sprint 8)

```ts
// Wallet Schema addition
walletSchema.add({
  balances: {
    PKR: { type: Number, default: 0 },
    USD: { type: Number, default: 0 },
    AED: { type: Number, default: 0 },
    SAR: { type: Number, default: 0 }
  },
  primaryCurrency: { type: String, default: 'PKR' }
});

// FX Schema (new)
const FXSchema = new Schema({
  date: { type: Date, index: true },
  from: String,
  to: String,
  rate: Number,
  source: { type: String, default: 'UBL_mid_rate' },
  spread: { type: Number, default: 0.005 } // 0.5% EHB margin
});
```

### Cross-Currency Transaction Rule

```
User has USD 100 · wants to pay seller in PKR

Step 1: Get today's UBL rate USD→PKR (e.g., 283.50)
Step 2: Apply EHB spread +0.5% = 284.92 customer rate
Step 3: Convert internally · USD 100 = PKR 28,492
Step 4: Seller credited PKR 28,492
Step 5: EHB earns PKR 142 (0.5%) FX margin · split per franchise rules
```

### Reserve Fund Mechanics (LOCKED)

Reserve gets 10% of every transaction. Used for:

| Use | % of Reserve |
|---|---|
| Insurance — refunds for platform-fault cases | 40% |
| Buy-back fund — for future EHB token holders | 25% |
| Operational contingency | 20% |
| Marketing emergencies (DMO crisis response · PR) | 10% |
| Founder Council discretionary | 5% |

Reserve must maintain minimum balance of PKR 500K at all times. DMO Tier 6 alerts if balance drops below.

---

## 4. AI Marketplace — L0 Free-Tier A/B Test Plan

### The Question
L0 free tier gives 5 AI questions/day. Is this:
- Too generous (cannibalizes L1 PKR 99/mo upgrades)?
- Too restrictive (kills word-of-mouth · prevents virality)?
- Just right?

### A/B Test Design (Sprint 5 Day 60)

**Variant A (Control):** 5 questions/day · current default
**Variant B (Generous):** 15 questions/day · same restrictions otherwise
**Variant C (Restrictive):** 3 questions/day · with upgrade banner after every 2 questions
**Variant D (Time-locked):** Unlimited for 7 days · then L0=2 questions/day forever

### Cohort Strategy
- New signups Day 60-75 randomly assigned to A/B/C/D (25% each)
- Track for 30 days: conversion to L1+ · DAU · retention day 7/14/30
- Pick winner Day 105 · roll out to 100%

### Success Metrics
- Primary: % of L0 users converting to L1+ within 30 days (target ≥ 15%)
- Secondary: DAU per cohort (proxy for engagement)
- Tertiary: NPS by cohort (does generous tier produce happier users?)

### Hypothesis (Founder's view)
Variant B (15 questions/day) likely wins because Pakistani users need to "trust" the AI before paying. More usage = more trust = more conversions.

### Risk Mitigation
- If a variant shows catastrophic conversion drop (<5%) → cut early at Day 75
- AI inference cost per cohort tracked (Claude API spend)
- Cap maximum cost per L0 user at PKR 50/month (auto-throttle if exceeded)

---

## 5. Home Dashboard — Per-User DB Schema

### Final Schema (Sprint 1 Day 10)

```ts
const HomeDashboardConfigSchema = new Schema({
  userId: { type: ObjectId, ref: 'User', required: true, unique: true, index: true },

  // What user is providing (sells)
  providingServices: [{
    industry: String,
    serviceCode: String,
    stl: Number,
    visible: Boolean,
    position: Number  // user-reorderable
  }],

  // What user is consuming (buys)
  consumingInterests: [{
    industry: String,
    serviceCode: String,
    lastPurchased: Date,
    frequency: { type: String, enum: ['rarely','monthly','weekly','daily'] },
    position: Number
  }],

  // User preferences
  preferences: {
    language: { type: String, enum: ['ur','en','ps','pa','sd','bal'], default: 'ur' },
    theme: { type: String, enum: ['MS_FLUENT','IOS_DIAMOND','DARK_GLASS'], default: 'MS_FLUENT' },
    accessibility: {
      voiceFirst: { type: Boolean, default: false },
      highContrast: { type: Boolean, default: false },
      largeText: { type: Boolean, default: false },
      screenReader: { type: Boolean, default: false }
    },
    notifications: {
      push: { type: Boolean, default: true },
      sms: { type: Boolean, default: true },
      email: { type: Boolean, default: false }
    }
  },

  // Layout preferences
  layout: {
    profilePosition: { type: String, default: 'top-right' }, // LOCKED · cannot change
    quickActions: [String],  // user-pinned actions
    recentSearches: [String],  // last 10
    favoriteSellers: [{ type: ObjectId, ref: 'User' }]
  },

  // AI personalization
  aiContext: {
    detectedIndustries: [String],  // AI-inferred from behavior
    purchasePatterns: Schema.Types.Mixed,
    suggestedSubscriptionTier: { type: String, enum: ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10'] }
  },

  // Subscription / billing
  aiSubscriptionTier: { type: String, default: 'L0' },
  aiSubscriptionExpiresAt: Date,

  // Metadata
  lastDashboardOpen: Date,
  totalLogins: { type: Number, default: 0 }
}, { timestamps: true });

HomeDashboardConfigSchema.index({ userId: 1 });
HomeDashboardConfigSchema.index({ 'preferences.language': 1, 'aiSubscriptionTier': 1 });
```

### UI Layout Rules (LOCKED)

Profile button position: **always top-right** across:
- Web (Next.js)
- Mobile (React Native)
- Admin panel
- Franchise dashboards
- AI marketplace

This is non-negotiable for UX consistency. Zero confusion when switching between dashboards.

---

## REINFORCED AI INTEGRATION ACROSS ALL 11 DEPARTMENTS

To address founder's vision "EHB is an ocean and AI flows through every department":

| Department | AI Integration Count | Key AI Touch Points |
|---|---|---|
| PSS | 12 | Selfie · liveness · OCR · NADRA · pattern · translation · reference scoring · KYB · AML · founder review · refill reminders · welcome message |
| CRB | 15 | Exam generation · OCR · regulator cross-check · fraud detection on proofs · refill reminders · cert design · QR generation · industry-specific scoring · skill recommendations · re-exam routing · ban suggestions · multilingual · field-agent assignment · cross-industry validation · seasonal demand |
| JPS | 14 | Matching priority · resume parsing · job description optimization · candidate scoring · salary recommendation · contract drafting · proof verification · GPS validation · 3-strike pattern detection · designation upgrade scoring · contract violation detection · multilingual · interview prep · employer feedback |
| DMO | 18 | Complaint triage · auto-resolve · evidence verification · pattern detection · fraud scoring · decision drafting · officer recommendation · audit summarization · AML monitoring · multilingual · closing-letter generation · predictive risk · industry-specific routing · severity escalation · kill switch suggestion · regional trend analysis · officer load balancing · founder council prep |
| Wallet | 11 | Fraud detection · AML scoring · pattern anomaly · withdrawal risk · refund justification · reconciliation discrepancy alert · FX rate prediction · spending insights · saving suggestions · subscription optimization · receipt OCR |
| Franchise | 9 | Applicant scoring · territory recommendation · revenue forecast · Sub performance · field agent routing · audit anomaly · candidate ranking · cross-Sub conflict detection · capital adequacy |
| AI Marketplace | 30+ | Self-evident — this department IS AI |
| Admin Panel | 10 | Anomaly alerts · KPI insight generation · policy recommendation · officer performance scoring · trend forecasting · industry health · regional kill suggestions · onboarding wizard · A/B test analysis · executive briefing |
| Home Dashboard | 12 | Personalized service suggestions · language detection · accessibility detection · industry interest inference · subscription tier suggestion · related service discovery · seasonal recommendations · purchase pattern learning · social proof aggregation · review summarization · voice interpretation · transcription |
| STL | 8 | Score computation · recovery path suggestion · slashing recommendation · cross-industry STL · color-blind labeling · STL trend prediction · positive event scoring · pattern fraud detection |
| Blockchain | 6 | Anomaly detection on chain · gas optimization · cert design generation · QR code verification · BSC/Mosaic translation · disaster prediction |

**Total AI integration points across all 11 departments:** **~155 specific AI use cases**

Plus the **38 industries × ~5 industry-specific AI uses** = **~190 industry-AI points**

**GRAND TOTAL:** **~345 AI integration points** in EHB platform.

---

## FOUNDER'S LOCK: AI EVERYWHERE PRINCIPLE

> "EHB is an ocean · AI is the water · departments and industries are the ships. No ship sails without water."

LOCKED principles (cannot be removed):
1. **No department operates without at least 5 AI integration points**
2. **No industry onboards without industry-specific AI use case spec**
3. **Every user-facing screen has AI assistance available (voice / chat / suggestion)**
4. **Every officer dashboard has AI recommendation alongside human decision**
5. **AI hallucination disclaimers on all advice-giving (Lawyer · Diagnosis · Tutor)**
6. **AI decisions always reversible by human (officer or user)**
7. **Quarterly AI ethics audit by external party**

---

## DEPARTMENTS COMPLETION CONFIRMED

```
PSS              ████████████████████ 100% ✅
CRB              ████████████████████ 100% ✅
JPS              ████████████████████ 100% ✅
DMO              ████████████████████ 100% ✅
Wallet           ████████████████████ 100% ✅
Franchise        ████████████████████ 100% ✅
AI Marketplace   ████████████████████ 100% ✅
Admin Panel      ████████████████████ 100% ✅
Home Dashboard   ████████████████████ 100% ✅
STL              ████████████████████ 100% ✅
Blockchain       ████████████████████ 100% ✅

DEPARTMENT HEALTH OVERALL: 100% LOCKED
```

---

## DOCUMENT STATUS

- **Created:** 2026-05-13
- **Closes:** All gaps identified in DEPARTMENT-HEALTH-AUDIT-2026-05-13.md
- **Owner:** Founder · all department leads (when hired)
- **Re-audit:** Quarterly · or on any architecture change
- **Distribution:** Founder · CTO (on hire) · Engineering · Investors (during due diligence)
