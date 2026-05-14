# EDU Knowledge Grid 01 · Global Knowledge Federation + AI Knowledge Routing

> **Phase:** F.20 · EDU Worldwide Knowledge Grid + Civilization-Scale Learning Fabric
> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Authority:** Founder Muhammad Rafi · "Global Knowledge Federation + AI Knowledge Routing"
> **Scope:** ONE PACKET · TWO modules paired — (A) Global Knowledge Federation, (B) AI Knowledge Routing
> **NOT:** Curriculum Sync (deep) · Worldwide Repos · Multilingual Knowledge Access · Research Federation · Content Governance · Learning Pathway Intelligence · Distributed Delivery (advanced) · Knowledge Integrity · Recommendation Federation · Civilization Coordination (deferred F.20.3-F.20.12)

---

## 0. Founder Lock (immutable)

```
KNOWLEDGE
MUST REMAIN
CONNECTED · ACCESSIBLE · AND GOVERNED.

GLOBAL KNOWLEDGE
MUST REMAIN
TRUSTED · ACCESSIBLE · AND VERIFIED.
```

**Five non-negotiable rules:**
1. ONE centralized AI Core (the Grid routes Core knowledge · does NOT replace it)
2. Governance-first (every published knowledge item passes DMO + content governance gate)
3. Multilingual EN/UR Phase 1 · Arabic Phase 3 · regional terminology mapped explicitly
4. Full audit visibility (every knowledge item has source · version · verification chain)
5. STL restrictions enforced (knowledge cannot grant or alter STL · only consumption events)

**Anti-goals (FORBIDDEN):**
- ❌ Decentralized governance (per-region content rules)
- ❌ Fragmented knowledge silos (each region a different EHB)
- ❌ Unsafe educational content (no DMO-approved-by-default)
- ❌ Bypassed educational validation (no AI-only publishing)
- ❌ Source-less knowledge (every item must trace to authority)
- ❌ Unverified AI-generated knowledge promoted to OFFICIAL

---

## 1. Scope & Boundaries

### 1.1 IN SCOPE (this canonical · F.20.1)
- **Module A · Global Knowledge Federation** — knowledge object model · provenance · source-of-truth tagging · cross-region exchange
- **Module B · AI Knowledge Routing** — request → best knowledge node selection · personalized delivery · regional optimization

### 1.2 OUT OF SCOPE → F.20.3-F.20.12 (10 deferred)

### 1.3 ONE-PACKET RULE
A and B paired — Federation defines the data; Routing delivers it. Other 10 modules deferred.

---

## 2. Knowledge Object Model

### 2.1 KnowledgeUnit (KU)

```prisma
model KnowledgeUnit {
  id            String   @id @default(uuid())
  type          KUType   // LESSON | CONCEPT | EXAMPLE | EXERCISE | EXPLAINER | ASSET
  language      String   // BCP-47 (en, ur, ar, ...)
  curriculumRef String?  // FK to F.14 Curriculum if applicable
  subject       String
  level         Int      // grade or program level
  title         String
  body          String   // markdown · multilingual splits live as separate KUs
  assets        Json     // images / audio / video refs
  source        Json     // { authority: "MOFEPT" | "EHB" | "AI", versionRef, citations[] }
  trustScore    Float    // 0-100 · F.20.10 Knowledge Integrity computes
  status        KUStatus // DRAFT | REVIEW | OFFICIAL | DEPRECATED | QUARANTINED
  governanceTags Json    // DMO classifications
  hashSignature String   // detached signature
  publishedBy   String
  publishedAt   DateTime?
  updatedAt     DateTime @updatedAt
  derivations   KUDerivation[]
  audits        KUAudit[]
  @@index([subject, level, language, status])
}

model KUDerivation {
  id           String  @id @default(uuid())
  parentKUId   String
  childKUId    String
  derivationType String // TRANSLATION | REGIONAL_ADAPTATION | SIMPLIFICATION | EXAM_PREP
  reviewerUserId String
  reviewedAt   DateTime
}

model KUAudit {
  id          String   @id @default(uuid())
  kuId        String
  event       String
  actor       String
  payload     Json
  hashPrev    String
  hashThis    String
  occurredAt  DateTime @default(now())
}

enum KUType    { LESSON CONCEPT EXAMPLE EXERCISE EXPLAINER ASSET }
enum KUStatus  { DRAFT REVIEW OFFICIAL DEPRECATED QUARANTINED }
```

**Total new tables:** 3 (KnowledgeUnit · KUDerivation · KUAudit).

### 2.2 Source-of-truth tags

| Source class | Authority | Trust contribution | Audit requirement |
|---|---|---|---|
| `MINISTRY` | Government per F.14 | High (≥80) base | Ministry digital sign-off |
| `EHB_CURATED` | EHB content team + CRB-cert reviewer | Medium-high (≥70) base | DMO content review |
| `INSTITUTION_CONTRIBUTED` | F.11 institution-supplied | Medium (≥50) base | Institution + DMO review |
| `AI_GENERATED` | AI-drafted, human-reviewed | Up to (≥60) only after CRB-reviewer + hallucination check (F.7) | Full chain · F.7 + F.13 explainability |
| `RESEARCH_DERIVED` | F.15 research output | Medium (≥40) until widely validated | REB approval · F.15 promotion gate |
| `EXTERNAL_REFERENCED` | Cited public source | Variable · cited only · not copied | Citation lock |

**Hard rule:** No KU goes OFFICIAL without status review · DMO approval · trust score ≥60.

### 2.3 Provenance + verification chain

Every KU stores:
- Origin source class
- Citations (other KU IDs or external refs with retrieval timestamp)
- Reviewer chain (CRB-cert reviewers · their roles · timestamps)
- Hallucination check result (for AI_GENERATED)
- Derivation parent (if translation/adaptation)
- Hash chained to all above

---

## 3. Module A · Global Knowledge Federation

### 3.1 Federation rules (consistent with F.16 Insight Federation)

- KUs published at T0 Origin (per F.17 mesh)
- Replicated read-only to T1 · cached at T2 · packed for T3 (per F.19 offline)
- PII never embedded in KU
- Region-bound KUs flagged (e.g., region-specific examples) · respects DPA / cultural rules
- Cross-region knowledge exchange via signed transfer + DMO review
- Withdrawal propagates across all tiers ≤5min (faster than governance push? NO — same SLO)

### 3.2 Knowledge categories Phase 1

| Category | Source mix | Volume target Phase 1 |
|---|---|---|
| Curriculum-aligned lessons | MINISTRY + EHB_CURATED | 5,000 KUs (Math + Science + Urdu + English G1-G12) |
| Concept explainers | EHB_CURATED + AI_GENERATED (reviewed) | 2,000 |
| Worked examples | EHB_CURATED | 3,000 |
| Practice exercises | EHB_CURATED + AI_GENERATED (reviewed) | 6,000 |
| Multilingual derivations | derivations of above | ~70% of source count |

### 3.3 Withdrawal + recall

- Quarantine state for KUs with quality issues · withdraws from routing
- Recall workflow: identify · DMO review · withdraw · audit · publish "recall notice" KU
- Institution + ministry tenants notified within 5 min

---

## 4. Module B · AI Knowledge Routing

### 4.1 Request → KU resolution

```
User request (curriculum + lesson + language + level + locale)
   ↓
Router input:
  - User context (cohort · region · current STL · learning history)
  - Curriculum ref (F.14)
  - Network class (F.19)
  - Personalization (F.4 memory)
  ↓
Candidate KU set (status=OFFICIAL · trust ≥ threshold)
   ↓
Re-rank:
  - Curriculum alignment match
  - Trust score
  - Language exact match preferred
  - Network-class fit (e.g., text-first if NC-C)
  - Recency (prefer current curriculum version)
  - Cohort fit (e.g., difficulty target)
   ↓
Top-K selection (default K=3)
   ↓
Personalization layer (F.4) applies
   ↓
Delivery (per F.17 mesh tier)
```

### 4.2 Trust threshold per use

| Use case | Min trust | Notes |
|---|---|---|
| Mainline lesson | 70 | OFFICIAL only |
| Practice exercise | 60 | OFFICIAL · AI-generated allowed if reviewed |
| Concept explainer (alt) | 60 | Allowed alternatives |
| Exam prep | 75 | Higher bar · ministry alignment must match |
| Recommendation surface | 65 | With label of source class |

### 4.3 Personalization (governed)
- Personalization adjusts difficulty + ordering · NEVER content veracity
- AI-generated personalized text shown with "AI-assisted · reviewed" label when status=AI_GENERATED
- F.13 hallucination guardrails apply (block on flag)

### 4.4 Latency targets (per F.10)

| Network class | KU resolution p95 |
|---|---|
| NC-A | <300ms |
| NC-B | <800ms |
| NC-C | <2000ms |
| NC-D | served from offline pack · <100ms local |
| NC-OFFLINE | offline pack only |

### 4.5 Multilingual path
- Exact-match language KU preferred
- If absent: derivation lookup (TRANSLATION) at OFFICIAL status · else fallback chain (UR ↔ EN, AR ↔ EN Phase 3)
- Never auto-MT at runtime for OFFICIAL surface · use only pre-reviewed derivations
- Term-glossary applied per region (cultural adaptation)

---

## 5. Bedrock Invariants

1. No KU goes OFFICIAL without DMO approval + trust ≥60
2. AI_GENERATED KUs require F.7 hallucination clear + CRB-reviewer
3. Quarantine propagates to all tiers ≤5 min
4. Personalization NEVER alters factual content · only ordering / difficulty
5. Withdrawal + recall hash-chained to F.13 audit
6. PII never embedded in any KU

---

## 6. Cost & Phasing

| Item | Monthly |
|---|---|
| KU storage + indexing | $1,000 |
| Routing service compute | $800 |
| Pre-reviewed translation pipeline (CRB-cert reviewers · Phase 1: EN+UR) | $3,000 |
| Vector index for KU semantic match | $500 |
| Trust score recompute | $200 |
| **Total Phase 1** | **~$5,500/mo** |

Phasing: Bootstrap (5,000 KU baseline · OFFICIAL Math+English G1-G5) · Beta (+ science · multilingual derivations) · GA (full Phase 1 catalog) · expansion to F.20.3-F.20.12.

---

## 7. Anti-Patterns (FORBIDDEN)

- ❌ Per-region OFFICIAL content rules diverging from DMO
- ❌ AI-generated content auto-promoted without reviewer
- ❌ Source-less knowledge in OFFICIAL
- ❌ Personalization altering factual claims
- ❌ Runtime auto-translation for OFFICIAL surfaces
- ❌ KU embedding PII
- ❌ Trust score override outside DMO governance
- ❌ Recall delay >5 min
- ❌ Hidden re-ranking signals (must be observable)
- ❌ Region-specific "alternative facts" KUs

---

## 8. Cross-References

F.4 (memory consumes KU IDs) · F.5 (safety) · F.7 (hallucination gate) · F.10 (cache · routing cost) · F.11 (institution-contributed source class) · F.12 (KU KPI surface) · F.13 (autonomy gating · explainability) · F.14 (ministry source-of-truth + curriculum) · F.15 (research-derived source class · promotion gate) · F.16 (federation discipline) · F.17 (mesh delivery) · F.19 (low-bandwidth + offline pack composition) · DMO master.

---

## 9. Founder Sign-off

```
APPROVED:       Muhammad Rafi · 2026-05-08
LOCK STATE:     v1.0 LOCKED
SCOPE:          Modules A + B only · F.20.3-F.20.12 deferred
TRUST FLOOR:    OFFICIAL ≥60 · mainline lessons ≥70 · exam prep ≥75
AI_GENERATED:   only via reviewer + hallucination gate · never auto-published
RECALL SLO:     ≤5 min global propagation
```

---

## 10. What's NOT in this canonical (queued)

F.20.3 Curriculum Sync Deep · F.20.4 Worldwide Repos · F.20.5 Multilingual Knowledge Access · F.20.6 Research Federation · F.20.7 Content Governance · F.20.8 Learning Pathway Intelligence · F.20.9 Distributed Delivery Advanced · F.20.10 Knowledge Integrity · F.20.11 Recommendation Federation · F.20.12 Civilization Coordination.

---

*EHB Technologies (Pvt.) Ltd. — Phase F.20 · EDU Knowledge Grid · Canonical 01 · 2026-05-08*
