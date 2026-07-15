# W1 Foundation Sprint · Dev Ticket Pack

> **Status:** 🟢 READY FOR DEVS · 2026-05-06 (Round 15)
> **Window:** May 7-13, 2026
> **Theme:** Foundation — system "alive" · login working · franchises saved
> **Stack:** Node 20 + Express + PostgreSQL 16 + Next.js 14 + JWT
> **Repo:** `github.com/ehb-tech/<repo-name>` (private · founder Q10.2)
> **Hosting:** DigitalOcean Droplet ($24/mo · founder Q10.3)

---

## 📋 TICKET LIST (10 tickets · ~80 story points · 5 dev-days for 2 devs)

| ID | Title | Points | Owner | Day | Depends |
|----|-------|:------:|-------|-----|---------|
| W1-T01 | Repo + monorepo bootstrap | 5 | Lead Dev | D1 | — |
| W1-T02 | DigitalOcean droplet + Postgres 16 | 8 | DevOps | D1 | T01 |
| W1-T03 | Schema v1.2 migrations (14 tables) | 13 | Backend Dev | D1-D2 | T02 |
| W1-T04 | Auth System (JWT + sessions + OTP stub) | 13 | Backend Dev | D2-D3 | T03 |
| W1-T05 | Users CRUD API | 5 | Backend Dev | D3 | T04 |
| W1-T06 | Franchises CRUD API + serial generator | 13 | Backend Dev | D3-D4 | T03 |
| W1-T07 | RBAC middleware (5+1 tier check) | 5 | Backend Dev | D4 | T04, T06 |
| W1-T08 | Audit middleware + hash chain | 8 | Backend Dev | D4-D5 | T03, T07 |
| W1-T09 | Basic dashboard pages (User/Sub/Master/Admin) | 8 | Frontend Dev | D3-D5 | T04, T07 |
| W1-T10 | Security hardening + .env management | 5 | Backend Dev | D5 | All |

**Total: 83 story points** · realistic for 2 devs in 5 working days.

---

## 🎫 DETAILED TICKETS

---

### W1-T01 · Repo + Monorepo Bootstrap

**Goal:** Initialize private GitHub repo with monorepo structure.

**Acceptance criteria:**
- [ ] `github.com/ehb-tech/<repo>` private repo created
- [ ] Folder structure: `apps/api/`, `apps/web/`, `packages/shared/`, `infra/`, `docs/`
- [ ] Root `package.json` with workspaces config
- [ ] `pnpm` lock file checked in
- [ ] `.gitignore` covers `node_modules`, `.env`, `dist`
- [ ] README with setup instructions
- [ ] First commit pushed to `main`
- [ ] Branch protection rule on `main` (require PR + 1 review)

**Files:**
```
/package.json
/pnpm-workspace.yaml
/apps/api/package.json
/apps/web/package.json
/packages/shared/package.json
/.gitignore
/.env.example
/README.md
```

---

### W1-T02 · DigitalOcean Droplet + Postgres 16

**Goal:** Provision dev environment.

**Acceptance criteria:**
- [ ] DO Droplet provisioned (Ubuntu 22.04 · 2GB RAM minimum)
- [ ] PostgreSQL 16 installed and running
- [ ] Database `ehb_dev` created
- [ ] User `ehb_app` with full privileges on `ehb_dev`
- [ ] `pgcrypto` extension enabled (`CREATE EXTENSION pgcrypto;`)
- [ ] Connection string in shared `.env.example`
- [ ] Daily Postgres backup cron configured (7-day retention)
- [ ] SSH access for 2 devs

**Notes:** DO Load Balancer (founder Q10.3) goes in W4 stabilization · for now direct droplet access OK.

---

### W1-T03 · Schema v1.2 Migrations (14 tables)

**Goal:** Implement full DDL from MES v1.2.

**Acceptance criteria:**
- [ ] Migration tool installed (Knex / node-pg-migrate)
- [ ] All 14 tables created from MES v1.2 DDL:
  - `users` · `sessions` · `franchises` · `orders` · `wallets` · `wallet_txns` · `escrow` · `settlements` · `settlement_splits` · `score_history` · `complaints` · `fraud_flags` · `audit_events` · `entity_links`
- [ ] All UUID PKs working with `gen_random_uuid()`
- [ ] All foreign keys + indexes created (19 indexes per MES)
- [ ] Check constraint `chk_core_country` on franchises
- [ ] `franchises.tier` ENUM with 6 values
- [ ] Migration script idempotent (can re-run safely)
- [ ] Rollback migration written

**Reference:** `_active-v2.0/PHASE-1-MES-ARCHITECTURE.md` v1.2 §"MINIMAL DATA STRUCTURE"

---

### W1-T04 · Auth System

**Goal:** JWT-based auth with sessions table.

**Endpoints to build:**
- `POST /api/v1/auth/register` — `{ cnic, phone, name }` → triggers OTP
- `POST /api/v1/auth/verify-otp` — `{ phone, otp }` → returns `{ jwt, jti }`
- `POST /api/v1/auth/login` — `{ phone, otp }` → returns `{ jwt, jti }`
- `POST /api/v1/auth/logout` — auth required → marks `sessions.revoked_at`

**Acceptance criteria:**
- [ ] CNIC validated (13-digit Pakistani format)
- [ ] Phone validated (PK format `+92XXXXXXXXXX`)
- [ ] OTP stub (W1: hardcoded `123456` for testing · real SMS in W3)
- [ ] JWT signed with HS256 · `jti` claim included
- [ ] `sessions` row created on verify-otp · `jwt_jti` saved
- [ ] Logout revokes session · subsequent requests with that JWT return 401
- [ ] Standard error envelope `{ error: { code, message, request_id } }`
- [ ] All 9 locked error codes implemented
- [ ] Unit tests: registration · OTP verify · logout · revoke check

---

### W1-T05 · Users CRUD API

**Goal:** Profile management.

**Endpoints:**
- `GET /api/v1/users/me` — auth required → returns own profile
- `PATCH /api/v1/users/me` — update name (cnic/phone immutable)
- `GET /api/v1/users/:id` — Core only

**Acceptance criteria:**
- [ ] Self-profile read works
- [ ] Self-update on name only · immutable on cnic/phone
- [ ] Role-scoped read (Core sees all · others see self)
- [ ] Audit log entry on every update

---

### W1-T06 · Franchises CRUD API + Serial Generator

**Goal:** Hierarchy management with new serial format.

**Endpoints:**
- `POST /api/v1/franchises` — Core only · creates franchise of any tier
- `GET /api/v1/franchises/:id` — scoped (parent or self)
- `GET /api/v1/franchises/:id/children` — list direct children

**Serial generator (per CRB Foundation v1.0):**
- Format: `EHB-{COUNTRY}-{INDUSTRY}-{REGION}-{PHASE}-{TIER}-{SEQ}`
- Atomic counter per (country/industry/region/phase/tier) tuple
- Example: `EHB-PK-EDU-R1-P1-L8-0001`

**Acceptance criteria:**
- [ ] Tier validation (must be one of 6 ENUM values)
- [ ] Parent-child consistency (Sub.parent must be Master · Master.parent must be Corporate · etc.)
- [ ] Pakistan special: 1 row with `tier='country'` AND `country_code='PK'` AND `is_core=TRUE` (single-row constraint enforced)
- [ ] Agent rows have `is_internal=TRUE` (UI must hide on public listings)
- [ ] Serial auto-generated · unique · atomic
- [ ] Initial seed: create EHB Core row + 1 Master per pilot city (5 cities)
- [ ] Audit log on every create

---

### W1-T07 · RBAC Middleware (5+1 tier permissions)

**Goal:** Role-based access control middleware.

**Logic:**
```
Middleware order: requestId → auth → rbac → handler → audit → error

rbacMiddleware:
  - Read req.user.role from JWT claims
  - Read endpoint's required_role from route metadata
  - Allow if user.role ≥ required_role (in tier hierarchy)
  - Else 403 PERMISSION_DENIED
```

**Tier hierarchy for permission checks:**
```
core > country > corporate > master > sub > online_franchise
agent (internal) gets specific scoped permissions per task
customer = special role (no franchise tier)
```

**Acceptance criteria:**
- [ ] Per-route `required_role` decorator/metadata works
- [ ] Region scope check (Master sees own region only · Sub sees own zone only)
- [ ] Country scope check (Country sees own country only)
- [ ] Core has full access
- [ ] 403 with standard error envelope when denied
- [ ] Unit tests for each tier combination

---

### W1-T08 · Audit Middleware + Hash Chain

**Goal:** Auto-log every authenticated mutating action.

**Logic:**
```
For POST/PATCH/DELETE requests:
  After response sent:
    Read last audit_events row (ORDER BY id DESC LIMIT 1)
    Compute hash_self = SHA256(this row's serialized content)
    Insert new row with hash_prev = previous row's hash_self
```

**Acceptance criteria:**
- [ ] All authenticated mutating requests logged
- [ ] GET requests NOT logged (Phase 1 simplification)
- [ ] Hash chain integrity (each `hash_prev` matches previous `hash_self`)
- [ ] Race-condition safe (use transaction)
- [ ] `target_type` + `target_id` populated where determinable
- [ ] Verification script: full hash chain validation passes

---

### W1-T09 · Basic Dashboard Pages

**Goal:** 4 dashboard pages with role-aware data.

**Pages to build:**
- `/dashboard/user` — customer's view (orders count · open complaints · profile link)
- `/dashboard/sub` — Sub's view (revenue · score · open complaints · 3 cards)
- `/dashboard/master` — Master's view (Subs under me · region revenue · 3 cards)
- `/dashboard/admin` — Core's view (all-region revenue · system health · 3 cards)

**Component pattern (locked):**
```
3 cards (Revenue · Score · Open Complaints) +
1 chart (revenue trend last 30 days) +
1 table (last 10 complaints)
```

**Acceptance criteria:**
- [ ] Next.js 14 App Router pages
- [ ] Tailwind CSS styling
- [ ] Role-aware data fetch (calls `GET /api/v1/dashboard`)
- [ ] Responsive (desktop + tablet)
- [ ] Loading + error states
- [ ] Unit/snapshot tests

---

### W1-T10 · Security Hardening

**Goal:** Production-grade security baseline.

**Acceptance criteria:**
- [ ] `helmet` middleware enabled (CSP · HSTS · X-Frame-Options)
- [ ] `express-rate-limit` per endpoint:
  - `/auth/*` — 5 requests/minute per IP
  - `/orders` — 30 requests/minute per user
  - `/dashboard` — 60 requests/minute per user
  - default — 100 requests/minute per IP
- [ ] Passwords hashed with `bcrypt` (cost 12)
- [ ] CORS configured (allow only `ehb.com.co` and dev origins)
- [ ] `.env` never committed · use `.env.example` template
- [ ] JWT secret rotated (use 256-bit random)
- [ ] HTTPS-only cookies (when SSL set up in W4)
- [ ] SQL injection protection (use parameterized queries · ORM)
- [ ] XSS protection in frontend (escape user content)
- [ ] OWASP Top 10 checklist signed off

---

## 🚦 W1 EXIT CRITERIA (Friday May 13)

Before starting W2 on Monday May 14:
- [ ] All 10 tickets at `done` status
- [ ] Smoke test passing: register → verify OTP → login → create franchise → see dashboard → logout
- [ ] DB has all 14 tables · constraints work · seed data loaded
- [ ] No P0 bugs open
- [ ] Founder demo (30 min · screen-share showing all 4 dashboards)
- [ ] Branch protection working · CI green on `main`

---

## 🛡 W1 ANTI-CREEP RULES

| Don't add in W1 | Wait for |
|------------------|----------|
| AI integration | Not in MES Phase 1 ever (4 hard-coded fraud rules in W2 only) |
| Blockchain | Phase 2 |
| Wallet/escrow logic | W3 |
| Complaint workflow | W2 |
| Settlement Engine | W3 |
| Email notifications | W4 (or Phase 2) |
| Premium features | Phase 2 |

---

## 📦 SHARED PACKAGE (`packages/shared/`)

Common utilities used by both API and web:

```
packages/shared/
├── errors.js          # 9 locked error codes
├── tiers.js           # Tier ENUM constants
├── score-bands.js     # STL band thresholds
├── serial-codec.js    # Encode/decode EHB serial format
├── industry-codes.js  # 38 industry 3-letter codes (P2 starter)
└── region-codes.js    # Pakistan region codes
```

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-06 (Round 15)** — Created. 10 detailed dev tickets · 83 story points · 5-day plan for 2 devs · acceptance criteria · anti-creep rules · exit gates.

---

*W1 Foundation Sprint v1.0 · LOCKED 2026-05-06 · "Build the bones · life comes in W2"*
