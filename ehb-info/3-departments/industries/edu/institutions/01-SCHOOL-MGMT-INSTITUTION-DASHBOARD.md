# EDU Institution 01 · School Management + Institution Dashboard Architecture

> **Phase:** F.11 · EDU Institution Systems
> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Authority:** Founder Muhammad Rafi · Priority "Institution + School Systems"
> **Scope:** Architecture for AI-powered Education Operating Platform — schools · academies · coaching centers · universities · multi-campus.
> **NOT:** Traditional ERP · attendance-only system · disconnected LMS portal.
> **Pair-with:** EDU canonical v1.1 · Home Dashboard skill · Franchise canonical · CRB · DMO · STL formula.

---

## 0. Founder Lock (immutable)

```
INSTITUTIONS MUST GAIN AI SUPERPOWERS
WITHOUT LOSING GOVERNANCE.
```

**Five non-negotiable rules:**
1. ONE centralized AI Core (NOT per-institution AI)
2. Governance-first (DMO + STL gates apply to institutions same as individuals)
3. Multilingual EN/UR Phase 1 · Arabic Phase 3
4. Full audit visibility (no institution-only dark zones)
5. STL restrictions enforced (low-STL institution cannot bypass quality gates)

**Anti-goals:**
- ❌ Outdated ERP feature replication
- ❌ Bypass governance for institution convenience
- ❌ Decentralized AI per institution (each runs own model)
- ❌ Isolated school portal (no integration with EHB Core)

---

## 1. Scope & Boundaries

### 1.1 IN SCOPE (this canonical)
- **School Management** — onboarding · department/class/subject structure · timetable · curriculum
- **Institution Dashboard** — operations control room · KPI snapshot · drill-in to teacher/student/finance modules

### 1.2 OUT OF SCOPE (separate canonicals · later F.11.x)
- Teacher Coordination System → F.11.2
- Student Intelligence Module → F.11.3
- Attendance + Biometric → F.11.4
- AI Classroom Realtime → F.11.5
- Parent Communication → F.11.6
- Institution Billing → F.11.7
- Multi-campus Federation → F.11.8 (this canonical defines DATA MODEL only)

### 1.3 ONE-PACKET RULE
Per founder governance: this canonical only covers the FIRST TASK. No scope creep into other 11 institution systems.

---

## 2. Institution Type Taxonomy

| Code | Type | Tier | Pakistan Phase 1 Pilot? | STL Threshold |
|---|---|---|---|---|
| `INST_SCHOOL` | K-12 School (private) | T1 | ✅ Yes | ≥40 |
| `INST_ACADEMY` | Coaching Academy / Tuition Center | T1 | ✅ Yes | ≥35 |
| `INST_COLLEGE` | Intermediate / FSc / FA College | T2 | Phase 2 | ≥45 |
| `INST_UNIVERSITY` | HEC-recognized university | T3 | Phase 3 | ≥60 |
| `INST_VOCATIONAL` | Skills institute (NAVTTC linked) | T2 | Phase 2 | ≥40 |
| `INST_RELIGIOUS` | Madrasa (Wafaq registered) | T2 | Phase 3 | ≥35 |
| `INST_HOMESCHOOL_NETWORK` | Parent-led collective | T1 | Phase 2 | ≥30 |

**Cross-reference:** Sub-Academy / Sub-Tutor / Sub-Institute franchise sub-types (see EDU-EDUCATION-UNIFIED.md §Franchise Sub-Types) map onto T1 institution types.

---

## 3. Institution Onboarding Flow

```
┌─────────────────────────────────────────────────────┐
│ Step 1 · Institution Apply                          │
│   Founder/Principal → Apply via Sub-Franchise       │
│   PSS L3 minimum (CNIC + address + business proof)  │
│   KYB: NTN · Registration cert · License           │
└────────────────┬────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────┐
│ Step 2 · CRB Verification                           │
│   Regulator check (HEC · NAVTTC · provincial board) │
│   Physical site verification (Sub L1 inspector)     │
│   Faculty credential audit                          │
└────────────────┬────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────┐
│ Step 3 · DMO Compliance Review                      │
│   Anti-MLM check · Pricing review · POSH policy     │
│   Child safeguarding policy (mandatory K-12)        │
└────────────────┬────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────┐
│ Step 4 · STL Calibration                            │
│   Initial STL = MIN(Principal STL, Faculty avg STL) │
│   Capped at 50 until 30-day operations history     │
└────────────────┬────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────┐
│ Step 5 · Activation                                 │
│   Institution Dashboard provisioned                │
│   Default org tree seeded                          │
│   Sub-franchise revenue split locked (50/20/10/10/10)│
└─────────────────────────────────────────────────────┘
```

**SLA targets:**
- Apply → CRB review = 7 days
- CRB → DMO review = 3 days
- DMO → Activation = 2 days
- Total: ≤12 calendar days (Phase 1 pilot)

---

## 4. Org Hierarchy Data Model

### 4.1 Logical structure

```
Institution (root)
├── Campus[1..N]                   ← multi-campus support
│   ├── Department[1..N]           ← Academic / Admin / Finance
│   │   ├── Class[1..N]            ← Grade 1, 2, 3 ... or Year 1 / Sem 1
│   │   │   ├── Section[0..N]      ← A, B, C parallel
│   │   │   ├── Subject[1..N]      ← Math · English · Urdu · Science
│   │   │   ├── Timetable[1..N]    ← Period × Day grid
│   │   │   └── EnrolledStudent[]  ← FK to MES users
│   │   └── Teacher[1..N]          ← FK to MES users (with CRB cert)
│   └── ClassroomResource[]        ← Rooms · Labs · AI Hubs
└── PolicyOverride[]               ← grading scale · academic year
```

### 4.2 Prisma Schema (skeleton · full migration in F.11 DB lock later)

```prisma
model Institution {
  id           String   @id @default(uuid())
  type         InstitutionType
  legalName    String
  brandName    String?
  ntn          String?  @unique
  pssOwnerId   String   // FK → User (principal/owner)
  crbStatus    CRBStatus @default(PENDING)
  dmoStatus    DMOStatus @default(PENDING)
  stl          Int       @default(0)
  countryCode  String    @default("PK")
  region       String?
  createdAt    DateTime  @default(now())
  campuses     Campus[]
  policies     InstitutionPolicy[]
  @@index([type, countryCode])
}

model Campus {
  id             String   @id @default(uuid())
  institutionId  String
  name           String
  addressLine    String
  city           String
  province       String
  geoLat         Float?
  geoLng         Float?
  isHQ           Boolean  @default(false)
  status         CampusStatus @default(ACTIVE)
  institution    Institution @relation(fields: [institutionId], references: [id])
  departments    Department[]
  @@index([institutionId])
}

model Department {
  id          String  @id @default(uuid())
  campusId    String
  name        String
  type        DepartmentType  // ACADEMIC | ADMIN | FINANCE | EXAMS
  headUserId  String?
  campus      Campus  @relation(fields: [campusId], references: [id])
  classes     Class[]
}

model Class {
  id            String  @id @default(uuid())
  departmentId  String
  name          String  // "Grade 5" | "Year 1 - CS"
  level         Int     // 1-12 for K-12 · 13-16 for college · 17+ uni
  academicYear  String  // "2026-2027"
  curriculumId  String?
  department    Department @relation(fields: [departmentId], references: [id])
  sections      Section[]
  subjects      ClassSubject[]
  timetable     Period[]
}

model Section {
  id         String @id @default(uuid())
  classId    String
  label      String  // "A" | "B" | "Boys" | "Girls"
  capacity   Int
  class      Class  @relation(fields: [classId], references: [id])
}

model ClassSubject {
  id         String  @id @default(uuid())
  classId    String
  subjectId  String  // FK to global Subject catalog
  teacherId  String? // FK to User (with CRB subject cert)
  weeklyHours Int    @default(5)
}

enum InstitutionType {
  SCHOOL ACADEMY COLLEGE UNIVERSITY VOCATIONAL RELIGIOUS HOMESCHOOL_NETWORK
}
enum DepartmentType { ACADEMIC ADMIN FINANCE EXAMS }
enum CRBStatus { PENDING IN_REVIEW APPROVED REJECTED EXPIRED }
enum DMOStatus { PENDING IN_REVIEW APPROVED REJECTED FROZEN }
enum CampusStatus { ACTIVE PAUSED CLOSED }
```

**Total new tables (Phase 1 institutions):** 6 (`Institution`, `Campus`, `Department`, `Class`, `Section`, `ClassSubject`) + Period (timetable, §5) + InstitutionPolicy (§7).

**Cross-reference:** EDU LMS Core schema (F.1) is reused. `Course` → can be linked to `Class` as institution-specific curriculum mapping.

---

## 5. Timetable System (skeleton)

### 5.1 Period model

```prisma
model Period {
  id            String   @id @default(uuid())
  classId       String
  sectionId     String?
  subjectId     String
  teacherId     String?
  dayOfWeek     Int      // 1=Mon ... 7=Sun
  startTime     String   // "08:00"
  endTime       String   // "08:45"
  roomId        String?
  isAIClassroom Boolean  @default(false)
  status        PeriodStatus @default(SCHEDULED)
  class         Class    @relation(fields: [classId], references: [id])
  @@index([classId, dayOfWeek])
}
enum PeriodStatus { SCHEDULED CANCELLED RESCHEDULED COMPLETED }
```

### 5.2 Conflict rules
- Teacher cannot have 2 periods at same time-slot across institutions
- Section cannot have 2 subjects at same time-slot
- Room cannot have 2 classes at same time-slot
- Friday Jumma break enforced 12:30-14:00 PK default (configurable per institution policy)

### 5.3 AI auto-generation
- Input: subjects per class · weekly hours · teacher availability · room count
- Output: balanced weekly grid avoiding back-to-back same-subject
- Cost: ~$0.02 per institution (GPT-4o-mini · Phase F.10 routing rule)

---

## 6. Curriculum Management

### 6.1 Curriculum sources
- **Pakistan:** Single National Curriculum (SNC) · Federal Board · Provincial Boards (Punjab · Sindh · KPK · Balochistan)
- **UAE Phase 3:** UAE MOE curriculum · KHDA framework
- **Custom:** Institution may define proprietary curriculum (DMO review required if commercial)

### 6.2 Curriculum object
```
Curriculum {
  id, code (e.g., "PK-FBISE-G5"), board, country,
  subjects: [SubjectMapping{ subjectId, hoursPerWeek, requiredCRBCert }],
  termsPerYear: 2 | 3 | 4,
  examPattern: { weight, types[] },
  language: "EN" | "UR" | "AR" | "BILINGUAL"
}
```

### 6.3 AI-assisted lesson plans
- Curriculum-bound → AI Teacher canonical (F.3) reuses curriculum doc as RAG source
- Hallucination check (F.7) ensures lesson plan stays within curriculum scope
- Output cached per curriculum code (F.10 caching layer)

---

## 7. Institution Policy Override

```prisma
model InstitutionPolicy {
  id            String  @id @default(uuid())
  institutionId String
  scope         PolicyScope  // GRADING | ATTENDANCE | DRESS | LEAVE | DISCIPLINE
  key           String       // e.g., "passing_marks_percent"
  value         Json         // 40 | "smart_casual" | { ... }
  effectiveFrom DateTime
  effectiveTo   DateTime?
  approvedBy    String       // FK User (DMO officer)
  institution   Institution  @relation(fields: [institutionId], references: [id])
}
enum PolicyScope { GRADING ATTENDANCE DRESS LEAVE DISCIPLINE EXAM HOLIDAY }
```

**Governance:** Any policy that affects student rights/safety requires DMO approval. STL grading scale changes locked (cannot lower passing threshold to manipulate STL).

---

## 8. Institution Dashboard (UI/UX)

### 8.1 Layout (per Home Dashboard skill universal grid)

```
┌──────────────────────────────────────────────────────────────────┐
│  [Logo] EHB · Institution Name              [🔔] [🌐 EN/UR] [👤] │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─ Hero KPI Strip ──────────────────────────────────────────┐  │
│  │ Students: 1,247 │ Teachers: 84 │ STL: 67 │ NPS: 72 │ Att%│  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌─ Today's Snapshot ────┐ ┌─ AI Insights (Live) ────────────┐ │
│  │ Periods running: 28   │ │ 🟡 Class 5-A weak in Math       │ │
│  │ Absent students: 47   │ │ 🟢 Teacher Ali rated 4.8★ this wk│ │
│  │ Late teachers: 2      │ │ 🔴 Attendance dropped in 7-B    │ │
│  │ Open complaints: 3    │ │ 🟢 STL improving in 9-A         │ │
│  └───────────────────────┘ └──────────────────────────────────┘ │
│                                                                  │
│  ┌─ Drill-in Cards (4-col grid) ─────────────────────────────┐  │
│  │ [👨‍🏫 Teachers] [🎓 Students] [📅 Timetable] [📊 STL Trend] │  │
│  │ [💰 Finance]   [📞 Parents]  [🛡 Governance][📝 Exams]    │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌─ Multi-campus Switcher (if N > 1) ────────────────────────┐  │
│  │ [HQ Karachi] [Lahore] [Faisalabad]   ⊕ Add Campus          │  │
│  └────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

### 8.2 Design tokens (per Home Dashboard skill)
- Style: **MS Fluent** (institution-facing)
- Profile button: top-right (locked position)
- Cards: glass + 8px radius
- Motion: subtle 200ms ease
- Accessibility: WCAG 2.1 AA · Urdu Noto Nastaliq · screen-reader labels

### 8.3 Drill-in pattern
Click any card → side drawer (not full nav) → preserves dashboard context. Heavy ops (timetable editor) open in full page.

### 8.4 Real-time data
- WebSocket channel `institution:{id}` for KPI strip
- Polling fallback (10s) when WS unavailable
- F.10 caching: KPI strip cached 60s server-side

---

## 9. STL Integration (institution scope)

### 9.1 Institution STL formula
```
Institution_STL = MIN(
  Owner_STL,                    // founder/principal
  AVG(Faculty_CRB_STL),         // teacher quality
  Compliance_Score,             // DMO score 0-100
  Operations_Score              // attendance + complaint + SLA
) capped at 80 until 12 months operating history
```

### 9.2 STL gates affecting institution
- STL < 30 → cannot enroll new students (auto-freeze)
- STL < 40 → AI Classroom disabled (quality risk)
- STL < 50 → multi-campus expansion blocked
- STL ≥ 70 → eligible for "Verified Institution" badge

### 9.3 STL recovery
- Remediation plan (DMO-issued) · 90-day window
- Faculty re-CRB · governance audit · operations cleanup
- 5/5 KPI Gate must hold for 30 days post-remediation

---

## 10. Governance Hooks (institution-specific)

| Event | DMO Action | Cross-ref |
|---|---|---|
| Faculty mass departure (>20% in 30d) | 🟡 Auto-flag · review | DMO §Operational Risk |
| 3+ child-safety complaints in 90d | 🔴 Freeze enrollment · investigate | DMO §Child Protection |
| Fee >2× regional average | 🟡 Pricing review | DMO §Anti-Predatory |
| Curriculum drift from board syllabus | 🟡 Review | F.7 Hallucination Loop |
| AI Classroom abuse (cheating) | 🔴 Pause AI features | F.5 AI Safety |
| Multi-campus split-revenue manipulation | 🔴 Freeze + audit | DMO §Anti-MLM §7 |

**Audit trail:** every policy change · enrollment · STL change → hash-chain logged. Admin Panel skill auto-extends audit viewer.

---

## 11. Multi-campus Skeleton (data only · full federation in F.11.8)

- One **HQ campus** per institution (`isHQ=true`)
- HQ holds revenue split parent contract
- Sub-campuses inherit policies but can override (if DMO-approved)
- Cross-campus transfer = student `Enrollment` move event with audit
- Centralized analytics aggregate via `institutionId` (campuses roll up)

---

## 12. Cost Model (Phase 1 pilot)

| Item | Per Institution / Month | Notes |
|---|---|---|
| Hosting (Postgres + Redis) | $0.40 | shared infra |
| AI Classroom inference | $1.20 | Phase F.10 routing |
| AI lesson plan cache | $0.10 | cached per curriculum |
| Real-time KPI WebSocket | $0.05 | shared connection |
| Storage (assignments + attendance) | $0.30 | S3 PK region |
| **Total per institution** | **~$2.05/mo** | floor cost |

**Revenue per institution (target):**
- 200-student average · ₨300/student/mo subscription = ₨60,000 (~$215)
- Per universal split 50/20/10/10/10: HQ keeps ₨30,000 (~$108) → ~50× cost coverage

---

## 13. Phasing & Rollout

| Stage | Scope | Timeline | Gate |
|---|---|---|---|
| F.11-Alpha | 1 internal test institution | Week 1-2 | Functional test pass |
| F.11-Closed | 3 academies (founder network) | Week 3-6 | NPS ≥30 · 0 critical bugs |
| F.11-Open | 10 academies + 2 schools | Week 7-12 | 5/5 KPI Gate hold 30 days |
| F.11-GA | All Sub-Franchise can onboard | Week 13+ | Phase F.6 rollout SOP |

**Cross-ref:** F.6 Alpha-Beta-GA rollout strategy applies.

---

## 14. Anti-Patterns (FORBIDDEN)

- ❌ Per-institution AI model fine-tunes (decentralizes AI Core)
- ❌ Institution-only governance (admin can override DMO)
- ❌ Hidden fees not visible to parent dashboard
- ❌ STL manipulation via inflated grades
- ❌ Faculty CRB bypass for "trusted" institutions
- ❌ Multi-campus revenue routing outside universal 50/20/10/10/10
- ❌ Direct student-data export without DMO + parent consent
- ❌ AI Classroom recording without explicit consent

---

## 15. Cross-References (do not duplicate)

| Topic | Source canonical |
|---|---|
| Universal franchise model | `EHB-FRANCHISE-CANONICAL-V2.md` |
| EDU master spec | `EDU-EDUCATION-UNIFIED.md` v1.1 |
| EDU LMS DB | F.1 `01-EDU-LMS-CORE-PRISMA-SCHEMA.md` |
| EDU APIs | F.2 `01-AUTH-AI-TEACHER-API.md` |
| Student Dashboard UI | F.3 `01-STUDENT-DASHBOARD-AI-TEACHER-UIUX.md` |
| AI Memory | F.4 `01-LEARNING-MEMORY-ARCHITECTURE.md` |
| Identity + AI Safety | F.5 `01-IDENTITY-AI-SAFETY-ARCHITECTURE.md` |
| Rollout SOP | F.6 `01-ALPHA-BETA-ROLLOUT-STRATEGY.md` |
| AI Quality Loop | F.7 `01-AI-QUALITY-HALLUCINATION-FEEDBACK.md` |
| Executive KPI | F.8 `01-EXECUTIVE-DASHBOARD-KPI.md` |
| PK→UAE | F.9 `01-PK-UAE-LOCALIZATION-GOVERNANCE.md` |
| Cost & Performance | F.10 `01-AI-INFERENCE-MEMORY-OPTIMIZATION.md` |
| Home Dashboard skill | `you-are-the-ehb-home-dashboard-auto-architect-founder-muhammad` |
| Admin Panel skill | `ehb-admin-panel-auto-architect` |

---

## 16. What's NOT in this canonical (next phases)

| Sub-System | Phase |
|---|---|
| Teacher Coordination + AI assistance | F.11.2 |
| Student Intelligence + weak-area | F.11.3 |
| Attendance + biometric + AI risk | F.11.4 |
| AI Classroom realtime tutoring | F.11.5 |
| Parent Communication + alerts | F.11.6 |
| Institution Billing + subscriptions | F.11.7 |
| Multi-campus federation governance | F.11.8 |

---

## 17. Founder Sign-off Block

```
APPROVED BY:    Muhammad Rafi (Founder)
DATE:           2026-05-08
LOCK STATE:     v1.0 LOCKED
NEXT REVIEW:    Post-pilot (12 weeks)
SCOPE BOUNDARY: This canonical only · DO NOT expand without new directive
```

---

*EHB Technologies (Pvt.) Ltd. — Phase F.11 · EDU Institution Systems · Canonical 01 · 2026-05-08*
