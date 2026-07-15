# 🚀 WMS_API_Architecture

> **Document Type:** Phase 9 Deliverable — Enterprise API Architecture Specification
> **Module:** WMS (World Medical Services) — EHB Industry Code 9101
> **Microservice Port:** 9101
> **Status:** v1.0 — LOCKED 2026-05-07
> **Owner:** Muhammad Rafi (Founder) + Claude pair
> **Audience:** Backend devs · Frontend devs · Mobile devs · Integration engineers · DevOps
> **Pre-requisite Phases:** 1–8 (Vision, Roles, Flows, Modules, Screens, DB, AI, Governance) — all ✅
> **Next Phase:** 10 — Security & Compliance

---

## 📋 TABLE OF CONTENTS

1. [API Overview & Principles](#1-api-overview--principles)
2. [API Architecture (Layers + Flow)](#2-api-architecture)
3. [Authentication APIs](#3-authentication-apis)
4. [Patient APIs](#4-patient-apis)
5. [Doctor APIs](#5-doctor-apis)
6. [Appointment APIs](#6-appointment-apis)
7. [Telemedicine APIs](#7-telemedicine-apis)
8. [AI APIs](#8-ai-apis)
9. [Emergency APIs](#9-emergency-apis)
10. [Pharmacy APIs](#10-pharmacy-apis)
11. [Lab APIs](#11-lab-apis)
12. [Insurance APIs](#12-insurance-apis)
13. [Payment APIs](#13-payment-apis)
14. [Notification APIs](#14-notification-apis)
15. [Governance APIs](#15-governance-apis)
16. [STL APIs](#16-stl-apis)
17. [Audit APIs](#17-audit-apis)
18. [External Integrations](#18-external-integrations)
19. [API Security](#19-api-security)
20. [API Scaling](#20-api-scaling)
21. [Cross-Reference Tables](#21-cross-reference-tables)
22. [Open Questions](#22-open-questions)

---

## 🧠 GOLDEN RULE

> Healthcare APIs must be: **Secure · Scalable · Version-controlled · Permission-based · Auditable**

Every WMS API endpoint must pass through 7 layers before responding:
**Token → Role → STL → Governance → Service → AI (if applicable) → Audit**

---

## 1. API Overview & Principles

### 1.1 Purpose
WMS APIs connect the following systems across the EHB ecosystem:

| Consumer | What it accesses |
|---|---|
| Patient mobile app | Profile, appointments, AI assistant, reports, emergency |
| Doctor mobile/web app | Patient queue, consultations, prescriptions |
| Hospital admin panel | Beds, doctors, ICU, analytics |
| Super admin panel | Governance, AI monitoring, STL controls |
| Franchise dashboard | Revenue split, performance, STL impact |
| AI engines | Symptom, Emergency, Routing, Report, Fraud |
| External systems | Insurance, payment gateways, SMS, video, maps |

### 1.2 API Categories

| Category | Base Path | Purpose | Examples |
|---|---|---|---|
| Internal | `/api/v1/internal/` | Service-to-service inside EHB | STL score lookup, CRB write |
| Public | `/api/v1/` | App-facing (auth required) | Patient profile, appointments |
| AI | `/api/v1/ai/` | AI engine communication | Symptom analysis, routing |
| Real-time | WebSocket `/ws/` | Live updates | Emergency, video, tracking |
| External | `/api/v1/integrations/` | Third-party callbacks | Payment webhook, SMS delivery |
| Webhook | `/webhooks/` | Inbound events | Insurance approval, lab results |

### 1.3 Universal API Conventions

| Aspect | Standard |
|---|---|
| Protocol | HTTPS only (TLS 1.3) |
| Format | JSON (request + response) |
| Date format | ISO 8601 (UTC) — `2026-05-07T10:30:00Z` |
| IDs | UUID v4 — `550e8400-e29b-41d4-a716-446655440000` |
| Pagination | `?page=1&limit=20` (max 100) |
| Versioning | URL-based — `/api/v1/`, `/api/v2/` |
| Auth header | `Authorization: Bearer <JWT>` |
| Response wrapper | `{ success, data, error, meta }` |
| Error format | `{ code, message, field?, hint? }` |
| Locale | `Accept-Language: en` / `ur` / `ar` |

### 1.4 Standard Response Envelope

**Success:**
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "request_id": "req_abc123",
    "timestamp": "2026-05-07T10:30:00Z",
    "stl_level": 7,
    "governance_check": "passed"
  }
}
```

**Error:**
```json
{
  "success": false,
  "error": {
    "code": "STL_INSUFFICIENT",
    "message": "Required STL L7+ for this action",
    "field": null,
    "hint": "Complete CRB verification to upgrade STL"
  },
  "meta": {
    "request_id": "req_abc123",
    "timestamp": "2026-05-07T10:30:00Z"
  }
}
```

---

## 2. API Architecture

### 2.1 Master Request Flow

```
┌─────────────────────────────────────────┐
│  Mobile App / Web App / Hospital Panel  │
└──────────────────┬──────────────────────┘
                   │ HTTPS + JWT
                   ▼
         ┌──────────────────┐
         │   API GATEWAY    │  ← Rate limit, routing, version
         └────────┬─────────┘
                  │
                  ▼
         ┌──────────────────┐
         │   AUTH LAYER     │  ← JWT verify, OTP, 2FA, device
         └────────┬─────────┘
                  │
                  ▼
         ┌──────────────────┐
         │  GOVERNANCE      │  ← Role check, STL gate, ABAC
         │  VALIDATION      │     EGCF + AAMPE + SITES
         └────────┬─────────┘
                  │
                  ▼
         ┌──────────────────┐
         │  MICROSERVICE    │  ← Business logic execution
         │  (WMS:9101)      │
         └────────┬─────────┘
                  │
        ┌─────────┼─────────┐
        ▼         ▼         ▼
    ┌────────┐ ┌──────┐ ┌────────┐
    │ MongoDB│ │  AI  │ │  CRB   │
    │ :27017 │ │:8080 │ │ Chain  │
    └────────┘ └──────┘ └────────┘
                  │
                  ▼
         ┌──────────────────┐
         │   AUDIT LAYER    │  ← UATIG log write
         └────────┬─────────┘
                  │
                  ▼
         ┌──────────────────┐
         │    RESPONSE      │  ← Standard envelope returned
         └──────────────────┘
```

### 2.2 API Layers — Detailed

| Layer | Component | Responsibility | Failure Action |
|---|---|---|---|
| 1. Gateway | Kong / AWS API Gateway | Rate limit, routing, version, IP block | 429 / 403 |
| 2. Auth | JWT service + Redis sessions | Token verify, OTP check, 2FA, device fingerprint | 401 |
| 3. Governance | EGCF + AAMPE + SITES | Role match, STL gate, context (ABAC) check | 403 |
| 4. Service | WMS microservice (port 9101) | Business logic, DB ops, AI calls | 500 / 422 |
| 5. AI | AI gateway (port 8080) | Routes to Symptom/Emergency/Routing/Report/Fraud | Fallback to manual |
| 6. Data | MongoDB / CRB blockchain | Read/write with audit hooks | Retry → 503 |
| 7. Audit | UATIG logger | Write request + response + actor + STL to log chain | Async (non-blocking) |

### 2.3 Microservice Boundaries

| Service | Port | Owns |
|---|---|---|
| WMS Core | 9101 | Patients, doctors, appointments, hospitals |
| AI Engine | 8080 | All AI inference |
| Auth Service | 5000 | JWT, OTP, sessions |
| Wallet Service | (shared) | EHBGC/EHBGX transactions |
| CRB Chain | (BSC RPC) | Verification records |
| STL Service | (shared) | Score calculation + lookup |
| Notification | (shared) | SMS, push, email, WhatsApp |

---

## 3. Authentication APIs

### 3.1 Endpoints

| Method | Endpoint | Purpose | STL Required |
|---|---|---|---|
| POST | `/api/v1/auth/signup` | New user registration | None (creates L0) |
| POST | `/api/v1/auth/login` | Email/phone + password | None |
| POST | `/api/v1/auth/otp/send` | Send OTP to phone/email | None |
| POST | `/api/v1/auth/otp/verify` | Verify OTP code | None |
| POST | `/api/v1/auth/2fa/enable` | Enable 2FA (TOTP) | L1+ |
| POST | `/api/v1/auth/token/refresh` | Refresh JWT | Valid refresh token |
| POST | `/api/v1/auth/logout` | Invalidate session | Valid token |
| POST | `/api/v1/auth/password/reset` | Request password reset | None |

### 3.2 Sample — Login

**Request:**
```json
POST /api/v1/auth/login
{
  "identifier": "patient@example.com",
  "password": "SecurePass123!",
  "device_fingerprint": "fp_abc123",
  "role_hint": "patient"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user_id": "usr_550e8400",
    "role": "patient",
    "stl_level": 3,
    "access_token": "eyJhbGc...",
    "refresh_token": "rt_xyz789",
    "expires_in": 3600,
    "requires_2fa": false
  }
}
```

### 3.3 Security Rules

- **JWT lifetime:** 1 hour (access), 30 days (refresh)
- **OTP:** 6 digits, 5-minute expiry, max 3 attempts
- **2FA:** Mandatory for Doctor, Hospital Admin, Super Admin
- **Device tracking:** Each new device → email alert + 2FA challenge
- **Brute force:** 5 failed logins → 15-min lockout

---

## 4. Patient APIs

### 4.1 Endpoints

| Method | Endpoint | Purpose | Role | STL |
|---|---|---|---|---|
| GET | `/api/v1/patients/me` | Own profile | Patient | L0+ |
| PATCH | `/api/v1/patients/me` | Update profile | Patient | L1+ |
| GET | `/api/v1/patients/me/history` | Medical history | Patient | L1+ |
| GET | `/api/v1/patients/{id}` | Patient details | Doctor (assigned) | L4+ |
| POST | `/api/v1/patients/me/reports` | Upload report | Patient | L1+ |
| GET | `/api/v1/patients/me/reports` | List reports | Patient | L1+ |
| GET | `/api/v1/patients/me/reports/{id}` | Download report | Patient | L1+ |
| POST | `/api/v1/patients/me/emergency-contacts` | Add contact | Patient | L1+ |
| GET | `/api/v1/patients/me/emergency-contacts` | List contacts | Patient | L1+ |

### 4.2 Sample — Upload Report

**Request:**
```json
POST /api/v1/patients/me/reports
Content-Type: multipart/form-data

{
  "file": <binary>,
  "type": "lab_report",
  "title": "Blood Test - May 2026",
  "lab_id": "lab_xyz",
  "consent_share_with_doctors": ["doc_123"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "report_id": "rpt_abc123",
    "url": "https://wms.ehb.com/reports/rpt_abc123",
    "uploaded_at": "2026-05-07T10:30:00Z",
    "ai_summary_status": "queued"
  }
}
```

### 4.3 Access Rules
- **Patient:** Only own data (`user_id` from JWT must match)
- **Doctor:** Only patients with active appointment OR explicit consent share
- **Hospital Admin:** Only patients in their hospital
- **Super Admin:** Read-only audit access (logged + flagged)

---

## 5. Doctor APIs

### 5.1 Endpoints

| Method | Endpoint | Purpose | Role | STL |
|---|---|---|---|---|
| GET | `/api/v1/doctors/me` | Own profile | Doctor | L4+ |
| PATCH | `/api/v1/doctors/me` | Update profile | Doctor | L4+ |
| GET | `/api/v1/doctors/{id}` | Public profile | Anyone | L0+ |
| GET | `/api/v1/doctors/me/schedule` | Availability | Doctor | L4+ |
| POST | `/api/v1/doctors/me/schedule` | Set availability | Doctor | L4+ |
| GET | `/api/v1/doctors/me/queue` | Patient queue | Doctor | L4+ |
| POST | `/api/v1/doctors/me/consultations` | Start session | Doctor | L4+ |
| POST | `/api/v1/doctors/me/prescriptions` | Issue prescription | Doctor | L5+ |
| GET | `/api/v1/doctors/search?specialty=...` | Find doctor | Patient | L0+ |

### 5.2 Governance Rules
- **Verified only:** Doctor must have CRB verification record (license + ID)
- **STL gate:** Prescriptions require **L5+ minimum**; Surgery scheduling **L7+**
- **PSS check:** Personal Security clearance must be active
- **Restriction:** Doctor cannot modify own ratings/reviews

### 5.3 Sample — Issue Prescription

**Request:**
```json
POST /api/v1/doctors/me/prescriptions
{
  "patient_id": "pat_123",
  "consultation_id": "cons_456",
  "medications": [
    {
      "name": "Amoxicillin 500mg",
      "dosage": "1 cap × 3 daily",
      "duration_days": 7,
      "instructions": "After meals"
    }
  ],
  "diagnosis_code": "J03.9",
  "notes": "Bacterial throat infection",
  "ai_safety_check": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "prescription_id": "rx_789",
    "qr_code_url": "https://wms.ehb.com/rx/rx_789/qr",
    "valid_until": "2026-08-07T00:00:00Z",
    "ai_safety_flags": [],
    "audit_id": "aud_999"
  }
}
```

---

## 6. Appointment APIs

### 6.1 Endpoints

| Method | Endpoint | Purpose | Role |
|---|---|---|---|
| POST | `/api/v1/appointments` | Book new | Patient |
| GET | `/api/v1/appointments/{id}` | View details | Patient/Doctor |
| PATCH | `/api/v1/appointments/{id}` | Update | Patient/Doctor |
| DELETE | `/api/v1/appointments/{id}` | Cancel | Patient/Doctor |
| POST | `/api/v1/appointments/{id}/reschedule` | Move to new slot | Patient |
| GET | `/api/v1/appointments/availability?doctor_id=...&date=...` | Open slots | Patient |
| GET | `/api/v1/appointments/me` | My appointments | Patient/Doctor |

### 6.2 AI-Augmented Booking

When patient hits `/api/v1/appointments` with symptoms, the **Routing AI** can suggest:
- Best matching specialist (by symptom + STL of doctor + proximity)
- Urgency tier (emergency / urgent / routine)
- Telemedicine vs in-person recommendation

**Sample:**
```json
POST /api/v1/appointments
{
  "patient_id": "pat_123",
  "symptoms": ["chest pain", "shortness of breath"],
  "preferred_mode": "any",
  "preferred_date": "2026-05-08",
  "ai_routing": true
}
```

**Response (with AI routing):**
```json
{
  "success": true,
  "data": {
    "appointment_id": "apt_111",
    "ai_recommendation": {
      "urgency": "URGENT",
      "suggested_specialty": "cardiology",
      "doctor_id": "doc_555",
      "doctor_stl": 8,
      "mode": "in_person",
      "reason": "Cardiac symptoms — in-person ECG required",
      "confidence": 0.87
    },
    "slot": "2026-05-08T09:00:00Z",
    "status": "confirmed"
  }
}
```

---

## 7. Telemedicine APIs

### 7.1 Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/telemedicine/sessions` | Create session |
| GET | `/api/v1/telemedicine/sessions/{id}` | Session details |
| POST | `/api/v1/telemedicine/sessions/{id}/join` | Generate join token |
| POST | `/api/v1/telemedicine/sessions/{id}/end` | End session |
| POST | `/api/v1/telemedicine/sessions/{id}/messages` | Send chat |
| GET | `/api/v1/telemedicine/sessions/{id}/messages` | Get chat history |
| POST | `/api/v1/telemedicine/sessions/{id}/files` | Upload file in session |
| GET | `/api/v1/telemedicine/sessions/{id}/recording` | Get recording (audit only) |

### 7.2 WebSocket Channels
- `wss://wms.ehb.com/ws/session/{session_id}` — Real-time signaling
- Events: `peer_joined`, `peer_left`, `message`, `file_shared`, `ai_alert`

### 7.3 Security
- **End-to-end encryption** for video (WebRTC SRTP)
- **Consent required** before recording starts (explicit patient + doctor confirm)
- **Recordings encrypted at rest** (AES-256), key in HSM
- **Recording access:** Only Super Admin + UATIG audit (with reason logged)

---

## 8. AI APIs

### 8.1 Endpoints

| Method | Endpoint | Purpose | Confidence Threshold |
|---|---|---|---|
| POST | `/api/v1/ai/symptom/analyze` | Symptom → possible conditions | 0.70 |
| POST | `/api/v1/ai/emergency/detect` | Detect critical signals | 0.85 (auto-escalate) |
| POST | `/api/v1/ai/routing/suggest` | Match patient → specialist | 0.65 |
| POST | `/api/v1/ai/report/summarize` | Lab/medical report → plain summary | 0.75 |
| POST | `/api/v1/ai/fraud/check` | Detect fake claim/prescription | 0.80 |
| GET | `/api/v1/ai/logs/{request_id}` | Retrieve AI decision log | Admin only |

### 8.2 AI Governance (per AAMPE)

**Every AI response MUST include:**
```json
{
  "success": true,
  "data": {
    "result": { ... },
    "ai_metadata": {
      "model": "wms-symptom-v2.3",
      "confidence": 0.82,
      "moderation_status": "passed",
      "escalation_required": false,
      "human_review_recommended": false,
      "log_id": "ailog_abc123"
    }
  }
}
```

**Auto-escalation rules:**
- Emergency AI confidence ≥ 0.85 → auto-trigger SOS + ambulance dispatch
- Symptom AI confidence < 0.70 → mark "human review recommended"
- Fraud AI confidence ≥ 0.80 → freeze transaction + notify Super Admin

### 8.3 Sample — Symptom Analysis

**Request:**
```json
POST /api/v1/ai/symptom/analyze
{
  "patient_id": "pat_123",
  "symptoms": ["fever", "sore throat", "cough"],
  "duration_days": 3,
  "patient_age": 28,
  "patient_history": ["asthma"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "result": {
      "possible_conditions": [
        { "name": "Viral pharyngitis", "probability": 0.65 },
        { "name": "Strep throat", "probability": 0.22 },
        { "name": "COVID-19", "probability": 0.13 }
      ],
      "recommended_action": "Schedule consultation within 48 hours",
      "red_flags": [],
      "specialty_match": "general_practitioner"
    },
    "ai_metadata": {
      "model": "wms-symptom-v2.3",
      "confidence": 0.78,
      "moderation_status": "passed",
      "escalation_required": false,
      "log_id": "ailog_xyz"
    }
  }
}
```

---

## 9. Emergency APIs

### 9.1 Endpoints

| Method | Endpoint | Purpose | Priority |
|---|---|---|---|
| POST | `/api/v1/emergency/sos` | Trigger SOS | **P0 — instant** |
| POST | `/api/v1/emergency/ambulance/request` | Request ambulance | P0 |
| GET | `/api/v1/emergency/ambulance/{id}/track` | Live location | P0 |
| GET | `/api/v1/emergency/hospitals/nearby?lat=&lng=` | Routing | P0 |
| POST | `/api/v1/emergency/hospital/{id}/alert` | Pre-arrival notify | P0 |
| GET | `/api/v1/emergency/cases/{id}` | Case details | P1 |
| WSS | `/ws/emergency/{case_id}` | Live updates | P0 |

### 9.2 Priority & SLA

| Priority | Max Response Time | Failover |
|---|---|---|
| P0 (Emergency) | < 200ms | Multi-region active-active |
| P1 (Urgent) | < 500ms | Multi-region failover |
| P2 (Standard) | < 1s | Single-region with retry |

### 9.3 Sample — SOS Trigger

**Request:**
```json
POST /api/v1/emergency/sos
{
  "patient_id": "pat_123",
  "location": { "lat": 33.6844, "lng": 73.0479 },
  "type": "cardiac_emergency",
  "voice_note_url": "https://...",
  "triggered_by": "patient"
}
```

**Response (must return in <200ms):**
```json
{
  "success": true,
  "data": {
    "case_id": "emc_999",
    "ambulance_eta_minutes": 7,
    "ambulance_id": "amb_42",
    "nearest_hospital": {
      "id": "hosp_islamabad_01",
      "name": "EHB-Verified Cardiac Center",
      "distance_km": 3.2,
      "stl_level": 9
    },
    "emergency_contacts_notified": 2,
    "live_tracking_url": "wss://wms.ehb.com/ws/emergency/emc_999"
  }
}
```

---

## 10. Pharmacy APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/pharmacy/medicines/search?q=...` | Search inventory |
| POST | `/api/v1/pharmacy/prescriptions/{id}/validate` | Validate Rx (AI check) |
| POST | `/api/v1/pharmacy/orders` | Place order |
| GET | `/api/v1/pharmacy/orders/{id}` | Order status |
| GET | `/api/v1/pharmacy/orders/{id}/track` | Live delivery tracking |
| POST | `/api/v1/pharmacy/orders/{id}/cancel` | Cancel order |

**Validation:** Every prescription validated against AI fraud check + doctor STL check before fulfillment.

---

## 11. Lab APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/labs/tests/book` | Book test |
| GET | `/api/v1/labs/tests/{id}` | Test status |
| POST | `/api/v1/labs/reports` | Lab uploads result |
| GET | `/api/v1/labs/reports/{id}` | Patient retrieves |
| POST | `/api/v1/labs/reports/{id}/ai-summary` | AI plain-language summary |

---

## 12. Insurance APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/insurance/policies/me` | My policies |
| POST | `/api/v1/insurance/claims` | File claim |
| GET | `/api/v1/insurance/claims/{id}` | Claim status |
| POST | `/api/v1/insurance/claims/{id}/documents` | Upload supporting docs |
| WEBHOOK | `/webhooks/insurance/{provider_id}` | Provider callback |

---

## 13. Payment APIs

### 13.1 Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/payments/intent` | Create payment intent |
| POST | `/api/v1/payments/{id}/confirm` | Confirm payment |
| GET | `/api/v1/payments/{id}` | Payment status |
| POST | `/api/v1/payments/{id}/refund` | Refund (admin) |
| GET | `/api/v1/wallet/me` | Wallet balance (EHBGC + EHBGX) |
| POST | `/api/v1/wallet/transfer` | Wallet → wallet |
| POST | `/api/v1/payments/split/calculate` | Preview split |

### 13.2 Revenue Split (Canonical)

Every successful WMS payment auto-splits per **85/10/5 commission engine**:

```
Total Payment: 100 EHBGC
├── Provider (Doctor/Hospital): 85 EHBGC
├── EHB HQ: 10 EHBGC
└── Franchise chain: 5 EHBGC
    ├── Global: 40% × 5 = 2.0 EHBGC
    ├── Master: 30% × 5 = 1.5 EHBGC
    ├── Sub:    20% × 5 = 1.0 EHBGC
    └── Agent:  10% × 5 = 0.5 EHBGC
```

**Pakistan exception:** No Country Franchise → those 2.0 EHBGC roll up to HQ → effective HQ take = 12 EHBGC (10 + 2). Note: prior canonical mentions "HQ effective take = 6.5%" — **flagged for verification**, see section 22.

### 13.3 Sample — Payment Intent

**Request:**
```json
POST /api/v1/payments/intent
{
  "amount": 5000,
  "currency": "PKR",
  "purpose": "consultation",
  "consultation_id": "cons_456",
  "doctor_id": "doc_555",
  "patient_id": "pat_123",
  "method": "wallet"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "payment_id": "pay_777",
    "amount": 5000,
    "split_preview": {
      "provider": 4250,
      "hq": 500,
      "franchise_chain": 250
    },
    "expires_in": 600
  }
}
```

---

## 14. Notification APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/notifications/send` | Send (internal) |
| GET | `/api/v1/notifications/me` | My notifications |
| PATCH | `/api/v1/notifications/{id}/read` | Mark read |
| POST | `/api/v1/notifications/preferences` | Set channels |
| WEBHOOK | `/webhooks/sms/delivery` | SMS provider callback |
| WEBHOOK | `/webhooks/whatsapp/status` | WhatsApp delivery |

**Channels:** SMS, Push, Email, WhatsApp, In-app
**Triggers:** Appointment confirmation, prescription ready, lab result, emergency, payment received, STL upgrade

---

## 15. Governance APIs

### 15.1 Endpoints

| Method | Endpoint | Purpose | Owner |
|---|---|---|---|
| GET | `/api/v1/governance/permissions/{user_id}` | Resolved permissions | EGCF |
| POST | `/api/v1/governance/check` | Inline permission check | EGCF |
| POST | `/api/v1/governance/ai/permission` | AI action approval | AAMPE |
| POST | `/api/v1/governance/fraud/report` | Report fraud case | ERFIS |
| GET | `/api/v1/governance/fraud/cases` | Active fraud cases | ERFIS |
| POST | `/api/v1/governance/sites/score` | Trust economy score | SITES |

### 15.2 Permission Check Sample

**Request:**
```json
POST /api/v1/governance/check
{
  "user_id": "doc_555",
  "action": "issue_prescription",
  "resource": { "type": "patient", "id": "pat_123" },
  "context": { "location": "PK", "time": "2026-05-07T10:30:00Z" }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "allowed": true,
    "reasons": ["role:doctor", "stl:8>=5", "verified:true", "patient_assigned:true"],
    "audit_logged": true
  }
}
```

---

## 16. STL APIs

### 16.1 Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/stl/{user_id}` | Current STL score + breakdown |
| POST | `/api/v1/stl/{user_id}/recalculate` | Force recompute |
| POST | `/api/v1/stl/{user_id}/upgrade-request` | User requests upgrade |
| POST | `/api/v1/stl/validate` | Validate STL for action |
| GET | `/api/v1/stl/{user_id}/history` | Score change log |

### 16.2 STL Score Response (Canonical Formula)

**Formula:** `STL = MIN-chain(PSS×0.4 + CRB×0.3 + DMO×0.3)`

```json
{
  "success": true,
  "data": {
    "user_id": "doc_555",
    "stl_level": 7,
    "raw_score": 72.5,
    "breakdown": {
      "pss": { "score": 80, "weight": 0.4, "contribution": 32 },
      "crb": { "score": 75, "weight": 0.3, "contribution": 22.5 },
      "dmo": { "score": 60, "weight": 0.3, "contribution": 18 }
    },
    "min_chain_applied": true,
    "weakest_link": "dmo",
    "upgrade_path": [
      "Complete 5 more verified consultations to raise DMO score",
      "Pass quarterly DMO review"
    ]
  }
}
```

---

## 17. Audit APIs

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/api/v1/audit/log` | Write audit entry (internal) | Service-to-service |
| GET | `/api/v1/audit/logs?actor=&action=&from=&to=` | Query logs | Super Admin / UATIG |
| GET | `/api/v1/audit/ai-logs?model=&request_id=` | AI decision logs | Super Admin / UATIG |
| GET | `/api/v1/audit/emergency-cases?from=&to=` | Emergency audit | Super Admin |
| POST | `/api/v1/audit/export` | Export audit (compliance) | Super Admin |

**Audit Entry Schema:**
```json
{
  "audit_id": "aud_999",
  "timestamp": "2026-05-07T10:30:00Z",
  "actor": { "user_id": "doc_555", "role": "doctor", "stl": 7 },
  "action": "prescription.issue",
  "resource": { "type": "prescription", "id": "rx_789" },
  "result": "success",
  "request_id": "req_abc123",
  "ip_address": "203.0.113.42",
  "device": "fp_abc123",
  "governance_check": "passed"
}
```

---

## 18. External Integrations

| Integration | Purpose | Provider Examples | Auth Method |
|---|---|---|---|
| Maps | Hospital locator, ambulance routing | Google Maps, Mapbox | API key |
| Video | Telemedicine calls | Daily.co, Twilio Video, Agora | JWT-based |
| Insurance | Claim processing | Local insurers | OAuth 2.0 |
| Payment | Card/bank/wallet | Stripe, Easypaisa, JazzCash | API key + webhook |
| SMS | OTP, alerts | Twilio, Telenor | API key |
| WhatsApp | Notifications | Meta WhatsApp Business API | Bearer token |
| Email | Reports, receipts | SendGrid, AWS SES | API key |

**All external calls go through:**
- **Outbound proxy** (logged + rate-limited)
- **Circuit breaker** (auto-failover after 3 consecutive failures)
- **Provider abstraction layer** (swap provider without code change)

---

## 19. API Security

### 19.1 Required Controls

| Control | Implementation |
|---|---|
| Rate limiting | Token bucket — 100/min/user, 1000/min/IP |
| Token validation | JWT signature + expiry + revocation list (Redis) |
| Encryption | TLS 1.3 in transit, AES-256 at rest |
| API logging | Every request → UATIG audit chain |
| Firewall | WAF rules for OWASP Top 10 |
| Input validation | JSON schema validation on every endpoint |
| SQL injection | Parameterized queries only (no string concat) |
| CORS | Whitelist known origins only |
| Secrets | HashiCorp Vault (no env vars in plaintext) |
| DDoS | Cloudflare / AWS Shield |

### 19.2 Standard Security Flow

```
API Request
    │
    ├── 1. Rate limit check     → 429 if exceeded
    │
    ├── 2. WAF inspection       → 403 if malicious
    │
    ├── 3. Token validation     → 401 if invalid/expired
    │
    ├── 4. Role validation      → 403 if role mismatch
    │
    ├── 5. STL validation       → 403 if STL too low
    │
    ├── 6. Governance check     → 403 if EGCF/AAMPE denies
    │
    ├── 7. Input validation     → 422 if schema fails
    │
    ├── 8. Execution            → 200 / 4xx / 5xx
    │
    └── 9. Audit logging        → async (non-blocking)
```

### 19.3 Sensitive Data Handling
- **PHI/PII** — Always encrypted at rest (column-level encryption)
- **Reports/Recordings** — Object storage with presigned URLs (15-min expiry)
- **Logs** — PII redacted before audit write (only IDs, no names/numbers in plain)

---

## 20. API Scaling

### 20.1 Architecture Components

| Component | Purpose | Tech Choice (suggested) |
|---|---|---|
| API Gateway | Routing, throttling | Kong / AWS API Gateway |
| Load Balancer | Distribute traffic | AWS ALB / Nginx |
| Cache | Hot data | Redis (port 6379) |
| Queue | Async jobs | RabbitMQ / AWS SQS |
| CDN | Static + media | Cloudflare / CloudFront |
| Database | Primary store | MongoDB (port 27017) |
| Search | Full-text | OpenSearch / Elasticsearch |
| Distributed services | Microservice mesh | Kubernetes |
| Failover | High availability | Multi-AZ / Multi-region |

### 20.2 Versioning Strategy

| Approach | Rule |
|---|---|
| URL versioning | `/api/v1/`, `/api/v2/` (preferred) |
| Deprecation period | 12 months minimum after new version |
| Deprecation header | `Sunset: Wed, 01 May 2027 00:00:00 GMT` |
| Breaking changes | New major version only |
| Non-breaking changes | Same version (additive only) |

### 20.3 Performance Targets

| Endpoint Type | p95 Latency | p99 Latency |
|---|---|---|
| Read (cached) | <50ms | <100ms |
| Read (DB) | <200ms | <400ms |
| Write | <300ms | <600ms |
| AI inference | <3s | <5s |
| Emergency (SOS) | <200ms | <400ms |

---

## 21. Cross-Reference Tables

### 21.1 STL Gating Quick Reference

| Action | Min STL Required |
|---|---|
| View public doctor profile | L0 |
| Patient signup | L0 |
| Patient profile update | L1 |
| Book appointment | L1 |
| Doctor verified status | L4 |
| Doctor consultation | L4 |
| Doctor prescription | L5 |
| Hospital admin actions | L6 |
| Surgery scheduling | L7 |
| Emergency dispatch | L7 |
| Cross-border consultation | L8 |
| AI Agent mode | L7 |
| AI Robot mode | L9 |

### 21.2 Phase Dependencies (where this doc connects)

| This Section | Connects To |
|---|---|
| §3 Auth | Phase 2 (Roles), Phase 10 (Security) |
| §4–5 Patient/Doctor | Phase 4 (Modules), Phase 6 (Database) |
| §8 AI | Phase 7 (AI Specs) |
| §13 Payment | Phase 13 (Franchise Revenue) |
| §15 Governance | Phase 8 (Governance & STL) |
| §16 STL | Phase 8 (Governance & STL) |
| §17 Audit | Phase 8, Phase 10 |

---

## 22. Open Questions (Founder Decision Needed)

| # | Question | Why It Matters | Default if not answered |
|---|---|---|---|
| 1 | Pakistan HQ effective take = 6.5% (canonical memory) vs 12% (calculated 10+2) — which is correct? | Affects every WMS payment split | Use 6.5% per locked memory |
| 2 | Phases remaining count: founder said "5 remaining after Phase 9" but 10–15 = 6 phases | Roadmap accuracy | Mark as 6 (10, 11, 12, 13, 14, 15) |
| 3 | API Gateway tech choice — Kong vs AWS API Gateway vs custom? | Infra phase 12 | Recommend Kong (vendor-neutral) |
| 4 | JWT lifetime — 1hr (current) vs 15min (HIPAA stricter) | Healthcare compliance | 1hr access + 30d refresh |
| 5 | Is `Insurance APIs` (§12) a sub-section of External Integrations or separate microservice? | Architecture clarity | Treat as both: internal facade + external webhook |
| 6 | AI confidence thresholds — should these be configurable per region? | Localization | Hardcode v1, configurable v2 |

---

## 📂 FILE METADATA

```yaml
filename: WMS_API_Architecture
phase: 9
version: 1.0
status: LOCKED
date_locked: 2026-05-07
sections: 20 + cross-ref + open questions
endpoints_documented: ~85
canonical_dependencies:
  - 85/10/5 commission split
  - STL formula PSS×0.4 + CRB×0.3 + DMO×0.3
  - 4-tier franchise (40/30/20/10)
  - PSS, CRB, DMO governance
  - EGCF, AAMPE, ERFIS, UATIG, SITES systems
next_phase: 10 — Security & Compliance
```

---

## 🎯 NEXT PHASE PREVIEW

**Phase 10 — `WMS_Security_Compliance`** will cover:
- Encryption standards (in transit + at rest)
- OTP / 2FA / device trust deep dive
- Backup & disaster recovery (RTO/RPO targets)
- Privacy controls (PHI/PII handling)
- Medical compliance (HIPAA-style for international, local healthcare laws)
- Penetration testing requirements
- Incident response playbook

**Reasoning Phase 9 → 10:** APIs are now contractually defined. The next layer locks down *how* those APIs are protected and *how the system stays compliant* with healthcare regulations across all target markets.

---

*WMS_API_Architecture v1.0 · LOCKED 2026-05-07 · Owner: Founder + Claude pair*
