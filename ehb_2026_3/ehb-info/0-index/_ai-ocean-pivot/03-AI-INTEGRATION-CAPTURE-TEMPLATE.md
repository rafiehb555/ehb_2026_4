# 🌊 EHB AI · COMPLETE INTEGRATION CAPTURE TEMPLATE

> **Purpose:** Founder-fillable master template. Captures every department · every industry · every new AI feature · every change · every user flow.
> **Status:** AWAITING FOUNDER INPUT (batch by batch OK)
> **Pre-fill convention:** What Claude already knows from 55 canonicals is pre-filled. `[ FOUNDER FILL ]` = aap ka jawab needed.
> **Use:** Once filled, this file becomes single source of truth for the AI-Ocean replan of all canonicals + codebase.
> **Format:** Aap text · table · voice · bullet — koi bhi format · main parse kar lunga.

---

## 📋 HOW TO USE THIS TEMPLATE

1. **Section 1 (Departments)** — pehle yeh karein · 17 departments · sab se zaroori
2. **Section 2 (Industries)** — phir yeh · 38 industries · group by tier
3. **Section 3 (AI Touch Points)** — kahan kahan AI aaya
4. **Section 4 (New AI Features)** — net-new
5. **Section 5 (User Flows)** — har persona ka journey AI ke saath
6. **Section 6 (Other Changes)** — anything else

**Skip karna OK · later add karna OK · tabular ya prose koi bhi format OK.**

---

# 📐 SECTION 1 · DEPARTMENTS (17 internal · all going AI-based)

For each department · please describe:
- **AI Touch Points** — flow me AI kahan kahan touch karta hai
- **AI-Driven Features** — AI kya kya khud kar deta hai
- **AI vs Human** — kya AI decide kar sakta hai · kya human decide karega
- **User-Visible Change** — user ko kya naya nazar aayega
- **Backend Change** — code/data me kya change

---

### 1.1 · PSS (Personal Security Score)
**Current role:** 10-level identity ladder · KYC · CNIC · address · liveness · video KYC
**Existing canonical:** `3-departments/PSS.md` + EHB PSS Auto-Architect skill

**AI-NATIVE EVOLUTION:**

| Aspect | Pre-fill (current) | [ FOUNDER FILL ] · AI-Ocean version |
|---|---|---|
| AI Touch Points | KYC stub uses doc OCR (manual review) | AI auto-classifies docs · auto-detects fraud signals · `[ FILL: kahan aur AI? ]` |
| AI-Driven Features | basic doc OCR · regulator API stubs | `[ FILL: e.g., AI-driven liveness check · AI-driven fraud risk score · AI-driven manual review queue priority ]` |
| AI vs Human | human reviewer for L4+ KYC | `[ FILL: AI clears L0-L3 auto · L4+ AI flags · human approves? ]` |
| User-Visible Change | KYC form · upload | `[ FILL: AI assistant guides user through KYC · realtime feedback ]` |
| Backend Change | Mongo `kycdocument` collection | `[ FILL: AI memory context per user · risk score field ]` |

---

### 1.2 · CRB (Certification · Refill · Background)
**Current role:** capability verification · industry exams · certificates · refill cycles · background check
**Existing canonical:** `3-departments/CRB.md` + EHB CRB Auto-Architect skill

**AI-NATIVE EVOLUTION:**

| Aspect | Pre-fill (current) | [ FOUNDER FILL ] |
|---|---|---|
| AI Touch Points | exam delivery · pass/fail logic | `[ FILL: AI-powered exam generation · adaptive difficulty · proctoring? ]` |
| AI-Driven Features | static MCQ pool · 5-industry exam libs | `[ FILL: AI generates per-candidate exams · AI proctors · AI grades essays · AI verifies regulator credentials? ]` |
| AI vs Human | human reviewer for fraud appeals | `[ FILL: AI auto-grades · AI flags suspicious · human only on appeals? ]` |
| User-Visible Change | exam interface · cert PDF | `[ FILL: AI tutor before exam · AI feedback after fail · AI study plan? ]` |
| Backend Change | Mongo `crbexam` · `crbattempt` | `[ FILL: AI-generated question bank · per-user adaptive difficulty? ]` |

---

### 1.3 · STL (System Trust Level)
**Current role:** trust score · PSS×0.4 + CRB×0.3 + DMO×0.3 · MIN-chain · 58 gold-master tests
**Existing canonical:** `3-departments/STL.md` v1.1
**🔒 PROTECTED:** Formula cannot change · 58 tests preserved.

**AI-NATIVE EVOLUTION:**

| Aspect | Pre-fill (current) | [ FOUNDER FILL ] |
|---|---|---|
| AI Touch Points | score computation only | `[ FILL: AI-driven STL anomaly detection · AI-driven STL recovery suggestions to user? ]` |
| AI-Driven Features | none | `[ FILL: AI advisor "kya karoon STL barhane ke liye"? AI explains STL changes in plain language? ]` |
| AI vs Human | formula deterministic | `[ FILL: STL formula stays · AI adds INSIGHTS layer (not changes formula) ]` (recommended) |
| User-Visible Change | STL gauge · score | `[ FILL: AI coach giving personal advice · AI predicts STL trajectory? ]` |
| Backend Change | stlService.js · 58 tests | NO change to formula · AI insights as separate service |

---

### 1.4 · DMO (Digital Management Office) — GOVERNANCE BRAIN
**Current role:** complaints · disputes · slashing · audit · admin · escalation queue
**Existing canonical:** `3-departments/DMO.md` (1969 lines) + DMO skill

**AI-NATIVE EVOLUTION:**

| Aspect | Pre-fill (current) | [ FOUNDER FILL ] |
|---|---|---|
| AI Touch Points | complaint routing · penalty tier classification | `[ FILL: AI-classifies complaints · AI drafts officer responses · AI predicts escalation? ]` |
| AI-Driven Features | manual officer queue | `[ FILL: AGT_GOV_ASSIST co-pilot for officers · AI moderation pre-classifier (AGT_MOD)? ]` |
| AI vs Human | human officer decides · AI A1 recommend only | `[ FILL: confirm A1 max for governance AI · A4 BLOCKED forever ]` |
| User-Visible Change | complaint form · status updates | `[ FILL: AI assistant helps user file better complaint · AI explains decision? ]` |
| Backend Change | Mongo `complaint` · `dmoreviewqueue` | `[ FILL: AI moderation log · officer co-pilot interactions? ]` |

---

### 1.5 · Wallet
**Current role:** Main wallet + Affiliate wallet · KYC tier 0-2 · 2FA · withdrawal whitelist
**Existing canonical:** `3-departments/Wallet.md`

**AI-NATIVE EVOLUTION:**

| Aspect | Pre-fill (current) | [ FOUNDER FILL ] |
|---|---|---|
| AI Touch Points | fraud signal model exists | `[ FILL: AI predicts fraudulent withdrawal · AI explains charges to user? ]` |
| AI-Driven Features | rule-based velocity caps | `[ FILL: AI-driven anomaly detection · AI-personalized spending insights? ]` |
| AI vs Human | rule-based holds | `[ FILL: AI flags · human approves for high-risk? ]` |
| User-Visible Change | balance · history · withdraw | `[ FILL: AI financial coach · "your earnings trend"? ]` |
| Backend Change | Mongo wallets + transactions | `[ FILL: AI insights cached? ]` |

---

### 1.6 · JPS (Jobs Platform & Skills)
**Current role:** job matching · skill verification · contracts · salary calculation
**Existing canonical:** `3-departments/JPS.md` + EHB JPS Auto-Architect skill

**AI-NATIVE EVOLUTION:**

| Aspect | Pre-fill (current) | [ FOUNDER FILL ] |
|---|---|---|
| AI Touch Points | basic STL+Skills+CRB matching | `[ FILL: AI semantic resume parsing · AI interview prep · AI salary recommendation? ]` |
| AI-Driven Features | rule-based matching | `[ FILL: AI smart match (semantic) · AI mock interview · AI cover letter · AI career pathway? ]` |
| AI vs Human | employer manually picks | `[ FILL: AI ranks · employer picks from top-K? ]` |
| User-Visible Change | job board · apply | `[ FILL: AI career coach in dashboard · AI auto-applies to fit jobs? ]` |
| Backend Change | jobposting · jobapplication models | `[ FILL: AI embedding for resumes · semantic search? ]` |

---

### 1.7 · Token / Commission / Earning
**Current role:** universal 50/20/10/10/10 split · per-Sub allocation · settlement engine
**Existing canonicals:** `3-departments/Token.md` (EHBGC discarded per pivot) · `Commission.md` · `5-economy/`

**AI-NATIVE EVOLUTION:**

| Aspect | Pre-fill (current) | [ FOUNDER FILL ] |
|---|---|---|
| AI Touch Points | settlement math | `[ FILL: AI predicts earnings · AI explains commission breakdown? ]` |
| AI-Driven Features | none | `[ FILL: AI revenue forecasting per Sub · AI tax filing assistant? ]` |
| AI vs Human | deterministic split logic | `[ FILL: NO change to split rules · AI adds projection layer ]` |
| User-Visible Change | earnings table | `[ FILL: AI dashboard insights · "next month estimate"? ]` |
| Backend Change | earning · transactions models | `[ FILL: AI forecast cache? ]` |

---

### 1.8 · Affiliate (Track A live · Track B locked)
**Current role:** v3.13 · 2-level cascade · 3 bonuses · DAM page · network growth dashboard
**Existing canonical:** `3-departments/Affiliate.md` v3.13 + 11-franchise/

**AI-NATIVE EVOLUTION:**

| Aspect | Pre-fill (current) | [ FOUNDER FILL ] |
|---|---|---|
| AI Touch Points | leaderboard ranking | `[ FILL: AI suggests next outreach targets · AI drafts referral messages? ]` |
| AI-Driven Features | static promotional assets | `[ FILL: AI-personalized promo content per affiliate's audience? ]` |
| AI vs Human | rule-based commissions | `[ FILL: NO change to commission rules · AI adds growth coach? ]` |
| User-Visible Change | dashboard analytics | `[ FILL: AI affiliate coach · "you should target X industry next"? ]` |
| Backend Change | affiliate · referral · commission models | `[ FILL: AI growth recommendation cache? ]` |

---

### 1.9 · Finance (Tax · FX · Payouts)
**Current role:** Finance dept built (task #142) · service + tax engine + FX + routes
**Existing canonical:** `services/api/src/routes/finance.js`

**AI-NATIVE EVOLUTION:**

| Aspect | Pre-fill (current) | [ FOUNDER FILL ] |
|---|---|---|
| AI Touch Points | rule-based tax · FX rates | `[ FILL: AI tax filing assistant · AI invoice generation? ]` |
| AI-Driven Features | none | `[ FILL: AI revenue forecasting · AI cash flow predictor? ]` |
| AI vs Human | accountant uses · rules deterministic | `[ FILL: AI drafts · accountant approves? ]` |
| User-Visible Change | tax/FX panels | `[ FILL: AI tax bot · "filing this month?" reminder? ]` |
| Backend Change | finance routes | `[ FILL: AI tax memory? ]` |

---

### 1.10 · AI Core (this is BECOMING central per pivot)
**Current role:** routing · memory · LLM dispatch · 6 industry modules
**Existing canonical:** `_settings/EHB-CORE-ENGINE.md` + F.13 + F.21

**AI-NATIVE EVOLUTION (the big one):**

| Aspect | Pre-fill (current) | [ FOUNDER FILL ] |
|---|---|---|
| AI Touch Points | called by services on demand | `[ FILL: AI Core becomes ENTRY POINT for every user request? Or stays on-demand? ]` |
| AI-Driven Features | Assistant + Agent modes | `[ FILL: + Robot Mode · what does Robot do? ]` |
| AI vs Human | A0-A4 tiers · A2 max for AI | `[ FILL: confirm A4 BLOCKED for AI forever (recommend YES) ]` |
| User-Visible Change | AI Widget floating | `[ FILL: AI Widget = HOME PAGE HERO? OR floating still? ]` |
| Backend Change | services/ai-core · ai-modules · ai | `[ FILL: promote to top-level? OR keep alongside services/api? ]` |

---

### 1.11-1.17 · Other departments

The remaining EHB departments that need similar AI-NATIVE EVOLUTION fields filled:

| # | Dept | Current | [ FOUNDER FILL ] |
|---|---|---|---|
| 1.11 | **Wallet · Main + Affiliate** | dual wallet active | (covered in 1.5) |
| 1.12 | **Notifications · Socket.IO** | live · per-namespace | `[ FILL: AI-prioritized notifications? AI-drafted notifications? ]` |
| 1.13 | **Onboarding** | per-role onboarding flow | `[ FILL: AI conversational onboarding (chat-style)? ]` |
| 1.14 | **Compliance · KYC/KYB/AML** | stub adapters | `[ FILL: AI auto-screens AML · AI flags PEP/sanctions? ]` |
| 1.15 | **Customer Support** | WhatsApp manual | `[ FILL: AGT_SUPPORT first response · human takeover? ]` |
| 1.16 | **Riders / Delivery** | live | `[ FILL: AI route optimization? AI delivery time prediction? ]` |
| 1.17 | **GoSellr Marketplace** | products · orders · reviews | `[ FILL: AI product description generator? AI fraud-flagged listings? ]` |

---

# 🏭 SECTION 2 · INDUSTRIES (38 · all going AI-based)

For each industry · please describe:
- **AI Module Name** (e.g., Education AI · Medical AI)
- **Core AI Capability** (what AI does for this industry)
- **AI-Driven Services** (specific services AI delivers)
- **User Flow with AI** (step-by-step)

---

### 2.1 · TIER 1 (15 priority industries · LIVE AI candidates)

| # | Industry | Code | Pre-fill (existing AI module) | [ FOUNDER FILL ] |
|---|---|---|---|---|
| T1.1 | Education | HPS / EDU | AGT_TUTOR · AGT_QUIZ · AGT_RECO · ELI5 · crash mode (LIVE) | `[ FILL: + AI auto-curriculum? AI exam prep? AI study buddy? AI homework help? ]` |
| T1.2 | Health | WMS / HLT | AI Diagnosis module exists (services/ai-modules/diagnosis) | `[ FILL: AI symptom checker? AI prescription review? AI doctor-finder? AI insurance claim assist? ]` |
| T1.3 | Law | OLS | AI Lawyer module exists (services/ai-modules/lawyer) | `[ FILL: AI legal doc drafter? AI case lookup? AI client intake? AI court date tracker? ]` |
| T1.4 | Finance | FIN | AI Resume + AI Business modules · Wallet AI insights | `[ FILL: AI financial planner? AI investment advisor (with disclaimers)? AI tax bot? ]` |
| T1.5 | Insurance | INS | none yet | `[ FILL: AI policy comparator? AI claim assistant? AI risk profiler? ]` |
| T1.6 | HR + Jobs | JPS | basic match | `[ FILL: AI resume parser · AI mock interview · AI salary advisor (covered in 1.6) ]` |
| T1.7 | Business / Marketplace | GoSellr | basic | `[ FILL: AI product listing optimizer · AI dynamic pricing · AI fraud detection? ]` |
| T1.8 | Real Estate | RE | none | `[ FILL: AI property valuer? AI virtual tour? AI tenant matcher? ]` |
| T1.9 | Travel | TRV | none | `[ FILL: AI travel planner? AI booking? AI itinerary optimizer? ]` |
| T1.10 | Logistics | LOG | rider AI? | `[ FILL: AI route optimization · AI delivery time predict · AI warehouse picker? ]` |
| T1.11 | Telecom | TEL | none | `[ FILL: AI plan recommender? AI billing dispute? ]` |
| T1.12 | Fitness | FIT | none | `[ FILL: AI personal trainer? AI nutrition coach? ]` |
| T1.13 | Beauty | BTY | none | `[ FILL: AI skin analyzer? AI product recommender? AI booking? ]` |
| T1.14 | Auto | AUT | none | `[ FILL: AI car valuer? AI service-need predictor? ]` |
| T1.15 | IT Services | ITS | EHB Dev AI live | `[ FILL: confirm EHB Dev AI is the IT Services AI module · or separate? ]` |

---

### 2.2 · TIER 2 (16 industries)

For each:

| # | Industry | Phase | [ FOUNDER FILL · AI module name + 2-3 AI capabilities ] |
|---|---|---|---|
| T2.1 | Restaurant | P3 | `[ FILL: e.g., "Restaurant AI" — AI menu optimizer · AI demand forecast · AI inventory ]` |
| T2.2 | Agriculture | P3 | `[ FILL ]` |
| T2.3 | Construction | P3 | `[ FILL ]` |
| T2.4 | Energy | P3 | `[ FILL ]` |
| T2.5 | Manufacturing | P3 | `[ FILL ]` |
| T2.6 | Mining | P3 | `[ FILL ]` |
| T2.7 | Pharma | P3 | `[ FILL ]` |
| T2.8 | Media | P3 | `[ FILL ]` |
| T2.9 | Gaming | P3 | `[ FILL ]` |
| T2.10 | Sports | P3 | `[ FILL ]` |
| T2.11 | Music | P3 | `[ FILL ]` |
| T2.12 | Art | P3 | `[ FILL ]` |
| T2.13 | Fashion | P3 | `[ FILL ]` |
| T2.14 | Pet | P3 | `[ FILL ]` |
| T2.15 | Childcare | P3 | `[ FILL ]` |
| T2.16 | Eldercare | P3 | `[ FILL ]` |

---

### 2.3 · TIER 3 (6 industries)

| # | Industry | [ FOUNDER FILL ] |
|---|---|---|
| T3.1 | Government | `[ FILL ]` |
| T3.2 | NGO | `[ FILL ]` |
| T3.3 | Religious | `[ FILL ]` |
| T3.4 | Defense | `[ FILL ]` |
| T3.5 | Aerospace | `[ FILL ]` |
| T3.6 | Space | `[ FILL ]` |

---

# 📍 SECTION 3 · WHERE AI HAS ARRIVED (specific touch points)

Please mark each surface · and describe the AI presence:

### 3.1 · Public surfaces

| Surface | Pre-fill | [ FOUNDER FILL ] |
|---|---|---|
| Home page hero | static showcase | `[ FILL: AI search bar centerpiece? AI chat hero? ]` |
| Search bar | basic text search | `[ FILL: AI semantic search · voice input · multilingual? ]` |
| Industries grid | 38 cards | `[ FILL: each card → AI assistant for that industry? ]` |
| Marketplace home | trending products | `[ FILL: AI personalized feed? ]` |
| Trust/STL page | gauge | `[ FILL: AI explanation widget · "what does L4 mean for me"? ]` |
| Footer / Concepts | glossary | `[ FILL: AI Q&A about EHB concepts? ]` |

### 3.2 · Authenticated surfaces (per-role)

| Role | Pre-fill | [ FOUNDER FILL ] |
|---|---|---|
| Student | basic dashboard | `[ FILL: AI tutor as primary widget? AI study planner? ]` |
| Tutor / Provider | earnings + students | `[ FILL: AI co-pilot for lesson plans? AI grading assistant? ]` |
| Sub Owner | management | `[ FILL: AI hiring assistant? AI compliance reminder? ]` |
| Affiliate | network growth | `[ FILL: AI growth coach? AI referral message generator? ]` |
| DMO Officer | review queue | `[ FILL: AI complaint classifier · AI response drafter? ]` |
| Founder | global KPIs | `[ FILL: AI executive briefing? AI anomaly alerter? ]` |
| Admin (admin panel) | CRUD | `[ FILL: AI admin commands · "show me sub-X earnings"? ]` |

### 3.3 · Operational + automation surfaces

| Surface | Pre-fill | [ FOUNDER FILL ] |
|---|---|---|
| Notifications | rule-based | `[ FILL: AI-prioritized · AI-drafted? ]` |
| Email/SMS | template | `[ FILL: AI personalized? ]` |
| Reports | dashboards | `[ FILL: AI auto-summary? AI anomaly detector? ]` |
| Audit log | append-only | `[ FILL: AI audit-search "find anomalies"? ]` |
| Background jobs | BullMQ | `[ FILL: AI-driven scheduling? AI predicts queue depth? ]` |

### 3.4 · Mobile app

| Mode | Pre-fill | [ FOUNDER FILL ] |
|---|---|---|
| Mobile home | Expo skeleton | `[ FILL: same AI Widget as web? Voice-first? ]` |
| Offline mode | per F.19 | `[ FILL: cached AI responses? Edge AI device-side? ]` |
| Camera/voice | not yet | `[ FILL: AI voice input · AI document scan · AI image search? ]` |

---

# 🆕 SECTION 4 · NEW AI-BASED FEATURES (net-new capabilities)

[ FOUNDER FILL · prose or bullets · what's net-new vs existing ]

Suggested categories:

```
[ FILL ] · Voice-first interactions
[ FILL ] · Realtime translation
[ FILL ] · AI-generated content (text · image · audio · video)
[ FILL ] · Edge AI / on-device
[ FILL ] · Robot Mode (autonomous workflows)
[ FILL ] · AI marketplace (3rd-party AI tools sold/rented)
[ FILL ] · AI-personalized everything (home · search · feed · pricing · ads)
[ FILL ] · AI explainability ("why this STL? why this match?")
[ FILL ] · AI safety surface (parental controls · content filters · child mode)
[ FILL ] · Other net-new — add freely
```

---

# 🚶 SECTION 5 · USER FLOWS WITH AI (per persona)

[ FOUNDER FILL · for each persona · describe step-by-step journey with AI ]

### 5.1 · Anonymous user (first visit)

```
Step 1: Land on home page
   → [ FILL: what does AI do? Greet? Search? ]
Step 2: Browse / search
   → [ FILL: AI suggestions? AI explains? ]
Step 3: Click industry / service
   → [ FILL: AI welcomes them to the industry? ]
Step 4: Start signup
   → [ FILL: AI helps fill form? AI explains each field? ]
Step 5: Complete profile
   → [ FILL: AI suggests starting actions? ]
```

### 5.2 · Student (Education V1 focus)

```
Step 1: First login
   → [ FILL: AI does intro? Captures learning goals? ]
Step 2: Browse curriculum
   → [ FILL: AI recommends starting subject? ]
Step 3: Start a lesson
   → [ FILL: AI Tutor in side panel? Reads with student? ]
Step 4: Take quiz
   → [ FILL: AI explains wrong answers? ]
Step 5: Exit
   → [ FILL: AI summarizes session · suggests next? ]
```

### 5.3 · Tutor (Sub-Tutor)

```
Step 1: Apply to be tutor
   → [ FILL: AI guides PSS+CRB? ]
Step 2: First students assigned
   → [ FILL: AI helps onboarding messages? ]
Step 3: Lesson prep
   → [ FILL: AI drafts lesson plans? ]
Step 4: Live lesson
   → [ FILL: AI proctor? AI summarizer? ]
Step 5: Grading + feedback
   → [ FILL: AI grades MCQ · AI helps essay? ]
```

### 5.4 · Sub Owner

```
[ FILL: end-to-end flow with AI co-pilot ]
```

### 5.5 · DMO Officer

```
[ FILL: end-to-end with AI moderation pre-classifier ]
```

### 5.6 · Founder

```
[ FILL: end-to-end with AI executive briefing ]
```

### 5.7 · Affiliate

```
[ FILL: end-to-end with AI growth coach ]
```

---

# 🔧 SECTION 6 · OTHER CHANGES (anything else)

[ FOUNDER FILL · open-ended · jo bhi badal raha hai jo upar nahi tha ]

Example categories:
- Branding changes (already covered Q13-Q15)
- Pricing model changes
- Subscription tier changes
- Compliance policy changes
- Country phasing changes
- Tech stack changes (already covered)
- Anything else...

```
[ FILL ]
```

---

# 📦 ONCE THIS TEMPLATE IS FILLED · CLAUDE WILL DELIVER

Per founder directive: *"all current data · all files · ehb ai k sath replan"*

| # | Deliverable | Source |
|---|---|---|
| D1 | **AI-Ocean Topology Lock v1.0** | Section 0 (founder uploaded master) + this template |
| D2 | **Department AI-Native v1.0 Updates** (17 dept canonicals refreshed) | Section 1 |
| D3 | **Industry AI-Native v1.0 Updates** (38 industry canonicals refreshed) | Section 2 |
| D4 | **AI Touch Point Map v1.0** | Section 3 |
| D5 | **New AI Features Catalog v1.0** | Section 4 |
| D6 | **AI-Aware User Flows v1.0** (7 personas) | Section 5 |
| D7 | **Other Changes Lock v1.0** | Section 6 |
| D8 | **Updated AGENT-CONTEXT-BUNDLE** with all replan pointers | All sections |
| D9 | **CHANGE-LOG entry** documenting the AI-Ocean replan | All sections |
| D10 | **Updated EXECUTION-DECISIONS-LOCKED-V1.md** with AI-Ocean implications | All sections |

---

# 🎯 SUGGESTED FILL ORDER (founder time-saver)

1. **Section 1.10 (AI Core)** — most leverage · defines everything else
2. **Section 1.1-1.4 (PSS · CRB · STL · DMO)** — 4 trust core depts
3. **Section 2.1 (Tier 1 industries)** — 15 priority industries · most relevant for V1
4. **Section 5.1-5.3 (Anonymous · Student · Tutor flows)** — V1 pilot personas
5. **Section 3.1-3.2 (Public + Authenticated surfaces)** — UI/UX direction
6. **Section 4 (Net-new features)** — what's brand new
7. **Sections 1.5-1.17, 2.2-2.3, 5.4-5.7, 3.3-3.4, 6** — fill as time permits

---

# 📝 ANSWER FORMAT (any of these OK)

- **Tabular** · fill `[ FOUNDER FILL ]` placeholders directly
- **Prose** · "Section 1.10 ka jawab: AI Core ko entry point banao · UI hero · ..."
- **Voice notes** · main transcribe kar lunga
- **Bullet points** · per sub-section
- **Skip + return later** · totally OK

---

*Saved: 2026-05-08 · Author: Claude · awaiting founder fill · all 55 canonicals + codebase replan blocked on this template completion*
