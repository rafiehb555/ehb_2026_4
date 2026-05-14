# EHB PHASE 1 — MINIMUM EXECUTABLE SYSTEM (MES)

> **Status:** 🔴 LOCKED v1.2 · 2026-05-06 (Round 14) · Hierarchy expanded to 5+1 tier
>
> **v1.2 changes from v1.1** (Round 14 · 2026-05-06):
> - `franchises.tier` ENUM expanded: was `('head_office','master','sub','agent')` · now `('country','corporate','master','sub','online_franchise','agent')`
> - **Pakistan special case:** `franchises` row with `tier='country'` AND `country_code='PK'` AND `is_core=TRUE` represents EHB Core directly (single row · same legal entity)
> - **Online Franchise** = new tier between Sub and Agent (Phase 2 activation · Phase 1 stub allowed)
> - **Agent** stays in tier ENUM but flagged `is_internal=TRUE` (NOT publicly visible · NOT in marketing UI)
> - **+2 columns on `franchises`:** `country_code VARCHAR(2)` · `is_core BOOLEAN DEFAULT FALSE`
> - Net schema impact: 0 new tables · 1 ENUM update · 2 column additions · 1 data migration (existing 'head_office' rows → 'country' + is_core=TRUE)
>
> **v1.1 → v1.0 lineage:** see prior changelog at end of doc
> **Scope authority:** Founder Round 8 directive (MES) + Round 9 Option C (hybrid cherry-pick from execution-artifacts PDF)
> **Target:** 30-day deployable MVP · Pilot 5 Subs in Rawalpindi/Islamabad
> **Tagline:** *"Complex system launch nahi hota · Simple system scale hota hai"*
>
> **v1.1 changes from v1.0** (founder Option C 2026-05-06 evening · Round 9):
> - PK type: `BIGSERIAL` → **`UUID`** (PDF cherry-pick)
> - **+4 tables** (sessions · escrow · settlement_splits · entity_links) → total 14 tables (was 10)
> - **/api/v1/** prefix on all endpoints (PDF cherry-pick)
> - **Standard error format** locked: `{ error: { code, message } }`
> - **Audit middleware** centralized (not per-route)
> - Settlement breakdown **normalized** (splits row-per-recipient instead of inline columns)
> - **Rejected PDF re-introductions** (kept MES discipline): 10 microservices · email+password auth · `country` 5th tier · rider economy · Redis bus · workflow engine · AI Gateway · `stl_level INT` columns · real-time STL updates

---

## 🎯 THE FOUNDER'S DIRECTIVE (verbatim, locked)

> *"Bismillah — governance integration reviewed and accepted. System is now entering controlled execution mode."*
> *"PRIORITY SHIFT: We are NOT building full system at once. We will now build PHASE 1 — MINIMUM EXECUTABLE SYSTEM (MES)"*
> *"Tum system bana chuke ho · Ab tumhe usay chalana hai"*

---

## 📌 MES PRINCIPLE (one rule that overrides everything)

```
If it is not in the 4 components below, it is Phase 2.
No exceptions. No "while we're at it". No "easy wins".
```

Every line of code, every API endpoint, every DB table must justify itself against the 4 components. Anything else is **deferred Phase 2 reference** living in `_uploads-source/_governance/05-15-*.md`.

---

## ✅ PHASE 1 IN-SCOPE (4 components only)

### Component 1 · Core Franchise Flow
**What it does:** A customer places an order → payment is collected → 50/20/10/10/10 split runs → escrow holds funds until delivery confirmed → Sub's internal split (40/25/15/10/10) executes → wallets updated.

**Concrete features:**
- 4-tier hierarchy CRUD (Head Office · Master · Sub · Agent)
- Order creation + payment intent (single payment gateway · JazzCash for Phase 1)
- Escrow hold/release (T+24h auto-release on delivery confirmation)
- Revenue split engine (5-way external + 5-way internal Sub split)
- Edge case handlers (Q3.1-Q3.5 locked rules · agent-less / master-less / solo Sub / cross-territory)

**What this excludes:** Multi-currency, FX engine, treasury operations, ESIN/EU economy (UEETGS Phase 2), inter-region settlement (GERSF Phase 2), complex orchestration (USEWOS Phase 2).

---

### Component 2 · Basic STL / Score
**What it does:** Performance Score 0-100 calculated daily per franchise · displayed as L1-L10 tier · used to gate "promotion eligible" badge and trigger "-50% routing" action when Score < 60.

**Concrete features:**
- `performance_score` integer column on franchise table (0-100)
- Daily cron at midnight Pakistan time: `Score = Rating × 30% + Speed × 25% + Completion × 25% + ComplaintInverse × 20%`
- Dual-mode mapping per `STL-SCORE-MAPPING-V2.md` (Score 80-89 = L9, etc.)
- Single API endpoint: `GET /api/franchise/:id/score` returns `{ performance_score, stl_tier, stl_band }`
- 4 hard-coded action triggers: Score ≥ 90 → +5 daily orders · 60-69 → coaching plan · <60 → -50% routing · <60 sustained 30 days → termination flag

**What this excludes:** SITES trust economy, dynamic STL computation, reputation markets, trust inheritance, trust decay curves, trust monetization (all SITES Phase 2). No ML, no AI-driven scoring. Hard-coded weights only.

---

### Component 3 · Basic Governance (LIMITED)
**What it does:** Customer files a complaint → it's logged → Sub gets 48 hours to respond → if unresolved, escalates to Master → fraud flags fire on simple rules → every state change written to immutable audit log.

**Concrete features:**
- Complaint CRUD + 3-stage workflow (open → sub_response → master_review → resolved/escalated)
- 4 hard-coded fraud rules:
  - Same device + 2 wallets in 24h → flag
  - Refund rate > 15% in 7 days → flag
  - 3+ complaints same Sub in 7 days → flag
  - Order velocity 10× baseline → flag
- Append-only `audit_events` table (event_id, timestamp, actor_id, action, target, payload_json, hash_prev)
- Hash chain integrity (each row stores hash of previous row's serialized content)
- RBAC scope: Agent sees own · Sub sees own region · Master sees own territory · Core sees all

**What this excludes:** Full AAMPE permission engine, ERFIS advanced detection (anomaly clustering · relationship risk analyzer · behavioral graph), UATIG intelligence graph (relationship engine · forensic reconstruction · trust lineage), CGPSCF constitutional layer, AI explainability layer (all Phase 2).

---

### Component 4 · Minimal Dashboard
**What it does:** Each franchise role sees ONE page with 3 numbers: Revenue (this month), Score (current), Open Complaints (count). That's it.

**Concrete features:**
- Single React page `/dashboard` per role
- 3 cards · 1 chart (revenue trend last 30 days) · 1 table (last 10 complaints)
- Role-aware data filter (Agent/Sub/Master/Core scoped queries)
- No customization · no widgets · no themes · no drill-downs

**What this excludes:** Founder Control Panel · Power Portal · Industry-specific dashboards · Multi-region views · Analytics drill-downs · Real-time charts · Predictive widgets (all Phase 2).

---

## ❌ PHASE 1 OUT-OF-SCOPE (explicit deferrals)

These are saved as Phase 2 reference in `_uploads-source/_governance/`. **Do not implement.** **Do not partially implement.** **Do not "lay groundwork".**

| Doc | Concept | Status |
|-----|---------|--------|
| 01-EGCF | Full governance control framework | Phase 2 |
| 02-AAMPE | AI Authority Permission Engine (full STL gates) | Phase 2 (basic RBAC only in Phase 1) |
| 03-ERFIS | Advanced fraud intelligence (anomaly · velocity · ring detection · behavioral) | Phase 2 (4 hard-coded rules only in Phase 1) |
| 04-UATIG | Intelligence graph + forensic engine + trust lineage | Phase 2 (append-only audit log only in Phase 1) |
| 05-SITES | STL trust economy · reputation markets · trust decay | Phase 2 (hard-coded score formula only in Phase 1) |
| 06-UEETGS | Universal economic engine · treasury · ESIN currency | Phase 2 (single PKR via JazzCash only in Phase 1) |
| 07-GERSF | Global expansion · regional sovereignty | Phase 2 (Pakistan only in Phase 1) |
| 08-USEWOS | Workflow orchestration system | Phase 2 (linear order workflow only in Phase 1) |
| 09-KGIMLS | Knowledge graph · intelligence memory · learning | Phase 2 (no ML in Phase 1) |
| 10-CGPSCF | Constitutional governance · policy OS | Phase 2 (T&C document only in Phase 1) |
| 11-MOACES | Meta-orchestration · autonomous coordination | Phase 2 (manual operations only in Phase 1) |
| 12-DSIF-UAF | Digital sovereignty · identity federation | Phase 2 (CNIC + phone OTP only in Phase 1) |
| 13-SIPGES | Strategic intelligence · predictive governance | Phase 2 (no predictions in Phase 1) |
| 14-CLIP-SCA | Civilization layer · long-term continuity | Phase 2+ (year 3+) |
| 15-IAEB | Implementation blueprints (advanced) | Phase 2 reference |

**Rule:** When Phase 1 ships and pilot KPIs hit (5/5 metrics for 30 days), founder approves Phase 2. Until then: every reference to these docs in code review = blocker.

---

## 🏗 MINIMAL DATA STRUCTURE (PostgreSQL 16) — v1.1 schema

> **Round 9 v1.1 changes:** UUID PKs · +4 tables (sessions, escrow, settlement_splits, entity_links) · normalized split storage. Reasoning in `_uploads-source/_execution-artifacts/DRIFT-ANALYSIS-PDF-VS-MES-V1.md`.

```sql
-- Enable UUID generation (run once on DB init)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";  -- provides gen_random_uuid()

-- ===== 1. Identity =====
CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cnic            VARCHAR(15) UNIQUE NOT NULL,
  phone           VARCHAR(15) UNIQUE NOT NULL,
  name            VARCHAR(120) NOT NULL,
  role            VARCHAR(20) NOT NULL,  -- customer | agent | sub | master | core
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
-- NOTE (Round 9): rejected PDF's email + password_hash. CNIC + phone OTP only (Pakistan-first lock).
-- NOTE (Round 9): rejected PDF's stl_level INT on user. Score lives on franchises table only.

-- ===== 2. Sessions (NEW v1.1 · PDF cherry-pick) =====
CREATE TABLE sessions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  device_hash     VARCHAR(64),
  ip_address      INET,
  jwt_jti         VARCHAR(40) UNIQUE NOT NULL,   -- JWT ID claim · enables revoke
  expires_at      TIMESTAMPTZ NOT NULL,
  revoked_at      TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
-- Phase 1 use: detect re-login from new device · enable logout-from-all-devices · audit forensics
-- JWT remains stateless for verification (signature check) · sessions table is for revocation only.

-- ===== 3. Franchise Hierarchy (5+1 tier locked v2.1 · Round 14) =====
CREATE TABLE franchises (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  serial              VARCHAR(60) UNIQUE NOT NULL,  -- EHB-{COUNTRY}-{INDUSTRY}-{REGION}-{PHASE}-{TIER}-{SEQ} (CRB Foundation v1.0)
  tier                VARCHAR(20) NOT NULL,         -- country | corporate | master | sub | online_franchise | agent
  parent_id           UUID REFERENCES franchises(id),
  owner_user_id       UUID REFERENCES users(id) NOT NULL,
  country_code        VARCHAR(2) NOT NULL,          -- PK · AE · SA · etc (ISO 3166-1 alpha-2 · NEW v1.2)
  region_code         VARCHAR(10) NOT NULL,         -- PK-ISB · PK-LHR · etc
  industry_code       VARCHAR(3),                   -- EDU · HLT · BUS · GEN (default · CRB Foundation)
  is_core             BOOLEAN DEFAULT FALSE,        -- TRUE only for the 1 row representing EHB Core (NEW v1.2)
  is_internal         BOOLEAN DEFAULT FALSE,        -- TRUE for Agent tier (hidden from public UI · NEW v1.2)
  performance_score   SMALLINT DEFAULT 70,          -- 0-100 (dual-mode mapping → STL L1-L10)
  status              VARCHAR(20) DEFAULT 'active', -- active | suspended | terminated
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT chk_core_country CHECK (NOT is_core OR (tier = 'country' AND country_code = 'PK'))
);
-- v1.2 NOTE: tier ENUM expanded · Pakistan Country = EHB Core (is_core=TRUE) · Agent flagged internal (is_internal=TRUE).
-- Migration: existing 'head_office' rows → tier='country', country_code='PK', is_core=TRUE.

-- ===== 4. Orders =====
CREATE TABLE orders (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id         UUID REFERENCES users(id) NOT NULL,
  sub_franchise_id    UUID REFERENCES franchises(id) NOT NULL,
  agent_franchise_id  UUID REFERENCES franchises(id),  -- nullable per Q3.1
  master_franchise_id UUID REFERENCES franchises(id),  -- nullable per Q3.2
  amount_pkr          NUMERIC(12,2) NOT NULL,
  status              VARCHAR(20) NOT NULL,  -- pending | paid | escrow | delivered | refunded
  payment_ref         VARCHAR(80),
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  delivered_at        TIMESTAMPTZ
);
-- NOTE (Round 9): rejected PDF's rider_amount. No rider economy in MES Phase 1.
-- NOTE (Round 9): rejected PDF's order_events event sourcing — full event sourcing is Phase 2.

-- ===== 5. Wallet =====
CREATE TABLE wallets (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_type    VARCHAR(20) NOT NULL,  -- user | franchise | reserve  (escrow moved out · see table 8)
  owner_id      UUID NOT NULL,
  balance_pkr   NUMERIC(14,2) DEFAULT 0,
  UNIQUE (owner_type, owner_id)
);

CREATE TABLE wallet_txns (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_id       UUID REFERENCES wallets(id) NOT NULL,
  order_id        UUID REFERENCES orders(id),
  amount_pkr      NUMERIC(12,2) NOT NULL,            -- + credit, - debit
  txn_type        VARCHAR(30) NOT NULL,              -- split_credit | refund | payout
  reference       VARCHAR(80),
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ===== 6. Escrow (NEW v1.1 · PDF cherry-pick · split out of wallets) =====
CREATE TABLE escrow (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id        UUID REFERENCES orders(id) UNIQUE NOT NULL,
  amount_pkr      NUMERIC(12,2) NOT NULL,
  status          VARCHAR(20) NOT NULL,  -- held | released | frozen | refunded
  held_at         TIMESTAMPTZ DEFAULT NOW(),
  released_at     TIMESTAMPTZ,
  released_reason VARCHAR(60)            -- delivery_confirmed | sla_timeout | dispute_resolved
);
-- Why separate table (vs wallet owner_type='escrow'): clearer accounting · single-row-per-order constraint · status state machine isolated.

-- ===== 7. Settlement summary =====
CREATE TABLE settlements (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id          UUID REFERENCES orders(id) UNIQUE NOT NULL,
  total_pkr         NUMERIC(12,2) NOT NULL,
  status            VARCHAR(20) DEFAULT 'computed', -- computed | released | held_escrow
  computed_at       TIMESTAMPTZ DEFAULT NOW(),
  released_at       TIMESTAMPTZ
);
-- NOTE (Round 9 v1.1): inline columns moved to settlement_splits below for normalized reporting.

-- ===== 8. Settlement Splits (NEW v1.1 · PDF cherry-pick · normalized) =====
CREATE TABLE settlement_splits (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  settlement_id     UUID REFERENCES settlements(id) ON DELETE CASCADE NOT NULL,
  recipient_type    VARCHAR(20) NOT NULL,
  -- External 5-way (Round 3 lock):
  --   hq · sub · master · agent · reserve
  -- Sub internal 5-way (Round 3 lock):
  --   sub_owner · sub_sales · sub_support · sub_office · sub_tax
  recipient_id      UUID,                  -- nullable for reserve/tax
  percentage        NUMERIC(5,2) NOT NULL, -- e.g. 50.00 · 20.00 · 10.00
  amount_pkr        NUMERIC(12,2) NOT NULL,
  applies_to        VARCHAR(20) NOT NULL,  -- 'external' | 'sub_internal'
  created_at        TIMESTAMPTZ DEFAULT NOW()
);
-- NOTE (Round 9): rejected PDF's 4-way (seller/rider/pool/ehb). Round 3 5-way + Sub internal 5-way locked.
-- Edge cases Q3.1-Q3.5 handled at write-time:
--   Q3.1 agent-less: skip 'agent' row · 'reserve' row gets 20% (not 10%)
--   Q3.2 master-less: 'master' row created with recipient_id=NULL · status='held_escrow'
--   Q3.3 sub solo: 'sub_internal' rows created with recipient_id=sub-owner for sales+support+office until staff hired

-- ===== 9. Performance Score (Component 2) =====
CREATE TABLE score_history (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  franchise_id          UUID REFERENCES franchises(id) NOT NULL,
  score                 SMALLINT NOT NULL,
  rating_component      NUMERIC(5,2),
  speed_component       NUMERIC(5,2),
  completion_component  NUMERIC(5,2),
  complaint_inverse     NUMERIC(5,2),
  computed_at           TIMESTAMPTZ DEFAULT NOW()
);
-- NOTE (Round 9): rejected PDF's real-time STL updates. Daily cron only · per Round 7 dual-mode lock.

-- ===== 10. Complaints (Component 3) =====
CREATE TABLE complaints (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id     UUID REFERENCES users(id) NOT NULL,
  order_id        UUID REFERENCES orders(id),
  sub_franchise_id UUID REFERENCES franchises(id) NOT NULL,
  category        VARCHAR(40) NOT NULL,  -- delivery_delay | quality | wrong_item | refund | other
  status          VARCHAR(20) NOT NULL,  -- open | sub_response | master_review | resolved | escalated
  description     TEXT,
  resolution      TEXT,
  opened_at       TIMESTAMPTZ DEFAULT NOW(),
  resolved_at     TIMESTAMPTZ,
  sla_due_at      TIMESTAMPTZ            -- opened_at + 48h
);

-- ===== 11. Fraud Flags (Component 3) =====
CREATE TABLE fraud_flags (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rule_code     VARCHAR(40) NOT NULL,  -- DUP_DEVICE | HIGH_REFUND | COMPLAINT_CLUSTER | VELOCITY
  subject_type  VARCHAR(20) NOT NULL,  -- user | franchise | order
  subject_id    UUID NOT NULL,
  payload_json  JSONB,
  status        VARCHAR(20) DEFAULT 'open',  -- open | reviewed | dismissed | confirmed
  raised_at     TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at   TIMESTAMPTZ
);
-- NOTE (Round 9): kept "fraud_flags" naming (MES) instead of PDF's "risk_events". Same shape.

-- ===== 12. Audit (append-only) =====
CREATE TABLE audit_events (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id      VARCHAR(40) UNIQUE NOT NULL,
  timestamp     TIMESTAMPTZ DEFAULT NOW(),
  actor_id      UUID,
  actor_role    VARCHAR(20),
  action        VARCHAR(60) NOT NULL,
  target_type   VARCHAR(40),                       -- v1.1: PDF cherry-pick — splits target into type+id
  target_id     UUID,
  payload_json  JSONB,
  hash_prev     VARCHAR(64),
  hash_self     VARCHAR(64) NOT NULL
);
-- INSERT-only · no UPDATE · no DELETE · enforced via DB role permissions.
-- Populated automatically by audit middleware (see Express middleware section below).

-- ===== 13. Entity Links (NEW v1.1 · PDF cherry-pick · graph placeholder) =====
CREATE TABLE entity_links (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_type   VARCHAR(40) NOT NULL,
  source_id     UUID NOT NULL,
  target_type   VARCHAR(40) NOT NULL,
  target_id     UUID NOT NULL,
  relation_type VARCHAR(40) NOT NULL,  -- referred_by | linked_device | family_member | shared_address
  created_at    TIMESTAMPTZ DEFAULT NOW()
);
-- Phase 1: empty by default · UI does NOT write here · only manual entries by Core for known fraud rings.
-- Phase 2: UATIG intelligence graph populates this automatically.

-- ===== 14. (numbering skipped — see indexes below) =====

-- ===== Essential Indexes =====
CREATE INDEX idx_users_phone           ON users(phone);
CREATE INDEX idx_users_cnic            ON users(cnic);
CREATE INDEX idx_sessions_user         ON sessions(user_id);
CREATE INDEX idx_sessions_jti          ON sessions(jwt_jti);
CREATE INDEX idx_franchises_parent     ON franchises(parent_id);
CREATE INDEX idx_franchises_region     ON franchises(region_code);
CREATE INDEX idx_orders_customer       ON orders(customer_id);
CREATE INDEX idx_orders_sub            ON orders(sub_franchise_id);
CREATE INDEX idx_orders_status         ON orders(status);
CREATE INDEX idx_wallet_owner          ON wallets(owner_type, owner_id);
CREATE INDEX idx_wallet_txns_wallet    ON wallet_txns(wallet_id);
CREATE INDEX idx_escrow_order          ON escrow(order_id);
CREATE INDEX idx_settlement_splits_st  ON settlement_splits(settlement_id);
CREATE INDEX idx_score_history_fran    ON score_history(franchise_id, computed_at DESC);
CREATE INDEX idx_complaints_sub        ON complaints(sub_franchise_id, status);
CREATE INDEX idx_fraud_flags_subj      ON fraud_flags(subject_type, subject_id);
CREATE INDEX idx_audit_actor           ON audit_events(actor_id);
CREATE INDEX idx_audit_target          ON audit_events(target_type, target_id);
CREATE INDEX idx_entity_links_src      ON entity_links(source_type, source_id);
```

**Total tables:** 13 (was 10 in v1.0). **Total columns:** ~95. **Total indexes:** 19 essential.

---

## 🔌 BASIC API DESIGN (15 endpoints · /api/v1/ versioned)

> **Round 9 v1.1:** added `/api/v1/` prefix to every endpoint (PDF cherry-pick · prevents breaking changes when Phase 2 ships v2 endpoints).

```
== Auth (3) ==
POST   /api/v1/auth/register          { cnic, phone, name }  → otp sent
POST   /api/v1/auth/verify-otp        { phone, otp }         → { jwt, jti }  (jti written to sessions table)
POST   /api/v1/auth/login             { phone, otp }         → { jwt, jti }
POST   /api/v1/auth/logout            (auth required)        → revokes session row

== Franchise Hierarchy (3) ==
POST   /api/v1/franchises             create (Core only)
GET    /api/v1/franchises/:id         read with score · scoped
GET    /api/v1/franchises/:id/children   list direct children

== Order + Payment + Settlement (4) ==
POST   /api/v1/orders                 create order
POST   /api/v1/orders/:id/pay         JazzCash callback handler  → moves to escrow table
POST   /api/v1/orders/:id/deliver     mark delivered  → triggers settlement + settlement_splits + escrow.status='released'
GET    /api/v1/orders/:id             read with settlement breakdown (joins settlement_splits)

== Score (1) ==
GET    /api/v1/franchises/:id/score   { performance_score, stl_tier, stl_band }

== Complaints (3) ==
POST   /api/v1/complaints             customer files
PATCH  /api/v1/complaints/:id         Sub responds / Master escalates
GET    /api/v1/complaints             list scoped by role

== Dashboard (1) ==
GET    /api/v1/dashboard              role-aware { revenue, score, open_complaints }
```

**Total: 15 endpoints.** No GraphQL · no streaming · no WebSockets · no real-time. Plain REST + JWT.

**Out of scope (PDF re-introductions rejected):** AI Gateway endpoints · workflow trigger endpoints · risk service endpoints (replaced by inline middleware) · identity verification V1-V5 endpoints · audit log query endpoints (Core reads DB directly in MES).

---

## 📐 STANDARD RESPONSE FORMAT (v1.1 lock)

**Success:** plain JSON object/array · HTTP 200/201.

**Error (locked envelope):**
```json
{
  "error": {
    "code": "PERMISSION_DENIED",
    "message": "Insufficient role for this action",
    "request_id": "uuid"
  }
}
```

**Locked error codes (Phase 1):**
```
AUTH_REQUIRED       — 401 · no JWT or revoked session
INVALID_TOKEN       — 401 · JWT expired / signature failed
PERMISSION_DENIED   — 403 · role/scope check failed
NOT_FOUND           — 404 · resource missing
VALIDATION_FAILED   — 422 · field-level errors in payload
SETTLEMENT_LOCKED   — 409 · order already settled / refunded
ESCROW_INVALID      — 409 · escrow state mismatch (held vs released)
RATE_LIMITED        — 429 · per-endpoint cap hit
INTERNAL_ERROR      — 500 · unexpected · always logged
```

No new error codes without founder approval. No code added without a matching `code` constant in `shared/errors.js`.

---

## 🛡 EXPRESS MIDDLEWARE STACK (v1.1 lock)

Order of execution — every authenticated request flows through this chain in the single Express monolith:

```
Request
  ↓
1. requestIdMiddleware    (generate request_id · attach to req)
  ↓
2. authMiddleware         (verify JWT signature · check sessions.revoked_at IS NULL · attach req.user)
  ↓
3. rbacMiddleware         (4-role enum check: customer/agent/sub/master/core · scope-by-region rules)
  ↓
4. routeHandler           (controller → service → DB)
  ↓
5. auditMiddleware        (POST-response · insert audit_events row · update hash_prev = hash_self of last row)
  ↓
6. errorMiddleware        (catch-all · format to standard error envelope)
  ↓
Response
```

**Auth middleware** rejects if `sessions.revoked_at IS NOT NULL` (logout-from-all-devices works).

**Audit middleware** auto-logs *every authenticated mutating call* (POST/PATCH/DELETE). Read calls (GET) NOT logged in MES — that's Phase 2 (UATIG full audit graph).

**No risk-check middleware in MES.** PDF wanted `Risk Check (if needed)` between RBAC and routeHandler — explicitly deferred to Phase 2 (full ERFIS).

---

## 🔄 SYSTEM FLOW (single happy path · v1.1)

```
1. Customer registers → CNIC + phone OTP → /api/v1/auth/verify-otp
   → users row inserted · sessions row inserted · JWT signed with jti

2. Customer browses (out of MES — frontend lists Subs in their region from DB)

3. Customer creates order → POST /api/v1/orders
   → orders row (status=pending) · audit_events row 'order_created'

4. Customer pays via JazzCash → webhook hits POST /api/v1/orders/:id/pay
   → orders.status='paid' · NEW escrow row (status='held') · audit row

5. Sub fulfills offline (MES does not include logistics tracking)

6. Customer or Sub marks delivered → POST /api/v1/orders/:id/deliver

7. Settlement engine runs synchronously inside the same request:
   a. Insert settlements summary row (total_pkr · status='computed')
   b. Insert settlement_splits rows (one per recipient · external 5-way + sub_internal 5-way)
      - Apply Q3.1-3.5 edge cases at write time
   c. Update wallets balances per split
   d. escrow row → status='released' · released_reason='delivery_confirmed'
   e. audit_events row 'settlement_completed' with hash chain

8. Daily 00:00 PKT cron — score recomputation:
   - Read last 30 days orders + ratings + complaints per franchise
   - Apply formula → insert score_history row · update franchises.performance_score
   - audit_events row 'score_updated' (per franchise · batched)

9. Daily 00:00 PKT cron — fraud sweep:
   - Run 4 hard-coded rules (DUP_DEVICE / HIGH_REFUND / COMPLAINT_CLUSTER / VELOCITY)
   - Write fraud_flags rows for hits · audit_events for each

10. Customer files complaint → POST /api/v1/complaints
    - status='open' · sla_due_at=NOW()+48h · audit row

11. Sub responds within SLA → PATCH /api/v1/complaints/:id
    - status='sub_response' · audit row

12. If unresolved at SLA → cron auto-escalates → status='master_review'

13. Master resolves → status='resolved' (audit row)
    OR Master confirms refund → settlement reversal:
       - escrow.status='refunded' · settlement.status='reversed'
       - settlement_splits credits reversed via wallet_txns (negative amounts)
       - audit row 'refund_processed'

14. User logout → POST /api/v1/auth/logout
    - sessions.revoked_at=NOW() · subsequent JWT requests return 401 INVALID_TOKEN
```

**That's the whole system.** Every other capability in the 15 governance docs (and the 17 strategy modules in the execution-artifacts PDF) lives in Phase 2.

---

## 🛠 TECH STACK (already locked Round 1-2)

| Layer | Choice | Why minimal |
|-------|--------|-------------|
| API | Node 20 + Express | Settlement Engine v1 already built on it |
| DB | PostgreSQL 16 | Single DB · no Redis cache for MES · no MongoDB |
| Frontend | Next.js 14 + Tailwind | Existing scaffold reused |
| Auth | JWT + bcrypt | No OAuth · no SSO · no federated identity |
| Payment | JazzCash (sandbox first) | Single gateway · no Stripe in MES |
| Hosting | DigitalOcean Droplet ($24/mo) | No Kubernetes · no auto-scale yet |
| Domain | www.ehb.com.co | Locked Q10.1 |
| Repo | github.com/ehb-tech (private) | Locked Q10.2 |
| Build order | Auth → Order → Wallet → Payment → Settlement → Notification → AI Match → Audit | Locked Q10.8 (skip AI Match for MES) |

**MES adjustment to Q10.8 build order:** Auth → Order → Wallet → Payment → Settlement → Complaints → Audit → Score Cron → Dashboard. Notification + AI Match deferred to Phase 2.

---

## 📅 30-DAY DEPLOY PLAN

| Week | Deliverable |
|------|-------------|
| **W1** (May 7-13) | Repo setup · Auth + Users + Franchises CRUD · DB migrations · CI/CD on DO |
| **W2** (May 14-20) | Orders + JazzCash sandbox + Wallets + Escrow logic · 5 unit tests pass |
| **W3** (May 21-27) | Settlement Engine wiring (existing v1 zip) · Edge cases Q3.1-3.5 · Audit + hash chain · Score cron |
| **W4** (May 28 - Jun 3) | Complaints + 4 fraud rules · Dashboard page · End-to-end test · Pilot onboarding (5 Subs ISB/RWP) |

**Day 30 (June 5):** Pilot live with 5 Subs · 30-day observation period begins · 5-metric KPI gate per Q11 (locked Round 5).

---

## 🚦 PILOT KPI GATE (Q11 locked)

5 strict metrics over 30 days:
1. **NPS ≥ 40**
2. **Refund rate ≤ 5%**
3. **Settlement accuracy 100%** (zero discrepancy)
4. **Complaint SLA ≥ 90% within 48h**
5. **System uptime ≥ 99.5%**

**5/5 pass** → Phase 2 unlock authorized. **<5/5** → 30-day cure period · re-run pilot.

---

## 🚫 ANTI-CREEP RULES (enforced at code review)

1. **No new tables** beyond the 14 listed (users · sessions · franchises · orders · wallets · wallet_txns · escrow · settlements · settlement_splits · score_history · complaints · fraud_flags · audit_events · entity_links) without founder approval.
2. **No new endpoints** beyond the 15 listed without founder approval.
3. **No imports** from `_uploads-source/_governance/05-15-*.md` into Phase 1 code.
4. **No imports** from `_uploads-source/_execution-artifacts/2026-05-06-execution-artifacts.pdf` other than the 8 cherry-picks already merged into v1.1.
5. **No "abstract base classes"** preparing for future patterns. Concrete only.
6. **No feature flags** for unbuilt features. Either it's in Phase 1 or it doesn't exist.
7. **No premature optimization.** No Redis · no queues · no async workers in MES (synchronous settlement is fine for 5 Subs).
8. **No multi-tenancy code paths.** Pakistan-only · single org · hard-coded.
9. **AI Match deferred.** No matching algorithm in MES — customers pick Sub from a list.
10. **No microservice split.** Single Express monolith for MES. Service boundaries can be drawn for future split, but everything ships in one repo, one process.
11. **No event bus.** No Redis pub/sub · no Kafka · no BullMQ. Use direct function calls in monolith.
12. **No real-time STL.** Daily cron only. Real-time = Phase 2 SITES.
13. **No rider economy.** Settlement has no rider_amount column. Delivery is offline · Sub fulfills.
14. **No 'country' tier.** 4-tier hierarchy locked. Country expansion = Phase 2 GERSF.
15. **No email + password auth.** CNIC + phone OTP only.

---

## 📌 FOR FUTURE AI AGENTS / DEVELOPERS

If you are reading this and the founder asks you to add something:

1. **Check the 4 in-scope components.** If it doesn't fit, it's Phase 2.
2. **Check the 15 endpoints.** If new, escalate to founder before implementing.
3. **Check the 9 tables.** If new, escalate before migrating.
4. **Check `_uploads-source/_governance/`.** If the request maps to docs 05-15, the answer is *"Phase 2 reference · not in MES"*.
5. **Check pilot KPIs.** If pilot is mid-flight, freeze MES scope.
6. **Quote the founder's lock:** *"Tum system bana chuke ho · Ab tumhe usay chalana hai."*

---

## 🔗 RELATED CANONICAL FILES

- `EHB-FRANCHISE-CANONICAL-V2.md` — full franchise model (Phase 1 implements §3-§7 only)
- `STL-SCORE-MAPPING-V2.md` — Score ↔ STL dual-mode mapping (locked)
- `_planning/FRANCHISE-EXECUTION-PLAN-V2.md` — full execution plan (Phase 1 implements §3, §10, §11, §13 only)
- `_planning/GOVERNANCE-INTEGRATION-PLAN.md` — what's deferred to Phase 2
- `ehb-info/0-index/EHB-MODEL-V2-PIVOT.md` §6 Trust System (references this MES doc)
- `ehb-info/0-index/CHANGE-LOG.md` Round 8 — MES directive locked

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-06 (afternoon · Round 8)** — LOCKED. Founder issued MES directive after receiving 11 additional governance docs (SITES through IAEB). Scope hard-trimmed to 4 components · 9 (actually 10) tables · 15 endpoints · 30-day deploy. All other architecture deferred to Phase 2 reference library.

- **v1.1 · 2026-05-06 (evening · Round 9)** — Founder picked **Option C hybrid** after PDF drift analysis. Surgical upgrade applied:
  - **Added (8 PDF cherry-picks):** UUID PKs · sessions table · escrow as separate table · settlement_splits normalized · entity_links graph placeholder · /api/v1/ versioning · standard error envelope · centralized audit middleware.
  - **Rejected (PDF re-introductions):** 10 microservices · email+password auth · 'country' 5th tier · rider economy · Redis event bus · workflow engine · AI Gateway · stl_level INT columns · real-time STL updates · 25+ endpoint expansion.
  - **Net result:** 10 tables → 14 tables · 15 endpoints unchanged (all versioned) · 30-day deploy still on track.
  - **Drift source:** `_uploads-source/_execution-artifacts/DRIFT-ANALYSIS-PDF-VS-MES-V1.md` (Q19.1-Q19.8 all answered per Option C hybrid).

---

*Phase 1 MES Architecture v1.1 · LOCKED 2026-05-06 · Owner: Founder + Claude · "First working system · then scale"*
