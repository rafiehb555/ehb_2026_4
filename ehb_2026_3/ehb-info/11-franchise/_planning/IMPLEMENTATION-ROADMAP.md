# EHB Phase 1 Implementation Roadmap · W1 → Pilot Launch

> **Status:** 🔴 LOCKED v1.0 · 2026-05-06 (Round 15)
> **Authority:** Founder W1 + W2 sprint plans + W3/W4 outlines
> **Pilot date:** **June 5, 2026** (Day 30 from May 7)
> **Scope:** MES v1.2 only · 14 tables · 15 endpoints · 4 components

---

## 📅 4-WEEK SPRINT MAP

| Sprint | Window | Theme | Deliverable |
|--------|--------|-------|-------------|
| **W1** | May 7-13 | **Foundation** | System "alive" · login/users/franchises working |
| **W2** | May 14-20 | **Trust & Compliance** | STL engine · complaints · CRB basic · escalation flowing |
| **W3** | May 21-27 | **Treasury** | Settlement Engine wired · escrow · payouts working |
| **W4** | May 28-Jun 3 | **Stabilization** | Monitoring · onboarding · dashboard polish · pilot ready |
| **Pilot** | June 5 | **Launch** | 5 Subs go live in ISB/RWP/LHR/KHI/FSD/MUL |

---

## 🚦 SPRINT GATES (must pass before next week)

Each Friday before next sprint:
- All W-week tickets at `done`
- Smoke test passing
- No P0 bugs open
- DB migrations applied to staging
- Founder demo ≥30 min showing week's work

---

## 🔴 W1 — FOUNDATION (May 7-13)

### Goal in easy language
> Login chal raha ho · users register ho rahe ho · franchises database mein save ho rahe ho · dashboards open ho rahe ho.

### Deliverables (8 ticket groups)

| # | Ticket | Easy meaning | Tables/files |
|---|--------|--------------|--------------|
| 1 | **W1-T01 Project Foundation** | Repo + folders + dependencies | `package.json` · folder structure · `.env.example` |
| 2 | **W1-T02 Database Setup** | PostgreSQL 16 connect + migrations | DB connection · `pgcrypto` extension · migration runner |
| 3 | **W1-T03 Schema v1.2 Migrations** | All 14 tables created | 14 tables per MES v1.2 DDL |
| 4 | **W1-T04 Auth System** | Login/logout/JWT/sessions | `users` · `sessions` tables · 4 endpoints |
| 5 | **W1-T05 Users CRUD** | Profile create/read/update | Users API · CNIC validation · phone OTP |
| 6 | **W1-T06 Franchises CRUD** | 5+1 tier hierarchy save | Franchises API · serial generator · tier validation |
| 7 | **W1-T07 RBAC Middleware** | Role-based permissions | Express middleware · role enum check |
| 8 | **W1-T08 Audit Middleware** | Auto-log every action | Audit middleware · hash chain · `audit_events` |
| 9 | **W1-T09 Basic Dashboards** | User/Sub/Master/Admin pages | Next.js pages · Tailwind layout · 3-card pattern |
| 10 | **W1-T10 Security Foundation** | JWT + rate limit + CORS + bcrypt | `helmet` · `express-rate-limit` · password hashing |

### W1 success criteria
- ✅ A new user can register with CNIC + phone OTP
- ✅ User receives JWT and stays logged in
- ✅ Master/Sub/Online/Agent franchise records can be created
- ✅ Each user has scoped dashboard access (RBAC working)
- ✅ Every authenticated action shows in `audit_events` table
- ✅ All 14 tables exist in DB with correct schema

### W1 NOT in scope (defer to W2+)
- ❌ Full AI integration
- ❌ Blockchain
- ❌ Advanced CRB workflows
- ❌ Wallet/escrow/settlement
- ❌ Complaints workflow

---

## 🔴 W2 — TRUST & COMPLIANCE (May 14-20)

### Goal in easy language
> System "trusted ecosystem" jaisa lagne lage · STL scores aa rahe ho · complaints chal rahi ho · CRB verification start ho rahi ho.

### Deliverables (8 ticket groups)

| # | Ticket | Easy meaning | Tables/files |
|---|--------|--------------|--------------|
| 1 | **W2-T01 STL Engine** | Daily score cron | `score_history` · cron job · 4-factor formula |
| 2 | **W2-T02 Complaint System** | Customer can file · Sub responds | `complaints` table · 4 endpoints · 48h SLA |
| 3 | **W2-T03 CRB Basic** | Verify users (CNIC NADRA Verisys) | Verification flow · single entity type only |
| 4 | **W2-T04 Escalation Engine** | 4h SLA cron auto-escalates | Cron job · status state machine |
| 5 | **W2-T05 AI Monitoring Basic** | 4 hard-coded fraud rules running | `fraud_flags` writer · daily scan |
| 6 | **W2-T06 Trust Profile UI** | User sees own STL/badges | Read-only profile page |
| 7 | **W2-T07 Training/Cert Stub** | Course records + cert auto-issue | Stub tables (full education Phase 2) |
| 8 | **W2-T08 Compliance Dashboard** | Operator sees pending complaints | Operator UI · queue view · escalation timer |

### W2 success criteria
- ✅ Daily cron runs at 00:00 PKT and updates Score for all franchises
- ✅ Customer can file a complaint via UI
- ✅ Sub gets notified within 5 minutes
- ✅ If Sub doesn't respond in 4h, complaint auto-escalates to Master
- ✅ 4 fraud rules actively flag suspicious patterns daily
- ✅ User profile shows STL band + verification status

### W2 NOT in scope (defer to W3+)
- ❌ Wallet credits / debits
- ❌ Order settlement
- ❌ Payment gateway
- ❌ Advanced AI (only 4 hard-coded rules · no ML)
- ❌ Blockchain proof
- ❌ Public Trust Profile sharing (Phase 2)

---

## 🟡 W3 — TREASURY (May 21-27)

### Goal in easy language
> Customer pay kare · escrow mein paisa hold ho · delivery confirm ho · settlement automatically run ho · sab logon ko correct share milay.

### Deliverables (outline · founder can refine)

| # | Ticket | Easy meaning |
|---|--------|--------------|
| 1 | **W3-T01 Wallet System** | Wallet create + balance + txns |
| 2 | **W3-T02 Escrow Logic** | Hold/release flow per order |
| 3 | **W3-T03 JazzCash Integration** | Sandbox payment + webhook |
| 4 | **W3-T04 Settlement Engine v1 wiring** | Existing zip integrated (founder upload pending Q10.7) |
| 5 | **W3-T05 5-way + 5-way splits** | External + Sub internal split logic |
| 6 | **W3-T06 Edge cases Q3.1-3.5** | Agent-less · Master-less · solo Sub · cross-territory |
| 7 | **W3-T07 Refund System** | Refund matrix per existing canonical |
| 8 | **W3-T08 Payout Cron** | Auto-payout scheduling |

### Founder decision needed before W3 starts (May 21)
- Settlement Engine v1 zip upload (Q10.7)
- JazzCash sandbox credentials provisioning
- Pakistan SECP business account ready for live payouts

---

## 🟢 W4 — STABILIZATION (May 28 - Jun 3)

### Goal in easy language
> Pilot ready · sab kuch test ho · 5 Subs onboard ho · monitoring chal raha ho · launch button ready ho.

### Deliverables (outline)

| # | Ticket | Easy meaning |
|---|--------|--------------|
| 1 | **W4-T01 Monitoring Stack** | Prometheus + Grafana + alerts wired |
| 2 | **W4-T02 5 Pilot Subs Onboarding** | CNIC verify · Master assign · territory map |
| 3 | **W4-T03 Dashboard Polish** | UI/UX refinement · responsive · brand colors |
| 4 | **W4-T04 End-to-End Smoke Test** | Customer signup → order → pay → deliver → settle → complaint → resolve |
| 5 | **W4-T05 Backup + DR** | Daily Postgres backup · 7-day retention |
| 6 | **W4-T06 Operations Runbook** | On-call rotation · alert response · escalation tree |
| 7 | **W4-T07 Pilot Launch Checklist** | Go/no-go gates · rollback plan |
| 8 | **W4-T08 Founder Demo + Sign-off** | Final review · launch authorization |

### Founder action items in W4
- Identify and confirm 5 pilot Subs (CNIC verified · Master assigned)
- Sign legal Master + Sub agreements
- Marketing soft-launch in pilot cities
- Customer service readiness

---

## 🚦 PILOT KPI GATE (post-launch · Q11.1 lock)

5 metrics measured for 30 days from June 5:

| Metric | Target | Source |
|--------|--------|--------|
| NPS | ≥40 | Customer survey |
| Refund rate | ≤5% | `orders` table |
| Settlement accuracy | 100% | `settlement_splits` reconciliation |
| Complaint SLA | ≥90% within 48h | `complaints` SLA timer |
| System uptime | ≥99.5% | Monitoring stack |

**5/5 pass for 30 days = Phase 2 unlock authorized.**
**<5/5 = 30-day cure period · re-run pilot.**

---

## 📊 SCOPE PROTECTION (anti-creep enforcement)

Per MES v1.2 anti-creep rules:

| Rule | Enforcement |
|------|-------------|
| No new tables beyond 14 | PR review block |
| No new endpoints beyond 15 | PR review block |
| No imports from `_uploads-source/_governance/05-15-*.md` | Code review block |
| No premature optimization | No Redis · no queues · no async workers in Phase 1 |
| No microservice split | Single Express monolith |
| No real-time STL | Daily cron only |
| No rider economy | No `rider_amount` column |

---

## 🔗 BINDING REFERENCES

- `PHASE-1-MES-ARCHITECTURE.md` v1.2 — execution scope (14 tables · 15 endpoints)
- `EHB-FRANCHISE-CANONICAL-V2.md` v2.1 — 5+1 tier hierarchy
- `STL-SCORE-MAPPING-V2.md` — Score formula (W2 reuses)
- `EHB-CRB-INDUSTRY-FOUNDATION.md` — CRB pattern (W2 simplified version)
- `EHB-F4-OPERATIONS-COMPLIANCE.md` — F4 governance (W2 escalation)
- `_planning/FRANCHISE-EXECUTION-PLAN-V2.md` — full execution plan (this is sprint-level)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-06 (Round 15)** — Created. Founder-locked W1 (foundation) + W2 (trust/compliance) sprint plans. W3 (treasury) + W4 (stabilization) outlined. Pilot June 5 confirmed. 4 weekly sprint gates + 5-metric KPI gate locked. Anti-creep rules enforced.

---

*Implementation Roadmap v1.0 · LOCKED 2026-05-06 · "Foundation → Trust → Treasury → Stabilization → Pilot"*
