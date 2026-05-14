# EDU AI Coordination 01 · Multi-AI Orchestration + AI Task Routing Architecture

> **Phase:** F.21 · EDU Autonomous AI Coordination + Governed Multi-AI Orchestration
> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Authority:** Founder Muhammad Rafi · "Multi-AI Orchestration + AI Task Routing"
> **Scope:** ONE PACKET · TWO modules paired — (A) Multi-AI Orchestration, (B) AI Task Routing
> **NOT:** Shared Memory Coordination · Conflict Resolution · Governance Approval Systems · AI Collaboration Protocols · Human Oversight Controls (deep) · AI Escalation · Capability Isolation · Autonomous Workflow · Reliability Validation · Safety Coordination (deferred F.21.3-F.21.12)

---

## 0. Founder Lock (immutable)

```
MULTI-AI SYSTEMS
MUST REMAIN
HUMAN-SUPERVISED.

AI SYSTEMS
MUST COORDINATE
WITHOUT LOSING
HUMAN CONTROL.
```

**Five non-negotiable rules:**
1. ONE centralized AI Core (sub-agents are SPECIALIZED ROLES of the Core · NOT independent agents)
2. Governance-first (every orchestration step goes through DMO + audit · F.13 authority tiers apply)
3. Multilingual EN/UR Phase 1 · Arabic Phase 3 · multilingual coordination preserves locale
4. Full audit visibility (every inter-agent message hash-chained)
5. STL restrictions enforced (no orchestration can manipulate STL · only consume read-only signals)

**Anti-goals (FORBIDDEN):**
- ❌ Uncontrolled AI autonomy (no agent self-extends its role)
- ❌ Bypassed human oversight (humans always reachable in oversight chain)
- ❌ Decentralized governance (each agent its own DMO)
- ❌ Unrestricted AI collaboration (every collaboration is a registered orchestration)
- ❌ Self-directed governance bypass ("the agent felt confident")
- ❌ AI-to-AI loops without explicit termination + budget caps

---

## 1. Scope & Boundaries

### 1.1 IN SCOPE (this canonical · F.21.1)
- **Module A · Multi-AI Orchestration** — agent registry · orchestration patterns · supervision contracts · human gates
- **Module B · AI Task Routing** — request → agent selection · capability-aware · fallback · cost/latency-aware · governance-gated

### 1.2 OUT OF SCOPE → F.21.3-F.21.12 (10 deferred)

### 1.3 ONE-PACKET RULE
A and B paired — Routing ASSIGNS · Orchestration COMBINES. Other 10 modules deferred.

---

## 2. AI Agent Registry (Phase 1 Lock — only these agents exist)

**Reminder:** "Agent" here = a **specialized role of the single Core** with restricted capability + tooling, NOT a separate model or AGI worker. All agents share a single AI Core (per F.13 anti-fork lock).

| Agent Code | Specialization | Allowed Tier | Output gate |
|---|---|---|---|
| `AGT_TUTOR` | Subject explanation · Q&A · ELI5 · summary · crash mode | A2 max | F.7 hallucination check |
| `AGT_QUIZ` | Generate / grade quizzes from curriculum | A2 max | F.20 trust score ≥60 |
| `AGT_RECO` | Lesson recommendation · learning pathway suggestion | A1 only | DMO recommendation rules |
| `AGT_TRANSLATE` | Pre-reviewed translation candidate generation (NEVER auto-published) | A1 only | F.20 derivation review |
| `AGT_MOD` | Content moderation pre-classifier | A1 → human queue | F.7 + DMO |
| `AGT_ANALYTICS` | Aggregate insight summaries (read-only) | A0 + A1 | F.16 insight contract |
| `AGT_GOV_ASSIST` | Governance officer co-pilot (drafts only) | A1 only | DMO sign-off mandatory |
| `AGT_SUPPORT` | Student support FAQ + escalate to human | A1 only | DMO support routing |
| `AGT_INTEGRITY` | Anti-cheating · plagiarism signal | A1 → human queue | DMO + Quality |

### 2.1 Hard limits per agent
- **Authority cap (F.13 tier matrix):** all Phase 1 agents capped at A2 max · most A1
- **Tooling whitelist:** each agent has a strict allow-list of tools (DB read scopes · API calls · KU read scopes from F.20). No "dynamic tool discovery."
- **Memory scope:** agent reads only the memory context it's authorized for (F.4 §privacy)
- **No spawn:** an agent CANNOT spawn another agent. Orchestration is composed by the Orchestrator service · not by agents themselves.
- **No self-modification:** agents have no write access to their own prompts / parameters.

### 2.2 Adding a new agent
- Requires: founder approval + DMO compliance review + capability charter document + 2-week shadow period
- Charter must declare: purpose · max tier · allowed tools · forbidden actions · human escalation path · success metrics

---

## 3. Module A · Multi-AI Orchestration

### 3.1 Orchestration patterns (only these · Phase 1 lock)

| Pattern | Description | Use-case example | Human gate |
|---|---|---|---|
| `SEQUENTIAL` | A → B → C, deterministic chain | Tutor explains → Quiz generates → Reco suggests next | A2 default · review on A2 outputs |
| `PARALLEL_FAN` | A and B run in parallel · Orchestrator merges | Tutor explanation + Translate candidate at once | A2 default |
| `SUPERVISOR` | Supervisor agent reviews subordinate output before user sees it | Mod pre-classifier reviews Tutor before display in sensitive subjects | always — supervisor gate is a feature |
| `DEBATE` | 2 agents present opposing perspectives · 3rd judges or human decides | Reco + alternative Reco for a learner · human picks if disagree | mandatory human-pick if confidence below threshold |
| `HUMAN_HANDOFF` | Agent prepares · human takes over | Support FAQ → human agent | always — human is the actor |

### 3.2 Forbidden patterns

- ❌ Recursive orchestration without depth cap (max depth 5)
- ❌ Open-ended agent loops (every loop has step budget + token budget + time budget)
- ❌ Cyclic supervision (A supervises B who supervises A)
- ❌ Unannounced agent collaboration (every multi-agent run logs all participants)
- ❌ Fan-out to >5 agents without DMO ticket
- ❌ Cross-region orchestration without DPA + region operator approval

### 3.3 Orchestration contract

Every orchestration declares:

```json
{
  "orchestrationId": "uuid-v7",
  "pattern": "SEQUENTIAL",
  "agents": ["AGT_TUTOR", "AGT_QUIZ", "AGT_RECO"],
  "userContextRef": "...",
  "tierMax": "A2",
  "budgets": {
    "maxSteps": 5,
    "maxLatencyMs": 5000,
    "maxTokens": 8000,
    "maxCostUsd": 0.05
  },
  "humanGate": "post-hoc-review-A2",
  "killSwitch": ["GOC_LEAD","DMO_GLOBAL","FOUNDER"],
  "auditHashPrev": "...",
  "auditHashThis": "..."
}
```

Orchestrator enforces budgets · auto-aborts on breach · publishes audit entry.

### 3.4 Supervisor pattern (always-available)

For sensitive subjects (medical · legal · religious · child safety · STL-affecting), Orchestrator AUTOMATICALLY inserts a supervisor agent (`AGT_MOD` or `AGT_INTEGRITY`) before user-visible output.

```
User request (sensitive subject)
  → AGT_TUTOR drafts response
  → AGT_MOD reviews
  → if pass: deliver
  → if flag: route to human queue (no auto-deliver)
```

### 3.5 Conflict + dissent
When 2 agents disagree (e.g., 2 Reco candidates differ significantly):
- If user-impact low: Orchestrator picks higher trust (F.20)
- If user-impact medium: surface BOTH with labels · let user choose
- If user-impact high: human-in-loop required before display

Full conflict-resolution depth deferred to F.21.4.

### 3.6 Termination guarantees
Every orchestration has:
- Deterministic end (success / abort / human-handoff)
- Maximum wall-clock 30s default · longer requires explicit budget approval
- Maximum cost cap per orchestration (default $0.10 · founder-tier $1.00)
- Auto-cancel on budget breach with audit log

---

## 4. Module B · AI Task Routing

### 4.1 Routing decision pipeline

```
Incoming request (with intent signal)
  ↓
Intent classifier (cheap · cached)
  ↓
Capability map: which agents can serve this intent?
  ↓
Filter by:
  - User STL & permissions
  - Region · DPA boundary
  - Network class (F.19)
  - Curriculum scope (F.14, F.20)
  - Sensitive-subject rule (auto-supervisor?)
  - Current health/load of agents
  ↓
Score candidates by:
  - Trust signal (F.20 trust score for KUs they'd use)
  - Quality signal (F.7 history)
  - Cost (F.10 routing rule)
  - Latency target (network-class aware)
  ↓
Select primary + fallback chain
  ↓
Hand off to Orchestrator with routing decision attached
  ↓
Audit log
```

### 4.2 Capability-aware selection

Each agent declares capabilities:
```yaml
AGT_TUTOR:
  intents: [explain, eli5, crash, summarize, qa]
  subjects: [math, science, urdu, english, ...]
  languages: [en, ur, ar(P3)]
  modes: [text, voice-out(cached)]
  authority: A2
  costClass: medium
  latencyClass: NC-A/B preferred
```

Router refuses to call an agent outside its declared capability. Capability changes require founder + DMO approval.

### 4.3 Fallback chains

| Primary | If unhealthy / over-budget / low-trust | If still failing |
|---|---|---|
| AGT_TUTOR (full mode) | AGT_TUTOR (slim text-first) | Cached response (F.10 cache) |
| AGT_QUIZ (live gen) | Pre-generated quiz pool (F.20) | "Try later" + queue |
| AGT_RECO (personalized) | Curriculum-default recommendation | Static recommendation |
| AGT_TRANSLATE | Pre-reviewed derivation (F.20) | Original-language fallback (NO runtime auto-MT for OFFICIAL) |
| AGT_MOD | Conservative-default block + human queue | Human queue |

**Hard rule:** Fallbacks NEVER drop below safety/governance floor. A fallback can be slower / less personalized · NEVER less safe.

### 4.4 Cost & latency awareness (uses F.10)
- Router pulls live cost & latency stats from F.12 telemetry
- Routes to cheaper agent class first if quality threshold met
- Auto-throttle to fallback when daily budget at 110% (F.13 §4.6)
- Mobile / NC-C/D paths prefer text-first agents

### 4.5 Sensitive-subject auto-route
Subjects that auto-trigger supervisor pattern (per Orchestration §3.4):
- Medical / health advice → never delivered without DMO-gated path
- Legal advice → routed to OLS (separate industry · escalates out of EDU)
- Religious / sectarian content → Wafaq liaison gate (F.14)
- Child safety / abuse · self-harm → IMMEDIATE human queue · no AI delivery
- STL · governance · billing complaints → human-only path (no AI orchestration)

### 4.6 Multilingual routing
- Exact-language agent preferred · then derivation chain (F.20 §4.5)
- Cross-region routing only with DPA + region operator approval (F.17)
- Language quality drift triggers F.13 M4 hand-off · NOT auto-route to "lower-quality language path"

---

## 5. Human Oversight + Audit

### 5.1 Always-available human controls

| Control | Operator | SLA |
|---|---|---|
| Pause agent | AI_OPS | <30s |
| Pause orchestration pattern | AI_OPS + DMO | <60s (4-eyes) |
| Cancel running orchestration | GOC_LEAD or above | immediate |
| Quarantine agent (worldwide) | DMO_GLOBAL + AI_OPS | <60s |
| Worldwide AI freeze | FOUNDER (replicable runbook to GLOBAL_OPS_LEAD) | <30s |

### 5.2 Audit chain
Every orchestration produces an entry:
```jsonc
{
  "orchestrationId": "uuid-v7",
  "pattern": "SEQUENTIAL",
  "agents": [...],
  "humanGate": "post-hoc-review-A2",
  "result": "completed | aborted | escalated",
  "budgetUsage": {...},
  "outputDigest": "hash-of-user-visible-output",
  "auditHashPrev": "...",
  "auditHashThis": "..."
}
```
- Stored 90d hot ClickHouse + 7y cold S3 (F.13 audit reuse)
- Daily integrity check
- Auditor view (F.12 AUDIT_EXT) read-only frozen

### 5.3 Inter-agent message hashing
Every inter-agent message in an orchestration is logged + hashed:
- Sender · Receiver · Payload digest (NOT raw if PII) · Timestamp · OrchestrationId
- Tampering detection on chain break

---

## 6. Cost & Phasing

### 6.1 Cost (Phase 1 · 9 agents · 1.2M queries/day equivalent)

| Item | Monthly |
|---|---|
| Orchestrator service compute | $1,500 |
| Routing service + capability index | $500 |
| Inter-agent audit storage | $400 |
| Supervisor pattern overhead (~10% of traffic) | $1,200 |
| Health + telemetry of agents | $300 |
| **Phase 1 coordination total** | **~$3,900/mo** |

### 6.2 Phasing

| Stage | Scope | Gate |
|---|---|---|
| F.21.1-Bootstrap | 3 agents (TUTOR · QUIZ · RECO) · SEQUENTIAL only · A1 max | DMO approval · 30-day audit hold |
| F.21.1-Beta | + MOD · TRANSLATE · ANALYTICS · SUPPORT · PARALLEL_FAN + SUPERVISOR | F.7 + F.13 calibration ≥80% |
| F.21.1-GA | + GOV_ASSIST · INTEGRITY · DEBATE pattern · A2 enabled | Founder approval · 5/5 KPI hold |
| F.21.2+ | Add Module C-L (F.21.3-F.21.12) | Per-phase gates |

---

## 7. Anti-Patterns (FORBIDDEN)

- ❌ Agent spawning another agent
- ❌ Orchestration without registered pattern + budgets
- ❌ Recursive depth >5
- ❌ Skipping supervisor pattern on sensitive subjects
- ❌ Fallback that lowers safety/governance floor
- ❌ Cross-region orchestration without DPA
- ❌ Self-modification of agent prompts / params
- ❌ Auto-MT for OFFICIAL surfaces (use F.20 derivations)
- ❌ Inter-agent loops without termination guarantee
- ❌ Founder-only kill switch with no replication runbook

---

## 8. Cross-References

F.4 (memory permission scoping) · F.5 (safety) · F.7 (hallucination · supervisor input) · F.10 (cost · routing) · F.11 (institution context) · F.12 (operator surface) · F.13 (authority tier · self-healing reuse) · F.14 (sensitive-subject ministry escalation) · F.15 (no R3 traffic in orchestration without ethics) · F.16 (analytics insight contract for AGT_ANALYTICS) · F.17 (mesh delivery + governance push ≤5s) · F.18 (worldwide kill switch + rollback) · F.19 (network-class fallback) · F.20 (KU trust + derivations · personalization lock) · DMO master.

---

## 9. Founder Sign-off

```
APPROVED:        Muhammad Rafi · 2026-05-08
LOCK STATE:      v1.0 LOCKED
SCOPE:           Modules A + B only · F.21.3-F.21.12 deferred
AGENT LIMIT:     9 agents Phase 1 · adding new = founder + DMO + charter
AUTHORITY CAP:   A2 max for any agent · A4 BLOCKED for AI indefinitely
PATTERNS:        Only 5 (SEQUENTIAL · PARALLEL_FAN · SUPERVISOR · DEBATE · HUMAN_HANDOFF)
DEPTH CAP:       Max recursion 5 · max wall-clock 30s default
COST CAP:        $0.10/orchestration default · $1.00 founder-tier
SENSITIVE:       Self-harm / abuse / billing → human-only · NO AI delivery
```

---

## 10. What's NOT in this canonical (queued)

F.21.3 Shared Memory Coordination · F.21.4 Conflict Resolution (deep) · F.21.5 Governance Approval Systems · F.21.6 Collaboration Protocols · F.21.7 Human Oversight Controls (deep) · F.21.8 Escalation Systems · F.21.9 Capability Isolation (sandboxing) · F.21.10 Autonomous Workflow Coordination · F.21.11 Reliability Validation · F.21.12 Safety Coordination.

---

*EHB Technologies (Pvt.) Ltd. — Phase F.21 · EDU AI Coordination · Canonical 01 · 2026-05-08*
