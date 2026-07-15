# W4 Sprint Tickets · Stabilization + Dashboards + Pilot Prep · LOCKED v1.0

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase F.1 · execution mode)
> **Sprint:** W4 (May 28 - Jun 3) · Phase 1 final · pilot prep
> **Owner:** Backend Dev + Frontend Dev + Founder + 5 Pilot Subs
> **Dependencies:** ⚠ W3 complete · Settlement Engine working · all 58 STL tests pass

---

## 🎯 SPRINT GOAL

```
By June 3 (W4 end · 2 days before pilot):
  ✅ 4 dashboards live (User · Sub · Master · Admin)
  ✅ Monitoring stack catching issues (Prometheus + Grafana)
  ✅ External pentest passed (OWASP Top 10)
  ✅ UAT signed by 5 Pilot Subs
  ✅ KPI dashboard tracking 5 metrics live
  ✅ Founder demo · go/no-go gate passed
  ✅ Phase 1 legal docs published
  ✅ Incident response playbook tested
```

---

## 📋 W4 TICKET PACK · 14 tickets · ~75 SP total

---

### 🎫 W4-T01 · User Dashboard (customer-facing) · 5 SP

**Title:** Build User Dashboard (Phase 1)

**Description:**
User dashboard = home screen for customers (per Home Dashboard skill Rule 1 universal layout).

**Acceptance Criteria:**
- [ ] Top bar: logo · search · notifications bell · profile avatar (always top-right)
- [ ] Hero: "Welcome [Name]" · Providing/Consuming split (Phase 1 mostly Consuming for buyers)
- [ ] Quick Actions: 4 big icons (Browse Services · Orders · Wallet · Help)
- [ ] Active Services section (orders in progress)
- [ ] Recent Activity (last 10 actions)
- [ ] Pending Tasks (rate completed orders · upload missing docs)
- [ ] Bottom nav (mobile): Home · Search · Notifications · Profile
- [ ] Responsive (mobile + tablet + desktop)
- [ ] Accessibility (per Home Dashboard skill Rule 6: 48px tap targets · multilingual labels)

**Dependencies:** Frontend Dev hired · existing Education AI panel (task #188)
**QA Gate:** Founder demo · accessibility audit

---

### 🎫 W4-T02 · Sub Franchise Dashboard · 5 SP

**Title:** Build Sub Franchise Dashboard (Phase 1)

**Description:**
Sub-Tutor / Sub-Academy view · same universal layout · different data per Rule 3.

**Acceptance Criteria:**
- [ ] Same top bar position (Rule 1 immutable)
- [ ] Hero: Providing/Consuming split (Sub PROVIDES franchise services · CONSUMES nothing in Phase 1)
- [ ] KPI tiles: Active providers · Monthly revenue · Open complaints · STL score
- [ ] Provider list (5-10 teachers per Sub initially)
- [ ] Recent orders table (last 30 days)
- [ ] Pending tasks (approve teacher applications · review complaints)
- [ ] iOS Classic + Diamond style (per Round 16 lock · 3-layer plastic coating)

**Dependencies:** W4-T01 (component library)
**QA Gate:** 5 Pilot Subs review · sign off

---

### 🎫 W4-T03 · Master Franchise Dashboard · 3 SP

**Title:** Build Master Franchise Dashboard (Phase 1 basic)

**Description:**
Master sees aggregate of 25 Subs. Phase 1 = basic view · Phase 2 = full analytics.

**Acceptance Criteria:**
- [ ] Same universal layout
- [ ] Aggregate KPIs: total Subs · territory revenue · avg STL · complaints
- [ ] Sub list with drill-down to each Sub dashboard
- [ ] Pending: approve Sub applications · review escalated complaints

**Dependencies:** W4-T02
**QA Gate:** Founder demo

---

### 🎫 W4-T04 · Admin Dashboard (HQ) · 5 SP

**Title:** Build Admin Dashboard (Phase 1 minimal)

**Description:**
Founder + DMO Director view · Dark Glass style · system-wide metrics.

**Acceptance Criteria:**
- [ ] Dark Glass style: `#0C0E1A` bg · `#7B6EF6` purple · `#2BBFA0` teal · DM Sans
- [ ] System KPIs: total revenue · total orders · total users · uptime · STL distribution
- [ ] User management (search · suspend · review)
- [ ] Complaint queue (T1-T8 escalation tiers · per DMO skill)
- [ ] Audit log viewer (hash chain · forensic search)
- [ ] Configuration editor (industry rules · STL formula constants · per Admin Panel skill)

**Dependencies:** W3-T11 (audit hash chain)
**QA Gate:** Founder demo · permission matrix audit

---

### 🎫 W4-T05 · Prometheus + Grafana Setup · 5 SP

**Title:** Wire monitoring stack with 6 dashboards

**Description:**
Per task #112 + #116 · Prometheus collects metrics · Grafana visualizes · 6 JSON exports.

**Acceptance Criteria:**
- [ ] Prometheus scrapes API metrics every 15s
- [ ] Node exporter for OS metrics
- [ ] PostgreSQL exporter for DB metrics
- [ ] 6 Grafana dashboards: API Health · DB Health · Settlement Metrics · STL Distribution · Order Flow · Complaint Metrics
- [ ] Alert rules: API p95 > 500ms · DB connections > 80% · disk > 85% · settlement failure > 1%
- [ ] Founder gets daily email digest (Round 17 Execution Support Pack)

**Dependencies:** Existing monitoring scaffolding
**QA Gate:** Trigger fake alert → email sent within 2 min

---

### 🎫 W4-T06 · KPI Dashboard (5/5 KPI tracker) · 5 SP

**Title:** Build live KPI dashboard for 30-day Phase 2 unlock gate

**Description:**
Track 5 KPIs daily: NPS · Refund · Settlement · SLA · Uptime. Locked Round 16 + Section M.

**Acceptance Criteria:**
- [ ] 5 KPI tiles with live values + 30-day trend
  - NPS · target ≥ 40
  - Refund rate · target ≤ 5%
  - Settlement accuracy · target 100%
  - SLA compliance · target ≥ 90%
  - Uptime · target ≥ 99.5%
- [ ] Day-1 Pilot Go-Live Gate also tracked (Section M)
- [ ] Color-coded (green pass · yellow warn · red fail)
- [ ] Founder + DMO Director access
- [ ] Daily snapshot saved (audit · trend analysis)

**Dependencies:** W4-T05 (Grafana data sources)
**QA Gate:** Mock 30-day data → all 5 calc correctly

---

### 🎫 W4-T07 · End-to-End Smoke Test · 5 SP

**Title:** E2E test suite (Playwright)

**Description:**
Complete user journey: signup → order → pay → service → rate → settle. Per locked Testing Strategy.

**Acceptance Criteria:**
- [ ] Playwright test: customer signup (PSS L1) → browse 12 services → place order (Online Tuition) → pay JazzCash sandbox → service confirmed → rate teacher → settlement split distributed
- [ ] Teacher journey: apply → CRB exam pass → first session → earn payout
- [ ] Sub Franchise journey: review applications · approve · receive revenue
- [ ] Complaint journey: file complaint · DMO routes · resolution
- [ ] All scenarios run in CI · green required for pilot launch

**Dependencies:** W3-T10 + all W4 dashboards
**QA Gate:** All 4 journeys pass · CI green · 0 flakes

---

### 🎫 W4-T08 · External Pentest (3-day OWASP) · 3 SP (founder hires)

**Title:** External penetration test by 3rd party

**Description:**
3-day OWASP Top 10 audit · founder hires firm (PKR 50K-150K budget).

**Acceptance Criteria:**
- [ ] Tester signs NDA
- [ ] Scope: production-like environment · all 15 endpoints · auth flow · payment flow · admin panel
- [ ] OWASP Top 10 covered: injection · broken auth · sensitive data exposure · XXE · broken access control · misconfig · XSS · deserialization · vulnerable components · logging
- [ ] Findings classified Critical/High/Medium/Low
- [ ] All Critical + High fixed before pilot · Medium documented for Phase 2 · Low backlog
- [ ] Final report archived

**Dependencies:** Founder hire pentester (May 21-23)
**QA Gate:** 0 Critical · 0 High open at pilot launch

---

### 🎫 W4-T09 · UAT with 5 Pilot Subs · 5 SP

**Title:** User Acceptance Testing with 5 Pilot Sub owners

**Description:**
5 Subs (ISB · LHR · KHI · FSD · MUL) test full system · sign off.

**Acceptance Criteria:**
- [ ] Founder identifies + signs MOU with 5 Subs (May 21-25)
- [ ] Onboarding session for 5 Sub owners (Sub onboarding checklist · per Round 17)
- [ ] Each Sub does dry-run: list services · onboard 1 teacher · process 1 mock order · file 1 mock complaint
- [ ] Feedback form (UX · pricing · clarity · trust)
- [ ] Issues triaged · fix or backlog
- [ ] All 5 Subs sign UAT acceptance

**Dependencies:** Founder Sub identification · all dashboards live
**QA Gate:** 5/5 Subs sign UAT · NPS ≥ 50 from Subs

---

### 🎫 W4-T10 · Phase 1 Legal Docs Published · 3 SP

**Title:** 7 Phase 1 legal docs live on website

**Description:**
Per `EHB-EXECUTION-DETAIL-PATCHES-V1.md` Section N · 7 docs.

**Acceptance Criteria:**
- [ ] 7 docs drafted by Claude · reviewed by lawyer · signed by founder:
  1. Privacy Policy
  2. Terms of Service
  3. Refund Policy
  4. Anti-MLM Disclosure
  5. Cookie Policy
  6. Telemedicine Disclaimer (Phase 2 activation language)
  7. AI Assistance Disclaimer
- [ ] Published at: `/legal/privacy` · `/legal/terms` · etc.
- [ ] Linked from footer + signup flow + checkout
- [ ] Bilingual (English + Roman Urdu summary)
- [ ] Version-locked · changelog visible

**Dependencies:** Founder hires lawyer · Claude provides 80% drafts
**QA Gate:** Lawyer signoff · accessible from all key pages

---

### 🎫 W4-T11 · Pilot Sub Onboarding Execution · 5 SP

**Title:** Onboard 5 Pilot Subs to live production

**Description:**
Per `EXECUTION-SUPPORT-PACK.md` (Round 17) · 7-step onboarding × 5 Subs.

**Acceptance Criteria:**
- [ ] Each Sub completes: PSS L5 KYC · KYB · franchise fee paid · CRB office check · contract signed · territory marked · Sub team trained
- [ ] Each Sub adds 5 teachers/providers minimum (25 total at launch)
- [ ] Sample 12 services live per Sub (60 service offerings total)
- [ ] Sub admin trained on dashboard
- [ ] Daily standup with Sub owners (founder hosts)

**Dependencies:** W4-T09 UAT done · Sub MOUs signed
**QA Gate:** 25+ providers live · 60+ service offerings · Subs ready for traffic

---

### 🎫 W4-T12 · Incident Response Playbook · 3 SP

**Title:** Document + test P0/P1/P2 incident response

**Description:**
Per `EHB-EXECUTION-DETAIL-PATCHES-V1.md` Section L.

**Acceptance Criteria:**
- [ ] P0 (full outage · breach · emergency systems down): immediate escalation · rollback · governance notification
- [ ] P1 (AI failures · payment failures · partial outage): 30-min response · failover
- [ ] P2 (degradation · individual feature): 4-hour response
- [ ] On-call rotation: founder + Backend Dev (Phase 1) · Support Lead (Phase 2)
- [ ] Status page live (statuspage.io or self-hosted)
- [ ] Run 1 live drill (mock P0 · founder times response)

**Dependencies:** W4-T05 monitoring · W4-T08 pentest
**QA Gate:** Mock P0 drill: detect → escalate → rollback → resolve in < 30 min

---

### 🎫 W4-T13 · Founder Demo · Go/No-Go Gate · 2 SP

**Title:** Final founder demo · pilot launch decision

**Description:**
June 3 · founder reviews entire system · 5 Pilot Subs present · decides launch or delay.

**Acceptance Criteria:**
- [ ] Live demo: customer signup → order → pay → service → settle → complaint → resolve
- [ ] All 4 dashboards functional
- [ ] All KPIs tracked live
- [ ] All 58 STL tests green
- [ ] Pentest findings: 0 Critical · 0 High open
- [ ] 5 Subs ready · 25+ providers live
- [ ] Founder votes: GO (launch June 5) · NO-GO (delay 1 week · fix issues)
- [ ] Decision documented

**Dependencies:** ALL W4 tickets complete
**QA Gate:** Founder GO vote OR specific delay reason documented

---

### 🎫 W4-T14 · Pilot Launch Day Coordination · 2 SP

**Title:** June 5 launch checklist + war room

**Description:**
Day-of coordination · monitoring · response.

**Acceptance Criteria:**
- [ ] Launch announcement (founder + 5 Subs)
- [ ] Founder · Backend Dev · Frontend Dev all on-call
- [ ] War room (Slack/Discord channel) with Subs
- [ ] Monitoring dashboard on screen
- [ ] First-hour customer signup target: 20+
- [ ] First-day order target: 10+
- [ ] Hourly status reports first 24 hr
- [ ] Founder daily brief auto-generated (per task #146 + #208)

**Dependencies:** W4-T13 GO vote
**QA Gate:** Launch executed · day-1 KPI tile live

---

## 📊 W4 SPRINT METRICS

| Metric | Target |
|--------|:------:|
| Total Story Points | 51 SP (lighter than W3 · stabilization) |
| Tickets | 14 |
| Backend Dev capacity | 40 SP |
| Frontend Dev capacity | 40 SP |
| Founder ops capacity | 20 SP (UAT · Sub onboarding · pentest hire · demo) |
| Total dev capacity | ~100 SP |
| Buffer | +49 SP (room for fixes from pentest · UAT issues) |

---

## 🚨 W4 BLOCKERS

| Action | Owner | Deadline |
|--------|-------|----------|
| 5 Pilot Subs identified + MOU signed | Founder | May 25 |
| External pentester hired | Founder | May 21 |
| Lawyer review of legal docs | Founder + lawyer | May 28 |
| Frontend Dev hired | Founder | Already (May 7) |

---

## ✅ PILOT GO-LIVE CRITERIA (Day-1 launch readiness · per Section M)

- [ ] All 14 W4 tickets closed
- [ ] All 12 W3 tickets closed
- [ ] All 58 STL gold-master tests pass
- [ ] 0 Critical · 0 High pentest findings open
- [ ] 5 Pilot Subs UAT signed
- [ ] 25+ providers live · 60+ service offerings
- [ ] Phase 1 legal docs published
- [ ] Incident response playbook tested
- [ ] KPI dashboard tracking 5 metrics live
- [ ] Founder GO vote on June 3

If criteria fail · pilot delays 1 week · fix issues · re-vote.

---

## 🎯 30-DAY PILOT KPI GATE (Phase 2 unlock)

Tracked daily June 5 - July 5:
- NPS ≥ 40 (from customer + Sub surveys)
- Refund rate ≤ 5% (refunded orders / total orders)
- Settlement accuracy 100% (no money lost · no double-spend)
- SLA compliance ≥ 90% (orders delivered within promised time)
- Uptime ≥ 99.5% (production downtime < 3.5 hours over 30 days)

5/5 pass → Phase 2 unlock (Health activation · LMS Core · advanced AI · etc.)
4/5 pass → Phase 2 partial unlock + fix-and-iterate
< 4/5 → Phase 2 deferred · pilot extended 30 days

---

## 🔗 BINDING REFERENCES

- `_planning/W3-PAYMENT-TICKETS.md` (W3 prerequisite)
- `_planning/EXECUTION-SUPPORT-PACK.md` (Round 17 · Sub onboarding · pilot ops)
- `EHB-EXECUTION-DETAIL-PATCHES-V1.md` (Sections L · M · N)
- `EHB-PRIORITY-BUILD-ORDER.md` v1.0 (W4 = Phase 6 partial + stabilization)
- `EHB-FOUNDER-MASTER-PLAN-V1.md` (full project context)
- `EHB-TESTING-STRATEGY.md` (6-layer testing)
- `EHB-PILOT-SERVICE-CATALOG.md` v1.1 (24 services for pilot)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase F.1 · Execution Batch 1 item #2)** — Created. 14 W4 tickets · 51 SP · 4 dashboards · monitoring · KPI dashboard · E2E tests · pentest · UAT · 5 Sub onboarding · legal docs · incident playbook · founder demo · launch coordination.

---

*W4 Stabilization Sprint · LOCKED 2026-05-08 · "Last sprint before pilot · everything must work."*
