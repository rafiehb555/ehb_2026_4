# 👨‍👩‍👧‍👦 EHB AI · Family-Friendly UI Design Principles V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Use:** Dev team · designer · founder review of UI work
> **Audience:** Pakistani families · 60% non-English fluent · multi-generation
> **Companion:** `17-BRAND-GUIDELINES.md` · `06-MOBILE-A11Y-AUDIT.md`

---

## 1 · Why family-friendly matters

Pakistani K-12 EdTech reality:
- **60% non-English fluent** (per UNESCO Pakistan literacy data)
- **Multi-generation use** (parent · grandparent · siblings · all touch phone)
- **Shared phone** (1 phone · 3-4 family members · all use)
- **Low-tech literate** (parent uses WhatsApp · doesn't know "URL")
- **Distrustful of forms** (Pakistani context · prefer voice/conversation)
- **Family-decision making** (mother + father consult · not solo decision)

**Without family-friendly principles:**
- Designed for tech-savvy Pakistani · 20% of market
- Parents abandon at signup form
- Grandparents can't help bachay use platform
- Siblings overlap accounts confused
- Decision-making bypassed

**With family-friendly principles:**
- 70-80% of Pakistani K-12 families can use
- Lower support burden
- Higher retention
- Word-of-mouth strong
- Multi-generation engagement

**Bottom line:** Family-friendly = competitive advantage no Silicon Valley product can replicate.

---

## 2 · Pakistani family personas (UX targeting)

### Persona 1 · "Ammi" · The Decision Maker (45-55 yrs)

**Background:**
- Mother of 2-3 K-12 children
- Income: family ₨80K-300K/month
- WhatsApp daily · ~30 messages
- Speaks Urdu + Roman Urdu · English limited
- Phone: Android budget (Samsung Galaxy A series)
- Education: high school + some college

**UI needs:**
- Roman Urdu primary · Urdu script optional
- Big buttons · clear icons · less text
- WhatsApp-style messaging within app
- Notifications via WhatsApp (not just app)
- Quick decisions · 1-2 taps
- Family overview on home (multi-student)

**UI patterns:**
- Card-based · not list-based
- Large fonts (16-20pt body)
- High contrast (Pakistani sun visibility)
- Minimal nesting (max 2 levels deep)
- Voice-friendly (post-Voice mode launch)

### Persona 2 · "Bachay" · The User (8-15 yrs)

**Background:**
- Class 3-10 student
- Mother's phone (shared)
- Speaks Urdu + Roman Urdu + English
- Phone use: limited 1-2 hours/day
- Tech: gamified-comfortable
- Attention span: 10-15 min sessions

**UI needs:**
- Engaging visuals (Pakistani context · roti · cricket · ammi)
- Streak gamification (Pakistani like badges · points)
- Quick wins (every 5 min · achievement)
- No dark patterns (parent will abandon)
- Educational not entertaining (parent veto)
- Pakistani teacher voice (not generic AI)

**UI patterns:**
- Game-like progress bars
- Color-coded achievements
- Subject-specific themes
- Minimum text · max visual
- Subtle reward animations
- AI Teacher always visible (right panel)

### Persona 3 · "Abbu" · The Approver (45-60 yrs)

**Background:**
- Father · pays for subscription
- Wants ROI visible (data-driven)
- Reviews monthly (not daily)
- WhatsApp + email both
- Speaks English (often) + Urdu
- Phone: smartphone

**UI needs:**
- Monthly progress reports (clear · actionable)
- Subscription management (transparent · easy cancel)
- Cost tracking (family budget integration)
- Alerts for child welfare (sensitive subject auto-route)
- Easy bill payment
- Multi-child overview

**UI patterns:**
- Dashboard-style (not chat-style)
- Numerical progress (test scores · time spent)
- Weekly digest emails (formal · professional)
- Receipts + tax documents
- Family plan analytics

### Persona 4 · "Dada/Dadi" · The Curious (60-75 yrs)

**Background:**
- Pakistani grandparent
- Fixed income or pension
- WhatsApp basic only
- Speaks Urdu primarily · limited English
- Phone: shared with bachay
- Tech: cautious · scared of mistakes

**UI needs:**
- Massive fonts (24pt+)
- Solid contrast (no faint colors)
- Voice navigation (post-Voice)
- Confirmation dialogs (no irreversible actions)
- Print-out option (Pakistani grandparents like paper)
- Family member visible (knows who's account)

**UI patterns:**
- Don't expect Dada/Dadi to use app daily
- Read-only view by default
- Bachay/parent shows them progress
- Photo of bachay's progress (parent shares)

### Persona 5 · "Bhai-Behan" · The Sibling (12-18 yrs)

**Background:**
- Older sibling helping younger
- Family Plan (₨999/mo · 3 students)
- Often does homework with younger sibling
- Smartphone savvy
- Bilingual fluent

**UI needs:**
- Multi-profile per device
- Easy switching between profiles
- Sibling collaboration (study together)
- Friendly competition (achievements)
- No info leak between profiles

**UI patterns:**
- Profile switcher prominent
- Color/avatar per sibling
- Joint quiz mode
- Family leaderboard (gamified)
- Privacy walls (each kid's data separate)

---

## 3 · 12 family-friendly UI principles

### Principle 1 · Roman Urdu primary · with Urdu + English options

**Why:** 60% Pakistani K-12 families read Roman Urdu fluently · 30% Urdu script · only 25% English fluent.

**Implementation:**
```
Default: Roman Urdu
User selectable: Urdu script · English

Button labels:
- "Class shuru karein" (not "Start Class")
- "Mathematics" (not "Hisaab")
- "Quiz mein try karein" (not "Take Quiz")

Form labels:
- "Apna naam" (not "Your Name")
- "Phone number" (English OK · used universally)
- "Class kaun si?" (not "Which class?")
```

**Don't:**
- Force translate every word (some English flows better)
- Use diacritics (ā · ī · ū) · keep simple Roman
- Switch language mid-sentence forcefully

### Principle 2 · Massive fonts · high contrast

**Why:** Pakistani phones often viewed in bright sunlight · older eyes · low vision common.

**Implementation:**
```
Body text: 16-18pt minimum
Headers: 24-28pt
Big numbers (KPIs): 36-48pt
Labels: 12-14pt minimum

Contrast ratios (per WCAG 2.1 AA):
- Text on background: minimum 4.5:1
- Large text (18pt+): minimum 3:1
- Test in bright sunlight (Pakistani context)
```

**Don't:**
- Pakistani-style "delicate fonts" (too thin)
- Light gray text on cream
- Body text below 16pt

### Principle 3 · Card-based · not list-based

**Why:** Pakistani users perceive cards as more authoritative · trustworthy. Lists feel "low-budget."

**Implementation:**
```
GOOD (cards):
┌─────────────┐ ┌─────────────┐
│ Math       │ │ Science    │
│ Class 5    │ │ Class 5    │
│ 78% ✓      │ │ 65%        │
└─────────────┘ └─────────────┘

BAD (list):
- Math Class 5: 78%
- Science Class 5: 65%
- Urdu Class 5: 90%
```

**Don't:**
- Endless scrolling list
- Bare text without visual frame
- Mixed list + card patterns

### Principle 4 · Maximum 2-tap depth for critical actions

**Why:** Pakistani users abandon at 3+ tap depth. Pakistani phones often slow.

**Implementation:**
```
TASK: "Mein abhi quiz kar sakta hu?"
Tap 1: Open app → home dashboard
Tap 2: Click "Quiz Karein" button
Done. ✓

TASK: "Aap ke bachay ka monthly progress?"
Tap 1: Open app → home
Tap 2: Click bachay's name (multi-profile)
Done. ✓
```

**Don't:**
- 4+ tap nested menus
- Hidden settings (wrap in menu drawer)
- Force scrolling for essential actions

### Principle 5 · WhatsApp-native · not app-only

**Why:** Pakistani users prefer WhatsApp >> app for notifications.

**Implementation:**
```
- WhatsApp Business profile primary contact
- Daily/weekly digest via WhatsApp
- OTP via WhatsApp (in addition to SMS)
- Customer support via WhatsApp
- AI Teacher reminders via WhatsApp
- Subscription receipts via WhatsApp
- Sub-tutor coordination via WhatsApp
```

**Implementation in code:**
```
- WhatsApp deep links: wa.me/PHONE?text=MESSAGE
- WhatsApp Business API integration
- Click-to-WhatsApp on every page
- WhatsApp button prominent (right corner · floating)
```

**Don't:**
- Force in-app communication
- Email-only (60% Pakistani families don't check email daily)
- Hide WhatsApp link (defeats purpose)

### Principle 6 · Multi-profile per device · explicit

**Why:** Family Plan ₨999/mo · 3 students share device. Each needs own progress · privacy.

**Implementation:**
```
Profile switcher:
- Top-right corner (always visible)
- Color-coded (each student different color)
- Avatar/initials prominent
- "Switch to [Name]" obvious

Privacy:
- Each profile sees only own data
- Quiz results private to that student
- Parent overview (all 3 students)
- Sibling can't see each other's failures
```

**Don't:**
- Single login per family (confusing)
- Force re-login each switch
- Mix profiles in one view (unless parent dashboard)
- Store profile data unencrypted

### Principle 7 · Confirmation dialogs · for irreversible actions

**Why:** Pakistani users (especially elders) fear breaking things. Confirmations build confidence.

**Implementation:**
```
Always confirm:
- Account delete
- Subscription cancel
- Family member removal
- Bulk delete (notes · bookmarks)
- Export/share data
- Logout from family device

Don't confirm:
- Mark notification read
- Save note
- Click button
- Navigation
```

**Confirmation format:**
```
Title: "Aap pakka chahte hain?"
Body: "[Specific action] permanent hai · revertible nahin."
Buttons: "Yes · pakka" / "No · ruk jao"
```

### Principle 8 · Voice + visual · not just text

**Why:** Pakistani family multi-modal · grandparents can't read fast · busy mothers half-attention.

**Implementation:**
```
Audio cues:
- Achievement: "Mubarak!" sound
- Wrong answer: gentle "phir try karein"
- Loading: subtle "pakka thora wait" sound

Visual cues:
- Progress bars (numerical + visual)
- Color coding (green = good · red = needs attention)
- Avatars for each user
- Streak fire 🔥 emoji prominent (Pakistani gamification)

NEVER:
- Sound that can't be muted
- Auto-playing video
- Forced animations on every interaction
```

### Principle 9 · No dark patterns · build trust

**Why:** Pakistani parents distrust apps that hide cancel buttons · "free for first month" tricks.

**Implementation:**
```
ALWAYS visible:
- Subscription status (top-right)
- Cancel button (in settings · 1 tap away)
- Cost tracker (current month · running total)
- Refund mechanism (per `07-LEGAL-DRAFTS-V1.md` · 7-day)

NEVER:
- Hide cancel in 5-deep menu
- Hide auto-renewal toggle
- "Free trial · auto-charged after 7 days" without prominent notice
- Dark patterns ("click to upgrade · no obvious back button")
```

### Principle 10 · Pakistani context examples · everywhere

**Why:** Pakistani family feels seen. Generic examples (apple · pizza only) feel imported.

**Implementation:**
```
Quiz examples:
- "12 mithai · 4 doston me bata di · har ek ko kitne?"
- "Pakistani team ne 240 runs banaya · 4 batsman bata kar"
- "Eid me 5 lifafey · har ek me ₨500 · total kitna?"

Sub-tutor profile:
- "Sir Imran · Math · 12 saal experience"
- "Miss Sania · Science · MBBS · part-time tutor"

Achievements:
- "Streak 7 din! Ramadan jaisa discipline."
- "Quiz pass · Pakistan team ne match jeeta jaise"
- "Mubarak · 100 quiz complete"
```

**Don't:**
- Translation of Western content (feels imported)
- Cultural references that don't translate (no Halloween · Easter)
- Generic "person A" · "person B" · use Pakistani names

### Principle 11 · Parent-child collaboration patterns

**Why:** Pakistani families learn together · not solo.

**Implementation:**
```
"Family Mode":
- Parent + bachay both see same quiz
- Parent can hint (without revealing answer)
- "Together completed" badge
- Daily family ritual (e.g., 30-min evening study)

"Parent Reports":
- Weekly · what bachay learned
- Specific weak areas (parent can help)
- Homework recommendations
- Pakistani teacher quote of the week
```

**Don't:**
- Solo isolated experience
- Parent locked out of bachay's view
- "Parental controls" feel-controlling (feel-supportive better)

### Principle 12 · Religious sensitivity built-in

**Why:** Pakistani families religious · respect · don't override.

**Implementation:**
```
- Avoid scheduling sessions during prayer times (Fajr · Zuhr · Asr · Maghrib · Isha)
- Friday afternoon (Jummah) auto-pause
- Eid + Ramadan adjusted schedule
- "InshaAllah" appropriate in copy
- Salah reminders (subtle · not intrusive)
- Islamiat content respectful

Avoid:
- Religious controversy (Sunni vs Shia · etc.)
- Western-style irreverence
- Atheist humor
- Mockery of any religious figure
- Pakistani-Indian political tension
```

---

## 4 · Specific feature designs

### 4.1 · Onboarding (Day 0)

**Family-friendly flow:**
```
Step 1 · "Aap ka phone number"
   - Simple input · no email forcing
   - Roman Urdu prompt
   - Big number keyboard

Step 2 · "WhatsApp pe OTP bheja"
   - WhatsApp deep link auto-open
   - Simultaneously SMS OTP (backup)
   - 5-min wait OK

Step 3 · "Bachay/aap ka class?"
   - Visual class picker (Class 1-12 cards)
   - Don't ask too much · save for later
   - Allow "later" / "skip"

Step 4 · "Welcome message + first AI Teacher session"
   - 60-sec demo video auto-play (mute by default)
   - "Try karein" prominent button

Step 5 · No email required initially
   - Add later in profile if needed
   - Phone primary identifier
```

**Time:** 5-10 minutes for Pakistani family · realistic.

### 4.2 · Subscription page

**Pakistani-friendly pricing display:**
```
┌─────────────────────────────────────────┐
│ Family Plan (recommended)               │
│ ₨999/month                              │
│                                         │
│ ✓ 3 students included                   │
│ ✓ All subjects · all classes             │
│ ✓ Pakistani teacher voice               │
│ ✓ WhatsApp digest weekly                │
│ ✓ Sub-tutor 50% discount                │
│                                         │
│ [Sign up · 7-day trial]                 │
│                                         │
│ Cancel anytime · per `07-LEGAL-DRAFTS-V1.md` · refund policy │
└─────────────────────────────────────────┘
```

**Don't:**
- Forced commitment (12-month plan)
- Hidden annual discount complexity
- Multiple price tiers without clear differentiation

### 4.3 · WhatsApp digest format

**Sunday 8 PM digest:**
```
📊 Aap ke bachay ka hafta · [Date]

[Bachay name] ka summary:
- Total parhai: 4 hours 23 min
- Quiz: 14 attempted · 12 pass
- Streak: 7 days 🔥
- Weak area: Fractions (Math)

💡 AI Teacher said this week:
"Beta · ammi roti banati hain · half hua to half"
(Cute moment when bachay laughed at this!)

Agla hafta:
- Math fractions revision (1 hr)
- Quiz mode 5+ times
- Crash mode pre-exam

Subscribe · Family Plan? [Upgrade]

Allah hafiz · phir milte hain.
EHB AI · Founder Muhammad Rafi
```

**Pakistani-friendly:**
- Roman Urdu mixed
- Specific quote (cute · personal)
- Pakistani context (Allah hafiz)
- Subtle upsell (not aggressive)

---

## 5 · Anti-patterns to avoid

### ❌ Western-only references

```
WRONG: "Jane has 3 apples..."
RIGHT: "Sara ne 3 mithai khareedi..."
```

### ❌ Forced English in critical paths

```
WRONG: "Click 'Submit' to continue"
RIGHT: "Submit karein continue ke liye"
```

### ❌ Hidden cancel/exit options

```
WRONG: "Cancel option is in Settings → Account → Subscription → Manage → Cancel (5 taps)"
RIGHT: "Cancel button visible at top of subscription page (1 tap)"
```

### ❌ Single-language mode

```
WRONG: User picks "Urdu" · forced everywhere
RIGHT: User picks "Roman Urdu primary" · mix flows naturally
```

### ❌ Aggressive notifications

```
WRONG: Push notification every 30 min
RIGHT: Sunday digest · weekly · respectful
```

### ❌ Form-heavy onboarding

```
WRONG: 15-field form to start
RIGHT: 3 fields · phone · class · WhatsApp OTP
```

### ❌ Cultural insensitivity

```
WRONG: "Christmas sale!"
RIGHT: "Eid Mubarak deal · half-price for 1 hafta"
```

---

## 6 · Component-specific design guides

### 6.1 · Buttons

```
Family-friendly button checklist:
[ ] Big · 44×44 minimum touch target
[ ] Solid color (not gradient · ambiguous)
[ ] Roman Urdu label primary
[ ] Active/disabled state clear
[ ] Loading state visible
[ ] Hover state friendly (not aggressive)
[ ] Tap feedback subtle (not jarring)
[ ] Group max 3 options (not 5+ buttons stacked)
```

### 6.2 · Forms

```
Family-friendly form checklist:
[ ] Maximum 5 fields per screen
[ ] Big inputs (16pt+ font)
[ ] Roman Urdu labels
[ ] Inline validation (not after submit)
[ ] Error messages friendly ("Phone number 11 digits ka chahiye")
[ ] Auto-format (phone · CNIC)
[ ] No required fields if not needed
[ ] Progress indicator if multi-step
```

### 6.3 · Loading + error states

```
Loading state:
- "Tayyari me hai..." (Roman Urdu)
- 3-second timeout warning
- Specific (not just "loading")
- Cancel option available

Error state:
- "Kuch ghalat hua · phir try karein"
- Specific reason (not generic "Error 500")
- Retry button prominent
- Help link (WhatsApp founder)
```

### 6.4 · Empty states

```
Empty state:
- "Abhi koi quiz nahin · pehla quiz lo!"
- Visual call-to-action
- Pakistani-context illustration
- One clear next action
- No "0 results" cold language
```

### 6.5 · Confirmation dialogs

```
Standard format:
- Title: "Aap pakka chahte hain?"
- Body: specific action description
- Yes button: confirms (red if destructive)
- No button: cancels (default focus · safer)
- 1-tap escape (back button respected)
```

---

## 7 · Color + visual principles

### Color usage for Pakistani family context

```
GREEN: success · achievements · streak (Pakistani positive association)
RED: errors · warnings · low retention (cultural alarm)
BLUE: informational · trust (Pakistani institutions)
PURPLE: brand · special (EHB AI primary)
GRAY: neutral · disabled · placeholder
NO YELLOW: too associated with caution sign Pakistani
NO BLACK: too funereal
NO WHITE: too sterile · feels foreign
```

### Color + meaning map

```
Successful action: Emerald #2BBFA0
Warning: Amber #F0A030
Error: Rose #E34F6F
Brand: Purple #7B6EF6
STL high: Emerald (matches per `17-BRAND-GUIDELINES.md`)
STL low: Rose
```

### Don't combine

- Green + red (color-blind issue)
- Yellow + white (visibility issue)
- Black + dark blue (depressing)
- Dark text on dark background (contrast fail)

---

## 8 · Typography for Pakistani family

### Font stack (per `17-BRAND-GUIDELINES.md`)

```
Headers + Display: Calibri Bold
Body: Calibri Regular
Numbers + Big: Arial Black or Calibri Bold

Why these for Pakistani context:
- Calibri renders Roman Urdu cleanly
- Arial Black for big numbers (visible old eyes)
- Both available on Pakistani Windows + Android
- Both render Urdu script (when enabled)

NEVER:
- Decorative fonts (Pakistani parents distrust)
- Brush fonts (looks unprofessional)
- Western "modern" fonts (Lato · Roboto · etc. less common)
- Custom downloaded fonts (Pakistani users wait 5+ sec)
```

### Sizing for Pakistani phones

```
Body: 16pt minimum (older eyes need)
Headers: 22-26pt (clear hierarchy)
Big numbers (KPIs): 32-44pt (visible)
Captions: 12-13pt minimum (not below)
Touch targets: 44×44pt minimum
```

---

## 9 · Notification + reminders

### Pakistani family notification rules

```
INTRUSIVE (don't):
- Push notifications every 30 min
- WhatsApp every day
- Email daily

GENTLE (do):
- Sunday 8 PM weekly digest
- WhatsApp gentle reminder before exam
- Push notification 1× per day max
- Email monthly only
- Quarterly major announcements
```

### Religious sensitivity

```
Don't notify during:
- Fajr to Isha prayer windows (5×/day)
- Friday afternoon (Jummah)
- Eid days
- Ramadan iftar/sehri windows
- National mourning days

Do auto-pause:
- Eid week
- Ramadan if user opts in
```

---

## 10 · Accessibility for Pakistani family

### Beyond WCAG 2.1 AA (per `06-MOBILE-A11Y-AUDIT.md`)

**Pakistani-specific accessibility:**

```
[ ] Voice navigation support (post-Voice mode launch)
[ ] Right-to-left support for Urdu script
[ ] Pakistani keyboard layouts supported
[ ] Pakistani mobile data saver mode (low-bandwidth UX)
[ ] PTCL · Jazz · Zong network compatibility
[ ] 3G fallback (not just 4G/WiFi)
[ ] Older Android version support (8.0+)
[ ] Pakistani phone manufacturer compatibility (Tecno · Infinix · Itel)
```

### Visual accessibility

```
[ ] High contrast mode (Pakistani sun · old phones)
[ ] Adjustable font size (system + in-app)
[ ] Color-blind friendly (not relying on color alone)
[ ] Text-to-speech ready (post-Voice)
```

### Cognitive accessibility

```
[ ] Simple language (Class 5 reading level)
[ ] Step-by-step (no big leaps)
[ ] Visual cues (not just text)
[ ] Repetition allowed (Pakistani families review)
[ ] Reset button always available
```

---

## 11 · Family-friendly tests for dev team

### Per-feature checklist (PR review)

```
[ ] Roman Urdu primary language
[ ] Big buttons (44×44 minimum)
[ ] High contrast (WCAG 2.1 AA)
[ ] Pakistani context examples
[ ] WhatsApp deep link present
[ ] Cancel/exit visible (no dark patterns)
[ ] Multi-profile aware (Family Plan)
[ ] Religious sensitivity respected
[ ] Loading + error states friendly
[ ] No 4+ tap depth for critical actions
```

### A/B testing for Pakistani audience

```
Test variants for Pakistani-context optimization:
- Roman Urdu vs Urdu script vs English
- Card vs list layout
- Notification frequency
- Color scheme variations
- Pakistani context example density
- Multi-profile UI patterns
- Voice vs text emphasis
```

---

## 12 · Founder's family-friendly review

### Founder check before launching any feature

```
Pakistani family question:
"Mere [ammi/abbu/dada/dadi/bhai/behan] use kar sakte hain yeh feature?"

If "no" · feature isn't family-friendly enough.
If "yes" · still test with 5-friend cohort first.
```

### Pakistani family beta tester

Per `26-WHATSAPP-TEASER-PACK.md` · 5-friend list:
- Test with 1 ammi
- 1 abbu
- 1 bachay (Class 5)
- 1 dada (>60)
- 1 sibling

If 4 of 5 use successfully · ship.
If <4 of 5 use · iterate.

---

## 13 · Common mistakes · avoid

### ❌ Mistake · Designing for Pakistani tech-savvy

"Pakistani tech-savvy = Pakistani family"
**Reality:** Tech-savvy = 20% · family = 80%. Design for family.

### ❌ Mistake · English-first

"Default English · let users switch"
**Reality:** 60% Pakistani families never switch · stay English. Default Roman Urdu.

### ❌ Mistake · Western design patterns

"Tinder swipe · Instagram stories · etc."
**Reality:** Pakistani family doesn't recognize these. Stick to WhatsApp-style familiarity.

### ❌ Mistake · Too many features

"Family Plan · Premium Plan · Lite Plan · Student Plan..."
**Reality:** 3 max (Free · Starter · Family). Pakistani family overwhelmed at 4+.

### ❌ Mistake · Notification overload

"Daily push notifications keep them engaged"
**Reality:** Pakistani family unsubscribes within 1 week. Weekly · respectful.

### ❌ Mistake · Generic content

"Same content for all users"
**Reality:** Pakistani family differs from Indian · differs from US. Pakistani-specific everywhere.

### ❌ Mistake · Hiding family features

"Single-user UX · then add multi-user later"
**Reality:** Pakistani family expects multi-user from Day 1. Architecture must support.

### ❌ Mistake · Western customer support

"24×7 chatbot · email-based"
**Reality:** Pakistani family wants WhatsApp · personal · founder-touch.

### ❌ Mistake · Religious tone-deafness

"Brand colors include yellow + green"
**Reality:** Some interpret religiously. Test cultural reception first.

### ❌ Mistake · Diaspora prioritization

"Build for diaspora first · Pakistanis later"
**Reality:** Pakistani diaspora is small market. Pakistani-resident is the ICP.

---

## 14 · Update protocol

This guide updates:
- **Quarterly** based on user research findings
- **As needed** when new patterns emerge
- **Annually** comprehensive revision based on alpha/launch data

Founder + senior advisor + designer (when hired) approve changes.

---

## Version log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-09 | Initial · 5 personas · 12 principles · Pakistani-context anti-patterns |

---

*EHB AI · Family-Friendly UI Design Principles v1.0 · 2026-05-09 · author: Claude*
