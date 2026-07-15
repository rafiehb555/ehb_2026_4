# EDU Research 01 · AI Research Labs + Experimental Sandbox Architecture

> **Phase:** F.15 · EDU Research Labs + Innovation Ecosystem
> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Authority:** Founder Muhammad Rafi · "AI Research Labs + Experimental Sandbox Architecture"
> **Scope:** ONE PACKET · TWO modules paired — (A) AI Research Labs, (B) Experimental Sandbox
> **NOT:** Learning Science Labs · Cognitive Analytics · Multilingual AI Research · Governance Research · STL Research · Innovation Labs · AI Benchmarks · Research Governance (deep) · University Partnerships · Innovation Pipelines (deferred to F.15.3-F.15.12)

---

## 0. Founder Lock (immutable)

```
LONG-TERM AI LEADERSHIP
REQUIRES
CONTINUOUS RESEARCH.

INNOVATION
MUST ALWAYS
REMAIN GOVERNED.
```

**Five non-negotiable rules:**
1. ONE centralized AI Core (research outputs flow back through Core · no shadow AI)
2. Governance-first (every experiment has registered hypothesis · approval · audit · rollback)
3. Multilingual EN/UR Phase 1 · Arabic Phase 3 · research data localization respected
4. Full audit visibility (every experiment observable · every dataset traceable)
5. STL restrictions enforced (no experiment can manipulate user-visible STL)

**Anti-goals (FORBIDDEN):**
- ❌ Uncontrolled experimentation in production traffic
- ❌ Governance bypass for "exciting research"
- ❌ Unsafe research AI exposed to real students
- ❌ Fragmented AI intelligence (per-lab models that diverge from Core)
- ❌ Hidden experiments (every active experiment registered + observable)
- ❌ Researcher self-promotion to production without DMO + Quality + Founder gate

---

## 1. Scope & Boundaries

### 1.1 IN SCOPE (this canonical · F.15.1)
- **Module A · AI Research Labs** — lab structure · researcher roles · experiment registry · hypothesis-to-publication lifecycle
- **Module B · Experimental Sandbox** — isolation tiers · feature-flag system · safety gates · rollback contracts · production promotion criteria

### 1.2 OUT OF SCOPE (separate canonicals)
- Learning Science Labs → F.15.3
- Cognitive Analytics Research → F.15.4
- Multilingual AI Research → F.15.5
- Governance Research → F.15.6
- STL Research → F.15.7
- Educational Innovation Labs → F.15.8
- AI Benchmarking Systems → F.15.9
- Research Governance (deep) → F.15.10
- University Partnerships → F.15.11
- Innovation Pipelines → F.15.12

### 1.3 ONE-PACKET RULE
Modules A and B paired because labs **only act through sandbox** (no lab gets direct production access). Other 10 research modules deferred.

---

## 2. Research Authority Tier Matrix (R0-R4)

> Mirrors AI Authority Tiers (A0-A4 from F.13). Every experiment declares its tier.

| Tier | Name | Where it runs | Data | Approval gate |
|---|---|---|---|---|
| **R0** | Offline | Local lab · synthetic data only | Synthetic / public | Lab Lead approval |
| **R1** | Offline w/ historic data | Lab · historic redacted | Historic-anonymized | Lab Lead + Data Steward |
| **R2** | Sandbox shadow | Production-shadow traffic · NO user impact | Live shadow (read-only) | Lab Lead + DMO + Quality |
| **R3** | Sandbox limited | Live traffic, ≤1% volume, opt-in cohorts | Live (with consent) | DMO + Quality + Founder |
| **R4** | Production rollout | Beyond 1% / general availability | Live full | EXIT FROM RESEARCH · enters Rollout (F.6) |

**Hard locks:**
- No experiment auto-promotes from R3 to R4 — promotion is an explicit Rollout phase per F.6
- R4 is NOT a research tier — it's the production runway · research lab loses ownership at this point
- An experiment can be paused at any tier instantly via the kill switch (F.13 §5)

---

## 3. Module A · AI Research Labs

### 3.1 Lab structure (Phase 1 lock)

Two labs only · prevents fragmentation:

```
EHB Research (root)
├── Lab Alpha · AI Teaching Lab          ← AI tutor · adaptive learning · personalization
└── Lab Beta · Multilingual + Low-Resource Lab  ← Urdu/Arabic · low-bandwidth · regional
```

Future labs (Phase 2+ · founder approval each):
- Lab Gamma · Governance & Safety Research
- Lab Delta · Learning Science (with university partner)
- Lab Epsilon · Cognitive Analytics

### 3.2 Researcher roles

| Role | PSS | CRB | Authority |
|---|---|---|---|
| `LAB_LEAD` | L8 | `crb_research_lead` | Approve R0-R1 · request R2-R3 |
| `RESEARCHER` | L6 | `crb_researcher` | Run R0-R1 with Lead approval |
| `DATA_STEWARD` | L8 | `crb_data_steward` | Sole approver of historic data access |
| `RESEARCH_QC` | L7 | `crb_research_qc` | Independent reviewer · separate from researcher |
| `EXTERNAL_COLLABORATOR` | L4 contractor | NDA + scoped CRB | Read-only sandbox · NO production data |
| `FOUNDER` | n/a | n/a | Override + R3 approver |

**Conflict-of-interest rule:** researcher who designs an experiment cannot be its QC reviewer.

### 3.3 Experiment registry (single source of truth for all live experiments)

```prisma
model Experiment {
  id              String   @id @default(uuid())
  code            String   @unique  // EXP-EDU-2026-001
  labId           String
  title           String
  hypothesis      String   // PRE-REGISTERED · cannot edit after activation
  prediction      String
  metric          Json     // primary + guardrails
  tier            ResearchTier   // R0 | R1 | R2 | R3
  status          ExperimentStatus  // DRAFT | REGISTERED | ACTIVE | PAUSED | COMPLETED | CANCELLED
  approvers       Json     // {labLead, qc, dmo?, founder?}
  consentRequired Boolean
  cohortRules     Json     // who's in / out
  startAt         DateTime?
  endAt           DateTime?
  killSwitch      Json     // who can pause + how
  registeredHash  String   // hash of pre-registration
  result          Json?    // recorded post-completion
  reproducibility Json?    // seed · code commit · data snapshot
  createdAt       DateTime @default(now())
  audits          ExperimentAudit[]
  @@index([status, tier])
}

model ExperimentAudit {
  id          String   @id @default(uuid())
  experimentId String
  event       String   // STATUS_CHANGE | METRIC_VIEWED | RESULT_FROZEN | PROMOTED ...
  actor       String
  payload     Json
  hashPrev    String
  hashThis    String
  occurredAt  DateTime @default(now())
}

enum ResearchTier      { R0 R1 R2 R3 }
enum ExperimentStatus  { DRAFT REGISTERED ACTIVE PAUSED COMPLETED CANCELLED }
```

**Total new tables:** 2 (`Experiment`, `ExperimentAudit`).

### 3.4 Pre-registration discipline (anti-p-hacking)

- Hypothesis · primary metric · guardrails · cohort rules · stop conditions all locked at REGISTERED status
- Once ACTIVE, only stop conditions and kill-switch can be invoked · NOT hypothesis or primary metric
- Result hash chained · auditable
- Failed predictions are **published internally** (no quiet abandonment)

### 3.5 Hypothesis → Publication lifecycle

```
1. PROPOSE         (DRAFT) — researcher writes pre-registration
2. REVIEW          — QC (independent) reviews · DMO + Quality if R2+ · Founder if R3
3. REGISTER        — hash + sign · stored immutably · gets EXP code
4. PROVISION       — sandbox env created · feature flags wired · cohort rules deployed
5. ACTIVATE        — experiment runs at declared tier
6. MONITOR         — live dashboards · guardrails auto-enforce kill if breached
7. COMPLETE        — frozen at endAt OR stop condition · results recorded
8. ANALYZE         — independent QC review of results
9. PUBLISH (internal) — internal report · all results good or bad
10. PROMOTE/SHELVE — if positive: handoff to Rollout (F.6) · if not: archived publicly internally
```

### 3.6 Stop conditions (mandatory in every registration)

Every experiment MUST declare:
- Hard stop (e.g., quality drop >X% · safety incident · user-complaint spike)
- Soft stop (e.g., effect size below MDE · enrollment too slow)
- Kill switch operator (Lab Lead + DMO + Founder · any can trigger)

---

## 4. Module B · Experimental Sandbox

### 4.1 Sandbox tiers (mapped to research tiers)

| Sandbox tier | Maps to | Isolation | Data | Production blast-radius |
|---|---|---|---|---|
| **S0 · Local** | R0 | Lab laptop / private cluster | Synthetic only | None |
| **S1 · Offline staging** | R1 | Pre-prod staging env | Historic-anonymized snapshot | None |
| **S2 · Shadow** | R2 | Production sidecar · receives mirrored traffic | Live read-only · output discarded | None (output not shown to users) |
| **S3 · Live cohort** | R3 | Production with feature-flag gate | Live (consented cohort) | ≤1% by default · max 5% with founder lock |

### 4.2 Isolation guarantees (technical)

| Guarantee | S0 | S1 | S2 | S3 |
|---|---|---|---|---|
| Cannot write to prod DB | ✅ | ✅ | ✅ | partial (cohort-tagged writes only) |
| Cannot send to real users | ✅ | ✅ | ✅ | ❌ — can send to consented cohort |
| Cannot affect billing | ✅ | ✅ | ✅ | ✅ |
| Cannot affect STL of any user | ✅ | ✅ | ✅ | ✅ (STL events from S3 cohort flagged + suppressed unless promoted) |
| Cannot leak PII out of region | ✅ | ✅ | ✅ | ✅ |
| Audit-logged | ✅ | ✅ | ✅ | ✅ |

**STL safety lock:** experimental code CANNOT write to STL ledger. S3 produces "shadow STL events" stored separately; only on R4 promotion does aggregated calibration occur · DMO-approved.

### 4.3 Feature-flag system

```
flag.id          unique
flag.experimentId optional FK → Experiment
flag.scope       GLOBAL | REGION | INSTITUTION | COHORT | USER
flag.rule        JSON predicate (cohort SQL · institution list · user salt-hashed)
flag.tier        S0..S3
flag.killOn      conditions
flag.observability hooks (must-emit metric set)
```

**Discipline:**
- Every flag has owner · expiry · default-off rule · auto-archive after experiment COMPLETE
- Flags >90 days without owner change auto-flagged for cleanup (F.13 self-healing module integration)
- Flag changes hash-chained (tamper detection)

### 4.4 Rollback contract (every R2/R3 experiment)

```
Pre-experiment:
  Capture: metric baseline · prompt version · cache state · model version

During:
  Continuous diff vs baseline
  Auto-pause on guardrail breach (latency · quality · hallucination · refund · NPS)

Stop event:
  Single-button revert: flag → off · prompt version → baseline · cache → flush cohort
  Audit-logged with cause
  Founder + DMO notified within 60s if R3
```

### 4.5 Production promotion criteria (research → rollout handoff)

Promotion to R4 (production rollout) is the boundary where research ends. Required:

1. Frozen result with QC sign-off
2. Effect size ≥ pre-registered MDE
3. No guardrail breach during full duration
4. DMO compliance review pass
5. Quality team sign-off (F.7 hallucination + multilingual quality OK)
6. Founder approval
7. Hand-off package to Rollout (F.6) with rollback runbook

If any one of the seven fails → SHELVED (not abandoned · archived with reason).

### 4.6 Cohort + consent rules (S3 only)

- Opt-in **explicit** for any user-impacting experiment (not buried in ToS · separate consent moment)
- Children (< 18): parent consent required · DMO child-safeguarding review
- Vulnerable cohorts: opt-in only · cannot be auto-cohorted
- Right to withdraw at any time · withdrawal removes from cohort within 24h
- Consent records stored 7y · DPA-compliant per F.14 §6

---

## 5. Data Ethics & IRB-Equivalent

EHB **Research Ethics Board (REB)**:
- 5 members: 2 EHB internal (DMO + Quality), 2 external academics, 1 community representative (parent · educator)
- Reviews any R2+ involving humans
- Required outputs: ethics approval · risk class · review log
- Standing meeting weekly (Phase 1) · async approval for R0/R1

**Data classes:**
| Class | Use | Storage |
|---|---|---|
| Synthetic | All R0 | Lab |
| Public | Open datasets | Lab + Hugging Face mirror |
| Historic-anon | R1 with steward approval | Encrypted research bucket · access logged |
| Live shadow | R2 read-only | In-region · 30d retention |
| Live cohort | R3 with consent | In-region · per-DPA |

---

## 6. Cost & Phasing

### 6.1 Cost (Phase 1 with 2 labs)

| Item | Daily | Monthly |
|---|---|---|
| Lab compute (GPU spot · burst) | $80 | $2,400 |
| Sandbox staging env | $50 | $1,500 |
| Shadow traffic mirror infra | $40 | $1,200 |
| Experiment registry + audit | $10 | $300 |
| External REB members (stipend) | n/a | $1,200 |
| **Total Module A+B** | **$180/d** | **~$6,600/mo** |

### 6.2 Phasing

| Stage | Scope | Gate |
|---|---|---|
| F.15.1-Bootstrap | Lab Alpha only · R0/R1 only | 5 successful R0 experiments |
| F.15.1-Beta | + R2 shadow · Lab Alpha & Beta | DMO + Quality sign-off |
| F.15.1-GA | R3 enabled (≤1%) · REB standing | Founder approval · ethics review pass |
| F.15.2+ | Add Lab Gamma/Delta/Epsilon | Per-lab founder approval |

---

## 7. Anti-Patterns (FORBIDDEN)

- ❌ Live experiment without registration entry
- ❌ Researcher = QC reviewer for own experiment
- ❌ Editing hypothesis or primary metric after ACTIVE
- ❌ Suppressing negative results ("didn't work, no record")
- ❌ Direct production deploy from a lab (must go via Rollout F.6)
- ❌ Using STL ledger for experimental writes
- ❌ R3 cohort assignment without explicit consent
- ❌ Any experiment with hidden "kill-switch only by founder" (must replicate to DMO + Lab Lead)
- ❌ Per-lab AI model that diverges from Core without explicit migration plan
- ❌ Reading raw PII outside steward-approved purpose

---

## 8. Cross-References (no duplication)

| Topic | Source canonical |
|---|---|
| EDU master spec | `EDU-EDUCATION-UNIFIED.md` v1.1 |
| Identity + AI Safety | F.5 |
| Rollout SOP | F.6 (research handoff target) |
| AI Quality + Hallucination | F.7 |
| Executive KPI | F.8 |
| Localization governance | F.9 |
| Cost & inference routing | F.10 |
| Institution Foundation | F.11 |
| Worldwide Ops + AI Ops Center | F.12 |
| Self-Healing + AI Risk Prediction | F.13 (kill-switch reuse · flag cleanup automation) |
| Government Partnerships | F.14 (academic ministry coordination) |
| DMO master | `3-departments/DMO.md` |
| Governance docs | `_uploads-source/_governance/01-15-*.md` |

---

## 9. Founder Sign-off Block

```
APPROVED BY:    Muhammad Rafi (Founder)
DATE:           2026-05-08
LOCK STATE:     v1.0 LOCKED
NEXT REVIEW:    Post-Bootstrap (5 successful R0 experiments) before R2 enable
SCOPE BOUNDARY: Modules A + B only · DO NOT add Modules C-L
LAB LIMIT:      Phase 1 = Lab Alpha + Lab Beta only · new labs need founder approval
R3 BLAST RADIUS: ≤1% default · max 5% with founder lock
R4 STATUS:      Not a research tier · belongs to Rollout (F.6)
```

---

## 10. What's NOT in this canonical (queued)

| Sub-Module | Phase |
|---|---|
| Learning Science Labs | F.15.3 |
| Cognitive Analytics Research | F.15.4 |
| Multilingual AI Research | F.15.5 |
| Governance Research | F.15.6 |
| STL Research | F.15.7 |
| Educational Innovation Labs | F.15.8 |
| AI Benchmarking Systems | F.15.9 |
| Research Governance (deep) | F.15.10 |
| University Partnerships | F.15.11 |
| Innovation Pipelines | F.15.12 |

---

*EHB Technologies (Pvt.) Ltd. — Phase F.15 · EDU Research Labs · Canonical 01 · 2026-05-08*
