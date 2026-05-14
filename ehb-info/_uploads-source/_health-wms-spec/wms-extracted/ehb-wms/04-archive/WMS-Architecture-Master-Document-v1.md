# 🏥 WMS — Architecture Master Document
## Phases 3–8 Consolidated Blueprint

> **Module:** WMS (World Medical Services) — EHB Industry Code 9101
> **Document Version:** v1.0
> **Compiled:** 2026-05-07
> **Owner:** Muhammad Rafi (Founder, EHB Technologies)
> **Status:** 🔄 In Progress — Phases 3–8 covered, Phases 9–15 pending
> **Audience:** Developers, UI/UX designers, DevOps, AI engineers, governance teams, international team

---

## 📋 Document Map

| Part | Phase | Topic | Source |
|---|---|---|---|
| I | 3 | User Flows | `02-phase-03-user-flows-RAW.md` |
| II | 4 | Modules Master | `03-phase-04-modules-RAW.md` |
| III | 5 | UI/UX Structure | `04-phase-05-uiux-RAW.md` |
| IV | 6 | Database Architecture | `05-phase-06-database-RAW.md` |
| V | 7 | AI System Specifications | `06-phase-07-ai-specs-RAW.md` |
| VI | 8 | Governance & STL | `07-phase-08-governance-RAW.md` |

---

## 🎯 Executive Summary

WMS is the World Medical Services module of the EHB super-app — a unified, AI-governed healthcare platform connecting patients, doctors, hospitals, pharmacies, labs, ambulances, and insurance under a single trust-verified ecosystem. This document consolidates six architectural phases into one enterprise-grade reference for developers and stakeholders.

**Core Pillars:**
- **STL Trust System** — 10-level trust ladder controlling access, visibility, and authority
- **AI-Assistive Layer** — Symptom AI, Emergency AI, Routing AI, Pharmacy AI, Report AI, Education AI, Fraud AI (7 modules)
- **Governance Framework** — EGCF + AAMPE + ERFIS + UATIG + SITES + DMO
- **18 Functional Modules** — Patient, Doctor, Appointment, Telemedicine, Emergency, Hospital, Pharmacy, Lab, Insurance, Billing, Notifications, AI Assistant, STL, Governance, CRB, Analytics, Franchise, Education AI, Security
- **Multi-Country Architecture** — Distributed, encrypted, scalable, multi-language

---

# PART I — USER FLOWS (Phase 3)

## Universal Flow Template

Every flow in WMS follows a 10-section structure:

| Section | Purpose |
|---|---|
| Trigger | How flow starts |
| Actors | Who is involved |
| Preconditions | What is required |
| Main Flow | Normal happy path |
| Alternate Flow | Optional paths |
| Error Flow | Failure cases |
| AI Actions | What AI does |
| Notifications | Alerts sent |
| Governance Checks | Permission validations |
| Final Output | End result |

## Flow Categories (10 Groups)

```
1. Patient Flows       6. Lab Flows
2. Doctor Flows        7. Insurance Flows
3. Hospital Flows      8. AI Flows
4. Emergency Flows     9. Governance Flows
5. Pharmacy Flows     10. STL Validation Flows
```

## Patient Flow Set

### Registration
```
Open App → Choose Country → Select Language → Enter Mobile/Email → OTP → Create Password → Accept Terms → Health Profile Setup → Dashboard Created
```
*Data captured:* name, age, gender, blood group, allergies, emergency contacts
*Governance:* duplicate detection, fraud screening

### Login
```
Open App → Enter Credentials → 2FA/OTP → STL Validation → Dashboard Access
```

### Appointment Booking
```
Dashboard → Search Specialty → Select Doctor → View Availability → Choose Slot → Confirm → Payment → Created → Doctor Notified → Reminder Scheduled
```
*Alternate (no slots):* Show alternative doctors → Suggest nearby hospitals
*Errors:* payment failed, doctor unavailable, internet disconnected

### Telemedicine
```
Appointment Time → Patient Joins → Doctor Joins → Video Starts → Notes Added → Prescription Uploaded → Consultation Saved → CRB Updated
```

### AI Symptom Checker
```
Open AI Assistant → Enter Symptoms → AI Follow-up Questions → Risk Classification → Urgency Detection → Doctor Recommendation → Hospital Suggestion → Emergency Escalation (if needed) → Summary Saved
```
*AI Boundaries:* ✅ guidance, recommendations · ❌ final diagnosis, dangerous prescriptions

### Emergency
```
SOS Pressed → GPS Captured → Emergency AI Activated → Nearest Ambulance Search → Nearest Hospital Search → Emergency Contacts Notified → Ambulance Assigned → Live Tracking → DMO Monitoring
```

## Other Flow Sets

**Pharmacy — Medicine Order:**
```
Upload Prescription → Validation → Nearby Pharmacies → Availability Check → Payment → Delivery Assigned → Tracking → Delivered
```

**Lab Test:**
```
Doctor Requests → Patient Selects Lab → Booked → Sample Collected → Lab Processing → Report Uploaded → AI Summary → Doctor Notified → Patient Dashboard Updated
```

**Ambulance Dispatch:**
```
Emergency Detected → Nearby Ambulances Searched → Best Assigned → Driver Notified → Hospital Notified → Live Navigation → Pickup → Hospital Arrival
```

**Hospital Onboarding:**
```
Registration → License Upload → Compliance Verification → Governance Review → STL Assignment → Dashboard Activation → Department Setup → Doctor Linking
```

**Doctor Verification:**
```
Signup → Identity Verification → License Upload → Certification Review → Hospital Affiliation Check → Governance Approval → STL Score Assigned → Dashboard Activated
```

**Doctor Consultation:**
```
Receive Appointment → Review Patient History → Start Consultation → Add Diagnosis Notes → Upload Prescription → Request Lab Tests → Close → CRB Updated
```

**Medical Governance:**
```
Action Triggered → Role Validation → STL Verification → AI Safety Check → Fraud Detection → Audit Logging → Approval/Rejection
```

**AI Emergency Escalation:**
```
Critical Symptoms → Risk = High → Emergency AI Triggered → Hospital Routing → Ambulance Recommendation → Emergency Contacts Alerted → DMO Monitoring Enabled
```

**STL Validation:**
```
Action Requested → STL Level Checked → Permission Validation → Governance Rules Applied → Access Granted/Denied
```

## Notification System

| Type | Use Case |
|---|---|
| SMS | OTP, emergency |
| Push | Reminders |
| Email | Reports |
| WhatsApp | Alerts |

**Appointment Reminder Cadence:** 24-hour reminder → 1-hour reminder → Doctor reminder → Follow-up reminder

> **Architectural principle:** workflow = actual system behavior. Define flows before features.

---

# PART II — MODULES MASTER (Phase 4)

## 18-Module Inventory

| # | Module | Priority | Primary Users |
|---|---|---|---|
| 1 | Patient Management | Critical | patients, doctors, hospitals |
| 2 | Doctor Management | Critical | doctors, admins |
| 3 | Appointment System | Critical | patients, doctors |
| 4 | Telemedicine | Critical | patients, doctors |
| 5 | Emergency System | Critical | patients, ambulance, hospitals |
| 6 | Hospital Management | Critical | hospital staff |
| 7 | Pharmacy System | High | pharmacies, patients |
| 8 | Lab/Diagnostics | High | labs, doctors, patients |
| 9 | Insurance System | High | insurers, patients |
| 10 | Billing & Payments | High | all financial actors |
| 11 | Notifications | High | all users |
| 12 | AI Health Assistant | Critical | all users |
| 13 | STL & Trust System | Critical | all users |
| 14 | Governance System | Critical | admins, AI moderators |
| 15 | CRB Health Records | Critical | patients, doctors, hospitals |
| 16 | Analytics System | Medium | admins, franchises |
| 17 | Franchise System | Medium | franchise owners |
| 18 | Education AI | Medium | students, doctors |

## Module Documentation Template

Every module is documented in 15 standard sections:
1. Overview · 2. Architecture · 3. Features · 4. User Roles · 5. User Flows · 6. AI Behavior · 7. Notifications · 8. Dashboard Components · 9. Database Entities · 10. APIs · 11. Security · 12. Governance Rules · 13. STL Impact · 14. Analytics · 15. Future Scalability

## Module Highlights

### M1 · Patient Management
*Manages:* profiles, medical history, records, reports, allergies, vaccinations, emergency contacts.
*AI:* ✅ summarize reports, suggest profile completion, explain medical terms · ❌ modify records without approval.
*DB:* Patients, MedicalHistory, Allergies, Reports.
*Governance:* patient consent required, STL-based access.

### M2 · Doctor Management
*Manages:* profiles, license verification, schedules, consultations, earnings, ratings.
*AI:* patient summaries, report assistance, consultation insights.
*Governance:* mandatory verification, audit tracking, prescription monitoring.

### M3 · Appointment System
*Features:* online booking, scheduling, queue management, reminders, cancellations.
*AI:* smart scheduling, doctor recommendations, urgency analysis.
*DB:* Appointments, Slots, Queues.

### M4 · Telemedicine
*Features:* video, audio, chat, prescription/file sharing.
*Security:* encrypted communication, consent logging, session audit.
*AI:* consultation summaries, AI note assistance.

### M5 · Emergency System
*Features:* SOS button, ambulance dispatch, routing, live tracking, hospital alerts.
*AI:* severity classification, emergency prioritization, nearest hospital matching.
*Governance:* false emergency detection, mandatory audit logging.

### M6 · Hospital Management
*Features:* departments, wards, ICU, beds, staff, operations.
*Dashboard:* occupancy, ICU usage, emergency load, revenue.

### M7 · Pharmacy System
*Features:* inventory, prescription validation, delivery, stock, expiry alerts.
*AI:* drug interaction detection, dosage reminders.

### M8 · Lab/Diagnostics
*Features:* test booking, report uploads, sample tracking, AI analysis.
*AI:* abnormal result detection, report summarization.

### M9 · Governance System
*Sub-systems:* EGCF (governance), AAMPE (AI permissions), ERFIS (fraud), UATIG (audit), SITES (STL trust economy).
*Features:* role validation, STL checks, AI moderation, fraud detection.

### M10 · AI Health Assistant
*Features:* symptom analysis, recommendations, medical explanations, routing, emergency detection.
*Restrictions:* ✅ assist + summarize · ❌ final diagnosis + dangerous prescriptions.

### M11 · Education AI
*Features:* medical tutor, MBBS learning, quizzes, crash courses, ELI5 explanations.

### M12 · Analytics System
*Five dashboard types:* Patient, Doctor, Hospital, Admin, Franchise.

### M13 · Billing & Payments
*Features:* invoices, wallets, insurance deductions, payment history, revenue sharing.

### M14 · Notification System
*Channels:* SMS, email, push, WhatsApp.
*Triggers:* appointments, emergencies, reports, payments.

### M15 · CRB Health Records
*Features:* centralized records, audit history, permissions, encrypted storage.
*Governance:* immutable logs, role-based access.

### M16 · Franchise System
*Features:* country/city franchises, hospital partners, revenue distribution.
*STL:* higher STL = higher franchise authority.

### M17 · STL & Trust System
*Features:* trust scores, healthcare verification, reputation tracking, AI access control.
*Influence ladder:* L1 basic → L5 hospital authority → L10 core governance.

### M18 · Security System
*Features:* encryption, OTP, 2FA, backups, audit logs, compliance.

> **Professional secret:** if flows + modules + permissions + AI behavior are clear, system architecture becomes automatically easier.

---

# PART III — UI/UX STRUCTURE (Phase 5)

## Design System Foundation

| Element | Specification |
|---|---|
| UI Type | Modern Healthcare UI |
| Theme | Clean + Professional |
| Layout | Card-based |
| Navigation | Bottom + Sidebar |
| Visual Density | Minimal |
| Loading | Fast |
| Accessibility | High Priority |

### Color Palette
| Color | Use |
|---|---|
| White | Clean medical feel |
| Blue | Trust |
| Green | Success / health |
| Red | Emergency |
| Gray | Neutral UI |

### Typography
| Element | Style |
|---|---|
| Headings | Bold |
| Body | Clean readable |
| Alerts | High contrast |

## Navigation Architecture

**Patient App:** Home · Appointments · AI Assistant · Reports · Emergency · Profile
**Doctor App:** Dashboard · Patients · Consultations · Prescriptions · Analytics · Profile
**Hospital Panel:** Dashboard · Departments · Doctors · Beds · Emergency · Billing · Analytics · Settings

## Patient App (8 Screens)

1. **Splash** — EHB logo, WMS branding, loading
2. **Login** — mobile/email, OTP, biometric, forgot password
3. **Dashboard** — appointments, AI assistant, emergency button, reports, medicines, insurance
4. **Appointment** — doctor search, filters, specialty, calendar, slot booking
5. **AI Assistant** — symptom input, AI chat, recommendations, emergency alerts
6. **Reports** — lab reports, AI summaries, downloads, sharing
7. **Pharmacy** — medicine search, upload prescription, order tracking
8. **Emergency** — SOS button, live location, ambulance tracking, contacts

## Doctor App (3 Core Screens)

1. **Dashboard** — today's appointments, pending consultations, patient alerts, reports, STL score
2. **Consultation** — patient history, video call, notes, prescriptions, AI suggestions
3. **Prescription** — medicine search, dosage, warnings, digital signature

## Hospital Panel

**Dashboard widgets:** ICU Occupancy · Bed Availability · Emergency Cases · Revenue · Staff Status
**ICU Screen:** patient monitoring, critical alerts, emergency escalation

## Pharmacy / Lab Panels
- Pharmacy: inventory, stock alerts, prescription validation, delivery tracking
- Lab: test queue, sample tracking, report uploads, AI analysis

## Emergency UI

**Components:** live emergencies, ambulance tracking, hospital load, emergency alerts

**Color Semantics:**
| State | Color |
|---|---|
| Critical | Red |
| Warning | Orange |
| Stable | Green |

## Admin Panel
**Features:** governance controls, AI monitoring, fraud detection, analytics, STL controls
**Widgets:** AI Alerts, Fraud Alerts, STL Analytics, Revenue

## AI Dashboard
AI performance, confidence scores, AI logs, escalations, moderation

## Responsive Support
| Device | Required |
|---|---|
| Mobile | Yes |
| Tablet | Yes |
| Desktop | Yes |
| Low-bandwidth Mode | Yes |

## Accessibility Requirements
Large buttons · high contrast · readable text · screen reader support · emergency quick access

> **UI/UX rule:** Healthcare UI should reduce stress, minimize confusion, prioritize emergency actions, keep navigation simple.

---

# PART IV — DATABASE ARCHITECTURE (Phase 6)

## Database Profile

| Property | Direction |
|---|---|
| Architecture | Distributed |
| Type | Relational + AI Data |
| Scaling | Cloud Scalable |
| Security | Encrypted |
| Multi-country | Supported |

## Core Tables (16 Entities)

### Users
`user_id · full_name · email · mobile · password_hash · role · STL_level · account_status · country · language · created_at · updated_at`
*Linked to:* appointments, payments, reports, notifications, AI chats

### Doctors
`doctor_id · user_id · specialization · hospital_id · license_number · STL_level · verification_status · years_experience · consultation_fee`
*Linked to:* appointments, prescriptions, reports, hospitals

### Hospitals
`hospital_id · hospital_name · country · city · STL_level · verification_status · ICU_capacity · total_beds`
*Linked to:* doctors, emergency cases, appointments, ICU records

### Appointments
`appointment_id · patient_id · doctor_id · hospital_id · appointment_date · appointment_status · payment_status · consultation_type`
*Linked to:* payments, notifications, telemedicine sessions

### TelemedicineSessions
`session_id · appointment_id · doctor_id · patient_id · session_start · session_end · recording_status`

### Prescriptions
`prescription_id · doctor_id · patient_id · medicines · dosage · notes · created_at`
*Governance:* immutable logs, audit tracking, prescription validation

### LabReports
`report_id · patient_id · doctor_id · lab_id · report_file · AI_summary · abnormal_flags`

### EmergencyCases
`emergency_id · patient_id · severity_level · ambulance_id · hospital_id · status · emergency_time`

### AIChats
`ai_chat_id · user_id · AI_module · symptoms · AI_response · confidence_score · escalation_flag`

### AILogging
`log_id · AI_action · risk_level · moderator_review`

### GovernanceAudits
`audit_id · user_id · action_type · STL_check · approval_status · timestamp`

### STLRecords
`STL_id · user_id · STL_level · trust_score · violations · status`

### Notifications
`notification_id · user_id · type · title · status · sent_time`

### Payments
`payment_id · user_id · appointment_id · amount · payment_method · payment_status`

### Franchises
`franchise_id · country · owner_id · STL_level · revenue_share`

### AnalyticsData
`analytics_id · module · metric_type · metric_value · generated_at`

## Security Rules

**Required mechanisms:** encryption · role-based access · audit logs · immutable records · secure backups

**Access Control Matrix:**
| Role | Access Level |
|---|---|
| Patient | Own data only |
| Doctor | Assigned patients |
| Admin | Governed access |
| AI | Limited contextual access |

## Backup Strategy
Daily backups · regional redundancy · disaster recovery · encrypted storage

## Scaling Strategy
Multi-country support · cloud databases · distributed systems · high availability

> **Database rule:** Define entities, relationships, permissions, workflows — not raw SQL. That's what gives developers architecture clarity.

---

# PART V — AI SYSTEM SPECIFICATIONS (Phase 7)

## AI Mission

Healthcare AI must:
- Assist (not replace doctors)
- Automate safely
- Follow governance
- Remain auditable

## AI Principles

| Principle | Meaning |
|---|---|
| Assistive AI | Doctor support, never replacement |
| Governance-Controlled | Regulated by EGCF + AAMPE |
| Human Override | Doctors above AI |
| Transparent | Explainable outputs |
| Auditable | All actions logged |

## AI Core Architecture

```
User Input
    ↓
AI Context Engine
    ↓
Risk Classification
    ↓
Medical Knowledge Engine
    ↓
Governance Validation
    ↓
Recommendation Engine
    ↓
Doctor / Hospital Routing
    ↓
Audit Logging
```

## AI Layer Stack

| Layer | Function |
|---|---|
| Context Engine | Understand user |
| Memory Engine | Retain context |
| Risk Engine | Detect severity |
| Recommendation Engine | Next steps |
| Routing Engine | Assign doctors |
| Governance Engine | Permission checks |
| Audit Engine | Logging |

## 7 AI Modules

### 1. Symptom AI
*Inputs:* symptoms, age, gender, history, allergies
*Outputs:* possible conditions, urgency level, doctor recommendations, hospital suggestions
*MAY:* suggest next steps · recommend specialists · classify urgency
*MAY NOT:* confirm final diagnosis · prescribe dangerous drugs · replace licensed doctors

**Risk Levels:**
| Level | Meaning |
|---|---|
| R1 | Wellness |
| R2 | Mild |
| R3 | Moderate |
| R4 | Serious |
| R5 | Emergency |

### 2. Emergency AI
*Triggers:* chest pain, stroke symptoms, breathing issues, severe bleeding, unconsciousness
*Flow:* Critical Symptoms → R5 → Emergency AI → Nearest Hospital Search → Ambulance Routing → Contacts Alerted → DMO Monitoring
*Boundary:* ✅ escalate + route · ❌ final medical confirmation

### 3. Doctor Routing AI
*Matching factors:* specialty, language, location, STL level, availability, hospital affiliation
*Outputs:* doctor recommendations, slots, nearby hospitals

### 4. Pharmacy AI
*Features:* drug interaction detection, dosage reminders, inventory matching, prescription validation
*Restrictions:* ❌ narcotics auto-approve · ❌ prescription modification

### 5. Report Analysis AI
*Features:* report summarization, abnormal value detection, patient-friendly explanations, doctor alerts
*Outputs:* AI summary, risk flags, recommendations

### 6. Education AI
*Features:* MBBS tutor, ELI5 explanations, crash courses, quizzes, anatomy explanations

### 7. Fraud Detection AI
*Detects:* fake prescriptions, fake doctors, insurance abuse, suspicious behavior, emergency misuse
*Actions:* flag account, notify governance, trigger audit

## AI Memory & Context

| Memory Type | Purpose |
|---|---|
| Session Memory | Active interaction |
| Patient Context | Health history |
| AI Logs | Audit |
| Recommendations | Continuity |

The Context Engine must understand: previous symptoms, medical history, active medications, previous reports.

## AI Confidence Thresholds

| Confidence | Action |
|---|---|
| ≥90% | Suggest strongly |
| 70–89% | Recommend doctor |
| 50–69% | Caution |
| <50% | Escalate |

## AI Governance Stack

| System | Role |
|---|---|
| EGCF | Governance framework |
| AAMPE | AI permissions |
| ERFIS | Fraud detection |
| UATIG | Audit |
| DMO | Disputes |

**AI Approval Flow:**
```
Response Generated → Risk Analysis → Permission Check → STL Validation → Safety Validation → Response Approved
```

## Escalation Logic

**Triggers:** emergency symptoms · suicide/self-harm indicators · severe allergic reactions · abnormal vitals

**Flow:**
```
High Risk Detected → AI Escalation → Doctor Routing → Emergency Services → Governance Logging
```

## AI Safety Rules

**AI MUST:** educate · summarize · guide
**AI MUST NOT:** give illegal treatment · suggest harmful medicine · bypass governance

## AI Logging — What's Captured
Prompts · AI outputs · escalations · confidence scores · moderation actions

**Tables:** AIChats · AILogging · AIEscalations

## AI Analytics
AI accuracy · emergency detections · escalations · doctor acceptance rate · patient feedback

## AI Infrastructure

```
EHB AI Core
    ↓
WMS AI Gateway
    ↓
AI Modules
    ↓
Governance Layer
    ↓
Doctors / Hospitals
```

> **AI rule:** Founders define AI behavior; engineers implement models, prompts, training, and infrastructure.

---

# PART VI — GOVERNANCE & STL (Phase 8)

## Governance Mission

Build a healthcare ecosystem that is fully auditable · permission-controlled · AI-governed · fraud-monitored.

## Six Governance Sub-systems

| System | Purpose |
|---|---|
| EGCF | Governance framework |
| AAMPE | AI authority engine |
| ERFIS | Fraud intelligence |
| UATIG | Audit intelligence |
| SITES | STL trust economy |
| DMO | Dispute operations |

## Governance Architecture

```
User Action
    ↓
Role Validation
    ↓
STL Validation
    ↓
AI Permission Check
    ↓
Fraud Detection
    ↓
Audit Logging
    ↓
Approval / Rejection
```

## Governance Layers

| Layer | Function |
|---|---|
| Identity | User verification |
| STL | Trust authority |
| Permission | Access control |
| AI | AI safety |
| Audit | Tracking |
| Fraud | Abuse prevention |

## STL Trust System (10 Levels)

| STL | Designation |
|---|---|
| L1 | New user |
| L2 | Verified |
| L3 | Trusted |
| L4 | Professional |
| L5 | Healthcare authority |
| L6 | Regional authority |
| L7 | National authority |
| L8 | Global authority |
| L9 | Governance authority |
| L10 | Core ecosystem authority |

**STL controls:** trust · permissions · automation · visibility · authority

**STL impact areas:** doctor visibility · hospital ranking · AI permissions · automation access · franchise authority

**STL score factors:** verification · compliance history · complaints · activity quality · audit results · emergency handling

## Permission System

**Access Types:**
| Type | Meaning |
|---|---|
| Read | View |
| Write | Modify |
| Approve | Authorize |
| Audit | Inspect |
| Emergency Override | Crisis authority |

**Permission Flow:**
```
Action Requested → Role Checked → STL Checked → Governance Rules Applied → Granted/Denied
```

**Role Access Map:**
| Role | Access Scope |
|---|---|
| Patient | Own records |
| Doctor | Assigned patients |
| Hospital Admin | Hospital systems |
| AI Moderator | AI audits |
| Super Admin | Global systems |

## AI Governance Rules

**AI:**
- ✅ Assist · summarize · recommend
- ❌ Final diagnosis · governance bypass · restricted drug prescribing

**AI Approval Flow:**
```
Response Generated → Risk Classification → Safety Validation → STL Validation → Governance Approval → User Delivery
```

## Fraud Detection (ERFIS)

**Detects:** fake doctors · fake hospitals · fake prescriptions · insurance abuse · emergency misuse

**Flow:**
```
Suspicious Activity → ERFIS Detection → Risk Scoring → Governance Alert → Temporary Restrictions → Audit Review
```

## Audit System (UATIG)

**Tracks:** AI outputs · prescriptions · emergency actions · payments · medical edits

**Every action logs:** actor · timestamp · action · result · risk level

**Audit Types:**
| Type | Domain |
|---|---|
| Medical | Healthcare actions |
| AI | AI outputs |
| Financial | Payments |
| Emergency | Crisis handling |

## Compliance Framework

| Area | Purpose |
|---|---|
| Medical Privacy | Patient protection |
| Data Security | Encryption |
| Consent Systems | Legal approvals |
| Country Regulations | Localization |
| AI Safety | Responsible AI |

**Required rules:** consent before sharing records · immutable medical logs · encrypted storage · audit retention

## Emergency Governance

**Rules:** high priority · fast approvals · mandatory audit logging

**Flow:**
```
Emergency Triggered → AI Risk Analysis → Emergency Authority Activated → Hospital Routing → Ambulance Dispatch → DMO Monitoring → Audit Logging
```

**False emergency detection (ERFIS):** fake SOS abuse · repeated misuse · malicious triggering

## DMO Integration

**DMO handles:** complaints · malpractice · disputes · emergency escalations · fraud reports

**Flow:**
```
Complaint Submitted → Case Created → Governance Review → Evidence Collection → Resolution Process → Audit Stored
```

## Governance Dashboards

| Dashboard | Purpose |
|---|---|
| Governance | Approvals |
| AI | AI monitoring |
| Fraud | ERFIS alerts |
| Audit | Logs |
| STL | Trust tracking |

## AI Moderation System

**AI Moderator CAN:** review AI outputs · block unsafe responses · escalate risks · approve restricted actions
**AI Moderator CANNOT:** bypass audit systems · modify medical records illegally

## Governance Analytics
Fraud trends · AI violations · emergency misuse · STL changes · complaint rates · governance approvals

## Governance Infrastructure
Centralized audit storage · distributed governance services · encrypted logs · real-time fraud detection

> **Governance rule:** Founders define governance logic; developers implement backend, policies, engines, rule systems.

---

# 📊 CROSS-PHASE INTEGRATION

The 6 phases interlock through these architectural threads:

**Thread 1 — STL is everywhere:**
- Phase 3: STL Validation Flow gates every action
- Phase 4: STL Module + STL impact in 14/18 modules
- Phase 5: STL score visible on Doctor Dashboard, Admin Panel
- Phase 6: `STL_level` column on Users, Doctors, Hospitals, Franchises tables
- Phase 7: STL validation step in AI Approval Flow
- Phase 8: STL = full sub-system (10 levels, score factors, impact areas)

**Thread 2 — AI is governed, not autonomous:**
- Phase 3: AI flows always end in governance check
- Phase 4: AI Health Assistant is one of 18 modules, not the platform
- Phase 5: AI Dashboard exists for monitoring AI itself
- Phase 6: AIChats, AILogging tables capture every AI action
- Phase 7: 7 AI modules, all with explicit MAY/MAY NOT boundaries
- Phase 8: AAMPE governs AI permissions; AI Moderator role exists

**Thread 3 — Everything is auditable:**
- Phase 3: Governance Check is step 9/10 in every flow
- Phase 4: Every Critical/High module has Governance Rules section
- Phase 5: Audit Dashboard exists in Admin Panel
- Phase 6: GovernanceAudits + AILogging tables
- Phase 7: Audit Engine is one of 7 AI core layers
- Phase 8: UATIG (audit intelligence) is a top-level governance system

**Thread 4 — Emergency is special-cased:**
- Phase 3: Dedicated Emergency Flow + AI Emergency Escalation Flow
- Phase 4: Emergency System is a Critical priority module
- Phase 5: Emergency Screen + Emergency UI section + Red color semantics
- Phase 6: EmergencyCases table with severity_level, ambulance_id
- Phase 7: Emergency AI is one of 7 AI modules
- Phase 8: Emergency Governance is a separate section with fast-approval rules

---

# ✅ COMPLETION STATUS

| Phase | Status | Source File |
|---|---|---|
| 1 — Vision & Ecosystem | ✅ Mostly done (founder-stated 85–90%) | (Not detailed in this consolidation) |
| 2 — Roles & Permissions | ⏳ Pending — awaiting founder decisions | (3 questions open) |
| 3 — User Flows | ✅ Documented | `02-phase-03-user-flows-RAW.md` |
| 4 — Modules Master | ✅ Documented | `03-phase-04-modules-RAW.md` |
| 5 — UI/UX Structure | ✅ Documented | `04-phase-05-uiux-RAW.md` |
| 6 — Database Architecture | ✅ Documented | `05-phase-06-database-RAW.md` |
| 7 — AI System Specifications | ✅ Documented | `06-phase-07-ai-specs-RAW.md` |
| 8 — Governance & STL | ✅ Documented | `07-phase-08-governance-RAW.md` |
| 9 — APIs & Integrations | ⏳ Pending | — |
| 10 — Security & Compliance | ⏳ Pending | — |
| 11 — Analytics & Dashboards | ⏳ Pending | — |
| 12 — Infrastructure & DevOps | ⏳ Pending | — |
| 13 — Franchise & Revenue | ⏳ Pending | — |
| 14 — Testing & QA | ⏳ Pending | — |
| 15 — Deployment & Scaling | ⏳ Pending | — |

**Document coverage:** 6 of 15 phases (40%)
**Remaining work:** 7 phases (Phase 2 + Phases 9–15)

---

# 🔗 EHB ECOSYSTEM ANCHORS

This WMS document inherits the following EHB-wide locked decisions:

| Anchor | Value |
|---|---|
| Industry Code | 9101 |
| Microservice Port | 9101 |
| Commission Engine | 85 / 10 / 5 (founder-locked) |
| STL Formula | PSS×0.4 + CRB×0.3 + DMO×0.3 |
| Anti-fraud Rule | MIN-chain |
| Franchise Tiers | 4 (Global 40 / Master 30 / Sub 20 / Agent 10) |
| Pakistan Special | No Country Franchise → HQ effective take = 6.5% |
| Blockchain Sequence | BSC → Mosaic → Polkadot |
| Tokens | EHBGC (stable) + EHBGX (1B supply, $0.01 launch) |
| Build Roadmap | 12 phases (EHB-wide), 15 phases (WMS module) |

---

*Document compiled: 2026-05-07*
*Workspace: `/home/claude/ehb-wms/`*
*Owner: Founder + Claude pair*
*Next action: Resolve Phase 2 pending decisions, then build Phases 9–15*
