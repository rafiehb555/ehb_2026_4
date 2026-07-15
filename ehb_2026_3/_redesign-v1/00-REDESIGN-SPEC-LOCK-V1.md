# 🎨 EHB AI · UI Redesign Spec v1.0 (handoff to dev team)

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Authority:** Founder Muhammad Rafi · directive *"jo pahly design ka demo bnya hya ha · usko re-design karo sary ko · new plan k sath"*
> **Use:** dev team takes this + HTML prototype → builds production UI in `apps/web/`
> **Companion:** `01-PROTOTYPE-INDEX.html` (visual mockup · open in browser)
> **Driven by:** AI-Ocean Topology Lock + Education AI V1 Production Blueprint + Execution OS

---

## 0. THE ONE CHANGE

```
OLD: EHB super-app with industries as primary surface
NEW: EHB AI as the OS · AI Widget is the primary surface
     Education AI visible · 37 other industries hidden via env flag
     "Teacher feel" not "chatbot feel"
```

---

## 1. WHAT GETS REDESIGNED (4 pages V1)

| # | Page | Path | Purpose |
|---|---|---|---|
| 1 | **Home** | `/` | Public · anonymous + logged-in · AI-first hero |
| 2 | **Education AI Home** | `/education` | Class/subject selection · entry to learning |
| 3 | **Learning Page** | `/education/learn/[subjectId]` | 🌟 THE HERO PAGE · 3-panel · book + AI tutor + nav |
| 4 | **Student Dashboard** | `/dashboard` | 6 widgets · progress · AI feedback · streaks |

Other 38+ pages: HIDDEN via env flag (`NEXT_PUBLIC_V1_ONLY=education`). Code stays · routes return 404 for V1.

---

## 2. DESIGN TOKENS (locked · do not deviate)

```css
/* Colors · per existing theme.ts */
--bg-base:       #0C0E1A   /* page background */
--bg-card:       #13162A   /* card surface */
--bg-card-2:    #1A1D33   /* nested card */
--accent-primary: #7B6EF6  /* primary purple · AI accent */
--accent-teal:    #2BBFA0  /* success · positive */
--accent-amber:   #F0A030  /* warning · attention */
--accent-binance: #F0B90B  /* binance gold · CTA */
--text-high:     #F0F2FA
--text-mid:      #A3A7BD
--text-low:      #6B6F87

/* Typography */
font-family: "DM Sans", "Inter", system-ui, sans-serif;
--font-urdu: "Noto Nastaliq Urdu", serif;

/* Radius */
--r-card:  12px
--r-input:  8px
--r-chip:   5px

/* Shadows · plastic coating */
--shadow-card: 0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04);
--shadow-glow: 0 0 32px rgba(123,110,246,0.3);

/* Motion · 200ms standard */
--ease: cubic-bezier(0.4, 0, 0.2, 1);
```

---

## 3. PAGE 1 · HOME (AI-first hero)

### 3.1 · Layout

```
┌────────────────────────────────────────────────────────────────────┐
│  [EHB AI logo]    🇵🇰 PK  🇬🇧 EN ▾    [Login]  [Signup primary]    │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ROW 1 · HERO (NEW · the AI search bar)                           │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  EHB AI                                                       ││
│  │  AI for Every Pakistani · One Platform                        ││
│  │                                                                ││
│  │  ┌────────────────────────────────────────────────────────┐ ││
│  │  │  🎤  Aap kya seekhna chahte hain?              🔍       │ ││
│  │  └────────────────────────────────────────────────────────┘ ││
│  │                                                                ││
│  │  [📚 Padhao] [🧮 Math]  [📖 Urdu] [🔬 Science] [⚡ Crash]    ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                    │
│  ROW 2 · INDUSTRIES (demoted · only Education prominent for V1)   │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  Apni industry chunein                                        ││
│  │                                                                ││
│  │  ┌────────────┐  ┌──────────┐  ┌──────────┐  ...              ││
│  │  │ 📚         │  │ 🩺 (off) │  │ ⚖️ (off) │                   ││
│  │  │ Education  │  │ Medical  │  │ Legal    │                   ││
│  │  │ AI         │  │ Coming   │  │ Coming   │                   ││
│  │  │ ✨ ACTIVE  │  │ Phase 2  │  │ Phase 2  │                   ││
│  │  └────────────┘  └──────────┘  └──────────┘                   ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                    │
│  ROW 3 · WHY EHB AI (3 cards)                                     │
│   [🧠 Teacher feel · NOT chatbot]                                  │
│   [🇵🇰 Pakistan-first · UR + EN + Roman UR]                       │
│   [🔒 Trust-verified · STL system]                                 │
│                                                                    │
│  ROW 4 · HOW IT WORKS (4 steps)                                   │
│   1. Signup (1 min)  →  2. Pick subject  →                         │
│   3. AI tutors you  →  4. Quiz · grow                              │
│                                                                    │
│  FOOTER · privacy · ToS · contact · concepts                      │
└────────────────────────────────────────────────────────────────────┘

[🤖 AI Widget floating bottom-right · always visible]
```

### 3.2 · Hero behavior
- **Search bar:** large · auto-focus on load · suggestion chips below
- **Voice button (🎤):** click → mic permission → realtime transcription
- **Suggestion chips:** click → opens Education AI with that intent
- **Logged-in:** hero shows "Welcome back · resume Math chapter 5?"

### 3.3 · Mobile (≤768px)
- Hero takes full first viewport
- Search bar full-width
- Suggestion chips horizontal scroll
- Industries row 2 · 2 columns
- Bottom nav: Home · Learn · Dashboard · Profile

---

## 4. PAGE 2 · EDUCATION AI HOME

### 4.1 · Layout

```
┌────────────────────────────────────────────────────────────────────┐
│  [← Home]   📚 EHB Education AI            [👤 Salman Ahmed]      │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  Aap konsi class me hain?                                          │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐            │
│  │ 1    │ │ 2    │ │ 3    │ │ 4    │ │ 5 ✓  │ │ ...  │            │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘            │
│                                                                    │
│  Konsa subject?                                                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │ 🧮 Math       │  │ 🔬 Science   │  │ 📖 English   │              │
│  │ Last: Ch 4    │  │ Last: Ch 2   │  │ Not started  │              │
│  │ 60% complete  │  │ 30% complete │  │ ─            │              │
│  │ [Resume]      │  │ [Resume]     │  │ [Start]      │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │ 📜 Urdu       │  │ 🕌 Islamiat  │  │ 🌍 Pak Stud  │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                    │
│  AI ki taraf se aaj ka tip:                                        │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │ 💡 Kal aap Math Ch 4 me 'fractions' me struggle ho rahe the.  ││
│  │    Aaj ELI5 mode me try karein? 5 minute me ho jaayega.       ││
│  │    [Try Now]  [Skip]                                          ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                    │
└────────────────────────────────────────────────────────────────────┘
```

---

## 5. PAGE 3 · LEARNING PAGE 🌟 (THE HERO · 3-panel)

### 5.1 · Desktop layout (1280px+)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [← Subjects] Math · Class 5 · Ch 4 · Fractions    [👤]    🔥 7-day streak │
├──────────────────┬───────────────────────────────────┬──────────────────────┤
│                  │                                   │                      │
│  LEFT (240px)    │     CENTER (flex)                 │    RIGHT (360px)     │
│                  │                                   │                      │
│  📚 Subjects     │   📖 Chapter 4: Fractions         │   🤖 AI Teacher      │
│   • Math ✓       │                                   │                      │
│   • Science      │   Fractions wo numbers hain jo    │   ┌─────────────────┐│
│   • English      │   poora number ko hisson me        │   │ Mode:           ││
│   • Urdu         │   divide karte hain.               │   │ ○ Explain        ││
│                  │                                   │   │ ● ELI5 ✓         ││
│  📑 Chapters     │   ┌─────────────────────────┐     │   │ ○ Summary        ││
│   • Ch 1 ✓       │   │  ½  ¼  ¾                │     │   │ ○ Quiz me        ││
│   • Ch 2 ✓       │   │  Yeh fractions hain     │     │   │ ○ Crash mode     ││
│   • Ch 3 ✓       │   │                         │     │   └─────────────────┘│
│   • Ch 4 ▶       │   │  Aadha · paauwa ·       │     │                      │
│   • Ch 5         │   │  paun · saara           │     │   AI says:           │
│                  │   └─────────────────────────┘     │                      │
│  📌 Notes (3)    │                                   │   "Imagine roti hai. ││
│  🔖 Bookmarks(2) │   Example:                        │    Aadhi roti = ½    ││
│  📊 Progress     │   Aap ke pas 1 pizza hai.         │    Quarter roti = ¼  ││
│  🕐 Recent       │   Aap ne 4 doston me share ki.    │    3 quarters = ¾    ││
│                  │   Har dost ko kitni mili?         │    Roti hi sab kuch  ││
│                  │   ¼ pizza har dost ko mili.       │    samjhati hai 😊"  ││
│                  │                                   │                      │
│                  │   [Read more ▾]                   │   ┌─[👍] [👎]──────┐ ││
│                  │                                   │   │ Helpful?       │ ││
│                  │                                   │   └────────────────┘ ││
│                  │                                   │                      │
│                  │                                   │   Suggestion chips:  │
│                  │                                   │   [Aur examples]     │
│                  │                                   │   [Quiz mujhe karo]  │
│                  │                                   │   [Yeh hard hai]     │
│                  │                                   │                      │
└──────────────────┴───────────────────────────────────┴──────────────────────┘
```

### 5.2 · Right panel (AI Teacher) · component spec

```
1. MODE SELECTOR (top · 8 modes radio)
   Explain · ELI5 · Summary · Quiz me · Ask AI · Weak Areas · AI Notes · Crash mode

2. AI RESPONSE AREA (middle · scrollable)
   - Streaming token-by-token (feels alive)
   - Markdown rendering (with images · code blocks · math)
   - "AI says:" header with avatar
   - Multi-AI Box: Source · Service · STL · Type tags

3. FEEDBACK ROW
   👍 / 👎 buttons · "Helpful? Tell us"
   Quick reasons: "Too long" · "Confusing" · "Wrong" · "Just right"

4. SUGGESTION CHIPS (bottom · contextual)
   Examples:
   - "Aur examples"
   - "Quiz mujhe karo"
   - "Yeh hard hai · easier?"
   - "Phir se explain karo"
   - "Roman Urdu me bolo"
```

### 5.3 · Mobile (≤768px)

```
- LEFT panel = drawer (☰ hamburger)
- CENTER panel = full screen
- RIGHT panel = bottom sheet (swipe up to expand)
- Voice button prominent (lower right)
- Mode selector horizontal scroll
```

---

## 6. PAGE 4 · STUDENT DASHBOARD (6 widgets)

### 6.1 · Layout

```
┌────────────────────────────────────────────────────────────────────┐
│  📊 Aap ka Dashboard                                  Salman ▾    │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ROW 1 · 3 widgets                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │ 📈 Progress  │  │ 🎯 Weak Areas│  │ ⭐ Quiz Score│              │
│  │              │  │              │  │              │              │
│  │  ⬤⬤⬤⬤⬤⬤⬤⬤  │  │ • Fractions  │  │  78%         │              │
│  │     45%      │  │ • Decimals   │  │  ↑ +12% week │              │
│  │              │  │ [Fix It]     │  │  📈 trend    │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                    │
│  ROW 2 · 3 widgets                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │ 🔥 Streak    │  │ 👍 AI Quality│  │ 💡 Recommended│              │
│  │              │  │              │  │              │              │
│  │  7 days      │  │  82% positive│  │ Math Ch 5    │              │
│  │  Don't break!│  │  Above avg!  │  │ Ch 4 quiz    │              │
│  │  🔥🔥🔥🔥🔥🔥🔥│  │              │  │ Urdu rewards │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                    │
│  ROW 3 · GAMIFICATION                                             │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  🏆 XP: 320  ·  Badges: 5 of 10  ·  Rank: #34 in your class   ││
│  │  ┌──┐┌──┐┌──┐┌──┐┌──┐┌─?┐┌─?┐┌─?┐┌─?┐┌─?┐                   ││
│  │  │🥉││🥈││📚││💯││⚡││🎓││🎯││🏆││💎││👑│                   ││
│  │  └──┘└──┘└──┘└──┘└──┘└──┘└──┘└──┘└──┘└──┘                   ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                    │
└────────────────────────────────────────────────────────────────────┘
```

---

## 7. WHAT TO REMOVE FROM EXISTING UI

| Existing Item | Action |
|---|---|
| 38 industry cards on home | DEMOTE · only Education prominent · others "Coming Phase 2" |
| Affiliate dashboard prominence | KEEP (already-built v3.13) but unlinked from main nav · access via `/affiliate` direct |
| GoSellr / marketplace · jobs · franchise links in main nav | HIDE via env flag |
| Blockchain references · token cards | REMOVE (per pivot doc · EHBGC deprecated) |
| Multi-country selector | LIMIT to PK only V1 · UAE/KSA/UK hidden |
| 11-tier subscription complexity | SIMPLIFY · V1 = Free · "Premium coming soon" |
| Theme switcher (iOS Classic/Diamond toggle) | KEEP but simplify · default to single theme V1 |

---

## 8. WHAT TO ADD (NEW per V1 spec)

| New Item | Where | Status |
|---|---|---|
| AI Search Bar hero | Home page row 1 | NEW |
| Suggestion chips | Hero + Education home + AI panel | NEW |
| 3-panel learning layout | `/education/learn/...` | NEW (some pieces exist · grid is new) |
| 8-mode selector | Right panel AI Teacher | NEW (some modes exist) |
| Streaming AI response | Right panel | NEW (replace block-render) |
| Voice button (🎤) | Hero + AI panel | NEW |
| Streak counter | Dashboard + top of learning page | NEW |
| 10 badges grid | Dashboard | NEW |
| "Teacher tip" card | Education home | NEW |
| Multi-AI Box (already exists) | Right panel · keep | EXISTS |

---

## 9. ACCESSIBILITY (per F.5 + F.19)

- WCAG 2.1 AA contrast minimum
- Screen reader labels on every interactive element
- Keyboard navigation full (no mouse-only flows)
- Minimum touch target 44×44px (mobile)
- Urdu rendering tested with Noto Nastaliq Urdu
- Focus rings visible always
- High-contrast mode toggle (V1.5)
- Adjustable font size (V1)

---

## 10. SAFETY UX (per F.21 sensitive subjects)

When user types medical/legal/billing/abuse/self-harm queries · the AI panel SHOWS:

```
┌──────────────────────────────────────────────────┐
│  ⚠️ Yeh sawal AI nahi answer karega.              │
│                                                  │
│  Yeh sensitive topic hai · main aap ko ek       │
│  insan se baat karwana zyada acha samjhta hu.   │
│                                                  │
│  [Talk to a human]  [Crisis hotline]            │
│                                                  │
└──────────────────────────────────────────────────┘
```

---

## 11. PERFORMANCE TARGETS (locked SLOs)

| Metric | Target |
|---|---|
| First contentful paint | <1.5s |
| AI response p95 | <3s |
| Page interactive | <3s |
| Initial JS bundle | <200KB (gzipped) |
| Hero image | <80KB · WebP/AVIF |
| Mobile lighthouse | ≥90 |

---

## 12. HANDOFF · IMPLEMENTATION CHECKLIST (for dev team)

When 3 devs onboard · Sprint S1-S3 covers redesign:

### S1 (Week 3-4) · Foundation
- [ ] Remove 37 industry-specific routes from main nav (env flag)
- [ ] Update `apps/web/app/page.tsx` · new hero (AI search bar)
- [ ] Update industries grid (Education only active)
- [ ] Multi-language strings UR/EN/Roman UR for all new copy
- [ ] Remove blockchain · token references

### S2 (Week 5-6) · Education home + book reader
- [ ] Build `/education` · class + subject selection
- [ ] Build subject home (resume / start)
- [ ] AI Tip card
- [ ] Book reader (KU rendering · multilingual)

### S3 (Week 7-8) · Learning page (the hero)
- [ ] 3-panel grid layout (LEFT 240 · CENTER flex · RIGHT 360)
- [ ] LEFT panel: subjects · chapters · notes · bookmarks · progress · recent
- [ ] CENTER panel: book content rendering
- [ ] RIGHT panel: 8-mode AI Teacher · streaming responses · feedback · chips
- [ ] Mobile responsive (drawer + bottom-sheet pattern)

### S4 (Week 9-10) · Dashboard
- [ ] 6 widgets (Progress · Weak · Quiz · Streak · AI Quality · Recommended)
- [ ] Gamification row (XP · 10 badges)
- [ ] Real-time data wiring

---

## 13. WHAT'S LOCKED · WHAT'S OPEN

🔴 **LOCKED** (do not redesign):
- Color tokens
- Typography choice
- 3-panel learning layout structure
- 8 AI Tutor modes
- AGT_TUTOR prompt rubric
- Safety subject routing
- Performance SLOs
- Brand "EHB AI"

🟡 **OPEN** (devs can iterate):
- Exact pixel positions
- Animation polish
- Specific suggestion chip wording (after user research)
- Badge design (10 badges to be illustrated)
- Empty state illustrations
- Onboarding flow specifics

---

## 14. SIGN-OFF

```
LOCKED BY:           Muhammad Rafi (Founder)
APPROVED:            2026-05-08 (Phase G.4 · UI Redesign Spec)
LOCK STATE:          v1.0 LOCKED
NEXT REVIEW:         After Sprint S3 demo (Week 8)
SCOPE:               4 V1 pages (Home · Education · Learning · Dashboard)
HIDDEN VIA ENV FLAG: 36 other industries + Affiliate detail nav
```

---

*Companion HTML prototype: `01-PROTOTYPE-INDEX.html` · open in browser to see live mockup*

*EHB AI · UI Redesign Spec v1.0 · 2026-05-08 · author: Claude*
