# Founder Decisions — Lock 2026-05-03

> **Founder:** Muhammad Rafi
> **Status:** LOCKED — canonical reference
> **Build start authorization:** Yes

This file captures 6 final founder decisions made on 2026-05-03 to unblock AI Marketplace + Service Provider build. Any future agent must treat these as locked unless founder issues a new override.

---

## Q1 — CRB Refill System

**Decision:** **Anniversary-based**

```
Pass date → 6 months → refill required
```

**Rationale:** Fair · per-user cycle · scalable.

**Impact files:**
- `ehb-info/3-departments/CRB.md §10.1` — set refill = anniversary 6mo
- `services/api/src/services/crbService.js` — refill scheduler reads `lastPassDate + 6mo`
- `apps/web/components/crb/RefillReminder.tsx` — countdown widget shows days-to-refill

---

## Q2 — Service → Franchise Routing

**Decision:** **Hybrid model**

```
Primary: industry-specialized franchise
Fallback: nearest geography-based franchise
```

**Example:** Doctor → WMS-specialized Sub L8+ franchise; if none in city, fallback to nearest Sub regardless of specialty (with industry consultant overlay).

**Impact files:**
- `ehb-info/11-franchise/FRANCHISE-VERIFICATION.md §9` — add hybrid routing
- `services/api/src/services/franchiseRouter.js` — implement two-tier match: `(industry & geo) → (geo only with consultant)`
- `apps/web/app/crb/verify-physical/page.tsx` — show primary + fallback options

---

## Q3 — Remote Practical

**Decision:** **Allowed with strict monitoring**

**Required for remote practical:**
- Camera ON throughout session
- Screen-share active
- Recording mandatory (stored on EHB)
- Franchise observer assigned + actively watches at least 30% of session
- GPS-fenced location (must match registered address)

**Impact files:**
- `ehb-info/3-departments/CRB.md §9.3 (new)` — remote practical rules
- `apps/web/app/crb/verify-physical/remote/page.tsx` — webcam + screen-share + recording UI
- `services/api/src/services/practicalSessionService.js` — session recording + observer assignment

---

## Q4 — Service Provider Wallet Lock (Dynamic)

**Decision:** **Dynamic lock by industry risk class**

| Industry risk class | Industries (examples) | Extra lock |
|---------------------|------------------------|-----------:|
| Low risk | Education (HPS), local services (LDS), Lifestyle | **0** EHBGC extra |
| Medium risk | Skills (HPS), Marketplace (GSM), Tech (ITS) | **+200** EHBGC |
| High risk | Medical (WMS), Legal (OLS), Finance (FIN) | **+500** EHBGC |

Total lock = `PSS L5 base (500) + industry extra`.

| Final Service Provider lock | Industries | Total EHBGC |
|---|---|---:|
| Low | LDS, HPS-basic, Lifestyle | 500 |
| Medium | GSM, ITS, HPS-advanced | 700 |
| High | WMS, OLS, FIN | 1,000 |

**Impact files:**
- `ehb-info/4-flows/SERVICE-PROVIDER-ONBOARDING.md §9` — replace flat 500 with dynamic table
- `services/api/src/services/walletService.js` — add `getRequiredLock(userId, industryCode)` function
- `apps/web/components/wallet/LockRequirement.tsx` — show user their dynamic lock

---

## Q5 — AI Marketplace Access Matrix (per user type)

**Decision:** **APPROVED with 3 tweaks**

### Final matrix (locked)

| User type | Always free | STL-gated | Notes |
|-----------|-------------|-----------|-------|
| Buyer L1+ | Industry Matcher · Service Matcher · Listing Quality · **Fraud Detector LITE** | Plagiarism (L3) · AI Diagnosis (L4) | Fraud LITE = basic risk yes/no, no detailed analysis |
| Seller L3+ | Buyer pack + AI Business Advisor + Listing Copy Writer | AI Cover Art (L3) · AI Master audio (L4) | Standard sell tools |
| Service Provider L5+ | Seller pack + AI Lawyer/Diagnosis/Tutor (their industry) + **Daily Brief LIMITED** | Pro Daily Brief (full) | Limited Daily Brief = 1 call/day; Pro = unlimited |
| Rider L2+ | Service Matcher (find local jobs) + STL Coach | — | Lean tools |
| Franchisee L5+ | Business Advisor (advanced) + Market Trend + ROI Calculator + **DMO-LITE tools** | Full DMO admin (officer only) | DMO-LITE = view fraud flags + dispute summaries (read-only) |
| Job Seeker L1+ | AI Resume Builder (3/mo free) + Job Matcher + Onboarding Coach | Premium courses (HPS L3+) | |
| Employer L3+ | Resume Reviewer + Hiring Analytics + Job Matcher | Bulk hiring AI (Pro) | |
| Inspector L7+ | Fraud Detector (advanced) + Dispute Summariser + Trend Analytics | — | |
| DMO Officer L8+ | All officer tools (Dispute Summariser · Fraud admin · Up-Guard) | — | |
| Founder L10 | Daily Brief (full) + all admin AI | — | |

### Universal rule
```
Low STL → limited AI
High STL → advanced AI
```

**3 tweaks vs my draft (now applied above):**
1. ✅ Buyer gets Fraud Detector **LITE** version
2. ✅ Service Provider gets Daily Brief **LIMITED** (1/day) free
3. ✅ Franchise gets **DMO-LITE** (read-only fraud + disputes) — not full DMO

**Impact files:**
- `ehb-info/15-ui-system/AI-MARKETPLACE-UIUX.md §STL Gates` — replace single-axis STL gate with two-axis (user type × STL)
- `apps/web/lib/data/ai-access-matrix.ts` (new) — runtime matrix
- `services/api/src/middleware/aiAccessControl.js` (new) — enforce on every AI call

---

## Q6 — AI Marketplace Display Strategy

**Decision:** **Mixed system — services + people + tools**

```
AI Marketplace = Google + Fiverr + ChatGPT combined
```

### UI structure (locked)

| Section | What shows |
|---------|------------|
| Hero (chat input) | conversational AI · "Ask anything" |
| **AI Tools** | services (LLM features) · 12 tiles |
| **Trending Providers** | people · top L5+ service providers in user's area |
| **Top Services** | listings · best-selling marketplace services |
| **AI Results** | dynamic panel · live response to user query |

**Impact files:**
- `ehb-info/15-ui-system/AI-MARKETPLACE-UIUX.md §Layout` — replace 5-section structure with 5 new sections (above)
- `apps/web/app/ai-marketplace/page.tsx` — restructure to 5 sections
- `apps/web/components/ai-marketplace/TrendingProvidersRow.tsx` (new)
- `apps/web/components/ai-marketplace/TopServicesRow.tsx` (new)

---

## Build priority (locked order)

| Step | Task | Owner | Status |
|------|------|-------|--------|
| 1 | Add `ai` intent rule + fix routing | Backend (ai.route.js) | start now |
| 2 | Build service detail page (`[service]/page.tsx`) | Frontend | start now |
| 3 | Quota system (3/day free, daily reset) | Backend (middleware + model) | next |
| 4 | Access control (STL × user-type matrix) | Backend (middleware) | next |
| 5 | Floating AI widget (global) | Frontend (layout.tsx) | next |
| 6 | 5 AI module endpoints (Lawyer, Diagnosis, Resume, Tutor, Business Advisor) | Backend (services/ai) | next |

### Extra rule
> Har page pe AI button hona chahiye.

Global flow: `User → AI button → AI chat → intent detect → route → service`.

---

## Build phases (P5 → P10) — roadmap reference only

These are post-MVP roadmap goals (do NOT execute today; build them after Steps 1-6 done):

| Phase | Goal | Geographic scope |
|-------|------|------------------|
| P5 | UI/UX + Monetization + Launch readiness | Pakistan beta |
| P6 | Soft launch · 100 users · first revenue | Pakistan |
| P7 | Scale + optimize · 100 → 10K users · $100 → $10K | Pakistan |
| P8 | Middle East · UAE + KSA launch | UAE, KSA |
| P9 | Global expansion · USA, UK, EU, Canada | Global |
| Master | $1B trajectory · revenue model · funding stages | Global |

Detailed P5–P10 plan stored in `ehb-info/2-phases/EHB-PHASE-5-LAUNCH-READY.md` (to create when building each phase).

---

## Acceptance — what "done" means today

After Steps 1-6 complete:
- [ ] User typing "use AI to find doctor" routes correctly to `/ai-marketplace`
- [ ] Service detail page accepts query, calls LLM, shows result
- [ ] Quota enforces 3/day free; 4th call shows upgrade prompt
- [ ] Each user type sees only the AI services they're entitled to per matrix
- [ ] Floating AI button visible on every page (bottom-right, 56px)
- [ ] AI Lawyer, Diagnosis, Resume, Tutor, Business Advisor all return JSON responses

---

## Linked

- `ehb-info/4-flows/SERVICE-PROVIDER-ONBOARDING.md` — 8-step flow + 4 answered questions
- `ehb-info/15-ui-system/AI-MARKETPLACE-UIUX.md` — UI spec (to update with Q6 changes)
- `ehb-info/15-ui-system/AI-MARKETPLACE-USER-MATRIX.md` (new) — Q5 matrix
- `ehb-info/3-departments/AI.md` — AI department + 6 modules
- `ehb-info/15-ui-system/UIUX-AUTO-SAVE-PROTOCOL.md` — change-management
