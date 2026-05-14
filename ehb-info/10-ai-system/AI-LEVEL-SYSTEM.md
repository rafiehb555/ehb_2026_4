# EHB AI Level System (Power Tier) — LOCKED

> **Status:** LOCKED v1.0 · 2026-05-03
> **Founder decision:** STL ≠ AI Level — separate but connected
> **Linked:** `0-index/FOUNDER-DECISIONS-2026-05-03.md` · `15-ui-system/AI-MARKETPLACE-USER-MATRIX.md` · `services/api/src/models/AiSubscription.js`

---

## 🔒 The Separation Rule (locked)

```
STL  = trust score  (identity + skill + behavior · earned)
AI L = power level  (subscription + features · purchased)
```

These are TWO independent dimensions. They were almost merged. Founder explicitly decided:

> "AI packages ko STL levels ke sath direct tie karna galat hoga.
> STL = trust system. AI packages = usage power.
> Agar dono mix kar diye to system confuse ho jayega."

**Both are checked on every AI call.** Final access = `AI Level allows feature` AND `STL Level meets trust gate`.

---

## 📊 11 AI Levels (L0–L10)

| AI Level | Name | Price (USD/mo) | Daily quota | Modules | Modes | Speed |
|---------:|------|---------------:|------------:|---------|-------|-------|
| **L0** | Free | $0 | 3 | basic chat + matchers + STL coach | assistant | normal |
| **L1** | Starter | $10 | 10 | + listing tools, plagiarism | assistant | normal |
| **L2** | Basic | $20 | 25 | + cover art, copy writer | assistant | normal |
| **L3** | Standard | $30 | 50 | + multi-industry matcher | assistant | normal |
| **L4** | Advanced | $50 | 100 | + diagnosis, lawyer (industry-gated) | assistant | priority |
| **L5** | Pro | $80 | 250 | + business advisor, market trend, all modules | assistant | priority |
| **L6** | Expert | $120 | 500 | + deep analysis, daily brief | assistant | fast |
| **L7** | Elite | $200 | 1,000 | + agent mode (multi-step plans) | assistant + agent | fast |
| **L8** | Master | $300 | 2,500 | + multi-agent (parallel tasks) | assistant + agent | fast |
| **L9** | Ultra | $500 | unlimited | + priority queue, custom prompts | assistant + agent + robot | priority |
| **L10** | God Mode | $1,000+ | unlimited | + full system, custom fine-tuned models, API access | all + custom | fastest |

> **Yearly discount:** −20% if billed annually.
> **EHBGC payment:** all plans accept EHBGC (1 EHBGC ≈ $1 demo).

---

## 🎁 Free Trial (locked)

```
First-time user → 15-day L10 (God Mode) trial
After trial → auto-revert to L0 (Free) unless they upgrade
```

**Conversion target:** 5% of trial users → paying L1+ plan.

**Implementation:**
- `User.aiSubscription.trialStart` set on first AI call
- After 15 days, level auto-resets to L0
- Notifications at: Day 7 (halfway), Day 13 (2 days left), Day 15 (expired)

---

## 🤝 Combined Access Logic (AI Level + STL)

```js
function checkAccess(user, service) {
  // Step 1: Does this AI Level include the service?
  if (user.aiLevel < service.requiredAiLevel) {
    return { allowed: false, reason: 'upgrade_plan', upgrade: '/ai-subscription' };
  }

  // Step 2: Does the user's STL meet the trust gate?
  if (user.stlLevel < service.requiredStl) {
    return { allowed: false, reason: 'low_trust', boost: '/dmo/stl' };
  }

  // Step 3: Industry filter (Diagnosis = WMS only, Lawyer = OLS only)
  if (service.industryFilter && user.industry !== service.industryFilter) {
    return { allowed: false, reason: 'wrong_industry' };
  }

  // Step 4: Daily quota
  if (user.aiUsage.usedToday >= getQuotaForLevel(user.aiLevel)) {
    return { allowed: false, reason: 'quota_exhausted', upgrade: '/ai-subscription' };
  }

  return { allowed: true };
}
```

### Decision matrix examples

| User AI Level | User STL | Trying to use | Result |
|--------------:|---------:|---------------|--------|
| L8 (Master) | L2 | AI Diagnosis (needs STL L4) | **Denied** — low trust warning |
| L2 (Basic) | L8 | Multi-agent task (needs AI L8) | **Denied** — upgrade plan |
| L4 (Advanced) | L4 | AI Diagnosis | **Allowed** |
| L0 (Free) | L1 | Industry Matcher | **Allowed** — basic free |
| L10 (God Mode) | L1 | Daily Brief | **Allowed** — God Mode bypasses everything except sanctions |

---

## 🎯 Module → AI Level requirement (locked)

| AI Service | Min AI Level | Notes |
|-----------|-------------:|-------|
| Industry Matcher · Service Matcher · STL Coach · Onboarding Coach | L0 | universal free |
| Listing Quality · Fraud Detector LITE · Plagiarism | L1 | starter |
| Cover Art · Listing Copy · Master Audio | L2 | basic creative |
| Multi-industry Matcher · Resume Builder · Job Matcher | L3 | standard |
| AI Diagnosis (WMS) · AI Lawyer (OLS) · ROI Calculator | L4 | advanced (industry-gated) |
| Business Advisor · Market Trend · Course Tutor | L5 | pro |
| Daily Brief · Cross-industry insights | L6 | expert |
| Agent mode tasks (e.g., "hire 5 candidates") | L7 | elite |
| Multi-agent parallel tasks | L8 | master |
| Priority queue · custom prompts | L9 | ultra |
| Fine-tuned models · API access | L10 | god mode |

> Source matrix: `ehb-info/15-ui-system/AI-MARKETPLACE-USER-MATRIX.md` updated with `requiredAiLevel` column.

---

## 📦 6. Multi-AI Box System (transparency)

Per founder spec — every AI response shows 4 boxes:

| Box | Color | Shows |
|-----|-------|-------|
| 🟢 **Source** | green | "Data from: WMS + FIN" — which industries' data fed the answer |
| 🔵 **Service** | blue | "Services used: diagnosis + finance risk" |
| 🟡 **STL** | amber | "Data level: STL 8 verified" — trust tier of data sources |
| 🔴 **Data Type** | red | "Type: Verified + AI generated" |

### Type values
- `verified` — sourced from EHB-verified provider/database
- `ai_generated` — pure LLM output
- `hybrid` — mix of both

User clearly knows: **what AI said + where it came from + how trustworthy**.

---

## 🎓 Education AI special layout

`/ai-marketplace/tutor` and `/learn/<book>` use 2-column layout:

```
┌──────────────────┬──────────────────┐
│ 📖 Book content  │ 🤖 AI Summary    │
│  (left side)     │  (right side)    │
│                  │ - Key points     │
│  paginated       │ - Examples       │
│  reader          │ - Practice MCQs  │
│                  │ - Weak-area drill│
└──────────────────┴──────────────────┘
```

Features:
1. **Smart Summary** — book ka nichor + key points
2. **Deep Understanding** — examples + real-life use
3. **Exam Mode** — MCQs + auto grading
4. **Pass-Guarantee Logic** — AI detects weak areas, generates targeted practice

---

## 💾 Database Schema

### `User.aiSubscription`
```js
{
  aiLevel: 0,              // 0-10
  planName: 'Free',
  startDate: Date,
  endDate: Date,           // null for ongoing
  trialActive: false,
  trialStart: Date,
  trialEnd: Date,
  paidUntil: Date,
  paymentMethod: 'wallet' | 'stripe' | 'jazzcash',
  amountPaid: 0,
  currency: 'USD',
  autoRenew: true,
}
```

### `User.aiUsage` (daily counters)
```js
{
  date: '2026-05-03',
  usedToday: 0,
  serviceDaily: { fraud_detector_lite: 1, ... },
  monthly: { 'resume_builder:2026-05': 2, ... },
}
```

### Collection `ai_subscription_history`
```js
{
  userId, fromLevel, toLevel, action: 'upgrade' | 'downgrade' | 'trial_start' | 'trial_end' | 'cancel',
  amount, currency, paymentMethod, txnId, createdAt
}
```

---

## 🔁 Update rule

When changing pricing, levels, quota, or trial:
1. Update this file (the canonical)
2. Update `services/api/src/models/AiSubscription.js`
3. Update `services/api/src/services/aiSubscriptionService.js`
4. Update `services/api/src/middleware/aiAccessControl.js` — check `user.aiLevel`
5. Update `apps/web/lib/data/ai-subscription-plans.ts`
6. Update `15-ui-system/AI-MARKETPLACE-USER-MATRIX.md` (add AI Level column)
7. Add changelog to `UIUX-AUTO-SAVE-PROTOCOL.md`

---

## ⚠️ Critical rule

> **STL bina AI = useless** — without trust, AI output isn't credible
> **AI bina STL = dangerous** — pure trust without intelligence is paralysis

Both must work together. Always check both gates.

---

## Linked

- `0-index/FOUNDER-DECISIONS-2026-05-03.md` — parent decisions
- `15-ui-system/AI-MARKETPLACE-USER-MATRIX.md` — services × AI Level × STL × user type
- `10-ai-system/AI-ARCHITECTURE-PREMIUM.md` — Core + Modules + Hub
- `services/api/src/models/AiSubscription.js` — Mongoose schema
- `services/api/src/services/aiSubscriptionService.js` — business logic
- `services/api/src/routes/aiSubscription.js` — REST endpoints
- `services/api/src/middleware/aiAccessControl.js` — gate enforcement (both levels)
- `apps/web/lib/data/ai-subscription-plans.ts` — runtime data
- `apps/web/components/ai/ai-plan-picker.tsx` — upgrade UI
