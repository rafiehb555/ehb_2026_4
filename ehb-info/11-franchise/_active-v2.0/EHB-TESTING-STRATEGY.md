# EHB Testing Strategy · Canonical v1.0

> **Status:** 🔴 LOCKED v1.0 · 2026-05-06 (Round 16)
> **Authority:** Founder confirmed "abhi banana chahiye" · treasury + complaints + STL coming · testing critical
> **Scope:** Phase 1 pilot (May 7 - Jun 5) · Phase 2 expansion outline

---

## 🎯 6-LAYER TESTING APPROACH

```
1. Unit Tests          → individual function correctness
2. Integration Tests   → service-to-service flows
3. E2E Tests           → full user journey
4. Load Tests          → handles real traffic
5. Security Tests      → safe from attacks
6. UAT (User Acceptance) → real pilot Subs validate
```

---

## 🔬 LAYER 1 · UNIT TESTS

### Targets
- **Coverage goal:** 80% line coverage on backend logic
- **Tool:** Jest (Node.js standard · already in monorepo)
- **Run:** Every commit · CI gate

### What MUST have unit tests (locked)
- Settlement Engine (5-way + Sub internal split logic) · 58 gold-master tests already exist (task #15)
- Score calculation (4-factor formula)
- Edge cases Q3.1-Q3.5 (agent-less · master-less · solo Sub · cross-territory)
- Serial generator (CRB Foundation format)
- Hash chain integrity (audit_events)
- 4 fraud rules (DUP_DEVICE · HIGH_REFUND · COMPLAINT_CLUSTER · VELOCITY)
- Auth (JWT sign/verify · OTP · session revoke)
- RBAC middleware (5+1 tier permission matrix)

### What's optional in Phase 1
- UI components (Phase 2 with React Testing Library)
- Localization strings
- Marketing pages

### CI gate
- All unit tests pass · zero failures · zero skipped without comment
- Coverage report posted to PR (informational · not blocking initially)

---

## 🔗 LAYER 2 · INTEGRATION TESTS

### Targets
- **Tool:** Supertest + Jest (HTTP-level testing)
- **Run:** Every PR · CI gate

### Required integration test scenarios

| # | Scenario | Components |
|---|----------|------------|
| 1 | Customer registration → OTP verify → JWT issued → dashboard access | Auth + Users + Sessions + RBAC |
| 2 | Master creates Sub franchise → audit log entry | Franchises + Audit + RBAC |
| 3 | Customer files complaint → Sub gets flagged → Master escalates | Complaints + Escalation + Notifications |
| 4 | Daily Score cron runs → all franchises updated | STL Engine + Score history |
| 5 | Order paid → escrow held → delivered → settlement runs → splits credited | Orders + Escrow + Settlement + Wallets |
| 6 | Complaint → refund processed → settlement reversed → leader credit reversed | Refunds + Compensating txns |
| 7 | Logout → JWT revoked → next request returns 401 | Sessions + Auth |
| 8 | 4 fraud rules → flag created → audit log | Fraud detection + Audit |

---

## 🌐 LAYER 3 · END-TO-END (E2E) TESTS

### Targets
- **Tool:** Playwright (cross-browser · headless · CI-friendly)
- **Run:** Pre-deploy · Friday before each sprint exit

### Critical E2E paths (W4 must verify)

```
PATH 1 · Customer happy path:
  Register → Verify OTP → Login → Browse services → Select service →
  Place order → Pay (JazzCash sandbox) → Receive confirmation →
  Mark delivered → Rate Sub → See order in history

PATH 2 · Sub operational:
  Sub login → See order queue → Accept order → Update status →
  Mark delivered → See settlement credited → Check wallet

PATH 3 · Master oversight:
  Master login → See all Subs in territory → Drill into Sub →
  See complaints · scores · revenue → Escalate complaint to HQ

PATH 4 · Complaint + recovery:
  Customer files complaint → Sub doesn't respond 4h → auto-escalate to Master →
  Master resolves → audit log → customer satisfaction recorded

PATH 5 · Refund:
  Customer requests refund → Sub agrees → settlement reverses →
  customer gets refund (JazzCash sandbox) → audit log
```

---

## 💪 LAYER 4 · LOAD TESTING

### Targets
- **Tool:** k6 (open-source · scriptable · CI-friendly)
- **Run:** Before pilot launch · monthly post-launch

### Pilot scale targets

| Metric | Target | Reasoning |
|--------|-------:|-----------|
| Concurrent users | 50 | 5 Subs × 10 customers active = 50 |
| Requests per second | 30 | Realistic peak for pilot |
| P95 response time | <500ms | Acceptable UX |
| P99 response time | <2000ms | Tail latency limit |
| Error rate | <1% | High reliability |

### Phase 2 scale targets

| Metric | Target |
|--------|-------:|
| Concurrent users | 5,000 |
| RPS | 1,000 |
| P95 | <300ms |
| P99 | <1500ms |

### Critical endpoints to load-test

- `POST /api/v1/auth/login` (auth-heavy)
- `GET /api/v1/dashboard` (dashboard read)
- `POST /api/v1/orders` (write-heavy)
- `POST /api/v1/orders/:id/pay` (payment webhook)
- `POST /api/v1/orders/:id/deliver` (settlement trigger · most expensive)

---

## 🔒 LAYER 5 · SECURITY TESTS

### OWASP Top 10 checklist (mandatory before pilot launch)

- [ ] **A01 Broken Access Control** — RBAC middleware tests · IDOR (insecure direct object reference) tests
- [ ] **A02 Cryptographic Failures** — JWT signing strong · password hashing bcrypt cost 12 · TLS 1.3 only
- [ ] **A03 Injection** — parameterized queries everywhere · no string concat in SQL
- [ ] **A04 Insecure Design** — threat model documented · settlement double-spend prevention
- [ ] **A05 Security Misconfiguration** — helmet · CSP · no debug mode in prod
- [ ] **A06 Vulnerable Components** — `npm audit` clean · auto-updates patched
- [ ] **A07 Authentication Failures** — rate-limit on login · session revoke works
- [ ] **A08 Data Integrity Failures** — hash chain on audit_events · settlement reconciliation
- [ ] **A09 Logging Failures** — audit_events captures all mutations · no PII in logs
- [ ] **A10 SSRF** — outbound requests whitelisted

### Penetration test
- Pre-pilot: hire external pentest firm (Pakistan-local OK · ~PKR 200K)
- Phase 2: quarterly scans

---

## 👥 LAYER 6 · USER ACCEPTANCE TESTING (UAT)

### Pre-launch UAT (Week 4 · May 28 - Jun 3)

**Participants:** 5 pilot Subs + 5 friendly customers (founder's network)

**Test sessions:**
- Day 1: Sub onboarding (CNIC · profile · service listing · receive first order)
- Day 2: Customer flow (browse · order · pay · receive)
- Day 3: Complaint flow (file · escalate · resolve)
- Day 4: Edge cases (refund · agent-less · cross-territory)
- Day 5: Mobile responsive · bug list · founder demo

**Pass criteria:**
- 5/5 Subs onboard successfully
- 10/10 customer orders placed and settled
- 3/3 complaints resolved within SLA
- Zero P0/P1 bugs · ≤5 P2 bugs

---

## 📱 MOBILE RESPONSIVENESS TESTING

### Devices to test (W4 mandatory)
- iPhone 12/13/14 (Safari)
- Samsung Galaxy A series (Chrome PK majority)
- Mid-range Android (3GB RAM · slow 3G)
- iPad Mini

### Targets
- All pages render < 3 seconds on 3G
- Touch targets ≥ 44px
- Forms work on mobile keyboard
- No horizontal scroll on 360px wide

---

## 🚨 BLOCKING BUGS (P0/P1)

### P0 (block launch · drop everything to fix)
- Money disappears (settlement bug)
- Auth bypass (anyone can log in as anyone)
- Audit trail breaks (hash chain fails)
- Database corruption
- All users locked out
- Public PII leak

### P1 (fix within 24h post-launch)
- Specific user can't login (not all)
- Settlement off by ≤PKR 100 (logged · not auto-fixed)
- One feature broken but workaround exists
- Performance degraded but functional

### P2 (fix within sprint)
- UI glitches
- Non-critical reports broken
- Cosmetic issues

### P3 (backlog)
- Nice-to-have improvements
- Polish items

---

## 🛡 PILOT KPI VERIFICATION (Q11.1 lock)

Test instruments running 30 days post-launch:

| KPI | Test method |
|-----|-------------|
| NPS ≥ 40 | Customer survey after each order completion |
| Refund rate ≤ 5% | DB query: refunds / total orders |
| Settlement accuracy 100% | Daily reconciliation: SUM(settlement_splits) === expected |
| Complaint SLA ≥ 90% within 48h | DB query: complaints WHERE resolved_at <= sla_due_at |
| Uptime ≥ 99.5% | Prometheus + uptime monitoring service |

---

## 📊 TESTING PHASE BY SPRINT

| Sprint | Testing focus | Owner |
|--------|---------------|-------|
| **W1** (Foundation) | Unit tests for: Auth · Users · Franchises · RBAC · Audit · Schema migrations | Backend Dev |
| **W2** (Trust) | Integration tests for: Score cron · complaints · escalation · CRB · fraud rules | Backend Dev |
| **W3** (Treasury) | **CRITICAL:** Settlement Engine 58 gold-master + edge cases Q3.1-Q3.5 + load test settlement endpoint | Backend Dev + QA |
| **W4** (Stabilization) | E2E tests · UAT · security pentest · mobile responsive · OWASP checklist | Full team + external pentester |

---

## 🚦 SPRINT EXIT GATES

Each Friday before next sprint:
- [ ] All unit tests passing
- [ ] All integration tests passing
- [ ] No P0 bugs open
- [ ] Coverage report posted
- [ ] Manual smoke test by founder/dev lead

Pre-pilot launch (Jun 4):
- [ ] All E2E paths green
- [ ] Load test pass
- [ ] OWASP Top 10 ✓
- [ ] UAT signed off
- [ ] Mobile responsive ✓
- [ ] Pentest report ≤ medium issues only

---

## 🔗 BINDING REFERENCES

- `PHASE-1-MES-ARCHITECTURE.md` v1.2 — system under test
- `_planning/W1-FOUNDATION-TICKETS.md` — W1 unit tests embedded
- `_planning/W2-TRUST-COMPLIANCE-TICKETS.md` — W2 integration tests embedded
- `_planning/IMPLEMENTATION-ROADMAP.md` — sprint gates aligned

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-06 (Round 16)** — LOCKED. 6-layer approach · per-sprint testing · Q11.1 KPI verification · OWASP Top 10 mandatory · 58 STL gold-master tests preserved · UAT plan · mobile responsive targets.

---

*EHB Testing Strategy v1.0 · LOCKED 2026-05-06 · "Test the bones · trust the building"*


---

## EHB AI Integration (Inherited)

This document inherits AI integration from EHB's universal AI Ocean principle.
See `1-master/EHB-AI-OCEAN-MANIFESTO.md` for the full doctrine.

AI is integrated via parent canonical docs · relevant auto-architect skills (PSS · CRB · JPS · DMO · Wallet · Franchise · AI Marketplace · Admin · Home Dashboard · UIUX · Industry Onboarder · Content Simplifier · User Story Generator · Blockchain) · 11-tier AI subscription system · and 6 AI Flagship modules (Lawyer · Diagnosis · Tutor · Resume · Business Advisor · Fraud Detector).

Founder lock: **No EHB component operates without AI integration.**

