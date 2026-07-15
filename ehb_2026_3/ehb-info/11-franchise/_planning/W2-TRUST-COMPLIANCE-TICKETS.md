# W2 Trust & Compliance Sprint · Dev Ticket Pack

> **Status:** 🟡 PLANNED v1.0 · 2026-05-06 (Round 15)
> **Window:** May 14-20, 2026
> **Theme:** Trust & Compliance — STL · complaints · CRB basic · escalation
> **Dependency:** W1 must pass exit gate (May 13)

---

## 📋 TICKET LIST (8 tickets · ~75 story points)

| ID | Title | Points | Owner | Day | Depends |
|----|-------|:------:|-------|-----|---------|
| W2-T01 | STL Engine + Daily Cron | 13 | Backend Dev | D1-D2 | W1 done |
| W2-T02 | Complaint System (file/respond/escalate) | 13 | Backend Dev | D2-D3 | T01 |
| W2-T03 | CRB Basic (user verification only) | 8 | Backend Dev | D3 | T01 |
| W2-T04 | Escalation Cron (4h SLA enforcer) | 8 | Backend Dev | D3-D4 | T02 |
| W2-T05 | AI Monitoring Basic (4 fraud rules) | 8 | Backend Dev | D4 | T01 |
| W2-T06 | Trust Profile UI (user-facing) | 8 | Frontend Dev | D3-D5 | T01 |
| W2-T07 | Training/Cert Stub (DB + minimal UI) | 5 | Backend + Frontend | D4-D5 | T01 |
| W2-T08 | Compliance Dashboard (operator view) | 12 | Frontend Dev | D4-D5 | T02, T04 |

**Total: 75 story points** · 5-day plan for 2 devs.

---

## 🎫 TICKET HIGHLIGHTS

### W2-T01 · STL Engine + Daily Cron

**Goal:** Daily Score recompute · feeds dashboards + routing decisions.

**Cron schedule:** `0 0 * * *` (00:00 PKT daily)

**Formula (Round 7 lock):**
```
Score = Rating × 30% + Speed × 25% + Completion × 25% + ComplaintInverse × 20%
```

**Acceptance:**
- [ ] Cron runs daily · all franchises processed in < 5 minutes (pilot scale)
- [ ] Each row in `score_history` has 4 component values + final score
- [ ] `franchises.performance_score` updated atomically
- [ ] Score → STL band mapping (`<60`=L1-6 · `60-69`=L7 · `70-79`=L8 · `80-89`=L9 · `90-100`=L10)
- [ ] API endpoint: `GET /api/v1/franchises/:id/score` returns `{ performance_score, stl_tier, stl_band }`
- [ ] Audit log row per franchise on score change
- [ ] Idempotent (re-run safe)

---

### W2-T02 · Complaint System

**Endpoints:**
- `POST /api/v1/complaints` — customer files
- `PATCH /api/v1/complaints/:id` — Sub responds / Master escalates / resolve
- `GET /api/v1/complaints` — list scoped by role

**Workflow:**
```
File → status=open · sla_due_at=NOW()+48h
  ↓ (Sub responds within SLA)
status=sub_response
  ↓ (Master review)
status=master_review · resolved · escalated
```

**Acceptance:**
- [ ] All 4 endpoints working
- [ ] SLA timer accurate
- [ ] Notifications: in-app at minimum (email Phase 2)
- [ ] Audit log entries on every state change
- [ ] Categories: `delivery_delay` · `quality` · `wrong_item` · `refund` · `other`

---

### W2-T03 · CRB Basic (user verification only)

**Scope:** Simplified CRB Foundation v1.0 · just user CNIC verification.

**Endpoint:** `POST /api/v1/users/me/verify` — submits CNIC for NADRA Verisys

**Acceptance:**
- [ ] Stub NADRA Verisys integration (W2 = mock 90% success rate · real API in Phase 2)
- [ ] Status: `pending` · `verified` · `failed`
- [ ] On verify: user gets `verified_at` timestamp
- [ ] Audit log entry
- [ ] Score component update on verify (small boost)

> **NOT in W2:** product/brand/profile/company/teacher/doctor/provider verification (all Phase 2 per CRB Foundation canonical).

---

### W2-T04 · Escalation Cron (4h SLA enforcer)

**Cron schedule:** Every 5 minutes (high-frequency · short tasks)

**Logic:**
```
For each open complaint where status='open' AND opened_at + 4h < NOW():
  status = 'master_review'
  Audit log: 'auto_escalated_to_master'
```

**Acceptance:**
- [ ] Cron runs every 5 min
- [ ] Stale complaints auto-escalate
- [ ] Idempotent (re-running won't double-escalate)
- [ ] Notification to Master on escalation

---

### W2-T05 · AI Monitoring Basic (4 fraud rules)

**4 hard-coded rules (locked in MES v1.2):**

| Rule | Trigger | Action |
|------|---------|--------|
| `DUP_DEVICE` | Same device hash · 2 wallets · 24h | Flag · audit |
| `HIGH_REFUND` | Refund rate > 15% in 7 days | Flag · audit |
| `COMPLAINT_CLUSTER` | 3+ complaints same Sub in 7 days | Flag · audit |
| `VELOCITY` | Order velocity 10× baseline | Flag · audit |

**Cron schedule:** Daily at 00:30 PKT (after Score cron)

**Acceptance:**
- [ ] All 4 rules execute daily
- [ ] Hits create rows in `fraud_flags` table
- [ ] Audit log row per flag
- [ ] No ML · no LLM · pure SQL/JS rules

---

### W2-T06 · Trust Profile UI

**Page:** `/profile/me`

**Visible to user:**
- STL band badge (e.g. "L9 · Strong")
- Score number
- Verified status (CNIC NADRA Verisys)
- Open complaints count (own)
- Resolved complaints count
- Recent activity (last 10 actions)

**Acceptance:**
- [ ] Read-only UI · no editing
- [ ] Loads in < 2 seconds
- [ ] Mobile-responsive

> **NOT in W2:** public sharable profile · QR codes · embed widgets (all Phase 2 per F4 canonical).

---

### W2-T07 · Training/Cert Stub

**Scope:** DB + minimal UI · full Education AI integration is Phase 2.

**Tables (in MES v1.2 already):** `entity_links` (used for cert linkage)

**Pages:**
- `/training` — list available courses (hardcoded list of 3-5 per pilot)
- `/training/:id` — course detail · "I completed this" button (stub · auto-issues cert)

**Acceptance:**
- [ ] User can mark course completed (stub · no real exam)
- [ ] Cert auto-issued (DB row in `entity_links` linking user → course)
- [ ] Cert visible on Trust Profile
- [ ] Phase 2 real Education integration deferred

---

### W2-T08 · Compliance Dashboard

**Page:** `/dashboard/compliance` (Sub/Master/Core access)

**Widgets:**
- Open complaints queue (filtered by region)
- SLA timers per row (countdown · red when <30 min)
- Escalations pending (highlighted)
- Verification requests pending
- Daily fraud flags summary

**Acceptance:**
- [ ] Real-time updates (poll every 30s · or websocket if simple)
- [ ] Action buttons: respond · escalate · resolve
- [ ] Filterable by status · SLA risk · category

---

## 🚦 W2 EXIT CRITERIA (Friday May 20)

- [ ] All 8 tickets at `done`
- [ ] Smoke test: customer files complaint → Sub gets notified → if no response in 4h auto-escalates → Master resolves
- [ ] STL daily cron ran successfully twice
- [ ] 4 fraud rules ran successfully twice
- [ ] CNIC verification stub working
- [ ] Trust profile shows correct data
- [ ] Compliance dashboard usable by operator
- [ ] No P0 bugs · founder demo

---

## 🛡 W2 ANTI-CREEP RULES

| Don't add in W2 | Wait for |
|------------------|----------|
| Real NADRA Verisys API | Phase 2 (W2 = mock) |
| Email/SMS notifications | W4 (or Phase 2) |
| ML-based fraud | Never (4 hard-coded rules only in MES) |
| Public Trust Profile sharing | Phase 2 |
| Real Education AI exams | Phase 2 |
| AI auto-enforcement | Phase 2 (F4 canonical) |
| Wallet credits/debits | W3 |
| Settlement | W3 |

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-06 (Round 15)** — Created. 8 detailed dev tickets · 75 story points · 5-day plan. Acceptance criteria · anti-creep rules · exit gates per founder W2 plan.

---

*W2 Trust & Compliance Sprint v1.0 · PLANNED 2026-05-06 · "Now the system trusts itself"*
