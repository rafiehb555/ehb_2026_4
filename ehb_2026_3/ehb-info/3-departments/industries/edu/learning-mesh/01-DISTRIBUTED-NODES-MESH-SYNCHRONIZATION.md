# EDU Learning Mesh 01 · Distributed AI Learning Nodes + Mesh Synchronization Architecture

> **Phase:** F.17 · EDU Worldwide AI Learning Mesh + Distributed Education Fabric
> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Authority:** Founder Muhammad Rafi · "Distributed AI Learning Nodes + Mesh Synchronization Architecture"
> **Scope:** ONE PACKET · TWO modules paired — (A) Distributed AI Learning Nodes, (B) Mesh Synchronization
> **NOT:** Regional Clusters (deep) · Global STL Sync (deep) · Offline Federation (deep) · Cross-Region Failover · Distributed Analytics Mesh · Educational Content Federation · Regional AI Routing (advanced) · Mesh Governance (deep) · Disaster Recovery Mesh · Low-Latency Global Delivery (deferred F.17.3-F.17.12)

---

## 0. Founder Lock (immutable)

```
GLOBAL EDUCATION
MUST REMAIN
AVAILABLE · RESILIENT · AND SYNCHRONIZED.

GLOBAL LEARNING
MUST REMAIN
CONNECTED EVEN DURING FAILURE.
```

**Five non-negotiable rules:**
1. ONE centralized AI Core (the mesh DELIVERS Core · it does NOT replace it)
2. Governance-first (every node respects DMO + STL + audit · governance is centralized · enforcement is distributed)
3. Multilingual EN/UR Phase 1 · Arabic Phase 3 · per-region language locality preserved
4. Full audit visibility (every node-level event flows back to global audit chain · F.13)
5. STL restrictions enforced (mesh nodes cannot grant or alter STL · they only READ · writes always go to origin)

**Anti-goals (FORBIDDEN):**
- ❌ Decentralized governance authority (per-region overrides DMO)
- ❌ Fragmented AI intelligence (per-node forks of Core)
- ❌ Inconsistent STL states (different STL for same user across regions)
- ❌ Broken synchronization integrity (silent drift between origin and edge)
- ❌ Data sovereignty violations (raw PII crossing region without DPA)
- ❌ Offline mode used as a governance bypass

---

## 1. Scope & Boundaries

### 1.1 IN SCOPE (this canonical · F.17.1)
- **Module A · Distributed AI Learning Nodes** — node tier topology · inference modes · cache layers · multilingual routing · offline-first contract
- **Module B · Mesh Synchronization** — replication topology · conflict resolution · STL sync rules · memory sync · curriculum/content sync · synchronization SLOs and invariants

### 1.2 OUT OF SCOPE (separate canonicals)
- Regional Learning Clusters (continent/country/institution edge depth) → F.17.3
- Global STL Synchronization (deep · adversarial cases · cross-region disputes) → F.17.4
- Offline Learning Federation (deep · 14-day disconnected schools etc.) → F.17.5
- Cross-Region Failover → F.17.6
- Distributed Analytics Mesh → F.17.7
- Educational Content Federation → F.17.8
- Regional AI Routing (advanced) → F.17.9
- Mesh Governance Systems (deep) → F.17.10
- Disaster Recovery Mesh → F.17.11
- Low-Latency Global Delivery (CDN-class) → F.17.12

### 1.3 ONE-PACKET RULE
Modules A and B paired — the nodes are useless without correct sync semantics, and sync semantics need explicit node tiers to land on. Other 10 mesh modules deferred.

---

## 2. Mesh Topology (4-tier)

```
┌──────────────────────────────────────────────────────────────────┐
│ Tier 0 · Origin (Single Authoritative Source)                    │
│   - Centralized AI Core + master databases                       │
│   - Hosts: Postgres primary · Mongo primary · Vector master      │
│   - Authority: ALL writes for STL ledger · billing · governance  │
│   - Region: PK-DC1 (Phase 1) · multi-az within region            │
└────────────────────────┬─────────────────────────────────────────┘
                         │ async + governed sync
        ┌────────────────┼────────────────┬────────────────┐
        ▼                ▼                ▼                ▼
┌────────────────┐ ┌────────────────┐ ┌────────────────┐ ┌────────────────┐
│ Tier 1 · Continent Aggregator (read replicas + cache + analytics)│
│   APAC-1 · MENA-1 · EUR-1 (later)   p99 read <100ms in continent │
└────────┬───────┘ └────────┬───────┘ └────────┬───────┘ └────────┬───────┘
         │                  │                  │                  │
         ▼                  ▼                  ▼                  ▼
┌────────────────┐ ┌────────────────┐ ┌────────────────┐
│ Tier 2 · Country Edge (PK · AE · SA · UK)                       │
│   - Inference proxy + Redis cache + media CDN                    │
│   - DPA-aware: PII stays in-country                              │
└────────┬───────┘ └────────┬───────┘ └────────┬───────┘
         │                  │                  │
         ▼                  ▼                  ▼
┌────────────────────────────────────────────────────────────────┐
│ Tier 3 · Institution / School Edge (optional · low-bandwidth)   │
│   - Box-form factor · LAN cache · offline-first · hand-sync OK  │
│   - For underserved regions, schools without reliable internet  │
└──────────────────────────────────────────────────────────────────┘
```

### 2.1 Authority rules per tier

| Tier | Read | Write | STL writes | Governance authority |
|---|---|---|---|---|
| T0 Origin | ✅ | ✅ (authoritative) | ✅ ONLY here | DMO + AI Core |
| T1 Continent | ✅ | Async write-forward to T0 | ❌ — read-only replica | Reads governed; writes proxied |
| T2 Country Edge | ✅ | Write-forward (PII transformed per DPA) | ❌ | Reads governed; writes proxied |
| T3 Institution Edge | ✅ (cached) | Buffered → upstream | ❌ | Local enforcement of cached governance state |

**Hard invariant:** STL ledger writes happen at T0 only. Edge tiers buffer events; T0 is the single committer.

---

## 3. Module A · Distributed AI Learning Nodes

### 3.1 Node modes

| Mode | What it serves | Where it runs | Source-of-truth fallback |
|---|---|---|---|
| `FULL` | All inference + all reads | T0 + T1 (continent) | Self |
| `SLIM` | Cached inference + cached reads + feedback enqueue | T2 country edge | Falls back to T1 / T0 on miss |
| `CACHE-ONLY` | Pre-computed responses · curriculum · UI assets | T2 / T3 | T2 then T1 then T0 |
| `OFFLINE-CACHE` | Locally cached lessons + sync queue · NO live LLM | T3 institution edge | Sync window — see §3.4 |

### 3.2 Cache layers (top-down)

```
Browser cache (static UI · short)
   ↓ miss
CDN edge (lessons · public images · long)
   ↓ miss
T2/T3 Redis (per-country) (curriculum · personalized non-PII)
   ↓ miss
T1 ClickHouse / Mongo replica (analytics + memory medium-term)
   ↓ miss
T0 Origin (authoritative)
```

Cache write strategy = **write-through to T0 · read-from-nearest**. Per-key TTL set in F.10 cache contract; no overrides at lower tiers.

### 3.3 Multilingual routing rules

- Per-request locale tag drives node selection (UR/EN PK first → APAC-1 → T0)
- AR locale routes to MENA-1 (Phase 3)
- Fallback chain documented and observable; if a chain link is unhealthy, traffic skips it without violating STL/governance rules
- Multilingual quality metrics (F.7) reported per node

### 3.4 Offline-first contract (T3 only)

```
Offline window: up to 7 days default · 14 days max with founder approval
Allowed offline:
  - View cached lessons + AI explanations pre-fetched while online
  - Run quizzes from cached pool (graded locally · re-graded centrally on resync)
  - Queue feedback events
  - View cached STL (snapshot only · NEVER modify)

NOT allowed offline:
  - New AI tutoring (cached responses only · degraded-mode banner)
  - Money / billing actions
  - STL changes
  - Cross-user / cross-cohort actions
  - Government credential issuance
```

**Resync rules:**
- On reconnect, queued events flush in arrival order
- STL events recomputed at T0 from event log (not from edge "STL state")
- Conflict resolution per §4.4

### 3.5 Health, retirement, replacement
- Every node has heartbeat to T0 every 10s + telemetry to F.12
- Node SLO dashboard visible in F.12 Worldwide Ops Center
- Auto-drain a node from routing if heartbeat misses > 3 (F.13 self-healing)
- Retired node serial archived for audit

---

## 4. Module B · Mesh Synchronization

### 4.1 What gets synchronized + how

| Dataset | Direction | Mode | Authority |
|---|---|---|---|
| Curriculum (F.14) | T0 → all tiers | Pull · versioned · signed | Ministry digital sign-off (F.14) |
| Public content / lessons | T0 → all tiers via CDN | Push + cache | Content team |
| User profile (non-PII parts) | T0 → user-region | Pull on demand | DPA scoped |
| User profile PII | Stays in T2 country | NEVER replicated cross-region | DPA hard lock |
| AI Memory medium-term (F.4) | T0 ⇄ user-region T2 | Async write-forward | F.4 lifecycle |
| STL ledger | T0 only | Read-replicas at T1 (lag-watched) | T0 is sole writer |
| Governance state (DMO policies, kill-switch states) | T0 → all tiers | Push fast (≤5s) | DMO authority |
| Audit chain | T0 originates · T1 mirrors | Append-only replicated | F.13 audit |
| Telemetry | All tiers → T0 (region-tagged) | Stream | F.12 |

### 4.2 Replication mechanisms

```
Postgres (STL · billing · core relational):
   Logical replication T0 → T1 read-replicas
   Replica lag SLO: ≤2s p95 · ≤10s p99
   Lag breach → F.13 alert + auto-fence reads if >30s

MongoDB (AI memory · operational docs):
   Per-collection oplog tailing
   Region-tagged sharding for PII compliance
   Causal-consistency for AI memory reads

Redis (cache):
   Best-effort propagation · TTL-bound
   Loss tolerated · refilled from T0 on miss

ClickHouse (analytics):
   Bulk replication T1 ← T0 (batched 5min)
   Independent local writes for region-only rollups · T0 holds aggregates

Vector store (RAG embeddings):
   Push-based propagation T0 → T1 on rebuild
   Local query at T1 · re-rank via T0 only when needed (F.10)

Object storage (media):
   CDN with origin pull · per-region buckets for PII

Governance state (kill-switch, policies, flags):
   Pub/sub channel from T0 · ≤5s propagation
   Each tier verifies signature before applying
```

### 4.3 Sync SLOs

| Stream | Target lag | Alert threshold |
|---|---|---|
| Governance state | ≤5s | >15s = 🔴 |
| Postgres replica | ≤2s p95 | >10s p99 = 🔴 |
| AI memory | ≤30s | >2 min = 🟡 · >10 min = 🔴 |
| Curriculum push | ≤5 min | >30 min = 🟡 |
| Telemetry → T0 | ≤30s | >2 min = 🟡 |
| CDN warm | best-effort | n/a |

### 4.4 Conflict resolution rules

For events buffered offline that meet origin events:

```
Rule 1 · STL ledger
   T0 always wins · edge events are recomputed against T0 source-of-truth
   Edge cannot generate "rival" STL state

Rule 2 · AI Memory writes
   Last-writer-wins per memory key · with vector-clock tie-break
   Personalization conflicts merged additively where safe (e.g., topic interest counters)

Rule 3 · User profile
   Edge buffered profile change is staged; only applied at T0 after governance check
   PII never replicated cross-region

Rule 4 · Quiz / assessment results
   Edge-graded result is provisional · T0 re-grades on resync · diff goes to audit
   If re-grade differs, T0 result wins · user notified of correction

Rule 5 · Governance state
   T0 push always wins instantly (this is one-way · no upward conflict)

Rule 6 · Money / billing
   NEVER buffered offline · always synchronous to T0 · failure = action denied
```

### 4.5 Idempotency + replay safety
- Every event has UUID-v7 + sourceTier + eventTime
- T0 dedupes within 7-day window
- Replay on reconnect uses these IDs
- Edge cannot retroactively backfill STL events more than 14 days old (anti-tampering)

---

## 5. Failure Modes + Invariants

| Failure | Behavior | User experience |
|---|---|---|
| T1 continent down | Traffic shifts continent or T0 direct | Slight latency bump |
| T2 country edge down | Traffic shifts to T1 then T0 | 200-400ms higher latency |
| T3 institution edge down | LAN clients fall back to T2 | Brief reload · then normal |
| T0 read replica down | Reads served by next-up replica | Transparent |
| T0 primary write down (DR event) | Read-only mode via replicas · STL writes paused | Banner: "service in read-only · resumes shortly" |
| Cross-region link partition | Each side serves cached + own-region writes (deferred to T0) | Some features in degraded mode (per F.13 §3.5) |
| Governance kill-switch fires | Propagates to all tiers ≤5s · feature/region paused | Banner: "feature paused for review" |

**Bedrock invariants (must NEVER break):**
1. STL is monotonic and consistent across tiers · only changes via T0
2. Audit chain is append-only · every tier mirrors but never edits
3. PII boundaries hold under partition (failure cannot leak PII across regions)
4. No edge mode bypasses DMO governance state (governance pushes ALWAYS apply)
5. Money never moves on edge

---

## 6. Cost & Phasing

### 6.1 Cost (Phase 1 · T0 PK + T1 APAC + T2 PK · plus AE shadow)

| Item | Daily | Monthly |
|---|---|---|
| T0 origin cluster | $250 | $7,500 |
| T1 APAC continent | $90 | $2,700 |
| T2 PK country edge | $40 | $1,200 |
| T2 AE (shadow) | $25 | $750 |
| Sync streams + replicas + ClickHouse | $80 | $2,400 |
| CDN (regional) | $40 | $1,200 |
| **Phase 1 mesh total** | **$525/d** | **~$15,750/mo** |

(T3 institution edge boxes not included · separate F.17.5 budget · ~$200-500 per box one-time + $20/mo telemetry)

### 6.2 Phasing

| Stage | Scope | Gate |
|---|---|---|
| F.17.1-Bootstrap | T0 + T1 APAC + T2 PK · core sync streams | All §5 invariants verified in chaos test |
| F.17.1-Beta | + T2 AE shadow · full Module B sync · failover drills | Chaos drills 4 quarters · mean RTO targets met |
| F.17.1-GA | T2 active for AE · launch readiness | Founder approval · 5/5 KPI hold 30 days |
| F.17.2+ | T3 institution edge pilots · expand F.17.3-F.17.12 | Per-phase gates |

---

## 7. Anti-Patterns (FORBIDDEN)

- ❌ Edge tier writing to STL ledger directly
- ❌ Per-region AI Core fork
- ❌ Governance state ignored at edge (every governance push applies or node is fenced)
- ❌ PII replicated cross-region without DPA
- ❌ Offline mode allowing money or billing
- ❌ Edge "fixing up" STL during offline
- ❌ Silent replica drift > 30s without alerting
- ❌ Orchestration that bypasses Origin for STL or governance
- ❌ Two STL values for the same user across tiers
- ❌ Audit chain entries originating outside Origin

---

## 8. Cross-References (no duplication)

| Topic | Source canonical |
|---|---|
| EDU master spec | `EDU-EDUCATION-UNIFIED.md` v1.1 |
| Identity + AI Safety | F.5 |
| Rollout SOP | F.6 |
| AI Quality | F.7 |
| Executive KPI | F.8 |
| Localization governance | F.9 |
| Cost optimization | F.10 (cache contracts referenced) |
| Institution Foundation | F.11 (T3 edge readiness for institutions) |
| Worldwide Ops + AI Ops Center | F.12 (mesh KPIs surface here) |
| Self-Healing + AI Risk Prediction | F.13 (auto-fence · drain · degraded-mode reuse) |
| Government Partnerships | F.14 (curriculum sync source-of-truth) |
| Research Labs | F.15 (no R3 traffic ever runs at T3 offline) |
| Global Intelligence Federation | F.16 (insight bus references mesh transport) |
| Governance docs | `_uploads-source/_governance/01-15-*.md` |

---

## 9. Founder Sign-off Block

```
APPROVED BY:    Muhammad Rafi (Founder)
DATE:           2026-05-08
LOCK STATE:     v1.0 LOCKED
NEXT REVIEW:    Post-Bootstrap chaos drill OR before T2 AE active
SCOPE BOUNDARY: Modules A + B only · DO NOT add Modules C-L
STL WRITER:     T0 only · indefinite · no exceptions
OFFLINE WINDOW: 7 days default · 14 days max with founder approval
GOVERNANCE PUSH: ≤5s SLO · violation = node fenced
```

---

## 10. What's NOT in this canonical (queued)

| Sub-Module | Phase |
|---|---|
| Regional Learning Clusters (deep) | F.17.3 |
| Global STL Synchronization (adversarial · disputes) | F.17.4 |
| Offline Learning Federation (deep) | F.17.5 |
| Cross-Region Failover | F.17.6 |
| Distributed Analytics Mesh | F.17.7 |
| Educational Content Federation | F.17.8 |
| Regional AI Routing (advanced) | F.17.9 |
| Mesh Governance Systems (deep) | F.17.10 |
| Disaster Recovery Mesh | F.17.11 |
| Low-Latency Global Delivery (CDN-class) | F.17.12 |

---

*EHB Technologies (Pvt.) Ltd. — Phase F.17 · EDU Worldwide AI Learning Mesh · Canonical 01 · 2026-05-08*
