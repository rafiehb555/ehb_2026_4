# EHB Dev AI Page — UX Flow (LOCKED)

> **Status:** LOCKED v1.0 · 2026-05-04
> **Route:** `/dev-ai`
> **Owner:** Founder + Design + Frontend
> **Implementation:** `apps/web/app/dev-ai/page.tsx` + `components/ai/dev-ai-*.tsx`
> **Parent:** `10-ai-system/PRODUCTION-BLUEPRINT.md`

---

## 🔒 Lock statement

The `/dev-ai` page UX, layout, components, filters, and user flow are **LOCKED**. Any change to:
- Layout structure (3-pane: sidebar + main + right panel)
- Hero command center (mode chips · live counter · STL filter · intent strip · input)
- Live Canvas behavior or module artifacts
- Right panel states (closed/mini/full)
- Sidebar sections or order
- Keyboard shortcuts
- Auto-action wiring (intent → canvas/voice/scheduler)

…must update this file + linked component files in the SAME task.

---

## 🏗 Layout structure

```
┌─────────────────────────────────────────────────────────────────────┐
│ TOP NAV (sticky)                                  [🤖 EHB Dev AI]   │
├──────────┬──────────────────────────────────────────┬──────────────┤
│          │                                          │              │
│ LEFT     │         MAIN CONTENT AREA                │ RIGHT PANEL  │
│ SIDEBAR  │                                          │ (3 states)   │
│          │  Hero (icon + heading + Package card)   │              │
│ ~280px   │  ┌──────────────────────────────────┐    │ - closed:    │
│ sticky   │  │ STL Filter Strip                 │    │   FAB only   │
│          │  │ All + L1...L10 (11 buttons)      │    │ - mini:      │
│ - Plan   │  └──────────────────────────────────┘    │   bottom-    │
│ - Modes  │  ┌──────────────────────────────────┐    │   right card │
│ - 6 Mods │  │ Command Center                   │    │ - full:      │
│ - Settgs │  │  Mode chips · Live counter       │    │   right slide│
│ - Stats  │  │  Active modes summary line       │    │   ~440px     │
│ - Acct   │  │  Intent strip (9 buttons)        │    │              │
│          │  │  Input row · 🎤 · Ask →          │    │ Header:      │
│          │  │  Hint line                       │    │ 🔊 + 🪟 + 🗑+│
│          │  └──────────────────────────────────┘    │ -  + ✕      │
│          │  Trending chips                          │              │
│          │  ───────────────────────────────         │ Messages     │
│          │  🪟 LIVE CANVAS (when toggled ON)        │ (scrollable) │
│          │  ───────────────────────────────         │              │
│          │  Section 02 — What is EHB Dev AI?        │ Pending Q    │
│          │  Section 03 — 6 Modules                  │ boxes        │
│          │  Section 04 — 3 Modes                    │              │
│          │  Section 05 — Multi-AI Box transparency  │ Input row    │
│          │  Section 06 — Pricing teaser             │ (sticky bot) │
│          │  Section 07 — Trust + Safety             │              │
│          │  Section 08 — Final CTA                  │              │
└──────────┴──────────────────────────────────────────┴──────────────┘
```

Responsive: sidebar collapses to drawer on `<lg`. Right panel becomes full-screen on `<sm`.

---

## 🎯 The full user journey (12 stages)

### Stage 1 — Land on `/dev-ai`

User clicks "EHB Dev AI" from anywhere (top nav pill OR Section 7.5 home card OR `/industries/ai` redirect).

**Initial state:**
- Sidebar visible (lg+) or drawer button (mobile)
- Hero with gold AI bot icon · "One AI brain. 6 modules. 37 industries."
- Right column: Current Plan card (L0 Free · 1/3 questions · 8/30d memory · Upgrade CTA)
- STL filter: **All** active (default — 10 levels)
- Mode chips: **Assistant + Agent** active (Robot locked at L9+)
- Intent strip: **All** active (default — AI decides)
- Live agent counter: ~127 (random base, fluctuates with active modes)
- Right panel: **closed** (just the FAB bottom-right)
- Live Canvas: **OFF**

### Stage 2 — Set filters (optional)

User can pre-filter to narrow what AI shows:

**STL filter:**
- "All" → all 10 trust levels
- L5+L6+L7 → only Pro+ tier providers
- Click "All" again to reset

**Intent strip — what user wants:**
- "All" (default) → AI mixes everything
- "Find" → results only, no chat fluff
- "Ask" → chat Q&A only
- "Live" → real-time data
- "Plan" → schedule/timeline (auto-opens canvas)
- "Fill" → form/profile (auto-opens canvas)
- "Buy" → cart/checkout (auto-opens canvas)
- "Create" → generate output (auto-opens canvas)
- "Voice" → triggers mic + auto-enables voice output

**Mode chips:**
- Assistant L0+ (always on for free users)
- Agent L7+ (default on for demo, real users at L7+)
- Robot L9+ (locked, click → `/ai-subscription`)

Auto-actions on intent click:
| Intent | Auto-action |
|--------|-------------|
| Voice | Opens mic immediately |
| Find / Plan / Fill / Buy / Create / Live | Auto-toggles Live Canvas ON |

### Stage 3 — Type or speak query

**Text path:**
- Type in input (rotating placeholder cycles 6 prompts every 3.5s)
- Enter OR click "Ask →"

**Voice path:**
- Click 🎤 mic button
- Speak — Web Speech API transcribes → fills input
- Enter or Ask

**Trending shortcut:**
- Click any of 4 trending chips → directly submits

### Stage 4 — Submit triggers

On submit:
1. STL filter array + Intent array passed as context to `panel.ask()`
2. User message appended to right panel with filter badges
3. Right panel slides in from right (full state)
4. AI thinking indicator (●●● pulsing)
5. **No page redirect** — user stays on `/dev-ai`
6. Auto-enable canvas if intent is action-y
7. Auto-enable voice output if Voice intent

### Stage 5 — AI clarifying chain

If query matches a module with confidence ≥ 0.6:

```
AI: "Samjh gaya. Aap [Module] ke baray mein pooch rahe ho.
     [STL note if filter set] [Intent note if filter set]
     2-3 chhoti baatein puchni hain..."

→ Q1 boxes appear (e.g. WMS: "Sar dard kahan zyada hai?")
   Options: Pura sar / Aadha sar / Aankhon ke peechay / Garden ke piche

User clicks an option:
→ AI: "Acha note kiya. Eik aur baat:"
→ Q2 (severity)
→ Q3 (extra symptoms)
→ Final answer with module routing badge
```

If query is ambiguous (matches 2+ modules):
- AI shows "Multiple options matched" clarification
- User picks one → that module's chain starts

If query is unclear:
- AI shows broad category picker (6 modules to choose from)

### Stage 6 — Canvas renders (if ON)

Main content area shows Live Canvas above "What is" section. Canvas content is driven by `activeModule`:

| Module | Canvas |
|--------|--------|
| WMS (health) | 3 doctor cards · STL pills · Book → buttons |
| OLS (legal) | 3 lawyer cards · spec/fee/slot · Consult → |
| HPS (education) | 3 books with progress bars · Open → |
| JPS (career) | 3-step Resume builder form (personal → exp → skills) |
| GSM (business) | 3 product cards · Add to cart · live total · Checkout |
| FRX (franchise) | 3 tier compare cards · Apply → |
| (default) | Delivery scheduler (address + date + time slot) |

### Stage 7 — Voice output (if ON)

When 🔊 speaker toggle is ON in right panel header:
- Every new AI message auto-spoken via `window.speechSynthesis`
- Rate 1.05x · English voice
- Toggle off → cancel current utterance
- Visual: green pulse dot when speaking

### Stage 8 — Right panel states

User can switch panel state:
- **Full** (default after open) — 440px right slide-in
- **Mini** — 300px bottom-right card with last message preview
- **Closed** — 56px gold FAB bottom-right

State transitions:
- Open: from FAB click OR auto-open on user submit
- Minimize: top-right `_` button OR `Esc` key when full
- Close: top-right `✕` button OR FAB toggles closed
- Re-expand from mini: top-right ⊕ button OR tap the card body
- Re-open from closed: tap FAB

### Stage 9 — Continue conversation

In right panel:
- Scroll up to see history
- Type next message at the bottom (input row sticky)
- Voice mic in input row
- Send button (gold) OR Enter
- Clear chat (🗑) in header — resets messages + pendingQuestion

### Stage 10 — Action from canvas

User interacts directly with canvas artifacts (the AI's output):
- Doctor card → "Book →" → confirms appointment with green glow
- Product card → "+ Add" → live cart total updates → "Checkout →"
- Resume form → fill 3 steps → "Generate CV"
- Schedule form → fill address/date/time → confirm

**Cross-module:** can clear chat + ask new question → canvas re-renders for new module.

### Stage 11 — Sidebar interactions

Left sidebar always available:
- **AI Mode toggle** (top) — opens/closes right panel
- **Plan card** — see quota, upgrade
- **Active Modes** — visual status (no toggle, mirrors hero chips)
- **6 Modules** — quick-jump to industry pages
- **Settings** — voice / memory / halal / notifications / dark / language toggles
- **This Week stats** — usage at a glance
- **Account** — profile / billing / help / quality / privacy / logout

### Stage 12 — Upgrade journey

Triggered by:
- Quota hit (1/3 → 2/3 → 3/3 with progress bar in sidebar)
- Mode locked (Robot click → `/ai-subscription`)
- Free filter overflow (User picks L8+ on free → upgrade hint)
- Hero "Upgrade to L1" gold CTA in package card
- Sidebar "Upgrade to L1 — $10/mo" CTA

All routes go to `/ai-subscription` page (11 plans, monthly/yearly toggle).

---

## ⌨️ Keyboard shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Submit query (when input focused) |
| `Esc` | Minimize right panel (when full) |
| (planned) `Cmd/Ctrl + K` | Focus the input from anywhere |
| (planned) `/` | Quick-open right panel |

---

## 📱 Responsive breakpoints

| Width | Sidebar | Right panel | Hero columns | Filter strips |
|-------|---------|-------------|--------------|---------------|
| `<sm` (<640) | Drawer (FAB toggle) | Full-screen | Stacked | Wrap |
| `sm-lg` (640-1023) | Drawer | 420px | 2-col | Wrap |
| `lg+` (1024+) | Sticky 256px | 440px | 3-col (icon+heading+package) | Wrap |
| `xl+` (1280+) | Sticky 288px | 440px | 3-col | Single row |
| `2xl+` (1536+) | Sticky 288px | 480px | 3-col with extra padding | Single row |

---

## 🎨 Component map

| Component | File | Purpose |
|-----------|------|---------|
| `DevAiSidebar` | `dev-ai-sidebar.tsx` | Left sidebar with all options |
| `DevAiSidePanel` | `dev-ai-side-panel.tsx` | Right panel · 3 states · TTS · Canvas toggles |
| `DevAiPanelProvider` | `dev-ai-panel-context.tsx` | Global state (mode/messages/voice/canvas) |
| `useDevAiPanel` | `dev-ai-panel-context.tsx` | Hook to access state from any component |
| `DevAiLiveCanvas` | `dev-ai-canvas.tsx` | Main-area artifact renderer (6 module canvases + scheduler) |
| `DevAiLandingPage` | `app/dev-ai/page.tsx` | Hero + filters + sections + canvas mount |
| `EhbDevAiCard` | `components/home/dev-ai-card.tsx` | Section 7.5 promo card on home |

---

## 🔁 State diagram

```
┌─────────────────┐
│ closed (FAB)    │ ◄────────┐
└────┬────────────┘          │
     │ open()                │ close()
     ▼                       │
┌─────────────────┐          │
│ full (440px)    │──────────┤
└────┬────────────┘          │
     │ minimize() / Esc      │
     ▼                       │
┌─────────────────┐          │
│ mini (300px)    │──────────┘
└─────────────────┘
     │ open() (tap card)
     ▲
     └──── back to full
```

---

## ✅ Acceptance checklist (100% UX ready)

- [x] Top nav has gold "🤖 EHB Dev AI [NEW]" pill (desktop + mobile)
- [x] Section 7.5 home card routes to `/dev-ai`
- [x] `/industries/ai` redirects to `/dev-ai`
- [x] Hero shows headline + subline + Current Plan card
- [x] STL filter strip with 11 buttons (All + L1-L10) — colored even inactive
- [x] Mode chips (Assistant/Agent/Robot) with live agent counter
- [x] Intent strip (All + 8 intents) with auto-actions on click
- [x] Input row with rotating placeholder + voice + send
- [x] Trending chips below
- [x] Right panel with 3 states (closed/mini/full)
- [x] Right panel header has 🔊 TTS + 🪟 Canvas toggles
- [x] Right panel input row sticky at bottom
- [x] Multi-step diagnostic follow-up question chains (WMS/OLS/HPS)
- [x] Live Canvas renders module-specific artifacts (6 modules + default scheduler)
- [x] Filters (STL + Intent) wired into `panel.ask()` context
- [x] Voice intent click triggers mic immediately
- [x] Action intents auto-enable canvas
- [x] Sidebar with Plan + Modes + 6 Modules + Settings + Stats + Account
- [x] Sidebar AI Mode toggle opens/closes right panel
- [x] Mobile drawer for sidebar with FAB trigger
- [x] Esc key minimizes panel
- [x] Plan upgrade CTAs route to `/ai-subscription`
- [x] Settings toggles persist for session (in-memory)
- [x] All page sections (Hero · Canvas · What is · Modules · Modes · Transparency · Pricing · Safety · CTA)

---

## 🔗 Linked

- `10-ai-system/PRODUCTION-BLUEPRINT.md` — full system blueprint
- `10-ai-system/EHB-DEV-AI-MASTER-PLAN.md` — original master plan
- `15-ui-system/HOME-PAGE-DESIGN.md` — home page (where Section 7.5 + 2.5 cards live)
- `15-ui-system/SECTION-CATALOG.md` — Section 7.5 spec
- `15-ui-system/UIUX-AUTO-SAVE-PROTOCOL.md` — change-management rule

---

*EHB Dev AI Page UX Flow v1.0 · LOCKED 2026-05-04 · Owner: Founder + Design + Frontend*
