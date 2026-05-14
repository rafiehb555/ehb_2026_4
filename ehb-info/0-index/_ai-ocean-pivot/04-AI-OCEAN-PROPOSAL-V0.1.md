# 🌊 EHB AI-OCEAN · CLAUDE PROPOSAL v0.1 (founder review draft)

> **Date:** 2026-05-08
> **Author:** Claude (architecture steward)
> **Authority:** Founder Muhammad Rafi · directive *"ok ap start krain"*
> **Status:** v0.1 DRAFT · awaiting founder review · approve / edit / reject each section
> **Use:** Once founder approves per-section · this becomes v1.0 LOCK + drives the 55-canonical refresh
> **Format:** ✅ = strong recommendation (preserve unless founder objects) · 🟡 = soft proposal (founder pick) · ❓ = founder must decide
> **Companion files:** `00-FOUNDER-UPLOADED-EHB-AI-MASTER-V1.md` · `01-ALIGNMENT-MATRIX-VS-55-CANONICALS.md` · `02-MISSING-INFO-QUESTIONNAIRE.md` · `03-AI-INTEGRATION-CAPTURE-TEMPLATE.md`

---

## 🎯 OPENING STATEMENT (the AI-Ocean pivot · framed)

```
EHB AI is the AI-Native Operating System.
Departments and industries are domain-specialized AI modules running on top of it.
ONE Core · MANY modules · ONE ecosystem.

Topology:
  USER → (AI Widget · always within reach) → AI Core → AI Module per domain → Tools/Services/Data
  Traditional UI surfaces remain available · AI is the accelerator · not the gate.
  Humans remain the final authority forever (per F.24).
```

Rationale: this framing honors the 22 of 29 sections already aligned (per `01-ALIGNMENT-MATRIX`) · adds the AI-native language without breaking any locked canonical · keeps the 6-month V1 timeline intact.

---

# 🧠 SECTION 1 · DEPARTMENTS (17 internal) · AI-NATIVE EVOLUTION

---

## 1.10 · AI CORE · ✅ THE SPINE (most-leverage section)

**Current role:** routing · memory · 6 industry modules · LLM dispatch

**🤖 PROPOSED v1.0 · AI-NATIVE EVOLUTION:**

| Aspect | Proposed value | Rationale |
|---|---|---|
| **Position in topology** | ✅ Logical orchestrator for every user-AI interaction · BUT not gated entry point (users can still reach traditional UI) | Honors F.21 lock + master file Section §4 flow + safety floor |
| **AI Modes** | ✅ Assistant + Agent + **Robot** (3 modes) | Per master file §7 · Robot definition below |
| **Robot Mode definition** | 🟡 **Autonomous scheduled / event-driven workflows that act on user's behalf with explicit consent** · examples: daily quiz reminder runner · auto-grade overnight · monthly STL coach summary · always with audit + opt-in + 4-eyes for cost-spending | Most natural extension of Agent · founder can refine |
| **Authority cap** | ✅ A2 max for any AI action · A4 BLOCKED for AI indefinitely · sensitive subjects (medical/legal/billing/abuse/self-harm) → IMMEDIATE human queue | Per F.13 + F.21 + F.24 — DO NOT relax these |
| **Termination guarantees** | ✅ Max recursion 5 · max wall-clock 30s · cost cap $0.10 default ($1.00 founder-tier) | Per F.21 — DO NOT relax |
| **Memory tier** | ✅ Redis short (30d) + Mongo medium (1y) + Vector long (3y default) + Lifelong Vault (30y · OPT-IN ONLY · default OFF) | Per F.4 + F.23 — clarify "In-Memory" in master file = Vector store (typo confirmed) |
| **Edge AI scope** | 🟡 Phase 1 · text-first cached responses on mobile (no inference on-device) · Phase 2 · small-model on-device for offline tutor (per F.19 offline pack) · Phase 3+ · full edge inference | Pragmatic phasing |
| **Codebase placement** | ✅ Keep `services/ai-core/` alongside `services/api` · DO NOT promote to top-level for V1 | Don't refactor working code mid-pilot · framing change is documentation + UI/UX |
| **AI Widget UI** | 🟡 Home page hero is AI search bar + suggestion chips · floating AI button persists on every page · clicking widget opens conversational drawer · industries grid demoted slightly but still visible | Aligns master file §15 emphasis on AI Search · doesn't break existing home page design |
| **Branding** | ❓ FOUNDER PICK · "EHB AI" / "EHB" / "EHB · powered by AI" / "EHB AI · One AI · 38 Industries" | Q13 from questionnaire |
| **Backend change** | ✅ `services/ai-core/` gets new `roboticMode.js` · cost ledger per orchestration · explainability output mandatory | New small additions · NO refactor |

**🚨 NON-NEGOTIABLE (DO NOT CHANGE):**
- ONE centralized AI Core (no per-region forks)
- A4 BLOCKED for AI indefinitely
- Humans always the final authority (F.24 forever)
- STL formula + 58 gold-master tests preserved
- No agent self-spawns or self-modifies

---

## 1.1 · PSS · 🤖 AI-Augmented Identity Verification

| Aspect | 🤖 PROPOSED |
|---|---|
| AI Touch Points | Document OCR · liveness check · address proof match · biometric video review pre-classification · AML/PEP/sanctions screening |
| AI-Driven Features | (a) AI doc classifier (CNIC vs passport vs domicile) · (b) AI risk score 0-100 per applicant · (c) AI-flag duplicate identity attempts · (d) AI-suggest next document needed · (e) AI conversational onboarding ("upload CNIC · ab address proof · ab selfie") |
| AI vs Human · authority | A1 recommend (low-risk auto-pass at L0-L2) · A2 sandboxed (auto-fail on hard fraud signals like obvious tampering) · L3+ mandatory human review · L8+ founder-tier human review |
| User-Visible Change | Conversational PSS onboarding (not a form) · realtime feedback "doc accepted / try better lighting" · estimated time-to-verify |
| Backend Change | New collection `pssAiSignal` · stores risk score + features · audit-chained · no PII leakage outside region |
| Safety lock | NEVER auto-approve L4+ · NEVER store unredacted face/CNIC images outside in-region encrypted bucket |

---

## 1.2 · CRB · 🤖 AI-Augmented Capability + Refill

| Aspect | 🤖 PROPOSED |
|---|---|
| AI Touch Points | Exam generation per industry · adaptive difficulty per candidate · proctoring (camera + behavior analytics) · auto-grading MCQ + structured · regulator credential cross-check |
| AI-Driven Features | (a) AI-generated exam from curriculum + KU library (F.20) · (b) Adaptive question selection (each Q tunes to candidate level) · (c) AI proctor flags tab-switching · gaze-off · audio anomalies · (d) AI essay grader for short-answer · (e) AI study plan after fail · (f) AI refill reminder timing optimizer |
| AI vs Human · authority | A2 auto-grade MCQ + structured · A1 essay (AI suggests grade · human approves) · A1 proctor flag (AI flags · human reviews video) · NEVER auto-fail without human on contested cases |
| User-Visible Change | Pre-exam AI tutor session ("aap kis topic me weak hain · 5 min ka warm-up") · post-exam AI feedback ("yeh 3 weak areas hain · yeh study plan") |
| Backend Change | KU-linked exam generator · AI proctor signal log · adaptive engine in `services/ai-core/exam.js` |
| Safety lock | Cheating detection ALWAYS reviewed by human · false-positive cost (banning a fair candidate) too high for AI auto-decision |

---

## 1.3 · STL · 🤖 AI-INSIGHT layer (formula UNCHANGED)

| Aspect | 🤖 PROPOSED |
|---|---|
| AI Touch Points | NO change to formula · AI adds INSIGHTS layer only · explanation · prediction · coaching |
| AI-Driven Features | (a) AI explains current STL in plain language ("aap ka STL 56 hai · PSS strong · CRB needs refill · DMO clean") · (b) AI predicts STL trajectory next 30/90 days · (c) AI personal coach "yeh 3 actions STL ko 60 tak le ja sakte hain" · (d) AI alerts on anomalies (sudden drop suggests possible fraud or system error) |
| AI vs Human · authority | A0 observe-only · A1 recommend coaching · NEVER A2+ (formula is sacred) |
| User-Visible Change | New "STL Coach" panel inside `/stl` page · plain-language explanation · personalized actions |
| Backend Change | New `stlInsightService.js` · runs on-demand · NEVER writes to STL ledger |
| Safety lock | 🚨 Experimental/research code BLOCKED from STL ledger writes (per F.15 + F.17 invariant) · AI Coach reads only · 58 gold-master tests intact |

---

## 1.4 · DMO · 🤖 AI-Augmented Governance Brain

| Aspect | 🤖 PROPOSED |
|---|---|
| AI Touch Points | Complaint intake · classification · routing · officer co-pilot · drafting · audit search |
| AI-Driven Features | (a) AGT_MOD pre-classifies complaints (severity · tier · industry · likely outcome) · (b) AGT_GOV_ASSIST drafts officer responses for officer review · (c) AI auto-summarizes long complaint threads · (d) AI flags possible duplicate or coordinated complaint campaigns · (e) AI suggests resolution outcomes based on prior similar cases · (f) AI moderation pre-filter on user-generated content (per F.21 supervisor pattern) |
| AI vs Human · authority | A1 recommend (suggested classifications · suggested drafts) · A0 observe (audit search) · NEVER A2+ (humans decide every governance outcome) |
| User-Visible Change · user side | User AI assistant helps draft clearer complaint · pre-checks evidence · sets expectation on SLA |
| User-Visible Change · officer side | Officer dashboard has co-pilot panel · "AI suggests: this is a Tier 2 product-quality complaint · suggested SLA 48h · suggested response template" — officer accepts / edits / rejects |
| Backend Change | DMO co-pilot service · audit-chained AI suggestions log |
| Safety lock | Per F.13 + F.24 · A4 BLOCKED · governance is human-decided forever · AI is co-pilot only |

---

## 1.5-1.17 · OTHER 13 DEPARTMENTS · 🤖 LIGHT PROPOSAL (founder confirm/edit)

For brevity these are condensed · founder may expand any:

| # | Dept | 🤖 1-line AI proposal |
|---|---|---|
| 1.5 | Wallet | AI-driven anomaly detection on withdrawals · personal "spending insights" widget · NEVER auto-moves money |
| 1.6 | JPS | AI semantic resume parsing · AI mock interview · AI cover letter assistant · AI ranks · employer picks |
| 1.7 | Token/Commission/Earning | AI revenue forecasting per Sub · AI tax-filing assistant · NO change to split rules · projection layer only |
| 1.8 | Affiliate | AI growth coach · AI-personalized referral message templates · AI suggests next outreach targets · NO change to commission rules |
| 1.9 | Finance · Tax · FX | AI tax bot · AI invoice generator · AI cash flow predictor · NEVER auto-files for user |
| 1.11 | Wallet (covered in 1.5) | — |
| 1.12 | Notifications | AI-prioritized notification ordering · AI-drafted personalized text · user has full opt-out |
| 1.13 | Onboarding | AI conversational onboarding (chat-style) replaces form-heavy flow · multilingual UR/EN · accessibility-first |
| 1.14 | Compliance · KYC/KYB/AML | AI auto-screens AML · flags PEP/sanctions · A1 only · human approves any block |
| 1.15 | Customer Support | AGT_SUPPORT first-response chatbot · seamless human handoff · ETA banner · ALWAYS-available "talk to human" button |
| 1.16 | Riders / Delivery | AI route optimization · AI delivery time prediction · AI demand forecasting per region |
| 1.17 | GoSellr Marketplace | AI product description generator (seller-assisted) · AI fraud-flagged listings · AI dynamic pricing recommendations · seller decides final price |

---

# 🏭 SECTION 2 · INDUSTRIES (38 · all AI-based)

---

## 2.1 · TIER 1 (15 priority) · 🤖 PROPOSED AI MODULES

For V1 (Education only) the EDU module is fully active. Others are scaffolded · activated post 5/5 KPI hold.

| # | Industry | Code | AI Module Brand | 🤖 Core AI Capabilities (3-5 each) |
|---|---|---|---|---|
| T1.1 | **Education** | EDU | **EHB Education AI** | (1) AI Tutor (live · ELI5 · crash · summarize) · (2) AI Quiz gen + grade · (3) AI Recommendations (next lesson · weak areas) · (4) AI Memory personalization · (5) AI Translate (UR↔EN · pre-reviewed · per F.20 derivations) |
| T1.2 | **Health** | HLT | **EHB Medical AI** | (1) AI Symptom checker (with disclaimers) · (2) AI Doctor-finder (STL-ranked) · (3) AI Insurance claim assistant · (4) AI Medication info · (5) AI Pre-consultation history collector — NEVER diagnose · NEVER prescribe · sensitive subjects → IMMEDIATE human |
| T1.3 | **Law** | OLS | **EHB Legal AI** | (1) AI Legal doc drafter (NDA · contract · letter) · (2) AI Case lookup (Pakistan jurisdictions) · (3) AI Client intake · (4) AI Court date tracker · (5) AI Lawyer-finder STL-ranked — NEVER give binding legal advice · ALWAYS "consult licensed lawyer" footer |
| T1.4 | **Finance** | FIN | **EHB Finance AI** | (1) AI Financial planner · (2) AI Budgeting · (3) AI Tax bot (Pakistan FBR) · (4) AI Insurance comparator · (5) AI Investment education (NEVER specific buy/sell advice) |
| T1.5 | **Insurance** | INS | **EHB Insurance AI** | (1) AI Policy comparator · (2) AI Claim assistant · (3) AI Risk profiler · (4) AI Renewal reminder · (5) AI Coverage gap detector |
| T1.6 | **HR + Jobs** | JPS | **EHB Career AI** | (1) AI Resume parser · (2) AI Mock interview · (3) AI Cover letter · (4) AI Salary advisor · (5) AI Skill gap analyzer |
| T1.7 | **Business / GoSellr** | BIZ | **EHB Business AI** | (1) AI Listing optimizer · (2) AI Pricing recommender · (3) AI Demand forecast · (4) AI Customer-message drafter · (5) AI Order-fraud detector |
| T1.8 | **Real Estate** | RE | **EHB Property AI** | (1) AI Property valuer · (2) AI Tenant matcher · (3) AI Listing description · (4) AI Neighborhood insights · (5) AI Mortgage estimator |
| T1.9 | **Travel** | TRV | **EHB Travel AI** | (1) AI Itinerary planner · (2) AI Booking assistant · (3) AI Visa requirement checker · (4) AI Local-tip guide · (5) AI Multi-language translator |
| T1.10 | **Logistics** | LOG | **EHB Logistics AI** | (1) AI Route optimizer · (2) AI ETA predictor · (3) AI Demand forecaster · (4) AI Warehouse picker assistant · (5) AI Anomaly detection (theft · damage) |
| T1.11 | **Telecom** | TEL | **EHB Telecom AI** | (1) AI Plan recommender · (2) AI Bill anomaly detector · (3) AI Network-issue triager · (4) AI Customer support · (5) AI Roaming advisor |
| T1.12 | **Fitness** | FIT | **EHB Fitness AI** | (1) AI Personal trainer (text first) · (2) AI Nutrition coach · (3) AI Workout planner · (4) AI Progress tracker · (5) AI Recovery advisor |
| T1.13 | **Beauty** | BTY | **EHB Beauty AI** | (1) AI Skin analyzer (camera) · (2) AI Product recommender · (3) AI Booking assistant · (4) AI Tutorial guide · (5) AI Trend explainer |
| T1.14 | **Auto** | AUT | **EHB Auto AI** | (1) AI Car valuer · (2) AI Service-need predictor · (3) AI Driving advisor · (4) AI Insurance comparator (link to Insurance AI) · (5) AI Issue triager |
| T1.15 | **IT Services** | ITS | **EHB Dev AI** (already live) | Confirm: existing `/dev-ai` page is the IT Services AI module · 8 intents · STL filters · canvas mode · upload (per task #199-205) |

---

## 2.2 · TIER 2 (16) · 🤖 LIGHT PROPOSAL

| # | Industry | AI Module | Top 1-2 capabilities |
|---|---|---|---|
| T2.1 | Restaurant | EHB Food AI | menu optimizer · demand forecast |
| T2.2 | Agriculture | EHB Agri AI | crop advisor · weather + market |
| T2.3 | Construction | EHB Build AI | material estimator · safety checklist |
| T2.4 | Energy | EHB Energy AI | bill optimizer · solar estimator |
| T2.5 | Manufacturing | EHB Make AI | quality inspector · supply forecast |
| T2.6 | Mining | EHB Mining AI | safety analyzer · resource estimator |
| T2.7 | Pharma | EHB Pharma AI | drug-info lookup · interaction checker |
| T2.8 | Media | EHB Media AI | content generator · trend forecaster |
| T2.9 | Gaming | EHB Gaming AI | matchmaking · skill rater |
| T2.10 | Sports | EHB Sports AI | training planner · performance analytics |
| T2.11 | Music | EHB Music AI | recommender · lyrics translator |
| T2.12 | Art | EHB Art AI | style explainer · valuation hint |
| T2.13 | Fashion | EHB Fashion AI | style advisor · size predictor |
| T2.14 | Pet | EHB Pet AI | health advisor · vet-finder |
| T2.15 | Childcare | EHB Childcare AI | activity planner · safety checker — heavy parental controls |
| T2.16 | Eldercare | EHB Eldercare AI | medication reminder · safety check |

---

## 2.3 · TIER 3 (6) · 🤖 LIGHT PROPOSAL

| # | Industry | AI Module | Notes |
|---|---|---|---|
| T3.1 | Government | EHB GovAI | citizen service navigator · form filler · EXTRA governance |
| T3.2 | NGO | EHB NGO AI | impact reporter · grant assistant |
| T3.3 | Religious | EHB Faith AI | prayer-time · Quran/Hadith reference · respectful · cultural review · multi-mazhab |
| T3.4 | Defense | EHB Defense AI | DEFER · sensitive · only post-government MoU |
| T3.5 | Aerospace | EHB Aero AI | DEFER · highly regulated |
| T3.6 | Space | EHB Space AI | DEFER · long horizon |

---

# 📍 SECTION 3 · WHERE AI HAS ARRIVED (touch points)

---

## 3.1 · Public surfaces · 🤖 PROPOSED

| Surface | AI presence |
|---|---|
| **Home page hero** | 🟡 AI search bar centerpiece · suggestion chips ("padhao mujhe Math · find me a tutor · explain STL") · industries grid demoted but visible · all-language voice input button |
| **Search bar** | ✅ AI semantic search (NOT keyword only) · multilingual UR/EN · voice-input · STL-aware result ranking |
| **Industries grid (38 cards)** | ✅ Each card · click → opens that industry's AI module home · hover preview · "Education AI · 5 services available" |
| **Marketplace home** | ✅ AI personalized feed for logged-in users · STL-ranked top sellers · "AI recommends" section |
| **Trust/STL page** | ✅ AI Coach widget · "ask AI: how do I improve my STL?" · personalized advice |
| **Footer / Concepts** | 🟡 AI Q&A bot for "EHB concepts" · explains STL · CRB · DMO in plain language |

---

## 3.2 · Authenticated surfaces (per role) · 🤖 PROPOSED

| Role | AI presence |
|---|---|
| **Anonymous** | Pre-login: AI Widget visible · can ask basic questions · cannot save state · "sign up to save your progress" |
| **Student** | AI Tutor pinned to dashboard · AI Quiz on demand · AI study plan in side panel · STL Coach in profile area |
| **Tutor / Provider** | AI co-pilot for lesson plans · AI grading helper · AI parent-message drafter · AI student-progress summarizer |
| **Sub Owner** | AI hiring assistant · AI compliance reminder · AI revenue forecaster · AI member-management briefing |
| **Affiliate** | AI growth coach · AI referral message generator · AI network-health insights · AI promo content creator |
| **DMO Officer** | AI complaint pre-classifier · AI response drafter · AI pattern detector (multi-complaint coordination) · AI audit search |
| **Founder** | AI executive briefing (daily 5-bullet) · AI anomaly alerter · AI question-answer over all KPIs · AI "what should I look at today" |
| **Admin (admin panel)** | AI command bar · "show me sub-X earnings last month" · "list pending KYCs" · audit-locked queries only |

---

## 3.3 · Operational + automation surfaces · 🤖 PROPOSED

| Surface | AI presence |
|---|---|
| Notifications | AI-prioritized + AI-drafted personalized text · user-controllable AI-noise reducer |
| Email/SMS | AI personalized templates · multilingual · respectful tone tuning |
| Reports | AI auto-summary · AI anomaly alerts · "why this changed?" explainability |
| Audit log | AI-powered semantic search · NEVER alters log · read-only |
| Background jobs | AI-driven priority queue · AI predicts queue depth · auto-throttle suggestions |
| Fraud detection | AI scoring across signals · A1 flag · A2 sandbox actions (cap velocity · retry limit) · NEVER auto-bans · human always decides bans |

---

## 3.4 · Mobile · 🤖 PROPOSED

| Mode | AI presence |
|---|---|
| Mobile home | Same AI Widget as web · voice-first more prominent · simplified UI |
| Offline mode | Cached AI responses (per F.19 offline pack) · "AI in optimized mode" banner · 7-14d window |
| Camera/voice | Voice-input everywhere · document scan (CNIC · receipt · prescription · contract) · image search ("yeh kya cheez hai · konsi industry me") |

---

# 🆕 SECTION 4 · NEW AI-BASED FEATURES (net-new capabilities)

🤖 **PROPOSED net-new feature catalog:**

| # | Feature | What it does | V1 / V2 |
|---|---|---|---|
| F1 | **AI-First Home Page** | Search bar hero · suggestion chips · voice input | V1 |
| F2 | **Conversational Onboarding** | Chat-style signup · KYC · profile setup · multilingual UR/EN | V1 |
| F3 | **AI Coach (per dimension)** | Personal coach for STL · earnings · learning · health · etc. · always opt-in | V1 (Education + STL only) |
| F4 | **Voice-First Interactions** | Voice input everywhere · TTS output · multilingual | V1 (Education only) |
| F5 | **Robot Mode (scheduled / event-driven)** | Daily reminders · monthly summaries · auto-quiz proctoring (with consent + opt-in + audit) | V1 (limited Education) · V2 broader |
| F6 | **AI Marketplace (3rd-party AI tools)** | Third-party AI tools sold/rented through EHB · EHB Dev AI is internal example | V2+ |
| F7 | **AI-Personalized Everything** | Home · search · feed · pricing · ads (with consent + transparency) | V1 (Education feed) · V2 broader |
| F8 | **AI Explainability Surface** | Every AI decision/score has "why?" button · top-3 features · plain language | V1 critical for trust |
| F9 | **AI Safety Surface** | Parental controls · child mode · content filters · sensitivity sliders | V1 mandatory (we have minors) |
| F10 | **Multi-AI Transparency Boxes** | Already live (task #189) · evolved · Source · Service · STL · Type per response | V1 already done |
| F11 | **Lifelong Memory (OPT-IN)** | Per F.23 · 30-year memory vault · default OFF · yearly affirmation | V2+ |
| F12 | **Edge AI on mobile (offline tutor)** | Small model on-device for offline lessons | V2+ |
| F13 | **Cross-industry Suggestions** | "you searched health · also try insurance" · STL-aware · governance-aware | V2 |
| F14 | **AI-driven Translation Layer** | Pre-reviewed derivations only (per F.20) · NEVER runtime auto-MT for OFFICIAL · multilingual UR/EN/AR P3 | V1 EN+UR · V2 AR |
| F15 | **AI Audit Search** | DMO/Founder · "find anomalies in last 30 days" · semantic search over audit chain | V2 |
| F16 | **AI Anomaly Alerter** | Founder daily brief with surfaced anomalies · user-controllable thresholds | V1 simple version |

---

# 🚶 SECTION 5 · USER FLOWS WITH AI (per persona)

---

## 5.1 · Anonymous User · First Visit · 🤖 PROPOSED

```
Step 1: Land on EHB AI home page
   AI Widget greets: "Salam · main EHB AI hu · aap ko kis cheez ki zaroorat hai?"
   Suggestion chips: "Padhna chahta hu" · "Tutor banna hai" · "Doctor dhoondna hai" · "STL kya hai?"

Step 2: Click chip OR speak/type
   AI routes to relevant industry AI module home
   Example: "Padhna chahta hu" → Education AI home with grade selector

Step 3: Browse / try AI before signup
   Anonymous user can ask 1-2 questions (rate-limited)
   AI shows transparent "sign up to save your conversation" prompt

Step 4: Sign up
   Conversational onboarding: AI asks name · CNIC · grade/role · preferred language
   Form fields auto-fill from chat
   PSS L0 verified instantly · L1 within 60 seconds (CNIC + selfie)

Step 5: Land on personalized dashboard
   AI summarizes: "Welcome [name] · here's your home · main aap ka tutor banunga aaj se"
   Suggestion chips: "Pehla lesson · Set goal · Browse industries"
```

---

## 5.2 · Student (Education V1 priority) · 🤖 PROPOSED

```
Step 1: First login
   AI: "Aap ki current grade kya hai? Konsi subjects pasand hain? Goal kya hai (exam · skill · curiosity)?"
   AI builds initial Learning Memory (per F.4)
   Recommends starting subject + lesson

Step 2: Pick lesson
   AI Tutor opens in side panel (always visible while reading lesson)
   "Yeh chapter padhne se pehle yeh 3 cheezen yaad ho?" → AI quizzes prereqs
   Reading mode: text + diagrams + audio (NC-class adaptive per F.19)
   AI suggestion chips: "ELI5 · Crash mode · Examples · Quiz me"

Step 3: Take quiz
   AI-generated questions adapt to performance
   Wrong answer → AI explains in user's language · offers "want a similar Q?"
   Right streak → AI raises difficulty

Step 4: Lesson summary
   AI generates personalized summary based on this user's weak/strong areas
   AI Coach: "Aaj 80% accuracy · 'fractions' weak · kal review session?" → user opts in / out

Step 5: Daily/Weekly check-in (Robot Mode)
   AI sends WhatsApp/email: "Yesterday's missed quiz hai · 5 min me complete?" (consent-based · opt-out anytime)
   Weekly STL update: "STL barha 4 → 5 · main reason: consistent quiz · keep going"

Step 6: Long-term tracking
   Memory tier 1 (Redis 30d) · 2 (Mongo 1y) · 3 (Vector 3y) · all read-only by AI · user can view/delete

Sensitive subject route: if student asks medical/legal/billing/abuse · IMMEDIATE human queue (not AI answer)
```

---

## 5.3 · Tutor (Sub-Tutor) · 🤖 PROPOSED

```
Step 1: Apply
   Conversational onboarding · AI asks subjects · grades · experience · CNIC · selfie
   AI Coach pre-prep: "yeh CRB exam aaj attempt karein? main study guide bana lunga"

Step 2: PSS + CRB
   Per 1.1 + 1.2 above

Step 3: First students assigned (Sub-Owner assigns OR student picks)
   AI co-pilot: "Yeh student ka history · weak areas · suggested first lesson"
   AI drafts welcome message in tutor's voice (tutor edits/sends)

Step 4: Lesson prep
   AI generates lesson plan from curriculum (per F.20 KU)
   Tutor edits in 5-min · AI saves as reusable template
   Student-specific tweaks: "yeh student fractions me weak hai · isko extra practice Qs do"

Step 5: Live lesson (or async)
   AI proctor (with consent) monitors session integrity
   AI auto-records (with consent) + transcribes + indexes
   Post-lesson: AI summary for student + parent + tutor records

Step 6: Grading + feedback
   AI MCQ auto-grade · structured A2 · essay A1 (AI suggests · tutor approves)
   AI parent message drafter: "your child progressed in X · needs work on Y"

Step 7: Earnings + STL
   Wallet shows AI-explained breakdown ("yeh week · 5 lessons · earnings ₨X · split: X% you · Y% Sub · Z% HQ")
   STL Coach: "STL 56 → 58 · jo session ratings 4.8 hain · keep them up"
```

---

## 5.4 · Sub Owner · 🤖 PROPOSED (light)

```
Daily AI briefing: "Yeh week · 12 active tutors · 145 students · revenue X · 2 complaints (one resolved · one pending)"
AI hiring assistant: "Yeh 3 tutor applications match aapki Sub-Academy · CRB cleared · suggested interview Qs?"
AI compliance reminder: "POSH refresher kal due · child safeguarding policy update needed"
AI revenue forecaster: "next month estimate ₨X · 90% confidence · 2 risk factors flagged"
AI member management: "Tutor #4 ka rating dropped · 1:1 conversation needed?"
```

---

## 5.5 · DMO Officer · 🤖 PROPOSED (light)

```
Queue opens with AI pre-classifications:
"You have 23 pending complaints · 8 likely Tier 2 · 12 likely Tier 1 · 3 ambiguous"
Click into complaint → AI summarizes (1 paragraph) · cites prior similar cases · suggests resolution + tier
Officer reviews · approves/edits/rejects AI suggestion
AI drafts response · officer edits · sends
Audit-chain captures: officer decision · AI suggestion · variance · timestamp
Pattern detector: "this user filed 4 similar complaints in 7d · possible coordinated abuse?"
A1 only · officer always decides · A4 BLOCKED forever
```

---

## 5.6 · Founder · 🤖 PROPOSED (light)

```
Morning · "Daily Briefing" page or WhatsApp:
"3 critical items · 7 normal · 2 wins"
- Critical: 5/5 KPI breach in PK Punjab (NPS dropped 38) · 1 governance ticket Tier 3 escalation pending · 1 fraud anomaly cluster
- Normal: revenue MTD ₨X · users +12% w/w · etc.
- Wins: 3 new Sub applications · Education AI quality 92%
Founder taps "explain why NPS dropped" → AI surfaces top-3 causes with citations
Founder asks "should we pause AE shadow?" → AI runs scenario analysis · returns recommendation + confidence
A0 · A1 only · Founder decides

Anomaly alerts (push): "AI cost overrun >110% budget · auto-throttle activated · need approval to revert"
```

---

## 5.7 · Affiliate · 🤖 PROPOSED (light)

```
Daily/Weekly briefing:
"Network: 14 active referrals · 3 pending activation · ₨X commission MTD"
AI growth coach: "yeh 3 outreach targets match aapka audience · suggested message templates"
AI referral message generator: "Education AI for your students · 30% off first month · personalized link"
AI promo content: drafts Insta caption · WhatsApp message · email · per affiliate's audience
Network-health insights: "L1 strong · L2 stagnant · suggested action: reach out to top-5 L1 with referral kit"
```

---

# 🔧 SECTION 6 · OTHER CHANGES

🤖 **PROPOSED · few minor things:**

| Change | Detail |
|---|---|
| **Brand framing** | Public name: "EHB AI" · legal: "EHB Technologies (Pvt.) Ltd." · tagline: "AI for Every Industry · Pakistan-First" (founder confirm) |
| **Master Mission Lock update** | Add line: "EHB AI is the AI-Native Operating System; departments and industries are domain-specialized AI modules running on top of it. Humans remain final authority forever." |
| **Tagline** | Choose: (A) "One AI · 38 Industries · Infinite Trust" (B) "AI for Every Pakistani · One Platform" (C) "EHB AI · Aapka Personal Operating System" — founder picks |
| **Pricing model V1** | Free tier (L0=3 AI queries/day) · Paid tier (L1+ unlimited at ₨X/month — founder sets number) — covered in Q15-Q17 of questionnaire |
| **Subscription tiers** | 11-tier (already locked task #173) · keep · rename: Free / Lite / Pro / Pro+ / Business / Business+ / Enterprise / Enterprise+ / Founder / Founder+ / Custom |
| **Country phasing** | Unchanged: PK only V1 · UAE Phase 3 |
| **Tech stack** | Unchanged: Next.js 14 · Node + Express · Mongoose · Redis · ClickHouse · DigitalOcean · OpenAI |
| **Existing 38-industry UI** | Keep code · hide non-Education industries from V1 home (env flag) · re-enable as each industry's AI module activates post-pilot |

---

# 🚦 KEY TENSIONS · FOUNDER MUST DECIDE (vs my proposals)

| # | Tension | Claude's lean | Founder action |
|---|---|---|---|
| T1 | AI Widget = home hero (master file §15 emphasis) vs floating button (current) | 🟡 Hero in V1 home · keep floating on other pages | Confirm? |
| T2 | "EHB AI" brand vs "EHB" current | 🟡 Use "EHB AI" as flagship product · "EHB Technologies" as legal entity | Confirm? |
| T3 | All 38 industries get AI modules vs only V1 Education active | ✅ Keep all 38 in canonical · Education only ACTIVATED V1 · others scaffold + activate per 5/5 KPI gate | Confirm? |
| T4 | Robot Mode definition (scheduled · autonomous · always-on) | 🟡 Scheduled/event-driven workflows with consent + audit + 4-eyes for cost | Confirm? |
| T5 | Codebase folder rename (services/ai-core promoted) | ✅ DON'T rename · documentation framing only · code stays | Confirm? |
| T6 | 6-month V1 timeline · still holds with AI-Ocean replan? | ✅ HOLDS · this is documentation refresh · NOT new code | Confirm? |
| T7 | AI Coach panels on every dashboard | ✅ Yes · always opt-out · always explainable · always A1 max | Confirm? |
| T8 | Voice-first home page | 🟡 V1 = voice button visible but not forced · V2 = voice-first | Confirm? |

---

# 📦 ONCE FOUNDER APPROVES · NEXT STEPS

| # | Deliverable | Estimated effort |
|---|---|---|
| D1 | AI-Ocean Topology Lock v1.0 (master canonical) | 1 hr |
| D2 | Update Tier-1 canonicals (Mission Lock · CORE-ENGINE · Home · Master Dashboard · Industries) | 2 hrs |
| D3 | Update 17 department canonicals with AI-NATIVE EVOLUTION sections | 3 hrs |
| D4 | Update 15 Tier-1 industry canonicals with AI Module brand + capabilities | 2 hrs |
| D5 | Update 7 user-flow canonicals | 1 hr |
| D6 | Update AGENT-CONTEXT-BUNDLE | 30 min |
| D7 | CHANGE-LOG entry · AI-Ocean replan | 30 min |
| D8 | EXECUTION-DECISIONS-LOCKED-V1.md updated with AI-Ocean implications | 30 min |

**Total: ~10-11 hours of focused architecture work · spread over 2-3 sessions.**

**OR · if founder approves Option C (forward-only) per Q18:**
- Existing 55 canonicals stay as-is (historical record)
- All NEW canonicals (Execution OS · MES Roadmap · Onboarding Pack) use AI-Ocean lens
- Only 2-3 hour effort · no retro work
- Recommended for fastest execution

---

# 🟡 FOUNDER · ACTION REQUEST

Aap kindly **3 mini-decisions** karein · phir main aage barhta hu:

### Decision A · Replan Scope (Q18)
- 🟢 **A. Light update** (5-7 critical canonicals) — 4-6 hours work · execution unblocked
- 🔵 **B. Full re-paint** (all 55 · re-shoot diagrams) — 30-50 hours · execution delays 2-4 weeks
- 🟡 **C. Forward-only** (existing stays · new canonicals AI-Ocean) — 0 retro · max velocity

**Claude's lean: A or C.**

### Decision B · Brand
- "EHB AI" (master file title · ambitious)
- "EHB" (current · familiar)
- "EHB · powered by AI" (combo)

**Claude's lean: "EHB AI" (master file title)**

### Decision C · Tensions T1-T8 (above)
Approve Claude's leans? Or specific edits?

**One-line answers OK.** Aap ke approval ke baad main D1-D8 likhna shuru karunga · same session OR next.

---

*Author: Claude · 2026-05-08 · ready for founder review · all 55 canonicals + codebase replan blocked on this approval*
