# EHB Education AI — Premium Dashboard Spec

> **Status:** LOCKED v1.0 · 2026-05-05
> **Owner:** Founder + AI Lead + UI Lead
> **Type:** ⭐⭐⭐ Flagship industry dashboard — model for the 37 other industries
> **Mission:** Build the world's best Education AI — every student, every subject, every level, every country trusts EHB to learn faster, deeper, and verified.

---

## 🎯 The promise

> "Apni book uthao · class chunlo · AI tumhe pori book ek din mein paragraph-by-paragraph samjhaye · phir tumse exam le · phir tumhara STL upgrade kare. Globally jo strong research hai, jo verified hai, jo flop hai — sab ek dashboard mein."

In plain English: a student opens EHB → in 60 seconds is reading their own school book with an AI tutor on the side that explains every paragraph, summarizes chapters, gives a 2-minute crash course, surfaces global research on the topic, marks which information is **verified by trusted authorities** (with STL trust chips), and at the end gives a personalized exam to lock the learning.

---

## 🧭 Entry flow (5 simple steps)

A non-technical user reaches mastery in 5 clicks. No tutorial needed.

```
Step 1 → Pick subject     (Math · Science · English · Urdu · Computer · 25+)
Step 2 → Pick level       (School · College · University · Professional)
Step 3 → Pick institution (search + EHB-verified badge if registered)
Step 4 → Pick class       (Grade 1–12 · BS · MS · PhD · or "Self-study")
Step 5 → Pick book        (full list of class books · STL chip on each · AI summary preview)
```

After Step 5 → user lands on **Book Reader screen** (split 60/40 — book left, AI right).

Every step remembers the choice — next visit pre-fills it.

---

## 🪟 Book Reader screen — the heart

### Layout (60 / 40 split, desktop ≥ 1280px)

```
┌──────────────────────────────────┬────────────────────────────────┐
│                                  │                                │
│         BOOK VIEWER 60%          │       AI TUTOR PANEL 40%       │
│  ┌────────────────────────────┐  │  ┌──────────────────────────┐  │
│  │ Chapter 4 — Photosynthesis │  │  │  💬 Ask anything         │  │
│  │                            │  │  │                          │  │
│  │ Photosynthesis is the      │  │  │  📖 Phase summary        │  │
│  │ process used by plants...  │  │  │  🧠 ELI5 mode            │  │
│  │                            │  │  │  ⚡ 2-min crash course    │  │
│  │ [annotated highlights ▼]   │  │  │  🌍 Global research      │  │
│  │                            │  │  │  ✅ Verified facts       │  │
│  └────────────────────────────┘  │  │  ❌ Rejected/flop info   │  │
│  ◀  Page 47 of 213  ▶            │  │  📝 Exam me on this      │  │
│  Chapter list · Bookmarks · TTS  │  │                          │  │
│                                  │  └──────────────────────────┘  │
└──────────────────────────────────┴────────────────────────────────┘
```

Tablet (768–1279px): same split but AI panel collapses to right edge with toggle.
Mobile (<768px): book full-screen + AI as bottom sheet (swipe up to expand).

### Book viewer controls

- Top bar: book title · current chapter · STL trust chip · verifier name (e.g. `Punjab Textbook Board · STL L7`)
- Bottom bar: page nav (◀ ▶) · jump to chapter · bookmark · search-in-book · TTS read-aloud
- Highlight system: tap any paragraph → 4 actions appear (Explain · Summarize · Quiz me · Add to flash-cards)
- Annotations sync to user account (Mongo) — visible across devices

### AI tutor panel — 7 modes

Every mode has a one-tap button at the top of the AI panel. Tutor is auto-tuned to the current paragraph/chapter the student is on.

| Mode | What it does | Example output |
|------|--------------|----------------|
| **💬 Ask** | Free-form chat about the current chapter | Q: "Why does light intensity matter?" → A: paragraph + 2 follow-up suggestions |
| **📖 Phase summary** | Breaks chapter into 3-7 phases · 2-line each · marks key terms in gold | "Phase 1 — Inputs: CO₂, H₂O, light. Phase 2 — Reaction: chlorophyll absorbs..." |
| **🧠 ELI5 mode** | Explains the concept like the user is 5 years old, with everyday analogy | "Plants are like tiny solar-powered kitchens. Sunlight is the gas stove..." |
| **⚡ 2-min crash course** | Whole chapter compressed to a 2-minute audio narrative + 5 takeaways | TTS plays · 5 bullet takeaways below |
| **🌍 Global research** | "Globally is topic par sub se zyada research kya ho raha hai" — top 5 active research areas worldwide with year + 1-line summary | "1. Artificial photosynthesis (MIT, 2024) — making fuel from sunlight & water..." |
| **✅ Verified facts** | The facts in this chapter that are STL-verified by recognized adaras (boards, universities, regulators) | List of 5-10 facts · each with verifier name + STL chip + "Verified by Punjab Textbook Board · STL L7" |
| **❌ Rejected/flop info** | Common myths or rejected theories about this topic so student doesn't memorize wrong info | "MYTH: Plants only photosynthesize during the day. Updated 2019 — some shade plants do it at low light..." |
| **🔒 Secret/specialist info** | Pro-level or research-grade content not in school book — STL L8+ verification required to view | "Advanced: ATP synthase has a rotational motor at 6000 RPM..." |

### Phase-summary algorithm

When user clicks **📖 Phase summary** on a 30-page chapter:

1. Backend chunks chapter into ~5–7 logical phases
2. Each phase: 2 sentences plain-language + 1 key-term highlighted
3. User can click any phase → jumps book to that page + AI elaborates

This is the "ek din mein pori book" mechanism — student scrolls 7 phases per chapter × 12 chapters = 84 phases ≈ 90 minutes of focused reading for a full term's syllabus.

---

## 🛡 STL Trust system — book + topic level

Every book and every topic carries a **trust chip** showing who verified the content.

### Display layers

1. **Book card chip** — `STL L7 · Verified by Punjab Textbook Board` (color from 10-tier STL palette)
2. **Topic chip** (within chapter) — `STL L9 · Verified by University of Karachi · Cross-checked WHO`
3. **Click chip → modal** with full verification chain:
   ```
   ┌─ Verification Chain ────────────────────┐
   │ Adara: Punjab Textbook Board            │
   │ Adara STL: L7 (PSS L8 · CRB L7 · DMO L6)│
   │ Verified by: Dr. Aysha Khan (CRB L9)    │
   │ Verified at: 2024-08-12                 │
   │ Cross-references: 3 (WHO · Khan Acad ·  │
   │                       OpenStax)         │
   │ Last audit: 2026-02 · Pass               │
   │ Anchor: Polkadot tx 0x9f3...           │
   └──────────────────────────────────────────┘
   ```

### 10-tier STL color palette

| Level | Color | Use |
|-------|-------|-----|
| L1 | `#9CA3AF` (slate) | Self-uploaded · unverified |
| L2 | `#A78BFA` (lilac) | Community-tagged |
| L3 | `#60A5FA` (sky)   | Single-source verified |
| L4 | `#34D399` (mint)  | School-board verified |
| L5 | `#FBBF24` (amber) | Multiple sources |
| L6 | `#F59E0B` (gold)  | Regulator verified |
| L7 | `#10B981` (emerald)| National board verified |
| L8 | `#3B82F6` (royal) | International recognized |
| L9 | `#8B5CF6` (purple)| Peer-reviewed + CRB-audited |
| L10 | `#EC4899` (magenta) | World-class · DMO-anchored on Polkadot |

### User's own STL in education

- Each student has an **Education STL** (separate from their general EHB STL)
- Earned by: completing AI exams, contributing verified notes, peer-rating others
- Visible on profile + leaderboard
- Caps at L9 unless DMO-anchored research published

---

## 📝 Exam mode

After a chapter (or whole book) the AI offers:

> "Aapne ye chapter parh liya. Ek 5-question exam dena chahogay?"

### Exam flow

1. AI generates 5 questions based on the actual chapter content (mix of MCQ + short-answer)
2. User answers — voice or typed
3. AI grades immediately + shows correct answers + explanations
4. Score < 60% → recommends re-read of weak phases
5. Score ≥ 80% → unlocks STL +1 component for this subject (CRB micro-credit)
6. Score 100% → digital "Mastery badge" (NFT-anchored on Polkadot for L10 users)

### Question types

- MCQ (4 options · 1 correct)
- True/False with reasoning
- Short answer (50 words · AI scored against rubric)
- Paragraph translation (Urdu↔English) — for language subjects
- Code/formula derivation — for STEM

### Cheating prevention

- Question pool randomized
- Webcam check (optional · for high-stakes paid exams)
- Timer 90 sec/question default
- One attempt per chapter per 24h (free L0) · unlimited (L7+)

### Linking back to STL

- Pass exam → CRB module logs micro-credit
- 10 micro-credits in a subject → CRB level +1 in that subject
- Subject CRB level + PSS + DMO → Education STL recalculated
- Visible in user profile within 5 seconds (cached)

---

## 🌍 Global insights cards (right panel · scroll)

Beyond the 7 AI modes, the right panel auto-surfaces context cards as user reads:

1. **Most studied globally** — "12.4M students worldwide are reading this exact topic this month"
2. **Hottest research** — top 3 papers from 2024-2026 on this topic
3. **Region-tuned** — for Pakistan students: "Punjab Board last 3-year question trends"
4. **Cross-subject links** — "This chapter connects to Math Ch 7 (Quadratic equations)"
5. **Career connection** — "Mastering this topic powers careers in: Biotech · Agriculture · Medicine"

Cards auto-refresh as student moves through chapters · cached 24h for offline.

---

## 🏫 Institution integration

When student picks their school/college/university in Step 3:

- If institution is **EHB-registered** (`institutions.isEhbVerified=true`):
  - Green check + "EHB Verified" chip
  - All books in their official syllabus auto-load
  - Teachers can push assignments + announcements into student's dashboard
  - Class roster + leaderboard visible (privacy-respecting)
- If institution is **not registered**:
  - Search by name + city · auto-suggest matches
  - Student can self-declare ("My school: ABC Academy") · gets neutral chip
  - Books selected manually
- Founder dashboard tracks: how many institutions registered + how many students per institution

### Onboarding institutions

Path: school admin → `/institutions/register` → submit (name, address, registration #, principal contact)
→ EHB DMO team verifies in 7 days → institution gets STL L7 minimum + dashboard
→ Teachers can add classes + push books + assign homework

---

## 📚 Subjects + classes — initial scope

### Subjects (Pakistan curriculum focus, expandable)

Math · Science · Physics · Chemistry · Biology · English · Urdu · Pakistan Studies · Islamiat · Computer · Economics · Accounting · Statistics · Geography · History · Sociology · Psychology · Philosophy · Civics · Literature · Art · Music

### Levels

- **School:** Grade 1, 2, ..., 12 (Pakistan grade system)
- **College:** F.A · F.Sc · I.Com · I.C.S
- **University:** BS · BA · MS · MA · PhD
- **Professional:** Medical · Engineering · Law · CA · CFA · etc.

### Curriculum boards supported (Phase 1)

- Punjab Textbook Board (Pakistan)
- Sindh Textbook Board
- Federal Board (Islamabad)
- Cambridge IGCSE / O-Level / A-Level
- IB · International Baccalaureate

Phase 2: Indian boards (CBSE, ICSE) · Saudi (Ministry of Education) · UAE (KHDA)

---

## 🔌 API contract

### `GET /api/education/subjects?level={school|college|uni}`
→ List of subjects available at that level

### `GET /api/education/classes?subject={s}&level={l}&board={b}`
→ List of classes/grades

### `GET /api/education/institutions?q={search}&city={city}`
→ Autocomplete results · `isEhbVerified` flag

### `GET /api/education/books?class={c}&subject={s}&board={b}`
→ List of books · each with `stlLevel` · `verifier` · `coverUrl`

### `POST /api/ai/route` (mode=`assistant` · industry=`education` · feature=`book-tutor`)
Body: `{ bookId, chapterId, paragraphId?, action: 'explain'|'summarize'|'eli5'|'crash-course'|'global-research'|'verified-facts'|'rejected-info'|'exam' }`
→ Standard AI response + `executedVia: 'microservice'` (HPS service on port 9103)

### `POST /api/education/exam/start` · `/answer` · `/submit`
→ Exam flow with grading + STL credit

---

## 🚀 Performance & scale targets

| Metric | Target |
|--------|--------|
| Step 1→5 entry time | < 60 seconds |
| Book first paint | < 1.5 sec |
| AI tutor response (Assistant) | < 3 sec p95 |
| Phase summary generation | < 5 sec for 30 pages |
| Concurrent students | 50K (Phase 4) → 1M (Phase 5) |
| Books in library | 1K (launch) → 50K (year 1) → 500K (year 2) |
| Languages | en + ur (launch) · ar + tr + es (year 1) |

---

## 🎓 Why this wins globally

1. **Phase-summary** — no other AI tutor compresses a full book to 90 minutes of structured phases
2. **STL trust chain** — every fact in every book traceable to a verifier with a measurable trust score
3. **Reject + flop visibility** — surfaces what's wrong/outdated, not just what's right
4. **Exam → STL credit loop** — learning translates to a portable credential employers/universities recognize
5. **Institution mode** — teachers and students live on the same platform with verified syllabus
6. **Free L0 forever** — 3 chapters/day · L0 student can finish a full subject in 30 days for $0
7. **Country-localized** — Pakistan, India, Saudi, UAE syllabuses native; not Western-default

This is the moat: trust + speed + free access + personalized exam credentialing.

---

## 🔗 Links

- `15-ui-system/INDUSTRIES-PORTAL.md` — parent industries shell
- `10-ai-system/DEV-AI-MASTER-PLAN.md` — Dev AI mission
- `10-ai-system/EDUCATION-AI-QUALITY.md` — quality bar
- `10-ai-system/AI-PROMPT-TEMPLATES.md` — tutor prompts
- `10-ai-system/AI-MEMORY-SYSTEM.md` — student progress memory
- `apps/web/app/education/` — code home
- `services/ai-modules/hps/server.js` — backend microservice (port 9103)

---

*Education AI Dashboard v1.0 · LOCKED 2026-05-05 · Owner: Founder + AI Lead + UI Lead*
