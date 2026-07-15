# 👥 WMS_Roles_And_Permissions

> **Document Type:** Phase 2 Deliverable — Master Roles & Permissions Specification
> **Module:** WMS (World Medical Services) — EHB Industry Code 9101
> **Status:** v1.0 — LOCKED 2026-05-07
> **Owner:** Muhammad Rafi (Founder) + Claude pair
> **Audience:** Backend devs · Frontend devs · Security architects · Governance teams
> **Permission Model:** RBAC + STL Gating (role + trust level both checked)
> **Note:** Built from master plan's 11-role list. Sub-roles can be added in v2 if founder requests.

---

## 📋 TABLE OF CONTENTS

1. [Permission Model Overview](#1-permission-model-overview)
2. [Master Role List](#2-master-role-list)
3. [Permission Matrix (Quick Reference)](#3-permission-matrix)
4. [Role: Patient](#4-patient)
5. [Role: Doctor](#5-doctor)
6. [Role: Nurse](#6-nurse)
7. [Role: Hospital Admin](#7-hospital-admin)
8. [Role: Pharmacy Staff](#8-pharmacy-staff)
9. [Role: Lab Staff](#9-lab-staff)
10. [Role: Ambulance Staff](#10-ambulance-staff)
11. [Role: Insurance Staff](#11-insurance-staff)
12. [Role: Franchise Owner](#12-franchise-owner)
13. [Role: AI Moderator](#13-ai-moderator)
14. [Role: Super Admin](#14-super-admin)
15. [Edge Cases](#15-edge-cases)
16. [Audit & Override](#16-audit--override)

---

## 1. Permission Model Overview

WMS uses a **hybrid RBAC + STL Gating** model:

```
Permission Granted = (Role allows action) AND (STL ≥ minimum required) AND (Governance approves)
```

| Layer | Purpose | Failure → |
|---|---|---|
| 1. Role check | Is this role allowed to even attempt this action? | 403 Forbidden |
| 2. STL gate | Does the user's trust score meet the threshold? | 403 STL_INSUFFICIENT |
| 3. Governance check | EGCF/AAMPE/SITES context approval | 403 GOVERNANCE_DENIED |
| 4. Audit log | Every check (pass or fail) → UATIG chain | (async, non-blocking) |

**Why this model:** Pure RBAC is gameable (give yourself a role). STL gating ensures even valid roles can't act until they've earned trust through PSS + CRB + DMO.

---

## 2. Master Role List

| # | Role | Type | Default STL Floor | Created By |
|---|---|---|---|---|
| 1 | Patient | End-user | L0 (any) | Self-signup |
| 2 | Doctor | Provider | L4 (verified) | Hospital Admin / Self + verification |
| 3 | Nurse | Provider | L3 | Hospital Admin |
| 4 | Hospital Admin | Operator | L6 | Super Admin / Franchise Owner |
| 5 | Pharmacy Staff | Provider | L3 | Hospital Admin / Pharmacy Owner |
| 6 | Lab Staff | Provider | L3 | Hospital Admin / Lab Owner |
| 7 | Ambulance Staff | Provider | L4 | Hospital Admin / Ambulance Service |
| 8 | Insurance Staff | Operator | L5 | Insurance Provider Admin |
| 9 | Franchise Owner | Operator | L7 | Super Admin |
| 10 | AI Moderator | Operator | L6 | Super Admin |
| 11 | Super Admin | God | L9 | Founder only |

---

## 3. Permission Matrix

**Legend:** ✅ Full · 👁 Read-only · ✏️ Own only · ⚠️ Conditional · ❌ Denied

| Resource | Patient | Doctor | Nurse | Hosp Admin | Pharm | Lab | Amb | Ins | Franc | AI Mod | SuperA |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Own profile | ✏️ | ✏️ | ✏️ | ✏️ | ✏️ | ✏️ | ✏️ | ✏️ | ✏️ | ✏️ | ✏️ |
| Patient records | ✏️ | ⚠️ | ⚠️ | 👁 | ❌ | ❌ | ⚠️ | ⚠️ | ❌ | 👁 | 👁 |
| Doctor records | 👁 | ✏️ | 👁 | ✅ | ❌ | ❌ | ❌ | ❌ | 👁 | 👁 | ✅ |
| Appointments | ✏️ | ⚠️ | 👁 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | 👁 | ✅ |
| Prescriptions | 👁 | ✏️ | 👁 | 👁 | ⚠️ | ❌ | ❌ | 👁 | ❌ | 👁 | ✅ |
| Lab reports | 👁 | ⚠️ | ⚠️ | 👁 | ❌ | ✏️ | ❌ | 👁 | ❌ | 👁 | ✅ |
| Pharmacy orders | ✏️ | ❌ | ❌ | 👁 | ✅ | ❌ | ❌ | 👁 | ❌ | 👁 | ✅ |
| Emergency dispatch | ⚠️ | ✏️ | ✏️ | ✏️ | ❌ | ❌ | ✅ | ❌ | ❌ | 👁 | ✅ |
| Insurance claims | ✏️ | ⚠️ | ❌ | 👁 | ❌ | ❌ | ❌ | ✅ | ❌ | 👁 | ✅ |
| Payments | ✏️ | 👁 own | ❌ | 👁 hosp | 👁 own | 👁 own | 👁 own | ⚠️ | 👁 region | ❌ | ✅ |
| AI logs | ❌ | 👁 own | ❌ | 👁 hosp | ❌ | ❌ | ❌ | ❌ | 👁 region | ✅ | ✅ |
| Governance approvals | ❌ | ❌ | ❌ | ⚠️ | ❌ | ❌ | ❌ | ⚠️ | ⚠️ | ⚠️ | ✅ |
| STL controls | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 👁 region | ❌ | ✅ |
| User suspension | ❌ | ❌ | ❌ | ⚠️ hosp | ❌ | ❌ | ❌ | ❌ | ⚠️ region | ⚠️ AI | ✅ |
| Audit logs | ❌ | 👁 own | ❌ | 👁 hosp | ❌ | ❌ | ❌ | ❌ | 👁 region | 👁 AI | ✅ |

---

## 4. Patient

### 4.1 Permissions
- View and update **own** profile, medical history, emergency contacts
- Upload own medical reports
- Book / cancel / reschedule appointments
- Trigger SOS (emergency)
- Use AI symptom checker (rate-limited)
- Order pharmacy items against valid prescription
- File insurance claims for own treatment
- Grant/revoke consent for record sharing with specific doctors
- Pay via wallet (EHBGC) or card
- Rate doctors / hospitals (post-consultation only)

### 4.2 Restrictions
- ❌ Cannot view other patients' data
- ❌ Cannot modify or delete medical records (only add)
- ❌ Cannot self-prescribe
- ❌ Cannot modify own STL score
- ❌ Cannot see doctor earnings
- ❌ Cannot bypass appointment booking flow

### 4.3 Dashboard Access
- Upcoming appointments
- Medical history timeline
- Active prescriptions + reminders
- AI assistant chat
- Emergency SOS button (always visible)
- Insurance status
- Wallet balance

### 4.4 STL Rules
| STL | What changes |
|---|---|
| L0 (signup) | Can browse, can book first appointment after OTP |
| L1+ | Can upload reports, manage emergency contacts |
| L3+ | Faster appointment confirmations, priority routing |
| L5+ | Cross-border telemedicine eligible |
| L7+ | Premium AI assistant features unlocked |

### 4.5 Governance
- Patient cannot trigger more than 3 SOS in 24h without DMO review (anti-abuse)
- Patient cannot cancel >5 appointments in 7 days without STL penalty
- Patient cannot share consent with unverified (L<4) doctors

---

## 5. Doctor

### 5.1 Permissions
- View and update own professional profile (qualifications, schedule, fees)
- View **assigned** patients (active appointment OR explicit consent share)
- Conduct consultations (in-person + telemedicine)
- Issue digital prescriptions (signed + QR-coded)
- Order lab tests for assigned patients
- Refer patients to specialists
- Trigger emergency escalation
- View own earnings + STL breakdown
- Respond to patient reviews

### 5.2 Restrictions
- ❌ Cannot view non-assigned patient data (HIPAA-style)
- ❌ Cannot modify own ratings/reviews
- ❌ Cannot prescribe without active license verification
- ❌ Cannot delete consultation history (only append)
- ❌ Cannot bypass AI safety checks on prescriptions
- ❌ Cannot self-approve STL upgrade

### 5.3 Dashboard Access
- Today's appointments + queue
- Patient queue (sorted by urgency via Routing AI)
- Critical alerts (emergency cases assigned)
- AI suggestions (clinical decision support)
- STL score + breakdown + upgrade path
- Earnings + payout schedule
- Pending prescriptions to sign

### 5.4 STL Rules
| STL | What unlocks |
|---|---|
| L4 (minimum) | Can be booked for consultation |
| L5+ | Can issue prescriptions |
| L6+ | Can prescribe controlled substances (where legal) |
| L7+ | Can perform/schedule surgery |
| L8+ | Can cross-border consult |
| L9+ | Eligible for AI-Agent assistance (L9) / AI-Robot full automation (L10) |

### 5.5 Governance
- License must be CRB-verified (blockchain anchor)
- AI fraud check on every prescription before issue
- Three patient complaints in 30 days → auto DMO review + STL freeze
- Cannot consult outside specialty without secondary verification

---

## 6. Nurse

### 6.1 Permissions
- View assigned patients (within shift hospital)
- Update vitals, observations
- Administer prescribed medication (logged)
- Trigger emergency escalation
- Update bed/ICU status (if scope allows)

### 6.2 Restrictions
- ❌ Cannot prescribe
- ❌ Cannot diagnose
- ❌ Cannot discharge patients
- ❌ Cannot view patients outside assigned ward

### 6.3 Dashboard Access
- Shift roster
- Assigned patients + vitals chart
- Medication schedule
- Emergency alerts (ward-level)

### 6.4 STL Rules
| STL | What changes |
|---|---|
| L3 (minimum) | Can be assigned as ward nurse |
| L5+ | Can be ICU nurse |
| L6+ | Can be charge nurse |

---

## 7. Hospital Admin

### 7.1 Permissions
- Manage doctors + nurses + staff in own hospital
- Assign roles within hospital
- Approve/reject hospital-level shifts
- View bed/ICU/emergency status
- View hospital revenue + analytics
- Onboard new doctors (subject to PSS + CRB verification)
- Manage hospital pharmacy + lab integration
- View aggregated patient metrics (no individual PHI without DMO request)

### 7.2 Restrictions
- ❌ Cannot view individual patient PHI without DMO approval
- ❌ Cannot modify medical records
- ❌ Cannot change own hospital STL score
- ❌ Cannot suspend a Super Admin

### 7.3 Dashboard Access
- ICU occupancy, bed availability
- Emergency load
- Revenue (split by doctor / department)
- Staff activity + STL distribution
- Pharmacy inventory levels
- Hospital STL score + factors

### 7.4 STL Rules
| STL | What unlocks |
|---|---|
| L6 (minimum) | Hospital admin assignment |
| L7+ | Multi-branch admin |
| L8+ | Country-wide read access (own franchise) |

---

## 8. Pharmacy Staff

### 8.1 Permissions
- Validate digital prescriptions (QR scan)
- Fulfill orders
- Update inventory
- Process refunds (with reason logged)
- Dispatch delivery

### 8.2 Restrictions
- ❌ Cannot fulfill expired/canceled prescriptions
- ❌ Cannot dispense controlled substances without doctor STL ≥ L6
- ❌ Cannot view patient's full medical history (only the active prescription)

### 8.3 Dashboard Access
- Pending orders
- Inventory low-stock alerts
- Daily fulfillment count
- Returns queue

### 8.4 STL Rules
| STL | What changes |
|---|---|
| L3 (minimum) | Standard fulfillment |
| L5+ | Can dispense controlled substances |
| L6+ | Pharmacy supervisor authority |

---

## 9. Lab Staff

### 9.1 Permissions
- Receive test bookings
- Upload test reports (with patient + doctor notification)
- Trigger AI summary generation
- Refund failed tests

### 9.2 Restrictions
- ❌ Cannot edit reports after submission (must issue corrected version with audit link)
- ❌ Cannot view non-assigned patients
- ❌ Cannot interpret results (only deliver raw + AI summary)

### 9.3 Dashboard Access
- Pending tests
- Today's uploads
- Pending reports awaiting AI summary
- Quality flags

### 9.4 STL Rules
| STL | What changes |
|---|---|
| L3 (minimum) | Standard upload |
| L5+ | Can run sensitive tests (genetic, oncology) |

---

## 10. Ambulance Staff

### 10.1 Permissions
- Receive emergency dispatches
- Acknowledge + accept dispatch
- Update live location (auto via GPS)
- Update patient handoff status
- Trigger hospital pre-alert

### 10.2 Restrictions
- ❌ Cannot diagnose or prescribe
- ❌ Cannot decline assigned dispatch without DMO reason
- ❌ Cannot view patient PHI beyond emergency-relevant info

### 10.3 Dashboard Access
- Active dispatch
- Live route + ETA
- Hospital queue
- Today's dispatch count

### 10.4 STL Rules
| STL | What changes |
|---|---|
| L4 (minimum) | Standard emergency dispatch |
| L6+ | Critical care ambulance (ICU-on-wheels) |

---

## 11. Insurance Staff

### 11.1 Permissions
- View claims for assigned insurer
- Approve / reject claims
- Request additional documents
- Mark fraud cases (escalates to ERFIS)
- Process reimbursements

### 11.2 Restrictions
- ❌ Cannot view patient PHI beyond what's needed for the specific claim
- ❌ Cannot reject claims without reason code
- ❌ Cannot approve own family member's claims (conflict of interest)

### 11.3 Dashboard Access
- Pending claims
- Today's approvals/rejections
- Fraud-flagged claims
- Reimbursement queue

### 11.4 STL Rules
| STL | What changes |
|---|---|
| L5 (minimum) | Standard claim processing |
| L7+ | High-value claim authority (>10,000 EHBGC) |

---

## 12. Franchise Owner

### 12.1 Permissions
- View regional analytics (own region only)
- Onboard hospitals/clinics in region
- Approve regional partnerships
- View regional revenue (own + downstream)
- Set regional promotional pricing (within HQ-defined bounds)
- Access regional STL distribution
- Trigger regional emergency coordination

### 12.2 Restrictions
- ❌ Cannot view individual patient PHI
- ❌ Cannot modify commission split (HQ-locked at 85/10/5)
- ❌ Cannot suspend doctors directly (must request via DMO)
- ❌ Cannot expand outside assigned region

### 12.3 Dashboard Access
- Regional revenue + franchise breakdown
- Partner hospitals + STL metrics
- Doctor onboarding pipeline
- Emergency stats (region)
- AI usage (region)

### 12.4 STL Rules
| STL | What unlocks |
|---|---|
| L7 (minimum) | Sub-franchise (city) |
| L8+ | Master-franchise (province) |
| L9+ | Country-franchise |
| L10 | Global franchise authority |

### 12.5 Franchise Tier Mapping
| Tier | Revenue % of franchise pool | Min STL |
|---|---|---|
| Global | 40% | L9+ |
| Master | 30% | L8+ |
| Sub | 20% | L7+ |
| Agent | 10% | L6+ |

---

## 13. AI Moderator

### 13.1 Permissions
- View all AI logs across WMS
- Override AI decisions (with reason)
- Tune AI confidence thresholds (within AAMPE bounds)
- Suspend specific AI models if hallucination detected
- Approve/reject AI-flagged content
- Trigger AI retraining requests

### 13.2 Restrictions
- ❌ Cannot view patient PHI directly (only AI input/output snippets)
- ❌ Cannot disable AI safety checks
- ❌ Cannot modify governance rules (only escalate)
- ❌ Cannot self-approve permission changes

### 13.3 Dashboard Access
- AI request volume + latency
- Confidence score distribution
- Hallucination flag rate
- Escalations queue
- Model health scores

### 13.4 STL Rules
| STL | What changes |
|---|---|
| L6 (minimum) | Can review AI outputs |
| L8+ | Can suspend AI models |
| L9+ | Can adjust governance thresholds |

---

## 14. Super Admin

### 14.1 Permissions
- Full read across all data (audit-logged)
- User management at platform level
- Approve role assignments at L7+
- Override emergency dispatch
- Approve cross-border operations
- Modify governance rules (with founder co-sign)
- Manage 38-industry integration points

### 14.2 Restrictions
- ⚠️ Every action logged with permanent UATIG chain entry
- ❌ Cannot modify own audit log
- ❌ Cannot bypass founder approval for STL formula changes
- ❌ Cannot modify commission split (founder-locked)

### 14.3 Dashboard Access
- Everything (segmented by tab)
- Full audit search
- Cross-industry view
- Founder-only KPIs

### 14.4 STL Rules
| STL | What changes |
|---|---|
| L9 (minimum) | Standard super admin |
| L10 | Founder-tier (Muhammad Rafi only) |

---

## 15. Edge Cases

### 15.1 Multi-Role Users
A single user can hold multiple roles (e.g., a Doctor who is also a Patient).
**Rule:** Roles are independent contexts. Switching role = new session token with that role's STL gate.

### 15.2 Doctor + Patient Same User
- Doctor cannot consult themselves
- Doctor cannot prescribe to themselves
- Cannot view own patient record while in Doctor mode without explicit role switch

### 15.3 Franchise Owner + Hospital Admin
- Allowed if STL ≥ L7 in both roles
- Cannot self-approve own hospital onboarding (DMO must approve)

### 15.4 AI Moderator + Doctor
- Not allowed simultaneously (conflict of interest in clinical AI tuning)
- Must choose one active role per session

### 15.5 Emergency Override
- Super Admin can grant temporary L+1 elevation in true emergency
- Auto-logged + auto-expires in 60 minutes
- DMO post-event review mandatory

---

## 16. Audit & Override

### 16.1 What is Audited
- Every permission check (pass or fail)
- Every role switch
- Every STL recomputation
- Every Super Admin action
- Every AI Moderator override
- Every emergency override
- Every cross-border action

### 16.2 Audit Field Schema
```json
{
  "audit_id": "aud_xxx",
  "timestamp": "ISO 8601",
  "actor": { "user_id", "role", "stl" },
  "action": "permission.check",
  "resource": { "type", "id" },
  "result": "allowed | denied | overridden",
  "reason_codes": ["..."],
  "request_id": "req_xxx"
}
```

### 16.3 Audit Retention
- All audit logs immutable (append-only)
- Retained on UATIG chain (CRB-anchored)
- Minimum retention: 7 years (HIPAA-style)
- Patient PHI access audits: separate encrypted index, accessible only via DMO court request

---

## 📂 FILE METADATA

```yaml
filename: WMS_Roles_And_Permissions
phase: 2
version: 1.0
status: LOCKED
date_locked: 2026-05-07
roles_documented: 11
permission_matrix_resources: 15
edge_cases_covered: 5
canonical_dependencies:
  - STL formula (PSS×0.4 + CRB×0.3 + DMO×0.3)
  - 4-tier franchise (40/30/20/10)
  - 85/10/5 commission split (founder-locked)
  - PSS/CRB/DMO governance
note: Sub-roles (Doctor → GP/Specialist/Surgeon) can be added in v2 if requested.
```

---

*WMS_Roles_And_Permissions v1.0 · LOCKED 2026-05-07*
