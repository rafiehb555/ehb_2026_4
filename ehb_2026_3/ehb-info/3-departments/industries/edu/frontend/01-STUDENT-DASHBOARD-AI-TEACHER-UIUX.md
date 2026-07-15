# EDU Frontend 01 · Student Dashboard + AI Teacher UI/UX · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase F.3 · Education execution Priority 3 · Frontend Module 1 of 12)
> **Audience:** UI/UX Designer (Figma) + Frontend Dev
> **Founder rule:** "THE UI MUST FEEL LIKE A HUMAN TUTOR" · NOT school ERP · NOT boring LMS
> **Pattern:** Per Home Dashboard skill universal layout (Rule 1+2 IMMUTABLE positions)

---

## 1. SCOPE

This canonical defines the 2 most critical Education AI UI screens:

### Screen 1 · Student Dashboard
Landing page after login · personalized AI-driven learning hub
- Continue Learning section
- AI Recommendations
- Weak Areas (gentle · supportive)
- STL Progression
- Recent Lessons
- AI Memory Continuity prompt
- Upcoming Quizzes
- Engagement Streaks

### Screen 2 · AI Teacher Interface
Heart of platform · 2-column learning layout (per founder spec)
- Left: Lesson/content panel
- Right: AI chat panel (always available)
- 4 modes: Explain · ELI5 · Crash Course · Summarize
- Multilingual switching
- Real-time AI typing indicator
- AI memory continuity across sessions

---

## 2. UNIVERSAL LAYOUT (per Home Dashboard skill Rule 1)

### Top Bar (positions IMMUTABLE)
```
┌────────────────────────────────────────────────────────────────────┐
│ [≡ EHB Education]   [🔍 Search topics/lessons]  [🌐 EN/UR] [🔔][👤] │
└────────────────────────────────────────────────────────────────────┘
```

- Logo/Hamburger: top-left
- Search: top-center (search lessons · topics · courses · AI history)
- **Language toggle** (EDU-specific addition · prominent for multilingual UX)
- Notifications: top-right
- Profile avatar: top-right (immediately right of bell)

### Bottom Nav (mobile · positions IMMUTABLE)
```
┌──────────┬──────────┬──────────┬──────────┬──────────┐
│  🏠 Home │ 🤖 Tutor │ 📚 Learn │ 🏆 STL  │ 👤 Profile│
└──────────┴──────────┴──────────┴──────────┴──────────┘
```

### Sidebar (desktop · LEFT)
- Home · AI Tutor · My Courses · Quizzes · STL · Wallet · Settings

---

## 3. STUDENT DASHBOARD LAYOUT

### Hero Section (warm · personal · NOT corporate)
```
┌────────────────────────────────────────────────────────────────────┐
│                                                                     │
│  👋 Welcome back, Ahmed!                                            │
│  Your AI Teacher remembers · ready to continue from where you left  │
│                                                                     │
│  ┌──────────────────────────────┬─────────────────────────────────┐│
│  │ 📖 CONTINUE LEARNING         │ 🎯 TODAY'S GOAL                ││
│  │                              │                                 ││
│  │ Algebra · Lesson 5 of 12     │ Complete 1 quiz                ││
│  │ ████████░░░░ 67% complete    │ Practice weak area: Factoring  ││
│  │ [Resume Lesson]              │ ✨ Earn 5 STL points           ││
│  │                              │                                 ││
│  └──────────────────────────────┴─────────────────────────────────┘│
└────────────────────────────────────────────────────────────────────┘
```

### Quick Actions (4 big · founder-spec icons 64×64)
```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│   🤖         │   📝         │   ❓         │   💡         │
│ Ask AI       │ Take Quiz    │ Get Help     │ Learn New    │
│ Teacher      │              │ ELI5         │ Topic        │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

### AI Recommendations Section
```
┌────────────────────────────────────────────────────────────────────┐
│  ✨ AI THINKS YOU SHOULD LEARN NEXT                                 │
│  ────────────────────────────────────────────────────────────────  │
│                                                                     │
│  Based on what you've been learning · here are 3 perfect topics:   │
│                                                                     │
│  ┌─────────────────┬─────────────────┬─────────────────┐           │
│  │ Quadratic       │ Simultaneous    │ Polynomial      │           │
│  │ Equations       │ Equations       │ Long Division   │           │
│  │                 │                 │                 │           │
│  │ Why? Builds on  │ Why? You aced   │ Why? Practice   │           │
│  │ what you just   │ algebra quiz    │ for next exam   │           │
│  │ learned         │ yesterday       │                 │           │
│  │                 │                 │                 │           │
│  │ [Start]         │ [Start]         │ [Start]         │           │
│  └─────────────────┴─────────────────┴─────────────────┘           │
└────────────────────────────────────────────────────────────────────┘
```

### Weak Areas Section (SUPPORTIVE tone · not punitive)
```
┌────────────────────────────────────────────────────────────────────┐
│  💪 LET'S STRENGTHEN THESE TOGETHER                                 │
│  ────────────────────────────────────────────────────────────────  │
│  These are areas where AI noticed you can improve · normal!         │
│                                                                     │
│  ┌────────────────────┬────────────────────┐                       │
│  │ 📐 Factoring       │ 🧮 Word Problems   │                       │
│  │ Confidence: 45%    │ Confidence: 62%    │                       │
│  │                    │                    │                       │
│  │ AI suggests:       │ AI suggests:       │                       │
│  │ • 5 practice quizzes│ • Step-by-step ELI5│                      │
│  │ • Visual examples  │ • Real-life examples│                      │
│  │                    │                    │                       │
│  │ [Practice Now]     │ [Get ELI5 Help]   │                       │
│  └────────────────────┴────────────────────┘                       │
└────────────────────────────────────────────────────────────────────┘
```

### STL Progression Card (motivating · per Home Dashboard skill)
```
┌────────────────────────────────────────────────────────────────────┐
│  🏆 YOUR LEARNING TRUST LEVEL · STL                                 │
│  ────────────────────────────────────────────────────────────────  │
│                                                                     │
│        ╭─────╮                                                      │
│       │  L4  │  Verified Learner                                    │
│        ╰─────╯  Score: 47/100                                       │
│        ████████░░ 47%                                               │
│                                                                     │
│  Next milestone (L5 Trusted at 55):                                 │
│  • Complete 3 more quizzes                                          │
│  • 7-day learning streak                                            │
│  • Pass 1 advanced topic                                            │
│                                                                     │
│  [View STL Journey] →                                               │
└────────────────────────────────────────────────────────────────────┘
```

### Engagement Streaks (gentle gamification · NOT pressure)
```
┌────────────────────────────────────────────────────────────────────┐
│  🔥 5-DAY LEARNING STREAK · keep it up!                             │
│                                                                     │
│  Mon ✅  Tue ✅  Wed ✅  Thu ✅  Fri ✅  Sat ⏳  Sun ⏳            │
│                                                                     │
│  Total this week: 42 minutes (7 lessons · 3 quizzes)               │
└────────────────────────────────────────────────────────────────────┘
```

### Recent Lessons (timeline · resumable)
```
┌────────────────────────────────────────────────────────────────────┐
│  📚 RECENT LESSONS                                                  │
│  ────────────────────────────────────────────────────────────────  │
│  • 2h ago · Algebra · Solving for X (75% · resume)                  │
│  • Yesterday · Geometry · Triangles (100% · review)                │
│  • 2 days ago · Trigonometry · Sine/Cosine (60% · resume)          │
│  • [View all 12 lessons]                                            │
└────────────────────────────────────────────────────────────────────┘
```

### Upcoming Quizzes
```
┌────────────────────────────────────────────────────────────────────┐
│  📝 UPCOMING QUIZZES                                                │
│  ────────────────────────────────────────────────────────────────  │
│  • Today 4 PM · Algebra Practice (10 min · adaptive)                │
│  • Tomorrow · Weekly Math Quiz (30 min · graded)                    │
└────────────────────────────────────────────────────────────────────┘
```

### AI Floating Button (always · bottom-right)
```
              ┌─────┐
              │ 🤖  │  ← Click to open AI Teacher
              └─────┘
                Press space bar to ask quick question (desktop)
```

---

## 4. AI TEACHER INTERFACE LAYOUT

### Desktop · 2-Column Split (per founder spec)
```
┌────────────────────────────────────────────────────────────────────┐
│ [Top Bar · same as universal]                                       │
├────────────────────────────────────────────┬───────────────────────┤
│                                             │                       │
│  📖 LESSON PANEL (LEFT 60%)                │  🤖 AI TEACHER (40%)  │
│  ════════════════════════════════════════  │  ═══════════════════  │
│                                             │                       │
│  Topic: Algebra · Solving Quadratic         │  Mode: 💡 ELI5       │
│  Equations                                  │  Lang: 🌐 English     │
│                                             │  ─────────────────    │
│  A quadratic equation is an equation        │                       │
│  where the highest power is 2 · for         │  💬 You: "I don't     │
│  example: x² + 5x + 6 = 0                   │     understand why we  │
│                                             │     factorize"         │
│  We solve them in 3 ways:                   │                       │
│  1. Factoring                               │  🤖 AI Teacher:       │
│  2. Quadratic Formula                       │     "Great question · │
│  3. Completing the square                   │     let me explain    │
│                                             │     simply..."        │
│  [Watch 5-min video]                        │                       │
│                                             │     Imagine you have  │
│  [Take notes 📝]    [Bookmark 🔖]          │     12 candies and     │
│                                             │     want to share..."  │
│                                             │                       │
│                                             │  [Voice 🎤] [Send →]  │
│                                             │                       │
│  Modes:                                     │                       │
│  [📖 Explain] [💡 ELI5] [⚡ 2-min Crash]    │                       │
│  [📋 Summarize]                             │                       │
└────────────────────────────────────────────┴───────────────────────┘
```

### Mobile · Single Column with Tab Switch
```
┌────────────────────────────────────────────┐
│ [Top Bar]                                   │
├────────────────────────────────────────────┤
│  ┌──────────┬──────────┐                   │
│  │ 📖 Lesson │ 🤖 AI    │ ← swipe to toggle │
│  └──────────┴──────────┘                   │
│                                             │
│  [Active panel content]                     │
│                                             │
│                                             │
│                                             │
│                                             │
├────────────────────────────────────────────┤
│  [Bottom Nav]                               │
└────────────────────────────────────────────┘
```

### AI Teacher Modes (4 · founder-locked)

**Mode 1 · 📖 Explain** (depth-controlled)
- Standard educational explanation
- Includes examples · prerequisites check
- Best for: structured learning

**Mode 2 · 💡 ELI5** (Explain Like I'm 5)
- Simplified · friendly · uses analogies
- Pakistani cultural context (chapatis · cricket · etc.)
- Best for: confusing topics · younger learners

**Mode 3 · ⚡ 2-min Crash Course**
- Compressed · structured · core concepts only
- Bullet-point style
- Best for: quick review · exam prep

**Mode 4 · 📋 Summarize**
- Condense lesson/conversation/document
- Multiple lengths (short · medium · long)
- Best for: end of lesson · exam prep · review

### AI Chat Behaviors

**While AI thinking:**
```
🤖 AI Teacher is thinking...
   ⠋ Considering your learning style
   ⠙ Checking your past lessons
   ⠹ Crafting personalized explanation
```

**Confidence indicators:**
- 90-100%: Green check "High confidence"
- 70-89%: Yellow info "Moderate confidence · let me know if unclear"
- 50-69%: Orange warning "I'm not 100% sure · would you like a human teacher to verify?"
- < 50%: Red alert "I'm uncertain · let me connect you to a human teacher"

**Suggested next actions (after each AI response):**
- "Take a quick quiz on this 📝"
- "Get a simpler ELI5 explanation 💡"
- "Show me a real-life example 🌍"
- "Move to next topic →"

**Memory continuity:**
- "Last time we talked about factoring · should we continue?"
- "You struggled with X yesterday · ready to revisit?"

---

## 5. COMPONENT LIBRARY (13 universal · per Home Dashboard skill Rule 2 · EDU-flavored)

| # | Component | EDU Adaptation |
|:-:|-----------|----------------|
| 1 | **ServiceTile** | LessonTile (course · progress · resume) |
| 2 | **IndustryCard** | SubjectCard (Math · Science · English · Urdu) |
| 3 | **QuickActionBtn** | Same · 64×64 · big icons |
| 4 | **StatusBadge** | Confidence colors (green/yellow/orange/red) |
| 5 | **ProgressRing** | Course progress · weak topic confidence · STL gauge |
| 6 | **ActivityRow** | Lesson activity timeline |
| 7 | **PendingTaskCard** | "Quiz pending" · "Resume lesson" · etc. |
| 8 | **DrillDownLink** | Course → Module → Lesson → Topic |
| 9 | **NotificationDot** | New AI suggestion · quiz available |
| 10 | **ProfileAvatar** | With STL ring · age-aware (under-13 shows guardian icon) |
| 11 | **AiCommandBar** | EXPANDED for EDU · 4 mode buttons + voice + multilingual |
| 12 | **EmptyState** | Friendly · educational ("No lessons yet · explore topics!") |
| 13 | **LoadingSkeleton** | Subtle shimmer · doesn't distract from learning |

### EDU-Specific Components (additional)

**14. AiThinkingIndicator** — animated dots + status text
**15. ConfidenceMeter** — visual confidence score with color coding
**16. StreakCalendar** — 7-day learning streak visualization
**17. WeakAreaCard** — supportive · NOT shame-based
**18. ModeSelector** — Explain/ELI5/Crash/Summarize buttons
**19. LanguageToggle** — prominent EN/UR/AR switcher
**20. AiResponseBubble** — chat bubble with confidence + sources

---

## 6. UX STATES

### Loading States (subtle · non-distracting)
- LoadingSkeleton with shimmer · matches final UI
- Page entry: 200ms fade-up
- Stagger: 30ms per card

### Empty States (friendly · educational)
- "No lessons yet · let's start with something fun! [Browse Topics]"
- "No quizzes taken · ready for your first one? [Take Quiz]"
- "AI memory empty · let's build your learning profile! [Start Learning]"

### AI Thinking States (per founder spec)
- Animated dots + status messages
- Multiple tones based on operation:
  - Quick query: "🤖 Thinking..."
  - Complex: "🤖 Considering your learning history..."
  - Quiz gen: "🤖 Crafting personalized questions..."

### Error States (gentle · recoverable)
- "Hmm · I couldn't load this · let's retry?" [Retry]
- "Slow connection · checking again in 5 seconds..."
- "AI is busy · try a quick question while we wait?"

### Offline States (offline-friendly per founder spec)
- Banner: "📵 Offline mode · using cached lessons"
- Disabled actions show: "Available when online"
- Queued requests: "Will send when connected"

### Weak Network Handling
- Detected via Network Information API
- Switch to text-only mode (skip videos)
- Compress AI responses to shorter form

### Error Recovery UX
- Auto-retry with exponential backoff
- User can manually retry
- Offline queue for important actions

---

## 7. ACCESSIBILITY (per founder spec · founder education for low-literacy users)

### Low-Literacy Mode (toggle in settings)
- Larger fonts (18px body · vs 14px standard)
- More icons · less text
- Voice prompts on key actions
- Step-by-step wizards (NOT dense forms)
- Simple words (Grade 3 reading · per Home Dashboard skill)

### Dyslexia-Friendly Mode
- OpenDyslexic font option
- Larger letter spacing (0.05em)
- Cream background (vs white · less harsh)
- No italics
- Clearer paragraphing

### Multilingual Fonts
- English: DM Sans + Inter fallback (per Round 16 lock)
- Urdu: Noto Nastaliq Urdu + Jameel Noori Nastaleeq fallback
- Arabic: Noto Naskh Arabic + Cairo fallback (Phase 3)
- RTL support for Urdu + Arabic

### Keyboard Navigation
- Tab order logical (top-bar → main content → AI panel → footer)
- Skip links: "Skip to main content" · "Skip to AI Teacher"
- Keyboard shortcuts:
  - `/` focus search
  - `?` open help
  - `Space` toggle AI Teacher
  - `Esc` close panels

### Screen Reader Readiness
- All images have alt text
- Aria labels on icon-only buttons
- Aria live regions for AI responses
- Semantic HTML (NOT div soup)
- Tested with NVDA · VoiceOver · TalkBack

### Visual Accessibility
- Color contrast WCAG AA minimum (AAA preferred)
- 48×48px minimum tap targets
- Focus indicators visible (2px outline · primary color)
- Color NOT only indicator (icons + text + color)

---

## 8. DESIGN SYSTEM

### Typography (per Round 16 lock · multilingual-aware)
```
Latin (EN):
  Font: DM Sans + Inter fallback
  H1: 22px / 1.2 / weight 500
  H2: 18px / 1.3 / weight 500
  H3: 16px / 1.4 / weight 500
  Body: 14px / 1.5 / weight 400
  Caption: 12px / 1.4 / weight 400

Urdu (UR):
  Font: Noto Nastaliq Urdu + Jameel Noori
  H1: 24px (Urdu reads larger)
  H2: 20px
  Body: 16px
  RTL direction

Arabic (AR · Phase 3):
  Font: Noto Naskh Arabic
  Similar sizing to Urdu
  RTL direction
```

### Spacing System (per Round 16)
- Base: 8px
- Scale: 4 · 8 · 12 · 16 · 24 · 32 · 48
- Card padding: 16-24px
- Page margins: 16 mobile · 24 tablet · 32 desktop

### Color System (MS Fluent · per Round 16 EDU = public-facing)
```
Primary:    #534AB7  (Purple · MS Fluent)
Success:    #1D9E75  (Teal · positive learning)
Warning:    #F0A030  (Amber · weak areas)
Error:      #DC2626  (Red · only critical · NOT for low quiz scores)
Background: #FAFAFA  (Light grey)
Card:       #FFFFFF
Text:       #0F172A  (Slate 900)
Subtext:    #475569  (Slate 600)
Border:     #E2E8F0
AI bubble:  #EEF2FF  (very light purple · friendly · not jarring)
Streak:     #F59E0B  (Amber · celebratory)
```

### Cards (per Home Dashboard skill iOS Diamond style for premium feel)
- Radius: 12px (cards) · 8px (inputs) · 6px (chips)
- Shadow: subtle (NOT heavy · NOT iOS-Diamond plastic for student-facing · MS Fluent simple)
- Hover lift: -4px translate + scale 1.02 · 250ms transition

### AI Interaction Patterns
- AI bubble: light purple bg · purple accent · rounded
- User bubble: white bg · grey border · rounded
- Typing indicator: 3 animated dots
- Voice button: pulse animation while listening
- Confidence badge: subtle (top-right of AI bubble)

### Animations (motion · per Round 16)
- Page entry: fade-up 200ms · 30ms stagger
- Card hover: lift -4px · 250ms ease
- AI response: fade-in word-by-word (typewriter effect · NOT instant dump)
- Quiz transitions: slide left/right
- Streak update: bounce animation
- Confetti on cert earn: subtle · NOT overdone

---

## 9. INTERACTION PATTERNS

### AI Voice Mode
- Press-and-hold voice button (mobile) OR press space bar (desktop)
- Visual indicator: pulsing circle around button while listening
- Auto-detect language (EN/UR)
- Transcribe in real-time (show text)
- Confirm before send: "Send: 'What is photosynthesis?'" [Yes/Edit]

### AI Memory Continuity
- On dashboard load: "Last session: Algebra · Lesson 5 · should we continue?"
- Mid-session: AI references past topics naturally ("Like we discussed yesterday...")
- Memory toggle: "🧠 Memory ON" badge in AI panel · click to disable for that session

### Quiz Auto-save
- Save answer on each question · NOT just submit
- Resume from where left off
- Network failure → queue + retry

### Lesson Bookmarks
- Click 🔖 to bookmark · save with note
- Bookmarks page · filter by course/topic
- AI uses bookmarks for personalized review

### Note Taking
- 📝 button opens side drawer
- Markdown supported
- Auto-save (debounced 2s)
- AI can summarize student notes
- Notes searchable in main search

---

## 10. NAVIGATION SYSTEMS

### Mobile Bottom Nav (5 items · always visible · IMMUTABLE)
```
🏠 Home  |  🤖 Tutor  |  📚 Learn  |  🏆 STL  |  👤 Profile
```

### Desktop Sidebar (collapsible)
```
🏠 Home (Dashboard)
🤖 AI Tutor
📚 My Courses
   ├── Active (3)
   └── Completed (5)
📝 Quizzes
   ├── Upcoming
   └── Past Results
🏆 STL Journey
💼 Wallet & Subscription
🌐 Languages
⚙️ Settings
```

### Drill-Down Pattern (per Home Dashboard skill Rule 5)
```
Home → Course → Module → Lesson → Topic → AI Chat
```

### Breadcrumb (always visible on lesson pages)
```
Home > Math > Algebra > Lesson 5: Quadratic Equations
```

---

## 11. STUDENT JOURNEY FLOWS

### Flow A · First-Time Student
```
Land on /landing
   ↓
Sign up (under-13 → guardian flow)
   ↓
Onboarding wizard (3 screens):
  1. "What grade are you in?"
  2. "What subjects interest you?"
  3. "How do you learn best?" (visual/audio/reading)
   ↓
Land on /dashboard
   ↓
Empty state: "Welcome! Let's start learning"
   ↓
First Quick Action click → Browse topics OR Ask AI
   ↓
First lesson → completion → first quiz
   ↓
First AI Tutor interaction → memory created
   ↓
First STL points earned → motivation
```

### Flow B · Returning Student
```
Land on /dashboard
   ↓
Hero: "Welcome back · continue from Algebra Lesson 5"
   ↓
Click "Resume Lesson" → straight to where left off
   ↓
AI Teacher panel auto-shows last conversation
   ↓
Continuous learning with memory
```

### Flow C · AI Quick Question
```
Anywhere in app → click 🤖 floating button
   ↓
AI Teacher panel slides up (mobile) OR side opens (desktop)
   ↓
Last conversation visible (memory)
   ↓
Ask new question → AI responds
   ↓
Suggested actions (quiz · ELI5 · next topic)
```

### Flow D · Weak Area Practice
```
Dashboard → "Let's strengthen these together"
   ↓
Click weak area card → /practice/<topic>
   ↓
Adaptive quiz starts (easier than usual)
   ↓
Wrong answer → AI explains gently with ELI5
   ↓
Right answer → encouragement + harder question
   ↓
Practice complete → confidence updated
   ↓
Back to dashboard · weak area improved
```

---

## 12. INTEGRATIONS

### With Backend (per EDU API 01 · Phase F.2)
- All AI calls via `/edu/ai/*` endpoints
- Auth via universal `/auth/*`
- Student profile via `/edu/auth/student-profile`
- Course/lesson data via Phase 3 EDU APIs (TBD)

### With Existing Education AI Build
- Reuses tasks #188-218 components where possible
- Extends with new screens · doesn't duplicate
- Multi-AI Box (task #189) integrated for transparency

### With OLS Pattern
- Same universal layout components reused
- Same theme tokens
- Different data + different AI personality

### With AI Marketplace
- AI Tutor Module (existing build · `tutor.explain` · `tutor.summary` · etc.)
- Multi-language voice support
- Memory system shared

---

## 13. PERFORMANCE TARGETS

| Metric | Target |
|--------|:------:|
| FCP (First Contentful Paint) | < 1.5s |
| LCP (Largest Contentful Paint) | < 2.5s |
| TTI (Time to Interactive) | < 3.5s |
| CLS (Cumulative Layout Shift) | < 0.1 |
| AI response render | < 500ms after API response |
| Voice transcription latency | < 200ms |
| Bundle size (initial) | < 350KB gzipped |
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 95 |

### Optimization
- Next.js App Router with React Server Components
- Image optimization (next/image · WebP · responsive)
- Font optimization (next/font · subset Urdu+Latin)
- Lazy load AI Teacher panel (not above fold initially)
- Service Worker (Phase 2 · offline support per founder spec)

---

## 14. TESTING REQUIREMENTS

### Component Tests (Storybook + Vitest)
- All 20 components in all states
- Visual regression (Chromatic · Phase 2)

### Integration Tests
- First signup flow
- AI question → response → followup
- Quiz take → submit → feedback
- Lesson resume from memory

### E2E Tests (Playwright)
- Full first-time student journey
- Returning student journey
- AI memory continuity test
- Multilingual switching

### Accessibility Tests
- axe-core CI gate (zero violations)
- Manual screen reader test (NVDA · VoiceOver)
- Keyboard-only navigation test
- Low-literacy mode usability

### Mobile Tests
- iOS Safari (latest · 1 prior)
- Chrome Android
- Low-end Android (Pakistan optimization · Snapdragon 6XX target)

---

## 🔗 BINDING REFERENCES

- `EDU-EDUCATION-UNIFIED.md` v1.1 (Pillar #1 master)
- `01-EDU-LMS-CORE-PRISMA-SCHEMA.md` v1.0 (DB schema for course/lesson data)
- `01-AUTH-AI-TEACHER-API.md` v1.0 (API contracts this UI consumes)
- `EHB-MASTER-MISSION-LOCK-V1.md` v1.0 (centralized AI Core)
- `EDUCATION-AI-QUALITY.md` (existing canonical · validation phase mode)
- `01-CLIENT-DASHBOARD-UIUX.md` (OLS pattern reference · same universal layout)
- 7 portable Claude skills (especially Home Dashboard · Rule 1+2 universal layout · Rule 6 accessibility-first)
- Existing Education AI build (tasks #188-218 · book reader · AI panel · 2-column layout · feedback · multi-AI box)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase F.3 · EDU Frontend Module 1 of 12 · Education execution Priority 3)** — Created. 14 sections covering Student Dashboard layout · AI Teacher 2-column interface · 20 components · UX states · accessibility (low-literacy · dyslexia-friendly · multilingual fonts · screen readers) · MS Fluent design system · interaction patterns · navigation · 4 student journey flows · backend integrations · performance · testing. Production-ready for UI/UX Designer Figma + Frontend Dev implementation. Per founder rule: feels like human tutor · NOT school ERP.

---

*EDU Frontend 01 · Student Dashboard + AI Teacher UI/UX · v1.0 LOCKED 2026-05-08 · "Heart of platform · 2 most critical screens · production-ready · accessibility-first · multilingual · feels like human tutor."*
