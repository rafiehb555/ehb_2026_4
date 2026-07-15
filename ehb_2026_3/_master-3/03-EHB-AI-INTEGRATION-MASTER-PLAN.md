# 🔗 EHB AI · INTEGRATION MASTER PLAN (File 3 of 3)

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Purpose:** How EHB AI connects with everything · STL display rules on every card · phase-by-phase build sequence
> **Companion files:**
> - File 1 · `01-EHB-AI-MASTER-DATA-INDEX.md` (data memory)
> - File 2 · `02-EHB-AI-USER-STORIES-FLOWS-MAPPING.md` (user layer)

---

# 📑 INDEX

1. AI ↔ 17 Departments integration matrix
2. AI ↔ 38 Industries phase-by-phase
3. AI ↔ Franchise model integration
4. AI ↔ GoSellr marketplace integration
5. AI Marketplace · complete structure
6. ⭐ STL DISPLAY RULES (every card type · founder priority)
7. UI/UX integration touch points
8. Database integration plan
9. API integration plan
10. Build sequence (Phase 1 → Phase 5)
11. What to build FIRST (V1 critical path)
12. Auto-check protocol

---

## 1. AI ↔ 17 DEPARTMENTS INTEGRATION MATRIX

For each department · how AI integrates · authority tier · V1/V2 status:

| # | Dept | AI Integration | Authority | V1 status |
|---|---|---|---|---|
| 1 | **PSS** | AI doc OCR · liveness check · risk score · conversational onboarding · AML auto-screen | A1 (recommend) · A2 sandboxed (auto-fail on hard fraud) · L4+ KYC mandatory human | 🟢 active |
| 2 | **CRB** | AI exam generation · adaptive difficulty · AI proctor (camera+behavior) · auto-grade MCQ · essay grading suggested | A2 auto-grade MCQ · A1 essay (human approves) · NEVER auto-fail contested | 🟢 active |
| 3 | **STL** | AI INSIGHT layer ONLY · explanation · prediction · coaching · NEVER writes ledger | A0/A1 only · formula sacred · 58 tests preserved | 🟢 active |
| 4 | **DMO** | AGT_MOD complaint pre-classifier · AGT_GOV_ASSIST officer co-pilot · AI summary · pattern detector · audit search | A1 only · A4 BLOCKED · humans decide every governance outcome | 🟢 active |
| 5 | **Wallet** | AI anomaly detection · fraud prediction · spending insights · NEVER auto-moves money | A1 flag · human approves blocks | 🟡 V1.5 |
| 6 | **JPS (Jobs)** | AI semantic resume parsing · mock interview · cover letter · salary advisor · STL+Skills+CRB matching | A1 ranks · employer picks · A2 skill-tag suggestions | 🟡 V2 (HOLD V1) |
| 7 | **Token** | DEPRECATED (EHBGC discarded per pivot) · NO AI work needed | n/a | ⚫ deprecated |
| 8 | **Commission** | AI revenue forecaster · AI tax-filing assistant · NO change to split rules | A0/A1 projection · A4 BLOCKED splits | 🟡 V2 |
| 9 | **Affiliate** | AI growth coach · AI-personalized referral message generator · AI suggests outreach targets | A1 only · NO change to commission rules | 🟡 KEEP existing v3.13 |
| 10 | **Finance** | AI tax bot · AI invoice generator · AI cash flow predictor · NEVER auto-files | A1 drafts · accountant approves | 🟡 V2 |
| 11 | **AI Core** | THE BRAIN itself · 5 modules · 9 agents · 3 modes (Assistant + Agent + Robot) | THE governance authority surface | 🟢 active |
| 12 | **Notifications** | AI-prioritized ordering · AI-drafted personalized text · user-controllable noise reducer | A1 prioritization · user opt-out | 🟡 V1.5 |
| 13 | **Onboarding** | Conversational AI onboarding (chat-style) · multilingual UR/EN · accessibility-first | A1 guides · skippable | 🟢 V1 (chat-style is THE V1 onboarding) |
| 14 | **Compliance · KYC/KYB/AML** | AI auto-screens AML · flags PEP/sanctions · A1 only · human approves blocks | A1 only · human always decides | 🟡 V1.5 |
| 15 | **Customer Support** | AGT_SUPPORT first-response chatbot · seamless human handoff · ETA banner · always "talk to human" button | A1 only · always escalation route | 🟡 V1.5 |
| 16 | **Riders / Delivery** | AI route optimization · AI ETA prediction · demand forecasting | A2 routing · A1 demand suggestions | 🟡 V2 (HOLD V1 · Education only) |
| 17 | **GoSellr Marketplace** | AI listing optimizer · AI fraud-flag · AI dynamic pricing recommendations · seller decides final price | A1 recommendations · A2 fraud-flag (human approves bans) | 🟡 V2 (HOLD V1) |

### 1.1 · V1 active integrations (only Education-relevant)
- PSS · CRB · STL · DMO · AI Core · Onboarding (conversational)
- All others: HOLD or V1.5/V2

---

## 2. AI ↔ 38 INDUSTRIES · PHASE-BY-PHASE ACTIVATION

### 2.1 · Phase 1 (V1 · NOW · 6 months)
| # | Industry | Code | AI Module Brand | Status |
|---|---|---|---|---|
| 1 | Education | EDU | **EHB Education AI** | 🟢 ACTIVE V1 |
| 15 | IT Services (existing /dev-ai) | ITS | **EHB Dev AI** | 🟢 EXISTS · keep alive |

**Just 2 industries active in V1.** All others scaffolded · UI hidden.

### 2.2 · Phase 2 (post 5/5 KPI hold · Year 2)
| # | Industry | Brand | Trigger to start |
|---|---|---|---|
| 3 | Law | EHB Legal AI | After Edu 5/5 hold 30d |
| 6 | HR + Jobs | EHB Career AI | After Law pilot |
| 2 | Health | EHB Medical AI | After Jobs pilot |
| 7 | Business / GoSellr | EHB Business AI | After Health pilot |
| 4 | Finance | EHB Finance AI | After Business pilot |

### 2.3 · Phase 3 (Year 3)
| # | Industry | Brand |
|---|---|---|
| 5 | Insurance | EHB Insurance AI |
| 8 | Real Estate | EHB Property AI |
| 9 | Travel | EHB Travel AI |
| 10 | Logistics | EHB Logistics AI |

### 2.4 · Phase 4 (Year 4-5)
| # | Industry | Brand |
|---|---|---|
| 11-14 | Telecom · Fitness · Beauty · Auto | EHB <X> AI |

### 2.5 · Tier 2/3 (Year 5+)
- 16 Tier-2 industries (Restaurant · Agriculture · Construction · Energy · Manufacturing · Mining · Pharma · Media · Gaming · Sports · Music · Art · Fashion · Pet · Childcare · Eldercare)
- 6 Tier-3 industries (Government · NGO · Religious · Defense · Aerospace · Space)

### 2.6 · Activation criteria per industry
Before any new industry activates · ALL must hold:
1. Previous industry passed 5/5 KPI Gate for 30 days
2. CRB exam library prepared for new industry
3. DMO governance rules adapted for industry
4. Industry-specific AI module branded + capability charter signed
5. 5 pilot Subs identified
6. Founder approval

---

## 3. AI ↔ FRANCHISE MODEL INTEGRATION

### 3.1 · How AI shows up in Franchise system
| Franchise tier | AI features available |
|---|---|
| T0 · Head Office | Full AI access · founder dashboard · all governance AI tools |
| T1 · Master | AI revenue forecaster · governance briefing · region-level KPIs · AI-drafted reports |
| T2 · Sub | AI hiring assistant · compliance reminders · AI revenue forecaster · member-management briefing |
| T3 · Sub-Online | Same as Sub + AI listing optimizer · AI customer-message drafter |
| T4 · Sub-Tutor / Sub-Academy / Sub-Online | AI lesson plan drafter · AI grading helper · AI parent-message drafter · AI student-progress summarizer |
| T5 · Agent (internal) | Per-task AI assistance · NO franchise-tier AI features |

### 3.2 · Revenue split with AI usage
- Universal 50/20/10/10/10 (HQ/Sub/Master/Agent/Reserve) — UNCHANGED
- AI cost is COMPANY expense (not user's) · funded from HQ 50% slice
- AI value to Sub = productivity multiplier · NOT direct revenue

### 3.3 · AI Coach for Franchise (per persona)
- **Sub Owner Coach:** "12 active tutors · 145 students · revenue ₨X · 2 complaints · 3 tutor applications · POSH refresher kal due"
- **Master Coach:** Region-level (5+ Subs) · cross-Sub trends · governance pattern detection
- **Head Office (Founder) Coach:** Global executive briefing (per F.16 · F.18)

### 3.4 · Franchise STL display
Franchise card on UI shows:
- Franchise STL (MIN-chain: Owner STL · Faculty avg · Compliance · Operations)
- Tier badge (Sub-Tutor · Sub-Academy · etc.)
- Territory + active members count
- Per F.11 §9.1 institution STL rules

---

## 4. AI ↔ GoSellr MARKETPLACE INTEGRATION

### 4.1 · GoSellr current state
- Live (per Phase 2 work · tasks #22-29)
- Products · orders · reviews · sellers · cart · checkout
- Universal 50/20/10/10/10 split active
- Affiliate v3.13 layered
- Riders + Delivery + Complaints active

### 4.2 · AI integration points
| Touch point | AI feature | Authority |
|---|---|---|
| Listing creation | AI listing optimizer (suggests title · description · keywords · pricing) | A1 recommend · seller decides |
| Listing approval | AI fraud signals (duplicate · counterfeit · price anomaly) | A1 flag · human approves blocks |
| Search | AI semantic search · STL-aware ranking · multilingual | A1 ranking |
| Buyer recommendations | AI personalized feed · cross-industry suggestions | A1 |
| Order anomaly | AI fraud detection (velocity · device · IP) | A1 flag · 4-eyes for ban |
| Customer support | AGT_SUPPORT first-response · escalate to human | A1 |
| Listing quality checker | AI score 0-100 + 3 suggestions · drives STL +0.1 engagement | A1 |
| Review summarization | AI summary of 10+ reviews into 3 lines | A1 |
| Dynamic pricing | AI suggestion · seller decides | A1 |

### 4.3 · GoSellr in V1 lock
- 🟡 HOLD V1 — exists in code · works · DON'T extend · DON'T break
- After Education 5/5 KPI hold → Business AI activation begins

---

## 5. AI MARKETPLACE · COMPLETE STRUCTURE

### 5.1 · Pages structure
```
/ai-marketplace                       (hero + 5 use-case rows)
  /service-matcher?industry=<X>       (find provider/job/buyer · ranked list)
  /listing-checker                    (AI checks your listing)
  /<tool-name>                        (per AI tool · e.g., resume-builder · diagnosis)
```

### 5.2 · Hero section
- Conversational input ("Find me a doctor in DHA" · voice button)
- 6 suggestion chips (industry-specific)
- Multi-AI Box: "powered by Source · STL · Service · Type"

### 5.3 · 5 Use-case sections (rows)
1. **Match** — find provider · find buyer · find job · find tutor · find rider
2. **Detect** — fraud detector · weak-area finder · anomaly alerter
3. **Generate** — resume builder · listing description · lesson plan · contract
4. **Analyze** — listing quality checker · review sentiment · trend analysis
5. **Answer** — Q&A · explainer · summarizer · STL coach

### 5.4 · Card types in AI Marketplace
- **Service card** (provider listing · doctor · lawyer · tutor)
- **AI Tool card** (Listing Checker · Resume Builder · etc.)
- **Course card** (Education courses)
- **Job card** (career listings)
- **Product card** (GoSellr items)

### 5.5 · STL gating per card
- Each card declares minimum STL to access
- Below STL → "Reach L<n> to unlock" + path
- L0 free tier limited (3 AI queries/day)
- L1+ unlimited basic · paid tier for advanced (V2)

---

## 6. ⭐ STL DISPLAY RULES — EVERY CARD TYPE

> **Founder priority:** *"AI marketplace per or kahin par jo bhi cards lagte hain · us per kya STL level show hone hain · plan + show karna hai"*

### 6.1 · Card Type · Product (GoSellr · Marketplace · AI Tool)

```
┌───────────────────────────────────────────┐
│  [Image]              [Product STL: L4 ✓] │ ← top-right corner
│                                           │
│  Product Title                            │
│  ⭐⭐⭐⭐½ (124)                            │
│  ₨ 2,450                                  │
│                                           │
│  ┌─ Trust breakdown ─────────────────┐   │
│  │ Product:  L4 STANDARD             │   │
│  │ Seller:   L6 HIGH                  │   │
│  │ Final EHB-STL: L4 (MIN-chain)     │   │
│  └────────────────────────────────────┘   │
│                                           │
│  [Add to Cart]                            │
└───────────────────────────────────────────┘
```

**Show:**
- Product STL (top-right · color-coded badge · gradient per L1-L10 ladder)
- Seller STL (separate badge OR inline trust breakdown box)
- **Final EHB-STL = MIN(productSTL · sellerSTL)** (per MIN-chain rule)

**Color coding (per `15-ui-system/STL-LADDER-COMPONENT.md`):**
- L1-L2: gray/blue (entry)
- L3-L4: green/teal (standard)
- L5-L6: purple/violet (advanced)
- L7-L8: pink/gold (premium)
- L9-L10: bronze/royal (elite · locked padlock if user's STL < tier)

### 6.2 · Card Type · Service Provider (doctor · lawyer · tutor · rider · etc.)

```
┌───────────────────────────────────────────┐
│  [Avatar]   Dr. Ali Khan                  │
│             [STL: L7 PRO 🏆]              │ ← prominent badge
│                                           │
│  Cardiologist · DHA Lahore                │
│  ⭐ 4.9 (87 reviews)                       │
│                                           │
│  ┌─ Trust ──────────────────────────┐    │
│  │ STL:        L7 PRO                │    │
│  │ CRB cert:   ✓ Cardiology · 2026   │    │
│  │ PSS:        L8 (verified ID)      │    │
│  │ Refill due: 2027-01-15            │    │
│  └───────────────────────────────────┘    │
│                                           │
│  [Book consultation]                       │
└───────────────────────────────────────────┘
```

**Show:**
- Provider STL (large badge · with name)
- CRB certification (subject + expiry · per CRB.md)
- PSS level (in expanded view)
- Refill due date (per CRB refill cycle)

### 6.3 · Card Type · Course / Lesson (Education)

```
┌───────────────────────────────────────────┐
│  [Cover]  Math · Class 5 · Ch 4           │
│                                           │
│  Fractions Explained                      │
│  Tutor: Salman Ahmad   [Tutor: L6]        │
│  Institution: ABC Academy [Inst: L7]      │
│                                           │
│  ┌─ Trust ──────────────────────────┐    │
│  │ Course STL:      L5 ADVANCED      │    │
│  │ Tutor STL:       L6 HIGH          │    │
│  │ Institution STL: L7 PRO           │    │
│  │ Final EHB-STL:   L5 (MIN-chain)   │    │
│  └───────────────────────────────────┘    │
│                                           │
│  60% complete · 5 chapters left           │
│  [Resume]                                  │
└───────────────────────────────────────────┘
```

**Show:**
- Course STL (the content's trust level)
- Tutor STL (who teaches it)
- Institution STL (where it's from · if institutional)
- Final EHB-STL (MIN of all 3)

### 6.4 · Card Type · Job Posting

```
┌───────────────────────────────────────────┐
│  Software Engineer                        │
│  TechCo Pakistan   [Employer: L6]         │
│  Karachi · Full-time                      │
│  ₨ 150K-250K/month                        │
│                                           │
│  ┌─ Requirements ──────────────────┐     │
│  │ Min STL required: L4 STANDARD    │     │
│  │ Min CRB:          L3 (any cert)  │     │
│  │ PSS:              L3 (verified)  │     │
│  └──────────────────────────────────┘     │
│                                           │
│  [Apply now] (if your STL ≥ L4)           │
└───────────────────────────────────────────┘
```

**Show:**
- Employer STL (company's trust level)
- Required STL/CRB/PSS for applicants (gate)
- "Apply now" disabled if applicant STL < required

### 6.5 · Card Type · AI Tool (in AI Marketplace)

```
┌───────────────────────────────────────────┐
│  🎯 Listing Quality Checker                │
│                                           │
│  AI scores your listing 0-100 + 3         │
│  suggestions to improve.                  │
│                                           │
│  ┌─ Access ────────────────────────┐     │
│  │ Min STL: L1 FREE                 │     │
│  │ Free tier: 3 uses/day            │     │
│  │ Paid (Pro+): unlimited           │     │
│  │ Source: GoSellr KB · L7 STL      │     │
│  └──────────────────────────────────┘     │
│                                           │
│  [Try now]                                 │
└───────────────────────────────────────────┘
```

**Show:**
- Required STL minimum (gate)
- Free tier quota
- Source STL (KB the AI tool draws from)
- Pricing tier required (Free / Lite / Pro / Pro+ / etc.)

### 6.6 · Card Type · Franchise Listing (apply / view)

```
┌───────────────────────────────────────────┐
│  🌐 Sub-Academy · Education               │
│  ABC Academy · Islamabad                  │
│                                           │
│  ┌─ Franchise STL ─────────────────┐     │
│  │ Owner STL:      L8 VIP            │     │
│  │ Faculty avg:    L6                 │     │
│  │ Compliance:     95/100             │     │
│  │ Operations:     90/100             │     │
│  │ Final Sub STL:  L6 (MIN-chain)    │     │
│  └──────────────────────────────────┘     │
│                                           │
│  Members: 12 tutors · 145 students        │
│  Revenue MTD: ₨ 8.4L                      │
│  [View dashboard]                          │
└───────────────────────────────────────────┘
```

**Show:**
- Owner STL
- Faculty average STL
- Compliance score
- Operations score
- Final Sub STL (MIN-chain · capped 80 per F.11)

### 6.7 · Card Type · User Profile

```
┌───────────────────────────────────────────┐
│  [Avatar]   Salman Ahmad                  │
│             @salman_a                      │
│                                           │
│  ┌─ My STL ─────────────────────────┐    │
│  │ Final EHB-STL: L4 STANDARD       │    │
│  │                                  │    │
│  │ PSS:     L4 (CNIC ✓ · address ✓) │    │
│  │ CRB:     L2 (1 cert)             │    │
│  │ DMO:     L8 (clean record)       │    │
│  │                                  │    │
│  │ [How to grow my STL?]            │    │
│  └───────────────────────────────────┘    │
│                                           │
│  Member since: Apr 2026                   │
│  Streak: 🔥 7 days                         │
│  Badges: 5 of 10                          │
└───────────────────────────────────────────┘
```

**Show:**
- Final EHB-STL (with badge color)
- 3 component breakdown (PSS · CRB · DMO levels)
- "How to grow my STL?" → AI Coach explanation

### 6.8 · STL Display Rules · UNIVERSAL (apply to ALL cards)

| Rule | Detail |
|---|---|
| **Always visible** | STL badge on every card · top-right corner default position |
| **Color gradient** | Per 10-level ladder gradients (L1 gray → L10 royal) · accessibility-AA contrast |
| **MIN-chain math** | Final EHB-STL displayed = MIN of all components shown |
| **Locked levels** | L9/L10 cards show padlock if user's STL < tier · click → upgrade path |
| **Refill warning** | If CRB refill due in <7 days → 🟡 amber pill on card |
| **Refill expired** | If CRB expired → 🔴 red border + "expired" pill |
| **Currently viewing user** | "★ YOU" badge if card represents current user |
| **AI tag overlay** | "AI verified" / "Human reviewed" badge on relevant cards |
| **Drill-in modal** | Click STL badge → modal shows full breakdown + how to improve |
| **Tooltip on hover** | "STL = System Trust Level · combines PSS + CRB + DMO" + link |

### 6.9 · STL Display in Different Themes
- **MS Fluent (public · students):** clean badges · subtle gradient
- **iOS Classic + Diamond (franchise):** plastic-coated · gloss + shimmer
- **Dark Glass (internal · DMO):** muted · technical detail emphasized

---

## 7. UI/UX INTEGRATION TOUCH POINTS

### 7.1 · Where AI shows up across UI
| Surface | AI Element | Status V1 |
|---|---|---|
| Home page hero | AI search bar (centerpiece) + voice button + suggestion chips | 🟢 V1 (per redesign spec) |
| All pages | Floating AI Widget bottom-right | 🟢 already exists (task #168) |
| Education learning page | Right panel · AI Teacher · 8 modes · streaming | 🟢 V1 (3-panel grid) |
| Student dashboard | 6 widgets (Progress · Weak Areas · Quiz · Streak · AI Quality · Reco) | 🟢 V1 |
| Education home | AI tip card ("Aaj ELI5 mode try karein") | 🟢 V1 |
| AI Marketplace | Conversational hero + 5 use-case rows | 🟡 EXISTS · polish |
| Tutor dashboard | AI co-pilot panel (lesson plan · grading · parent messages) | 🟢 V1 |
| Sub-Owner dashboard | AI daily briefing card | 🟡 V1.5 |
| DMO console | AI complaint pre-classifier + response drafter | 🟡 V1.5 |
| Founder dashboard | AI executive briefing + anomaly alerter | 🟡 V1.5 |
| GoSellr seller dashboard | AI listing optimizer | 🟡 V2 |
| Job posting form | AI cover letter / resume helper | 🟡 V2 |

### 7.2 · Theme integration
- Theme tokens locked in `apps/web/lib/dmo/theme.ts`
- AI Widget uses **MS Fluent** style by default (clean · modern · calm)
- Inside DMO/franchise pages → switches to iOS Classic + Diamond
- Inside admin → Dark Glass

---

## 8. DATABASE INTEGRATION PLAN

### 8.1 · Existing collections (reuse · per Phase 0 audit)
42 Mongo collections live · most relevant for V1 Education:
- `users` · `aimemory` · `aifeedback` · `aisubscription` · `crbexams` · `crbattempts` · `aiinvocations`

### 8.2 · NEW collections for V1 (per Production Blueprint §17)
- `progress` (per chapter · per subject · per student)
- `usernotes` (personal saved notes)
- `bookmarks` (saved items)

### 8.3 · STL display data flow
```
Card render request
   ↓
Fetch entity (product · provider · course · etc.)
   ↓
Fetch STL data (entity.stl + related entities for MIN-chain)
   ↓
Compute Final EHB-STL = MIN(all components)
   ↓
Render card with badge + breakdown box
   ↓
On click → drill-in modal with PSS/CRB/DMO breakdown + improvement tips
```

### 8.4 · STL fields per entity type
| Entity | STL fields stored |
|---|---|
| User | `stl` · `pss` · `crb` · `dmo` |
| Product | `productStl` · `sellerId` (lookup seller STL) |
| Course (KU) | `courseStl` · `tutorId` · `institutionId` |
| Service listing | `serviceStl` · `providerId` |
| Job posting | `employerStl` · `requiredStl` · `requiredCrb` · `requiredPss` |
| Franchise (Sub) | `subStl` (capped 80 first 12mo) · `ownerStl` · `facultyAvgStl` · `complianceScore` · `operationsScore` |
| AI Tool | `requiredStl` · `freeTierQuota` · `sourceStl` |

---

## 9. API INTEGRATION PLAN

### 9.1 · Existing APIs (reuse)
43 routes in `services/api/src/routes/`. Relevant for V1 Education:
- `/api/auth` · `/api/learn/ai` · `/api/learn/feedback` · `/api/crb/*` · `/api/stl/*`

### 9.2 · NEW V1 APIs (per Production Blueprint §18)
- `/api/progress` (GET · UPDATE per chapter)
- `/api/recommendations` (GET · per user)
- `/api/notes` (CRUD)
- `/api/bookmarks` (CRUD)

### 9.3 · STL display API
```
GET /api/cards/:type/:id
  Response: {
    card: <data>,
    stl: {
      final: 4,
      level: "L4 STANDARD",
      breakdown: {
        product: 4,
        seller: 6,
        course: null,
        institution: null
      },
      lockedTier: false,
      refillDue: null
    }
  }
```

### 9.4 · STL improvement API
```
GET /api/stl/improvement-path/:userId
  Response: {
    currentStl: 4,
    nextLevel: 5,
    pathToNext: [
      "Take CRB exam X (+1 CRB · +0.5 STL)",
      "Resolve open complaint (+0.5 DMO)",
      "Verify address (PSS L4 → L5)"
    ]
  }
```

---

## 10. BUILD SEQUENCE (Phase 1 → Phase 5)

### Phase 1 · V1 Education AI (NOW · 6 months · 12 sprints)
Per `EHB-EDUCATION-AI-V1-PRODUCTION-BLUEPRINT.md` §23:

| Sprint | Window | Deliverable |
|---|---|---|
| S0 | W1-2 | `pnpm install` · 3 devs onboarded · staging URL |
| S1 | W3-4 | Signup · profile · class/subject selection · STL display on subject cards |
| S2 | W5-6 | Book reader · multilingual UR/EN |
| S3 | W7-8 | AI Tutor 8 features · production prompts · STL on Tutor card |
| S4 | W9-10 | Quiz engine · adaptive · STL on Quiz cards |
| S5 | W11-12 | Memory + weak-area · STL Coach panel |
| S6 | W13-14 | Dashboard 6 widgets · STL display · gamification |
| S7 | W15-16 | Mobile responsive · NC-class adaptive |
| S8 | W17-18 | Recommendations · STL-aware ranking |
| S9 | W19-20 | Polish · accessibility · safety review |
| S10 | W21-22 | Alpha 30 users · DO production deploy |
| S11 | W23-24 | Beta 100 users · 5/5 KPI tracking |
| S12 | W25-26 | 30-day KPI hold · GA confirm |

### Phase 2 · Multi-Industry (Year 2)
1. Law (OLS) · Career AI (JPS) — both ride on existing AI Core + STL
2. Health · Business (GoSellr expansion) — Medical AI + Business AI activate

### Phase 3 · Regional (Year 3)
- UAE expansion · Arabic language
- KSA + UK pilots
- Insurance · Property · Travel · Logistics AI

### Phase 4 · Mobile + Voice + Edge (Year 4)
- Native mobile app · voice-first · Edge AI on-device

### Phase 5 · Planet-Scale (Year 5+)
- All 38 industries scaffolded
- Civilization governance (per F.24)
- Lifelong Memory Vault (per F.23)
- Self-Healing Infrastructure (per F.13)

---

## 11. WHAT TO BUILD FIRST (V1 Critical Path)

Per founder step-by-step direction:

### Step 1 · User Stories + User Flow + Mapping ✅ DONE
- File 2 of 3 captures all of this
- 12 personas · 30+ user stories · 7 end-to-end flows
- AI touch point matrix complete

### Step 2 · UI/UX work 🟡 IN-PROGRESS
- Redesign spec done (`_redesign-v1/00-REDESIGN-SPEC-LOCK-V1.md`)
- HTML prototype done (`_redesign-v1/01-PROTOTYPE-INDEX.html`)
- 4 V1 pages designed: Home · Education · Learning · Dashboard
- **Pending:** dev team build in `apps/web/` (Sprint S1-S6)

### Step 3 · Departments Integration ✅ MAPPED
- This file §1 covers all 17 departments
- V1 active: PSS · CRB · STL · DMO · AI Core · Onboarding
- All others: HOLD or V1.5/V2

### Step 4 · Design (visual production) 🟡 PENDING
- After Step 2 dev team builds → visual designer iterates polish
- Brand "EHB AI" · color tokens locked

### Step 5 · Franchise + GoSellr Integration 🟡 V2 (HOLD V1)
- This file §3 + §4 covers integration plan
- Code already exists · DON'T extend V1
- Activate post-Education 5/5 hold

### Step 6 · Other Industries (phase by phase) 🟡 PHASES 2-5
- Per §2 above · sequential activation
- 5/5 KPI hold gate before each new industry

### Step 7 · AI Marketplace Full Integration 🟡 V2
- This file §5 covers structure
- Code partially exists (per task #79 · #151)
- Activate post Education V1 GA

### Step 8 · STL Display on Cards ⭐ FOUNDER PRIORITY
- This file §6 covers ALL card types with display rules
- Implementation: Sprint S1 (subject cards) · S3 (tutor cards) · S4 (quiz cards) · S6 (dashboard)
- **Every card must show STL · per founder lock**

---

## 12. AUTO-CHECK PROTOCOL

### Before any task · Claude does this:
1. **Read File 1** (Master Data Index) — what data exists · where it lives
2. **Read File 2** (User Stories + Flows) — who uses it · how
3. **Read THIS File 3** (Integration Plan) — how it connects · STL display rules · phasing
4. **Identify gaps** — what data missing · ask founder
5. **Plan task** with all context loaded
6. **Execute**

### When founder gives a directive:
1. Map to one of: User Stories (File 2) · Departments (§1) · Industries (§2) · Franchise (§3) · GoSellr (§4) · AI Marketplace (§5) · STL Display (§6) · UI/UX (§7) · DB (§8) · API (§9)
2. Check if it's V1 active OR HOLD
3. If new ground · ask: "Yeh V1 me hai ya V2?"
4. Execute · update the relevant 3 master files

### Founder rule (locked):
> *"hmesha auto man data ko check krte hue agy plan karo · agr koi data missing ho · moj sa collect karo any time"*

---

## 13. COLLECTION OF MISSING DATA (founder · pending)

🔴 **5 critical (blocks execution):**
1. Capital RIGHT NOW (₨X / $X)
2. SECP company registered? (YES/NO/IN-PROGRESS)
3. GitHub repo pushed? (URL/LOCAL/DK)
4. `.env` real OpenAI API key? (YES/NO)
5. Junior dev salary offer? (₨80K/100K/120K)

🟡 **8 important (later):**
- Designated Successor (per F.24)
- 5 Pilot Sub-Tutor names (Islamabad/Rawalpindi)
- Ministry contacts (MOFEPT/PCTB/FBISE/HEC)
- JazzCash/Easypaisa merchant accounts status
- Corporate bank account details
- Investor status (friends&family / seed)
- Founder weekly hours commitment
- Daily decision SLA

---

*EHB AI · Integration Master Plan · File 3 of 3 · 2026-05-08 · author: Claude*
