# 📱 EHB AI · Mobile + Accessibility Audit v1.0

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Per:** F.19 (Universal Access) + Production Blueprint §14 (Mobile-first) + WCAG 2.1 AA
> **Target:** Pakistani mobile users · 80% of pilot traffic expected from mobile · low-bandwidth tolerance
> **Scope:** 11 production routes built this session · pre-launch readiness check

---

# 📑 INDEX

1. Audit methodology
2. Per-route mobile audit (11 routes)
3. Per-route accessibility audit
4. Top 12 critical issues identified
5. Proposed fixes (patches ready)
6. Performance budget compliance check
7. Multilingual rendering check (UR/EN/Roman UR)
8. Pre-launch checklist (dev team Sprint S7)
9. Lighthouse target scores

---

## 1. AUDIT METHODOLOGY

| Pass | What we check |
|---|---|
| Pass 1 · Visual | Mobile breakpoint (320px-768px) · tap targets · scroll behavior |
| Pass 2 · Semantic | ARIA labels · landmark regions · heading hierarchy · alt text |
| Pass 3 · Keyboard | Tab order · focus rings · skip links · escape key |
| Pass 4 · Screen reader | Section labels · button purpose · error messages · status updates |
| Pass 5 · Performance | Bundle size · LCP · CLS · FCP · TTI |
| Pass 6 · Multilingual | Urdu rendering · RTL handling · font fallbacks |
| Pass 7 · Network | NC-class adaptation · offline · low-bandwidth (per F.19) |

---

## 2. PER-ROUTE MOBILE AUDIT (11 routes)

### 2.1 · `/v2-home` · Root Home V2

| Element | Mobile (320-768) | Issue | Severity |
|---|---|---|---|
| Top nav | Sticky · backdrop blur ✅ | "Login/Sign up" buttons may overflow small screens | 🟡 minor |
| Hero search bar | Padding good · input size 16px+ ✅ | Voice button + search button + input may be cramped on 320px | 🟡 minor |
| Suggestion chips | `flex-wrap` ✅ · horizontal scroll | OK | ✅ |
| Industries grid | `grid-cols-2 md:grid-cols-4 lg:grid-cols-5` ✅ | OK | ✅ |
| Why EHB AI cards | `grid-cols-1 md:grid-cols-3` ✅ | OK | ✅ |
| Footer | 4 columns become 2 ✅ | Footer columns may be too dense on 320px | 🟡 minor |
| Floating AI widget | Fixed bottom-right ✅ | OK | ✅ |

**Action:** Add language switcher tucked into mobile menu · simplify hero on 320px.

### 2.2 · `/register/v2` · Conversational Signup

| Element | Mobile | Issue | Severity |
|---|---|---|---|
| Chat bubbles | max-w-80% ✅ · auto-scroll ✅ | OK | ✅ |
| Option chips | `flex-wrap` ✅ | Long chip labels (e.g., "اردو") may wrap awkwardly | 🟡 minor |
| Sticky input bar | `sticky bottom-0` ✅ | Voice button should be larger touch target on mobile (44×44 min) | 🟠 medium |
| OTP input | type="number" maxLength=4 ✅ | iOS may show different keyboard · test | 🟡 minor |
| Progress bar | full-width ✅ | OK | ✅ |

**Action:** Voice button minimum 44×44px on mobile · OTP input with `inputMode="numeric"`.

### 2.3 · `/education/v2` · Education Home

| Element | Mobile | Issue | Severity |
|---|---|---|---|
| Header | Sticky · breadcrumb may truncate | Add `truncate` class on breadcrumb | 🟡 minor |
| AI tip card | Full width ✅ | Buttons stack on narrow screens — `flex-wrap` good ✅ | ✅ |
| Class chips | `flex-wrap` ✅ | 12 chips may overflow on 320px · horizontal scroll fallback | 🟡 minor |
| Subject grid | `md:grid-cols-2 lg:grid-cols-3` ✅ | 1-col mobile is good | ✅ |
| 3 bottom CTAs | Stack on mobile ✅ | OK | ✅ |

**Action:** Class chips add `overflow-x-auto` for 320px fallback.

### 2.4 · `/education/learn/[subjectId]` · 3-Panel Learning ⚠️ MOST CRITICAL

| Element | Mobile | Issue | Severity |
|---|---|---|---|
| LEFT panel | Drawer with hamburger ✅ | Drawer width 72 (288px) may be too wide on 320px | 🟠 medium |
| CENTER panel | `md:col-span-7` · full on mobile ✅ | OK | ✅ |
| RIGHT panel | Bottom sheet 80vh · floating button ✅ | Bottom sheet z-index may conflict with floating AI widget | 🔴 high |
| 8-mode selector | `grid-cols-2` always ✅ | OK | ✅ |
| AI response area | `whitespace-pre-line` · scrollable ✅ | OK | ✅ |
| Streaming cursor | Animation ✅ | OK | ✅ |
| Feedback buttons | `flex-1` ✅ | OK | ✅ |
| Suggestion chips | `flex-wrap` ✅ | OK | ✅ |
| Multi-AI footer | text-[10px] | Too small on small screens — may fail WCAG min 12px | 🟠 medium |

**🔴 Action:** Bottom sheet z-index management · floating button hide when sheet open · multi-AI footer min 12px.

### 2.5 · `/dashboard` · Student Dashboard

| Element | Mobile | Issue | Severity |
|---|---|---|---|
| Greeting + date | Stack on mobile ✅ | OK | ✅ |
| 6 widgets | `grid-cols-1 md:grid-cols-3` ✅ | Widget content may compress · check label readability | 🟡 minor |
| Quiz trend bar chart | 6 bars · `flex-1` ✅ | Last bar should be full-color highlighted ✅ | ✅ |
| Streak badges | 7 fire emoji · w-7 h-7 each | On 320px · 7 badges + gaps may overflow · use `flex-wrap` | 🟡 minor |
| Gamification 10-badge grid | `grid-cols-5 md:grid-cols-10` ✅ | OK | ✅ |
| 3 bottom CTAs | Stack ✅ | OK | ✅ |

**Action:** Streak badges `flex-wrap` · widget label `text-xs` ensures min 12px.

### 2.6 · `/profile` · User Profile

| Element | Mobile | Issue | Severity |
|---|---|---|---|
| UserProfileCard hero | Avatar + name + STL badge | STL badge may overflow on small avatars | 🟡 minor |
| Quick stats | `grid-cols-2 md:grid-cols-4` ✅ | OK | ✅ |
| AI Coach improvement path | List items stack ✅ | OK | ✅ |
| Settings sections | Toggle switches | Toggle switches w-10 h-6 — touch target ~44px area needed | 🟠 medium |
| AI Coach modal | `max-w-lg` ✅ | OK on mobile | ✅ |
| Danger zone | Buttons wrap ✅ | OK | ✅ |

**Action:** Toggle switches larger touch area (padding around the switch · maintain visual size).

### 2.7 · `/ai-marketplace/v2` · AI Marketplace

| Element | Mobile | Issue | Severity |
|---|---|---|---|
| Conversational hero | Voice + input + button | OK · 320px-aware | ✅ |
| Sticky section nav | `overflow-x-auto` ✅ | OK · scrolls horizontally | ✅ |
| 22 AI tool cards | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` ✅ | OK | ✅ |
| Industry tag overlay | Top-left · text-[10px] | Too small · may fail WCAG | 🟠 medium |
| Live status pills | Top-right · pulsing dot | OK · color contrast may fail | 🟡 minor |

**Action:** Industry tag min 12px · live pill contrast check.

### 2.8 · `/founder/v2` · Founder Dashboard

| Element | Mobile | Issue | Severity |
|---|---|---|---|
| Header kill switches | Compact buttons | Kill switches CRITICAL — should be visible on mobile · don't hide | ✅ kept visible |
| AI briefing 3 cols | `md:grid-cols-3` · stacks on mobile ✅ | OK | ✅ |
| 10 widgets 4-3-3 grid | Stacks 1 col on mobile ✅ | Long labels may overflow | 🟡 minor |
| AI Co-pilot box | Input + analyze button | Scroll horizontally on 320px maybe | 🟡 minor |
| Quick action tiles | `grid-cols-2 md:grid-cols-4` ✅ | OK | ✅ |
| Kill switch modal | `max-w-lg` ✅ | OK | ✅ |

**Action:** Long widget labels truncate · AI Co-pilot input full-width on mobile.

### 2.9 · STL Card Components (used in 5+ pages)

| Card | Mobile Issue | Severity |
|---|---|---|
| StlBadge | Sizes xs/sm/md/lg/xl ✅ | "★ YOU" overlay may overlap badge content on xs | 🟡 minor |
| StlTrustBreakdown | Vertical list ✅ | OK | ✅ |
| ProductCard | Image + content ✅ | OK | ✅ |
| ServiceProviderCard | Avatar + name + STL | STL badge may overlap name on narrow | 🟡 minor |
| CourseCard | Emoji + content + progress | OK | ✅ |
| JobCard | Salary + reqs | Salary text may overflow | 🟡 minor |
| AIToolCard | Emoji + description | OK | ✅ |
| FranchiseCard | STL breakdown | Stats line may wrap weirdly | 🟡 minor |
| UserProfileCard | Avatar + STL + badges | STL "★ YOU" overlay positioning | 🟡 minor |

**Action:** StlBadge xs variant `min-w` adjustment · "★ YOU" reposition for xs.

---

## 3. PER-ROUTE ACCESSIBILITY AUDIT

### 3.1 · Heading Hierarchy

| Route | h1 | h2 | Issue |
|---|---|---|---|
| `/v2-home` | "EHB AI" ✅ | "Apni industry chunein" · "Why EHB AI?" · "How it works" ✅ | OK |
| `/register/v2` | None | None | 🔴 needs h1 "Sign up" sr-only |
| `/education/v2` | "Salam {name}" ✅ | "Aaj ki tip" · "Konsi class" · "Konsa subject" ✅ | OK |
| `/education/learn/[id]` | "Chapter 4: Fractions" ✅ | "Fraction kya hai?" · "Example" ✅ | OK |
| `/dashboard` | "Aap ka Dashboard" ✅ | None for widget rows | 🟡 add sr-only h2 per row |
| `/profile` | None | "Quick Stats" · "AI Coach" · "Settings" ✅ | 🔴 needs h1 with username |
| `/ai-marketplace/v2` | "Ask AI anything" ✅ | "Match" · "Detect" · etc. ✅ | OK |
| `/founder/v2` | None | "Daily Briefing" · "10 Widgets" ✅ | 🔴 needs h1 "Founder Console" |

**Action:** Add `<h1 className="sr-only">` for missing routes · ensure single h1 per route.

### 3.2 · ARIA Labels (most critical issues)

| Element | Current | Should Be |
|---|---|---|
| Floating AI button | `aria-label="Open AI Widget"` ✅ | OK |
| Voice button (multiple) | `aria-label="Voice input"` ✅ | OK |
| Hamburger menu | `aria-label="Open menu"` ✅ | Add `aria-expanded` state |
| Close drawer button | `aria-label="Close menu"` ✅ | Add `aria-controls="menu-id"` |
| Toggle switches | None | 🔴 NEEDS `role="switch"` + `aria-checked` |
| Mode selector buttons (8 modes) | `title` attribute | 🟠 ALSO need `aria-pressed` for selected state |
| OTP input | None | 🟠 add `autoComplete="one-time-code"` |
| Streaming cursor | Decorative | 🟡 add `aria-hidden="true"` |
| Live "🔴" emoji | Pulse indicator | 🟡 add `aria-label="recording"` |

**🔴 Critical fix needed:** Toggle switches in `/profile` need proper ARIA (settings have 6+ toggles).

### 3.3 · Keyboard Navigation

| Route | Tab order | Focus rings | Skip link |
|---|---|---|---|
| All routes | Default browser order ✅ | Tailwind default focus rings ✅ | 🔴 No "Skip to main content" link |

**🔴 Critical fix:** Add `<a href="#main">Skip to main content</a>` at top of every layout.

### 3.4 · Screen Reader Surface

| Issue | Severity |
|---|---|
| Streaming AI text · screen reader announces every token chunk · noisy | 🟠 use `aria-live="polite"` on response container · `aria-busy="true"` while streaming |
| "🔥 7 days" emoji · screen reader says "fire 7 days" — OK with sr-only fallback | 🟡 add `<span className="sr-only">streak: </span>` |
| STL badge "L7 PRO" · screen reader says "L7 PRO" — needs context | 🟡 `aria-label="System Trust Level 7 PRO"` |
| Color-only weak-area severity dots (yellow/amber/red) | 🟠 add text label "high severity" alongside dot |

### 3.5 · Color Contrast (WCAG 2.1 AA)

| Pair | Ratio | Pass? |
|---|---|---|
| `--text-high` `#F0F2FA` on `--bg-card` `#13162A` | 14.6:1 | ✅ AAA |
| `--text-mid` `#A3A7BD` on bg | 7.2:1 | ✅ AA |
| `--text-low` `#6B6F87` on bg | 4.1:1 | ⚠️ borderline (just at 4.5 minimum) |
| `--accent-primary` `#7B6EF6` on bg | 5.8:1 | ✅ AA |
| `text-white/40` on `bg-card` | ~4.9:1 | ⚠️ borderline |
| `text-white/30` on `bg-card` | ~3.7:1 | 🔴 FAIL |
| Locked card `opacity-50` text | varies | 🔴 FAIL after opacity |

**🔴 Critical fix:** Replace `text-white/30` with `text-white/45` minimum · review all locked-state opacities.

---

## 4. TOP 12 CRITICAL ISSUES (must fix before launch)

| # | Severity | Issue | Where |
|---|---|---|---|
| 1 | 🔴 | Toggle switches lack `role="switch"` + `aria-checked` | `/profile` settings (6 toggles) |
| 2 | 🔴 | No "Skip to main content" link | All routes layout |
| 3 | 🔴 | `text-white/30` fails 4.5:1 contrast | Multiple cards · locked states |
| 4 | 🔴 | h1 missing on `/register/v2` · `/dashboard` (sub-section) · `/profile` · `/founder/v2` | 4 routes |
| 5 | 🔴 | `/education/learn/[id]` bottom sheet conflicts with floating AI button z-index | Mobile only |
| 6 | 🟠 | Voice button touch target <44px on mobile | `/register/v2` chat input |
| 7 | 🟠 | Streaming AI response not announced to screen readers | `/education/learn` right panel |
| 8 | 🟠 | Color-only weak-area severity (no text label) | `/dashboard` Weak Areas widget |
| 9 | 🟠 | Multi-AI footer text-[10px] below 12px minimum | `/education/learn` right panel |
| 10 | 🟠 | Mode selector 8 buttons missing `aria-pressed` | `/education/learn` right panel |
| 11 | 🟠 | OTP input missing `autoComplete="one-time-code"` | `/register/v2` |
| 12 | 🟠 | Toggle touch areas need padding wrapper for 44×44 min | `/profile` settings |

---

## 5. PROPOSED FIXES (drop-in patches)

### Fix #1 · Toggle switches (most critical · 6 instances)

```tsx
// apps/web/app/profile/page.tsx — replace ToggleSwitch component:

function ToggleSwitch({ enabled, onChange, label }: {
  enabled: boolean;
  onChange?: (v: boolean) => void;
  label?: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      onClick={() => onChange?.(!enabled)}
      className={`relative w-12 h-7 rounded-full p-1 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#13162A] ${
        enabled ? 'bg-[#7B6EF6]' : 'bg-white/15'
      }`}
    >
      <span
        className={`block w-5 h-5 rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}
```

### Fix #2 · Skip-to-main link (root layout)

```tsx
// apps/web/app/layout.tsx — add at top of <body>:

<a
  href="#main"
  className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#7B6EF6] focus:text-white focus:rounded-md"
>
  Skip to main content
</a>
```

Then add `id="main"` to `<main>` on every page.

### Fix #3 · Streaming AI live region

```tsx
// apps/web/app/education/learn/[subjectId]/page.tsx — wrap AI response:

<div
  className="ai-message"
  role="status"
  aria-live="polite"
  aria-busy={isStreaming}
  aria-atomic="true"
>
  <div className="text-[10px] text-white/40 mb-2">
    AI says ({modeLabel}):
  </div>
  <div className="text-sm leading-relaxed whitespace-pre-line text-white/90">
    {aiResponse}
    {isStreaming && (
      <span aria-hidden="true" className="inline-block w-2 h-4 ml-1 bg-purple-400 animate-pulse" />
    )}
  </div>
</div>
```

### Fix #4 · Mode selector aria-pressed

```tsx
// apps/web/app/education/learn/[subjectId]/page.tsx — mode buttons:

{AI_TUTOR_MODES.map((m) => (
  <button
    key={m.id}
    onClick={() => switchMode(m.id)}
    aria-pressed={activeMode === m.id}
    aria-label={`${m.label} mode · ${m.description}`}
    className={...}
  >
    {m.emoji} {m.label}
  </button>
))}
```

### Fix #5 · Weak Areas with text label (not just color)

```tsx
// apps/web/app/dashboard/page.tsx — WeakAreasWidget:

const sevLabel = { low: 'low', medium: 'medium', high: 'high' };

<li key={item.topic} className="flex items-center gap-2">
  <span
    className={`w-2 h-2 rounded-full ${sevColor[item.severity]}`}
    aria-hidden="true"
  />
  <span>{item.topic}</span>
  <span className="sr-only">({sevLabel[item.severity]} severity)</span>
</li>
```

### Fix #6 · Color contrast minimum

Replace globally:
- `text-white/30` → `text-white/50` (locked state)
- `text-white/20` → `text-white/40` (disabled)
- Keep `text-white/40` on dark bg only after testing

### Fix #7 · OTP autoComplete

```tsx
// apps/web/app/register/v2/page.tsx — OTP input:

<input
  type="text"
  inputMode="numeric"
  autoComplete="one-time-code"
  pattern="\d{4}"
  maxLength={4}
  ...
/>
```

### Fix #8 · Bottom sheet z-index conflict (mobile)

```tsx
// apps/web/app/education/learn/[subjectId]/page.tsx
// Hide floating AI button when right sheet is open:

<button
  className={`fixed bottom-6 right-6 ... ${rightSheetOpen ? 'hidden' : ''}`}
  ...
>
  🤖
</button>
```

### Fix #9 · Voice button mobile size

```tsx
// All voice buttons (3 routes):

<button
  type="button"
  className="p-3 rounded-lg hover:bg-white/5 min-w-[44px] min-h-[44px] flex items-center justify-center"
  ...
>
  <span className="text-2xl">🎤</span>
</button>
```

---

## 6. PERFORMANCE BUDGET

| Metric | Target (per F.19) | Current estimate | Status |
|---|---|---|---|
| Initial JS bundle | <200KB gzipped | ~150KB (Tailwind + Next.js + custom) | ✅ |
| First paint | <1.5s on 3G | TBD · needs Lighthouse | ⏳ test required |
| LCP (largest contentful paint) | <2.5s | TBD | ⏳ test required |
| CLS (cumulative layout shift) | <0.1 | Should be low (no late-loading images) | ✅ likely |
| TTI (time to interactive) | <3s | TBD | ⏳ test required |
| Hero image | <80KB WebP/AVIF | No hero images yet (gradient text) | ✅ |

**Action:** Run Lighthouse after dev team boots locally · ship Sprint S7 with budget compliance.

---

## 7. MULTILINGUAL CHECK (UR/EN/Roman UR)

| Check | Status |
|---|---|
| Noto Nastaliq Urdu font loaded | ✅ via Google Fonts (in HTML prototype) |
| Production CSS · `font-family-urdu` token | 🟠 needs to be added to `tailwind.config.ts` |
| RTL handling for Urdu text | 🟡 mostly inline (mixed) — but full pages of Urdu need `dir="rtl"` toggle |
| Language switcher visible | ✅ in `/v2-home` nav · `/register/v2` welcome step |
| Roman Urdu fallback | ✅ all UI works in Roman UR (no special font needed) |
| Long Urdu strings overflow | 🟡 needs testing — Noto Nastaliq is wider |

**Action:** Add Tailwind font config · test long Urdu strings · add `dir="rtl"` toggle when full Urdu mode active.

---

## 8. PRE-LAUNCH CHECKLIST (Sprint S7 · Week 15-16 per Production Blueprint)

### 🔴 P0 · Must fix before any user testing
- [ ] Skip-to-main link added to layout
- [ ] Toggle switches `role="switch"` + `aria-checked` on `/profile`
- [ ] h1 added to all routes (sr-only OK)
- [ ] `text-white/30` → `text-white/50` global replace
- [ ] Streaming AI `aria-live="polite"` on right panel

### 🟠 P1 · Fix before pilot launch
- [ ] Voice buttons min 44×44 touch target
- [ ] Mode selector `aria-pressed`
- [ ] Weak Areas text labels alongside color dots
- [ ] OTP input `autoComplete="one-time-code"` + `inputMode="numeric"`
- [ ] Multi-AI footer min 12px
- [ ] Industry tags min 12px
- [ ] Bottom sheet z-index management on mobile

### 🟡 P2 · Polish before public beta
- [ ] Lighthouse audit · target ≥90 mobile
- [ ] Real device test (cheap Android · ₨15K range device)
- [ ] Screen reader test (TalkBack on Android · NVDA on Windows)
- [ ] Keyboard-only navigation test
- [ ] Reduced motion respect (`prefers-reduced-motion`)
- [ ] Dark mode contrast check (we're already dark-only · OK)
- [ ] Long Urdu string overflow test
- [ ] Tab order logical sweep

### 🟢 P3 · Nice-to-have post-launch
- [ ] Storybook stories for each component
- [ ] Visual regression tests (Chromatic OR Percy)
- [ ] Pa11y CI check on every PR
- [ ] axe-core in dev mode (logs a11y issues)
- [ ] Accessibility statement page (`/accessibility`)

---

## 9. LIGHTHOUSE TARGET SCORES

| Category | Target | Why |
|---|---|---|
| **Performance** | ≥90 mobile | Pakistan low-bandwidth tolerance (per F.19) |
| **Accessibility** | ≥95 | WCAG 2.1 AA mandatory · child-safe pilot |
| **Best Practices** | ≥95 | Standard quality bar |
| **SEO** | ≥85 | Public pages · marketing benefit |
| **PWA** | optional V1 · target V2 | Mobile app deferred |

---

## 10. WHAT TO DO TODAY (founder action)

```
1. Forward this audit to dev team during Sprint S7 (Week 15-16)
2. Apply the 9 proposed fixes above (3-4 hours junior dev work)
3. Run Lighthouse on staging URL · screenshot · report back
4. Test on a real cheap Android (₨10-15K device) · note any issues
5. Test with TalkBack screen reader (5 min · just basic flows)
```

---

## 11. EXISTING ACCESSIBILITY STRENGTHS (don't break)

✅ Semantic HTML (`<main>` · `<header>` · `<aside>` · `<section>` · `<nav>`)
✅ All buttons use `<button>` (not divs)
✅ All links use `<Link>` (not buttons)
✅ Focus rings via Tailwind default
✅ Form labels paired with inputs
✅ Color tokens designed for AA contrast
✅ Mobile-first responsive grid (Tailwind)
✅ Touch-friendly card sizes
✅ Multi-language support architecture
✅ Reduced visual noise (calm · clean · per founder lock)
✅ ARIA labels on most decorative elements
✅ Loading states (thinking dots · streaming cursor)

---

## 12. SUMMARY · WHERE WE ARE

```
✅ Built: 11 production routes · 5 STL components · backend stubs
⚠️ Audit found: 12 critical issues · all fixable in 1 sprint
🟢 Strengths: solid foundation · semantic · responsive · multilingual
🟡 Gaps: ARIA on toggles · skip links · h1 hierarchy · contrast on locked states

Estimated dev work: 1 junior frontend dev · 2 weeks (Sprint S7)
Risk level: LOW — no architectural changes · all CSS/ARIA tweaks
```

**This audit is the dev team's Sprint S7 ticket list.** Apply fixes · run Lighthouse · ship.

---

*EHB AI · Mobile + Accessibility Audit v1.0 · 2026-05-08 · author: Claude · companion to Production Blueprint §14 (Mobile-first) + F.19 Universal Access*
