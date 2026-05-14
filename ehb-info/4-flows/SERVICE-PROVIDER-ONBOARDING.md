# Service Provider Onboarding — Canonical 8-Step Flow

> **Status:** LOCKED v1.0 · 2026-05-02
> **Owner:** JPS + PSS + CRB + Franchise + DMO + GoSellr (split)
> **Total time:** ~4–6 weeks (registration → live on marketplace)
> **Linked:** `USER-FLOWS-COMPLETE.md`, `EHB-USER-TYPES.md`, `STL-LADDER-COMPONENT.md`

---

## 🎯 Definition

A **Service Provider** is a verified professional (doctor, lawyer, CA, plumber, tutor, consultant, etc.) who delivers services through EHB. They MUST go through all 8 steps below to appear on marketplace with an EHB STL badge.

This flow is distinct from a **Buyer** (no PSS L4+ needed) and a **Seller** of products (CRB exam optional). Service providers ALWAYS need: PSS L5 + CRB exam + practical + DMO calc.

---

## 📋 8-Step Flow (canonical sequence)

| # | Step | Owner | Output | User unlock | Page |
|---|------|-------|--------|-------------|------|
| 1 | Register | JPS | Account created | PSS L1 → L2 | `/signup` |
| 2 | PSS Verify | PSS | Identity verified | PSS L3 → L4 | `/profile/verify` |
| 3 | JPS Profile | JPS | Service Provider role | profile live (locked listings) | `/profile/upgrade-to-seller` |
| 4 | CRB Exam | CRB | Skills certified | CRB L4 | `/crb/exams/<industry>` |
| 5 | Physical Verification | CRB + Franchise | On-ground proof | CRB L5–L6 | `/crb/verify-physical` |
| 6 | PSS L5 Unlock | PSS | Address confirmed | wallet + bank linked | auto · email + dashboard |
| 7 | DMO STL Calc | DMO | Composite trust score | EHB STL L5 ADVANCED | `/dmo/stl` |
| 8 | Go Live | GoSellr | Listings active | Verified Pro badge · accept orders | `/industries/<code>/my-services` |

---

## 🧭 Step-by-Step Detail

### Step 1 — Register
- **Page:** `/signup`
- **Owner:** JPS (account model)
- **Time:** 30 sec
- **User sees:** Email · password · phone · OTP modal · T&Cs checkbox · "Create account" CTA
- **System:**
  - JPS: creates User record (`role: 'user'`)
  - PSS: auto-assigns L1 (email confirmed) → L2 (OTP confirmed)
- **After:** Welcome screen → "Verify identity in 5 minutes to unlock platform" + progress bar 1/8

### Step 2 — PSS Verify
- **Page:** `/profile/verify` (multi-step wizard)
- **Owner:** PSS
- **Time:** 5–10 min
- **User sees (3 sequential cards):**
  1. **CNIC / Passport upload** — OCR scan, name + DOB extraction → unlocks **L3**
  2. **Selfie + liveness** — face match (min 95%), 3D depth check → unlocks **L4**
  3. **Address proof** — utility bill OR bank statement upload → triggers postal verification (Step 6 unlocks L5)
- **Real-time signals:**
  - Match score · age check · sanction list (OFAC/UN auto-flag)
  - Progress bar 2/5 verified
  - DMO manual review trigger if fraud score > 70
- **Source:** `PSS.md §2 (10-level ladder)` + `PSS.md §5 (27 features)`

### Step 3 — JPS Profile
- **Page:** `/profile/upgrade-to-seller`
- **Owner:** JPS
- **Time:** 5 min
- **User sees:**
  - Industry picker grid (37 cards: WMS · OLS · HPS · LDS · FIN · …)
  - Sub-category dropdown (specific to chosen industry)
  - Profile pic upload · bio textarea · skills tags · experience years · languages spoken
  - "Service Provider" role badge
- **Locked state:** "🔒 Cannot list services yet — pass CRB exam first" + "Take exam now →" CTA
- **Source:** `EHB-USER-TYPES.md §3 (Service Provider — min L4 PSS, L5 CRB)`

### Step 4 — CRB Exam
- **Page:** `/crb/exams/<industry>` (e.g., `/crb/exams/wms` for healthcare)
- **Owner:** CRB
- **Time:** 2 hr theory + 1 week practical submission
- **User sees:**
  - Exam title (e.g., "Healthcare Professional · WMS")
  - 50 MCQ counter · timer 02:00:00 · "Save & continue later" button
  - After theory: "5 practical tasks" upload portal
    - Video demo (live consult / case work)
    - Work sample PDF
    - Client testimonial (optional)
- **Result:**
  - Pass (≥70%) → CRB L4 badge unlocked
  - Fail → 7-day cooldown · score breakdown by topic shown
- **Source:** `CRB.md §4 (Exam system)` + `JPS.md §5 (Exam system)`

### Step 5 — Physical Verification + Practical
- **Page (user side):** `/crb/verify-physical`
- **Page (franchise side):** `/franchise/dashboard` → Inspection Queue
- **Owner:** CRB (process) + Franchise (execution)
- **Time:** 3–90 days (per STL target — see table below)
- **User sees:**
  - **5a · Find franchise** — auto-cascade: nearest Sub L8/L9/L10 in industry → fallback Master → Country
    - Cards: name, distance km, rating, "Schedule verification" button
  - **5b · Booking** — calendar picker, duration depends on STL target
  - **5c · Daily upload portal** — GPS-tagged photos, video proofs, client signatures, inspector notes
  - Status bar: "Day 18 / 30"
- **Practical duration table:**
  | STL target | Days |
  |-----------|------|
  | L1 | 3 |
  | L2 | 5 |
  | L3 | 7 |
  | L4 | 10 |
  | L5 | 30 |
  | L6 | 45 |
  | L7 | 60 |
  | L8 | 75 |
  | L9 | 90 |
  | L10 | 90 + council review |
- **Cost:** Base $10 (varies by STL target) · split: 45% franchise, 5% master, 50% reserve
- **Source:** `CRB.md §9 (Physical verification cascade)` + `FRANCHISE-VERIFICATION.md §9.2-9.4`

### Step 6 — PSS L5 Unlock
- **Trigger:** Auto when franchise marks address as physically confirmed
- **Owner:** PSS
- **User sees:**
  - Toast notification "🎉 PSS L5 unlocked"
  - Wallet section now active: deposit · withdraw · link bank account
  - Recommendation banner: "Lock 500 EHBGC for L5 stake (12% APY)"
- **Source:** `PSS.md §2 (PSS ladder L5)`

### Step 7 — DMO STL Calculation
- **Page:** `/dmo/stl` (personal trust dashboard)
- **Owner:** DMO
- **User sees:**
  - Conic gauge: "EHB STL **L5 ADVANCED**"
  - 3-pillar breakdown bars: PSS L5 · CRB L5 · DMO L2
  - Ladder visual L1 → L10 with current level highlighted
  - Industries unlocked count: "32 / 37"
  - Boost CTAs: "Take next CRB exam · Lock 500 more EHBGC · Stay clean 30 days"
- **Formula:**
  ```
  PSS_pts = (5/10) × 40 = 20
  CRB_pts = (5/10) × 40 = 20
  DMO_pts = (2/10) × 40 = 8
  Score = 48 / 120
  Final = MIN(Score/1.2, lowest+1) = MIN(40, 3) = 3 ?
  
  Effective EHB STL via MIN-chain = MIN(L5, L5, L2) → L3-L5 range
  ```
  *(Final formula owned by `services/api/src/services/stlService.js`, 58 gold-master tests.)*
- **Source:** `STL.md §3 (Hybrid formula)` + `theme.ts homeStlLevels`

### Step 8 — Go Live on Marketplace
- **Page:** `/industries/<code>/my-services` (Service Provider Dashboard)
- **Owner:** GoSellr
- **User sees:**
  - Sidebar nav (10 sections): Dashboard · Services · Bookings · Earnings · STL · CRB renewal · Reviews · Analytics · Notifications · Settings
  - "✅ Verified Professional" badge displayed on profile
  - Empty state: "List your first service" big CTA
- **First service form:**
  - Name · description · price (hourly/session/fixed)
  - Availability calendar · cancel policy
  - Payment via EHB Wallet (escrow auto-on)
  - "Visible to buyers with STL filter ≥ L1" toggle
- **After publish:** Status "🟢 LIVE ON MARKETPLACE" · service appears in industry listing with CRB badge

---

## 🧮 Role-Split Matrix (who validates what)

| Department | Validates | Decision |
|------------|-----------|----------|
| **JPS** | Profile + role + skills declaration | Creates account, enables exam path |
| **PSS** | Identity (email → phone → CNIC → face → address) | Blocks if fraud/sanction match |
| **CRB** | Theory (50 MCQ) + practical (5 tasks) + multimedia proof | Issues certificate, triggers physical inspection |
| **Franchise** | On-ground site visit, work authenticity | Approves CRB L5+ after practical, assigns inspector, video review |
| **DMO** | PSS + CRB + DMO behavioral signals → composite STL | Final go-live approval, ongoing compliance |
| **GoSellr** | Marketplace listing + escrow + payment flow | Sets feature gates per STL level |

---

## 📊 Timeline Estimate (typical doctor case)

```
Day 1       Register + PSS L2
Day 1–2     PSS L3 (CNIC) → L4 (face)
Day 3       JPS profile created
Day 5–10    CRB exam (theory + practical submissions)
Day 11      Franchise selected, booking confirmed
Day 11–40   30-day practical at clinic + daily uploads
Day 41      Franchise approval → CRB L5 + PSS L5 unlock
Day 41      DMO STL calculation → L5 ADVANCED
Day 42      Go live · first booking accepted
```

**Total: ~6 weeks for L5. ~3 months for L7. ~6 months for L8 VIP.**

---

## 💰 Wallet Lock Requirements (Dynamic — locked 2026-05-03)

### Base STL lock
| EHB STL | EHBGC lock | Purpose |
|---------|-----------|---------|
| L1 | 0 | free entry |
| L3 | 100 | normal seller |
| L5 | 500 | service provider START (base) |
| L6 | 1,000 | high-trust |
| L8 | 5,000 | VIP / DMO officer |
| L10 | 25,000 | founder council |

### Service Provider extra lock (industry risk — FINAL 2026-05-03)
| Risk class | Extra EHBGC | Industries (count) |
|-----------|------------:|-----------|
| 🟢 **Low** | +0 | HPS, ELS, EHB_TUBE, EHB_MUSIC, ATS, BCS, CNS, GES, WES, PTS, RES, FBS (12) |
| 🟡 **Medium** | +200 | GSM, ITS, OBS, ERS, EFS, EPS, EAS, MFS, EDS, GSS, TCS, HMS, AGTS (13) |
| 🔴 **High** | +500 | WMS, OLS, FIN, INS, HCS, LSM (6) |

**Total = STL base + industry extra.** E.g., Doctor (WMS, L5) = 500 + 500 = **1,000 EHBGC** lock.

Lock is **refundable** if user exits cleanly (no open complaints). Earns 12% APY while locked.

---

## ✅ Founder Decisions (locked 2026-05-03)

All 4 previously-pending questions now ANSWERED:

1. **CRB refill window:** **Anniversary-based** — pass date + 6 months → refill required. Per-user cycle, not calendar fixed.
2. **Service → Franchise routing:** **Hybrid** — primary = industry-specialized Sub franchise; fallback = nearest geography-based Sub if industry-specialized unavailable.
3. **Remote practical:** **Allowed with strict monitoring** — camera ON · screen-share active · session recorded · franchise observer assigned · GPS-fenced location.
4. **Service provider wallet lock:** **Dynamic by industry risk** —
   - Low risk (LDS, HPS-basic, Lifestyle): 500 EHBGC (PSS L5 only)
   - Medium risk (GSM, ITS, HPS-advanced): 700 EHBGC (500 + 200 extra)
   - High risk (WMS, OLS, FIN): 1,000 EHBGC (500 + 500 extra)

See: `0-index/FOUNDER-DECISIONS-2026-05-03.md` for full reasoning.

---

## ✅ Acceptance Tests

- [ ] User can complete all 8 steps without leaving the platform
- [ ] Each step blocks next until previous unlocks
- [ ] Progress bar visible throughout (1/8 → 8/8)
- [ ] Franchise inspector dashboard receives applicant after CRB exam
- [ ] DMO calc runs automatically when PSS L5 + CRB L5 both true
- [ ] Go-live state shows Verified Professional badge
- [ ] First order can be accepted with escrow protection

---

## Linked

- `USER-FLOWS-COMPLETE.md` — all 9 user flows
- `USER-STORIES.md` SP-01 to SP-05 — formal acceptance criteria
- `EHB-USER-TYPES.md §3 (Service Provider)` — role definition
- `PSS.md §2, §5, §9` — PSS ladder + features + lock
- `CRB.md §4, §9, §10` — exam, physical verification, refill
- `JPS.md §5` — exam system from JPS angle
- `FRANCHISE-VERIFICATION.md` — physical verification by franchise
- `15-ui-system/FRANCHISE-VERIFICATION-DASHBOARD.md` — franchise dashboard spec
- `services/api/src/services/stlService.js` — STL formula source


---

## EHB AI Integration (Inherited)

This document inherits AI integration from EHB's universal AI Ocean principle.
See `1-master/EHB-AI-OCEAN-MANIFESTO.md` for the full doctrine.

AI is integrated via parent canonical docs · relevant auto-architect skills (PSS · CRB · JPS · DMO · Wallet · Franchise · AI Marketplace · Admin · Home Dashboard · UIUX · Industry Onboarder · Content Simplifier · User Story Generator · Blockchain) · 11-tier AI subscription system · and 6 AI Flagship modules (Lawyer · Diagnosis · Tutor · Resume · Business Advisor · Fraud Detector).

Founder lock: **No EHB component operates without AI integration.**

