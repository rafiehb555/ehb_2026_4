# AI Agent Mode — Phase 2 (LOCKED)

> **Status:** LOCKED v1.0 · 2026-05-03 · Phase 2 Step 3
> **Linked:** `10-ai-system/AI-ARCHITECTURE-PREMIUM.md` · `services/ai-core/agentEngine.js` · `services/ai-core/tools/*`

---

## 🎯 Goal

```
User intent → plan → tools run → result → next actions
```

AI doesn't just **say** things — it **does** things.

---

## 🤖 3 Modes (locked)

| Mode | Behavior | Min AI Level | Auto-execute? |
|------|----------|:------------:|:-------------:|
| **assistant** | Single-step LLM response | L0 | No |
| **agent** | Multi-step plan + tool execution + suggestions | L7 (Elite) | No (user clicks each action) |
| **robot** | Same as agent + auto-execute safe tools | L9 (Ultra) | Yes (user pre-confirms) |

Default mode: `assistant`.

---

## 🧱 Engine — `agentEngine.js`

```
runAgent({ user, intent, text, mode, ctx })
       ↓
1. Access check (AI Level gate)
       ↓
2. planTask(intent, text)  → { intent, steps[] }
       ↓
3. for each step:
     tool = tools[step.tool]
     output = await tool.run(step.input, { user, ctx, lastResult })
     pass output to next step via ctx.lastResult
       ↓
4. generateBoxesFromAgent(plan, results)  → smart boxes
       ↓
5. return { ok, plan, results, boxes, suggestions }
```

---

## 📋 Built-in Plans

| Intent | Steps | Tools used |
|--------|-------|-----------|
| **hire** | search → rank → shortlist | searchCandidates · rankCandidates · shortlist |
| **resume** | extract skills → build CV | extractSkills · buildCV |
| **pricing** | suggest pricing | pricingSuggest |
| **verify** | verify documents | verifyDocs |

Future intents (Phase 3): apply-to-jobs, schedule-interviews, send-quote, auto-renew-CRB, market-research, contract-draft.

---

## 🧰 Tools Layer

```
/services/ai-core/tools/
├── index.js                    # barrel
├── searchCandidates.js         # JPS profile search
├── rankCandidates.js           # composite score: STL × 0.5 + AI × 0.2 + skill match × 0.3
├── shortlist.js                # top-N + actionable URLs
├── extractSkills.js            # keyword match against taxonomy
├── buildCV.js                  # ATS-friendly CV generation
├── pricingSuggest.js           # category-baseline + margin model
└── verifyDocs.js               # mock OCR + cross-check (Phase 2: real)
```

**Tool contract:**
```js
async function run(input, ctx) {
  // input = { ...step.input }
  // ctx = { user, ctx: parent, lastResult: previous step output }
  // returns: structured JSON (not LLM text)
}
```

**Rule:** Tools are real DB/API actions. Never LLM-generated text.

---

## 🛡 Safety Guards

### Robot Mode allowlist
Only these tools can run in robot mode (no human-confirm per step):
```
searchCandidates, rankCandidates, shortlist,
extractSkills, buildCV, pricingSuggest, verifyDocs
```

Tools that could send messages, charge wallets, or change records require `assistant` or `agent` mode (with explicit per-step confirmation).

### Confirmation flow
```js
if (mode === 'robot' && !user.confirmed) {
  return { ok: false, error: 'confirmation_required', confirmUrl: '/ai-subscription/confirm-robot' };
}
```

User must confirm robot mode once per session via `/ai-subscription/confirm-robot`. Confirmation expires after 24h.

---

## 📊 Smart Box Generation

After agent execution, builds 3 box types:

| Box type | Example |
|----------|---------|
| 🟢 **action** | "Top 5 candidates ready · Review & hire" |
| 🔵 **source** | "Data sources: JPS profiles + STL trust system" |
| 🟡 **insight** | "STL range: L5–L9 · all verified" |

Boxes shown via `apps/web/components/ai/smart-boxes.tsx` (existing).

---

## 🔁 Router Integration

`services/ai-core/router.js` checks `mode`:

```js
if (mode === 'agent' || mode === 'robot') {
  return await runAgent({ user, intent, text, mode, ctx });
}
// else fall through to assistant / module handler
```

Agent mode bypasses individual industry modules — instead orchestrates **multiple tools**.

---

## 🧪 End-to-End Examples

### Case 1 — Hiring
```
User input:  "best frontend dev hire karo"
Mode:        agent
Plan:        hire
Steps:
  1. searchCandidates({ q: "frontend dev" }) → 5 candidates
  2. rankCandidates({ requiredSkills: ["React", "TypeScript"] }) → ranked
  3. shortlist({ top: 5 }) → top-5 with hire URLs
Boxes:
  - action: "Top 5 candidates ready"
  - source: "JPS profiles + STL trust system"
  - insight: "STL range: L7–L9"
Suggestions:
  - Refine search criteria
  - Schedule interviews
  - Auto-message top 3
```

### Case 2 — Resume
```
User input:  "CV bana do React + 3 years experience"
Mode:        agent
Plan:        resume
Steps:
  1. extractSkills({ q: "..." }) → ["react"], 3 years
  2. buildCV({}) → structured CV with summary, experience, education
Boxes:
  - action: "CV ready · View & download"
Suggestions:
  - Apply to matched jobs
  - Get CV review
  - Boost STL
```

### Case 3 — Pricing
```
User input:  "electronics ka price kya rakhoon?"
Mode:        agent
Plan:        pricing
Steps:
  1. pricingSuggest({ category: "electronics" }) → PKR 30,000 suggested
Boxes:
  - insight: "Suggested: PKR 30,000 (range PKR 5K–150K)"
```

---

## 💰 AI Level Gate

```
Mode = 'agent'  → requires user.aiLevel >= 7  (Elite plan)
Mode = 'robot'  → requires user.aiLevel >= 9  (Ultra plan)
```

If gate fails, returns:
```js
{ ok: false, error: 'upgrade_required', reason: '...', upgrade: '/ai-subscription' }
```

---

## ✅ Acceptance Tests

- [ ] `runAgent()` rejects users below L7 (assistant only)
- [ ] `runAgent({ mode: 'robot' })` requires confirmation when L9+
- [ ] Hire plan returns shortlisted candidates with action URLs
- [ ] Resume plan returns structured CV
- [ ] Pricing plan returns suggested + alternative prices
- [ ] Each step's output is passed to next via `ctx.lastResult`
- [ ] Tool errors don't crash whole plan (best-effort)
- [ ] Smart boxes generated correctly per intent
- [ ] Router routes `mode='agent'` to engine

---

## 📈 Phase 3 Roadmap

- LLM-powered planner (replace keyword router)
- Tool composition (parallel + conditional steps)
- Multi-agent collaboration (multiple agents in one plan)
- Learn-from-feedback (improve plans based on user accept/reject)
- Industry-specific tool packs (legal, medical, finance)

---

## Linked

- `services/ai-core/agentEngine.js` — orchestrator
- `services/ai-core/tools/*` — 7 tools
- `services/ai-core/router.js` — routes agent mode
- `10-ai-system/AI-LEVEL-SYSTEM.md` — L7/L9 gates
- `10-ai-system/AI-ARCHITECTURE-PREMIUM.md` — parent architecture
- `apps/web/components/ai/smart-boxes.tsx` — box renderer
