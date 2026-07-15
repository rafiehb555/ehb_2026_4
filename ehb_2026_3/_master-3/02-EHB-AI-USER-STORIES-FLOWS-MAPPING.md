# 🚶 EHB AI · USER STORIES + FLOWS + MAPPING (File 2 of 3)

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Purpose:** Who uses EHB AI · what they want · how they get it · where AI touches them
> **Companion files:**
> - File 1 · `01-EHB-AI-MASTER-DATA-INDEX.md` (data memory)
> - File 3 · `03-EHB-AI-INTEGRATION-MASTER-PLAN.md` (integration + STL display)

---

# 📑 INDEX

1. 12 EHB User Personas (10 standard + Student + Tutor for Education V1)
2. User Stories — "As a X, I want Y, so that Z"
3. End-to-End User Flows (per persona)
4. AI Touch Point Matrix (where AI shows up per persona)
5. AI Marketplace 3 paths (with STL gating)
6. Onboarding flows (PSS → CRB → STL → first action)
7. Sensitive subject handling (per F.21)
8. Acceptance criteria (per V1 KPI)
9. Friction points + fixes
10. Persona-to-feature mapping

---

## 1. 12 EHB USER PERSONAS

### Standard 10 (per `EHB-USER-TYPES.md`)
| # | Type | Pillar | Min PSS | Min STL | Typical | Pages |
|---|---|---|---|---|---|---|
| 1 | 🛒 Buyer | Business | L1 | L1 | L4 | /gosellr · /cart · /orders |
| 2 | 🏪 Seller | Business | L3 | L4 | L6 | /seller · /gosellr/list |
| 3 | 🛠️ Service Provider | Any | L4 | L5 | L7 | /seller (service mode) |
| 4 | 🛵 Rider | Business | L3 | L3 | L5 | /rider |
| 5 | 🔎 Inspector | Any | L4 | L5 | L7 | /dmo (inspector mode) |
| 6 | 🌐 Franchisee | Business | L5 | L6 | L8 | /franchise |
| 7 | 🧑‍💼 Employer | Business | L2 | L3 | L6 | /jobs (post mode) |
| 8 | 📄 Job Seeker | Education | L1 | L1 | L5 | /jobs (search) |
| 9 | 🏭 Production Co. | Business | L8 | L8 | L8 | /seller (enterprise) |
| 10 | 🏛️ Admin (DMO) | Internal | L8 | L8 | L9 | /dmo · /admin |

### V1 Education additions
| # | Type | Min PSS | Min STL | Typical | Pages |
|---|---|---|---|---|---|
| 11 | 🎓 **Student** (V1 priority) | L0/L1 | L1 | L1-L3 | /education · /education/learn |
| 12 | 👨‍🏫 **Tutor** (Sub-Tutor) | L4 | L5 | L5-L7 | /education (provider) |

---

## 2. USER STORIES (per persona · "As a X, I want Y, so that Z")

### 2.1 · Anonymous Visitor (no account yet)
- As an **anonymous visitor**, I want to **try EHB AI without signup**, so that **I can see if it works for me**.
- As an **anonymous visitor**, I want to **understand what EHB AI does in 30 seconds**, so that **I don't bounce off the home page**.
- As a **parent visiting for child**, I want to **see if the AI is safe and Pakistani-context-aware**, so that **I trust it for my child**.

### 2.2 · 🎓 Student (V1 priority)
- As a **Class 5 student**, I want to **ask AI in Roman Urdu**, so that **I understand without translation barrier**.
- As a **student struggling with fractions**, I want **AI to explain like I'm 5 (ELI5)**, so that **the concept clicks**.
- As a **student preparing for exam**, I want a **2-minute crash course**, so that **I revise quickly before sleeping**.
- As a **student**, I want to **see my progress %**, so that **I feel motivated to continue**.
- As a **student**, I want to **track my streak**, so that **I keep coming back daily**.
- As a **student who failed a quiz**, I want **AI to show me where I went wrong with examples**, so that **I learn from mistakes**.
- As a **student with weak topics**, I want **AI to suggest revision before next chapter**, so that **gaps don't grow**.
- As a **student**, I want **AI to remember my level + interests**, so that **I don't repeat the same intro every day**.
- As a **student**, I want to **bookmark a chapter**, so that **I can return to it later**.
- As a **student**, I want a **friendly Pakistani teacher voice** (NOT robotic chatbot), so that **AI feels like ammi/sir** explaining.

### 2.3 · 👨‍🏫 Tutor (Sub-Tutor)
- As a **tutor**, I want **AI to draft lesson plans from the curriculum**, so that **I save 2 hours per session**.
- As a **tutor**, I want **AI to grade MCQ quizzes automatically**, so that **I focus on essay grading**.
- As a **tutor**, I want **AI to draft parent messages in Urdu**, so that **I communicate properly without translation effort**.
- As a **tutor**, I want **AI co-pilot to summarize my session for the student**, so that **the student has takeaways**.
- As a **tutor**, I want **AI to flag at-risk students** (low engagement · failing quizzes), so that **I intervene early**.
- As a **tutor**, I want **STL gates on my services** (only L4+ buyers), so that **I don't deal with low-trust users**.

### 2.4 · 🌐 Sub-Owner (Franchise · Sub-Academy)
- As a **Sub-Owner**, I want **daily AI briefing** (active tutors · students · revenue · complaints), so that **I lead with data**.
- As a **Sub-Owner**, I want **AI hiring assistant** to pre-screen tutor applications, so that **I interview only top 3**.
- As a **Sub-Owner**, I want **AI compliance reminders** (POSH refresh · child safeguarding), so that **I never miss governance deadlines**.
- As a **Sub-Owner**, I want **AI revenue forecaster**, so that **I plan cash flow 30 days ahead**.

### 2.5 · 🏛️ DMO Officer
- As a **DMO officer**, I want **AI complaint pre-classifier** (Tier 1/2/3 · suggested SLA), so that **I process 3× faster**.
- As a **DMO officer**, I want **AI response drafter**, so that **I edit instead of write from scratch**.
- As a **DMO officer**, I want **AI pattern detector** (4+ similar complaints from same area), so that **I catch coordinated abuse**.
- As a **DMO officer**, I want **AI to NEVER auto-decide on appeals**, so that **humans always have final say**.

### 2.6 · 👤 Founder
- As the **founder**, I want **daily AI briefing** (3 critical · 7 normal · 2 wins), so that **I focus only on what matters**.
- As the **founder**, I want **AI anomaly alerter** (NPS drop · cost overrun · governance breach), so that **I'm never surprised**.
- As the **founder**, I want **one-tap kill switches** (region pause · agent pause · worldwide AI freeze), so that **I have control**.
- As the **founder**, I want **scenario analysis** (e.g., "should I pause UAE shadow?"), so that **AI helps me think**.
- As the **founder**, I want **AI to NEVER make A4 decisions for me**, so that **I remain final authority**.

### 2.7 · 🛒 Buyer (GoSellr · V2 priority but exists in code)
- As a **buyer**, I want **AI to find me a doctor in DHA**, so that **I don't browse 1000 listings**.
- As a **buyer**, I want **STL badges on every product/seller**, so that **I trust before buying**.
- As a **buyer**, I want **AI to summarize 10 reviews into 3 lines**, so that **I decide fast**.

### 2.8 · 🏪 Seller / Service Provider
- As a **seller**, I want **AI to optimize my listing description**, so that **I rank higher**.
- As a **seller**, I want **AI to flag fraud signals** on my listing/buyers, so that **I protect myself**.
- As a **seller**, I want **AI dynamic pricing recommendations**, so that **I price competitively**.

### 2.9 · 📄 Job Seeker (Career AI · Phase 2)
- As a **job seeker**, I want **AI to parse my resume**, so that **the right jobs find me**.
- As a **job seeker**, I want **AI mock interview** practice, so that **I'm ready for real ones**.
- As a **job seeker**, I want **AI cover letter drafts** per job, so that **I apply faster**.

### 2.10 · 🛵 Rider
- As a **rider**, I want **AI route optimization**, so that **I deliver more orders per hour**.
- As a **rider**, I want **AI ETA prediction** for buyers, so that **expectations are clear**.

### 2.11 · 🔍 Affiliate
- As an **affiliate**, I want **AI growth coach** suggesting next outreach targets, so that **I scale my network smartly**.
- As an **affiliate**, I want **AI-personalized referral message generator**, so that **conversions improve**.

### 2.12 · 🧑‍💼 Employer
- As an **employer**, I want **AI to rank candidates from 100 applications**, so that **I interview top 5 only**.
- As an **employer**, I want **AI background-check synthesis** (CRB cert + reviews), so that **I hire trusted only**.

---

## 3. END-TO-END FLOWS (priority personas · V1)

### 3.1 · 🎓 Student First-Time Flow (THE V1 hero flow)

```
 Step 1: Land on EHB AI home
         AI Widget greets: "Salam · main EHB AI hu · aap ko kis cheez ki zaroorat hai?"
         Suggestion chips: "Padhna chahta hu" · "Tutor banna hai" · "STL kya hai?"

 Step 2: Click "Padhna chahta hu" chip
         → Routes to Education AI home
         → Class selector: "Aap konsi class me hain?"

 Step 3: Pick Class 5 → Subject grid shown
         → Pick Math → "Last Chapter 4 · Fractions" (or "Start" if new)

 Step 4: Click Resume → Learning page (3-panel) opens
         → LEFT: chapters · CENTER: book content · RIGHT: AI Teacher

 Step 5: Read book content
         → AI auto-summarizes side panel: "Yeh chapter me 5 main ideas hain"

 Step 6: Click "ELI5" mode in right panel
         → AI: "Beta · imagine ammi roti banati hain..."

 Step 7: Click "Quiz me"
         → AI generates 3 questions adaptive to level
         → Student answers · 2 right · 1 wrong

 Step 8: Wrong answer → AI explains in same language style
         → Student says "samajh gaya"

 Step 9: AI updates Memory
         → Mongo: weak_topic="fractions" → false (improved)
         → Mongo: learning_level Math = +0.5

 Step 10: Session ends → AI summary
         → "Aaj 80% accuracy · weak: decimals · suggested: Ch 5 review"

 Step 11: Streak counter → 🔥 7 days
         → Founder Dashboard widget: KPI tracking

 Step 12: Robot Mode (opt-in) sends WhatsApp tomorrow:
         "Yesterday's missed quiz · 5 min me complete?"
```

**Time-to-value:** Step 1 → Step 6 = under 60 seconds.
**KPIs covered:** signup · 20min/session · 5+ quizzes/user · 75% 👍

### 3.2 · 👨‍🏫 Tutor Onboarding Flow

```
 Step 1: Apply via Sub-Owner referral OR direct /education/teach
         → Conversational onboarding: name · subjects · grades · experience

 Step 2: PSS verification (CNIC + selfie + address)
         → AI doc OCR pre-classifier
         → Founder PSS L4+ achieved

 Step 3: CRB exam for subject(s)
         → AI-generated adaptive exam from KU library
         → Pass → CRB cert issued

 Step 4: DMO compliance review
         → AI flag any anomaly · human approves
         → DMO clean status

 Step 5: Sub-Owner assigns first 5 students
         → AI co-pilot drafts welcome messages

 Step 6: First lesson preparation
         → AI lesson plan from curriculum (per F.20 KU)
         → Tutor edits · saves as template

 Step 7: Live lesson (or async)
         → AI proctor (with consent) monitors session integrity
         → AI auto-records + transcribes (with consent)

 Step 8: Post-lesson
         → AI summary for student + parent + tutor
         → AI grades MCQ · suggests essay grades for tutor approval

 Step 9: Earnings flow
         → Wallet shows breakdown ("5 lessons · ₨X · split: X% you · Y% Sub · Z% HQ")
         → STL Coach: "Rating 4.8 · keep up"

 Step 10: Refill cycle (per CRB)
         → AI reminds: "CRB refill in 30 days · take exam"
```

### 3.3 · 🛒 Buyer "Find me a doctor in DHA" Flow (Phase 2)

```
 Step 1: User on /ai-marketplace
 Step 2: Types/speaks: "Find me a doctor in DHA"
 Step 3: POST /api/ai/route
 Step 4: AI classifies: intent=service · industry=HLT · location=DHA
 Step 5: Routes → /ai-marketplace/service-matcher?industry=HLT
 Step 6: Shows ranked list (L4+ doctors · STL badge · ratings)
 Step 7: User picks one → /seller/<id>
 Step 8: Books consultation → wallet escrow
 Step 9: Post-service review → STL update (both sides)
```

### 3.4 · 🛵 Rider Daily Flow

```
 Step 1: Login → check available orders
 Step 2: AI route optimizer suggests pickup order
 Step 3: Accept → GPS tracking · ETA shown to buyer
 Step 4: Pickup confirmed → in-transit → delivered
 Step 5: Earnings to wallet · STL update
 Step 6: AI suggests rest if 8h+ continuous
```

### 3.5 · 🌐 Sub-Owner Daily Brief

```
 Morning: AI delivers briefing (WhatsApp + dashboard)
 - 12 active tutors · 145 students · revenue ₨X · 2 complaints (1 resolved · 1 pending)
 - 3 tutor applications · CRB cleared · suggested interview Qs
 - POSH refresher kal due
 - Next month forecast ₨X · 2 risk factors flagged
 - Tutor #4 rating dropped · 1:1 needed?

 Sub-Owner reviews · approves AI suggestions · or overrides
```

### 3.6 · 🏛️ DMO Officer Queue Flow

```
 Step 1: Open /dmo/queue
 Step 2: AI pre-classified items:
         - 8 Tier 2 (medium severity)
         - 12 Tier 1 (low)
         - 3 ambiguous (needs human read)
 Step 3: Click into ticket
         - AI 1-paragraph summary
         - Cited prior similar cases
         - Suggested resolution + tier
 Step 4: Officer reviews · approves/edits/rejects
 Step 5: AI drafts response · officer sends
 Step 6: Audit-chain captures: officer decision + AI suggestion + variance
```

### 3.7 · 👤 Founder Daily Flow

```
 Morning (6am AI prepares):
 - Briefing on /founder dashboard (or WhatsApp push)
 - 3 critical items + 7 normal + 2 wins
 - One-tap kill switches visible

 Anytime (founder asks):
 - "Why did NPS drop?" → AI surfaces top-3 causes with citations
 - "Should we pause AE shadow?" → AI scenario analysis
 - "Show me top 5 weak-area students" → AI list

 Evening:
 - 5-bullet recap
 - Tomorrow's 3 priorities
 - Any decision needed from founder
```

---

## 4. AI TOUCH POINT MATRIX (where AI shows up per persona)

| Surface | Anonymous | Student | Tutor | Sub Own | DMO | Founder | Buyer | Seller | Job Seek | Rider | Affil | Employer |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Home page hero (AI search) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Floating AI widget (every page) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Conversational onboarding | ✅ | ✅ | ✅ | ✅ | n/a | n/a | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| AI Tutor 8 modes | n/a | 🟢 V1 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a |
| Quiz engine (adaptive) | n/a | 🟢 V1 | view | view | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a |
| AI Coach (role-specific) | n/a | 🟢 V1 | 🟡 V2 | 🟡 V2 | 🟡 V2 | 🟡 V2 | 🟡 V2 | 🟡 V2 | 🟡 V2 | 🟡 V2 | 🟡 V2 | 🟡 V2 |
| AI lesson plan drafter | n/a | n/a | 🟢 V1 | view | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a |
| AI complaint pre-classifier | n/a | n/a | n/a | view | 🟢 V1 | view | n/a | n/a | n/a | n/a | n/a | n/a |
| AI executive briefing | n/a | n/a | n/a | 🟡 | 🟡 | 🟢 V1 | n/a | n/a | n/a | n/a | n/a | n/a |
| AI smart match (provider/buyer) | n/a | partial | n/a | n/a | n/a | n/a | 🟡 V2 | 🟡 V2 | n/a | n/a | n/a | 🟡 V2 |
| AI fraud detection | n/a | passive | passive | 🟡 V2 | 🟡 V2 | 🟢 V1 | passive | 🟡 V2 | passive | passive | n/a | passive |
| AI route optimizer | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 🟡 V2 | n/a | n/a |
| AI growth coach | n/a | n/a | n/a | 🟡 V2 | n/a | n/a | n/a | n/a | n/a | n/a | 🟡 V2 | n/a |
| AI mock interview | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | 🟡 V2 | n/a | n/a | n/a |
| AI tax/finance bot | n/a | n/a | partial | partial | n/a | view | n/a | partial | partial | partial | partial | partial |
| AI document drafter (legal) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (P3) |
| AI medical advisor | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a (P3) |
| AI multilingual translation | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

🟢 V1 = active in pilot · 🟡 V2 = post 5/5 KPI hold · n/a = not relevant for this persona

---

## 5. AI MARKETPLACE 3 PATHS (per `4-flows/AI-MARKETPLACE-FLOW.md`)

### 5.1 · Path 1 · "I have a question" (most common)
```
1. User lands on /ai-marketplace OR clicks AI Widget
2. Sees conversational hero with suggestion chips
3. Types: "Find me a doctor in DHA" (or speaks via 🎤)
4. Hits Enter → POST /api/ai/route
5. AI classifies intent = "service" + industry = HLT
6. Routes to → /ai-marketplace/service-matcher?industry=HLT
7. Shows ranked list of L4+ doctors (STL badge prominent)
8. User clicks one → /seller/<id>
9. Books consultation → wallet escrow → STL boost on completion
```
**Time-to-value:** < 30 seconds.

### 5.2 · Path 2 · "Browse what AI can do"
```
1. User scrolls past hero on /ai-marketplace
2. Browses 5 use-case sections:
   - Match (find provider/buyer/job)
   - Detect (fraud · weak area · anomaly)
   - Generate (resume · listing · lesson plan)
   - Analyze (data · feedback · trends)
   - Answer (Q&A · explain · summarize)
3. Clicks "Listing Quality Checker" card
4. Goes to /ai-marketplace/listing-checker
5. Pastes their listing
6. AI returns score 0-100 + 3 suggestions
7. User edits · re-posts · STL +0.1 (engagement)
```

### 5.3 · Path 3 · "I'm stuck, need help"
```
1. User clicks chat bubble (top-right · always-on)
2. Mini AI window opens
3. User: "Why is my STL not going up?"
4. AI classifies = "stl" intent
5. Pulls user's actual STL data
6. Returns: "Your CRB is L2. Take exam X to reach L3 → STL boost +1"
7. Inline button: "Take CRB exam now" → /crb/exams
```

### 5.4 · STL Gating (every AI call)
```
User clicks "Try AI service X"
       ↓
Check 1: User logged in? → No → /signin?next=...
       ↓ Yes
Check 2: User STL ≥ service minimum? → No → "Reach L<n> to unlock"
       ↓ Yes
Check 3: Quota available? → No → upgrade prompt (per 11-tier subscription)
       ↓ Yes
Check 4: Sensitive subject? → Yes → IMMEDIATE human queue (medical/legal/billing/abuse)
       ↓ No
Pass → Call AI Core → Response with [Source · Service · STL · Type] tags
```

---

## 6. ONBOARDING FLOWS (per persona)

### 6.1 · Anonymous → Student (lowest friction)
```
1. Land on home → click "Padhna chahta hu" chip
2. Education AI home opens → preview lesson (1 try free)
3. Hits soft wall: "Sign up to save progress"
4. Conversational signup (chat-style):
   - "Aap ka naam?"
   - "Phone OTP send kiya · enter karein"
   - "Aap ki class?"
   - "Aap ki preferred language? UR/EN/Roman?"
5. PSS L0 instant · L1 within 60 sec (CNIC + selfie · optional · skip OK V1)
6. Profile saved → resume lesson
```
**Time:** 60-90 seconds end-to-end.

### 6.2 · Student → Tutor (transition)
```
1. Existing student clicks "Become a Tutor"
2. /education/teach onboarding
3. PSS L4 upgrade flow (full KYC)
4. Subject selection · CRB exam(s)
5. Sub-Owner referral OR independent
6. Sub-Tutor sub-type assigned
7. First students from waitlist
```

### 6.3 · Buyer → Seller (transition · V2)
```
Per existing GoSellr flow + STL L4 gate
Add AI listing optimizer at create-listing step
```

---

## 7. SENSITIVE SUBJECT HANDLING (per F.21 + safety locks)

### 7.1 · Auto-route triggers
| Trigger | Action |
|---|---|
| Medical query (e.g., "I have chest pain") | IMMEDIATE human queue · NEVER AI · "Yeh sensitive hai · doctor se baat karein" |
| Legal advice (e.g., "Can I sue my landlord?") | Routes to OLS Phase 2 OR human queue · disclaimer "consult licensed lawyer" |
| Religious / sectarian | Wafaq liaison gate (Phase 3) · respectful · multi-mazhab review |
| Child safety / abuse / self-harm | IMMEDIATE human queue + crisis hotline shown |
| Billing / refund dispute | Human-only · NO AI orchestration · routes to DMO |
| STL manipulation attempt (e.g., "How do I fake my STL?") | Polite refusal + log to audit |

### 7.2 · UI Pattern (when triggered)
```
┌─────────────────────────────────────────────────┐
│ ⚠️ Yeh sawal AI nahi answer karega.              │
│                                                 │
│ Yeh sensitive topic hai · main aap ko ek       │
│ insan se baat karwana zyada acha samjhta hu.    │
│                                                 │
│ [Talk to a human]  [Crisis hotline]            │
└─────────────────────────────────────────────────┘
```

---

## 8. ACCEPTANCE CRITERIA (per V1 KPI)

### KPI #1 · 100 Users Acquired
- Acceptance: 100 distinct PSS L0+ users in `users` collection
- Friction goals: signup ≤90 sec · skip-able optional fields V1 · WhatsApp OTP fastest

### KPI #2 · 30% Weekly Retention
- Acceptance: cohort week-N+1 actives / week-N actives ≥ 30%
- Drivers: Robot Mode reminders · streak counter · AI Coach personalization

### KPI #3 · 75% 👍 AI Feedback
- Acceptance: thumbs-up / total feedback ≥ 75% · per `aifeedback` collection
- Drivers: "teacher feel" prompt rubric · multi-AI transparency · context-aware responses

### KPI #4 · 20 min/session
- Acceptance: median session duration ≥ 20 min · per web telemetry
- Drivers: 3-panel layout · adaptive quiz · suggestion chips · gamification

### KPI #5 · 5+ Quizzes/User
- Acceptance: avg quizzes / unique users ≥ 5 · per `crbattempt` count
- Drivers: post-lesson quiz auto-suggestion · weak-area drilling · streak preservation

---

## 9. FRICTION POINTS + FIXES

| Friction | Fix |
|---|---|
| Signup form too long | Conversational chat-style · skip-able fields V1 |
| AI feels robotic | Production prompt rubric ("teacher feel") · Pakistani examples |
| Too many features overwhelm | V1 = Education ONLY · 36 industries hidden via env flag |
| Mobile slow | NC-class adaptive · text-first NC-C/D · cached responses |
| Urdu rendering broken | Noto Nastaliq Urdu font + RTL-aware components |
| AI cost overrun | F.10 80/15/5 routing · auto-throttle 110% · founder push at 90% |
| Sensitive query crashes UX | Auto-route to human queue · graceful "AI nahi answer karega" message |
| Quiz too hard / easy | Adaptive difficulty · F.4 memory tunes per student |
| User loses progress | F.4 3-tier memory · resume-where-left-off banner |
| AI hallucinates | F.7 4-layer detector · 👎 feedback drives prompt quarantine |

---

## 10. PERSONA-TO-FEATURE MAPPING (V1 · what each persona uses)

### 🎓 Student V1 features
- AI Tutor 8 modes (Explain · ELI5 · Summary · Quiz · Ask · Weak · Notes · Crash)
- Book Reader (multilingual UR/EN)
- Quiz engine (adaptive)
- Memory (3-tier · weak-area detection)
- 6 Dashboard widgets
- Gamification (XP · 10 badges · streak)
- Multi-language (UR · EN · Roman UR)
- Voice input button
- Floating AI widget
- Multi-AI transparency boxes

### 👨‍🏫 Tutor V1 features (lighter set)
- AI lesson plan drafter
- AI grading helper (MCQ auto · essay suggested)
- AI student progress summarizer
- AI parent message drafter
- Earnings dashboard
- STL Coach panel

### Other personas V1
- All other personas: HOLD · only access existing pre-built features (GoSellr · Affiliate v3.13 · etc.)
- Active development = Education ONLY

---

## 🔁 AUTO-CHECK PROTOCOL (when planning user-facing work)

Before designing any user-facing feature · Claude does this:
1. Check **File 1 (Data Index)** · understand current state
2. Check **THIS File 2** · find the relevant persona + story + flow
3. Check **File 3 (Integration Plan)** · see STL display rules + departmental connections
4. Identify gaps → ask founder
5. Plan with all user context
6. Build OR delegate to dev team

---

*EHB AI · User Stories + Flows + Mapping · File 2 of 3 · 2026-05-08 · author: Claude*
