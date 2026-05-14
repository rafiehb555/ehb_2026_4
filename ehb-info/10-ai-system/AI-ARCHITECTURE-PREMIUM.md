# EHB AI World — Premium Architecture (LOCKED)

> **Status:** LOCKED v1.0 · 2026-05-03
> **Founder decision:** AI Operating System for all industries — single core, multiple modules, one hub
> **Linked:** `0-index/FOUNDER-DECISIONS-2026-05-03.md` · `15-ui-system/AI-MARKETPLACE-USER-MATRIX.md`

---

## 🧠 Core concept (locked)

```
ONE AI CORE  
MULTIPLE AI MODULES (one per industry)  
ONE AI HUB (Marketplace)  
GLOBAL AI WIDGET (every page)  
RIGHT-SIDE SMART BOXES (suggestions)  
```

**Golden rule:** No duplication. Every industry's AI is a **module** inside the same Core. Never a separate AI server / pipeline / model registry.

---

## 🏗 System layers

```
┌─────────────────────────────────────────────────────────────┐
│  AI HUB (/ai-marketplace)                                   │
│  user faces this when they want to "use AI"                 │
│  shows: AI Tools · Trending Providers · Top Services · Chat │
└─────────────────────────────────────────────────────────────┘
                            ↑
┌─────────────────────────────────────────────────────────────┐
│  AI WIDGET (global, bottom-right)                           │
│  visible on every page · text + voice + auto-suggest        │
└─────────────────────────────────────────────────────────────┘
                            ↑
┌─────────────────────────────────────────────────────────────┐
│  SMART BOXES (right-side slide-in)                          │
│  Suggestion / Action / Insight cards · max 2-3 visible      │
└─────────────────────────────────────────────────────────────┘
                            ↑
┌─────────────────────────────────────────────────────────────┐
│  AI CORE (the brain)                                        │
│  routing · context · memory · STL check · learning         │
│  /services/ai-core/                                         │
└─────────────────────────────────────────────────────────────┘
                            ↑
┌─────────────────────────────────────────────────────────────┐
│  AI MODULES (industry-specific logic)                       │
│  Lawyer (OLS) · Diagnosis (WMS) · Tutor (HPS)               │
│  Resume (JPS) · Business (GSM) · Franchise (Franchise)      │
│  /services/ai-modules/<industry>.js                         │
└─────────────────────────────────────────────────────────────┘
                            ↑
┌─────────────────────────────────────────────────────────────┐
│  LLM LAYER (OpenAI GPT-4 / GPT-3.5)                         │
│  shared by all modules · adapter pattern                    │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Folder structure (locked)

### Backend
```
/services/ai-core/
├── router.js          # Main entry: detect intent → route to module
├── context.js         # Page context detection + cross-industry hint
├── memory.js          # User history + conversation memory
├── stl-check.js       # STL + role gate enforcement
├── learning.js        # User actions → improve suggestions over time
└── index.js           # Express router that mounts everything

/services/ai-modules/
├── lawyer.js          # OLS — case triage, contracts, jurisdiction
├── diagnosis.js       # WMS — symptom analysis, treatment recs
├── tutor.js           # HPS — adaptive learning, quizzes
├── resume.js          # JPS — CV builder, job matching
├── business.js        # GSM — SME advisor, market analysis
├── franchise.js       # Franchise — verification queue assist, ROI, ops
└── _shared.js         # Common helpers: confidence score, disclaimer footer
```

### Frontend
```
/apps/web/components/ai/
├── ai-widget.tsx      # Floating bottom-right button + chat panel
├── ai-panel.tsx       # Expanded chat panel (used inside widget)
├── ai-boxes.tsx       # Right-side smart boxes (Suggestion/Action/Insight)
├── ai-voice.tsx       # Voice input handler (Web Speech API)
└── ai-controls.tsx    # User controls: auto ON/OFF, voice ON/OFF, etc.

/apps/web/app/ai-marketplace/
├── page.tsx           # AI Hub main listing
└── [service]/page.tsx # Per-service input + result page
```

### API endpoints
```
POST /api/ai/route          # main intent classifier (already locked)
POST /api/ai/chat           # generic chat fallback
POST /api/ai/lawyer         # OLS module
POST /api/ai/diagnosis      # WMS module
POST /api/ai/tutor          # HPS module
POST /api/ai/resume         # JPS module
POST /api/ai/business       # GSM module
POST /api/ai/franchise      # Franchise module (NEW)
GET  /api/ai/services       # service catalog
GET  /api/ai/suggestions    # context-aware smart-box suggestions
POST /api/ai/event          # log user action (for learning)
```

---

## 🤖 3 AI Roles (inside same system)

| Role | Behavior | Example |
|------|----------|---------|
| **Assistant** | Conversational · text + voice · answers queries | "Find me a doctor" |
| **Agent** | Performs multi-step tasks · plans + executes | "Apply to 5 jobs matching my CV" |
| **Robot** | Background automation · runs on triggers | "Auto-renew my CRB exam reminder" |

**Implementation:** All three use same Core + Modules. Differentiated only by `mode` flag in request:
- `mode: 'assistant'` (default) — single response
- `mode: 'agent'` — multi-step plan + execution log
- `mode: 'robot'` — scheduled trigger, runs in background queue (BullMQ)

---

## 🧠 AI Core responsibilities

### 1. Router (`router.js`)
- Receives `{ text, userId, context, mode }`
- Calls `context.detect()` → identifies industry + page hint
- Calls `stl-check.canAccess()` → enforces matrix
- Calls `memory.load(userId)` → loads conversation context
- Picks correct module from `/ai-modules/*`
- Calls module's `handle(query, ctx)`
- Saves response to `memory`
- Emits learning event

### 2. Context (`context.js`)
- Input: current page URL + user role + last actions
- Output: `{ industry, module, suggestedActions, crossIndustryHint }`
- **Cross-industry intelligence:**
  - HR query → suggest legal AI also
  - Medical query → suggest insurance / legal if liability
  - Business query → suggest finance / legal

### 3. Memory (`memory.js`)
- Per-user: conversation history (last 20 messages)
- Per-user: recent industries used (top 3)
- Per-user: preferred AI modules (frequency)
- Storage: Redis (fast access) + MongoDB (persistence)
- Memory rule: `last 24h = full · last 7d = summarized · older = embeddings only`

### 4. STL Check (`stl-check.js`)
- Wraps the access matrix from `services/api/src/middleware/aiAccessControl.js`
- Returns `{ allowed, reason, upgradeHint }`
- Logs every check for audit

### 5. Learning (`learning.js`)
- Logs user actions: `{ action, suggestion, accepted/ignored, time }`
- Aggregates: "X% users accepted suggestion type Y in industry Z"
- Improves: re-ranks Smart Boxes based on accept-rate
- Phase 2: feeds into fine-tuning data set

---

## 📦 AI Module interface (locked)

Every module in `/services/ai-modules/` exports the same shape:

```js
// services/ai-modules/<industry>.js
module.exports = {
  industry: 'WMS',           // industry code
  service: 'diagnosis_wms',  // matrix service key
  minStl: 4,                 // baseline gate
  
  // Required handlers
  async handle(query, ctx) {
    // ctx = { userId, userType, userStl, industry, memory, mode }
    // returns: { result, confidence, sources, disclaimers, suggestedNext }
  },

  async suggest(ctx) {
    // returns 0-3 Smart Box suggestions for current page context
    // [{ type: 'suggestion'|'action'|'insight', title, body, cta, route }]
  },

  // Optional
  async agentPlan(query, ctx) {
    // for mode='agent': returns array of steps
  },
};
```

---

## 🌐 AI Hub layout (`/ai-marketplace`)

Per FOUNDER-DECISIONS Q6 — mixed system. Top-down:

| Section | Component | Data |
|---------|-----------|------|
| Hero (chat input) | `<ChatHero>` | conversational entry — full query box |
| AI Tools | `<AiToolsRow>` | 12 service tiles (services) |
| Trending Providers | `<TrendingProvidersRow>` | top L5+ service providers (people) |
| Top Services | `<TopServicesRow>` | best-selling marketplace services (listings) |
| Categories | `<CategoryGrid>` | industries grouped by use-case |
| AI Results | `<DynamicResultsPanel>` | live response after user query |

---

## 📦 Smart Boxes (right-side, slide-in)

### Behavior
- Position: fixed top-right, ~80px from top-nav
- Max visible: 3 simultaneously
- Auto-show: triggered by user action (page-load, scroll, click)
- Auto-hide: 8 seconds OR user dismiss
- User can disable via Controls panel

### 3 box types

| Box type | Color | Example trigger | Example content |
|----------|-------|-----------------|-----------------|
| **🟢 Suggestion** | green | user lands on /jobs | "Top 5 employees available · View list →" |
| **🔵 Action** | blue | user views a candidate | "Hire this candidate now · Hire →" |
| **🟡 Insight** | amber | cross-industry | "Better solution in FIN industry · Open →" |

### Anatomy
```
┌──────────────────────────────────┐
│ [icon] Title                  × │
│ Body text (1-2 lines)            │
│ [CTA button]                     │
└──────────────────────────────────┘
```

---

## 🎛 User controls (per-user prefs)

Stored in `User.aiPrefs`:

| Setting | Default | Notes |
|---------|---------|-------|
| `autoSuggest` | true | turn off to silence Smart Boxes |
| `voiceEnabled` | true | voice input button visible |
| `crossIndustryHints` | true | show "better solution in X" insights |
| `widgetPosition` | 'bottom-right' | future: allow 'bottom-left' |
| `agentMode` | false | enable multi-step Agent behavior |
| `robotMode` | false | enable background automation |

---

## 🔁 Event flow (locked)

```
User action (click / type / page-load)
       ↓
Frontend emits event → POST /api/ai/event
       ↓
ai-core/learning.js logs it
       ↓
ai-core/context.js detects intent + industry
       ↓
ai-core/router.js picks module
       ↓
Module handler runs (LLM call OR rule-based)
       ↓
Response → ai-core/memory.js stores it
       ↓
Response sent to frontend
       ↓
Smart Box / chat panel renders
       ↓
User accepts / ignores → another /api/ai/event
       ↓
learning.js updates ranking
```

---

## ⚠️ UX Rules (CRITICAL)

❌ **Do NOT:**
- Show popups every page-load
- Disturb user mid-task
- Over-suggest (>3 boxes at once)
- Auto-execute actions without confirmation (except in Robot mode with explicit consent)

✅ **DO:**
- Be silent unless suggestion is high-confidence (>0.7)
- Respect user's controls (auto/voice/suggestions OFF)
- Context-aware (right suggestion for right page)
- Fast (Smart Box appears in <500ms)

---

## 🔮 Phase roadmap

| Phase | Feature | Status |
|-------|---------|--------|
| **Now (P5)** | AI Core + 6 modules + Widget + Smart Boxes (skeleton) + access matrix | ✅ Building |
| Phase 2 | Memory persistence (Redis + Mongo) + learning aggregation | planned |
| Phase 3 | Agent mode (multi-step plans) + Robot mode (BullMQ) | planned |
| Phase 4 | Fine-tuned models per industry (replace generic GPT-4) | planned |
| Phase 5 | Voice (Web Speech API) + Arabic + Urdu | planned |
| Phase 6 | Cross-industry insights at scale (auto-suggest related modules) | planned |

---

## 📋 Acceptance tests

- [ ] User asks "find me a doctor" → AI Core routes to Diagnosis (WMS) module
- [ ] User on `/jobs` page sees Smart Box suggesting top candidates
- [ ] User on `/dmo/stl` sees Smart Box explaining how to boost STL
- [ ] AI Widget visible bottom-right on every page
- [ ] Voice button works (Phase 5 — for now stub)
- [ ] Auto/manual mode toggle works
- [ ] User can turn off all AI suggestions via Controls
- [ ] Cross-industry hint: HR query suggests OLS legal solution
- [ ] No duplicate AI servers — single Core + module folder
- [ ] All 6 industry modules return same JSON shape
- [ ] Franchise module assists with verification queue (e.g., "3 applicants waiting")

---

## Linked

- `0-index/FOUNDER-DECISIONS-2026-05-03.md` Q5+Q6 — access matrix + mixed display
- `3-departments/AI.md` — original AI department doc (now extends this architecture)
- `15-ui-system/AI-MARKETPLACE-UIUX.md` — UI spec for Hub
- `15-ui-system/AI-MARKETPLACE-USER-MATRIX.md` — per-type access
- `4-flows/AI-MARKETPLACE-FLOW.md` — user journeys
- `services/ai-core/router.js` — main entry
- `services/ai-modules/*.js` — 6 industry handlers
- `apps/web/components/ai/*.tsx` — frontend pieces
