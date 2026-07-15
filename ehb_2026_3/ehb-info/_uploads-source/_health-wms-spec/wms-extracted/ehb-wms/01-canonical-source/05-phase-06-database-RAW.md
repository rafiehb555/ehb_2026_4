# 📥 RAW FOUNDER INPUT — Phase 6: Database Architecture

> **Status:** UNTOUCHED — Founder's original wording preserved
> **Received:** 2026-05-07
> **Source:** Direct founder message
> **Output Target:** `WMS_Database_Architecture`

---

# 🚀 PHASE 6 — WMS Database Architecture

For: backend developers, database architects, API developers, AI engineers.

**Defines:** data kya hoga, kahan save hoga, kis se connected hoga, kis permission ke sath access hoga.

---

## 🧠 DATABASE KA GOLDEN RULE

Healthcare database: secure, scalable, auditable, encrypted, permission-based.

---

## 📂 FILE STRUCTURE

```
1. Database Overview
2. Core Entities
3. Relationships
4. AI Data
5. Governance Data
6. STL Data
7. Audit Logs
8. Notifications Data
9. Emergency Data
10. Security Rules
11. Backup Strategy
12. Scaling Strategy
```

---

# 🏥 SECTION 1 — DATABASE OVERVIEW

**Database Type:**
| Area | Direction |
|---|---|
| Architecture | Distributed |
| Type | Relational + AI Data |
| Scaling | Cloud Scalable |
| Security | Encrypted |
| Multi-country | Supported |

**Purpose:** Store users, appointments, reports, prescriptions, AI logs, emergencies, STL data, governance audits.

---

# 👤 SECTION 2 — USERS TABLE

| Field | Purpose |
|---|---|
| user_id | unique ID |
| full_name | name |
| email | login |
| mobile | contact |
| password_hash | security |
| role | user role |
| STL_level | trust level |
| account_status | active/suspended |
| country | localization |
| language | UI language |
| created_at | record creation |
| updated_at | updates |

**Relationships:** appointments, payments, reports, notifications, AI chats

---

# 🩺 SECTION 3 — DOCTORS TABLE

| Field | Purpose |
|---|---|
| doctor_id | unique doctor |
| user_id | linked user |
| specialization | medical field |
| hospital_id | hospital link |
| license_number | verification |
| STL_level | trust |
| verification_status | approved/pending |
| years_experience | profile |
| consultation_fee | payments |

**Relationships:** appointments, prescriptions, reports, hospitals

---

# 🏥 SECTION 4 — HOSPITALS TABLE

| Field | Purpose |
|---|---|
| hospital_id | unique ID |
| hospital_name | hospital |
| country | region |
| city | location |
| STL_level | trust |
| verification_status | governance |
| ICU_capacity | emergency |
| total_beds | operations |

**Relationships:** doctors, emergency cases, appointments, ICU records

---

# 📅 SECTION 5 — APPOINTMENTS TABLE

| Field | Purpose |
|---|---|
| appointment_id | booking |
| patient_id | user |
| doctor_id | doctor |
| hospital_id | location |
| appointment_date | schedule |
| appointment_status | pending/completed |
| payment_status | billing |
| consultation_type | online/offline |

**Relationships:** payments, notifications, telemedicine sessions

---

# 📹 SECTION 6 — TELEMEDICINE TABLES

**TABLE: TelemedicineSessions**
| Field | Purpose |
|---|---|
| session_id | session |
| appointment_id | linked booking |
| doctor_id | consultation |
| patient_id | consultation |
| session_start | timing |
| session_end | timing |
| recording_status | audit |

---

# 💊 SECTION 7 — PRESCRIPTIONS TABLE

| Field | Purpose |
|---|---|
| prescription_id | record |
| doctor_id | creator |
| patient_id | patient |
| medicines | medication |
| dosage | usage |
| notes | doctor notes |
| created_at | audit |

**Governance Rules:** immutable logs, audit tracking, prescription validation

---

# 🧪 SECTION 8 — LAB REPORTS TABLE

| Field | Purpose |
|---|---|
| report_id | report |
| patient_id | owner |
| doctor_id | requester |
| lab_id | lab |
| report_file | document |
| AI_summary | AI analysis |
| abnormal_flags | alerts |

---

# 🚑 SECTION 9 — EMERGENCY TABLES

**TABLE: EmergencyCases**
| Field | Purpose |
|---|---|
| emergency_id | case |
| patient_id | patient |
| severity_level | AI risk |
| ambulance_id | assigned |
| hospital_id | destination |
| status | active/resolved |
| emergency_time | timing |

---

# 🤖 SECTION 10 — AI SYSTEM TABLES

**TABLE: AIChats**
| Field | Purpose |
|---|---|
| ai_chat_id | interaction |
| user_id | owner |
| AI_module | AI type |
| symptoms | input |
| AI_response | output |
| confidence_score | AI certainty |
| escalation_flag | emergency |

**TABLE: AILogging**
| Field | Purpose |
|---|---|
| log_id | audit |
| AI_action | behavior |
| risk_level | safety |
| moderator_review | governance |

---

# 🛡 SECTION 11 — GOVERNANCE TABLES

**TABLE: GovernanceAudits**
| Field | Purpose |
|---|---|
| audit_id | audit |
| user_id | actor |
| action_type | operation |
| STL_check | trust |
| approval_status | approved/rejected |
| timestamp | audit time |

---

# 📊 SECTION 12 — STL TABLES

**TABLE: STLRecords**
| Field | Purpose |
|---|---|
| STL_id | trust record |
| user_id | linked user |
| STL_level | level |
| trust_score | rating |
| violations | governance |
| status | active/review |

---

# 🔔 SECTION 13 — NOTIFICATIONS TABLE

| Field | Purpose |
|---|---|
| notification_id | alert |
| user_id | receiver |
| type | SMS/email/push |
| title | message |
| status | read/unread |
| sent_time | timing |

---

# 💰 SECTION 14 — PAYMENTS TABLE

| Field | Purpose |
|---|---|
| payment_id | transaction |
| user_id | payer |
| appointment_id | service |
| amount | billing |
| payment_method | card/wallet |
| payment_status | success/pending |

---

# 🏢 SECTION 15 — FRANCHISE TABLES

**TABLE: Franchises**
| Field | Purpose |
|---|---|
| franchise_id | franchise |
| country | region |
| owner_id | manager |
| STL_level | authority |
| revenue_share | earnings |

---

# 📈 SECTION 16 — ANALYTICS TABLES

**TABLE: AnalyticsData**
| Field | Purpose |
|---|---|
| analytics_id | analytics |
| module | source |
| metric_type | KPI |
| metric_value | value |
| generated_at | timing |

---

# 🔐 SECTION 17 — SECURITY RULES

**Required:** encryption, role-based access, audit logs, immutable records, secure backups

**Access Control:**
| Role | Access |
|---|---|
| Patient | own data |
| Doctor | assigned patients |
| Admin | governed access |
| AI | limited contextual access |

---

# ☁ SECTION 18 — BACKUP STRATEGY
daily backups, regional redundancy, disaster recovery, encrypted storage

---

# 🌍 SECTION 19 — SCALING STRATEGY
multi-country support, cloud databases, distributed systems, high availability

---

## 🧠 PROFESSIONAL DATABASE RULE

Aap ko exact technical SQL likhne ki zarorat nahi.
Aap ko entities, relationships, permissions, workflows clear define karne hain.
Yehi developer ko architecture clarity deta hai.

---

## 📂 FINAL OUTPUT FILE
`WMS_Database_Architecture`

## 🎯 NEXT PHASE
`PHASE 7 — WMS_AI_System_Specifications`

---

*Saved verbatim: 2026-05-07*
