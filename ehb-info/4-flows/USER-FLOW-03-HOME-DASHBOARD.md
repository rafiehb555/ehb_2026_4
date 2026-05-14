# USER FLOW 03 — EHB HOME DASHBOARD (Logged-In Home Page)

**Flow ID:** UF-03
**Date:** 2026-05-13
**Status:** Detailed · v1.0 · built by ehb-uiux-prototype-auto-builder skill (Founder Auto-Mode)
**Entry Point:** User logs in (from UF-01 Screen 3) OR completes PSS L1 (from UF-02)
**Exit Points:** Any industry · any department action · settings · profile · logout
**Theme:** MS Fluent (public user) — switches to iOS Diamond if user is also a franchise owner
**Owner:** Founder · Frontend Engineer (Sprint 1)

---

## OVERVIEW

The **Home Dashboard** is the real "home page" of EHB — what every logged-in user sees first.
It is the universal hub from which a user reaches everything: their services, their purchases,
all 38 industries, AI tools, wallet, and settings.

**Founder lock — the universal layout:**
- Logo: always top-left
- Profile button: always top-right
- AI chat float: always bottom-right
- Same layout for EVERY user (zero confusion when switching contexts)
- Two clear sections: "What I'm Providing" (sells) · "What I'm Consuming" (buys)

**Accessibility-first:** voice navigation · icon-first mode · Urdu+English · large-text · screen-reader.

---

## SCREEN MAP

```
              ┌─────────────────────────────────────┐
              │  SCREEN 1: HOME DASHBOARD (main)     │
              │  The logged-in home page             │
              └──────────────────┬──────────────────┘
                                 │
   ┌───────────┬────────────┬────┼─────┬────────────┬──────────────┐
   ▼           ▼            ▼    ▼     ▼            ▼              ▼
┌────────┐ ┌─────────┐ ┌────────┐ ┌──────┐ ┌──────────┐ ┌──────────────┐
│SCREEN 2│ │SCREEN 3 │ │SCREEN 4│ │SCR 5 │ │ SCREEN 6 │ │  SCREEN 7    │
│Providing│ │Consuming│ │Industry│ │Wallet│ │ Notif.   │ │  Settings    │
│ detail │ │ detail  │ │drill-in│ │ view │ │ center   │ │  + Profile   │
└────────┘ └─────────┘ └────────┘ └──────┘ └──────────┘ └──────────────┘
```

---

## SCREEN 1: HOME DASHBOARD (Main) — The Logged-In Home Page

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ [E] EHB        [اردو/EN] [🔔3] [MR ▾]                       │  ← Header (logo L · profile R · LOCKED)
├────────────────────────────────────────────────────────────┤
│  Salam, Muhammad Rafi                                      │  ← Welcome strip
│  🟢 PSS L4   ⭐ STL 78   💰 PKR 12,400                      │  ← Trust + wallet at a glance
├────────────────────────────────────────────────────────────┤
│  📤 What I'm Providing (services you sell)                 │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐         │
│  │ 🎓 Tutoring  │ │ 🛒 My Shop   │ │  + Add a     │         │
│  │ HPS · STL 82 │ │ GSM · STL 75 │ │   service    │         │
│  │ 3 active     │ │ 12 listings  │ │              │         │
│  └──────────────┘ └──────────────┘ └──────────────┘         │
├────────────────────────────────────────────────────────────┤
│  📥 What I'm Consuming (services you buy)                  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐         │
│  │ 🏥 My Doctor │ │ 🔧 Home Serv.│ │  Browse all  │         │
│  │ WMS          │ │ ELS          │ │  38 indust.  │         │
│  │ next: 18 May │ │ 1 pending    │ │              │         │
│  └──────────────┘ └──────────────┘ └──────────────┘         │
├────────────────────────────────────────────────────────────┤
│  🤖 AI suggests:                                           │
│  "Your tutoring STL can reach 85 — complete CRB refill"    │  ← AI Suggested Actions
│  [ Do it now ]                                             │
├────────────────────────────────────────────────────────────┤
│  Quick actions:  [Pay] [Withdraw] [File complaint] [AI]    │  ← Quick action grid
└────────────────────────────────────────────────────────────┘
                                              [🤖] ← AI float (LOCKED)
```

### Every Button + Where It Leads

| # | Element | Action → Destination |
|---|---|---|
| 1 | EHB Logo | Stays / scrolls to top of Home Dashboard |
| 2 | Language switcher | Toggle Urdu ↔ English (RTL flip) · stays |
| 3 | Notification bell (badge: 3) | → SCREEN 6 (Notification Center) |
| 4 | Profile button "MR ▾" | → SCREEN 7 (Settings + Profile) |
| 5 | PSS L4 badge | → PSS detail (UF-02 — upgrade ladder) |
| 6 | STL 78 badge | → STL detail (score breakdown + recovery path) |
| 7 | Wallet "PKR 12,400" | → SCREEN 5 (Wallet view) |
| 8 | "Tutoring" providing card | → SCREEN 2 (Providing detail — HPS tutoring) |
| 9 | "My Shop" providing card | → SCREEN 2 (Providing detail — GSM shop) |
| 10 | "+ Add a service" card | → CRB seller onboarding (UF-09) |
| 11 | "My Doctor" consuming card | → SCREEN 3 (Consuming detail — WMS) |
| 12 | "Home Services" consuming card | → SCREEN 3 (Consuming detail — ELS) |
| 13 | "Browse all 38 industries" card | → SCREEN 4 (Industry drill-down grid) |
| 14 | AI suggestion "Do it now" | → CRB refill flow (auto-deep-links to the exact action) |
| 15 | Quick action "Pay" | → Wallet pay flow |
| 16 | Quick action "Withdraw" | → Wallet withdraw flow (AML check) |
| 17 | Quick action "File complaint" | → DMO complaint form |
| 18 | Quick action "AI" | → AI Marketplace (user's subscription tier) |
| 19 | AI chat float | → AI panel (user's tier · Assistant/Agent/Robot) |

### Decision Point: What Does The User Want To Do?

```
User lands on Home Dashboard
   │
   ├─ "Manage what I sell" → tap a Providing card → SCREEN 2
   ├─ "Check what I bought" → tap a Consuming card → SCREEN 3
   ├─ "Find something new" → Browse all 38 → SCREEN 4
   ├─ "Money stuff" → Wallet / Pay / Withdraw → SCREEN 5
   ├─ "Something went wrong" → File complaint → DMO
   ├─ "Use AI tools" → AI float / AI quick action → AI Marketplace
   ├─ "Improve my trust" → AI suggestion / PSS / STL badge
   └─ "Settings" → Profile button → SCREEN 7
```

### Edge Cases — Screen 1

| Edge Case | Handling |
|---|---|
| Brand-new user (just did PSS L1, sells/buys nothing yet) | Empty-state cards: "Aap abhi tak kuch nahi bech rahe — service add karein" + big friendly CTA |
| User is illiterate / low-literacy | Icon-first mode auto-on if set · voice navigation button prominent · minimal text |
| User is also a franchise owner | Extra section appears: "My Franchise" → iOS Diamond themed card → franchise dashboard |
| User's PSS decayed (missed refill) | Banner at top: "PSS renew karein — kuch features paused" → re-verify CTA |
| User suspended by DMO | Dashboard read-only · banner: "Aap ka account review mein hai" → DMO status |
| Wallet balance is 0 | Wallet widget shows "PKR 0 — Top up karein" with a top-up CTA |
| Slow connection | Skeleton screens load first · cards fill in progressively · core layout instant |
| Notifications = 0 | Bell shows no badge · tapping shows "Koi nai notification nahi" |

---

## SCREEN 2: PROVIDING DETAIL (A Service The User Sells)

### What The User Sees

User tapped a "Providing" card (e.g., Tutoring under HPS).

```
┌────────────────────────────────────────────────────────────┐
│ ← 🎓 My Tutoring Service          [MR ▾]                    │
├────────────────────────────────────────────────────────────┤
│  HPS · Education     STL 82 ⭐    CRB L3 ✓                  │
│                                                            │
│  This month:  3 active students · PKR 18,000 earned        │  ← Performance summary
│  ┌──────────────────────────────────────────┐              │
│  │ Revenue split (per PKR 1,000):           │              │
│  │ You 800 · HQ 50 · Sub 20 · ... reserve   │              │  ← Revenue transparency
│  └──────────────────────────────────────────┘              │
│                                                            │
│  Your students:                                           │
│  • Ali (Grade 8 Math) — next session 16 May               │
│  • Sara (Grade 10 Physics) — next session 17 May          │
│  • Bilal (Matric prep) — next session 18 May              │
│                                                            │
│  [ Edit listing ]  [ Add availability ]  [ Pause service ]│
│                                                            │
│  🤖 AI: "Add 2 more time slots — 4 students searching     │
│         for your subject in your area this week."         │
└────────────────────────────────────────────────────────────┘
```

### Every Button + Destination

| Element | Action → Destination |
|---|---|
| Back arrow | → SCREEN 1 (Home Dashboard) |
| STL 82 badge | → STL breakdown for this service |
| CRB L3 badge | → CRB detail · refill schedule |
| Revenue split panel | → expands full breakdown (Wallet integration) |
| Student row | → student detail · session history · messaging |
| "Edit listing" | → listing editor (CRB-gated) |
| "Add availability" | → calendar editor |
| "Pause service" | → confirm modal → service paused (DMO logs) |
| AI suggestion | → directly opens availability editor with AI-prefilled slots |

### Edge Cases — Screen 2

| Edge Case | Handling |
|---|---|
| Service paused by DMO | Read-only · reason shown · appeal link |
| CRB refill due soon | Amber banner: "30 din mein CRB renew karein" |
| Zero students | "Abhi koi student nahi — AI marketing tips dekheinge?" |
| Negative review just received | AI surfaces it: "Ek review pe dhyan dein" with response helper |

---

## SCREEN 3: CONSUMING DETAIL (A Service The User Buys)

### What The User Sees

User tapped a "Consuming" card (e.g., My Doctor under WMS).

```
┌────────────────────────────────────────────────────────────┐
│ ← 🏥 My Doctor                    [MR ▾]                    │
├────────────────────────────────────────────────────────────┤
│  WMS · Health                                              │
│                                                            │
│  Dr. Ayesha Khan   PMDC ✓   STL 91 ⭐                       │  ← Provider trust shown
│  Next appointment: 18 May, 4:00 PM                         │
│  [ Reschedule ]  [ Message ]  [ Cancel ]                   │
│                                                            │
│  Past consultations:                                       │
│  • 02 May — General checkup — PKR 1,500 paid               │
│  • 10 Apr — Follow-up — PKR 800 paid                       │
│                                                            │
│  [ Book another appointment ]                              │
│                                                            │
│  🤖 AI Diagnosis: "Want a symptom pre-check before your    │
│     appointment?"  [ Start ]                               │
│                                                            │
│  Not satisfied? [ File a complaint ] → DMO                 │
└────────────────────────────────────────────────────────────┘
```

### Every Button + Destination

| Element | Action → Destination |
|---|---|
| Back arrow | → SCREEN 1 (Home Dashboard) |
| Provider STL/PMDC badge | → provider full profile |
| "Reschedule" | → calendar picker → confirm |
| "Message" | → in-app chat with provider |
| "Cancel" | → cancel flow (refund rules per DMO) |
| Past consultation row | → consultation detail · receipt · prescription |
| "Book another appointment" | → booking flow |
| AI Diagnosis "Start" | → AI Diagnosis module (subscription-gated) |
| "File a complaint" | → DMO complaint form (pre-filled with this provider) |

### Edge Cases — Screen 3

| Edge Case | Handling |
|---|---|
| Provider got suspended by DMO | "Yeh provider abhi unavailable — alternative dikhayein?" |
| Appointment is in <2 hours | Reschedule/cancel may have a fee · clearly shown |
| Payment pending | "PKR 800 pending — pay to confirm" |
| Provider STL dropped sharply | Soft warning: "Is provider ki trust kam hui — review karein" |

---

## SCREEN 4: INDUSTRY DRILL-DOWN (Browse All 38)

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ ← Browse Industries               [MR ▾]                   │
├────────────────────────────────────────────────────────────┤
│  🔍 [ Search any service... ]              [🎤 voice]      │
│                                                            │
│  Live now (Phase 1 & 2):                                   │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐    │
│  │ 🎓 │ │ 🛒 │ │ 💻 │ │ 🔧 │ │ 🏥 │ │ ⚖️ │ │ ✈️ │ │ 🌾 │    │
│  │HPS │ │GSM │ │OBS │ │ELS │ │WMS │ │LAW │ │TPS │ │AGR │    │
│  └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘    │
│                                                            │
│  Coming soon (Phase 3+): 30 more industries  [ See all ]   │
└────────────────────────────────────────────────────────────┘
```

### Every Button + Destination

| Element | Action → Destination |
|---|---|
| Back arrow | → SCREEN 1 (Home Dashboard) |
| Search bar | → AI-powered search results (STL-weighted) |
| Voice search | → speak → AI transcribes → results |
| Industry card (e.g. HPS) | → that industry's main dashboard (same universal layout) |
| "See all" Phase 3+ | → full 38-industry grid |

### Edge Cases — Screen 4

| Edge Case | Handling |
|---|---|
| Industry not live in user's city | "Aap ke shehar mein abhi nahi — waitlist join karein" |
| Search finds nothing | AI suggests closest matches + "post a request" option |
| Phase 3 industry tapped | "Coming soon — notify me when live" |

---

## SCREEN 5: WALLET VIEW

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ ← Wallet                          [MR ▾]                   │
├────────────────────────────────────────────────────────────┤
│  Balance:  PKR 12,400                  [PKR ▾]             │  ← currency (multi in Phase 2)
│  [ Top up ]   [ Withdraw ]   [ Send ]                      │
│                                                            │
│  Recent:                                                   │
│  ↗ +PKR 6,000  Tutoring payout         15 May              │
│  ↘ −PKR 1,500  Dr. Ayesha consultation 02 May              │
│  ↗ +PKR 5,000  Top-up via JazzCash     01 May              │
│                                                            │
│  🤖 AI: "You earn PKR 18k/mo but spend PKR 9k — want a     │
│         savings plan?"                                     │
└────────────────────────────────────────────────────────────┘
```

### Every Button + Destination

| Element | Action → Destination |
|---|---|
| Back arrow | → SCREEN 1 |
| Currency switcher | PKR / USD / AED / SAR (Phase 2 multi-currency) |
| "Top up" | → top-up flow (JazzCash · Easypaisa · UBL card · RAAST) |
| "Withdraw" | → withdraw flow (AML check) |
| "Send" | → send-to-user flow |
| Transaction row | → transaction detail · receipt |
| AI savings suggestion | → AI Business Advisor / savings planner |

### Edge Cases — Screen 5

| Edge Case | Handling |
|---|---|
| Withdrawal AML-flagged | "72-ghante review — DMO check kar raha hai" |
| Top-up failed | "Payment nahi hua — dobara koshish karein" + alt method |
| Reconciliation mismatch | Internal · user sees nothing · DMO Tier 3 alerted |

---

## SCREEN 6: NOTIFICATION CENTER

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ ← Notifications                   [MR ▾]                   │
├────────────────────────────────────────────────────────────┤
│  🔔 New student request — Grade 9 Math    2h ago  [View]   │
│  💰 Tutoring payout received PKR 6,000    1d ago  [View]   │
│  ⭐ Your STL went up to 78!               2d ago           │
│  📋 CRB refill due in 30 days             3d ago  [Renew]  │
└────────────────────────────────────────────────────────────┘
```

| Element | Action → Destination |
|---|---|
| Back arrow | → SCREEN 1 |
| Notification "View" | → deep-links to the relevant screen |
| "Renew" (CRB) | → CRB refill flow |
| Mark all read | clears badges |

### Edge Cases — Screen 6
- No notifications → friendly empty state
- Urgent (DMO action) notification → pinned top, red

---

## SCREEN 7: SETTINGS + PROFILE

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ ← Profile & Settings              [MR ▾]                   │
├────────────────────────────────────────────────────────────┤
│  Muhammad Rafi    🟢 PSS L4    ⭐ STL 78                     │
│  +92 346 4385703 · rafi.ehb@gmail.com                      │
│  [ Upgrade PSS → L5 ]                                      │
│                                                            │
│  Preferences:                                              │
│  Language:      [اردو ▾]                                   │
│  Theme:         [MS Fluent ▾]                              │
│  Accessibility: ☐ Voice-first  ☐ Large text  ☐ High contrast│
│  Notifications: ☑ Push  ☑ SMS  ☐ Email                     │
│                                                            │
│  [ My Certificates ]  [ Help / Support ]  [ Log out ]      │
└────────────────────────────────────────────────────────────┘
```

| Element | Action → Destination |
|---|---|
| Back arrow | → SCREEN 1 |
| "Upgrade PSS" | → PSS verification ladder (UF-02) |
| Language dropdown | switches app language live |
| Theme dropdown | switches theme (if user has permission) |
| Accessibility toggles | apply instantly across all screens |
| "My Certificates" | → blockchain-verified certificate gallery |
| "Help / Support" | → AI support → DMO if escalation needed |
| "Log out" | → confirm → back to UF-01 (Public Landing) |

### Edge Cases — Screen 7
- PSS at L10 → "Upgrade" hidden, shows "Highest level"
- Theme locked for role → dropdown disabled with explanation

---

## COMPLETE FLOW DIAGRAM (Mermaid)

```mermaid
flowchart TD
    LOGIN([Login success / PSS L1 done]) --> S1[SCREEN 1: Home Dashboard]

    S1 -->|Providing card| S2[SCREEN 2: Providing detail]
    S1 -->|Consuming card| S3[SCREEN 3: Consuming detail]
    S1 -->|Browse all 38| S4[SCREEN 4: Industry drill-down]
    S1 -->|Wallet| S5[SCREEN 5: Wallet view]
    S1 -->|Bell| S6[SCREEN 6: Notifications]
    S1 -->|Profile| S7[SCREEN 7: Settings + Profile]
    S1 -->|AI float| AI([AI Marketplace])
    S1 -->|Quick: complaint| DMO([DMO complaint form])

    S2 -->|Add service| CRB([CRB seller onboarding UF-09])
    S2 -->|back| S1
    S3 -->|Book / complaint| DMO
    S3 -->|back| S1
    S4 -->|Industry card| IND([Industry main dashboard])
    S4 -->|back| S1
    S5 -->|Top-up / withdraw| WALLET([Wallet flows])
    S5 -->|back| S1
    S6 -->|deep link| S1
    S7 -->|Upgrade PSS| PSS([PSS ladder UF-02])
    S7 -->|Log out| LANDING([UF-01 Public Landing])
```

---

## USER STORIES — HOME DASHBOARD

| ID | Story | Acceptance Criteria | Pilot Critical |
|---|---|---|---|
| HOM-001 | As a user, I want one home page that shows what I sell AND what I buy so I'm never confused. | Two clear sections: Providing + Consuming · profile always top-right · same layout always. | YES |
| HOM-002 | As a seller, I want to see my service performance at a glance so I know how I'm doing. | Providing card shows STL · CRB · active count · earnings this month. | YES |
| HOM-003 | As a buyer, I want to see my upcoming bookings so I don't miss them. | Consuming card shows next appointment/delivery date prominently. | YES |
| HOM-004 | As a user, I want AI to suggest my next best action so I improve without guessing. | AI Suggested Actions card · one clear suggestion · one-tap "Do it now" deep-link. | YES |
| HOM-005 | As an illiterate user, I want voice navigation so I can use my home page without reading. | Voice button present · icon-first mode toggle · minimal-text layout. | YES |
| HOM-006 | As a user, I want my wallet balance visible on home so I always know my money. | Wallet amount in welcome strip · tap → full wallet. | YES |
| HOM-007 | As a user, I want to reach all 38 industries from home so I can find any service. | "Browse all 38" card → industry grid → drill into any industry. | YES |
| HOM-008 | As a franchise owner, I want my franchise visible on home so I manage it from one place. | If user is franchise owner, extra "My Franchise" section appears (iOS Diamond theme). | NO |
| HOM-009 | As a user, I want the profile button always in the same place so switching screens never confuses me. | Profile button top-right on EVERY screen across web + mobile + all themes. | YES |
| HOM-010 | As a user with a problem, I want to file a complaint in one tap from home. | "File complaint" in quick actions → DMO form. | YES |

---

## INTEGRATION MAP — HOME DASHBOARD (Rule 11 — ALL connections)

### Connects TO (downstream)
- **PSS** — badge tap → PSS ladder (UF-02)
- **STL** — badge tap → score breakdown + recovery
- **CRB** — "Add service" → seller onboarding · refill prompts
- **Wallet** — balance widget · quick Pay/Withdraw
- **DMO** — "File complaint" quick action
- **AI Marketplace** — AI float · AI quick action · AI Suggested Actions
- **All 38 Industries** — "Browse all" → industry drill-down → industry dashboards
- **Franchise** — "My Franchise" section (if franchise owner)

### Connects FROM (upstream)
- **UF-01 (Public Landing)** — Sign In → here
- **UF-02 (PSS Ladder)** — PSS L1 done → here
- **Notifications** — deep-links back into here

### Department Links (complete)
PSS · CRB · JPS · DMO · Wallet · Franchise · AI Marketplace · Admin Panel (read sync) · STL · Blockchain (certificates) · Home Dashboard (self)

### Industry Links (complete)
All 38 industries reachable via drill-down · Phase 1 (HPS/GSM/OBS/ELS) deep · Phase 2 (WMS/LAW/TPS/AGR) · Phase 3+ (30 catalog)

---

## ADMIN PANEL — PARALLEL BUILD (Rule 11)

Built in the same pass as the Home Dashboard:

| Admin Panel Section | What It Does | Status |
|---|---|---|
| Home Dashboard Config Viewer | View/edit any user's dashboard config (providing/consuming/preferences) | done |
| User Activity Monitor | Logins · DAU/MAU · time-on-dashboard · feature usage | done |
| AI Suggestion Performance | Which AI suggestions get acted on · conversion rate | done |
| Empty-State Funnel | New users with 0 services — onboarding nudge effectiveness | partial |
| Accessibility Usage Stats | How many users use voice-first / icon-first / large-text | done |
| Theme Distribution | Which themes users pick · per role | done |
| Quick-Action Heatmap | Which quick actions are tapped most | done |

---

## DOCUMENT STATUS

- Created: 2026-05-13
- Flow ID: UF-03
- Built by: ehb-uiux-prototype-auto-builder skill v2.0 (Founder Auto-Mode)
- Owner: Founder · Frontend Engineer (Sprint 1)
- Companion: EHB-UIUX-PROTOTYPE.html (UF03 in EHB_DATA) · ehb-home-dashboard-auto-architect skill
- Next flow to detail: UF-02 (PSS Verification Ladder) — connects UF-01 → UF-03
