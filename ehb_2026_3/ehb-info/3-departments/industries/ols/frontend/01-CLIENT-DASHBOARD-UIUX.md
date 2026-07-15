# OLS Frontend 01 · Client Dashboard UI/UX System · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase E.10 · Frontend Module 1 of 6)
> **Order:** First UI module · client-facing entry point
> **Audience:** UI/UX Designer (Figma) + Frontend Dev (implementation)
> **Founder rule:** LOCK DESIGN SYSTEMS BEFORE BUILDING UI · Per Home Dashboard skill Rule 1+2 universal layout

---

## 1. SCOPE

Client Dashboard = OLS landing page for verified clients (PSS L1+ · STL ≥ 30) seeking legal services. Per Home Dashboard skill Rule 1 · UNIFORM design across all dashboards (positions never move).

**This module covers:**
- `/dashboards/client` (main dashboard · per universal layout)
- Sub-pages: `/legal/services` · `/legal/lawyers` · `/legal/intake` · `/legal/cases/:id` · `/legal/consultation/:id` · `/legal/documents` · `/wallet` · `/profile`
- Component library (13 components per Home Dashboard skill Rule 2)
- Mobile + desktop responsive
- Multilingual (EN + UR Phase 1 · AR Phase 3)
- Accessibility (WCAG · 48px tap targets · big icons · voice)

---

## 2. UNIVERSAL LAYOUT (LOCKED · Home Dashboard skill Rule 1)

### Top Bar (positions IMMUTABLE)
```
┌────────────────────────────────────────────────────────────────────┐
│ [≡ Logo · EHB Legal]   [🔍 Search bar (top-center)]  [🔔][👤]      │
│                                                       Notif Profile │
└────────────────────────────────────────────────────────────────────┘
```

- **Logo:** ALWAYS top-left
- **Search bar:** ALWAYS top-center
- **Notifications bell:** ALWAYS top-right (with red dot if unread)
- **Profile avatar:** ALWAYS top-right (immediately right of bell)
- **NO MOVEMENT EVER** — universal across all dashboards (Sub · Master · Admin)

### Hero Section (Provider/Consumer split per Rule 4)
For client (consumer-only):
```
┌────────────────────────────────────────────────────────────────────┐
│  Welcome [Name] 👋                                                  │
│                                                                     │
│  ┌──────────────────────────────┬─────────────────────────────────┐│
│  │ I'M PROVIDING                │ I'M CONSUMING                   ││
│  │ (empty for client · CTA       │ • 2 active legal cases (track) ││
│  │  "Become a Lawyer? Apply")    │ • 1 pending consultation       ││
│  │                                │ • 0 documents waiting review    ││
│  └──────────────────────────────┴─────────────────────────────────┘│
└────────────────────────────────────────────────────────────────────┘
```

### Quick Actions (4 big icons · 64×64 minimum)
```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ 🤖 Ask AI    │ 🔍 Find      │ 📋 New       │ 💼 My Cases │
│ Legal AI     │ Lawyer       │ Consultation │              │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

### Active Services (Industry cards · drill-down per Rule 5)
```
┌────────────────────────────────────────────────────────────────────┐
│  Legal Services Available                                           │
│  ┌─────────┬─────────┬─────────┬─────────┐                         │
│  │ Family  │ Civil   │Property │Corporate│                         │
│  │  Law    │  Law    │  Law    │  Law    │                         │
│  │ 247 lwy │ 312 lwy │ 189 lwy │ 156 lwy │ ← drill-down            │
│  └─────────┴─────────┴─────────┴─────────┘                         │
│  [More: Tax · Employment · Consumer · Cyber Crime]                  │
└────────────────────────────────────────────────────────────────────┘
```

### Recent Activity (timeline · last 10)
- Activity rows · timestamps · clickable for detail

### Pending Tasks (action items)
- "Rate consultation with Lawyer X" · "Upload missing CNIC photo" · etc.

### AI Command Bar (floating · bottom · ALWAYS)
- Bottom-right floating button
- Click → expand to AI chat panel
- Voice input button
- Multilingual auto-detect

### Bottom Nav (mobile · positions IMMUTABLE)
```
┌──────────┬──────────┬──────────┬──────────┐
│  🏠 Home │ 🔍 Search│ 🔔 Notif │ 👤 Profile│
└──────────┴──────────┴──────────┴──────────┘
```

### Sidebar Nav (desktop · positions IMMUTABLE)
- Home · Industries · Activity · Wallet · Profile

---

## 3. PAGES (8 client-facing pages)

### `/dashboards/client` (main · per Section 2 layout)
**Purpose:** Client home · everything starts here
**Components used:** All universal (per Section 5)

### `/legal/services`
**Purpose:** Browse 8 legal categories + 12 services
**Layout:**
- Top bar (universal)
- Filter sidebar: by category · by language · by price range · by city
- Service grid: ServiceTile components
- Sort: STL high-to-low · price · rating · availability
- Pagination: 20 per page
- Empty state: "No services match · adjust filters"

### `/legal/lawyers`
**Purpose:** Browse lawyer directory
**Layout:**
- Top bar
- Filter: by specialty (8 categories) · STL band · location · price · language · CPD-current
- Lawyer cards: photo · STL badge (visible) · specialties · rating · price-from
- Map view (Phase 2 · Pakistan map with lawyer pins)
- Empty state: "No lawyers in this filter · expand search"

### `/legal/intake`
**Purpose:** AI Legal Triage (Symptom Checker for legal)
**Layout:**
- Step 1: Describe issue (textarea · 1000 char · multilingual)
- Step 2: AI analyzes · suggests specialty + urgency
- Step 3: Show 3-5 matched lawyers (top STL · location · specialty)
- Step 4: Book consultation
- Disclaimer banner: "AI-assisted · not legal advice · final decisions by lawyer"

### `/legal/cases/:id`
**Purpose:** Client tracks specific case
**Layout:**
- Case overview card (case_id · status · lawyer · started · last update)
- Timeline (case events)
- Documents (uploaded + generated)
- Hearings (Phase 2 · court schedule)
- Communications (messages with lawyer)
- Actions: upload doc · message · book consultation

### `/legal/consultation/:id`
**Purpose:** Live video consultation room (Phase 2 · LiveKit integration)
**Layout:**
- Video grid (lawyer + client)
- Chat panel
- Whiteboard (Phase 2)
- Document share
- Recording toggle (consent required · per Q21 lock)
- AI co-pilot (lawyer-side only · per AI Ocean)

### `/legal/documents`
**Purpose:** All client documents (generated + uploaded)
**Layout:**
- Filter: by case · by type · by date
- Document cards (preview · type icon · size · date)
- Actions: download · share (with lawyer) · delete

### `/wallet`
**Purpose:** Client wallet (per universal Wallet system)
**Layout:**
- Balance · escrow held · recent transactions
- Add funds · withdraw · transaction history
- STL badge · upgrade prompt

### `/profile`
**Purpose:** Client profile + PSS upgrade
**Layout:**
- Profile photo · name · phone/email · language
- PSS level (current) · upgrade CTA (next features)
- STL score (current) · history chart
- Settings: notifications · language · privacy · accessibility

---

## 4. COMPONENT LIBRARY (per Home Dashboard skill Rule 2)

13 reusable components · pre-built · auto-instantiated:

### 1. ServiceTile
```
┌────────────────────────┐
│  📋 [Service Name]     │
│  Family Law · L7+ lawyer│
│  PKR 2,000-10,000      │
│  ⭐ 4.7 · 247 booked   │
│  [Book Consultation]   │
└────────────────────────┘
```
Dimensions: 280×320px desktop · full-width mobile
States: default · hover · loading · selected · disabled

### 2. IndustryCard (drill-down to industry main page)
```
┌────────────────────────┐
│  🏛️ Family Law         │
│  ────────────────────── │
│  247 active lawyers    │
│  4.6 avg rating        │
│  PKR 2K-30K range      │
│  →                     │
└────────────────────────┘
```

### 3. QuickActionBtn (64×64 minimum · big icon + label)
```
┌──────────┐
│   🤖     │
│ Ask AI   │
│ Legal AI │
└──────────┘
```

### 4. StatusBadge (4 colors)
- 🟢 Green: active · verified · success
- 🟡 Yellow: pending · review · partial
- 🔴 Red: suspended · failed · expired
- ⚪ Gray: inactive · archived · NA

### 5. ProgressRing
- For PSS level progress · STL score · CPD hours · case completion
- SVG circular gauge · animated fill

### 6. ActivityRow (timeline item)
```
🕐 [Time]  [Icon] [Description]              [→]
```

### 7. PendingTaskCard
```
┌────────────────────────┐
│  ⚠ Action Required     │
│  Rate consultation     │
│  with Lawyer X         │
│  [Do Now]              │
└────────────────────────┘
```

### 8. DrillDownLink
- Arrow indicating navigation to deeper page
- Hover state · underline

### 9. NotificationDot
- Red dot on bell when unread
- Number badge if 1+

### 10. ProfileAvatar
- Circular · initials fallback if no photo
- STL level ring around avatar (color per band)

### 11. AiCommandBar
- Floating bottom-right (collapsed)
- Click → expand to chat panel
- Voice input button
- Send button · text input · attach file
- Disclaimer banner

### 12. EmptyState
- Icon · message · CTA button
- Multilingual

### 13. LoadingSkeleton
- Shimmer animation
- Per component (ServiceTile skeleton · LawyerCard skeleton · etc.)

---

## 5. UX STATES (per Home Dashboard skill Rule 6)

### Loading States
- LoadingSkeleton component for any data fetch
- Full-page loader for initial load (logo pulsing)
- Inline spinners for actions (booking · payment · etc.)

### Empty States
Per page · multilingual:
- "No legal services match your filters" + CTA "Reset Filters"
- "No active cases yet" + CTA "Browse Lawyers"
- "Wallet empty" + CTA "Add Funds"

### Error States
- Inline error: "Couldn't load · retry?" + retry button
- Full-page error (500): "Something went wrong · contact support"
- Form validation: red border + error message below field
- API error toast: bottom-right · 5-sec auto-dismiss

### Governance Restriction States
When STL/PSS too low:
- Lock icon + "Requires PSS L4 · upgrade?" CTA
- Greyed-out card with explanation

### STL Restriction States
- "Your STL must be ≥ 50 to book criminal law cases"
- CTA: "View STL upgrade guide"

### AI Fallback States
When AI Triage uncertain:
- "AI uncertain · please describe more details" textarea
- OR "Speak to lawyer directly" CTA

### Fraud Warning States
When suspicious activity detected:
- Banner: "⚠ Account locked for review · contact support"
- All actions disabled

---

## 6. MOBILE UX (per Home Dashboard skill Rule 6 · accessibility-first)

### Mobile-First Layouts
- Stack columns vertically below 768px
- Hide sidebar · show bottom nav
- Make tap targets 48×48px minimum
- Big icons (64×64) for Quick Actions

### Realtime Consultations
- Full-screen video (rotate phone for landscape)
- Mute/camera/end-call buttons big and bottom-fixed
- Chat slide-up panel

### AI Chat UI (Mobile)
- Full-screen modal when expanded
- Voice input button prominent
- Multilingual keyboard support
- Suggested replies (chips)

### Touch Optimization
- Swipe gestures: swipe right to dismiss notifications · swipe left on case for actions
- Pull-to-refresh on lists
- Bottom-sheet modals (vs center modals)

### Accessibility (per Home Dashboard skill Rule 6)
- Icon-first design (every action has BIG icon + text label)
- Voice commands ("Mujhe family lawyer chahiye Karachi mein")
- Multilingual auto-detect (EN/UR Phase 1)
- Read-aloud (tap-to-listen on any text · TTS)
- Visual hints (colors + icons · NOT just text)
- Big tap targets (48px minimum)
- High contrast (WCAG AAA · 7:1 minimum where possible · AA fallback)
- Simple language (Grade-3 reading level · avoid legal jargon)
- Step-by-step guidance ("next step?" prompts)
- Undo button (5-sec cancel for irreversible actions)
- Speech confirmation ("Did I hear · book consultation with Lawyer X?")
- Picture-based forms (sample images for what's expected)
- Offline-first (slow 3G · syncs when online)

---

## 7. FRONTEND ARCHITECTURE

### Folder Structure
```
apps/web/src/
├── app/                              (Next.js 14 App Router)
│   ├── layout.tsx                    (root layout · top bar · bottom nav · sidebar)
│   ├── page.tsx                      (landing · public)
│   ├── (authenticated)/
│   │   ├── dashboards/
│   │   │   ├── client/page.tsx
│   │   │   ├── lawyer/page.tsx       (Frontend Module 02 · separate)
│   │   │   ├── sub/page.tsx          (Frontend Module 03 · separate)
│   │   │   └── admin/page.tsx        (Frontend Module 04 · separate)
│   │   ├── legal/
│   │   │   ├── services/page.tsx
│   │   │   ├── lawyers/page.tsx
│   │   │   ├── intake/page.tsx
│   │   │   ├── cases/[id]/page.tsx
│   │   │   ├── consultation/[id]/page.tsx
│   │   │   └── documents/page.tsx
│   │   ├── wallet/page.tsx
│   │   └── profile/page.tsx
│   └── (public)/
│       ├── login/page.tsx
│       ├── signup/page.tsx
│       └── forgot-password/page.tsx
├── components/                        (component library · per Section 4)
│   ├── universal/                    (13 reusable components)
│   │   ├── ServiceTile.tsx
│   │   ├── IndustryCard.tsx
│   │   ├── QuickActionBtn.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── ProgressRing.tsx
│   │   ├── ActivityRow.tsx
│   │   ├── PendingTaskCard.tsx
│   │   ├── DrillDownLink.tsx
│   │   ├── NotificationDot.tsx
│   │   ├── ProfileAvatar.tsx
│   │   ├── AiCommandBar.tsx
│   │   ├── EmptyState.tsx
│   │   └── LoadingSkeleton.tsx
│   ├── client/                       (client-specific components)
│   │   ├── LegalIntakeForm.tsx
│   │   ├── LawyerCard.tsx
│   │   ├── CaseTimeline.tsx
│   │   ├── ConsultationRoom.tsx
│   │   └── DocumentCard.tsx
│   └── governance/                   (governance UI components)
│       ├── GovernanceAlert.tsx
│       ├── StlRestrictionBanner.tsx
│       └── FraudWarningBanner.tsx
├── lib/
│   ├── api/                          (Auto-generated from OpenAPI 3.0 spec)
│   │   ├── auth.ts                   (Maps to Auth API Swagger)
│   │   ├── lawyers.ts                (Phase 2)
│   │   └── cases.ts                  (Phase 2)
│   ├── stores/                       (Zustand state)
│   │   ├── userStore.ts              (auth · PSS · STL · profile)
│   │   ├── notificationStore.ts
│   │   └── aiCommandStore.ts
│   ├── i18n/                         (next-intl)
│   │   ├── en.json
│   │   └── ur.json
│   ├── theme/                        (per Round 16 lock)
│   │   ├── tokens.ts                 (colors · typography · spacing)
│   │   ├── ms-fluent.ts              (public/marketing)
│   │   ├── ios-diamond.ts            (franchise dashboards)
│   │   └── dark-glass.ts             (admin · internal)
│   └── utils/
└── public/
    ├── icons/                        (SVG · 64×64 · 32×32 · 16×16 sizes)
    └── images/
```

### State Management
- **Zustand** (lighter than Redux · per CLAUDE.md tech stack lock)
- Stores: userStore · notificationStore · aiCommandStore
- Persistence: in-memory ONLY (per CLAUDE.md hard rule · NO localStorage in React artifacts)
- Backend session = source of truth · refresh on app load

### API Integration
- **API client auto-generated** from `01-AUTH-API-SWAGGER-CONTRACTS.md` OpenAPI 3.0 spec
- Tools: openapi-typescript-codegen (generates TypeScript types + client)
- Token storage: access in memory · refresh in httpOnly cookie

### RBAC Rendering
```typescript
// Show/hide UI based on permissions
const { hasPermission } = useUserStore();

{hasPermission('ols.client.book.consultation') && (
  <Button onClick={bookConsultation}>Book Consultation</Button>
)}

{hasPermission('ols.client.book.criminal') ? (
  <CriminalCaseFlow />
) : (
  <StlRestrictionBanner required={50} current={user.stl_score} />
)}
```

### Governance Middleware (Frontend)
```typescript
// Wrap any sensitive action
async function bookCriminalCase() {
  if (user.stl_score < 50) {
    showStlRestriction();
    return;
  }
  if (!user.is_verified) {
    showPssUpgrade(3);
    return;
  }
  // proceed
}
```

### Multilingual Support
- next-intl for translations
- User language preference from `users.language` (per Schema 01)
- Translation files: `lib/i18n/en.json` · `lib/i18n/ur.json`
- RTL support for AR (Phase 3)
- Bilingual toggle in profile settings

### Theme System (per Round 16 lock)
```typescript
// theme/tokens.ts
export const tokens = {
  colors: {
    msFluent: {
      bg: '#FAFAFA',
      cardBg: '#FFFFFF',
      primary: '#534AB7',  // Purple
      success: '#1D9E75',  // Teal
    },
    iosDiamond: {
      // 3-layer plastic coating · gloss · shimmer · depth shadow
      bg: '#F5F5F7',
      cardGloss: 'rgba(255,255,255,0.85)',
      cardShimmer: 'linear-gradient(...)',
    },
    darkGlass: {
      bg: '#0C0E1A',
      cardBg: '#13162A',
      cardNested: '#1A1D33',
      primary: '#7B6EF6',  // Purple
      success: '#2BBFA0',  // Teal
      warning: '#F0A030',  // Amber
    },
  },
  typography: {
    fontFamily: 'DM Sans, Inter, sans-serif',
    h1: { size: 22, weight: 500 },
    h2: { size: 18, weight: 500 },
    h3: { size: 16, weight: 500 },
    body: { size: 14, weight: 400 },
  },
  spacing: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 },
  radius: { card: 12, input: 8, chip: 6 },
  motion: {
    hoverLift: 'translateY(-4px) scale(1.02)',
    duration: '250ms',
    pageEntry: 'fadeUp 200ms · 30ms stagger',
  },
};
```

For Client Dashboard: **MS Fluent style** (per Round 16 lock · public-facing).

---

## 8. FIGMA SYSTEM (UI/UX Designer · 4-week build · per W4-T01)

### Color System
```
Primary:    #534AB7  (Purple · MS Fluent)
Success:    #1D9E75  (Teal)
Warning:    #F0A030  (Amber)
Error:      #DC2626  (Red 600 · per founder Phase 8 H section)
Background: #FAFAFA  (Light grey)
Card:       #FFFFFF
Text:       #0F172A  (Slate 900)
Subtext:    #475569  (Slate 600)
Border:     #E2E8F0  (Slate 200)
```

### Typography
- Font: **DM Sans** (per Round 16 lock) + Inter fallback
- Sizes: H1 22 · H2 18 · H3 16 · body 14 · caption 12
- Weights: 400 (body) · 500 (heading max · NOT bold for h1)
- Line height: 1.5 (body) · 1.2 (headings)

### Spacing System (8px base)
- xs 4 · sm 8 · md 12 · lg 16 · xl 24 · xxl 32 · xxxl 48
- Card padding: 16-24px
- Page margins: 16px mobile · 24px tablet · 32px desktop

### Icon System
- **Lucide React** library (per CLAUDE.md available libraries)
- Sizes: 16 · 24 · 32 · 64 (Quick Action big icons)
- Stroke width: 2 (default)
- Custom icons: SVG · same stroke width · 24×24 viewBox

### Dashboard Grid
- 12-column grid
- Gutters: 16px (mobile) · 24px (desktop)
- Breakpoints: 640px (sm) · 768px (md) · 1024px (lg) · 1280px (xl)

### Responsive Breakpoints
- Mobile: < 768px (single column · bottom nav)
- Tablet: 768-1024px (2 columns · sidebar collapsed)
- Desktop: > 1024px (full layout · sidebar expanded)

### Design Tokens (Figma variables)
- Sync with `theme/tokens.ts` (single source of truth)
- Color tokens · typography tokens · spacing tokens · radius tokens

### Accessibility Standards
- WCAG 2.1 AA minimum (AAA preferred)
- Color contrast: 4.5:1 body text · 3:1 large text
- Touch targets: 48×48px minimum (Apple HIG · Material Design)
- Focus indicators visible (outline · 2px · primary color)
- Alt text on all images
- Aria labels on icon-only buttons
- Screen reader tested (NVDA · VoiceOver)
- Keyboard navigation complete (tab order · Enter/Space activation)

---

## 9. AI LEGAL ASSISTANT UI (per OLS Phase 0 + AI Ocean)

### Floating AI Command Bar (bottom-right · always)
```
Collapsed:                    Expanded:
┌─────┐                       ┌────────────────────────┐
│ 🤖  │                       │  AI Legal Assistant    │
└─────┘                       │  ────────────────────  │
                              │  [Disclaimer banner]   │
                              │                        │
                              │  Type your legal Q...  │
                              │  ┌──────────────────┐  │
                              │  │                  │  │
                              │  └──────────────────┘  │
                              │  [🎤 Voice] [→ Send]   │
                              └────────────────────────┘
```

### AI Response Display
```
┌────────────────────────────────────────────┐
│  AI Response (confidence: 87%)              │
│  ────────────────────────────────────────  │
│  Based on your description, this appears   │
│  to be a Family Law matter (divorce ·      │
│  custody).                                  │
│                                             │
│  Recommended action:                        │
│  → Consult a Family Law specialist          │
│  → Top 3 lawyers near you:                  │
│    • Ahmad Khan (STL L8 · PKR 5K/hour)      │
│    • Sara Ali  (STL L7 · PKR 4K/hour)       │
│    • Imran Sheikh (STL L7 · PKR 3.5K/hour)  │
│                                             │
│  ⚠ This is AI-assisted · NOT legal advice. │
│    Final decisions by your lawyer.          │
│                                             │
│  [Book Consultation] [Speak to Human]       │
└────────────────────────────────────────────┘
```

### Confidence Indicators
- 90-100%: Green · "High confidence"
- 70-89%: Yellow · "Moderate confidence"
- 50-69%: Orange · "Low confidence · please verify with lawyer"
- < 50%: Red · "Cannot reliably answer · escalate to lawyer"

### Multilingual Interaction
- Input: auto-detect EN/UR
- Output: matches user's language preference
- Mixed: handle code-switching natural

### Escalation Warnings
- Criminal/sensitive case detected → "We recommend speaking to a lawyer immediately"
- Self-harm indicators → emergency hotline + lawyer escalation
- Fraud suspicion → DMO routing

### Governance Notices
- "AI cannot guarantee legal outcomes"
- "AI cannot represent you in court"
- "Always verify with a verified lawyer (Bar Council certified)"
- "Your conversation is logged for safety + audit"

---

## 10. GOVERNANCE UI

### Fraud Alerts (banner · top of page)
```
┌────────────────────────────────────────────────────────────────────┐
│ ⚠ Account under review · Some actions temporarily disabled.        │
│   Contact: support@ehb-tech.com · ID: GOV-2026-05-08-12345          │
└────────────────────────────────────────────────────────────────────┘
```

### STL Restrictions
```
┌────────────────────────────────────────────────────────────────────┐
│ 🔒 Criminal Law cases require STL ≥ 50.                             │
│    Your current STL: 45 (L4)                                        │
│    [How to upgrade STL]                                             │
└────────────────────────────────────────────────────────────────────┘
```

### Governance Freezes (full-page if account banned)
```
┌────────────────────────────────────────────────────────────────────┐
│                                                                     │
│                  🚫 Account Frozen                                  │
│                                                                     │
│   Your account has been temporarily frozen for governance review.   │
│   Reason: Suspicious activity detected (ID: SEC-2026-05-08-789)     │
│                                                                     │
│   Next steps:                                                       │
│   1. Contact support: support@ehb-tech.com                          │
│   2. Provide ID verification                                        │
│   3. Wait for review (24-72 hours)                                  │
│                                                                     │
│   [Contact Support]  [Logout]                                       │
└────────────────────────────────────────────────────────────────────┘
```

### Audit Indicators
- Small "Audited" badge on sensitive actions (cases · payments)
- Hover tooltip: "This action is logged · view audit history"
- Link to user's own audit log (per data subject rights · Phase 2)

### Escalation Notices
- "Your case has been escalated to Sub-Chamber Manager · 24-hour SLA"
- "DMO Officer reviewing · estimated 4-hour resolution"

---

## 11. CRITICAL UX FLOWS

### Flow 1: New Client First Booking
```
Land on /dashboards/client (post-signup)
   ↓
Empty state: "Welcome · let's find you a lawyer"
   ↓
Quick Action: "🤖 Ask AI Legal" OR "🔍 Find Lawyer"
   ↓
[Path A: AI Triage]
  /legal/intake → describe → AI suggests specialty + 5 lawyers
   ↓
[Path B: Browse]
  /legal/services → filter by category → /legal/lawyers → filter
   ↓
Both paths converge:
  Lawyer profile → "Book Consultation" CTA
   ↓
Booking modal: time slot · payment method · confirm
   ↓
Payment (escrow lock) → /legal/cases/:id created
   ↓
Confirmation toast + email + SMS
   ↓
Case appears in Hero "Consuming" + Active Services
```

### Flow 2: Existing Client Returning
```
Land on /dashboards/client
   ↓
Hero shows active cases · pending tasks
   ↓
Click case → /legal/cases/:id (timeline · documents · actions)
   ↓
Action: message lawyer · upload doc · book follow-up consultation
   ↓
Real-time updates (WebSocket Phase 2)
```

### Flow 3: AI Legal Quick Question
```
Click floating AI button (any page)
   ↓
AI Command Bar expands
   ↓
Type/speak question → AI responds with disclaimer + recommendations
   ↓
If actionable → "Book Consultation with [Lawyer]" CTA
   ↓
If outside scope → "Speak to Human Lawyer" → routes to /legal/lawyers
```

### Flow 4: Account Recovery
```
/login → "Forgot password?" link
   ↓
/forgot-password → enter phone/email
   ↓
"OTP sent · check messages" (always 200 · per Auth API)
   ↓
Enter OTP → success → /reset-password
   ↓
New password → password updated → all sessions revoked
   ↓
Auto-login + redirect to /dashboards/client + email/SMS notification
```

---

## 12. INTEGRATIONS WITH OTHER MODULES

### Auth Integration (per Backend Service 01)
- Login → JWT in memory · refresh in httpOnly cookie
- Auto-refresh on 401 (intercept · refresh · retry)
- Logout → revoke session · clear stores · redirect to /login

### API Integration (per API 01 Swagger)
- TypeScript types auto-generated from OpenAPI spec
- Axios with interceptors (auth token · error handling · retry)
- Rate limit headers respected (show "slow down" toast at 80%)

### State Sync with Backend
- userStore syncs from `/auth/me` endpoint (every 60s OR on action)
- notificationStore polls `/notifications` (every 30s) · WebSocket Phase 2
- aiCommandStore manages chat history (in-memory · session-only)

### Governance Integration
- userStore.governance_status checked on every page load
- If status = 'suspended' → redirect to frozen page
- STL/PSS gates checked client-side (UX) + server-side (security)

---

## 13. PERFORMANCE TARGETS

| Metric | Target |
|--------|:------:|
| First Contentful Paint (FCP) | < 1.5s |
| Largest Contentful Paint (LCP) | < 2.5s |
| Time to Interactive (TTI) | < 3.5s |
| Cumulative Layout Shift (CLS) | < 0.1 |
| First Input Delay (FID) | < 100ms |
| Bundle size (initial) | < 300KB gzipped |
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 95 |
| Lighthouse Best Practices | ≥ 95 |

### Optimization Techniques
- Next.js App Router (RSC · streaming)
- Image optimization (next/image · WebP)
- Font optimization (next/font · DM Sans subset)
- Code splitting per route
- Lazy load components below fold
- Service Worker (Phase 2 · offline support)

---

## 14. TESTING REQUIREMENTS

### Component Tests (Storybook + Vitest)
- 13 universal components: all states (default · hover · loading · empty · error · disabled)
- Visual regression tests (Chromatic · Phase 2)

### Integration Tests
- Login flow + redirect
- Booking flow end-to-end
- AI Triage flow
- Logout flow

### E2E Tests (Playwright · per W4-T07)
- Client signup + first booking
- AI Legal Assistant interaction
- Case tracker timeline
- Account recovery

### Accessibility Tests
- axe-core automated scan (CI gate)
- Manual screen reader test (NVDA · VoiceOver)
- Keyboard navigation test

### Mobile Testing
- iOS Safari (latest · 1 prior)
- Chrome Android (latest)
- Low-end Android (Phase 2 · Pakistan optimization)

---

## 🔗 BINDING REFERENCES

- `OLS-LAW-UNIFIED.md` v1.0
- `01-AUTH-SYSTEM-PACKET.md` v1.0
- `01-USER-RBAC-PRISMA-SCHEMA.md` v1.0
- `01-AUTH-API-SWAGGER-CONTRACTS.md` v1.0 (this UI consumes these APIs)
- `01-AUTH-SERVICE-ARCHITECTURE.md` v1.0
- `01-BACKEND-DEVELOPMENT-WORKFLOW.md` v1.0
- `EHB-MASTER-MISSION-LOCK-V1.md` v1.0
- 7 portable Claude skills (especially Home Dashboard skill · Rule 1+2 universal layout)
- HOME-PAGE-DESIGN.md (existing · public landing reference)
- Round 16 UI style locks (MS Fluent · iOS Diamond · Dark Glass)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase E.10 · Frontend Module 1 of 6)** — Created. Client Dashboard UI/UX system · 14 sections (scope · universal layout · 8 pages · 13 components · UX states · mobile UX · architecture · Figma system · AI Assistant UI · governance UI · 4 critical flows · integrations · performance · testing). Per Home Dashboard skill universal layout · accessibility-first · multilingual EN/UR · MS Fluent style · production-ready for UI/UX Designer Figma + Frontend Dev implementation.

---

*OLS Frontend 01 · Client Dashboard UI/UX · v1.0 LOCKED 2026-05-08 · "Universal layout · accessibility-first · multilingual · governance-aware · production-ready Figma + code spec."*
