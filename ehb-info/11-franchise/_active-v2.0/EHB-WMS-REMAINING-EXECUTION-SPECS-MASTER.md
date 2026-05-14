# EHB WMS · Remaining Execution Specs Master · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Founder directive)
> **Authority:** Founder (Muhammad Rafi) · explicit integration request
> **Scope:** Execution-level completion checklist · NOT architecture
>
> 🚨 **HARD RULE:**
> - ✅ Architecture phase remains LOCKED (Round 1-27)
> - ❌ No governance drift allowed
> - ❌ No architecture restructuring allowed
> - ❌ No hierarchy changes allowed
> - ❌ No revenue model rewrites allowed
> - ✅ This document ONLY fills execution / detail gaps
>
> Any item below that conflicts with locked architecture must be flagged · NOT silently merged.

---

## 🎯 PURPOSE

Round 1-27 mein architecture-level specs locked ho gaye. Founder ne 17 execution-level areas explicitly identify kiye jahan **detail-level (code-ready) specs** abhi missing hain. Yeh canonical un 17 categories ko track karta hai:

- Owner (kaun karega)
- Phase (kab karega · Phase 1/Phase 2/Phase 3)
- Effort estimate (kitna time)
- Current status (✅/🟡/❌)
- Dependencies (kya pehle hona chahiye)
- Anti-creep gate (Phase 1 vs Phase 2 mein creep nahi)

---

## 📊 EXECUTION COMPLETION STATUS

```
Architecture Layer:        ✅ 100% COMPLETE / LOCKED (Round 1-27)
Execution Detail Layer:    🟡 ~30% (this canonical tracks remainder)
Coding / Deployment:       ❌   0% NOT STARTED (W1 starts May 7)
```

---

## 📋 17 REMAINING EXECUTION CATEGORIES

### 🔴 IMMEDIATE (Phase 1 · Pilot June 5)

These 8 categories are **pilot-blocking** · must complete before/during W1-W4.

---

### 1. Detailed Database Schemas (Phase 1 scope: 14 MES tables)

| Field | Status |
|-------|--------|
| **Owner** | Backend Dev |
| **Phase** | Phase 1 W1 |
| **Scope** | 14 MES v1.2 tables · exact columns · FKs · indexes · audit rules · encryption |
| **Current state** | Outline locked in `PHASE-1-MES-ARCHITECTURE.md` v1.2 · column-level detail PENDING |
| **Effort** | 3-5 days (W1) |
| **Deliverable** | `prisma/schema.prisma` or `migrations/001_initial.sql` with: |
| | - All 14 tables with full column types |
| | - FK relationships explicit |
| | - Indexes on hot paths (user_id · franchise_id · order_id · created_at) |
| | - Audit columns (created_at · updated_at · created_by · audit_hash) |
| | - Encryption flags (CNIC · phone · address fields) |
| **Dependencies** | Settlement Engine v1 zip (founder) for transaction tables |
| **Anti-creep gate** | ❌ NO Health tables in Phase 1 (Phase 2 only) |
| **Status** | 🟡 OUTLINE LOCKED · DETAIL PENDING |

---

### 2. Full API Execution Specs (Phase 1 scope: 15 endpoints)

| Field | Status |
|-------|--------|
| **Owner** | Backend Dev |
| **Phase** | Phase 1 W1-W3 |
| **Scope** | 15 MES v1.2 endpoints · request schema · response schema · validation · STL gate · rate limits · auth |
| **Current state** | Endpoint list locked · request/response schema PENDING |
| **Effort** | 5-7 days (across W1-W3) |
| **Deliverable** | OpenAPI 3.0 spec (`api/openapi.yaml`) with: |
| | - All 15 endpoints documented |
| | - Zod/Joi validation schemas |
| | - STL/governance middleware applied |
| | - Rate limit per endpoint (e.g. 100/min auth · 30/min sensitive) |
| | - Auth required flags |
| | - Error code mapping (per `ERROR-CODES-CATALOG.md`) |
| **Dependencies** | Database schema (Item 1) |
| **Anti-creep gate** | ❌ NO new endpoints beyond MES 15 without founder approval |
| **Status** | 🟡 NAMES LOCKED · SCHEMAS PENDING |

---

### 6. UI/UX Execution (Phase 1 scope: 4 dashboards + customer pages)

| Field | Status |
|-------|--------|
| **Owner** | UI/UX Designer |
| **Phase** | Phase 1 W1-W4 |
| **Scope** | Figma-level execution: Customer pages · 4 dashboards (User · Sub · Master · Admin) |
| **Current state** | Style system locked (MS Fluent + iOS Diamond + Dark Glass) · actual Figma files PENDING |
| **Effort** | 3-4 weeks |
| **Deliverable** | Figma file with: |
| | - Design system (tokens · components · variants) |
| | - 4 dashboards (responsive · accessibility-first) |
| | - Customer pages (home · service detail · order · tracking · complaint) |
| | - Mobile + desktop variants |
| | - Empty states · loading states · error states |
| | - Multilingual support (Urdu + English) |
| **Phase 2 scope** | Patient app · Doctor app · Hospital dashboard · Emergency UI · AI dashboard (DEFERRED) |
| **Dependencies** | UI/UX hire confirmed |
| **Anti-creep gate** | ❌ NO Health UI in Phase 1 |
| **Status** | 🟡 SYSTEM LOCKED · FIGMA PENDING |

---

### 10. DevOps Execution (Phase 1 minimum)

| Field | Status |
|-------|--------|
| **Owner** | Backend Dev (Phase 1) → DevOps Engineer (Phase 2) |
| **Phase** | Phase 1 W1 minimum · Phase 2 full |
| **Scope** | Docker · CI/CD · monitoring · rollback |
| **Phase 1 minimum** | - Dockerfile (Node 20 + PostgreSQL 16) |
| | - GitHub Actions CI (lint · test · build) |
| | - PM2 process manager |
| | - Daily DB backup cron |
| | - Health check endpoint |
| | - Rollback via git tag + DO snapshot |
| **Phase 2 full** | Kubernetes configs · advanced CI/CD · auto-scaling · canary deploys |
| **Effort** | Phase 1: 2-3 days · Phase 2: 2-3 weeks |
| **Dependencies** | DigitalOcean account · GitHub Org |
| **Anti-creep gate** | ❌ NO Kubernetes in Phase 1 (single droplet PM2 OK) |
| **Status** | 🟡 STRATEGY LOCKED · CONFIGS PENDING |

---

### 11. Cloud Deployment Specs (Phase 1 minimum)

| Field | Status |
|-------|--------|
| **Owner** | Backend Dev (Phase 1) → DevOps (Phase 2) |
| **Phase** | Phase 1 W1 |
| **Scope** | DigitalOcean production architecture · staging · load balancing · backups · SSL · firewall |
| **Phase 1 minimum** | - 1× DO droplet (4vCPU · 8GB · 160GB · Ubuntu 24) |
| | - DO Managed PostgreSQL (or in-droplet for cost) |
| | - DO Spaces (S3-compatible storage) |
| | - DO firewall rules (only 80 · 443 · 22 from VPN) |
| | - Let's Encrypt SSL via Certbot |
| | - Nginx reverse proxy |
| | - Single staging droplet (smaller) |
| **Phase 2 full** | Load balancer · multi-droplet · multi-region · CDN |
| **Effort** | Phase 1: 1-2 days · Phase 2: 1 week |
| **Dependencies** | DO account (founder) |
| **Anti-creep gate** | ❌ NO multi-region in Phase 1 |
| **Status** | 🟡 STRATEGY LOCKED · CONFIG SCRIPTS PENDING |

---

### 12. Engineering Sprint System (Phase 1)

| Field | Status |
|-------|--------|
| **Owner** | Founder (chairs) + Backend/Frontend Devs |
| **Phase** | Phase 1 W1-W4 |
| **Scope** | Sprint breakdowns · story points · milestones · dependencies · QA gates |
| **Current state** | W1 + W2 tickets DONE in `_planning/W1-FOUNDATION-TICKETS.md` + `W2-TRUST-COMPLIANCE-TICKETS.md` · W3 + W4 PENDING |
| **Effort** | W3 tickets: 1 day · W4 tickets: 1 day |
| **Deliverable** | - W3-PAYMENT-TICKETS.md (Settlement · Wallet · Refund · 58 STL tests) |
| | - W4-STABILIZATION-TICKETS.md (Dashboards · Monitoring · UAT · Pilot Subs) |
| | - GitHub Issues created from each ticket |
| | - Story points assigned |
| | - QA acceptance criteria per ticket |
| **Dependencies** | None (Claude can complete) |
| **Anti-creep gate** | ❌ NO Phase 2 work in Phase 1 sprints |
| **Status** | 🟡 W1+W2 DONE · W3+W4 PENDING |

---

### 13. QA / Test Library (Phase 1 minimum)

| Field | Status |
|-------|--------|
| **Owner** | Backend Dev + Frontend Dev (Phase 1) → QA Engineer (Phase 2) |
| **Phase** | Phase 1 W1-W4 (light) · Phase 2 full |
| **Scope** | Unit · Integration · E2E · Load · Security · UAT |
| **Phase 1 minimum** | - 58 STL gold-master tests (existing · MUST pass) |
| | - Auth flow E2E (login · OTP · session) |
| | - Order flow E2E (browse → place → pay → settle) |
| | - Complaint flow E2E (file → escalate → resolve) |
| | - Settlement Engine tests (race condition · refund reversal) |
| | - Smoke test before pilot launch |
| **Phase 2 full** | AI testing · emergency testing · governance testing · regression suite |
| **Effort** | Phase 1: 4-5 days · Phase 2: ongoing |
| **Dependencies** | Settlement Engine zip (for STL tests baseline) |
| **Anti-creep gate** | ❌ NO Health tests in Phase 1 |
| **Status** | 🟡 STRATEGY LOCKED · TEST WRITING PENDING |

---

### 14. Security Execution (Phase 1 minimum)

| Field | Status |
|-------|--------|
| **Owner** | Backend Dev (Phase 1) → DevOps + external pentester (Phase 2) |
| **Phase** | Phase 1 W1-W4 + W4 pentest |
| **Scope** | WAF · IDS · JWT rotation · SIEM · pentest |
| **Phase 1 minimum** | - JWT with rotation (15-min access · 7-day refresh) |
| | - bcrypt password hashing (12 rounds) |
| | - Rate limiting per IP + per user |
| | - Helmet.js (CSRF · XSS · clickjacking headers) |
| | - Input validation on every endpoint (Zod) |
| | - SQL injection prevention (parameterized queries) |
| | - Audit log (immutable hash chain) |
| | - W4 external pentest (3 days · OWASP Top 10) |
| **Phase 2 full** | WAF (Cloudflare) · IDS (Wazuh) · SIEM (Graylog) · weekly pentest |
| **Effort** | Phase 1: 3-4 days + W4 pentest · Phase 2: ongoing |
| **Dependencies** | External pentester budget (PKR 50K-150K · founder) |
| **Anti-creep gate** | ❌ NO advanced SIEM in Phase 1 |
| **Status** | 🟡 STRATEGY LOCKED · IMPLEMENTATION PENDING |

---

### 15. Team Scaling Structure (Already Locked Round 27)

| Field | Status |
|-------|--------|
| **Owner** | Founder |
| **Phase** | Phase 1: 4 people · Phase 2: +4 = 8 · Phase 3: ~25-50 |
| **Scope** | Hiring roadmap |
| **Current state** | ✅ DONE in `EHB-TEAM-STRUCTURE.md` v1.0 (Round 27) |
| **Phase 1 actions** | Hire 3 devs by May 7 (founder critical action) |
| **Status** | ✅ COMPLETE (just hire execution remaining) |

---

### 16. Launch Operations System (Phase 1)

| Field | Status |
|-------|--------|
| **Owner** | Founder + Support Lead (Phase 2) |
| **Phase** | Phase 1 W4 + 30-day post-launch |
| **Scope** | Onboarding workflows · KPI gates · monitoring · incident response |
| **Phase 1 minimum** | - 5 Pilot Sub onboarding script (per Execution Support Pack) |
| | - 5/5 KPI dashboard (NPS · Refund · Settlement · SLA · Uptime) |
| | - Daily monitoring routine (founder + support) |
| | - Incident response playbook (P0/P1/P2 severity) |
| | - On-call rotation (founder + 1 dev) |
| **Effort** | 2-3 days W4 + ongoing |
| **Dependencies** | 5 Pilot Subs identified (founder) · Monitoring stack live |
| **Anti-creep gate** | ❌ NO multi-country ops in Phase 1 |
| **Status** | 🟡 SCRIPT EXISTS (Execution Support Pack) · KPI DASHBOARD PENDING |

---

### 17. Investor & Business Materials (Already Locked Round 16)

| Field | Status |
|-------|--------|
| **Owner** | Founder |
| **Phase** | Ongoing (raise as needed) |
| **Scope** | Investor deck · financial projections · TAM/SAM/SOM · pilot metrics |
| **Current state** | ✅ Investor pitch deck DONE (task #148) · Founder fundraising kit DONE (task #149-150) · Founder Master Plan DONE (Round 16) |
| **Pilot metrics post-launch** | Will be added to deck after 30-day data |
| **Status** | ✅ MATERIALS DONE · pilot metrics PENDING (post-launch) |

---

### 🟡 PHASE 2 ONLY (Activates after 5/5 KPI gate)

These 9 categories are **Phase 2 Health-specific** · DO NOT execute in Phase 1.

---

### 3. AI Prompt Engineering (Phase 2 only)

| Field | Status |
|-------|--------|
| **Owner** | AI Engineer (Phase 2 hire) |
| **Phase** | Phase 2 W1-W4 |
| **Scope** | 5 healthcare AI module prompts |
| **Modules** | 1. Symptom AI (intake form → suggested specialty) |
| | 2. Emergency Triage AI (symptoms → severity score) |
| | 3. Fraud Detection (transaction patterns → fraud score) |
| | 4. Report Summarization (lab reports → patient-friendly) |
| | 5. Doctor Co-Pilot (consultation assist · diagnosis suggestions) |
| **Deliverable** | - System prompts per module |
| | - Few-shot examples |
| | - Temperature + token settings |
| | - Output format (JSON schema) |
| | - Eval test set (50 cases per module) |
| | - Explainability log format |
| | - Hallucination guardrails |
| **Effort** | 3-4 weeks (1 module per week) |
| **Dependencies** | OpenAI API key · medical advisory board (Phase 2) |
| **Anti-creep gate** | ❌ NO AI medical decisions autonomous (per Q18 lock) · doctor ALWAYS signs |
| **Status** | ❌ PHASE 2 ONLY |

---

### 4. Integration Specifications (Phase 2 Health)

| Field | Status |
|-------|--------|
| **Owner** | Backend Dev + Phase 2 hires |
| **Phase** | Phase 2 W4-W12 |
| **Scope** | PMDC · DRAP · Rescue 1122 · Sehat Card · JazzCash/Easypaisa (Phase 1 split) |
| **Phase 1 (now)** | JazzCash + Easypaisa (founder Settlement Engine zip) |
| **Phase 2 (Health)** | - PMDC verification API (doctor credentials) |
| | - DRAP medicine database (drug catalog · controlled drug list) |
| | - Rescue 1122 emergency dispatch API |
| | - Sehat Card insurance API (eligibility · claims) |
| **Each integration needs** | - API endpoint URL + auth method |
| | - Request/response schemas |
| | - Fallback/retry logic (exponential backoff) |
| | - Circuit breaker pattern |
| | - Cache layer (Redis · TTL) |
| | - Health check + monitoring |
| **Effort** | Phase 1 JC/EP: included in W3 · Phase 2: 1 week per integration |
| **Dependencies** | API access (regulator MOUs · founder negotiates) |
| **Anti-creep gate** | ❌ NO PMDC/DRAP/1122/Sehat in Phase 1 |
| **Status** | ❌ PHASE 2 ONLY (except JC/EP which is W3) |

---

### 5. Telemedicine Technical Decision (Phase 2)

| Field | Status |
|-------|--------|
| **Owner** | AI Engineer + Backend Dev (Phase 2) |
| **Phase** | Phase 2 W2-W4 |
| **Scope** | Choose media server: LiveKit vs mediasoup vs Janus vs Agora |
| **Decision criteria** | - Self-hosted vs managed |
| | - Cost per user-minute |
| | - Latency in Pakistan |
| | - Encrypted recording support |
| | - Low-bandwidth fallback (3G areas) |
| | - WebRTC + SIP gateway (for landline emergency) |
| **Recommended initial research** | LiveKit (open-source · self-hosted · good latency · Cloudflare turn) |
| **Deliverable** | - Decision document with comparison matrix |
| | - PoC test (1-week trial each) |
| | - Final architecture diagram |
| | - Cost projection per 1K consultations |
| **Effort** | 2-3 weeks (research + PoC) |
| **Dependencies** | Phase 2 active · AI Engineer hired |
| **Anti-creep gate** | ❌ NO telemedicine in Phase 1 |
| **Status** | ❌ PHASE 2 ONLY |

---

### 7. Legal & Compliance Documents (Phase 2 Health-heavy)

| Field | Status |
|-------|--------|
| **Owner** | Founder + lawyer (Phase 2 retainer) |
| **Phase** | Phase 2 W1-W4 (Health) · Phase 1 light (general) |
| **Phase 1 minimum** | - Privacy Policy (GDPR-style · published on website) |
| | - Terms of Service |
| | - Refund Policy |
| | - Anti-MLM disclosure (per §7) |
| | - Cookie Policy |
| **Phase 2 (Health)** | - Telemedicine consent form (patient + doctor) |
| | - Doctor service agreement |
| | - Hospital partnership contract template (Track B) |
| | - HIPAA-equivalent Pakistan healthcare privacy policy |
| | - AI governance policy (per Q18 lock) |
| | - Data retention policy (7-year per Q17) |
| | - Patient data subject rights policy |
| **Effort** | Phase 1: 1 week (lawyer) · Phase 2: 2-3 weeks |
| **Dependencies** | Lawyer retainer (founder · ~PKR 100K-200K) |
| **Anti-creep gate** | ❌ NO Health legal docs in Phase 1 |
| **Status** | ❌ MOSTLY PHASE 2 (Phase 1 minimum pending) |

---

### 8. Healthcare Exam Banks (Phase 2)

| Field | Status |
|-------|--------|
| **Owner** | AI Engineer (auto-generate) + medical advisor (review) |
| **Phase** | Phase 2 W1-W2 |
| **Scope** | 12 specialties × 50 MCQs each = 600 MCQs minimum |
| **Specialties** | GP · Specialist · Surgeon · Dentist · Psychiatrist · Pediatrician · Gynaecologist · Cardiologist · Dermatologist · Orthopedic · Ophthalmologist · ENT |
| **Each MCQ** | - Question text |
| | - 4 options |
| | - Correct answer + explanation |
| | - Difficulty rating (basic/intermediate/expert) |
| | - STL/CRB level mapping (L1-L9) |
| **Auto-generation** | Per CRB skill auto-generate per industry · medical advisor reviews 10% sample |
| **Existing baseline** | `_settings/exams/WMS.json` (50+ general MCQs · valid · expand to specialties) |
| **Effort** | 1 week auto-generate + 1 week medical review |
| **Dependencies** | Medical advisor retainer (Phase 2) |
| **Anti-creep gate** | ❌ NO exam banks in Phase 1 |
| **Status** | ❌ PHASE 2 ONLY (general WMS exam exists) |

---

### 9. Pricing Engine Detail (Phase 2 Health)

| Field | Status |
|-------|--------|
| **Owner** | Backend Dev (Phase 2) |
| **Phase** | Phase 2 W2-W3 |
| **Scope** | Consultation · lab · pharmacy · emergency pricing tables |
| **Per Q22 lock** | Provider sets price within HQ guideline range · transparent on listing |
| **Tables needed** | - Consultation pricing (per specialty · per consultation type · ranges) |
| | - Lab test pricing (catalog · standardized) |
| | - Pharmacy markup rules (controlled vs OTC · max margin) |
| | - Emergency pricing logic (auto-apply · no haggling) |
| | - Insurance reimbursement mapping |
| **Effort** | 2 weeks Phase 2 |
| **Dependencies** | Medical advisor (range guidelines) · Health activation |
| **Anti-creep gate** | ❌ NO Health pricing in Phase 1 |
| **Status** | ❌ PHASE 2 ONLY |

---

## 📊 OWNER × PHASE MATRIX

| Owner | Phase 1 (now-Jun 5) | Phase 2 (post-pilot) | Phase 3 (year 2-3) |
|-------|---------------------|----------------------|---------------------|
| **Founder** | Hire team · DO/GitHub · Settlement zip · 5 Subs · Phase 1 legal · investor materials | Lawyer retainer · medical advisor · Phase 2 hires · KPI gate review | International expansion · regulator negotiations |
| **Backend Dev** | DB schema · 15 APIs · DevOps min · Cloud min · Security min · QA min | Health APIs · pricing engine · advanced security | Multi-region · scaling |
| **Frontend Dev** | Customer pages · 4 dashboards · Figma implementation | Patient/Doctor/Hospital UI · AI dashboards | Mobile native · multi-language full |
| **UI/UX Designer** | Figma execution · design system · accessibility | Health UI design · multilingual expansion | International UI variants |
| **AI Engineer (P2)** | — | 5 AI prompts · telemed media server choice · exam banks auto-gen | AI marketplace expansion |
| **DevOps (P2)** | — | Kubernetes · advanced CI/CD · multi-region prep · WAF/IDS/SIEM | Multi-country infra |
| **QA Engineer (P2)** | — | Health test suite · regression · pentest coordination | Country-specific QA |
| **Support Lead (P2)** | — | DMO ops · pilot Sub coaching · launch ops scaling | Country support teams |
| **Lawyer (P2 retainer)** | Phase 1 minimum docs | Health legal pack · contracts · compliance | Country legal |
| **Medical Advisor (P2)** | — | Exam review · pricing ranges · AI prompt review | Specialty expansion |

---

## 🚨 ANTI-CREEP RULES (per Round 27 lock · re-affirmed)

For ANY work item:

| Rule | Enforcement |
|------|-------------|
| Phase 1 = Education + Business pilot ONLY | ❌ Block ANY Health work in Phase 1 sprints |
| MES v1.2 = 14 tables · 15 endpoints | ❌ Block ANY new schema/endpoint without founder approval |
| Universal hierarchy locked | ❌ Block ANY tier change |
| Universal revenue 50/20/10/10/10 | ❌ Block ANY split rewrite (Health Track A/B is ONLY exception) |
| Anti-MLM §7 immutable | ❌ Block ANY recruitment-based earning |
| Pilot June 5 hard date | ❌ Block ANY scope creep that risks date |
| Architecture LOCKED Round 1-27 | ❌ Block ANY redesign · only patches allowed |

---

## 🎯 PHASE 1 IMMEDIATE ACTION ITEMS (Pilot blockers)

These execution items must complete BEFORE June 5:

| # | Item | Owner | Deadline |
|---|------|-------|----------|
| 1 | DB schema (14 tables · column-level) | Backend Dev | W1 end (May 13) |
| 2 | 15 API specs (OpenAPI 3.0) | Backend Dev | W2-W3 (May 27) |
| 3 | Figma design system + 4 dashboards | UI/UX | W1-W3 (May 27) |
| 4 | Frontend implementation | Frontend Dev | W2-W4 (Jun 3) |
| 5 | DevOps min (Docker + CI/CD + DO droplet) | Backend Dev | W1 (May 13) |
| 6 | Cloud min (DO + DB + SSL + firewall) | Backend Dev | W1 (May 13) |
| 7 | W3 + W4 sprint tickets (Claude task) | Claude | This week |
| 8 | QA min (E2E flows + STL tests) | Backend Dev | W4 (Jun 3) |
| 9 | Security min (JWT + Helmet + audit) | Backend Dev | W1-W2 (May 20) |
| 10 | External pentest (3-day OWASP) | Founder hires | W4 (Jun 3) |
| 11 | Phase 1 legal docs (Privacy · ToS · Refund) | Founder + lawyer | W4 (Jun 3) |
| 12 | Launch ops (KPI dashboard + Sub onboarding) | Founder + Support | W4 (Jun 3) |

**12 Phase 1 execution items · 28 days · 3 devs + founder. Tight but doable.**

---

## 🟢 PHASE 2 BACKLOG (Activates after 5/5 KPI gate)

| # | Item | Phase 2 Week |
|---|------|:------------:|
| 13 | AI prompt engineering (5 modules) | W1-W4 |
| 14 | PMDC + DRAP + 1122 + Sehat integrations | W4-W12 |
| 15 | Telemedicine media server choice + PoC | W2-W4 |
| 16 | Patient/Doctor/Hospital/Emergency/AI UI | W1-W6 |
| 17 | Phase 2 legal docs (Health-heavy) | W1-W4 |
| 18 | 12 specialty exam banks (600 MCQs) | W1-W2 |
| 19 | Pricing engine (consultation/lab/pharmacy/emergency) | W2-W3 |
| 20 | DevOps full (K8s · advanced CI/CD · WAF/IDS/SIEM) | W1-W2 |
| 21 | Cloud full (LB · multi-droplet · multi-region prep) | W1-W2 |

**Phase 2 activates only when 5/5 KPI gate passes for 30 days.**

---

## 🌍 PHASE 3 BACKLOG (Year 2-3)

- Multi-country · multi-currency · F5 international · 38 industries · blockchain validators · EHBGC token · 25-50 person team

---

## 📐 EXECUTION DETAIL COMPLETION FORMULA

```
Total execution items:  17 categories
Phase 1 (now):           8 categories partial/full
Phase 2 (post-pilot):    9 categories
Phase 3 (year 2-3):      Subset of all 17 + scaling

Current detail completion:
  ✅ Already done:       2 (Team Structure · Investor materials)
  🟡 Partial/outline:    7 (DB · API · UI/UX · DevOps · Cloud · QA · Security · Sprint · Launch ops)
  ❌ Phase 2 only:       9 (AI · Health integrations · Telemed · Health UI · Health legal · Exam banks · Pricing · advanced DevOps · advanced Cloud)

Phase 1 detail completion target by June 5: ~60% of all 17 categories
Phase 2 completion target by Phase 2 end (~Q4 2026): ~95%
Phase 3 = ongoing
```

---

## 🔗 BINDING REFERENCES

- `EHB-PRIORITY-BUILD-ORDER.md` v1.0 (Round 27)
- `EHB-TEAM-STRUCTURE.md` v1.0 (Round 27)
- `EHB-PILOT-SERVICE-CATALOG.md` v1.1 (Round 27)
- `PHASE-1-MES-ARCHITECTURE.md` v1.2
- `EHB-FRANCHISE-CANONICAL-V2.md` v2.1
- `HLT-WMS-UNIFIED.md` v1.1 (Phase 2 Health spec)
- `EHB-FOUNDER-MASTER-PLAN-V1.md`
- `_planning/W1-FOUNDATION-TICKETS.md`
- `_planning/W2-TRUST-COMPLIANCE-TICKETS.md`
- `_planning/EXECUTION-SUPPORT-PACK.md`

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Founder execution directive)** — Created. 17 execution-level categories tracked · Phase 1 vs Phase 2 split enforced · owner/effort/dependency matrix · anti-creep rules re-affirmed · architecture LOCKED status preserved.

---

## 🚨 FINAL ENFORCEMENT NOTICE

```
ARCHITECTURE LAYER:        ✅ COMPLETE / LOCKED · DO NOT REOPEN
EXECUTION DETAIL LAYER:    🟡 IN PROGRESS · this document tracks
CODING / DEPLOYMENT:       ❌ NOT STARTED · W1 begins May 7

This document is execution completion ONLY.
Architecture / governance / hierarchy / revenue model are LOCKED.
Any drift attempt must be flagged · not silently merged.
```

---

*EHB WMS Remaining Execution Specs Master · v1.0 LOCKED · 2026-05-08 · "Architecture frozen · Execution focused · Pilot June 5."*
