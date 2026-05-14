# USER FLOW 01 — PUBLIC LANDING PAGE (New Visitor)

**Flow ID:** UF-01
**Date:** 2026-05-13
**Status:** Detailed · v1.0
**Entry Point:** User opens https://ehb.app OR EHB mobile app for the FIRST time
**Exit Points:** Sign Up started · Login · Browse-only mode · Bounce
**Owner:** Founder · Frontend Engineer (Sprint 1)
**Theme:** MS Fluent (public pages)

---

## OVERVIEW

This is the **very first screen** a brand-new person sees. They have:
- No account
- No PSS verification (PSS L0 = anonymous/guest)
- No idea what EHB is yet

**Goal of this flow:** Turn an anonymous visitor into either:
1. A **signed-up user** (best outcome — starts PSS verification), OR
2. A **browse-only explorer** (acceptable — PSS L0 can look around), OR
3. A **returning user** who logs in

**Founder lock reminders that apply here:**
- Logo: always top-left
- Profile button: top-right (shows "Sign In" when logged out)
- AI chat float: bottom-right (works even for guests — limited L0 access)
- Language switcher: top-right
- Theme: MS Fluent (this is a public page)

---

## SCREEN MAP

```
                    ┌──────────────────────────────┐
                    │  SCREEN 1: LANDING (HERO)     │
                    │  First thing every visitor    │
                    │  sees                         │
                    └──────────────┬───────────────┘
                                   │
        ┌──────────────┬───────────┼───────────┬──────────────┬─────────────┐
        ▼              ▼           ▼           ▼              ▼             ▼
  ┌──────────┐  ┌────────────┐ ┌────────┐ ┌──────────┐ ┌───────────┐ ┌──────────┐
  │ SCREEN 2 │  │ SCREEN 3   │ │SCREEN 4│ │ SCREEN 5 │ │ SCREEN 6  │ │ SCREEN 7 │
  │ Sign Up  │  │ Login      │ │Explore │ │ Founder  │ │ Industry  │ │ AI Tools │
  │ (→ PSS)  │  │ (returning)│ │Browse  │ │ Story    │ │ Detail    │ │ Preview  │
  └────┬─────┘  └─────┬──────┘ └───┬────┘ └────┬─────┘ └─────┬─────┘ └────┬─────┘
       │              │            │           │              │            │
       ▼              ▼            ▼           ▼              ▼            ▼
  PSS Flow      Home Dashboard  Browse as    Back to      Browse as    Sign-up
  (UF-02)       (UF-03)         Guest L0     Landing      Guest L0     prompt
```

---

## SCREEN 1: LANDING PAGE (HERO) — The First Impression

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ [E] EHB          [اردو/EN] [🔔] [Sign In]                   │  ← Header (logo left, profile-area right)
├────────────────────────────────────────────────────────────┤
│                                                            │
│   The Trust Layer for Pakistan.                            │  ← Hero headline
│   One App. 38 Industries. Verified.                        │
│                                                            │
│   Education · Health · Marketplace · Local Services · Jobs │  ← Subtext
│   One signup. One wallet. Every service verified.          │
│                                                            │
│   [  Get Started — Free  ]    [  Watch Our Story  ]        │  ← 2 primary CTAs
│                                                            │
│   First 1,000 users get 3 months FREE L3 AI subscription   │  ← Incentive line
│                                                            │
│   (floating cards: PSS badge · CRB badge · STL palette)    │  ← Visual proof
├────────────────────────────────────────────────────────────┤
│   ↓ scroll for: Problem · Solution · 38 Industries ·       │
│     How It Works · Trust Proof · AI · Founder · FAQ        │
└────────────────────────────────────────────────────────────┘
                                              [🤖] ← AI float
```

### Every Button On This Screen + Where It Leads

| # | Button / Element | Location | Action → Destination |
|---|---|---|---|
| 1 | **EHB Logo** | Top-left | Click → reload/scroll to top (stays on Screen 1) |
| 2 | **Language Switcher (اردو/EN)** | Top-right | Click → toggles entire page Urdu ↔ English (RTL flip if Urdu) · stays on Screen 1 |
| 3 | **Notification Bell** | Top-right | Click (guest) → tooltip "Sign in to get notifications" → soft prompt to Screen 2 |
| 4 | **"Sign In" button** | Top-right (profile area) | Click → **SCREEN 3 (Login)** |
| 5 | **"Get Started — Free"** (primary CTA) | Hero center | Click → **SCREEN 2 (Sign Up)** → leads into PSS flow UF-02 |
| 6 | **"Watch Our Story"** (secondary CTA) | Hero center | Click → **SCREEN 5 (Founder Story)** — video modal or section scroll |
| 7 | **Floating trust cards** (PSS/CRB/STL) | Hero visual | Click → tooltip explaining each · "Sign up to get your own PSS badge" |
| 8 | **Scroll down** | Whole page | Reveals sections 2-11 (Problem · Solution · Industries · How It Works · etc.) |
| 9 | **AI Chat Float** | Bottom-right | Click → AI panel opens · guest gets 3 free questions ("What is EHB?" etc.) |

### Decision Point: What Is The Visitor's Intent?

The landing page doesn't FORCE a choice — but it's designed to funnel toward Sign Up. The visitor self-selects:

```
Visitor lands → reads hero (3 seconds decides)
   │
   ├─ "This looks interesting, let me try" → clicks "Get Started" → SCREEN 2
   ├─ "I'm not sure, let me learn more" → scrolls down → reads sections → eventually SCREEN 2 or bounce
   ├─ "I want to see what's inside first" → scrolls to Industries → clicks an industry → SCREEN 6
   ├─ "Who built this?" → clicks "Watch Our Story" → SCREEN 5
   ├─ "I already have an account" → clicks "Sign In" → SCREEN 3
   └─ "Not for me" → bounces (we lose them — measure bounce rate)
```

### Edge Cases — Screen 1

| Edge Case | Handling |
|---|---|
| Slow connection (rural 3G) | Low-bandwidth mode auto-detects · text loads first · images lazy-load · hero usable in <1.2s |
| User's browser is in Urdu locale | Auto-detect → page loads in Urdu (RTL) by default · EN toggle available |
| User on very old Android (WebView) | Graceful degradation · no animations · core CTAs still work |
| Screen reader user | Hero headline is `<h1>` · CTAs have aria-labels · skip-to-content link present |
| User clicks "Get Started" then closes | No account created yet (Sign Up not submitted) · no orphan data |
| Returning user lands here by mistake | "Sign In" prominent · also: if session cookie exists → auto-suggest "Welcome back, continue?" |

---

## SCREEN 2: SIGN UP — Start of Account Creation

### What The User Sees

```
┌────────────────────────────────────────────────────┐
│ [E] EHB                              [اردو/EN]      │
├────────────────────────────────────────────────────┤
│                                                    │
│   Create Your EHB Account                          │
│   Step 1 of 3: Your Phone Number                   │
│                                                    │
│   ┌──────────────────────────────────┐             │
│   │ 🇵🇰 +92 │ 3XX XXXXXXX            │  [🎤 voice] │  ← Phone input + voice option
│   └──────────────────────────────────┘             │
│                                                    │
│   [  Send OTP  ]                                   │
│                                                    │
│   By continuing you agree to Terms & Privacy       │  ← Legal links
│                                                    │
│   Already have an account? [Sign In]               │  ← Escape hatch
└────────────────────────────────────────────────────┘
```

### Every Button + Destination

| # | Element | Action → Destination |
|---|---|---|
| 1 | **Phone number input** | Real-time validation (Pakistan +92 format) · red border if invalid |
| 2 | **Voice input (mic icon)** | Speak the number → AI transcribes → fills field |
| 3 | **"Send OTP" button** | Validates → sends OTP via SMS → **SCREEN 2B (OTP Entry)** |
| 4 | **"Terms" link** | Opens Terms of Service (modal · doesn't lose progress) |
| 5 | **"Privacy" link** | Opens Privacy Policy (modal) |
| 6 | **"Sign In" link** | → **SCREEN 3 (Login)** — for users who already have accounts |
| 7 | **Language switcher** | Toggle Urdu/English · keeps form state |
| 8 | **Back arrow / EHB logo** | → back to **SCREEN 1 (Landing)** |

### SCREEN 2B: OTP Entry

```
┌────────────────────────────────────────────────────┐
│   Enter the 6-digit code                           │
│   Sent to +92 3XX XXXXXXX  [Change number]         │
│                                                    │
│   ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐                    │  ← 6-box OTP input
│   └──┘ └──┘ └──┘ └──┘ └──┘ └──┘                    │
│                                                    │
│   Resend code in 0:30                              │  ← Resend timer
│                                                    │
│   [  Verify  ]                                     │
└────────────────────────────────────────────────────┘
```

| Element | Action → Destination |
|---|---|
| **6-digit OTP input** | Auto-advances per digit · auto-submits when 6th entered |
| **"Verify" button** | Correct OTP → **PSS L1 ACHIEVED** → continues to PSS flow (UF-02) |
| **"Resend code"** | After 30s timer → resends OTP · max 3 resends then 15-min lockout |
| **"Change number"** | → back to Screen 2 (phone entry) |

### Decision Branches — Screen 2

```
"Send OTP" clicked
   │
   ├─ Phone format invalid → inline error "Sahih number daalein" → stay
   ├─ Phone valid → OTP sent → Screen 2B
   │     │
   │     ├─ Correct OTP → PSS L1 achieved → UF-02 (PSS verification continues)
   │     ├─ Wrong OTP (1-2 tries) → "Code ghalat hai · dobara koshish karein"
   │     ├─ Wrong OTP (3 tries) → 15-min lockout · "Thori dair baad koshish karein"
   │     └─ OTP expired (>5 min) → "Code expire ho gaya" → auto-offer resend
   │
   └─ Phone already registered → "Yeh number pehle se registered hai" → offer Screen 3 (Login)
```

### Edge Cases — Screen 2

| Edge Case | Handling |
|---|---|
| SMS gateway down | Fallback: "WhatsApp pe code bhejein?" option · or "Call me with code" |
| User enters landline | Validation rejects · "Mobile number chahiye" |
| User enters foreign number | Phase 1: "Abhi sirf Pakistan +92" · Phase 3: international allowed |
| User abandons at OTP screen | No account created · phone not stored beyond 24h · GDPR-clean |
| Duplicate rapid sign-ups (fraud) | AI fraud detector flags · device fingerprint · rate limit per device |
| User changes number 5+ times | Soft flag · possible fraud · monitored by DMO |

---

## SCREEN 3: LOGIN — Returning User

### What The User Sees

```
┌────────────────────────────────────────────────────┐
│ [E] EHB                              [اردو/EN]      │
├────────────────────────────────────────────────────┤
│   Welcome Back                                     │
│                                                    │
│   ┌──────────────────────────────────┐             │
│   │ 🇵🇰 +92 │ Phone number            │             │
│   └──────────────────────────────────┘             │
│                                                    │
│   [  Continue with OTP  ]                          │  ← Primary: OTP login
│                                                    │
│   ─────────────  or  ─────────────                 │
│                                                    │
│   [  Login with Password  ]                        │  ← Alt: password (if set)
│   [  Biometric Login  ]   (if device supports)     │  ← Alt: fingerprint/face
│                                                    │
│   New to EHB? [Create Account]                     │  ← Escape hatch
└────────────────────────────────────────────────────┘
```

### Every Button + Destination

| Element | Action → Destination |
|---|---|
| **Phone input** | Validates format |
| **"Continue with OTP"** | Sends OTP → verify → **Home Dashboard (UF-03)** |
| **"Login with Password"** | If user set password → password screen → **Home Dashboard** |
| **"Biometric Login"** | If device + previously enabled → fingerprint/face → **Home Dashboard** |
| **"Create Account"** | → **SCREEN 2 (Sign Up)** |
| **"Forgot Password"** (on password screen) | → OTP-based recovery flow |

### Decision Branches — Screen 3

```
Login attempt
   │
   ├─ Number not registered → "Yeh number registered nahi · Account banayein?" → Screen 2
   ├─ Number registered → OTP/password/biometric path
   │     │
   │     ├─ Success → check account status:
   │     │     ├─ Active → Home Dashboard (UF-03)
   │     │     ├─ Suspended (DMO) → "Aap ka account review mein hai" → DMO status page
   │     │     ├─ Banned → "Aap ka account band hai" → appeal info
   │     │     └─ PSS expired (refill missed) → "PSS renew karein" → re-verification
   │     │
   │     └─ Failure (wrong credentials 3×) → 15-min lockout
   │
   └─ Device not recognized → extra security: OTP + security question
```

### Edge Cases — Screen 3

| Edge Case | Handling |
|---|---|
| User forgot which number they used | "Email se recover karein" option · or contact support |
| Account exists but PSS decayed (6-month inactive) | Login works but prompts immediate PSS refill |
| Stolen phone scenario | "Report lost device" link → freezes account → DMO Tier 2 |
| User logs in from new city/device | AI fraud check · extra OTP · email alert sent |

---

## SCREEN 4: EXPLORE / BROWSE (Guest Mode — PSS L0)

### What The User Sees

User clicked something that lets them browse WITHOUT signing up. PSS L0 = anonymous guest.

```
┌────────────────────────────────────────────────────┐
│ [E] EHB     [اردو/EN] [🔔] [Sign Up to Unlock] ←    │  ← Persistent sign-up nudge
├────────────────────────────────────────────────────┤
│   Browsing as Guest · Sign up to buy, sell, or hire│  ← Guest banner
│                                                    │
│   38 Industries                                    │
│   ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐         │
│   │ 🎓 │ │ 🛒 │ │ 🏥 │ │ ⚖️ │ │ ✈️ │ │ 🌾 │  ...     │  ← Industry grid
│   │HPS │ │GSM │ │WMS │ │LAW │ │TPS │ │AGR │         │
│   └────┘ └────┘ └────┘ └────┘ └────┘ └────┘         │
│                                                    │
│   [ See All 38 Industries ]                        │
└────────────────────────────────────────────────────┘
```

### What Guests CAN Do (PSS L0)
- ✅ Browse all 38 industries
- ✅ View listings · see STL badges · read reviews
- ✅ See seller profiles (public info only)
- ✅ Use AI chat (3 free questions/day)
- ✅ Read FAQ · Founder Story · How It Works

### What Guests CANNOT Do (must sign up)
- ❌ Buy anything
- ❌ Contact a seller
- ❌ Place an order
- ❌ See seller contact details
- ❌ File a complaint
- ❌ Apply for jobs/franchise

### Every Button + Destination

| Element | Action → Destination |
|---|---|
| **"Sign Up to Unlock"** (header) | → **SCREEN 2 (Sign Up)** |
| **Industry card** | → **SCREEN 6 (Industry Detail)** — still guest mode |
| **"See All 38 Industries"** | → full industry grid page (guest browsable) |
| **Any listing card** | → listing detail (guest can view · "Sign up to buy" on action) |
| **"Buy Now" / "Contact" on a listing** | → soft wall → **SCREEN 2 (Sign Up)** with context preserved |

### Decision Branch — The Soft Wall

```
Guest clicks "Buy Now" on a product
   │
   ▼
Soft wall modal appears:
"Is service ko book karne ke liye sign up karein —
 sirf 2 minute · phone number se"
   │
   ├─ "Sign Up" → Screen 2 (and after PSS L1, returns to this exact product)
   ├─ "Maybe later" → modal closes · stays in guest browse
   └─ "Why do I need to sign up?" → explainer: "EHB har transaction verify
       karta hai taake aap surakshit rahein"
```

### Edge Cases — Screen 4

| Edge Case | Handling |
|---|---|
| Guest browses for 20+ minutes | Gentle (non-blocking) banner: "Pasand aaya? Sign up karein" |
| Guest tries same blocked action 3× | After 3rd attempt · slightly stronger prompt with the 1,000-user incentive |
| Guest closes and returns later | Browse history kept in localStorage (anonymous) · "Welcome back" if returns |
| Guest uses AI chat all 3 questions | "Sign up for unlimited AI Tutor questions" |

---

## SCREEN 5: FOUNDER STORY

### What The User Sees

Video modal OR full-screen section. The founder's personal story (from LANDING-PAGE-COPY).

```
┌────────────────────────────────────────────────────┐
│   [▶ Founder Video — Muhammad Rafi · 2 min]        │
│                                                    │
│   "2 saal pehle maine apne bete ke liye online     │
│    tutor dhoonda · PKR 15,000 advance diya ·       │
│    tutor bhaag gaya. EHB is liye banaya..."        │
│                                                    │
│   [  Get Started — Free  ]   [  Back  ]            │
└────────────────────────────────────────────────────┘
```

| Element | Action → Destination |
|---|---|
| **Play video** | Plays founder story (2 min · auto-captioned Urdu+English) |
| **"Get Started — Free"** | → **SCREEN 2 (Sign Up)** |
| **"Back"** | → **SCREEN 1 (Landing)** |

### Edge Cases — Screen 5

| Edge Case | Handling |
|---|---|
| Low bandwidth | Video doesn't auto-play · shows poster image + text version of story |
| User watches full video | Higher conversion intent → "Get Started" button pulses gently |
| Video fails to load | Text version of founder story shown as fallback |

---

## SCREEN 6: INDUSTRY DETAIL (Guest Browsable)

### What The User Sees

User clicked an industry (e.g., HPS Education) from the grid. Still in guest mode.

```
┌────────────────────────────────────────────────────┐
│ ← 🎓 HPS — Education            [Sign Up to Unlock]│
├────────────────────────────────────────────────────┤
│   What you can do here:                            │
│   School enrollment · Teacher hire · Tutoring ·    │
│   Certifications · Fitness training ...            │
│                                                    │
│   Verified Providers (sample — sign up to see all) │
│   ┌──────────────┐ ┌──────────────┐                │
│   │ ABC School   │ │ Ustad Ali    │                │
│   │ 🟢 STL 87    │ │ 🟢 STL 92    │                │
│   │ [View]       │ │ [View]       │                │
│   └──────────────┘ └──────────────┘                │
│                                                    │
│   [ Sign Up to See All Providers ]                 │
└────────────────────────────────────────────────────┘
```

| Element | Action → Destination |
|---|---|
| **Back arrow** | → **SCREEN 4 (Explore)** |
| **Provider card "View"** | → provider profile (public info · "Sign up to contact") |
| **"Sign Up to Unlock"** | → **SCREEN 2 (Sign Up)** |
| **"Sign Up to See All Providers"** | → **SCREEN 2** |

### Edge Cases — Screen 6

| Edge Case | Handling |
|---|---|
| Industry not yet launched (Phase 2/3) | "Coming Soon — Join waitlist for [Industry]" |
| Industry has 0 providers in user's city | "Abhi aap ke shehar mein providers nahi · waitlist join karein" |
| Guest clicks a provider | Public profile shown · contact/book → soft wall → Sign Up |

---

## SCREEN 7: AI TOOLS PREVIEW

### What The User Sees

If user clicks AI float or an AI-related CTA as a guest.

```
┌────────────────────────────────────────────────────┐
│   🤖 EHB AI — Try It Free                          │
│                                                    │
│   You have 3 free questions today as a guest.      │
│   ┌──────────────────────────────────┐             │
│   │ Ask anything about EHB...        │ [🎤] [Send] │
│   └──────────────────────────────────┘             │
│                                                    │
│   Sign up for: AI Tutor · AI Lawyer · AI Resume    │
│   Builder · AI Diagnosis · AI Business Advisor     │
│                                                    │
│   [ Sign Up — Unlock All AI Tools ]                │
└────────────────────────────────────────────────────┘
```

| Element | Action → Destination |
|---|---|
| **Question input + Send** | AI answers (Claude API · L0 guest tier · 3/day limit) |
| **Voice input** | Speak question → AI transcribes → answers |
| **"Sign Up — Unlock All AI Tools"** | → **SCREEN 2 (Sign Up)** |
| **After 3 questions used** | Input disabled · "Sign up for unlimited" message |

### Edge Cases — Screen 7

| Edge Case | Handling |
|---|---|
| Guest asks something harmful/illegal | AI safety filter · refuses · doesn't count against 3-question limit |
| Guest asks for medical/legal advice | AI gives general info + disclaimer + "Sign up for AI Diagnosis/Lawyer" |
| 3 questions exhausted | Friendly wall · resets next day OR sign up for unlimited |

---

## COMPLETE FLOW DIAGRAM (Mermaid)

```mermaid
flowchart TD
    START([User opens ehb.app first time]) --> S1[SCREEN 1: Landing Page Hero]

    S1 -->|Get Started| S2[SCREEN 2: Sign Up - Phone]
    S1 -->|Sign In| S3[SCREEN 3: Login]
    S1 -->|Watch Our Story| S5[SCREEN 5: Founder Story]
    S1 -->|Scroll + explore| S4[SCREEN 4: Explore/Browse Guest L0]
    S1 -->|AI float click| S7[SCREEN 7: AI Tools Preview]
    S1 -->|Bounce| EXIT1([Lost visitor])

    S2 --> OTP{OTP Entry}
    OTP -->|Correct| PSS([PSS L1 achieved - go to UF-02])
    OTP -->|Wrong 3x| LOCK[15-min lockout]
    OTP -->|Already registered| S3

    S3 --> LOGINCHECK{Login valid?}
    LOGINCHECK -->|Active account| DASH([Home Dashboard - UF-03])
    LOGINCHECK -->|Suspended| DMOSTATUS[DMO Status Page]
    LOGINCHECK -->|Not registered| S2
    LOGINCHECK -->|PSS expired| REFILL[PSS Refill Flow]

    S5 -->|Get Started| S2
    S5 -->|Back| S1

    S4 -->|Industry card| S6[SCREEN 6: Industry Detail Guest]
    S4 -->|Buy/Contact action| SOFTWALL{Soft Wall}
    SOFTWALL -->|Sign Up| S2
    SOFTWALL -->|Maybe later| S4

    S6 -->|Buy/Contact| SOFTWALL
    S6 -->|Back| S4

    S7 -->|Sign Up| S2
    S7 -->|3 questions used| S7WALL[Sign up for unlimited]
    S7WALL --> S2

    PSS --> DASH
    REFILL --> DASH
```

---

## CONVERSION FUNNEL (What We Measure)

```
100 visitors land on Screen 1
   │
   ├─ 15 click "Get Started" immediately      → 15% direct conversion intent
   ├─ 40 scroll + explore (Screen 4/6)        → 40% explorers
   │     └─ of these, 8 hit soft wall → sign up → 8 more conversions
   ├─ 10 watch Founder Story (Screen 5)       → 10% story-driven
   │     └─ of these, 4 convert → 4 more conversions
   ├─ 5 already have account → login          → 5% returning
   └─ 30 bounce                               → 30% lost (industry standard ~70% bounce, EHB targets <30%)

TARGET: 27% visit-to-signup conversion (15 + 8 + 4 = 27)
INDUSTRY BENCHMARK: 2-5% for typical landing pages
EHB EDGE: Trust-first messaging + founder story + guest browse = higher intent
```

---

## USER STORIES — PUBLIC LANDING PAGE

| ID | Story | Acceptance Criteria | Pilot Critical |
|---|---|---|---|
| LAND-001 | As a first-time visitor, I want to understand what EHB is in 5 seconds so I decide whether to explore. | Hero headline + subtext convey "trust layer · 38 industries · verified" · readable in <1.2s on 3G. | YES |
| LAND-002 | As a curious visitor, I want to browse industries without signing up so I can see value before committing. | Guest mode (PSS L0) allows browsing all 38 industries + listings + STL badges. | YES |
| LAND-003 | As a ready visitor, I want a one-tap "Get Started" so I can sign up fast. | "Get Started" → phone entry → OTP → PSS L1 in <2 minutes. | YES |
| LAND-004 | As a returning user, I want quick login so I get to my dashboard fast. | "Sign In" → OTP/password/biometric → Home Dashboard in <30s. | YES |
| LAND-005 | As a skeptical visitor, I want to see the founder's story so I trust this is real. | "Watch Our Story" → founder video (2 min · Urdu+English captions) + text fallback. | NO |
| LAND-006 | As a low-literacy visitor, I want voice input on the phone field so I can sign up without typing. | Mic icon on phone input · AI transcribes spoken number. | YES |
| LAND-007 | As an Urdu speaker, I want the page in Urdu by default so I'm comfortable. | Browser locale auto-detect → Urdu (RTL) · EN toggle available. | YES |
| LAND-008 | As a guest, I want to try AI for free so I experience EHB's AI before paying. | 3 free AI questions/day for guests · then sign-up prompt. | NO |
| LAND-009 | As a guest who tries to buy, I want a gentle prompt to sign up — not a hard block. | Soft wall modal · explains WHY · preserves context (returns to product after sign-up). | YES |
| LAND-010 | As a visitor on slow internet, I want the page to load fast so I don't leave. | Low-bandwidth mode · text-first · images lazy-load · FCP <1.2s on 3G. | YES |

---

## INTEGRATION MAP — PUBLIC LANDING PAGE

| Connects To | How |
|---|---|
| **PSS** | "Get Started" → Sign Up → OTP → PSS L1 achieved → continues to PSS flow (UF-02) |
| **Home Dashboard** | "Sign In" (returning user) → Home Dashboard (UF-03) |
| **AI Marketplace** | AI float → guest L0 tier (3 questions/day) → upgrade prompt |
| **Industries (all 38)** | Industry grid → guest browse → soft wall → Sign Up |
| **DMO** | Suspended/banned account login → DMO status page |
| **STL** | Listings show STL badges even in guest mode (trust signal) |
| **Wallet** | Not touched as guest · activated post-signup |
| **Analytics** | Every screen + button tracked (conversion funnel · bounce · time-on-page) |

---

## EDGE CASE MASTER LIST (Cross-Screen)

| # | Edge Case | Handling |
|---|---|---|
| 1 | User has no internet mid-flow | "Connection lost" banner · form state preserved · auto-retry |
| 2 | User on shared/public device | "Login" doesn't persist session by default · "Remember me" opt-in |
| 3 | Two people sign up with same phone | First wins · second sees "already registered" → Login |
| 4 | User signs up but abandons mid-PSS | Account exists at PSS L1 · can resume later from where they left |
| 5 | Fraud: bot mass-signups | AI fraud detector · device fingerprint · CAPTCHA after 3 rapid attempts · rate limiting |
| 6 | User's CNIC already linked to another account | PSS L2 step catches this · "CNIC already registered" · fraud review |
| 7 | Underage user (under 13) | PSS flow detects · requires parental account linkage (HPS/OBS allow 13+ with parent) |
| 8 | User in unsupported region (Phase 1 = Pakistan only) | "EHB abhi sirf Pakistan mein · [country] coming soon · join waitlist" |
| 9 | App store version outdated | "Update required" soft gate · core browse still works |
| 10 | Accessibility: full screen-reader journey | Every screen tested · logical tab order · all CTAs labeled · skip links |

---

## NEXT FLOWS (What Comes After)

| From This Flow | Goes To | Flow ID |
|---|---|---|
| Sign Up complete (PSS L1) | PSS Verification Ladder (L1→L10) | UF-02 |
| Login success | Home Dashboard | UF-03 |
| Guest "Buy" soft wall → Sign Up | PSS then back to product | UF-02 → UF-10 (Buyer Purchase) |
| Industry detail → Sign Up as seller | PSS then CRB Seller Onboarding | UF-02 → UF-09 |

---

## DOCUMENT STATUS

- **Created:** 2026-05-13
- **Flow ID:** UF-01
- **Owner:** Founder · Frontend Engineer (builds Sprint 1 Day 1-2)
- **Status:** Detailed · ready for design + build
- **Companion:** USER-FLOW-MAPS-COMPLETE.md (flow #1 high-level) · EHB-UIUX-PROTOTYPE.html (visual)
- **Next flow to detail:** UF-02 (PSS Verification Ladder) — the screen after "Get Started"
