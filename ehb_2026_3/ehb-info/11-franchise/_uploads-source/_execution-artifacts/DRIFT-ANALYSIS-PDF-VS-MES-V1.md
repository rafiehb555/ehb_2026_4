# 🚨 DRIFT ANALYSIS — Founder PDF vs Locked MES

> **Status:** 🟢 **RESOLVED** · 2026-05-06 (evening · Round 9) · Founder picked **Option C hybrid**
> **Resolution applied to:** `_active-v2.0/PHASE-1-MES-ARCHITECTURE.md` v1.0 → v1.1
> **Q19.1-Q19.8 all answered per Option C** (see resolution table at bottom)
> **Sources compared:**
> - **Source A:** `2026-05-06-execution-artifacts.pdf` (294 pages · founder upload · Round 9)
> - **Source B:** `_active-v2.0/PHASE-1-MES-ARCHITECTURE.md` (LOCKED Round 8 afternoon · founder MES directive)
> - **Source C:** `_active-v2.0/EHB-FRANCHISE-CANONICAL-V2.md` (LOCKED 2026-05-06 morning)
> - **Source D:** `_active-v2.0/STL-SCORE-MAPPING-V2.md` (LOCKED Round 6/7)
>
> **Per Skill v2.0 Rule 4:** When sources disagree, STOP and ask founder. Do NOT silently merge.

---

## 🔍 ORIGIN HYPOTHESIS

The PDF appears to be authored by **another AI session** (likely a different Claude session continuing the IAEB blueprint from yesterday morning) **before the MES directive was issued** (yesterday afternoon · Round 8).

Evidence:
- PDF self-describes as "Phase 1 — Core System Schema" but the schema is *richer* than what the MES directive allowed.
- PDF mentions concepts the MES explicitly deferred: full risk service, AI gateway, workflow engine, event sourcing, 10 microservices.
- PDF uses **STL `stl_level INT`** column directly on `users` and `franchises` tables — pre-dual-mapping era (Round 6 lock made this DEPRECATED).
- PDF auth is **email + password_hash** — pre-Q10 era when CNIC + phone OTP was locked.
- PDF franchise hierarchy in DDL is **`type ENUM('sub','master','country')` + role 'agent'** — implicitly **5-tier**, contradicting v2.0 4-tier lock.

**Conclusion:** PDF is *good engineering content* but built against an *older snapshot* of the model. It needs reconciliation with the locks made yesterday afternoon.

---

## 📊 DRIFT TABLE · MES (locked) vs PDF (new)

### A · Identity & Hierarchy

| Topic | MES (LOCKED) | PDF (new) | Drift severity |
|-------|--------------|-----------|----------------|
| Primary keys | `BIGSERIAL` | `UUID` | 🟡 Medium · either works · UUID better for distributed/external IDs |
| User auth | CNIC + phone OTP (Q10 era) | email + password_hash + OTP verify | 🔴 **High** · contradicts founder's Pakistan-first SECP design |
| User table extra columns | none beyond cnic/phone/role | `stl_level INT`, `risk_level INT` directly on user | 🟡 Medium · PDF stores STL on user (denormalized) · MES stores `performance_score` on franchise |
| Roles enum | `customer`, `agent`, `sub`, `master`, `core` (5) | `user`, `agent`, `sub`, `master`, `country`, `core` (6) | 🔴 **High** · PDF adds **'country'** tier ⇒ 5-franchise-tier model |
| Franchise tier enum | 4 tiers (Head Office, Master, Sub, Agent) | 3 franchise types (`'sub','master','country'`) + agent via user role | 🔴 **High** · contradicts `EHB-FRANCHISE-CANONICAL-V2 §3` (4-tier locked) |
| Verifications V1-V5 | not in MES (CNIC + OTP only) | separate `verifications` table with V1-V5 levels | 🟡 Medium · MES Phase 1 doesn't need; Phase 2 picks up via DSIF-UAF |
| Sessions table | not in MES (stateless JWT) | `sessions(device_hash, ip_address, expires_at)` | 🟢 Low · either works · adding it doesn't break MES |

### B · Settlement Architecture (HIGHEST IMPACT)

| Topic | MES (LOCKED) | PDF (new) | Drift severity |
|-------|--------------|-----------|----------------|
| Split structure | **5-way external**: HQ 50% · Sub 20% · Master 10% · Agent 10% · Reserve 10% | **4-way external**: `seller_amount`, `rider_amount`, `franchise_pool`, `ehb_amount` | 🔴 **CRITICAL** · contradicts locked Round 3 founder Q3.x decisions |
| Sub internal split | 5-way: Owner 40 / Sales 25 / Support 15 / Office 10 / Tax 10 | not specified · `franchise_pool` is undivided | 🔴 **CRITICAL** · PDF erases the locked Sub internal split |
| Edge cases Q3.1-3.5 | hard-coded (agent-less → reserve gets 20% · master-less → escrow per-territory) | not addressed | 🔴 **High** · Round 3 locks lost in PDF |
| Escrow table | inline (wallet `owner_type='escrow'`) | separate `escrow` table with `held/released/frozen` status | 🟡 Medium · PDF approach is cleaner DB-wise · either compatible |
| Settlement splits | inline columns (`hq_pkr`, `sub_pkr`, etc.) | normalized `settlement_splits(recipient_type, recipient_id, percentage, amount)` | 🟢 Low · just normalization preference |
| Rider amount | NOT in MES (delivery is offline · no riders in Phase 1) | `rider_amount NUMERIC` first-class | 🔴 **High** · PDF re-introduces rider economy that MES explicitly excluded |

### C · STL / Score

| Topic | MES (LOCKED) | PDF (new) | Drift severity |
|-------|--------------|-----------|----------------|
| Storage | `performance_score SMALLINT` 0-100 on franchises | `stl_level INT` on users + franchises | 🔴 **CRITICAL** · contradicts Round 6/7 dual-mode mapping lock |
| Display | dual-mode: Score 0-100 + STL L1-L10 derived | only `stl_level INT` (loses 0-100 granularity) | 🔴 **High** |
| History tracking | `score_history` per franchise | `stl_history` per any entity_id (more general) + `stl_scores` per entity | 🟡 Medium · PDF more flexible · MES sufficient for Phase 1 |
| Update trigger | daily cron (formula: Rating 30% + Speed 25% + Completion 25% + Complaints 20%) | "triggered by audit outcomes / risk events / order completion" (real-time) | 🟡 Medium · real-time is harder · daily cron is MES-appropriate |

### D · Risk / Fraud / Audit

| Topic | MES (LOCKED) | PDF (new) | Drift severity |
|-------|--------------|-----------|----------------|
| Fraud rules | 4 hard-coded rules (DUP_DEVICE, HIGH_REFUND, COMPLAINT_CLUSTER, VELOCITY) | full `risk_events` table + Risk Service API + `POST /risk/check` middleware | 🔴 **High** · PDF builds full ERFIS · MES explicitly defers ERFIS to Phase 2 |
| Audit log | `audit_events` (event_id, actor_id, action, target, payload_json, hash_prev, hash_self) | `audit_logs` (actor_id, action, target_type, target_id, metadata, hash_prev) | 🟢 Low · structurally equivalent · just column naming |
| Hash chain | `hash_self` + `hash_prev` (two columns) | only `hash_prev` | 🟡 Medium · MES more rigorous |
| Audit middleware | not specified (route-level explicit calls) | global Express middleware logging every request | 🟡 Medium · PDF cleaner · either works |

### E · Services / Architecture

| Topic | MES (LOCKED) | PDF (new) | Drift severity |
|-------|--------------|-----------|----------------|
| Service count | 1 monolith Express API on port 5000 | **10 microservices** (auth, identity, order, wallet, settlement, stl, risk, audit, workflow, ai-gateway) | 🔴 **CRITICAL** · contradicts MES "no premature optimization · synchronous settlement is fine for 5 Subs" |
| API Gateway | DO Load Balancer (locked Q10.3) | not specified · implied via service mesh | 🟡 Medium |
| Event bus | none in MES | Redis pub/sub event bus + queue | 🔴 **High** · MES explicitly excludes Redis from Phase 1 |
| AI Gateway | not in MES (no AI Match in Phase 1) | `POST /ai/query` first-class service | 🔴 **High** · MES excludes AI from Phase 1 |
| Workflow engine | not in MES (linear order workflow) | `POST /workflow/trigger` + `GET /workflow/tasks` service | 🔴 **High** · MES uses inline state transitions |

### F · API Contracts

| Topic | MES (LOCKED) | PDF (new) | Drift severity |
|-------|--------------|-----------|----------------|
| Endpoint count | 15 hard-listed | ~25+ across 10 services (auth, identity, orders, wallet, settlement, stl, risk, audit, workflow, ai) | 🔴 **High** |
| Versioning | not specified in MES | `/api/v1/` prefix · "no breaking changes without version" | 🟢 Low · adoptable in MES without scope expansion |
| Error format | not specified | `{ error: { code, message } }` standard | 🟢 Low · adoptable |
| Rate limiting | not in MES | per-endpoint rate limits | 🟡 Medium · arguably needed but MES excluded for simplicity |
| Middleware stack | JWT only | auth → permission → risk → audit (4 layers) | 🔴 **High** · PDF middleware = full AAMPE which MES defers |

### G · Frontend / Admin

| Topic | MES (LOCKED) | PDF (new) | Drift severity |
|-------|--------------|-----------|----------------|
| Dashboard scope | 1 page · 3 numbers · 1 chart · 1 table | full admin panel architecture · multiple panels · franchise panels · AI interface · control system | 🔴 **CRITICAL** · PDF blows past MES "minimal dashboard" rule |

---

## 🧮 DRIFT SEVERITY SUMMARY

| Severity | Count | What it means |
|----------|------:|---------------|
| 🔴 **Critical / High** | **15** | Direct contradiction with locked v2.0 founder decisions |
| 🟡 Medium | **8** | Different approach · either works · need preference |
| 🟢 Low | **5** | Compatible additions · could be adopted into MES without breaking |

**Total drift points:** 28

---

## 🎯 RECOMMENDED RESOLUTION

### My recommendation: **Option A — MES wins (PDF becomes Phase 2 reference)**

**Why:**
1. MES was locked LATER (Round 8 afternoon) than the PDF was authored. Latest founder decision wins per Skill v2.0 Source-of-Truth Hierarchy.
2. MES directly reflects founder's verbatim words: *"Tum system bana chuke ho · Ab tumhe usay chalana hai"* and the explicit "DO NOT IMPLEMENT full AAMPE / ERFIS / UATIG / AI predictive / deep automation" rule.
3. PDF re-introduces: 10 microservices · Redis event bus · workflow engine · AI Gateway · risk middleware · event sourcing — **all things MES explicitly excluded**.
4. PDF settlement structure (4-way: seller/rider/franchise_pool/ehb) **erases** Round 3 locks (5-way 50/20/10/10/10 + Sub internal 40/25/15/10/10).
5. Building the PDF version inside 30 days is **not realistic** for the locked pilot deadline (June 5).

**Action if Option A picked:**
- Mark `2026-05-06-execution-artifacts.pdf` as **Phase 2 reference** (similar to docs 05-15 in `_governance/`).
- Cherry-pick LOW-severity additions into MES (UUID PKs · API versioning · error format standard · audit middleware pattern) — these don't break scope.
- Defer all CRITICAL/HIGH items to Phase 2 (post-pilot).

### Option B — PDF wins (MES revised upward)

Means: revoke MES directive · build the richer 10-microservice architecture · accept 60-90 day deploy instead of 30 · expand pilot scope.

**Trade-off:** more capable system but ships ~2-3 months later. Pilot risk: longer time before market validation.

### Option C — Hybrid (recommended cherry-pick)

Adopt these **PDF additions into MES** (low/medium drift, valuable):
- ✅ UUID primary keys (replace `BIGSERIAL`)
- ✅ Sessions table (still cheap, useful for revoke-on-logout)
- ✅ API versioning prefix `/api/v1/`
- ✅ Standard error format
- ✅ Audit middleware (centralized vs route-level)
- ✅ `escrow` as separate table (cleaner)
- ✅ `settlement_splits` normalization (cleaner reporting)
- ✅ `entity_links` table (placeholder for Phase 2 graph · costs nothing now)

Reject these **PDF re-introductions** (would break MES discipline):
- ❌ 10 microservices (use 1 monolith for MES · split in Phase 2)
- ❌ Email + password auth (keep CNIC + OTP per founder lock)
- ❌ 'country' franchise tier (keep 4-tier lock)
- ❌ Rider economy (defer to Phase 2 once delivery is in scope)
- ❌ Redis event bus / workflow engine / AI Gateway (Phase 2)
- ❌ Real-time STL updates (keep daily cron in MES · real-time is SITES territory)
- ❌ `stl_level INT` columns (keep dual-mode `performance_score` 0-100 per Round 7 lock)

---

## 🛑 CRITICAL DECISIONS NEEDED FROM FOUNDER

| # | Decision | Default if no answer |
|---|----------|----------------------|
| **Q19.1** | Tier model: **4-tier (MES locked) vs 5-tier (PDF re-introduces 'country')**? | 4-tier wins (latest lock) |
| **Q19.2** | Settlement split: **5-way 50/20/10/10/10 (MES) vs 4-way seller/rider/pool/ehb (PDF)**? | MES 5-way wins (Round 3 locks) |
| **Q19.3** | Service architecture: **monolith (MES) vs 10 microservices (PDF)**? | Monolith wins (MES discipline) |
| **Q19.4** | Auth: **CNIC + OTP (MES) vs email + password (PDF)**? | CNIC + OTP wins (Pakistan-first lock) |
| **Q19.5** | STL storage: **performance_score 0-100 (MES) vs stl_level INT (PDF)**? | MES wins (Round 7 dual-mode) |
| **Q19.6** | PK type: **BIGSERIAL (MES) vs UUID (PDF)**? | UUID is a safe upgrade — recommend adopt |
| **Q19.7** | PDF strategy modules (Growth · Sales · Hiring · Branding · Investor · Expansion · Analytics · SOPs · Global · Competitive · Founder OS · Failure Prevention · CEO OS · Personal Strategy · Progress · Debugging) | Save as Phase 2+ reference · don't touch in MES |
| **Q19.8** | Default action plan: **Option A (MES wins) vs Option B (PDF wins) vs Option C (hybrid)**? | Option C — hybrid cherry-pick |

---

## 📂 FILE INVENTORY

| Status | File | Notes |
|--------|------|-------|
| ✅ saved | `2026-05-06-execution-artifacts.pdf` | original PDF (verbatim · do not modify) |
| ✅ saved | `2026-05-06-execution-artifacts-text.md` | re-flowed text + auto-extracted TOC |
| ✅ saved | `DRIFT-ANALYSIS-PDF-VS-MES-V1.md` (this file) | drift catalog · founder decision points |
| ⏳ pending | `MES-V1.1-AMENDMENTS.md` (TBD) | only created after founder picks Option A/B/C |

---

## 🔗 RELATED CANONICAL FILES

- `_active-v2.0/PHASE-1-MES-ARCHITECTURE.md` — current execution scope (LOCKED Round 8)
- `_active-v2.0/EHB-FRANCHISE-CANONICAL-V2.md` — model lock (4-tier · 5-way splits · CNIC+OTP)
- `_active-v2.0/STL-SCORE-MAPPING-V2.md` — Score ↔ STL dual-mode (LOCKED Round 6/7)
- `_planning/FRANCHISE-EXECUTION-PLAN-V2.md` — 17 sections · all Q-locks (Q3.x revenue · Q10.x tech · Q11.x pilot · Q13.x legal · Q17.x governance · Q18.x MES)
- `0-index/CHANGE-LOG.md` Round 9 — this drift event

---

## ✅ RESOLUTION (2026-05-06 evening · Round 9)

**Founder pick: Option C — hybrid cherry-pick.**

| Q | Decision | Outcome in MES v1.1 |
|---|----------|---------------------|
| Q19.1 | 4-tier vs 5-tier | **4-tier** wins. PDF's `country` tier rejected. franchises.tier enum unchanged. |
| Q19.2 | 5-way vs 4-way settlement | **5-way 50/20/10/10/10** wins. PDF's seller/rider/pool/ehb rejected. Settlement now stored normalized in `settlement_splits`. |
| Q19.3 | Monolith vs 10 microservices | **Monolith** wins. Single Express app on port 5000 stays. |
| Q19.4 | CNIC+OTP vs email+password | **CNIC + OTP** wins. PDF's email+password rejected. Pakistan-first lock holds. |
| Q19.5 | performance_score vs stl_level INT | **performance_score 0-100** wins. Dual-mode mapping per Round 7 holds. |
| Q19.6 | BIGSERIAL vs UUID | **UUID** adopted. All 13 tables now `UUID DEFAULT gen_random_uuid()`. |
| Q19.7 | PDF strategy modules (P57-294) | **Phase 2 reference** · saved verbatim · NOT touched in MES. |
| Q19.8 | Resolution path | **Option C hybrid**. 8 PDF additions cherry-picked · all critical/high re-introductions rejected. |

### Cherry-picks applied to MES v1.1 (8 additions)

| # | Addition | Where in MES v1.1 |
|---|----------|--------------------|
| 1 | UUID PKs | All 13 table DDLs |
| 2 | `sessions` table | New table 2 in DDL · enables logout-from-all-devices · `+ POST /api/v1/auth/logout` |
| 3 | `escrow` as separate table | New table 6 in DDL · split out from wallets · clearer state machine (held/released/frozen/refunded) |
| 4 | `settlement_splits` normalization | New table 8 in DDL · row-per-recipient · cleaner reporting · edge case Q3.1-3.5 enforced at write time |
| 5 | `entity_links` placeholder | New table 13 in DDL · empty in Phase 1 · UATIG (Phase 2) populates |
| 6 | `/api/v1/` versioning | All 15 endpoints prefixed |
| 7 | Standard error envelope | `{ error: { code, message, request_id } }` · 9 locked error codes |
| 8 | Centralized audit middleware | Express middleware stack: requestId → auth → rbac → handler → audit → error |

### Re-introductions rejected (15+ items)

10 microservices · email+password auth · `country` 5th tier · rider economy · Redis event bus · workflow engine · AI Gateway · `stl_level INT` columns · real-time STL updates · risk middleware (full ERFIS) · permission engine middleware (full AAMPE) · 25+ endpoint expansion · `verifications` V1-V5 table · `order_events` event sourcing table · admin panel architecture (P32-56 of PDF).

### Net impact on 30-day deploy

| Metric | v1.0 | v1.1 | Δ |
|--------|------|------|---|
| Tables | 10 | 13 | +3 |
| Endpoints | 15 | 15 | 0 |
| Services | 1 monolith | 1 monolith | 0 |
| Deploy weeks | 4 | 4 | 0 |
| Pilot date | June 5 | June 5 | unchanged |

**Verdict:** Option C absorbed PDF's good DB hygiene without breaking MES discipline. 30-day pilot still on track.

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-06 (evening · Round 9 part 1)** — Created. 28 drift points catalogued across 7 dimensions. 8 founder decisions queued.
- **v1.1 · 2026-05-06 (evening · Round 9 part 2)** — RESOLVED. Founder picked Option C hybrid. MES upgraded to v1.1 in `_active-v2.0/PHASE-1-MES-ARCHITECTURE.md`. PDF retained as Phase 2 reference (strategy modules P57-294 deferred).

---

*Drift analysis · STOP & ASK protocol satisfied · Option C executed · MES v1.1 is now the single canonical execution doc.*
