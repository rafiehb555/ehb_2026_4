# EDU · Education Industry Master Plan · UNIFIED v1.1

> **Status:** 🔴 LOCKED v1.1 · 2026-05-08 (Phase D.1.1 · all drifts RESOLVED)
> **Authority:** Founder 11-phase blueprint (Phase 0-10) + Locked architecture (Round 1-27) + Existing project (tasks #51, #61, #79, #105, #166-218) + Founder drift resolution A·N·Y
> **Pilot date:** June 5, 2026 (Education pillar #1 · 12 services LOCKED)
> **Position in EHB:** Industry pillar #1 of 3 (Education + Business + Health)
>
> **v1.1 changes from v1.0:** All 3 drift items RESOLVED by founder (2026-05-08):
> - **Drift A · Revenue Model:** ✅ Universal 50/20/10/10/10 (NO Education exception · pillar unification preserved)
> - **Drift B · Tech Stack:** ✅ Keep locked · Phase 1 Modular Monolith (Express + REST + PostgreSQL + OpenAI) · Phase 2+ gradual microservice extraction allowed (AI Service · Notification Service · Analytics Service)
> - **Drift C · Phase 10:** ✅ Continue existing UAE/KSA/UK global expansion plan · Phase 10 detail mergeable later without architecture break
>
> **Sources merged:**
> 1. Founder Phase 0-9 detailed blueprints (saved scratchpad)
> 2. Existing OLD `industries/EDU.md` v1.0 (if exists)
> 3. HPS.md v1.0 (Human Professional Services · education-adjacent)
> 4. JPS.md v1.0 (Jobs Platform & Skills · 4-skill stack)
> 5. INDUSTRY-SERVICES-CATALOG.md (38 industries master)
> 6. EHB-PILOT-SERVICE-CATALOG v1.1 (12 EDU services locked Round 27)
> 7. Education AI build (tasks #188-218 · already in production code)
> 8. AI Marketplace integration (tasks #79 · #151)
>
> **CRITICAL:** This canonical SUPERSEDES any prior fragmentary EDU specs. All other EDU references redirect here.

---

## 🎯 1 PROJECT IDENTITY

### Branding
- **Internal code:** `EDU`
- **Public brand:** "EHB Education" (consumer-facing) · "EHB Academy" (alternate · per founder Phase 4)
- **Tagline:** "AI-Powered Skill Economy · Learn · Verify · Earn"
- **Strategic position:** First pillar of 3-pillar super-app (Education + Business + Health)

### Core Mission
EHB Education sirf LMS nahi hai. Yeh:
- AI Education Ecosystem
- Skill-to-Job System
- Franchise Network
- Certification Network
- Industry-Linked Learning Platform

### Locked Architecture Position
- Industry pillar #1 (active in Phase 1 pilot June 5)
- Sub-tier under EHB Core (5+1 universal hierarchy preserved)
- Connects to all 8 shared core systems (NOT separate department mesh)

---

## 🎯 2 GOALS

### Strategic (3-year targets)
| Goal | Target |
|------|--------|
| Active Students | 100K (Phase 1 PK) → 1M (Phase 3 global) |
| Active Teachers | 5K (Phase 1) → 50K (Phase 3) |
| Course completion rate | ≥60% |
| Cert verification accuracy | 100% (no fake certs) |
| Job placement rate | ≥40% within 6 months of cert |

### Phase 1 Pilot KPIs (June 5 - July 5)
- Customer signups: 200-800 (per Pilot Service Catalog estimate)
- Orders placed: 100-500
- Avg order value: PKR 5K-8K
- 30-day GMV: PKR 500K-4M
- HQ revenue (50%): PKR 250K-2M

---

## 🎯 3 USER TYPES

### Locked EHB Universal Roles (per JPS skill Rule 2 + Round 14)
| EHB Role | Education Mapping | PSS Min | CRB Min | Phase |
|----------|-------------------|:-------:|:-------:|:-----:|
| Browser (L0) | Free preview · 3 AI/day | L0 | None | 1 |
| Buyer | Student (consumer) | L1-L3 | None | 1 |
| Seller | Teacher / Trainer / Coach | L4 | L5 | 1 |
| Sub Franchise | Local Education Sub (city-level) | L5 | L6 | 1 |
| Master Franchise | Regional Education Master | L7 | L7 | 2 |
| Corporate Franchise | Enterprise Training Provider | L8 | L8 | 2 |
| Country Franchise | National Education Authority (PK = EHB Core) | L9 | L9 | 2 |
| Online Franchise | Digital-only academy (Phase 2) | L5 | L6 | 2 |
| Inspector | CRB classroom verifier | L5 | L8 | 2 |
| Internal Agent | Operational support · NOT public | L4 | None | 1 |
| DMO Officer | Education complaint handler | L7 | None | 2 |

### Founder's 7 Education Roles → Locked EHB Roles Mapping
| Founder Phase 0/7 Role | Locked EHB Mapping |
|------------------------|--------------------|
| Super Admin | EHB Core admin (L10) |
| Education Admin | DMO Officer (Education domain) |
| Franchise Owner | Sub/Master/Country Franchise (per scale) |
| Institute Admin | Corporate Franchise (school/academy) |
| Teachers/Instructors | Seller (with CRB L5+) |
| Students | Buyer |
| Corporate Recruiters | Corporate Franchise (B2B hiring side · also JPS Employer) |

✅ **Drift 1 RESOLVED:** Founder's 7 roles map cleanly to locked 11 EHB roles.

---

## 🎯 4 FEATURES LIST

### Phase 1 (Pilot June 5) · 12 services LOCKED Round 27
1. School Admission Guidance (one-off · 3K-8K)
2. Online Tuition (recurring · 1K-2K/hour)
3. Skills Courses (vocational + soft skills · 5K-15K)
4. Freelancing Training (Fiverr/Upwork · 8K-20K · 4-6 week)
5. AI Learning Assistant (subscription · 500-2K/mo)
6. Language Courses (English · Arabic · IELTS/TOEFL · 8K-15K)
7. Exam Preparation (FSC · CSS · Matric · Inter · 25K-60K · 3-6 month)
8. Career Counseling (5K-15K · one-off / package)
9. Professional Certifications (PMP · ACCA · 30K+)
10. Educational Consultancy (3K-10K hourly / project)
11. Study Abroad Guidance (50K+ · package)
12. Digital Skills Training (coding · design · marketing · 15K-50K)

### Phase 2 (post 5/5 KPI gate) · Founder's expanded vision
- LMS Core (per Phase 1 founder blueprint · 10 modules)
- Live Learning System (Zoom + native · per Phase 1 founder blueprint)
- AI Learning Engine full (6 AI modules per Phase 3 · expanded)
- Course Marketplace
- White-Label Institute SaaS
- Enterprise Training Portal
- Job + Skill Ecosystem (per Phase 6 founder blueprint)
- Mobile native app (React Native · per locked tech stack)
- All 38 industries integration (per Phase 2 founder blueprint)
- Multilingual full (Punjabi · Sindhi · Pashto · regional)
- Voice-first UX

### Phase 3 (Year 2-3 · per Phase 10 founder blueprint)
- Multi-country expansion (UAE · KSA · UK)
- Global certifications recognition
- International franchise expansion
- Multilingual full (Arabic · English regional)
- AI Operating System integration full

---

## 🎯 5 USER FLOWS

### Universal flow (LOCKED · per Master Orchestrator skill)
```
ENTRY → PSS → CRB → JPS → SERVICE → DMO
```

### Student (Buyer) flow
```
Discover → Browse 12 services → Service detail → 
PSS L1 (email + phone OTP) → Order placement → 
Payment (JazzCash/Easypaisa) → Service delivery 
(tuition session / course access / consultation) → 
Rating + review → Settlement (5-way split) → 
Optional: complaint → DMO → Refund/resolution
```

### Teacher (Seller) onboarding flow
```
Apply → PSS L1-L4 (CNIC NADRA Verisys) → 
JPS profile (subjects · grades · experience) → 
CRB L5 exam (pedagogy + subject + classroom · 70% pass) → 
HEC equivalence check (foreign degrees · optional) → 
First lesson recorded (10-min · CRB review) → 
Sub franchise endorsement (territory) → 
Activated · listed publicly → 
Earns through service delivery → 
6-month CRB refill (1 student survey + 1 lesson update)
```

### Sub Franchise (Education) onboarding flow
```
Apply → PSS L5 (full KYC + KYB) → 
Pay franchise fee (PKR 50K/100K/200K per tier) → 
CRB L6 (KYB + physical office check + bar/diploma display) → 
Master interview → Contract signed → 
Territory exclusive (1 city · 5-year) → 
Train Sub team (Owner + Sales + Support per Round 3 split) → 
Onboard 5 teachers minimum → 
Activate · receive 20% revenue from territory orders
```

### Industry Integration (per Phase 2 founder blueprint)
```
Education provides verified skill →
JPS matches to job →
Employer (any industry · IT/Health/Law/Finance/etc.) hires →
Hiring commission flows to:
- 50% HQ
- 20% Sub (where teacher is) 
- 10% Master
- 10% Agent (recruiter referral · if any)
- 10% Reserve

NEW industry connects via configuration (per Master Orchestrator skill).
```

---

## 🎯 6 PAGES & SCREENS

### Customer-facing (Phase 1 · per Home Dashboard skill Rule 1)
- `/` Landing (MS Fluent style · `#FAFAFA` bg · existing)
- `/education` Industry hub
- `/services/edu/:slug` Service detail
- `/orders/:id` Order tracking
- `/orders/:id/complaint` Complaint flow
- `/profile` User profile
- `/wallet` User wallet
- `/dashboards/user` Personal dashboard

### Teacher-facing (Phase 1 · uniform layout per Home Dashboard skill)
- `/dashboards/teacher` Teacher home
- `/teacher/students` Active students
- `/teacher/sessions` Live sessions calendar
- `/teacher/earnings` Earnings + STL
- `/teacher/profile` Public profile

### Franchise dashboards (Phase 1 · iOS Diamond style)
- `/dashboards/sub` Sub Franchise (5 cities pilot)
- `/dashboards/master` Master Franchise (Phase 2)
- `/dashboards/admin` HQ Admin

### Phase 2 expanded (per founder Phase 1 blueprint)
- `/lms` LMS Core (course player)
- `/lms/live` Live class room (LiveKit Phase 2)
- `/lms/exam` Exam engine
- `/lms/cert` Certificate viewer
- `/career` Career roadmap (AI generated)
- `/jobs` Job matching (JPS integration)
- `/marketplace` Course marketplace

### UI Style locks (per Round 16)
- Public/marketing: MS Fluent · `#FAFAFA` bg · `#534AB7` purple primary
- Franchise dashboards: iOS Classic + Diamond Dual Theme · 3-layer plastic coating
- Internal/admin: Dark Glass · `#0C0E1A` bg · `#7B6EF6` purple · `#2BBFA0` teal

---

## 🎯 7 DATABASE ARCHITECTURE

### Phase 1 (uses MES v1.2 generic tables · NO new tables)
14 MES tables already cover Education pilot:
- `users` (students + teachers + Sub owners)
- `roles` (per locked 11 roles)
- `franchises` (5+1 hierarchy · Education sub-type via `industry_code='EDU'`)
- `services` (12 EDU services seed data)
- `orders` (consultation · tuition session · course enrollment)
- `service_sessions` (1-on-1 tuition · group class · course completion)
- `wallets` + `wallet_transactions` + `settlements`
- `complaints` · `audit_log` · `rbac_permissions` · `fraud_flags` · `notifications`

✅ **Anti-creep:** No Phase 1 schema additions needed.

### Phase 2 (extends MES · ~10 new tables)
- `edu_courses` (course catalog · modules · lessons)
- `edu_enrollments` (student × course)
- `edu_lessons` (course content · video · text · quiz)
- `edu_quizzes` + `edu_quiz_attempts`
- `edu_exams` (CRB-graded · per Round 27 Q4)
- `edu_certificates` (QR + blockchain hash)
- `edu_live_sessions` (LiveKit room · attendance)
- `edu_assignments`
- `edu_career_roadmaps` (AI generated per student)
- `edu_skill_assessments`

### Phase 3 (multi-country)
- `edu_regulators` (HEC · foreign country authorities)
- `edu_country_curriculum_overrides`

---

## 🎯 8 API ARCHITECTURE

### Phase 1 (uses MES v1.2 endpoints · 15 endpoints baseline)
All EDU operations route through generic MES endpoints:
- `POST /api/v1/auth/login` → student/teacher login
- `GET /api/v1/services?industry=EDU` → 12 EDU services
- `POST /api/v1/orders` → book tuition / enroll course
- `POST /api/v1/payments/init` → JazzCash/Easypaisa
- `POST /api/v1/complaints` → file complaint
- `GET /api/v1/dashboards/:role` → role-specific dashboard

### Phase 2 (~20 new endpoints under `/api/v1/edu/`)
- `POST /api/v1/edu/courses` (teacher create)
- `GET /api/v1/edu/courses/:id`
- `POST /api/v1/edu/enrollments`
- `POST /api/v1/edu/lessons/:id/complete`
- `POST /api/v1/edu/exams/:id/start`
- `POST /api/v1/edu/exams/:id/submit`
- `GET /api/v1/edu/certificates/:id` (public verification)
- `POST /api/v1/edu/live/start` (LiveKit room)
- `GET /api/v1/edu/career-roadmap` (AI generated)
- `POST /api/v1/edu/skill-assessment`

### Existing Education AI endpoints (already built · tasks #188-218)
- `POST /api/learn/feedback` (👍/👎 micro-feedback)
- AI tutor endpoints (per `EDUCATION-AI-QUALITY.md` canonical)
- Book reader endpoints (existing build)

---

## 🎯 9 AI LOGIC

### 6 AI Education Modules (per Phase 1+3 founder blueprint · LOCKED)
Mapped to existing AI Marketplace + Education AI build:

| Module | Existing? | Phase | Function |
|--------|:---------:|:-----:|----------|
| 1. AI Tutor | ✅ Built (task #188) | 1 | Personalized teaching · ELI5 · 2-min crash course |
| 2. AI Roadmap Builder | 🟡 Partial | 2 | Career roadmap from skill profile |
| 3. AI Skill Detector | ❌ New | 2 | Weakness analysis from quiz history |
| 4. AI Career Advisor | ❌ New | 2 | Future jobs suggestion · salary prediction |
| 5. AI Exam Generator | 🟡 Partial (task #128) | 2 | Dynamic papers per industry |
| 6. AI Interviewer | ❌ New | 2 | Mock interviews · resume polish |

### AI Routing (per Master Orchestrator skill)
- Education queries → `tutor.explain` / `tutor.summary` / `tutor.generateQuiz`
- Min STL: L0 (Assistant mode for free users · 3 AI/day)
- L1+ unlimited tutor · L4+ premium AI
- L7+ Agent mode (multi-step learning plan)

### AI-Native Operation Rules (per Home Dashboard skill Rule 8)
- Voice commands: "Mujhe Karachi mein math tuition chahiye"
- Multilingual: Urdu + English (Phase 1) · regional (Phase 2)
- Smart suggestions based on history · STL · industry · location

### Anti-Hallucination + Disclaimers (per Phase 9 Founder · Phase 2 Education)
- AI assists only · NEVER autonomous diagnosis (medical) or legal advice
- Doctor / lawyer queries → route to OLS / Health AI with explicit disclaimers
- Per Q18 lock (Health) parallel · same applies to Education advice limits

---

## 🎯 10 ADMIN CONTROLS

### Locked admin hierarchy (per DMO skill + Round 14)
| Role | Education Domain | PSS | Phase |
|------|------------------|:---:|:-----:|
| Super Admin (Founder + Board) | All ecosystem · L10 + 2FA | L10 | 1 |
| DMO Director | Education complaints + slashing | L10 | 2 |
| DMO Manager | Per-Sub Education oversight | L8 | 2 |
| DMO Analyst | Education KPIs · reports | L7 | 2 |
| DMO Support | Education student complaints | L7 | 2 |
| DMO Inspector | Classroom physical verification | L8 | 2 |
| AI System | Auto-decisions for low-risk Education | N/A | 1 |

### Founder's 5 Education Admin Levels → Locked 7-Tier DMO Mapping
| Founder Phase 7 Admin | Locked DMO Mapping |
|------------------------|--------------------|
| Global Super Admin | EHB Core Super Admin (L10 + 2FA) |
| Department Director | DMO Director (Education domain) |
| Regional Manager | DMO Manager OR Country Franchise (per scope) |
| Branch Manager | Sub Franchise Owner |
| Operational Staff | Internal Agent OR DMO Support |

✅ **Drift 7 RESOLVED:** Founder's 5 admin levels fit within locked 7-tier DMO + Franchise hierarchy.

### Phase 1 admin staffing (locked Round 27 Team Structure)
- Founder = Super Admin
- Backend Dev / Frontend Dev / UI/UX Designer = build team only
- DMO roles staffed in Phase 2

---

## 🎯 11 SECURITY REQUIREMENTS

### 4-Layer security (per Phase 9 founder · maps to locked stack)
1. **User Security:** JWT (15-min access · 7-day refresh) · bcrypt 12 rounds · MFA Phase 2
2. **Application Security:** Helmet.js · Zod validation · rate limiting · audit hash chain
3. **Infrastructure Security:** Cloudflare DDoS · Let's Encrypt SSL · DO firewall · backups
4. **AI Security:** Prompt injection guardrails · output moderation · explainability log

### Education-specific security
- Anti-cheat exam system (Phase 2): browser lockdown · AI suspicious activity · plagiarism
- Certificate fraud prevention: QR + blockchain hash · public verification API
- Teacher credential fraud: HEC API + CRB physical visit (L6 mandatory)
- Student data privacy: minor protection · parent consent for under-18

---

## 🎯 12 INTEGRATIONS

### Phase 1 (already locked Round 16)
- AWS SES · transactional email
- Local PK SMS · OTP
- Google Maps · Sub franchise location

### Phase 2 (Education-specific)
- HEC Equivalence API · foreign degree verification
- HEC Verification API · institution validation
- Pakistan Bar Council (when OLS activates) · NOT in EDU
- LiveKit · video classes (per Round 27 telemed lock · same provider)
- Khan Academy / YouTube embed · external content
- Coursera / edX (future · global certs)

### Phase 3 (international)
- Foreign country education authorities (per Phase 10 founder)
- Multi-currency wallet (UAE · KSA · UK)

---

## 🎯 13 AUTOMATION RULES

### Founder-aligned automation (per Phase 7 + locked DMO/CRB skills)
- Auto-grade MCQs (Exam engine)
- Auto-issue certificate on course completion (per CRB skill Auto-Manager 5)
- Auto-promote teacher designation (Junior → Expert) when STL+CRB+months met (per JPS skill Auto-Manager 9)
- Auto-route complaint to DMO Manager (per DMO skill 7-tier escalation)
- Auto-disburse teacher salary on session confirmation (per JPS skill Auto-Manager 8)
- Auto-detect cheating in exams (Phase 2)
- Auto-generate career roadmap (Phase 2)

### Daily cron jobs (Phase 1)
- STL recompute (00:00 PKT · 4-factor formula)
- 4-hour escalation cron (Sub → Master → Corporate → Country → HQ)
- Refill reminder (30/14/7/1 days before)

---

## 🎯 14 REVENUE MODEL · 🟡 DRIFT FLAG

### Locked Universal Split (per Round 3 · all industries default)
External 5-way per order:
- HQ 50%
- Sub Franchise 20%
- Master Franchise 10%
- Agent 10% (or Reserve if no agent)
- Reserve 10%

Sub internal 5-way (mandatory · 7-day disbursement):
- Owner 40%
- Sales staff 25%
- Support staff 15%
- Office overhead 10%
- Tax reserve 10%

### Founder-Proposed Revenue Streams (Phase 5 blueprint)
- Subscriptions (Free · Student Premium · Instructor Premium · Institute · Enterprise)
- Franchise fees (joining · monthly royalties)
- SaaS subscriptions (white-label institutes)
- AI premium (subscription)
- Certifications (paid certs)
- Marketplace commissions
- Hiring commissions
- Live class instructor earnings

### ✅ DRIFT A · RESOLVED · Universal Revenue Model

**Founder lock (2026-05-08):** Option A · Universal 50/20/10/10/10 applies to ALL EDU revenue streams.

**Reasoning:** Pure EHB ecosystem unified · same treasury logic across Education · Health · Law · Finance · Insurance · Franchise · AI Marketplace. Benefits: scaling easy · finance automation simplified · AI analytics improved · cross-industry revenue reporting unified.

**Application to all EDU revenue streams:**
- Course sales · 50/20/10/10/10
- Tuition session payment · 50/20/10/10/10
- Certificate fees · 50/20/10/10/10
- Hiring commissions · 50/20/10/10/10
- Subscription bundles · 50/20/10/10/10 (pre-paid · same split applies)
- Marketplace commissions · 50/20/10/10/10
- Live class instructor earnings · 50/20/10/10/10
- White-label SaaS fees · 50/20/10/10/10

Sub internal split (40/25/15/10/10) applies on Sub's 20% share · per Round 3 lock.

**NOTE:** Health (HLT/WMS) remains the ONLY industry-specific revenue exception (Track A 85/10/5 + Track B 70/10/10/10) per Round 26 Q2=d. All other 37 industries (including Education) follow universal split.

---

## 🎯 15 DEVELOPMENT PHASES

### Founder's 11 phases → Locked Phase 1/2/3 mapping

| Founder Phase | Content | Locked EHB Phase | Status |
|:-------------:|---------|:----------------:|:------:|
| 0 · Foundation Vision | Architecture · roles · ecosystem | Locked Round 1-27 | ✅ Done |
| 1 · Core Education System | LMS · students · teachers · courses · AI · exams · certs | EHB Phase 2 (post-pilot) | 🟡 Pending |
| 2 · Industry Integration | EDU connects to IT · Health · Law · Finance · etc. | EHB Phase 2-3 | 🟡 Pending |
| 3 · AI OS Integration | 6 AI modules · centralized AI | EHB Phase 2 | 🟡 Pending |
| 4 · Franchise Ecosystem | 5 franchise types · royalty · white-label | EHB Phase 2 (Sub franchise active in Phase 1) | 🟡 Partial |
| 5 · Monetization | 8 revenue streams · subscriptions · enterprise | EHB Phase 2 | 🟡 Pending |
| 6 · Job + Skill Ecosystem | JPS integration · skill verification · hiring | EHB Phase 2 (JPS minimal in Phase 1) | 🟡 Partial |
| 7 · Department Architecture | 13 EDU departments · admin hierarchy | EHB ongoing (8 shared cores · NOT 13 EDU-specific) | ✅ Mapped |
| 8 · Tech Execution | Database · APIs · DevOps · cloud | EHB Phase 1 W1-W4 | 🟡 In progress |
| 9 · Security + Compliance | 4-layer security · AI governance | EHB Phase 1 minimum + Phase 2 full | 🟡 Phase 1 active |
| 10 · Scaling + Global | Multi-country · multilingual · UAE/KSA/UK | EHB Phase 3 (Year 2-3) | 🔴 Phase 3 |

✅ **Drift 11+12 RESOLVED:** Founder's 11 phases mapped to locked 3-phase EHB roadmap.

---

## 🎯 16 TESTING REQUIREMENTS

### Per locked Testing Strategy (Round 16)
- Unit tests (services · 80% coverage)
- Integration (API contracts)
- E2E (Playwright · student/teacher/Sub flows)
- Load (k6 · 1K concurrent users target)
- Security (OWASP Top 10 · external pentest W4)
- UAT (5 pilot Subs)
- 58 STL gold-master tests (mandatory · runs daily)

### Education-specific test scenarios
- Student books tuition session → payment success → settlement split correct
- Teacher application → CRB exam pass → auto-listed → first earning flow
- Course completion → certificate auto-issued → public verification works
- Teacher refill miss → auto-pause works
- Sub franchise complaint → DMO routing works

---

## 🎯 17 DEPLOYMENT INSTRUCTIONS

### Phase 1 (per Round 27 Tech Stack lock)
- Single Express monolith on DigitalOcean droplet (4vCPU · 8GB · 160GB · Ubuntu 24)
- PostgreSQL 16 · Redis 7 · Next.js 14 frontend
- Education AI service (existing build · port 8080) integrates as module
- DigitalOcean Spaces for course videos (Phase 2)

### Phase 2 expansion
- LiveKit deployment for live classes (separate service · per Round 27 telemed lock)
- DO Load Balancer + multi-droplet
- DO Managed PostgreSQL (move from in-droplet)

### Phase 3 (year 2-3)
- Multi-region (UAE · KSA · UK)
- CDN (Cloudflare full)

### ✅ DRIFT B · RESOLVED · Keep Locked Architecture (with Phase 2+ extraction path)

**Founder lock (2026-05-08):** Option N · Keep locked architecture for Phase 1 · gradual extraction allowed Phase 2+.

**Reasoning:** Execution speed · stability · developer simplicity · MVP validation = top priority. Direct microservices/GraphQL/LangChain at MVP stage = early-stage complexity that delays validation.

**LOCKED RECOMMENDED PATH:**

**Phase 1 (now → June 5 pilot · LOCKED):**
- Backend: **Express Modular Monolith** (Express/Nest hybrid allowed later but NOT required Phase 1)
- API: **REST only** (`/api/v1/`)
- DB: **PostgreSQL 16 + Prisma ORM**
- Cache: **Redis 7**
- AI: **OpenAI hybrid** (GPT-4 + GPT-4o-mini · existing integration)
- NO NestJS in Phase 1 · NO GraphQL · NO LangChain · NO Claude APIs

**Phase 2+ (post 5/5 KPI gate · gradual extraction):**
- Selective microservice extraction allowed for proven scale-needs:
  - **AI Service** (already separate · port 8080 · existing build)
  - **Notification Service** (extract when SMS/push volume warrants)
  - **Analytics Service** (extract when reporting query load impacts core)
- Rest of monolith stays monolith until pain proves otherwise
- Express → NestJS migration possible if dev team prefers (NOT mandatory)
- Vector DB add (Pinecone/Weaviate) when AI memory needs grow

**Phase 3 (year 2-3 · multi-region):**
- Microservices for international scaling per existing task #212 plan
- LangChain consideration if AI orchestration complexity grows

**Modular Monolith principles (Phase 1):**
- Clear module boundaries (auth · users · franchises · services · orders · wallets · etc.)
- Each module = own service file + own routes + own tests
- No tight coupling between modules
- Easy extraction path when needed

**Anti-creep:** Adding NestJS/GraphQL/LangChain/Claude APIs in Phase 1 = scope creep · BLOCKED.

---

## 🎯 18 DEPARTMENT WIRING (Founder's 13 Edu Depts → 8 Locked Shared Cores)

### Locked 8 Shared Core Systems (per Master Orchestrator + Round 12)
All 38 industries (Education + Health + Business + 35 others) connect to:
1. **STL** (System Trust Level)
2. **PSS** (Personal Security Score)
3. **CRB** (Certification + Refill + Background)
4. **DMO** (Digital Management Office · governance)
5. **JPS** (Jobs Platform & Skills)
6. **AI Marketplace** (centralized AI services)
7. **Affiliate** (referral system)
8. **Treasury** (settlement engine · escrow)

### Founder's 13 Education Departments → Mapped
| Founder Phase 7 Dept | Maps To (Locked) | Why |
|----------------------|------------------|-----|
| LMS Operations | EDU industry workflow | Industry-specific (Education) |
| AI Department | AI Marketplace (shared core #6) | All industries use AI Marketplace |
| Exams Department | CRB (shared core #3) | CRB owns all exams across 38 industries |
| Certification Department | CRB (shared core #3) | CRB issues all certificates |
| Franchise Department | Franchise Canonical (Round 14) | Universal 5+1 hierarchy |
| Instructor Department | JPS (shared core #5) | JPS handles all professional onboarding |
| Career Department | JPS (shared core #5) | JPS handles all hiring |
| Enterprise Department | Corporate Franchise tier | Universal Corporate tier |
| Finance Department | Treasury (shared core #8) | Universal settlement |
| Support Department | DMO (shared core #4) | DMO handles all complaints |
| Compliance Department | DMO (shared core #4) + F4 (locked) | Universal compliance |
| Security Department | EGCF + ERFIS (governance) | Universal governance |
| Analytics Department | Founder Control Panel (existing build) | Cross-industry analytics |

✅ **Drift 6 RESOLVED:** Founder's 13 EDU departments distribute across 8 shared cores + universal Franchise/Corporate tiers + universal governance. NO new EDU-specific cores created.

### Functional Teams (NOT departments)
EDU has functional TEAMS within departments · NOT separate departments:
- LMS Team (within engineering)
- Education AI Team (within AI Marketplace)
- Education Curriculum Team (within EDU industry)
- Education Compliance Team (within DMO)

This preserves locked architecture · founder vision delivered through teams.

---

## 🎯 19 FRANCHISE INTEGRATION

### Locked 5+1 Universal Hierarchy (Round 14)
```
EHB Core (PK Country) →
  Country (non-PK · 1 each) →
    Corporate (manages 25 Masters · enterprise/institutes for EDU) →
      Master (1 per territory · 5-yr exclusive · 25 Subs · regional) →
        Sub (3 tiers PKR 50K/100K/200K · multi per city) →
          Online Franchise (digital · no office)
        Agent (internal · operational only · NO commission chain)
```

### Education-Specific Sub Sub-Types (per Founder Phase 4 · adapted to locked)
Sub Franchise layer extended with Education sub-types:
- **Sub-Academy:** Physical learning center · classrooms · labs · testing room
- **Sub-Tutor:** Individual teacher franchise (small territory · 5-15 students)
- **Sub-Online:** Digital-only academy (Online Franchise tier)
- **Sub-Institute:** Mid-size school/college (school administration)
- **Sub-Enterprise:** Corporate training provider (B2B · maps to Corporate Franchise tier)

### Founder's 5 Franchise Types → Locked Mapping
| Founder Type | Locked Mapping |
|--------------|----------------|
| Physical Academy Franchise | Sub-Academy (Sub layer) |
| Digital Franchise | Sub-Online (Online Franchise tier) |
| Instructor Franchise | Sub-Tutor (Sub layer · individual teacher) |
| Enterprise Franchise | Corporate Franchise tier |
| White-Label Franchise | Corporate Franchise + custom domain feature |

✅ **Drift 2 RESOLVED:** Founder's 5 types map to locked 5+1 with Education sub-classification (similar pattern to Health Sub-Hospital/Clinic/Pharmacy/Lab).

### Pilot Phase 1 (5 cities · 5 Subs)
| City | Sub Type Focus | Services |
|------|----------------|----------|
| Islamabad/Rawalpindi | Sub-Academy + Sub-Tutor | CSS prep · IELTS · Math/Science tuition |
| Lahore | Sub-Academy + Sub-Institute | FSC prep · digital skills training |
| Karachi | Sub-Online + Sub-Enterprise | Corporate training · IELTS · freelancing courses |
| Faisalabad | Sub-Tutor heavy | Math · English · digital skills |
| Multan | Sub-Academy + Sub-Tutor | Math · Quran · FSC prep · IELTS |

---

## 🎯 20 JPS INTEGRATION

### Locked JPS rules apply (per JPS skill v1.0)
- Universal flow: PSS → CRB → JPS → SERVICE → DMO
- 4 designations earned (NOT self-assigned): Junior · Intermediate · Senior · Expert
- 3 exam types (MCQ · Practical · Video Test)
- 3 salary types (Full-time · Freelance · Commission)
- Anti-MLM §7 immutable

### Education-specific JPS overlay
| JPS Layer | EDU Application |
|-----------|-----------------|
| Job Seeker | Student looking for tutoring job · graduate seeking placement |
| Employer | Sub-Academy hiring teachers · Sub-Institute hiring instructors · Companies hiring graduates |
| Inspector | CRB classroom verifier (L4+ inspector cert) |
| Freelancer | Independent tutor · content creator · curriculum designer |
| Designation Junior | Trainee teacher (PSS L3 · entry pedagogy exam) |
| Designation Intermediate | Active teacher (PSS L4 · 6mo · intermediate exam · CRB cert) |
| Designation Senior | Lead teacher (PSS L5 · 1yr · advanced exam · CRB physical) |
| Designation Expert | Master teacher (PSS L7 · 2yr · expert exam · CRB physical · industry recognition) |

### Education-Job Pipeline (per Founder Phase 6)
```
Student learns course →
JPS skill verification (CRB exam) →
AI Career Advisor suggests jobs →
JPS matching (STL > skills > CRB > experience > location · per Rule 7) →
Recruiter sees verified profile →
Hiring contract via JPS Auto-Manager 3 →
Placement → hiring commission flows through Treasury (universal split)
```

### Salary models (locked JPS Rule 6)
- Full-time: PKR 30K-100K/month (teacher) · PKR 50K-300K (course developer · enterprise)
- Freelance: PKR 1K-5K/hour (tutoring) · PKR 5K-50K/task (course content)
- Commission: 5-15% of student fees (per Q22 Health pricing parallel)

---

## 🎯 21 AI MARKETPLACE INTEGRATION

### Locked AI Marketplace position (per existing build · tasks #79 · #151 · #169)
EHB AI Marketplace is shared core #6 · used by ALL industries.

### Education uses AI Marketplace via:
1. **Tutor Module** (existing · tasks #170-171) — `tutor.explain` · `tutor.summary` · `tutor.generateQuiz`
2. **Resume Module** (existing) — `resume.improve` for student CV polish
3. **Career Module** (Phase 2) — career roadmap generation
4. **Education Quality Dashboard** (existing · task #194) — `/admin/ai-quality`
5. **Multi-AI Box** (existing · task #189) — transparency + comparison
6. **Voice AI** (existing · task #185) — voice tutor
7. **Live Canvas** (existing · task #202) — visual learning aid
8. **TTS Speaker** (existing · task #202) — read-aloud accessibility

### Education-AI Quality Pipeline (existing · per `EDUCATION-AI-QUALITY.md`)
- 👍/👎 micro-feedback (task #192)
- Validation phase mode active (≥30 votes · ≥5/handler · ≥2 handlers)
- Quality dashboard for founder review

### AI Marketplace × Education Tile (existing build)
Per Master Orchestrator skill · EDU appears in:
- Industries portal
- AI Marketplace category cards
- STL ladder progression UI
- Home page Section 7 (industries strip)

### Phase 1 AI activation (active in pilot)
- Tutor.explain · summary · ELI5 · 2-min crash course (existing · Phase 1)
- 3 AI/day for L0 free users
- Unlimited for L1+ verified users
- L4+ premium AI features

### Phase 2 AI expansion
- Mock Interview AI
- Career Roadmap AI
- Skill Detector AI
- Course Recommendation AI

---

## 🎯 22 OTHER INDUSTRIES INTEGRATION

### EDU connects to other 37 industries (per Founder Phase 2 + Master Orchestrator)

#### Cross-industry skill flow
```
Student learns course in EDU →
JPS verifies skill →
Skill marketable to:
- IT industry (coding · software training)
- Health (medical learning · nursing courses)
- Law (paralegal · legal research)
- Finance (ACCA · CFA · accounting)
- Insurance (agent licensing courses)
- Real Estate (agent training)
- Food (HACCP courses · culinary)
- Retail (sales training · e-commerce)
- Construction (safety · trade certifications)
- Government (CSS · PMS prep)
```

#### Industry-specific Education partners (Phase 2-3)
| Industry | Education Connection |
|----------|----------------------|
| HLT (Health) | Medical CME · nursing training (post-Phase 2 Health activation) |
| OLS (Law) | Paralegal courses · LL.B prep (post Law activation) |
| BUS (Business) | NTN/SECP courses · already in pilot |
| FIN (Finance) | ACCA · ICAP prep · already in pilot scope |
| INS (Insurance) | Agent licensing · IBP courses |
| ITS (IT) | Coding bootcamps · already in pilot (Digital Skills) |
| AGTS (Agro-Tech) | Agriculture training · farmer education |
| EDS (Education-Direct) | School curriculum support |

### Industry-specific Education pricing (Phase 2)
- High-value certs (Medical · Law) → Premium tier (PKR 30K-100K)
- Standard professional (CA · ACCA) → Mid tier (PKR 25K-60K)
- Skills training (coding · design) → Affordable tier (PKR 5K-20K)
- Free intro courses → Free tier (lead generation)

### EDU as Skill Pipeline Source
Per Master Orchestrator Department × Industry matrix:
- EDU = source of verified skill
- Other industries = consumer of skill
- JPS = matching layer
- Universal revenue split applies to all hires

---

## 🎯 23 EDUCATION × DEPARTMENT INTEGRATION MATRIX

| User Action | PSS | CRB | DMO | JPS | AI | Wallet | Franchise |
|-------------|:---:|:---:|:---:|:---:|:--:|:------:|:---------:|
| Student signup | ✅ L1-L2 | — | — | — | optional | create | — |
| Student book tuition | ✅ L1+ | — | — | — | recommend | escrow | revenue |
| Teacher apply | ✅ L4 | ✅ L5 exam | — | ✅ profile | resume polish | — | territory |
| Teacher deliver session | — | refill check | — | ✅ contract | tutor assist | escrow→release | revenue split |
| Student takes exam | — | ✅ grade | — | — | proctor | — | — |
| Student gets cert | — | ✅ issue | — | — | — | — | — |
| Student applies for job | ✅ L1+ | verify cert | — | ✅ match | resume | — | — |
| Student hired | — | — | — | ✅ contract | — | salary escrow | hiring commission |
| Complaint filed | — | — | ✅ T1-T8 | — | classify | refund? | per-tier impact |
| Teacher slashed | — | re-verify | ✅ slashing | ✅ contract review | — | penalty | STL drop |
| Cert verification | — | ✅ public API | — | — | — | — | — |
| Refund | ✅ | — | ✅ | — | — | ✅ rail | — |

---

## 🎯 24 PHASE 1 PILOT SCOPE (June 5 LOCKED)

### Active in Phase 1 (Education pilot)
- 12 EDU services (locked Round 27 · per Pilot Service Catalog v1.1)
- 5 cities · 5 Subs (Sub-Academy + Sub-Tutor focus)
- 4 dashboards (User · Sub · Master · Admin · uniform layout)
- AI Tutor (existing build)
- Basic complaint flow (DMO Phase 1)
- Universal 50/20/10/10/10 revenue split
- JazzCash + Easypaisa payment
- Education AI feedback (existing · validation phase mode)

### NOT in Phase 1 pilot (DEFERRED)
- ❌ LMS course player (Phase 2)
- ❌ Live classes via LiveKit (Phase 2)
- ❌ Auto cert issuance (Phase 2 · manual cert in Phase 1)
- ❌ Career roadmap AI (Phase 2)
- ❌ Mock interview AI (Phase 2)
- ❌ White-label institute SaaS (Phase 2)
- ❌ Enterprise training portal (Phase 2)
- ❌ Mobile app (Phase 2)
- ❌ Multilingual beyond Urdu+English (Phase 2)
- ❌ Skill detector AI (Phase 2)
- ❌ Auto-promote teacher designations (Phase 2)
- ❌ Multi-country (Phase 3)

---

## 🎯 25 PHASE 2 ACTIVATION ROADMAP (post 5/5 KPI gate)

### Trigger
Pilot 30-day KPIs passed:
- NPS ≥ 40
- Refund rate ≤ 5%
- Settlement accuracy 100%
- SLA compliance ≥ 90%
- Uptime ≥ 99.5%

### Phase 2 Education build (~16 weeks)
- W1-W2: LMS Core (course player · enrollment · progress tracking)
- W3-W4: Live Learning (LiveKit · attendance · recordings)
- W5-W6: Exam Engine (MCQ · practical · anti-cheat basic)
- W7-W8: Auto Cert Issuance (QR + blockchain hash · public verification API)
- W9-W10: 6 AI Education Modules complete (Tutor · Roadmap · Skill Detector · Career Advisor · Exam Generator · Interviewer)
- W11-W12: White-Label Institute SaaS
- W13-W14: Enterprise Training Portal · B2B billing
- W15-W16: Mobile app (React Native) · multilingual expansion

### Industry integration (Phase 2 · per Founder Phase 2)
- Education ↔ Health (post-Health activation · medical CME)
- Education ↔ Law (post-Law activation · paralegal courses)
- Education ↔ Business (in pilot · NTN/SECP courses)
- Education ↔ Finance (ACCA · CFA · pilot scope)

---

## 🎯 26 ✅ DRIFT ITEMS · ALL RESOLVED

12 drift items from founder's 9 detailed phases. **All resolved as of 2026-05-08.**

### ✅ Drift A · Revenue Model · LOCKED
**Founder decision:** A = Universal 50/20/10/10/10
**Reasoning:** Cross-industry unification · scaling ease · finance automation · AI analytics
**See Section 14 for full application**

### ✅ Drift B · Tech Stack · LOCKED
**Founder decision:** N = Keep Locked Architecture
**Phase 1:** Modular Monolith (Express + REST + PostgreSQL + OpenAI)
**Phase 2+:** Gradual extraction allowed (AI · Notification · Analytics services)
**See Section 17 for full path**

### ✅ Drift C · Phase 10 · LOCKED
**Founder decision:** Y = Continue Existing Global Expansion
**Plan:** UAE · KSA · UK aligned with franchise model · multilingual growth · overseas Pakistani market · skill export economy
**Phase 10 detail mergeable later without architecture break**

### ✅ Resolved via mapping (9 items)
- Drift 1 (User roles 7→11): RESOLVED Section 3
- Drift 2 (Franchise types 5→5+1): RESOLVED Section 19
- Drift 3 (Hierarchy 4-level→5+1): RESOLVED Section 19
- Drift 4 (Architecture 3-level→8 cores): RESOLVED Section 18
- Drift 5 (Departments 13→8 cores): RESOLVED Section 18
- Drift 6 (Admin 5-level→7-tier DMO): RESOLVED Section 10
- Drift 7-9 (Phase mapping 11→3): RESOLVED Section 15

**ALL 12 DRIFTS RESOLVED · Education Pillar #1 = 100% LOCKED.**

---

## 🎯 27 FOUNDER ACTION ITEMS

### Phase 1 (this week · pilot critical)
1. ✅ Confirm Drift A (Revenue Model · Option A recommended)
2. ✅ Confirm Drift B (Tech Stack · keep locked recommended)
3. ✅ Confirm Drift C (Phase 10 · continue recommended)
4. ⏳ Send Phase 10 detail (when ready)
5. ⏳ 5 Pilot Subs for Education identification
6. ⏳ Approve sample teacher contract template (per JPS skill Auto-Manager 3)
7. ⏳ Confirm 12 services pricing as per Round 27 Pilot Service Catalog

### Phase 2 (post-pilot)
- Approve LMS architecture details
- Hire AI Engineer (Phase 2 · per Round 27 Team Structure)
- Medical advisor for Health-Education cross-industry (when Health activates)
- Insurance partnership (Sehat Card-equivalent for Education courses · scholarships)

### Phase 3 (Year 2-3)
- UAE/KSA/UK education regulator MOUs
- Multi-currency wallet activation
- International franchise expansion

---

## 🎯 28 GLOSSARY (Education-specific)

| Term | Meaning |
|------|---------|
| **EDU** | Education industry (1 of 38 · code · pillar #1) |
| **HPS** | Human Professional Services (sub-industry · maps to EDU teacher tier) |
| **EDS** | Education-Direct (sub-industry · school curriculum support) |
| **OBS** | Online Business School (sub-industry · adult skills) |
| **Sub-Academy** | Sub franchise · physical learning center |
| **Sub-Tutor** | Sub franchise · individual teacher (small territory) |
| **Sub-Online** | Online Franchise · digital-only academy |
| **Sub-Institute** | Sub franchise · mid-size school/college |
| **Sub-Enterprise** | Maps to Corporate Franchise · B2B training |
| **CME** | Continuing Medical Education (cross-industry with Health Phase 2) |
| **CSS** | Central Superior Services exam (Pakistan civil service) |
| **HEC** | Higher Education Commission (Pakistan regulator) |
| **STL Ladder for Teachers** | L1 (basic) · L4 (verified) · L5 (CRB-cert) · L7 (expert) · L8 (industry leader) |

---

## 🔗 BINDING REFERENCES

- `EHB-FRANCHISE-CANONICAL-V2.md` v2.1 (5+1 hierarchy · revenue split)
- `EHB-PILOT-SERVICE-CATALOG.md` v1.1 (12 EDU services LOCKED)
- `EHB-FOUNDER-MASTER-PLAN-V1.md` (full project context)
- `EHB-PRIORITY-BUILD-ORDER.md` v1.0 (7-phase progressive)
- `PHASE-1-MES-ARCHITECTURE.md` v1.2 (14 tables · 15 endpoints)
- `HLT-WMS-UNIFIED.md` v1.1 (Health pattern · used as model for industry-specific spec)
- `JPS.md` (Jobs Platform & Skills · 4-skill stack)
- `EDUCATION-AI-QUALITY.md` (existing build · validation phase mode)
- `EHB-DEV-AI-MASTER-PLAN.md` (AI architecture · single source of truth)
- 7 portable skills:
  - `ehb-master-orchestrator-full-system-auto-skill-v20`
  - `ehb-franchise-system-architect-for-muhammad-rafi-founder`
  - `ehb-pss-auto-architect`
  - `ehb-crb-auto-architect`
  - `ehb-dmo-auto-architect`
  - `ehb-jps-auto-architect`
  - `ehb-admin-panel-auto-architect`
  - `ehb-home-dashboard-auto-architect`

---

## 📝 CHANGELOG

- **v1.1 · 2026-05-08 (Phase D.1.1)** — All 3 founder drift decisions LOCKED. Drift A (Revenue): Universal 50/20/10/10/10 across all EDU streams. Drift B (Tech Stack): Phase 1 Modular Monolith preserved · Phase 2+ gradual extraction path defined (AI · Notification · Analytics services). Drift C (Phase 10): Continue existing UAE/KSA/UK plan. Education Pillar #1 = 100% LOCKED.
- **v1.0 · 2026-05-08 (Phase D.1)** — Created. Founder's 9 detailed phases (0-9 · Phase 10 pending) + 2 overview phases consolidated with locked architecture (Round 1-27) + existing project (tasks #51, #61, #79, #105, #166-218 Education AI build). 12 drift items mapped/flagged · 3 required founder decision · 9 resolved via mapping. Phase 1 pilot scope LOCKED at 12 services.

---

*EDU · Education Industry Master Plan · UNIFIED v1.1 · LOCKED 2026-05-08 · "Pillar #1 of 3 · Pilot June 5 · ALL DRIFTS RESOLVED · 100% locked · Architecture-aligned · Founder-vision delivered."*
