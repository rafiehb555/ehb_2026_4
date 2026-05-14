# AI Marketplace — User Type × Service Access Matrix

> **Status:** LOCKED v1.0 · 2026-05-03 (per FOUNDER-DECISIONS-2026-05-03 Q5)
> **Implementation:** `apps/web/lib/data/ai-access-matrix.ts` + `services/api/src/middleware/aiAccessControl.js`

---

## 🔑 Universal Rule

```
Low STL → limited AI
High STL → advanced AI
```

Access is determined by **two axes**: user type (role) AND STL level. Both must match for a service to be available.

---

## 📊 Full matrix (10 user types × 12 AI services)

Legend: ✅ free · 💎 paid only · 🔒 STL-locked · — not available

| AI Service | Buyer | Seller | Service Provider | Rider | Franchisee | Job Seeker | Employer | Inspector | DMO Officer | Founder |
|------------|:-----:|:------:|:----------------:|:-----:|:----------:|:----------:|:--------:|:---------:|:-----------:|:-------:|
| Industry Matcher | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅ |
| Service Matcher | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅ |
| Listing Quality Checker | ✅L1 | ✅L1 | ✅L1 | — | ✅L1 | — | ✅L1 | ✅L1 | ✅L1 | ✅ |
| Fraud Detector LITE | ✅L1 | ✅L3 | ✅L5 | ✅L2 | ✅L5 | — | ✅L3 | ✅advanced | ✅full | ✅ |
| Plagiarism Check | 🔒L3 | ✅L3 | ✅L5 | — | ✅L5 | ✅L3 | ✅L3 | ✅L7 | ✅L8 | ✅ |
| AI Diagnosis (WMS) | 🔒L4 | — | ✅L5 (WMS only) | — | — | — | — | — | — | ✅ |
| AI Lawyer (OLS) | 🔒L4 | — | ✅L5 (OLS only) | — | — | — | — | — | — | ✅ |
| AI Resume Builder | — | — | ✅L5 | — | ✅L5 | ✅L1 (3/mo free) | ✅L3 (Reviewer) | — | — | ✅ |
| AI Course Tutor | — | — | ✅L5 (HPS only) | — | — | 🔒L3 (premium) | — | — | — | ✅ |
| AI Cover Art | — | 🔒L3 | ✅L5 | — | — | — | — | — | — | ✅ |
| AI Master (audio) | — | 🔒L4 | ✅L5 | — | — | — | — | — | — | ✅ |
| Listing Copy Writer | — | ✅L3 | ✅L5 | — | ✅L5 | — | ✅L3 | — | — | ✅ |
| AI Business Advisor | — | ✅L3 | ✅L5 | — | ✅L5 (advanced) | — | ✅L3 | — | — | ✅ |
| Market Trend Analyzer | — | ✅L3 | ✅L5 | — | ✅L5 (advanced) | — | ✅L3 | ✅L7 | ✅L8 | ✅ |
| Daily Brief LIMITED | — | — | ✅L5 (1/day) | — | — | — | — | — | — | ✅ |
| Daily Brief FULL (Pro) | 💎 | 💎 | 💎 | 💎 | 💎 | 💎 | 💎 | ✅L7 | ✅L8 | ✅ |
| ROI Calculator | — | — | — | — | ✅L5 | — | ✅L3 | — | — | ✅ |
| Job Matcher | — | — | — | — | — | ✅L1 | ✅L3 | — | — | ✅ |
| Onboarding Coach | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅ |
| STL Coach | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅L1 | ✅ |
| Dispute Summariser | — | — | — | — | ✅DMO-lite (read-only) | — | — | ✅L7 | ✅L8 | ✅ |
| Up-Guard fraud admin | — | — | — | — | ✅DMO-lite (view) | — | — | ✅L7 | ✅L8 | ✅ |
| Bulk hiring AI | — | — | — | — | — | — | 💎 | — | — | ✅ |
| Founder Daily Brief | — | — | — | — | — | — | — | — | — | ✅ |

---

## 🎁 Free quota per user type

| User type | Free calls/day | Notes |
|-----------|---------------:|-------|
| Buyer (L1+) | 3 | universal floor |
| Seller (L3+) | 5 | extra 2 for Listing Copy Writer |
| Service Provider (L5+) | 5 + 1 Daily Brief | industry-specific module unlocked |
| Rider (L2+) | 3 | basic |
| Franchisee (L5+) | 10 | advanced + DMO-lite |
| Job Seeker (L1+) | 3 + 3 Resume Builder/mo | special Resume monthly cap |
| Employer (L3+) | 5 | hiring focus |
| Inspector (L7+) | unlimited | officer role |
| DMO Officer (L8+) | unlimited | officer role |
| Founder (L10) | unlimited | full access |

After free quota → upgrade prompt: Pro $0.20/call · Premium $50/mo · Enterprise $500/mo.

---

## 🛡 Access enforcement flow

```
User clicks "Try AI service X"
     ↓
1. Auth check        — logged in? (no → /signin?next=...)
     ↓ yes
2. Role check        — does this user type have access? (no → "not available for your role")
     ↓ yes
3. STL gate          — user STL ≥ minimum for this service? (no → "Reach Lx to unlock")
     ↓ yes
4. Quota check       — free calls remaining today? (no → upgrade prompt)
     ↓ yes
5. Industry filter   — for industry-specific (Diagnosis/Lawyer/Tutor): user's primary industry matches?
     ↓ yes
6. Execute call      — LLM → return result
     ↓
7. Decrement quota   — log in user.aiQuota.usedToday + metrics.aiCall(service, role, stl)
     ↓
8. Return result     — show in UI panel
```

---

## 📦 TypeScript schema

```ts
export type UserType =
  | 'buyer'
  | 'seller'
  | 'service_provider'
  | 'rider'
  | 'franchisee'
  | 'job_seeker'
  | 'employer'
  | 'inspector'
  | 'dmo_officer'
  | 'founder';

export type AiServiceKey =
  | 'industry_matcher'
  | 'service_matcher'
  | 'listing_quality'
  | 'fraud_detector_lite'
  | 'fraud_detector_full'
  | 'plagiarism'
  | 'diagnosis_wms'
  | 'lawyer_ols'
  | 'resume_builder'
  | 'course_tutor'
  | 'cover_art'
  | 'master_audio'
  | 'listing_copy'
  | 'business_advisor'
  | 'market_trend'
  | 'daily_brief_limited'
  | 'daily_brief_full'
  | 'roi_calculator'
  | 'job_matcher'
  | 'onboarding_coach'
  | 'stl_coach'
  | 'dispute_summariser'
  | 'fraud_admin'
  | 'bulk_hiring'
  | 'founder_brief';

export interface AccessRule {
  userType: UserType;
  service: AiServiceKey;
  minStl: number;          // 0 = not gated
  industryFilter?: string; // 'WMS' for diagnosis, 'OLS' for lawyer, 'HPS' for tutor
  paid?: boolean;          // true = always paid (Pro/Premium)
  notes?: string;
}

export interface QuotaRule {
  userType: UserType;
  freeCallsPerDay: number; // -1 = unlimited
  specialCaps?: { service: AiServiceKey; cap: number; period: 'day' | 'month' }[];
}
```

---

## 🔁 Update rule

When adding a new AI service or changing a rule:
1. Update this file (matrix table)
2. Update `apps/web/lib/data/ai-access-matrix.ts`
3. Update `services/api/src/middleware/aiAccessControl.js`
4. Update `AI-MARKETPLACE-UIUX.md §STL Gates`
5. Add changelog entry to `UIUX-AUTO-SAVE-PROTOCOL.md`

---

## Linked

- `0-index/FOUNDER-DECISIONS-2026-05-03.md Q5` — source of this matrix
- `15-ui-system/AI-MARKETPLACE-UIUX.md` — UI spec
- `4-flows/AI-MARKETPLACE-FLOW.md` — flow + gating logic
- `4-flows/EHB-USER-TYPES.md` — 10 user types definitions
- `apps/web/lib/data/ai-access-matrix.ts` — runtime data
- `services/api/src/middleware/aiAccessControl.js` — enforcement
