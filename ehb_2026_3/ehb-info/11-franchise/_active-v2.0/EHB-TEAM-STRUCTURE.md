# EHB Team Structure · Canonical v1.0

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Round 27)
> **Authority:** Founder-confirmed Phase 1 + Phase 2 team composition
> **Pilot date:** June 5, 2026

---

## 🎯 PHASE 1 TEAM (Pilot · June 5)

| # | Role | Count | When | Notes |
|---|------|:-----:|------|-------|
| 1 | **Founder / Product Owner** | 1 | Existing | Muhammad Rafi · vision · final decisions · investor relations |
| 2 | **Backend Developer** | 1 | Hire by May 7 | Node.js + Express + PostgreSQL · MES v1.2 implementation |
| 3 | **Frontend Developer** | 1 | Hire by May 7 | Next.js 14 + Tailwind · 4 dashboards + customer pages |
| 4 | **UI/UX Designer** | 1 | Hire by May 7 | MS Fluent for marketing · iOS+Diamond for franchise · Figma · accessibility-first |

**Phase 1 team total: 4 people** (1 founder + 3 hires)

### Phase 1 responsibilities

```
Founder (Rafi):
  - Vision · roadmap · final approvals
  - 5 critical actions (devs · DO · Settlement zip · pilot Subs · Service Catalog)
  - Investor relations
  - Daily standup chair

Backend Dev:
  - W1 tickets (auth · users · franchises · audit · RBAC)
  - W2 tickets (STL · complaints · CRB basic · escalation · fraud rules)
  - W3 tickets (wallet · escrow · settlement · refund)
  - W4 monitoring + smoke test

Frontend Dev:
  - Customer-facing pages (home · service detail · order · tracking · complaint)
  - 4 dashboards (User · Sub · Master · Admin)
  - Mobile responsive
  - Accessibility (per Home Dashboard skill Rule 6)

UI/UX Designer:
  - Figma designs · MS Fluent style for marketing
  - iOS Classic + Diamond for franchise dashboards
  - Component library
  - Founder review weekly
```

---

## 🎯 PHASE 2 TEAM (Post 5/5 KPI Gate)

| # | Role | Count | When | Notes |
|---|------|:-----:|------|-------|
| 5 | **AI Engineer** | 1 | Phase 2 W1-W2 | OpenAI integration · custom orchestration · explainability · 7 AI agents per layer |
| 6 | **DevOps Engineer** | 1 | Phase 2 W1 | Multi-region deployment · monitoring · auto-scaling · backup · disaster recovery |
| 7 | **QA Engineer** | 1 | Phase 2 W2 | 6-layer testing strategy · UAT · pentest coordination · regression suite |
| 8 | **Support Lead** | 1 | Phase 2 W3 | DMO operations · pilot Subs onboarding · customer service · complaint handling |

**Phase 2 team total: 8 people** (4 Phase 1 + 4 new hires)

### Phase 2 responsibilities

```
AI Engineer:
  - Real LLM integration (existing GPT-4 hybrid + GPT-4o-mini · per task #183)
  - 7 AI agents per layer (Sub AI · Master AI · CRB AI · etc.)
  - Health AI modules (symptom checker · emergency triage · fraud · summarization · co-pilot)
  - Explainability log (every AI decision)
  - Continuous improvement

DevOps Engineer:
  - DigitalOcean Load Balancer + multi-droplet
  - Multi-region rollout (UAE · KSA · etc.)
  - Monitoring stack (Prometheus + Grafana · per task #112)
  - Auto-scaling (Redis + BullMQ · per task #125)
  - Backup + DR drills

QA Engineer:
  - Unit + Integration + E2E + Load + Security + UAT
  - External pentest coordination
  - Regression suite for 58 STL gold-master tests
  - Phase 2 industries QA expansion

Support Lead:
  - DMO operations (per F4 governance · 7-tier complaint queue)
  - Pilot Subs continuous coaching
  - Customer service team management
  - Complaint resolution metrics
```

---

## 🎯 PHASE 3+ TEAM (Year 2-3 · International expansion)

When Phase 3 unlocks (multi-country · 38 industries):
- 2 more Backend Devs
- 2 more Frontend Devs
- 1 Mobile Native Developer (iOS + Android · React Native per tech stack lock)
- 1 Data Engineer (analytics · ClickHouse migration · per task #212)
- 1 Country Manager per non-PK country
- 1 Compliance Officer per regulated industry (PMDC · DRAP · etc.)
- DMO Officers per role (Director · Manager · Analyst · Inspector · Support)
- Remote compliance workforce (per F4 lock · scaled per region)

**Phase 3 team total: ~25-50 people depending on expansion speed**

---

## 💼 HIRING CHECKLIST (Phase 1 · this week)

### Backend Dev · job spec
```
Title: Senior Backend Developer · EHB Technologies
Location: Pakistan (remote OK · Lahore preferred)
Compensation: PKR 200K-400K/month + equity option

Required:
- 4+ years Node.js + Express
- 3+ years PostgreSQL (advanced queries · migrations)
- JWT authentication + RBAC implementation
- Express middleware patterns
- API design (REST · versioning · error handling)
- Settlement / financial logic experience preferred

Nice-to-have:
- Pakistan SECP / FBR familiarity
- Healthcare or franchise system experience

Interview: 2 rounds (technical 60min + founder 30min)
Start: May 7, 2026
First task: W1-T01 (repo bootstrap · 5 SP)
```

### Frontend Dev · job spec
```
Title: Senior Frontend Developer · EHB Technologies
Location: Pakistan (remote OK)
Compensation: PKR 180K-350K/month + equity option

Required:
- 4+ years Next.js + React
- TypeScript strong
- Tailwind CSS expert
- Responsive design (mobile-first)
- API integration (REST + error handling)

Nice-to-have:
- Accessibility-first (WCAG · multilingual)
- Urdu UI i18n experience
- Healthcare or B2B dashboard experience

Interview: 2 rounds + portfolio review
Start: May 7, 2026
First task: W1-T09 (basic dashboards · 8 SP)
```

### UI/UX Designer · job spec
```
Title: Senior UI/UX Designer · EHB Technologies
Location: Pakistan (remote OK)
Compensation: PKR 150K-300K/month + equity option

Required:
- 4+ years product design
- Figma expert
- Component library / design system experience
- MS Fluent / iOS / Material Design fluency
- Mobile + desktop responsive design

Nice-to-have:
- Healthcare or fintech UX experience
- Accessibility-first portfolio
- Multilingual interface design

Interview: portfolio review + design challenge (2-hour brief)
Start: May 7, 2026
First task: Design system audit + universal layout per Home Dashboard skill Rule 1+2
```

---

## 📋 INTERVIEW QUESTIONS (founder + dev lead)

### Technical screening (45 min)
1. Walk me through your last project's architecture
2. How would you implement RBAC middleware in Express?
3. How do you handle race conditions in financial transactions?
4. Show me a complex SQL query you've written
5. How would you migrate a database with zero downtime?

### Cultural / fit (15 min)
6. Pakistan-first product · how do you handle local context?
7. Anti-MLM is a hard rule · how would you explain to a junior?
8. 30-day pilot deadline · how do you stay focused?
9. Founder is non-technical · how do you communicate progress?
10. Question for us?

### Technical assignment (take-home · 1 hour)
- Implement audit middleware with hash chain integrity
- Demo via GitHub gist
- Code review by founder + dev lead

---

## 🛡 EQUITY + COMPENSATION FRAMEWORK

| Role | Salary range (PKR) | Equity option |
|------|---------------------|---------------|
| Founder | N/A (founder) | 100% pre-investment · diluted later |
| Backend Dev (Senior) | 200K-400K/month | 0.5-2% (4-year vest · 1-year cliff) |
| Frontend Dev (Senior) | 180K-350K/month | 0.5-2% (4-year vest · 1-year cliff) |
| UI/UX Designer | 150K-300K/month | 0.25-1% (4-year vest · 1-year cliff) |
| Phase 2 hires | per market rate | 0.1-1% per role |

Note: Equity decisions need founder + legal counsel finalization before offers.

---

## 🔗 BINDING REFERENCES

- `EHB-FOUNDER-MASTER-PLAN-V1.md` — full project context
- `_planning/W1-FOUNDATION-TICKETS.md` — first sprint work
- `_planning/W2-TRUST-COMPLIANCE-TICKETS.md` — second sprint
- `_planning/EXECUTION-SUPPORT-PACK.md` — DO+GitHub setup runbook
- `EHB-FRANCHISE-CANONICAL-V2.md` — context for devs

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Round 27)** — Created. 4-person Phase 1 team (Founder + Backend + Frontend + UI/UX) · 4-person Phase 2 expansion (AI + DevOps + QA + Support Lead) · 8-person Phase 1+2 total · Phase 3+ scaling outline · hiring specs · interview questions · equity framework.

---

*EHB Team Structure v1.0 · LOCKED 2026-05-08 · "Right people · right time · right phase."*
