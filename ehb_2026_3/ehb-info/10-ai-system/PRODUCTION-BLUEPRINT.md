# EHB Dev AI — Production System Blueprint

> **Status:** LOCKED v1.0 · 2026-05-04
> **Owner:** Founder + AI Lead + Backend Lead
> **Type:** Master execution blueprint (developer + founder ready)
> **Parent:** `EHB-DEV-AI-MASTER-PLAN.md`
> **Related:** `AI-ARCHITECTURE-PREMIUM.md` · `AI-LEVEL-SYSTEM.md` · `AI-MEMORY-SYSTEM.md` · `AI-AGENT-MODE.md`

---

## 🔒 Lock Statement

This document is the **single execution blueprint** for EHB Dev AI. Any change to:
- Architecture layers
- Module boundaries
- Access control gates
- Memory schema
- Agent/Robot mode rules
- Pricing tiers (L0–L10)
- Data collection schemas

…must update this file **and** the corresponding canonical doc in `10-ai-system/` simultaneously. See `15-ui-system/UIUX-AUTO-SAVE-PROTOCOL.md` (same protocol applies for AI).

---

## 🏗 CORE PRINCIPLES (LOCKED)

| # | Principle | Enforcement |
|---|-----------|-------------|
| 1 | One AI Core, no duplication | All routes go through `services/ai-core/router.js` |
| 2 | Modules are pure functions | No module owns memory, STL gate, or LLM calls — they receive context, return structured response |
| 3 | STL ≠ AI Level | Two independent gates checked on every call |
| 4 | Multi-AI cross-industry | Response Boxes show source/service/STL/type for every reply |
| 5 | Context-aware + explainable + action-driven | Every response carries memory ref, source ref, and (if agent) action plan |

---

# 1️⃣ FULL ARCHITECTURE

## 1.1 High-level layered view

```
┌──────────────────────────────────────────────────────────────┐
│                       USER (Web / Mobile)                     │
└────────────┬──────────────────────────────────────┬──────────┘
             │                                      │
   ┌─────────▼─────────┐                ┌───────────▼─────────┐
   │   Next.js 14 Web   │                │  Mobile (Expo) v2  │
   │  (apps/web :3000)  │                │   (Phase 4)        │
   └─────────┬─────────┘                └───────────┬─────────┘
             │                                      │
             └──────────────────┬───────────────────┘
                                │ HTTPS + JWT
                                ▼
   ┌──────────────────────────────────────────────────────────┐
   │              EXPRESS API (services/api :5000)            │
   │  ┌────────────────────────────────────────────────────┐  │
   │  │  Auth · Wallet · DMO · Franchise · GoSellr · JPS   │  │
   │  │  AI Subscription · Quota · Access Control          │  │
   │  └─────────────────────┬──────────────────────────────┘  │
   │                        │ internal call (HTTP or queue)    │
   └────────────────────────┼─────────────────────────────────┘
                            ▼
   ┌──────────────────────────────────────────────────────────┐
   │            AI CORE SERVICE (services/ai-core)            │
   │           (express :8080 — CommonJS, OpenAI SDK)         │
   │                                                           │
   │  ┌─────────────────────────────────────────────────────┐ │
   │  │  router → context → memory → stl-check → module    │ │
   │  │           → llm → boxes → response                 │ │
   │  └─────────────────────────────────────────────────────┘ │
   │                                                           │
   │  ┌─────── AI MODULES (pure functions) ────────────────┐  │
   │  │  WMS · OLS · HPS · JPS · GSM · FRX                 │  │
   │  └────────────────────────────────────────────────────┘  │
   └──────────────────┬───────────────────────────────────────┘
                      │
       ┌──────────────┼──────────────────┬─────────────┐
       ▼              ▼                  ▼             ▼
   ┌──────┐     ┌──────────┐      ┌──────────┐   ┌──────────┐
   │ Mongo│     │  Redis   │      │  OpenAI  │   │ Polkadot │
   │ :27017│    │ (memory  │      │  GPT-4 / │   │ (hashing │
   │       │    │ + queue) │      │  4o-mini)│   │  certs)  │
   └──────┘     └──────────┘      └──────────┘   └──────────┘
```

## 1.2 Service map

| Service | Path | Port | Runtime | Role |
|---------|------|------|---------|------|
| `web` | `apps/web` | 3000 | Next.js 14 + TS | Frontend SSR + RSC |
| `api` | `services/api` | 5000 | Node 20 ESM + Express + Mongoose | Domain API (auth, wallet, DMO, etc.) |
| `ai-core` | `services/ai-core` | 8080 | Node 20 CJS + Express + OpenAI | All AI calls |
| `ai-modules` | `services/ai-modules` | (lib) | required by ai-core | Pure module logic |
| `mongo` | infra | 27017 | MongoDB 7 | Persistent store |
| `redis` | infra | 6379 | Redis 7 | Memory cache + BullMQ queue |
| `worker` | `services/worker` | — | BullMQ consumer | Async jobs (agent runs, refunds, certs) |

## 1.3 Folder layout (current + planned)

```
ehb_2026_3/
├── apps/
│   ├── web/                      # Next.js 14
│   │   ├── app/
│   │   │   ├── dev-ai/           # EHB Dev AI landing
│   │   │   ├── ai-marketplace/   # Module entry + service detail
│   │   │   ├── ai-subscription/  # 11-tier plans
│   │   │   ├── learn/            # Education AI 2-col reader
│   │   │   └── admin/ai-quality/ # Mini quality dashboard
│   │   ├── components/
│   │   │   ├── ai/               # Widget, smart-boxes, voice, plan-picker
│   │   │   └── home/             # Section 7.5 EhbDevAiCard, etc.
│   │   └── lib/
│   │       └── data/             # Plans, modules, industry-risk, access-matrix
│   └── mobile/                   # Phase 4 (Expo)
├── services/
│   ├── api/                      # Domain API
│   │   └── src/
│   │       ├── models/           # User, AiSubscription, AiMemory, AiFeedback, …
│   │       ├── services/         # Business logic
│   │       ├── routes/           # REST endpoints
│   │       └── middleware/       # auth, aiAccessControl, quotaGuard
│   ├── ai-core/                  # AI orchestration
│   │   ├── router.js             # entry — picks module + mode
│   │   ├── context.js            # builds full context object
│   │   ├── memory.js             # Redis ↔ Mongo ↔ in-memory
│   │   ├── stl-check.js          # STL gate
│   │   ├── learning.js           # micro-learning + RAG
│   │   ├── agentEngine.js        # plan + execute multi-step
│   │   └── tools/                # 7 agent tools
│   ├── ai-modules/               # Pure module logic
│   │   ├── _shared.js            # buildResponse, hybrid LLM router
│   │   ├── lawyer.js  · diagnosis.js · tutor.js
│   │   ├── resume.js  · business.js  · franchise.js
│   └── worker/                   # Phase 3 — async jobs
└── ehb-info/
    └── 10-ai-system/             # Canonical specs (THIS FILE LIVES HERE)
```

## 1.4 Future microservice split (Phase 4+)

| When | Split | Why |
|------|-------|-----|
| 50K daily AI calls | `ai-core` already separate (today) | LLM cost isolation |
| 100K daily | Split `ai-modules` into 6 services (one per industry) | Independent scaling |
| 500K daily | Split `agent-engine` → its own service + dedicated worker pool | Long-running jobs |
| 1M+ daily | Region replicas (PK, AE, EU, US) with edge memory | Latency |

---

# 2️⃣ AI SYSTEM DESIGN

## 2.1 AI Core flow (single canonical request path)

```
USER REQUEST
    │
    ▼
┌──────────────┐
│  router.js   │  POST /ai/route
└──────┬───────┘
       │ infers module + mode from intent
       ▼
┌──────────────┐
│  context.js  │  builds:
└──────┬───────┘  { user, stl, aiLevel, industry, history, quota }
       ▼
┌──────────────┐
│  memory.js   │  loads last 10 turns (Redis → Mongo → empty)
└──────┬───────┘
       ▼
┌──────────────┐
│ stl-check.js │  checks STL ≥ required for module + AI Level ≥ tier
└──────┬───────┘
       │ pass
       ▼
┌────────────────────┐
│  pick mode:        │
│  assistant/agent/  │
│  robot             │
└──────┬─────────────┘
       │
       ├─── assistant ───▶ module.handle(ctx) ──▶ LLM ──▶ response
       │
       ├─── agent     ───▶ agentEngine.planTask(ctx)
       │                   ├─ generate plan (steps[])
       │                   ├─ for each step → call tool
       │                   └─ return final result + plan trace
       │
       └─── robot     ───▶ schedule cron job (BullMQ)
                           └─ runs in background, posts updates
       ▼
┌──────────────┐
│ buildResponse│  attaches Multi-AI Boxes (source/service/STL/type)
└──────┬───────┘
       ▼
┌──────────────┐
│  memory.save │  appends turn to Redis + queues Mongo write
└──────┬───────┘
       ▼
   RESPONSE → user (with boxes + actions)
```

## 2.2 Module interaction rules

| Rule | Why |
|------|-----|
| Modules are pure functions: `(ctx) → response` | Easy to test, swap, parallelize |
| Modules NEVER call LLM directly — they call `_shared.callLLM(prompt, opts)` | Hybrid routing (GPT-4 / GPT-4o-mini), retries, cost tracking |
| Modules NEVER touch memory directly — they read `ctx.history` | Single source of truth |
| Cross-module calls forbidden — orchestration only via `agentEngine` | Prevents circular deps |
| Each module exports: `handle`, `prompts`, `requiredStl`, `requiredAiLevel`, `industry` | Discoverable + introspectable |

## 2.3 Prompt system

```
┌──────────────────────────────────────────────────┐
│ SYSTEM PROMPT (per module — locked in module.js)│
│                                                  │
│  Role + voice + safety rules + output schema     │
│  + industry-specific guardrails (37 industries)  │
└──────────────────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────────┐
│ CONTEXT INJECT (built by context.js)             │
│                                                  │
│  - User profile (city, language, STL, AI level)  │
│  - Last 10 turns (memory)                        │
│  - Industry risk class (high/medium/low)         │
│  - Country config (PK / AE / SA …)               │
└──────────────────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────────┐
│ USER MESSAGE (sanitized)                         │
└──────────────────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────────┐
│ HYBRID LLM ROUTER (_shared.callLLM)              │
│                                                  │
│  WMS / OLS / FIN  → GPT-4   (high-stakes)        │
│  HPS / JPS / GSM / FRX  → GPT-4o-mini (volume)   │
│                                                  │
│  Retry: 2 attempts, exponential backoff          │
│  Fallback: degrade to next-cheaper model         │
└──────────────────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────────┐
│ RESPONSE PARSE                                   │
│  - extract structured JSON                       │
│  - attach source citations                       │
│  - generate Multi-AI boxes                       │
└──────────────────────────────────────────────────┘
```

## 2.4 Memory system (3-layer fallback)

| Layer | Tech | TTL | Use |
|-------|------|-----|-----|
| L1 — Hot | Redis hash `mem:{userId}:{module}` | 24h sliding | Last 10 turns for fast re-prompt |
| L2 — Warm | Mongo `AiMemory` collection | 30 days (default) → 180 days (Pro+) | Cross-session continuity |
| L3 — Cold | In-process LRU map | Per-request | Sandbox / Redis down fallback |

**Schema (Mongo):**
```js
AiMemory {
  userId: ObjectId,
  module: String,            // "wms" | "ols" | …
  turns: [{ role, content, ts, tokens, model }],
  summary: String,           // rolling summary > 30 turns
  retentionDays: Number,     // 30 / 90 / 180 by tier
  lastAccess: Date,
  off: Boolean               // user toggled "memory off"
}
```

**Eviction:**
- Redis → on TTL expiry, Mongo write triggered (BullMQ job)
- Mongo → daily cron compacts > retention window into summary
- User "Memory Off" → skips both Redis and Mongo writes

## 2.5 Agent Mode flow (L7+)

```
USER: "Find me 3 OLS lawyers in Lahore for FBR notice, schedule call for tomorrow 4pm"
    │
    ▼
agentEngine.planTask(ctx)
    │
    ├─ LLM generates plan:
    │   1. searchCandidates({ module: "ols", city: "Lahore", spec: "tax" })
    │   2. rankCandidates({ stlMin: 6, ratingMin: 4.0 })
    │   3. shortlist({ top: 3 })
    │   4. extractSkills({ ids: [...] })
    │   5. notifyCandidates({ time: "tomorrow 4pm" })
    │
    ▼
agentEngine.runAgent(plan)
    │
    ├─ for each step:
    │   ├─ call tool from /tools/{name}.js
    │   ├─ if tool returns error → 1 retry → escalate to user
    │   └─ append step result to trace
    │
    ▼
return {
  result: "3 lawyers shortlisted, 2 confirmed for tomorrow 4pm",
  plan: [...],
  trace: [...],
  cost: 0.42 USD
}
```

## 2.6 Robot Mode rules (L9+)

| Rule | Detail |
|------|--------|
| Trigger | User schedules a recurring job ("daily at 9am brief me on overnight orders") |
| Execution | BullMQ delayed job → at trigger → runs agent flow → posts result to user inbox + WhatsApp |
| Limits | Max 100 concurrent robot jobs per user (L10), 10 (L9) |
| Stop | User can pause/cancel from `/dashboard/robots` anytime |
| Audit | Every robot run logged → AiAgentRun collection |

---

# 3️⃣ MULTI-AI LOGIC

## 3.1 Cross-industry response composition

```
USER: "I have a stomach pain and I'm worried about my business deadline tomorrow"
    │
    ▼
context.js → detects 2 intents:
    ├─ health (WMS, primary)
    └─ business (GSM, secondary)
    ▼
router → calls WMS (primary) with cross-ref hint
    │
    ▼
WMS handles primary + appends "see also: GSM stress management"
    │
    ▼
Multi-AI Box assembly:
    ┌──────────────────────────────────────┐
    │ Source · WHO 2024 + APA stress lib   │ ← WMS source
    │ Service · WMS Diagnosis (primary)    │
    │ + GSM Business (secondary)           │
    │ STL · L8 verified                    │
    │ Type · Hybrid · GPT-4 + GPT-4o-mini  │
    └──────────────────────────────────────┘
```

## 3.2 Response Box generation rules

Every AI response auto-generates 4 chips:

| Chip | Computed from | Example |
|------|---------------|---------|
| **Source** | LLM citations + RAG knowledge base hash | "WHO 2024", "FBR Income Tax Ordinance §149" |
| **Service** | Primary module + secondary modules | "WMS Diagnosis (+GSM)" |
| **STL** | User's current STL OR module's required STL (whichever is the gate) | "L8 verified" |
| **Type** | Cost-class of LLM used + risk classification | "High-risk · GPT-4" or "Standard · GPT-4o-mini" |

**Implementation:** `services/ai-modules/_shared.js → buildResponse(rawText, ctx, modelUsed)`

## 3.3 STL trust calculation (canonical formula)

```
PSS_points = (PSS_level / 10) × 40       // 0–40
CRB_points = (CRB_level / 10) × 40       // 0–40
DMO_points = (DMO_level / 10) × 40       // 0–40

Score = PSS + CRB + DMO                  // 0–120

Final_STL = MIN(Score / 1.2, lowest_component + 1)   // 0–100
```

**MIN-chain rule (when AI cites a service/seller):**
```
shown_STL = MIN(user_STL, product_STL, seller_STL, company_STL)
```

This is enforced by `services/api/src/services/stlService.js` — protected by 58 gold-master tests. **Never modify without regenerating tests.**

## 3.4 Data Type decision matrix

| Industry risk | LLM | Source verification | Type label |
|---------------|-----|---------------------|------------|
| **High** (6 industries: WMS, OLS, FIN, agriculture-veterinary, mental-health, child-edu) | GPT-4 | Mandatory citation from approved KB | "High-risk · GPT-4 · Verified" |
| **Medium** (13 industries) | GPT-4o-mini | Optional citation | "Standard · GPT-4o-mini · AI" |
| **Low** (12 industries) | GPT-4o-mini | None required | "Standard · GPT-4o-mini · AI" |
| **Hybrid** (cross-industry) | Best-of-both | All primary citations | "Hybrid · GPT-4 + 4o-mini" |

Source: `apps/web/lib/data/industry-risk.ts` (37-industry classification, locked).

---

# 4️⃣ EDUCATION AI SYSTEM

## 4.1 Learning flow (per session)

```
USER picks book → /learn/[book]
    │
    ▼
2-COLUMN UI loads:
    ├─ LEFT: book reader (page-by-page, scroll position saved)
    └─ RIGHT: AI panel (collapsible, 4 tools)
        ├─ 📝 Summary
        ├─ 💡 Explain (selected text)
        ├─ ❓ Quiz (5 Qs)
        └─ 📊 Evaluate (after quiz)
        + 2 WOW buttons:
        ├─ 🧒 ELI5 (Explain like 10)
        └─ ⚡ 2-min Crash Course
    │
    ▼
USER reads page 12 → highlights paragraph → clicks "Explain"
    │
    ▼
HPS module:
    ├─ context: { book, page: 12, highlight, prior_quiz_scores }
    ├─ prompt: structured (no repetition · markdown · max 200w)
    ├─ LLM: GPT-4o-mini (medium risk)
    └─ response: ELI explanation + linked concept refs
    │
    ▼
LearningSession upserted:
    ├─ pages_read += 1
    ├─ explain_count += 1
    └─ time_on_page += elapsed
    │
    ▼
USER clicks 👍 / 👎 (FeedbackBar)
    └─ AiFeedback inserted (used by /admin/ai-quality)
```

## 4.2 Quiz system

```
USER clicks "Quiz" → tutor.generateQuiz(book, lastReadPages)
    │
    ▼
GPT-4o-mini returns 5 MCQs:
    ├─ 1 easy
    ├─ 3 medium
    └─ 1 hard (linked to weak-area if known)
    │
    ▼
USER answers → tutor.evaluate(answers)
    │
    ├─ score (0–100)
    ├─ explanations (right + wrong)
    └─ weak_topics: [String]   ← extracted from wrong answers
    │
    ▼
QuizResult saved:
    ├─ score, weak_topics, time_taken
    └─ updates LearningSession.weakAreas (deduped union)
```

## 4.3 Weak-area detection

```
Every quiz → updates LearningSession.weakAreas (max 20 topics, FIFO)

When USER opens dashboard → `/learn/dashboard`:
    ├─ Top 3 weak topics highlighted with "Practice now" CTA
    ├─ "Practice now" → tutor.generateQuiz({ topics: weakAreas[0..2], n: 10 })
    └─ If score ≥ 80 → topic removed from weakAreas
```

## 4.4 Progress tracking

| Metric | Calculation | Stored |
|--------|-------------|--------|
| Reading completion % | pages_read / total_pages × 100 | LearningSession |
| Avg quiz score | mean of last 10 QuizResult.score | computed on read |
| Weak areas | from quiz wrong answers, capped 20 | LearningSession |
| Study streak (days) | consecutive days with ≥ 5 min activity | LearningSession |
| Mastery level (per topic) | 0–4 stars based on quiz consistency | LearningSession.topicMastery |

## 4.5 AI teaching logic (anti-repetition)

Per `services/ai-modules/tutor.js`:

```
RULES (locked in system prompt):
1. Never repeat phrasing across consecutive responses (track via context.history)
2. Vary structure: numbered list / paragraph / analogy / example
3. Always end with "Want me to: [a] make this simpler [b] make a quiz [c] move on"
4. ELI5 mode: max 4 sentences, use everyday analogies (cricket, food, family)
5. Crash Course mode: exactly 2 minutes when read aloud (~250 words)
6. Cite source when fact-claiming (book name + page)
```

---

# 5️⃣ USER FLOW

## 5.1 New user onboarding (0 → first AI call)

```
LANDING /
    ↓ (clicks Sign up)
REGISTER (email + password — 30 sec)
    ↓
PSS step 1 (CNIC + selfie liveness — 2 min)
    ↓
STL = L3 unlocked → AI Level = L0 (free)
    ↓
HOME redirect → see Section 7.5 EHB Dev AI card
    ↓
CLICK card → /dev-ai landing page
    ↓
Hero ask box → user types question → submit → /ai-marketplace?q=…
    ↓
First AI call (free L0 quota: 3/day across all modules)
    ↓
Response with Multi-AI Box (educates user about transparency)
    ↓
Smart Box pops up (after-action): "Want to try Education AI free?"
```

## 5.2 AI usage journey (logged-in user)

```
ANY page → bottom-right widget visible
    ↓ (click)
AI Widget opens with:
    ├─ "Ask anything…" input
    ├─ Voice mic
    ├─ Last 5 conversations (memory tabs)
    └─ Module shortcuts (6 chips)
    ↓
User picks module OR free-ask (router infers)
    ↓
Memory loaded → context built → response streamed back
    ↓
Response + Multi-AI Boxes + 👍/👎 + "Continue" button
    ↓
On 👎 → quick reason picker (4 options) → AiFeedback saved
```

## 5.3 Learning journey (Education AI)

```
HOME → click "Learn" in nav OR /learn from any page
    ↓
/learn — book catalog (free + premium tier)
    ↓
USER picks "Class 9 Physics" (free)
    ↓
/learn/[book] — 2-col reader opens at last position
    ↓
USER reads → uses AI tools (summary, explain, quiz)
    ↓
After 5 quizzes → /learn/dashboard accessible
    ↓
Dashboard shows: streak, mastery per topic, weak areas, recommended next book
    ↓
"Recommended" uses RAG over user's reading history + quiz patterns
```

## 5.4 Upgrade journey (free → paid)

```
Trigger 1: Quota hit (3/day used)
    └─ Modal: "You hit today's free quota. Upgrade for 50/day?"
       └─ Routes to /ai-subscription
Trigger 2: Module locked (e.g., L0 user tries Agent Mode)
    └─ Inline lock overlay: "Agent Mode unlocks at L7 ($50/mo)"
       └─ "Try free 15-day L10 trial?" CTA
Trigger 3: 7-day milestone with engaged user
    └─ Email + in-app: "You used AI 21 times this week. Upgrade?"

/ai-subscription page:
    ├─ 11 plans displayed (L0 free → L10 $1000)
    ├─ Each shows: price · daily quota · features · STL boost
    ├─ Pay with: Stripe / JazzCash / EHBGC tokens
    └─ Checkout → AiSubscription updated → instant unlock
```

---

# 6️⃣ ACCESS CONTROL SYSTEM

## 6.1 4-Gate access matrix

Every AI call passes through 4 gates in `services/api/src/middleware/aiAccessControl.js`:

```
Gate 1: AUTH       → JWT valid? user exists?
Gate 2: AI LEVEL   → user's tier ≥ required for this module/mode?
Gate 3: STL        → user's STL ≥ required for this industry-risk?
Gate 4: QUOTA      → today's usage < tier daily cap?
+ Optional: INDUSTRY FILTER (PK/halal/age) for sensitive content
```

## 6.2 11-tier AI Level system

| Tier | Price/mo | Daily quota | Modules | Modes | Memory |
|------|----------|-------------|---------|-------|--------|
| L0 | Free | 3 | All 6 (read-only) | Assistant | 24h |
| L1 | $5 | 10 | All 6 | Assistant | 7d |
| L2 | $10 | 25 | All 6 | Assistant | 14d |
| L3 | $20 | 50 | All 6 | Assistant | 30d |
| L4 | $35 | 100 | All 6 + voice | Assistant | 30d |
| L5 | $50 | 200 | All 6 + voice + RAG | Assistant | 30d |
| L6 | $75 | 400 | All 6 + custom prompts | Assistant | 60d |
| L7 | $100 | 800 | All 6 + Agent Mode | Assistant + Agent | 90d |
| L8 | $250 | 2000 | All 6 + priority queue | Assistant + Agent | 90d |
| L9 | $500 | 5000 | All 6 + Robot Mode | Assistant + Agent + Robot | 180d |
| L10 | $1000 | Unlimited | All 6 + custom KB upload | All + dedicated support | 180d |

15-day free L10 trial available once per user.

## 6.3 STL requirement per industry

| Industry risk | Min user STL to invoke |
|---------------|-----------------------|
| Low (12 industries) | L1 |
| Medium (13 industries) | L3 |
| High (6 industries — WMS, OLS, FIN, etc.) | L5 |
| Critical actions (signing legal doc via AI, prescribing meds) | L8 + verified CRB |

## 6.4 Quota system (Redis-backed)

```
Key: quota:{userId}:{YYYY-MM-DD}
Value: { count: int, last_reset: ts }

On every AI call:
1. INCR key
2. EXPIRE 86400 (24h)
3. If count > tier_limit → 429 + upgrade nudge
4. End of day → cron resets nothing (TTL handles it)
```

## 6.5 Industry restrictions

| Filter | Rule |
|--------|------|
| Halal filter | Removes alcohol, gambling, dating content (PK/SA users default ON) |
| Age filter | < 18 → no FIN trading advice, no OLS adult cases, no JPS late-night job postings |
| Geo lock | High-risk legal advice scoped to user's country (PK/AE/SA) |
| Language safety | Profanity filter on user input + response |

---

# 7️⃣ DATA SYSTEM

## 7.1 Core MongoDB collections

| Collection | Purpose | Key fields | Indexes |
|------------|---------|------------|---------|
| `users` | Identity + STL components | email, pss_level, crb_level, dmo_level, stl_score | email (uniq), stl_score |
| `ai_subscriptions` | Active tier + history | userId, tier, startsAt, endsAt, status, paymentMethod | userId (uniq active) |
| `ai_memory` | Per-module conversation history | userId, module, turns, summary, off | userId+module (compound) |
| `ai_feedback` | 👍 / 👎 + reasons | userId, module, responseId, vote, reason, ts | module+vote+ts |
| `ai_logs` | Every call (audit + cost) | userId, module, model, tokens_in/out, cost, latency, status | userId+ts, ts (TTL 90d for free) |
| `ai_agent_runs` | Agent mode trace | userId, plan, trace, cost, status, result | userId+ts |
| `learning_sessions` | Per book | userId, bookId, pagesRead, quizScores[], weakAreas[], streak | userId+bookId |
| `quiz_results` | Per quiz | userId, bookId, score, weakTopics, time | userId+bookId+ts |
| `referral_clicks` | WhatsApp invite tracking | inviterId, code, clickedAt, convertedAt | code, inviterId |

## 7.2 Relationship diagram

```
users (1) ──── (1) ai_subscriptions
   │
   │ (1)
   ├──── (N) ai_memory       (one per module)
   ├──── (N) ai_feedback     (one per response)
   ├──── (N) ai_logs         (every call)
   ├──── (N) ai_agent_runs   (agent invocations)
   ├──── (N) learning_sessions  (one per book)
   │           └──── (N) quiz_results
   └──── (N) referral_clicks (sent + received)
```

## 7.3 Scaling approach

| Daily AI calls | Strategy |
|----------------|----------|
| 0 – 10K | Single Mongo + single Redis (current) |
| 10K – 100K | Mongo replica set (3 nodes) + Redis Sentinel |
| 100K – 1M | Mongo sharding by userId · Redis Cluster · move ai_logs to ClickHouse for analytics |
| 1M+ | Region replicas (PK, AE, EU) · edge memory in CloudFlare KV · LLM cost-cap autoscaling |

**Hot vs cold:**
- Hot (Redis): last 24h memory, today's quota counter
- Warm (Mongo primary): 30-day memory, sub status, learning sessions
- Cold (Mongo secondary + analytics warehouse): ai_logs > 30d, agent_runs > 90d

---

# 8️⃣ QUALITY SYSTEM

## 8.1 Feedback loop

```
USER sees AI response → 👍 or 👎 in FeedbackBar
    ↓
👎 → reason picker:
    ├─ "Wrong info"
    ├─ "Not helpful"
    ├─ "Too long / too short"
    └─ "Other (free text)"
    ↓
AiFeedback saved → /admin/ai-quality dashboard reflects in real time
    ↓
Daily cron computes per-module:
    ├─ thumbs_up_rate (target ≥ 75%)
    ├─ avg_response_length
    ├─ top reason categories
    └─ flagged responses (response_id list)
    ↓
If module's 7-day rate < 70% → auto-alert founder + AI lead
    ↓
Prompt iteration cycle (see 8.3)
```

## 8.2 Improvement cycle (weekly)

```
MONDAY 9am — Auto report:
    ├─ Per-module 👍/👎 stats (last 7d)
    ├─ Top 20 flagged responses (with full context)
    ├─ Cost per module
    └─ Latency p50/p95
    ↓
AI Lead reviews → picks 3 worst-performing prompts
    ↓
Iterates in `services/ai-modules/{module}.js`:
    ├─ Tightens system prompt
    ├─ Adds 2-3 examples (few-shot)
    └─ Updates anti-repetition rules
    ↓
Pushes to staging → A/B test for 24h on 10% traffic
    ↓
If new prompt 👍 rate ≥ old + 5% → promote to 100%
    ↓
Update version in module file: `// PROMPT v3 — 2026-05-04`
```

## 8.3 Prompt optimization rules

| Rule | Why |
|------|-----|
| Every prompt change versioned in code comment | Rollback-able |
| Few-shot examples ≤ 3 (cost) | Token efficiency |
| Output schema enforced via JSON mode when possible | Parse-safe |
| Fall-back instruction: "If unsure, say so + suggest next step" | Prevents hallucination |
| Anti-repetition tracker: passes last 3 user-facing responses to LLM | UX quality |
| Industry-risk-aware: high-risk → "If life-threatening, call emergency immediately" | Safety |

---

# 9️⃣ GROWTH + REFERRAL SYSTEM

## 9.1 WhatsApp invite system

```
USER opens any quiz result OR /learn/dashboard
    ↓
Sees "Invite friends" button (top-right or after score ≥ 70)
    ↓
Click → modal opens with:
    ├─ Pre-written message (Roman Urdu + English)
    ├─ Personal referral code (auto-generated)
    └─ 3 share options:
        ├─ WhatsApp (deep link wa.me/?text=…)
        ├─ Copy link
        └─ Native share API (mobile)
    ↓
Friend clicks link → /?ref={code} → ReferralClick tracked
    ↓
Friend signs up → ReferralClick.convertedAt set
    ↓
After 3 conversions → inviter gets reward (see 9.2)
```

## 9.2 Referral rewards

| Milestone | Reward to inviter | Reward to invitee |
|-----------|-------------------|-------------------|
| 1 conversion | +10 free AI quota (one-time) | +5 free AI quota |
| 3 conversions | **30 days of L3 AI (free)** | +5 free AI quota |
| 10 conversions | 30 days L5 + 100 EHBGC tokens | +5 free AI quota |
| 25 conversions | 90 days L7 + Founder badge | +5 free AI quota |
| 100 conversions | 1 year L10 + AGE invite | +5 free AI quota |

## 9.3 Viral loop logic

```
TRIGGERED moment (high-emotion):
    1. Quiz score ≥ 80 → "Share your win!"
    2. AI gave a great answer → 👍 click → "Help a friend get this?"
    3. Streak ≥ 7 days → "Bring 3 friends, unlock L3 free for a month"
    4. After successful CV download (JPS) → "Share CV maker?"
    5. After business plan generation (GSM) → "Help a friend's business?"
    ↓
Each trigger has its own message template + tracking source
    ↓
Top-of-funnel measured per trigger → optimize message of worst performer
```

## 9.4 Funnel metrics (locked KPIs)

| Stage | Target | Measure |
|-------|--------|---------|
| Signup → first AI call | ≥ 70% in 24h | Onboarding quality |
| First AI call → 👍 vote | ≥ 60% | Initial value |
| Day 1 → Day 7 retention | ≥ 35% | Stickiness |
| Day 7 → Day 30 retention | ≥ 20% | Habit formation |
| Free → paid conversion | ≥ 5% by day 30 | Revenue |
| Paid retention (mo 1 → 3) | ≥ 70% | Product-market fit |
| Referrals per active user (90d) | ≥ 1.0 | Viral coefficient |

---

# 🔟 ROADMAP (PHASES)

## Phase 1 — Core + Education AI ✅ DONE (2026-04 to 2026-05)

- [x] AI Core (router, context, memory, stl-check, learning)
- [x] 6 modules (WMS, OLS, HPS, JPS, GSM, FRX)
- [x] AI widget + Smart Boxes + Multi-AI Boxes
- [x] Education AI (book reader + 4 tools + ELI5 + Crash Course)
- [x] STL ≠ AI Level lock + 11-tier subscription
- [x] Memory upgrade (Redis + Mongo, 30/180-day)
- [x] Agent Mode (engine + 7 tools + L7+ gate)
- [x] Hybrid LLM router (GPT-4 / GPT-4o-mini)
- [x] Industry risk classification (37 industries)
- [x] Voice AI (Web Speech API)
- [x] Demo data seed (50 users · 50 services · 15 AI tools)

## Phase 2 — AI polish + feedback ✅ DONE (2026-05)

- [x] Anti-repetition prompts (tutor v2.0)
- [x] 👍/👎 micro-feedback system (AiFeedback model + endpoint)
- [x] Mini AI Quality Dashboard (`/admin/ai-quality`)
- [x] WhatsApp invite + referral seed (3-conversion = L3 30d)
- [x] EHB Dev AI banner (Section 2.5) on home
- [x] EHB Dev AI card (Section 7.5) + dedicated `/dev-ai` page

## Phase 3 — Growth + Founder dashboard 🚧 NEXT (2026-05 to 2026-07)

**Triggers:** 50+ daily active users.

- [ ] Founder Control Panel (`/founder`) — KPIs, revenue, top users, prompt-version dashboard
- [ ] Growth Engine — campaign builder, A/B test framework
- [ ] Daily founder brief (auto-generated 9am) — overnight orders, complaints, AI quality dip alerts
- [ ] Email + WhatsApp onboarding sequences (5 touchpoints)
- [ ] Power-user portal (`/power`) — bulk export, custom KB upload (L10)
- [ ] Public AI changelog (`/changelog`) — every prompt version + reason
- [ ] Beta program portal (`/beta`) — invite-only feature flags

## Phase 4 — Automation + scaling 🚧 IN PROGRESS (2026-05 to 2026-10)

**Triggers:** 1K+ daily active users OR 10K daily AI calls.

- [x] **BullMQ worker service** — `services/worker/` with 4 queues (agent-runs, kb-index, daily-brief, refunds) + 9am cron scheduler
- [x] **KB ingestion pipeline** — `/api/kb/*` upload → enqueue → extract → chunk → embed (stub) → store; semantic search endpoint
- [x] **Analytics aggregations** — `/api/analytics/*` for DAU, MRR, AI calls, retention, top modules, cost
- [x] **Mobile app v1 (Expo)** — `apps/mobile/` skeleton with hero · 6 modules · chat · voice TTS · haptics
- [x] **Production Dockerfiles** — multi-stage builds for api · ai-core · worker · web
- [x] **Mongo replica set + Redis Sentinel** — `docker-compose.prod.yml` with 3-node Mongo rs0 + Redis master/replica/sentinel HA
- [x] **Auto-scale infra (Fly.io)** — `fly.{api,ai-core,worker,web}.toml` per service with auto-start, regional fallbacks, resource limits
- [x] **CI/CD pipeline** — `.github/workflows/deploy.yml` parallel per-service deploys with paths-filter, Slack notify
- [x] **Microservice split — all 6 modules** — `services/ai-modules/{wms,ols,hps,jps,gsm,frx}/` standalone HTTP services on ports 9101–9106 (each with `server.js` + `Dockerfile` + `/health` + `/info` + `/handle`)
- [x] **AI Core ↔ microservice forwarder** — `services/ai-core/moduleForwarder.js` + router integration · feature-flagged via `AI_MODULES_REMOTE` (1=all, or csv `wms,ols`) · soft-fallback to in-process on failure
- [x] **ClickHouse for ai_logs** — schema (`infra/clickhouse/init.sql`) + buffered client wrapper + materialized daily roll-ups
- [x] **Mongo → ClickHouse migration cron** — daily 02:00 PKT (worker queue `migrate-ai-logs`) closes hot/warm/cold pipeline · `services/worker/src/processors/migrateAiLogs.js`
- [x] **End-to-end smoke test** — `scripts/smoke-test.mjs` validates 12+ critical paths · exit-code gate for CI
- [x] **Production launch checklist** — `0-index/PRODUCTION-LAUNCH-CHECKLIST.md` with 4 go/no-go gates (Beta · Public · Scale · Global)
- [ ] ClickHouse for ai_logs analytics
- [ ] Dedicated agent-engine service (Phase 4.5)

## Phase 5 — Global expansion 🚧 STARTED (2026-10 to 2027-04)

**Triggers:** PK MAU > 100K · revenue > $50K/mo.

- [x] **Multi-language packs** — Arabic (`ar.json`) + Turkish (`tr.json`) added to existing en/ur (Phase 5.1 will add Bahasa, Spanish)
- [x] **Country-localized industry KBs** — `services/ai-core/country-kb/AE.json` (UAE) + `SA.json` (Saudi) with regulator + compliance + halal/payment configs
- [x] **Polkadot mainnet anchor** — `services/api/src/services/polkadotMainnet.js` with batched merkle-root anchoring (5min batch · 100 events)
- [x] **Edge AI** — CloudFlare Workers (`infra/cloudflare/edge-ai-worker.js`) with KV cache + Workers AI Llama 3 8B for L0 queries · sub-200ms global
- [x] **Compliance: SOC 2 + GDPR + PDPL + DIFC + PDPA** — full checklist (`ehb-info/16-compliance/COMPLIANCE-CHECKLIST.md`)
- [x] **Region replicas (Fly.io configs)** — khi → dxb → ams/iad/sin fallback ladder live in all 4 fly.toml files
- [x] **White-label SDK** — `/api/white-label/*` (tenant CRUD · branding · API keys · usage quota) + `/white-label` admin page · subdomain routing · 2-tier pricing (Professional / Enterprise)
- [x] **Mobile v2** — auth context with biometric (FaceID/TouchID) + secure-store JWT · typed API client with offline fallback · push notifications (expo-notifications) · offline KB cache (LRU 5MB)
- [x] **Mobile v2.1 split screens** — `apps/mobile/screens/{Home,Chat,Modules,Profile}Screen.tsx` + bottom tab nav + shared `lib/theme.ts` (4-tab IA replaces single-file v1)

---

## 📊 SUCCESS METRICS (locked)

| Phase | KPI | Target |
|-------|-----|--------|
| Phase 1 | Modules live + first 50 users | ✅ |
| Phase 2 | 👍 rate ≥ 75% across all modules | ✅ |
| Phase 3 | 1K daily active users · $5K MRR | Q3 2026 |
| Phase 4 | 10K daily AI calls · $50K MRR · 99.5% uptime | Q4 2026 |
| Phase 5 | 100K MAU across 3+ countries · $500K MRR | Q2 2027 |

---

## 📌 RULES (zero tolerance)

1. **No duplicate AI systems.** Every AI feature routes through `services/ai-core`.
2. **No module bypass of memory or STL gate.** Always via `ai-core`.
3. **Never modify STL formula** without regenerating 58 gold-master tests.
4. **Never store raw PII in ai_logs** — hash userId, redact emails/phones from prompts.
5. **Every prompt change requires version bump** in code comment + canonical doc update.
6. **Free-tier (L0) is non-negotiable forever** — 3 calls/day must always work.
7. **STL ≠ AI Level forever** — never collapse them.
8. **Memory off toggle is sacred** — when ON, NO writes to Redis or Mongo.

---

## 🔗 Linked canonical files

- `EHB-DEV-AI-MASTER-PLAN.md` — top-level master plan (parent)
- `AI-ARCHITECTURE-PREMIUM.md` — code-level architecture details
- `AI-LEVEL-SYSTEM.md` — STL vs AI Level lock + 11-tier spec
- `AI-MEMORY-SYSTEM.md` — Redis+Mongo memory layer detail
- `AI-AGENT-MODE.md` — agent engine + tool registry
- `AI-PROMPT-TEMPLATES.md` · `AI-PROMPTS.md` — module prompt library
- `AI-SAFETY.md` — content moderation + halal/age filters
- `AI-CAPABILITIES.md` — feature matrix per tier
- `AI-COSTS.md` — token cost calc + budget alerts
- `EDUCATION-AI-QUALITY.md` — quality bar + WOW features
- `WHATSAPP-REFERRAL-SYSTEM.md` — referral mechanics
- `AI-QUALITY-DASHBOARD.md` — `/admin/ai-quality` scope
- `NEXT-PHASES-ROADMAP.md` — discipline lock (defer features until 50+ DAU)
- `15-ui-system/UIUX-AUTO-SAVE-PROTOCOL.md` — change-management rule
- `0-index/FOUNDER-DECISIONS-FINAL-2026-05-03.md` — 13 locked decisions

---

*EHB Dev AI Production Blueprint v1.0 · Locked 2026-05-04 · Owner: Founder + AI Lead*
