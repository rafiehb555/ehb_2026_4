# OLS Workflow 01 · Backend Development Workflow · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase E.6 · founder workflow directive)
> **Order:** Workflow 1 of 10
> **Scope:** Backend team execution discipline · standards · approval system · GitHub workflow · release process
> **Audience:** Backend Dev (senior + future hires) · Founder (approval gate)
> **Founder rule:** NO DEVELOPMENT WITHOUT LOCKED CANONICALS

---

## 1. RESPONSIBILITIES

### Backend Team Owns
- ✅ API endpoints implementation (per Swagger contracts · LOCKED before coding)
- ✅ Database schema migrations (per Prisma canonicals · LOCKED before coding)
- ✅ Business logic services (settlement engine · STL cron · escrow · etc.)
- ✅ Background jobs / workers (BullMQ queues · scheduled crons)
- ✅ Integration adapters (JazzCash · Easypaisa · Bar Council API · NADRA · etc.)
- ✅ Audit logging implementation (hash chain · forensic search)
- ✅ Security middleware (JWT · rate limit · Helmet · CSRF)
- ✅ Performance optimization (DB queries · caching · Redis)

### Backend Team Does NOT Own
- ❌ AI logic design (AI Team owns · per OLS Phase 0 + AI Ocean)
- ❌ STL formula (LOCKED · 58 gold-master tests · architecture-only change)
- ❌ Governance rules (Governance Team owns · DMO + Bar Council)
- ❌ Franchise hierarchy (Architecture Team owns · 5+1 locked)
- ❌ UI/UX decisions (Frontend Team owns)
- ❌ DevOps deployment (DevOps Team owns)
- ❌ Canonical changes (Architecture Team + Founder approval only)

### Information Boundary (per OLS Team Workflow Governance)
```
Backend receives ONLY:
  ✅ DB schema (Prisma canonical)
  ✅ API contracts (OpenAPI 3.0 Swagger)
  ✅ Governance rules (per packet)
  ✅ STL restrictions (per packet)

Backend must NOT redesign:
  ❌ AI logic
  ❌ STL formula
  ❌ Governance
  ❌ Franchise systems
```

---

## 2. APPROVAL SYSTEM

### 4-Tier Approval Gates

| Tier | Gate | Who Approves | When |
|:----:|------|--------------|------|
| 1 | **Spec Lock** | Founder + Architecture | Before coding starts (canonical locked) |
| 2 | **Branch Merge** | Backend Lead OR Founder | PR ready · CI green · 1 approval min |
| 3 | **Staging Deploy** | DevOps + QA | Tests pass · staging health green |
| 4 | **Production Release** | Founder + DevOps | UAT signed · pentest clean · go-live decision |

### Approval Flow per Feature
```
Spec Lock (T1)
    ↓
Develop on feature/* branch
    ↓
PR to develop branch
    ↓
Branch Merge approval (T2)
    ↓
Auto-deploy to staging
    ↓
QA + UAT signoff
    ↓
Staging Deploy approval (T3)
    ↓
PR to main branch
    ↓
Production Release approval (T4)
    ↓
Tagged release · deployed
```

### Bypass Rules (FORBIDDEN unless emergency)
- ❌ NO direct main commits (even by founder)
- ❌ NO force push to main · develop · feature
- ❌ NO skipping CI checks
- ❌ NO merge without 1 approval
- ✅ ONLY exception: P0 security hotfix (founder + DevOps + audit log entry)

---

## 3. CODING STANDARDS (LOCKED)

### Language + Framework
- **Backend:** Node.js 20 LTS + TypeScript (strict mode)
- **Framework:** Express (Modular Monolith · per Round 27 lock)
- **ORM:** Prisma (PostgreSQL 16)
- **Validation:** Zod (every endpoint)
- **Auth:** JWT (jose library) · bcrypt (12 rounds)
- **Cache/Queue:** Redis 7 + BullMQ
- **Logging:** Pino (structured JSON)
- **Testing:** Vitest + Supertest + Playwright

### Code Quality Rules
- ✅ TypeScript strict mode (NO `any` types · NO non-null assertions)
- ✅ ESLint + Prettier (auto-format on commit)
- ✅ Function max 50 lines (refactor if longer)
- ✅ Cyclomatic complexity max 10
- ✅ JSDoc for public functions
- ✅ Error handling: every async function in try/catch OR `.catch()`
- ✅ NO console.log in production code (use Pino logger)
- ✅ NO hardcoded secrets (use `.env` only)
- ✅ NO commented-out code (delete · git tracks history)

### Naming Conventions (LOCKED)
| Element | Rule | Example |
|---------|------|---------|
| Files | kebab-case | `auth-service.ts` |
| Folders | kebab-case | `payment-gateway/` |
| Classes | PascalCase | `SettlementService` |
| Interfaces | PascalCase + `I` prefix | `IAuthRequest` |
| Types | PascalCase | `OrderStatus` |
| Variables | camelCase | `userId` |
| Constants | UPPER_SNAKE | `MAX_RETRY_ATTEMPTS` |
| Functions | camelCase verb-first | `validateOtp()` |
| Booleans | `is/has/should` prefix | `isActive`, `hasPermission` |
| DB tables | snake_case plural | `users`, `audit_logs` |
| DB columns | snake_case | `created_at`, `pss_level` |
| API routes | kebab-case | `/api/v1/lawyers/verify-bar` |

### Folder Structure (LOCKED)
```
services/api/src/
├── modules/
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.routes.ts
│   │   ├── auth.schemas.ts (Zod)
│   │   ├── auth.middleware.ts
│   │   └── auth.test.ts
│   ├── users/
│   ├── lawyers/  (OLS-specific)
│   ├── consultations/  (OLS-specific)
│   ├── wallets/
│   ├── settlements/
│   └── ...
├── shared/
│   ├── middleware/  (PSS · STL · audit · rate-limit)
│   ├── utils/
│   ├── types/
│   ├── constants/
│   └── errors/
├── adapters/
│   ├── jazzcash/
│   ├── easypaisa/
│   ├── bar-council/  (OLS)
│   ├── nadra/
│   └── ai-core/
├── jobs/  (BullMQ workers)
├── config/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
└── server.ts
```

---

## 4. BRANCHING STRATEGY

### Branch Types
| Branch | Purpose | Lifecycle |
|--------|---------|-----------|
| `main` | Production code · ALWAYS deployable | Permanent · protected |
| `develop` | Integration branch · staging deploys | Permanent · protected |
| `feature/<ticket-id>-<short-desc>` | New features | Created from develop · merged to develop · deleted after merge |
| `hotfix/<ticket-id>-<desc>` | P0 production fixes | Created from main · merged to main + develop · deleted |
| `release/<version>` | Release prep (Phase 2+) | Created from develop · merged to main · tagged |

### Examples
```
feature/W3-T01-repo-bootstrap
feature/W3-T02-settlement-engine
feature/W3-T04-jazzcash-integration
hotfix/SEC-2026-05-15-jwt-rotation-bug
release/v0.2.0
```

### Branch Protection Rules (per GITHUB-DO-SETUP-GUIDE.md)
**main:**
- Require PR (no direct push)
- Require 1 approval
- Require CI green (lint · test · build)
- Require conversation resolution
- No force push · no deletions
- Include administrators (founder also follows rules)

**develop:**
- Same as main · except 1 approval is sufficient (no founder approval needed for develop)

**feature/* · hotfix/***
- Created freely · merged via PR

---

## 5. VALIDATION RULES

### Pre-Commit (local · husky hooks)
```
✅ ESLint check (no errors)
✅ Prettier format (auto-fix)
✅ TypeScript compile (no errors)
✅ No `console.log` in src/
✅ No `process.env.X` outside config/
✅ Commit message format: `feat(module): summary` (per CLAUDE.md)
```

### Pre-PR (CI on push)
```
✅ Lint passes
✅ Type check passes
✅ Unit tests pass (≥80% coverage on new code)
✅ Integration tests pass
✅ No security vulnerabilities (npm audit)
✅ No secrets committed (gitleaks scan)
```

### Pre-Merge (CI on PR)
```
✅ All pre-PR checks
✅ Branch up-to-date with target
✅ E2E smoke tests pass
✅ STL gold-master tests pass (if STL-related code touched)
✅ Migration test (up + down) if schema changed
✅ 1 reviewer approval
✅ All conversations resolved
```

### Pre-Production (CI on main)
```
✅ All pre-merge checks
✅ External pentest clean (last quarterly · phase 2)
✅ Founder approval (label: "founder-approved")
✅ Staging UAT signed (label: "uat-signed")
```

---

## 6. GOVERNANCE CHECKPOINTS

Per `OLS-LAW-UNIFIED.md` v1.0 governance NOT rules + DMO skill.

### Per-Feature Governance Review Required If
- ✅ Touches authentication / authorization
- ✅ Touches settlement engine / wallet / escrow
- ✅ Touches STL formula / scoring
- ✅ Touches DMO complaint flow
- ✅ Touches Bar Council integration (OLS)
- ✅ Touches AI module integration
- ✅ Adds new MES table beyond 14 baseline
- ✅ Adds new API endpoint beyond 15 baseline
- ✅ Modifies revenue split (50/20/10/10/10 universal · or Health exception)

### Governance Review Process
```
PR opened with governance-review label
   ↓
Auto-assign: DMO Director (architecture team)
   ↓
24-hour review SLA
   ↓
Decision:
  ✅ Approve → unblock merge
  ❌ Reject → comment + revisions required
  🟡 Escalate → Founder review
```

### Anti-MLM Compliance Check
Every feature touching revenue / commission MUST verify:
```
✅ Service-only commission
✅ No required purchases
✅ No recruitment income
✅ No down-line earnings
✅ Transparent ledger
✅ Approved phrases only (per Franchise skill §7)
```

---

## 7. STL CHECKPOINTS

Per locked STL formula (PSS×0.4 + CRB×0.3 + DMO×0.3 · max 100) + 58 gold-master.

### STL Code Touchpoints (HIGHEST scrutiny)
- `services/api/src/modules/stl/stlService.js` — formula implementation
- `services/api/src/jobs/stl-recompute-cron.ts` — daily 00:00 PKT cron
- `services/api/src/middleware/stl-gate.ts` — endpoint gate

### STL Change Process
```
Founder approval REQUIRED before any STL code touch
   ↓
Branch from develop
   ↓
Make change
   ↓
Run all 58 STL gold-master tests
   ↓
ALL must pass
   ↓
Update relevant canonical (STL-SCORE-MAPPING-V2.md)
   ↓
PR with `stl-change` label
   ↓
Founder + Backend Lead review
   ↓
Merge → re-run 58 tests on develop
   ↓
Re-run on staging
   ↓
Re-run on production smoke test
```

### STL Data Touchpoints (per packet · medium scrutiny)
- Auth events (login success · failed · fraud) → STL impact
- Wallet events (settlement · refund · slashing) → STL impact
- Complaint events (filed · resolved · escalated) → STL impact
- CRB events (cert issued · refill miss · physical fail) → STL impact

---

## 8. QA CHECKPOINTS

Per `EHB-TESTING-STRATEGY.md` (Round 16 · 6-layer testing).

### Per-PR QA Requirements
- Unit tests: ≥80% coverage on changed code
- Integration tests: every new API endpoint covered
- E2E tests: every new user-facing flow covered
- Security tests: every auth/payment endpoint covered
- Migration tests: up + down for schema changes

### Per-Sprint QA Requirements
- Smoke test suite: 100% pass before sprint close
- Regression suite: 100% pass before sprint close
- 58 STL gold-master tests: 100% pass (mandatory)
- Load test: meets performance targets
- Security scan: 0 Critical · 0 High open

### Per-Release QA Requirements
- All sprint QAs ×4 (W1+W2+W3+W4)
- External pentest: clean
- UAT: 5 Pilot Subs signed
- Penetration test: scheduled annually (Phase 2)

---

## 9. RELEASE APPROVALS

### Phase 1 Release (June 5 pilot launch)

| Approval | Who | Trigger |
|----------|-----|---------|
| W3 sprint close | Backend Lead + Founder | All 12 W3 tickets done · 58 tests pass |
| W4 sprint close | Backend Lead + Founder | All 14 W4 tickets done · UAT signed |
| Pentest sign-off | External pentester | 0 Critical · 0 High open |
| Final go/no-go | Founder | June 3 demo |
| Production deploy | DevOps + Founder | June 5 launch day |

### Phase 2+ Release (post-pilot)

| Approval | Who | Trigger |
|----------|-----|---------|
| Feature complete | Backend Lead | Sprint close |
| Tech review | Backend Lead | Code quality verified |
| Security review | DevOps + external | Pentest clean |
| QA sign-off | QA Lead (Phase 2 hire) | All tests pass |
| Governance review | DMO Director | Compliance verified |
| Founder approval | Founder | Final go |
| DevOps deploy | DevOps | Production push |

### Approval Tracking
- GitHub PR labels: `founder-approved` · `dmo-reviewed` · `qa-signed` · `pentest-clean`
- Approval audit log (per audit hash chain)
- Approval bypass = P0 incident (auto-rollback)

---

## 10. ESCALATION RULES

### When to Escalate

| Situation | Escalate To | SLA |
|-----------|-------------|-----|
| Production outage | Founder + DevOps | Immediate (P0) |
| Settlement bug (money lost) | Founder + Backend Lead + DMO | Immediate (P0) |
| STL test failure | Backend Lead + Founder | 1 hour |
| Pentest critical finding | Founder + Backend Lead + DevOps | 1 hour |
| Bar Council violation alert | DMO Director + Founder | 4 hours |
| API contract change request | Backend Lead + Architecture | 24 hours |
| Schema change beyond MES | Founder | 48 hours |
| New external integration | Backend Lead + Founder | 1 week |
| AI behavior anomaly | AI Team + DMO | 4 hours |
| Audit chain integrity break | Founder + DevOps + DMO | Immediate (P0) |

### Escalation Channels
- **P0:** Phone + WhatsApp + email simultaneously (founder · backend · DevOps)
- **P1:** WhatsApp + email (relevant team leads)
- **P2:** Email + Slack (next business day)
- **P3:** Slack (next sprint review)

---

## 🎯 ENGINEERING STANDARDS SUMMARY

### Folder Structure (LOCKED · per Section 3)
- modules/ (per-feature) · shared/ (cross-cutting) · adapters/ (external) · jobs/ (workers) · config/ · prisma/

### Naming (LOCKED · per Section 3)
- Files kebab-case · Classes PascalCase · DB snake_case · Routes kebab-case · Variables camelCase

### API Standards (LOCKED)
- REST + OpenAPI 3.0
- `/api/v1/` versioning
- Standard envelope: `{ ok, data, error }`
- 9 locked error codes (per ERROR-CODES-CATALOG)
- Audit auto-logged

### DB Standards (LOCKED)
- UUID PKs
- Audit columns (created_at · updated_at · created_by · audit_hash)
- Indexes on hot paths (user_id · order_id · created_at · status)
- Encryption flags (CNIC · phone · address · password_hash)
- ENUM types for status fields

### Logging Standards (LOCKED)
- Pino (structured JSON)
- Levels: trace · debug · info · warn · error · fatal
- Request ID in every log
- PII redaction (CNIC · phone · password)
- Production: info+ to disk · ERROR+ to monitoring

### Audit Standards (LOCKED)
- Every state change → audit log entry
- SHA-256 hash chain (immutable)
- Genesis per user/wallet
- Daily integrity check
- 7-year retention

### AI Safety Standards (LOCKED · per OLS governance)
- AI suggests · human signs (legal · medical decisions)
- Disclaimers attached automatically
- Audit log every AI decision
- No autonomous high-stakes decisions
- Confidence scoring exposed to UI

### Security Standards (LOCKED · per OWASP Top 10)
- Helmet.js (CSRF · XSS · clickjacking)
- bcrypt 12 rounds
- JWT 15-min access · 7-day refresh
- Rate limit 100 req/min general · 5 req/min auth
- Zod validation every endpoint
- Parameterized queries (Prisma default)
- HTTPS only

### Testing Standards (LOCKED)
- ≥80% coverage on new code
- All public API endpoints covered (integration)
- E2E for user-facing flows (Playwright)
- 58 STL gold-master tests (mandatory)
- Migration up+down tests
- Load test before launch (k6)
- Security scan (npm audit · Snyk)

---

## 🔁 GITHUB WORKFLOW (LOCKED)

### Branch Strategy (Section 4)
- main → develop → feature/* OR hotfix/*

### PR Review Rules
- Min 1 approval (Backend Lead OR Founder)
- All CI checks green
- All conversations resolved
- Branch up-to-date

### Merge Protections
- No force push (NEVER)
- No direct main commits
- No deletions (main · develop)
- CODEOWNERS enforced (per CODEOWNERS file)

### Release Tagging
- Semver: `vMAJOR.MINOR.PATCH`
- Phase 1: v0.x.x (pre-1.0 · pilot)
- Phase 2: v1.x.x (post-KPI gate · stable)
- Phase 3: v2.x.x (international)

### Rollback Tagging
- `rollback-YYYY-MM-DD-HHMM`
- Auto-tag before every production deploy
- DO snapshot taken simultaneously

### Hotfix Rules
- From main only (NOT develop)
- Merged to main first → then to develop (back-merge)
- Tag immediately
- Audit log entry mandatory

---

## 🚀 RELEASE PROCESS (LOCKED)

### Staging Flow
```
develop branch updated
   ↓
GitHub Actions auto-deploy to staging
   ↓
Smoke tests run automatically
   ↓
Slack/Email notification to QA + Founder
   ↓
QA tests on staging (1-2 hours)
   ↓
QA signs off OR reports issues
   ↓
If signed → ready for production candidate
```

### Production Release Flow
```
PR from develop to main
   ↓
Pre-deploy checks (all green)
   ↓
Founder approval (label: founder-approved)
   ↓
DevOps approval (label: devops-approved)
   ↓
Merge to main
   ↓
Auto-tag release version
   ↓
Auto-take DO snapshot (rollback safety)
   ↓
Deploy to production (PM2 reload · zero-downtime)
   ↓
Health check verification (60 seconds)
   ↓
Smoke test on production (essential paths)
   ↓
Notification: deploy success
   ↓
Monitor for 1 hour (founder + DevOps on-call)
```

### Rollback Flow
```
Issue detected (manual or alert)
   ↓
DevOps decides rollback (no founder approval needed for emergency)
   ↓
Identify last good tag
   ↓
PM2 reload with previous code OR DO snapshot restore
   ↓
Health check verification
   ↓
Audit log entry (incident · rollback time · root cause)
   ↓
Post-mortem within 48 hours
   ↓
Fix + re-deploy via standard flow
```

### Emergency Freeze Flow
```
Critical issue (security breach · settlement bug · etc.)
   ↓
Founder OR DMO Director OR Backend Lead declares freeze
   ↓
All PRs blocked (label: emergency-freeze)
   ↓
Only P0 hotfixes allowed
   ↓
Daily standup: status · ETA
   ↓
Freeze lifted when issue resolved + verified
   ↓
Audit log entry mandatory
```

### Governance Approval Flow
```
Sensitive feature (per Section 6)
   ↓
PR opened with governance-review label
   ↓
Auto-assign DMO Director
   ↓
24-hour review SLA
   ↓
Decision documented in PR
   ↓
Approve → merge unblocked
Reject → revisions required
Escalate → Founder review
```

---

## 🎯 MOST IMPORTANT RULE (LOCKED FOREVER)

```
NO DEVELOPMENT
WITHOUT
LOCKED CANONICALS
```

### What this means
- ❌ Backend Dev cannot start coding without:
  - Locked Prisma schema
  - Locked OpenAPI spec
  - Locked governance rules
  - Locked STL restrictions
- ✅ Once canonicals locked → coding flows freely
- ✅ Mid-development canonical change → STOP · re-lock · resume

### Drift Prevention
- Founder reviews every canonical change
- ChatGPT validation flow before lock
- Audit log entry per canonical version bump
- Backend Dev cannot bypass via "I'll just fix this small thing"

---

## 🧠 BACKEND DEV ROLE (LOCKED)

### What Backend Dev Does
- Implements specs (Prisma · OpenAPI · governance)
- Writes high-quality maintainable code
- Reviews PRs from teammates
- Fixes bugs reported in QA / production
- Participates in daily standups
- Documents decisions (ADRs · per architectural decision)

### What Backend Dev Does NOT Do
- ❌ Design product features (Founder · Architecture)
- ❌ Modify locked canonicals (request via Architecture)
- ❌ Make UI decisions (Frontend Team)
- ❌ Deploy to production (DevOps)
- ❌ Make pricing/business decisions (Founder)

### Backend Dev → Founder Communication
- Daily standup (15 min)
- Blockers → immediate WhatsApp
- Spec questions → Slack #backend channel (Phase 2)
- Major decisions → Founder approval gate (4-tier)

---

## 📋 BACKEND DEV ONBOARDING CHECKLIST (Day 1)

When new Backend Dev joins:

- [ ] GitHub Org invite (ehb-tech)
- [ ] Repository access (ehb-monorepo · ehb-infra)
- [ ] DO droplet SSH access (`ehb-deploy` user)
- [ ] `.env` file via secure share (1Password OR encrypted email)
- [ ] Read locked canonicals:
  - [ ] CLAUDE.md (root)
  - [ ] EHB-MASTER-MISSION-LOCK-V1.md
  - [ ] EHB-FRANCHISE-CANONICAL-V2.md v2.1
  - [ ] PHASE-1-MES-ARCHITECTURE.md v1.2
  - [ ] EHB-PRIORITY-BUILD-ORDER.md v1.0
  - [ ] OLS-EXECUTION-OPERATING-SYSTEM.md
  - [ ] This document (Backend Dev Workflow)
  - [ ] W1 + W2 + W3 + W4 sprint tickets
- [ ] Setup local dev environment (`pnpm install`)
- [ ] Run smoke test (`pnpm test:smoke`)
- [ ] First task: W1-T01 Repo Bootstrap
- [ ] Daily standup time confirmed

---

## 🔗 BINDING REFERENCES

- `OLS-LAW-UNIFIED.md` v1.0 (Master Canonical)
- `OLS-EXECUTION-OPERATING-SYSTEM.md` v1.0
- `00-PACKET-SYSTEM-GOVERNANCE.md` v1.0
- `00-TEAM-WORKFLOW-GOVERNANCE.md` v1.0
- `01-AUTH-SYSTEM-PACKET.md` v1.0 (first packet · uses this workflow)
- `EHB-MASTER-MISSION-LOCK-V1.md` v1.0
- `EHB-PRIORITY-BUILD-ORDER.md` v1.0
- `EHB-TEAM-STRUCTURE.md` v1.0
- `EHB-TESTING-STRATEGY.md` (Round 16)
- `_planning/W1-FOUNDATION-TICKETS.md`
- `_planning/W2-TRUST-COMPLIANCE-TICKETS.md`
- `_planning/W3-PAYMENT-TICKETS.md`
- `_planning/W4-STABILIZATION-TICKETS.md`
- `_planning/HIRING-MESSAGES-PACK.md` (recruit Backend Dev)
- `_planning/GITHUB-DO-SETUP-GUIDE.md` (infra setup)
- `_planning/DO-CLOUD-INIT-SCRIPT.md` (server provisioning)
- CLAUDE.md (root · STL · commit format)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase E.6 · Workflow 1 of 10)** — Created. Comprehensive Backend Development Workflow per founder spec. 10 sections: responsibilities · approval system · coding standards · branching · validation · governance · STL · QA · release approvals · escalation. Plus engineering standards (folder · naming · API · DB · logging · audit · AI safety · security · testing) · GitHub workflow (branches · PR · merge · tagging · hotfix) · release process (staging · production · rollback · emergency · governance). Backend Dev role + Day-1 onboarding checklist.

---

*OLS Workflow 01 · Backend Development Workflow · v1.0 LOCKED 2026-05-08 · "Discipline · governance · zero drift · enterprise-grade execution."*
