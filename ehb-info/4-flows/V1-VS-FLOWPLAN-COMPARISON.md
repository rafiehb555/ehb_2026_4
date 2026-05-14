# EHB-V1-001 (Developed Project) vs OUR FLOW PLAN — COMPARISON

**Date:** 2026-05-13
**Compared by:** ehb-uiux-prototype-auto-builder skill analysis
**V1 Location:** D:\ehb_2026_4\EHB-V1-001\EHB-V1-001\
**Flow Plan:** UF-01 (Public Landing) · UF-02 (PSS Ladder) · UF-03 (Home Dashboard)
**Founder:** Muhammad Rafi

---

## HEADLINE ANSWER

**Kitna fark hai?** — **Bohat zyada. ~75% structural difference.**

V1-001 ek **purani soch** par bana hua hai. Hamara flow plan ek **nayi soch** par hai.
Yeh sirf "thoda alag" nahi — yeh **do alag architectures** hain.

V1 is **technically substantial** (358 code files, 5 apps, real working code) — lekin uska **flow, naming, aur core concept** hamare locked plan se match nahi karta.

---

## V1-001 — WHAT IS ACTUALLY BUILT (358 code files)

V1 is **5 separate apps** stitched together with SSO:

| App | What It Is | Status |
|---|---|---|
| `ehb-landing` | Marketing website (Hero · Stats · Platforms · PSS Engine · SQ Levels · Industries · CTA) | Built |
| `ehb-main` | Auth SSO hub — login/register with **email + password** · redirects to platform apps | Built |
| `ehb-pss` | PSS **ADMIN dashboard** — for officers to verify PLATFORMS (Overview · SQ Requests · EDR Queue · Franchises · Rule Engine · Criteria · Platforms · Audit Logs) | Built |
| `ehb-jps` | Workforce app — profiles · settings · support | Built |
| `ehb-gosellr` | Marketplace — buyer/seller/rider roles · browse · cart · checkout · orders · seller dashboard | Built (most complete) |

### V1 Actual User Flow

```
ehb-landing (marketing) 
    → "Get Started" CTA 
    → ehb-main /register (email + password + name)
    → ehb-main /login (email + password)
    → ehb-main /dashboard (shows "registered platforms" list)
    → SSO redirect → platform app (gosellr / jps / etc.) via ?ehb_token=...
    → platform app /callback → platform dashboard

Separately:
ehb-pss = officers log in → verify platforms → assign SQ levels → process EDR queue
```

---

## OUR FLOW PLAN — WHAT WE DESIGNED

```
UF-01 Public Landing 
    → "Get Started" 
    → Sign Up with PHONE + OTP 
    → PSS L1 achieved
UF-02 PSS Verification Ladder 
    → user climbs L1→L10 (CNIC+NADRA · selfie+liveness · address · video KYC · references · background · KYB · AML)
    → each level unlocks more
UF-03 Home Dashboard 
    → universal "What I'm Providing / What I'm Consuming"
    → drill into any of 38 industries from one place
```

---

## THE DIFFERENCES — POINT BY POINT, WHERE EACH ONE IS

### 🔴 DIFFERENCE 1 — Naming (OLD vs NEW) · everywhere

| Where | V1-001 Uses | Our Plan Uses |
|---|---|---|
| Trust level | **SQ** / **SQ Levels** / **SQ Requests** | **STL** (Service Trust Level) |
| Capability check | **EDR** / **EDR Queue** | **CRB** (Capability+Refill+Background) |
| Governance | (not present as DMO) | **DMO** (Digital Management Office) |
| Verification | **PSS Engine** (platform-focused) | **PSS** (user identity ladder) |

**Where:** `ehb-landing/SQLevels.tsx` · `ehb-pss/sidebar.tsx` (SQ Requests, EDR Queue) · all V1 code.
**Note:** You already mandated this rename earlier (SQL→STL, EMO→DMO, EDR→CRB). **V1 was built before that decision** — it still has the old names everywhere.

---

### 🔴 DIFFERENCE 2 — What "PSS" Means (completely different concept)

| | V1-001 | Our Plan |
|---|---|---|
| PSS is... | An **admin dashboard** for officers to verify **PLATFORMS** | A **user-facing ladder** where a **person** climbs L1→L10 |
| Who uses it | EHB officers / staff | Every EHB user |
| What it verifies | Business platforms get an "SQ level" | A human's identity (CNIC, selfie, address, video KYC, references, background) |
| The L1-L10 ladder | **Does not exist** in V1 | The core of UF-02 |

**Where:** `ehb-pss/frontend/app/(dashboard)/` — entire module. V1's PSS = "PSS Admin · EHB Platform Services". Our UF-02 PSS = a citizen's trust journey.
**This is the single biggest conceptual gap.**

---

### 🔴 DIFFERENCE 3 — Sign-up / Login Method

| | V1-001 | Our Plan (UF-01) |
|---|---|---|
| Register with | full_name + **email + password** | **phone number + OTP** |
| Login with | email + password | phone OTP / password / biometric |
| Why it matters | Email+password assumes literacy + email habit | Phone+OTP works for Pakistan's 240M (incl. low-literacy, rural) |

**Where:** `ehb-main/frontend/app/register/page.tsx` and `login/page.tsx` — uses Zod schema with `email` + `password`.
**Our UF-01 Screen 2** is phone + OTP + voice input. Fundamentally different entry door.

---

### 🔴 DIFFERENCE 4 — Architecture: Multi-App SSO vs Single Super-App

| | V1-001 | Our Plan |
|---|---|---|
| Structure | **5+ separate apps** + SSO token redirect between them | **One unified super-app** |
| User experience | Login here → redirect there → different UI per platform | One signup · one wallet · one home · drill into industries |
| Navigation | `?ehb_token=...` callback URLs between localhost ports | Internal navigation within one app |

**Where:** `ehb-main/login/page.tsx` has `PLATFORM_CALLBACK_URLS` redirecting to ports 4002-4007. Our plan = one app, no cross-app redirects.

---

### 🔴 DIFFERENCE 5 — "Platforms" (30+) vs "Industries" (38)

| | V1-001 | Our Plan |
|---|---|---|
| Concept | "30+ Platforms" (gosellr, ols, hps, jps, wms, obs...) | "38 Industries" (HPS, GSM, OBS, ELS, WMS, LAW, TPS, AGR + 30) |
| Count | ~6-30 platforms | exactly 38 industries |
| Model | Each platform = separate registerable thing | Each industry = config entry in one registry |

**Where:** `ehb-landing/PlatformGrid.tsx` · `ehb-landing/lib/platforms.ts` · `ehb-main` platformLabels (gosellr/ols/hps/jps/wms/obs).

---

### 🔴 DIFFERENCE 6 — Home / Dashboard Concept

| | V1-001 | Our Plan (UF-03) |
|---|---|---|
| Home shows | List of "registered platforms" + generic nav (Dashboard/Platforms/Analytics/Community/Calendar) | "What I'm Providing" + "What I'm Consuming" + AI suggestions + 38-industry drill-down |
| Layout | Stakent-style sidebar dashboard | Universal home · profile always top-right · accessibility-first |
| Per-user data | registered_platforms array | services sold + services bought, per user |

**Where:** `ehb-main/frontend/app/dashboard/page.tsx`.

---

### 🟡 DIFFERENCE 7 — Missing Entirely in V1

These exist in our plan but **are not in V1 at all:**
- ❌ Phone + OTP signup
- ❌ CNIC + NADRA verification
- ❌ Selfie + AI liveness
- ❌ Address / utility bill verification
- ❌ Video KYC
- ❌ Reference verification
- ❌ The L1-L10 PSS ladder
- ❌ Wallet (JazzCash/Easypaisa/UBL) — no wallet module found
- ❌ DMO complaint / governance flow
- ❌ AI integration (no AI float, no AI tools, no Claude API)
- ❌ Urdu / bilingual UI
- ❌ Voice-first / icon-first accessibility
- ❌ 3 EHB themes (MS Fluent / iOS Diamond / Dark Glass)
- ❌ Cross-integration mapping
- ❌ Founder locks (profile top-right etc. — V1 has its own layouts)

---

### 🟢 DIFFERENCE 8 — What V1 Has That Is Actually Useful

V1 is **not wasted** — these parts are genuinely valuable and ahead of our prototype:
- ✅ **Real working Next.js + TypeScript code** (358 files) — actual running apps
- ✅ **GoSellr marketplace** is fairly complete — buyer/seller/rider roles, browse/cart/checkout/orders, seller product management
- ✅ **Auth + SSO token system** works (even if email-based)
- ✅ **PSS admin dashboard** UI is built (data tables, audit logs, rule engine) — can be repurposed as our Admin Panel
- ✅ **Component library** exists (button, card, dialog, data-table, badge)
- ✅ **Backend folders** exist for pss/main/jps/gosellr

---

## OVERALL DIFFERENCE SCORECARD

```
Naming (SQ/EDR vs STL/CRB/DMO)        ████████████████████ 100% different
PSS concept (admin vs user ladder)    ████████████████████ 100% different
Signup method (email vs phone+OTP)    ████████████████████ 100% different
Architecture (multi-app vs super-app) ███████████████░░░░░  80% different
Platforms vs Industries               ███████████████░░░░░  75% different
Home Dashboard concept                ████████████████░░░░  85% different
Accessibility (none vs first-class)   ████████████████████ 100% different
AI integration (none vs everywhere)   ████████████████████ 100% different
Wallet / DMO (missing in V1)           ████████████████████ 100% different
Working code quality                  ░░░░░░░░░░░░░░░░░░░░  V1 WINS — real code

OVERALL FLOW DIFFERENCE:              ███████████████░░░░░  ~75%
```

---

## WHAT THIS MEANS — 3 OPTIONS

### Option A — Treat V1 as a salvage yard (RECOMMENDED)
Keep the **useful parts** (GoSellr marketplace code, component library, auth plumbing, PSS admin UI → repurpose as Admin Panel), but **rebuild the flow** per our plan (phone+OTP · PSS ladder · super-app · STL/CRB/DMO naming · 38 industries · AI · accessibility).
- Saves ~30% engineering time (reuse components + GoSellr)
- The CTO does this assessment Day -2

### Option B — Refactor V1 in place
Rename SQ→STL, EDR→CRB everywhere · add phone+OTP · add PSS ladder · merge apps.
- Risky — V1's architecture (multi-app SSO) fights our super-app design
- Likely slower than Option A

### Option C — Fresh build, V1 as reference only
Start clean per our flow plan, look at V1 only to copy specific working pieces.
- Cleanest, but throws away reusable code

**Recommendation:** Option A. V1's GoSellr + components + auth plumbing are worth keeping. Everything else gets rebuilt to our flow plan.

---

## WHERE EACH DIFFERENCE LIVES (file-level map for the CTO)

| Difference | V1 File(s) | Our Plan Doc |
|---|---|---|
| SQ→STL naming | `ehb-landing/SQLevels.tsx` · `ehb-pss/sidebar.tsx` | STL.md · all flow docs |
| EDR→CRB naming | `ehb-pss/app/(dashboard)/edr/` | CRB.md · ehb-crb-auto-architect |
| PSS concept | `ehb-pss/` entire module | USER-FLOW-02-PSS-LADDER.md |
| Email vs phone+OTP | `ehb-main/app/login` + `register` | USER-FLOW-01-PUBLIC-LANDING-PAGE.md Screen 2 |
| Multi-app SSO | `ehb-main` PLATFORM_CALLBACK_URLS | EHB-UIUX-PROTOTYPE.html (single app) |
| Platforms vs Industries | `ehb-landing/lib/platforms.ts` | 00-ALL-38-INDUSTRIES-DEEP-SPEC.md |
| Home concept | `ehb-main/app/dashboard/page.tsx` | USER-FLOW-03-HOME-DASHBOARD.md |
| GoSellr (reusable) | `ehb-gosellr/` entire module | maps to GSM industry |

---

## DOCUMENT STATUS

- Created: 2026-05-13
- Purpose: Answer founder's question — how much / what / where does V1 differ from our flow plan
- Owner: Founder · CTO (uses this Day -2 to decide salvage vs rebuild)
- Companion: USER-FLOW-01/02/03 docs · EHB-UIUX-PROTOTYPE.html
- Bottom line: **~75% flow difference. V1 = old concept (SQ/EDR/platforms/email/multi-app). Our plan = new concept (STL/CRB/DMO/industries/phone-OTP/super-app/AI/accessibility). Keep V1's GoSellr + components + auth plumbing; rebuild the flow.**
