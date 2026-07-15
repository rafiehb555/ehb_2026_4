# EDU Government 01 · Ministry Integration + National Curriculum Architecture

> **Phase:** F.14 · EDU Government Partnerships + National Education Integration
> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Authority:** Founder Muhammad Rafi · "Ministry Integration + National Curriculum Architecture"
> **Scope:** ONE PACKET · TWO modules paired — (A) Ministry Integration, (B) National Curriculum Architecture
> **NOT:** Public Institution Integrations · National Governance Layers · Regulatory Compliance (deep) · National STL · Government Analytics · Public Education Expansion · National AI Governance · Accessibility Programs · Regional Edu Partnerships · National Ops Centers (deferred to F.14.3-F.14.12)

---

## 0. Founder Lock (immutable)

```
NATIONAL EDUCATION AI
REQUIRES
TRUSTED GOVERNANCE.

PUBLIC EDUCATION AI
MUST BE
SAFE · ACCESSIBLE · AND GOVERNED.
```

**Five non-negotiable rules:**
1. ONE centralized AI Core (no per-ministry AI clones)
2. Governance-first (every ministry integration approved by DMO + signed MoU)
3. Multilingual EN/UR Phase 1 · Arabic Phase 3 · regional languages Phase 4+
4. Full audit visibility for ministry auditors (read-only frozen snapshots)
5. STL restrictions enforced (national programs cannot bypass quality gates for political pressure)

**Anti-goals (FORBIDDEN):**
- ❌ Bypassing regulations for "expedited rollout"
- ❌ Ignoring educational laws (constitutional / sectoral)
- ❌ Decentralizing governance per ministry (all rolled up to EHB DMO)
- ❌ Unsafe public AI deployments (no untested model in public-school flow)
- ❌ Per-ministry private branches of EHB code (single codebase · per-tenant config)
- ❌ Hidden data flows (every ministry sees its own data export · DMO sees all)

---

## 1. Scope & Boundaries

### 1.1 IN SCOPE (this canonical · F.14.1)
- **Module A · Ministry Integration** — stakeholder taxonomy · MoU framework · API + file-exchange patterns · physical liaison · onboarding workflow
- **Module B · National Curriculum Architecture** — alignment to national standards · board-exam mapping · multilingual curriculum adaptation · curriculum version control · publishing pipeline

### 1.2 OUT OF SCOPE (separate canonicals)
- Public Institution Integrations → F.14.3
- National Governance Layers → F.14.4
- Regulatory Compliance (deep · per-country) → F.14.5
- National STL Systems → F.14.6
- Government Analytics → F.14.7
- Public Education Expansion → F.14.8
- National AI Governance → F.14.9
- Accessibility Programs → F.14.10
- Regional Education Partnerships → F.14.11
- National Operations Centers → F.14.12

### 1.3 ONE-PACKET RULE
Modules A and B are paired because Curriculum is the FIRST artifact every ministry integration produces · they share data structures and workflows. Other 10 government modules deferred.

---

## 2. Ministry Stakeholder Taxonomy

### 2.1 Pakistan Phase 1 + 2

| Code | Body | Role | Mandate | Phase |
|---|---|---|---|---|
| `MOFEPT` | Ministry of Federal Education & Professional Training | Federal · curriculum policy | Single National Curriculum (SNC) ownership | P1 |
| `HEC` | Higher Education Commission | Federal · universities | Degree equivalence · HEI accreditation | P1 |
| `FBISE` | Federal Board of Intermediate & Secondary Education | Federal Board · exams | SSC / HSSC · ICT + federal areas | P1 |
| `PCTB` | Punjab Curriculum & Textbook Board | Provincial Curriculum | Punjab textbooks + curriculum | P1 |
| `BISE_LHR/RWP/MUL/...` | Punjab BISE boards (8) | Provincial · exams | Punjab SSC/HSSC | P1 |
| `STBB` | Sindh Textbook Board | Provincial · curriculum | Sindh textbooks | P2 |
| `BISE_KAR/HYD/...` | Sindh BISE (7) | Provincial · exams | Sindh SSC/HSSC | P2 |
| `KPTB` | KPK Textbook Board | Provincial | KPK curriculum | P2 |
| `BISE_PSH/...` | KPK BISE (8) | Provincial · exams | KPK SSC/HSSC | P2 |
| `BTBB` | Balochistan Textbook Board | Provincial | Balochistan curriculum | P3 |
| `BISE_QTA` | Balochistan BISE | Provincial | Balochistan exams | P3 |
| `AJKBISE`, `GBBISE` | AJK & GB Boards | Regional · exams | Regional SSC/HSSC | P3 |
| `NAVTTC` | National Vocational & Technical Training Commission | Federal · vocational | Skill standards · TVET certification | P2 |
| `Wafaq-ul-Madaris` (5 wafaqs) | Religious education boards | Federation-of-bodies | Madrasa curriculum + Sanad equivalence | P3 |
| `PEC` | Pakistan Engineering Council | Federal · engineering accreditation | Engineering programs | P3 |
| `PMDC` | Pakistan Medical & Dental Council | Federal · medical accreditation | Medical programs (Health pillar) | P3 |
| `PBC` | Pakistan Bar Council | Federal · legal accreditation | Law programs (OLS pillar) | (OLS) |

### 2.2 UAE (Phase 3 expansion)

| Code | Body | Role | Mandate |
|---|---|---|---|
| `MOE_AE` | UAE Ministry of Education | Federal | UAE curriculum framework |
| `KHDA` | Knowledge & Human Development Authority (Dubai) | Emirate · regulator | Dubai schools + private institutions |
| `ADEK` | Abu Dhabi Department of Education & Knowledge | Emirate · regulator | Abu Dhabi schools |
| `SPEA` | Sharjah Private Education Authority | Emirate · regulator | Sharjah private schools |
| `CAA_AE` | Commission for Academic Accreditation | Federal · HEI | UAE HEI accreditation |

### 2.3 Stakeholder type tags

```yaml
stakeholderTypes:
  - POLICY              # sets curriculum / standards
  - REGULATOR           # licenses / accredits
  - EXAMINATION_BOARD   # owns assessments
  - ACCREDITATION_BODY  # certifies institutions / programs
  - VOCATIONAL_AUTHORITY
  - REGIONAL_REGULATOR
  - RELIGIOUS_AUTHORITY
```

---

## 3. Integration Patterns

### 3.1 Integration tier matrix

| Tier | Capability | Setup time | Required artifacts | Phase 1 candidates |
|---|---|---|---|---|
| **T1 · Observer** | Read-only frozen analytics snapshot | 2-4 wk | NDA + light MoU | All P1 ministries |
| **T2 · Aligned** | Curriculum alignment + reporting + audit access | 4-8 wk | MoU + SLA + DPA | MOFEPT · FBISE · PCTB |
| **T3 · Integrated** | Two-way data flow · official credential issuance · joint reporting | 12-24 wk | MoU + DPA + Joint Steering Cmte + Public Notice | MOFEPT (anchor) |
| **T4 · National Program** | Co-branded national program · subsidized access · joint governance | 24-52 wk | Cabinet/Ministerial decision + multi-year MoU + audit framework | (Future · post-pilot 5/5 KPI) |

**Default ambition:** T2 in Phase 1 · T3 with one anchor ministry by Year 2 · T4 only after 12-month operating proof.

### 3.2 Technical integration patterns

```
┌──────────────────────────────────────────────────────────────────┐
│ Pattern P1 · Read-Only Snapshot (T1)                            │
│   EHB → ministry SFTP weekly Parquet drop · DMO-signed manifest │
│   Hashed audit log · zero PII (aggregated only)                 │
└──────────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────────────┐
│ Pattern P2 · API Bridge (T2-T3)                                 │
│   Ministry API ⇄ EHB Government Gateway (mTLS · OAuth2 client)  │
│   Use cases: curriculum sync · exam schedule · accreditation    │
│   Rate-limited · per-tenant audit · DMO observability          │
└──────────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────────────┐
│ Pattern P3 · Liaison + Workflow (every tier)                    │
│   EHB Liaison Officer (hired role) · ministry counterpart       │
│   Quarterly Joint Steering Committee (T3+)                      │
│   Issue tracker · escalation matrix                             │
└──────────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────────────┐
│ Pattern P4 · National Program Tenant (T4)                       │
│   Per-program tenant config (NOT separate code branch)          │
│   Co-branded UI · subsidy / voucher integration · public KPI feed│
└──────────────────────────────────────────────────────────────────┘
```

### 3.3 Government Gateway service (logical)

```
Service: edu-gov-gateway
  - mTLS endpoints per ministry (cert-pinned)
  - Webhook receivers (signed · replay-protected)
  - OAuth2 / SAML for ministry SSO (officer audit access)
  - Per-tenant rate limit + per-tenant audit hash chain
  - DMO observability hook (every event mirrored to F.13 audit)
  - Cross-ref F.12 §3 (telemetry) for SLA monitoring
```

### 3.4 Document & data exchange standards

- **Schema:** JSON Schema 2020-12 + ministry-extension namespace
- **File interchange:** UTF-8 JSON / Parquet for analytics / PDF/A-3 for signed docs
- **Signing:** detached signatures (PKI · ministry-issued cert preferred)
- **PII:** out-of-band only · default zero-PII · approved data classes per MoU

---

## 4. Onboarding Workflow (ministry → live integration)

```
Step 1 · Initial Outreach
   EHB Government Affairs lead → ministry counterpart
   Output: Capability deck · sample report · pilot proposal
   Duration: 2-6 weeks
   ↓
Step 2 · NDA + Light Workshop (T1 unlock)
   Mutual NDA · 2-day workshop · identify integration tier ambition
   Duration: 1-2 weeks
   ↓
Step 3 · MoU Drafting + DMO Review
   Joint draft · legal counsel both sides · DMO compliance review
   Includes: scope · KPIs · escalation · audit · termination · IP boundary
   Duration: 4-12 weeks (varies by tier)
   ↓
Step 4 · Data Processing Agreement (DPA · T2+)
   PII classes · processing purpose · retention · cross-border rules
   PDP Bill (PK) · UAE PDPL · data residency commitments
   Duration: 2-6 weeks (often parallel with Step 3)
   ↓
Step 5 · Technical Onboarding
   Gateway tenant provision · cert exchange · sandbox env · UAT
   Liaison officer assigned both sides
   Duration: 4-8 weeks
   ↓
Step 6 · Pilot Launch (gated)
   Limited scope · 5/5 KPI Gate (NPS≥40 · Refund≤5% · Settlement 100% · SLA≥90% · Uptime≥99.5%)
   Hold 30 days
   ↓
Step 7 · Tier Activation
   T1 → T2 → T3 progression as KPIs hold
   Quarterly Joint Steering Committee review
```

**Hard gates · cannot skip:**
- DMO compliance review (Step 3)
- DPA execution (Step 4)
- 5/5 KPI hold for 30 days before tier elevation

---

## 5. Module B · National Curriculum Architecture

### 5.1 Curriculum object model

```prisma
model Curriculum {
  id              String   @id @default(uuid())
  code            String   @unique  // e.g., "PK-MOFEPT-SNC-G5-V2026.1"
  countryCode     String   // PK · AE · ...
  authorityCode   String   // MOFEPT · PCTB · KHDA ...
  scope           CurriculumScope     // GRADE | PROGRAM | SUBJECT
  level           Int       // grade or program level
  language        String    // EN · UR · AR · ...
  version         String    // semver-like 2026.1
  status          CurriculumStatus    // DRAFT | PROPOSED | OFFICIAL | DEPRECATED | WITHDRAWN
  effectiveFrom   DateTime
  effectiveTo     DateTime?
  parentId        String?   // for derived/regional adaptations
  hashSignature   String    // detached signature from authority
  publisher       String    // ministry contact
  units           CurriculumUnit[]
  mappings        CurriculumMapping[]
  audits          CurriculumAudit[]
  @@index([countryCode, authorityCode, level, language])
}

model CurriculumUnit {
  id            String  @id @default(uuid())
  curriculumId  String
  parentUnitId  String?  // tree (chapter > topic > sub-topic)
  code          String   // path-like "1.2.3"
  title         String
  outcomes      Json     // learning outcomes (array)
  weightPct     Float?   // exam weight if applicable
  curriculum    Curriculum @relation(fields: [curriculumId], references: [id])
}

model CurriculumMapping {
  id             String  @id @default(uuid())
  curriculumId   String
  targetType     MappingTarget       // EHB_COURSE | EHB_LESSON | EHB_QUIZ | EXAM_PAPER
  targetId       String
  alignmentPct   Float                // 0-100
  reviewerUserId String                // qualified reviewer (CRB-certified)
  reviewedAt     DateTime
  notes          String?
  curriculum     Curriculum @relation(fields: [curriculumId], references: [id])
}

model CurriculumAudit {
  id            String  @id @default(uuid())
  curriculumId  String
  changeType    String   // PUBLISHED | UPDATED | DEPRECATED | LOCALIZATION_ADDED ...
  diff          Json
  approver      String   // role + user id
  hashPrev      String
  hashThis      String
  occurredAt    DateTime @default(now())
}

enum CurriculumScope     { GRADE PROGRAM SUBJECT MICRO_CREDENTIAL }
enum CurriculumStatus    { DRAFT PROPOSED OFFICIAL DEPRECATED WITHDRAWN }
enum MappingTarget       { EHB_COURSE EHB_LESSON EHB_QUIZ EXAM_PAPER }
```

**Total new tables:** 4 (`Curriculum`, `CurriculumUnit`, `CurriculumMapping`, `CurriculumAudit`).

### 5.2 Lifecycle states

```
DRAFT → PROPOSED → OFFICIAL → (LOCALIZATION_ADDED | UPDATED) → DEPRECATED → WITHDRAWN
                       ↑                                              ↑
                    only ministry can transition to OFFICIAL    DMO + ministry agreement
```

- Only OFFICIAL curricula visible to learners
- Multiple OFFICIAL versions can coexist if effective windows do not overlap for the same scope
- Localizations (e.g., Urdu translation of EN curriculum) link via `parentId` and require independent review

### 5.3 Multilingual adaptation rules

- Translation MUST be reviewed by CRB-certified language reviewer (`crb_translation_edu`)
- Source-of-truth language flagged on parent (e.g., MOFEPT SNC source = English)
- Cultural-sensitivity review for any region-specific content (Sindhi · Pashto · Balochi)
- Religious content review by Wafaq liaison if applicable
- Hash signature recomputed per language version

### 5.4 Curriculum publishing pipeline

```
[Ministry source doc]  →  [EHB ingest worker]
                           ├ schema validation
                           ├ outcomes extraction (LLM-assisted · CRB-reviewed)
                           ├ unit tree synthesis
                           ├ DMO compliance review (auto + human)
                           ├ alignment-mapping pass to existing EHB content
                           ├ hash-chain commit
                           └ publish gate (status=OFFICIAL only by ministry sign-off)
```

- LLM-assisted extraction uses Phase F.10 routing (cost-optimized)
- Hallucination detector (F.7) MANDATORY · no auto-publish on flag
- Final OFFICIAL flip requires ministry-signed digital approval (PKI)

### 5.5 Alignment audits

| Audit | Trigger | Owner | Output |
|---|---|---|---|
| Coverage audit | New curriculum version | EHB Curriculum Team | % of units mapped to ≥1 EHB content |
| Quality audit | Quarterly | Ministry liaison + EHB | Random sample alignment recheck |
| Drift audit | Continuous | F.13 Module B (M4 degradation) | Quality drop alert when alignment slips |
| Bias audit | Annual | DMO + external reviewer | Cultural / linguistic / regional bias check |

### 5.6 Exam-board mapping (PK SSC/HSSC focus Phase 1)

```
Federal Board (FBISE) SSC syllabus → EHB course pack (+ AI tutor module)
   ↓
Provincial Board variants (PCTB · STBB · KPTB · BTBB) auto-derived as `parentId` adaptations
   ↓
Per-student academic year selector (board · year · medium)
   ↓
Practice paper generator pulls from CurriculumMapping where targetType=EXAM_PAPER
```

---

## 6. Compliance Touchpoints (covered HERE only at integration level · deep coverage in F.14.5)

| Topic | Pakistan basis | UAE basis | This canonical's hook |
|---|---|---|---|
| Data sovereignty | PDP Bill (Senate-passed draft 2025) | PDPL 2021 | Per-tenant DPA · regional data residency |
| Right to free education | Article 25-A (5-16 yrs) | n/a | Free / subsidized tier rules in MoU |
| Child protection | National Plan of Action · POSH | UAE Wadeema Law | DMO child-safeguarding workflow attached |
| AI safety | ICT Ministry / DRA emerging guidance | UAE AI Strategy 2031 | F.5 + F.13 enforcement applies |
| Data localization | PK preferred in-country | Per-emirate variations | F.9 multi-region routing applies |
| Accreditation | HEC for HEI · NAVTTC for vocational | CAA / KHDA | T2-T3 MoU schedules |

(Deep per-clause walkthrough deferred to F.14.5.)

---

## 7. APIs (skeleton · OpenAPI 3.0)

```yaml
# Government Gateway · per-tenant base path /v1/gov/{tenantCode}/

POST /v1/gov/{tenant}/curriculum/intake           # ministry pushes curriculum doc
GET  /v1/gov/{tenant}/curriculum/{code}           # status + units
PATCH /v1/gov/{tenant}/curriculum/{code}/status   # ministry sign-off (OFFICIAL)
GET  /v1/gov/{tenant}/curriculum/{code}/audit     # immutable audit chain
GET  /v1/gov/{tenant}/reports/snapshot/{periodId} # T1 read-only analytics
POST /v1/gov/{tenant}/credentials/issue           # T3 ministry credential issuance
GET  /v1/gov/{tenant}/health                      # SLA monitor
```

All endpoints: mTLS · OAuth2 · per-tenant rate limit · DMO mirror · audit chain.

---

## 8. Cost & Phasing

### 8.1 Cost (per ministry tenant)

| Item | Setup (one-time) | Monthly |
|---|---|---|
| Tenant provisioning | $4,000 | n/a |
| mTLS cert + PKI | $1,200 | $50 |
| Liaison officer (50% allocation) | n/a | $1,800 |
| Gateway compute (per-tenant) | n/a | $250 |
| Audit storage | n/a | $80 |
| Quarterly Joint Steering ops | n/a | $500 |
| **Total per ministry tenant** | **~$5,200 setup** | **~$2,680/mo** |

### 8.2 Phasing

| Stage | Scope | Timeline |
|---|---|---|
| F.14.1-Pre | Internal — write capability deck · sample reports | Wk 1-3 |
| F.14.1-Outreach | 2-3 anchor ministries (FBISE + PCTB + MOFEPT) | Wk 4-12 |
| F.14.1-T1 Live | First 1-2 ministries at Tier 1 (Observer) | Wk 13-24 |
| F.14.1-T2 Live | Anchor ministry to Tier 2 | Wk 25-40 |
| F.14.1-T3 Pilot | One anchor at Tier 3 (post 5/5 KPI hold) | Year 2 |
| F.14.1-T4 | National Program — only after 12mo proof | Year 3+ |

---

## 9. Anti-Patterns (FORBIDDEN)

- ❌ Per-ministry private code branches (single codebase + per-tenant config only)
- ❌ Skipping DMO review for "minister urgency"
- ❌ Auto-publishing curriculum without ministry digital sign-off
- ❌ Hidden ministry data flows (every export visible in audit)
- ❌ Storing PII outside DPA-approved residency
- ❌ AI-only curriculum generation (CRB-reviewer required at every step)
- ❌ Cross-tenant data mixing
- ❌ Marketing claims of ministry endorsement before MoU signed
- ❌ Currency / political messaging in curriculum content
- ❌ STL inflation for politically sensitive cohorts

---

## 10. Cross-References (no duplication)

| Topic | Source canonical |
|---|---|
| EDU master spec | `EDU-EDUCATION-UNIFIED.md` v1.1 |
| Identity + AI Safety | F.5 |
| Rollout SOP + KPI Gate | F.6 |
| AI Quality + Hallucination | F.7 |
| Executive KPI feeds | F.8 |
| PK→UAE Localization Governance | F.9 |
| AI Cost Optimization | F.10 |
| Institution Foundation | F.11 |
| Worldwide Ops + AI Ops Center | F.12 |
| Self-Healing + AI Risk Prediction | F.13 |
| DMO master | `3-departments/DMO.md` + DMO skill |
| Governance source docs | `_uploads-source/_governance/01-15-*.md` |

---

## 11. Founder Sign-off Block

```
APPROVED BY:    Muhammad Rafi (Founder)
DATE:           2026-05-08
LOCK STATE:     v1.0 LOCKED
NEXT REVIEW:    Post first MoU signature OR F.14.4 lock
SCOPE BOUNDARY: Modules A + B only · DO NOT add Modules C-L
T4 STATUS:      Hard-gated · only after 12-month operating proof
```

---

## 12. What's NOT in this canonical (queued)

| Sub-Module | Phase |
|---|---|
| Public Institution Integrations | F.14.3 |
| National Governance Layers | F.14.4 |
| Regulatory Compliance (deep · per-country) | F.14.5 |
| National STL Systems | F.14.6 |
| Government Analytics | F.14.7 |
| Public Education Expansion | F.14.8 |
| National AI Governance | F.14.9 |
| Accessibility Programs | F.14.10 |
| Regional Education Partnerships | F.14.11 |
| National Operations Centers | F.14.12 |

---

*EHB Technologies (Pvt.) Ltd. — Phase F.14 · EDU Government Partnerships · Canonical 01 · 2026-05-08*
