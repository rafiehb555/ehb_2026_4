# 🗄️ WMS_Database_Architecture

> **Document Type:** Phase 6 Deliverable — Database Master Specification
> **Module:** WMS — EHB 9101
> **Status:** v1.0 — LOCKED 2026-05-07
> **Audience:** Backend devs · DB architects · API devs · Security

---

## 🧠 GOLDEN RULE

Healthcare database: **secure · scalable · auditable · encrypted · permission-based**.

---

## 📋 ENTITY MAP (15 Core Entities)

| # | Entity | Owns | Sensitivity |
|---|---|---|---|
| 1 | users | Identity | High (PII) |
| 2 | patient_profiles | Medical metadata | Critical (PHI) |
| 3 | doctors | Professional records | High |
| 4 | hospitals | Facility records | Medium |
| 5 | appointments | Scheduling | High |
| 6 | consultations | Visit records | Critical (PHI) |
| 7 | prescriptions | Rx records | Critical (PHI) |
| 8 | medical_reports | Lab + diagnostics | Critical (PHI) |
| 9 | payments | Financial txns | High (PCI) |
| 10 | wallets | EHBGC balances | High |
| 11 | emergency_cases | Crisis records | Critical |
| 12 | notifications | Communication log | Medium |
| 13 | ai_logs | AI decision audit | Medium |
| 14 | stl_scores | Trust scores | Medium |
| 15 | audit_logs | UATIG entries | Critical (immutable) |

---

## 1. `users` (Master Identity)

| Field | Type | Notes |
|---|---|---|
| id | UUID v4 | PK |
| phone | string | encrypted, indexed (hashed) |
| email | string | encrypted, indexed (hashed) |
| password_hash | string | Argon2id |
| roles | array<string> | RBAC roles |
| stl_level | int (0-10) | Denormalized for speed |
| status | enum | active / suspended / deleted |
| 2fa_enabled | bool | |
| device_fingerprints | array | recent devices |
| created_at | timestamp | |
| updated_at | timestamp | |

**Relationships:** 1:1 with patient_profiles / doctors (depending on roles); 1:N with audit_logs.

**Permissions:** Self read/update; Super Admin full; Hospital Admin partial.

**Audit:** Every change logged.

---

## 2. `patient_profiles`

| Field | Type | Notes |
|---|---|---|
| user_id | UUID | FK → users |
| dob | date | encrypted |
| gender | enum | |
| blood_group | enum | |
| allergies | array | encrypted |
| chronic_conditions | array | encrypted |
| family_history | text | encrypted |
| emergency_contacts | array<obj> | encrypted |
| consent_log | array<obj> | who can see what |

**Permissions:** Owner full; Doctor read with active appointment OR consent.

**Encryption:** Column-level AES-256.

---

## 3. `doctors`

| Field | Type | Notes |
|---|---|---|
| user_id | UUID | FK |
| license_number | string | encrypted, CRB-anchored |
| qualifications | array<obj> | |
| specialties | array<string> | |
| affiliations | array<UUID> | hospital IDs |
| schedule_id | UUID | FK |
| stl_breakdown | obj | PSS/CRB/DMO scores |
| verified_at | timestamp | |
| status | enum | active / suspended / pending |

**Permissions:** Owner full; Hospital Admin manages affiliations; public read of profile.

---

## 4. `hospitals`

| Field | Type |
|---|---|
| id | UUID |
| name | string |
| license_number | string (CRB-anchored) |
| address | obj |
| location | geopoint (indexed) |
| departments | array |
| bed_capacity | obj (general/icu/isolation) |
| franchise_id | UUID | FK |
| stl_level | int |
| activated_at | timestamp |

**Permissions:** Hospital Admin (own); Franchise Owner (regional read); public read of basic info.

---

## 5. `appointments`

| Field | Type |
|---|---|
| id | UUID |
| patient_id | UUID |
| doctor_id | UUID |
| hospital_id | UUID (nullable) |
| slot_start | timestamp |
| duration_minutes | int |
| mode | enum (in_person / video) |
| status | enum (booked / confirmed / completed / cancelled / no_show) |
| symptoms | text (encrypted) |
| ai_routing_used | bool |
| payment_id | UUID |

**Indexes:** (doctor_id, slot_start), (patient_id, status), (hospital_id, slot_start)

**Permissions:** Patient (own); Doctor (assigned); Hospital Admin (hospital).

---

## 6. `consultations`

| Field | Type |
|---|---|
| id | UUID |
| appointment_id | UUID |
| started_at | timestamp |
| ended_at | timestamp |
| notes | text (encrypted) |
| diagnosis_codes | array (ICD-10) |
| recordings_id | UUID (nullable) |
| ai_suggestions_used | array |
| consent_recording | bool |

**Permissions:** Patient + Doctor; Super Admin audit only.

---

## 7. `prescriptions`

| Field | Type |
|---|---|
| id | UUID |
| consultation_id | UUID |
| doctor_id | UUID |
| patient_id | UUID |
| medications | array<obj> |
| signed_at | timestamp |
| signature_method | enum (pin / biometric) |
| qr_code_data | string |
| valid_until | timestamp |
| ai_safety_flags | array |
| crb_hash | string (chain anchor) |

**Immutability:** Prescriptions cannot be edited (only superseded with linked corrections).

---

## 8. `medical_reports`

| Field | Type |
|---|---|
| id | UUID |
| patient_id | UUID |
| type | enum (lab / imaging / consultation / discharge) |
| issued_by | UUID (doctor or lab) |
| file_url | string (encrypted, presigned) |
| ai_summary | text (nullable) |
| ai_summary_confidence | float |
| issued_at | timestamp |

**Storage:** Object store (S3-equivalent), encrypted, accessed via presigned URL (15-min expiry).

**Permissions:** Patient (own); Doctor with consent; Lab (own uploads).

---

## 9. `payments`

| Field | Type |
|---|---|
| id | UUID |
| amount | decimal |
| currency | string (PKR / USD / EHBGC) |
| method | enum (card / wallet / bank) |
| status | enum (pending / succeeded / failed / refunded) |
| purpose | enum (consultation / pharmacy / lab / ambulance / insurance) |
| linked_id | UUID (polymorphic) |
| split_summary | obj (provider/hq/franchise) |
| processed_at | timestamp |

**Compliance:** PCI-DSS for cards; on-chain hash for EHBGC.

---

## 10. `wallets`

| Field | Type |
|---|---|
| user_id | UUID |
| ehbgc_balance | decimal |
| ehbgx_balance | decimal |
| pending_balance | decimal |
| frozen_balance | decimal |
| chain_address | string |
| last_synced | timestamp |

**Sync:** With BSC chain every 5 min; canonical source = chain.

---

## 11. `emergency_cases`

| Field | Type |
|---|---|
| id | UUID |
| patient_id | UUID |
| triggered_by | enum (patient / ai / contact) |
| triggered_at | timestamp |
| location | geopoint |
| type | string |
| severity_score | float |
| ambulance_id | UUID (nullable) |
| hospital_id | UUID (nullable) |
| status | enum (active / arrived / closed) |
| audit_chain | array (full event timeline) |

**Priority:** Always written first to dedicated emergency cluster.

---

## 12. `notifications`

| Field | Type |
|---|---|
| id | UUID |
| user_id | UUID |
| channel | enum (sms / push / email / whatsapp / in_app) |
| template_id | string |
| payload | obj (no PHI in plain) |
| status | enum (queued / sent / delivered / failed / read) |
| sent_at | timestamp |

**Retention:** 90 days hot; archived after.

---

## 13. `ai_logs`

| Field | Type |
|---|---|
| id | UUID |
| user_id | UUID |
| model | string |
| model_version | string |
| input_hash | string (PHI-free hash) |
| input_redacted | text (PHI removed) |
| output | text |
| confidence | float |
| escalated | bool |
| moderation_flags | array |
| created_at | timestamp |

**Retention:** 1 year; queryable by AI Moderator.

---

## 14. `stl_scores`

| Field | Type |
|---|---|
| user_id | UUID |
| current_level | int (0-10) |
| raw_score | float |
| pss_score | float |
| crb_score | float |
| dmo_score | float |
| weakest_link | enum |
| recalculated_at | timestamp |
| history_id | UUID |

**Formula enforced server-side:** `STL = MIN-chain(PSS×0.4 + CRB×0.3 + DMO×0.3)`.

---

## 15. `audit_logs` (UATIG)

| Field | Type |
|---|---|
| id | UUID |
| timestamp | timestamp (immutable) |
| actor | obj (user_id, role, stl) |
| action | string (dot.notation) |
| resource | obj (type, id) |
| result | enum (allowed / denied / overridden) |
| reason_codes | array |
| request_id | string |
| ip_address | string |
| device | string |

**Properties:** Append-only, chain-anchored (CRB), partition by month, retain 7 years minimum.

---

## RELATIONSHIPS DIAGRAM

```
users ──┬── patient_profiles
        ├── doctors ──── doctor_qualifications
        │       └────── doctor_affiliations ─── hospitals
        └── wallets

appointments ──── consultations ──── prescriptions
       │              │
       ▼              ▼
   doctors        medical_reports

emergency_cases ──── ambulance_dispatches

payments ──── revenue_splits

audit_logs (logs everything)
ai_logs (logs AI calls)
stl_scores (refs users)
```

---

## DATABASE CHOICES

| Need | Tech |
|---|---|
| Primary OLTP | MongoDB (port 27017) — flexible schema for healthcare |
| Cache | Redis (port 6379) — sessions, hot reads |
| Analytics | OLAP DB (e.g., ClickHouse) — read replica from primary |
| AI logs | Time-series DB (e.g., TimescaleDB) — high write volume |
| Object storage | S3-compatible — files, images, recordings |
| Search | Elasticsearch / OpenSearch — full-text on doctors, hospitals |
| Audit chain | CRB blockchain (BSC → Mosaic → Polkadot) |

---

## SECURITY CONTROLS

| Control | Implementation |
|---|---|
| Encryption at rest | AES-256, column-level for PHI/PII |
| Encryption in transit | TLS 1.3 |
| Key management | HashiCorp Vault / cloud KMS |
| Access control | Row-level security via app layer |
| PHI redaction | In logs, in error messages, in AI inputs |
| Backup encryption | Per-backup encryption keys |
| Geo-replication | Multi-region active-passive |

---

## AUDIT RULES

- **Every read** of PHI logged (actor, time, reason)
- **Every write** to medical record logged + chain-anchored
- **Every override** by Super Admin/AI Moderator triple-logged
- **Every cross-border** access logged with jurisdictional flag

---

## STATUS LOGIC (Common patterns)

| Entity | Status Flow |
|---|---|
| Appointment | booked → confirmed → completed / cancelled / no_show |
| Prescription | draft → signed → filled → completed |
| Payment | pending → succeeded / failed → refunded |
| Emergency | active → arrived → closed |
| Doctor | pending → verified → active / suspended |
| Hospital | applied → reviewing → activated / rejected |

---

## 📂 FILE METADATA

```yaml
filename: WMS_Database_Architecture
phase: 6
version: 1.0
status: LOCKED
date_locked: 2026-05-07
entities_documented: 15
encryption: AES-256 (rest), TLS 1.3 (transit)
audit: UATIG immutable + CRB-anchored
note: Detailed schema can be exported as SQL DDL on request.
```

---

*WMS_Database_Architecture v1.0 · LOCKED 2026-05-07*
