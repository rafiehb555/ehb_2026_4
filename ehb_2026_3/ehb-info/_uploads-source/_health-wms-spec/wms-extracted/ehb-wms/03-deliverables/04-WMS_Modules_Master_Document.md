# 🧩 WMS_Modules_Master_Document

> **Document Type:** Phase 4 Deliverable — 14-Module Master Specification
> **Module:** WMS — EHB 9101
> **Status:** v1.0 — LOCKED 2026-05-07
> **Audience:** Backend devs · Frontend devs · AI engineers · DevOps

---

## 🧠 GOLDEN RULE

Each module is **independent system + connected ecosystem**. Every module defined under same 10-section template:

| # | Section |
|---|---|
| 1 | Purpose |
| 2 | Users |
| 3 | Features |
| 4 | User Flows |
| 5 | AI Behavior |
| 6 | Permissions |
| 7 | Notifications |
| 8 | Database Entities |
| 9 | APIs |
| 10 | Security |

---

## 📋 MODULE INDEX (14 Modules)

| # | Module | Owner Role | Critical |
|---|---|---|---|
| 1 | Patient Management | Patient + Doctor + Hospital | ✅ |
| 2 | Doctor Management | Doctor + Hospital | ✅ |
| 3 | Hospital Management | Hospital Admin | ✅ |
| 4 | Telemedicine | Patient + Doctor | ✅ |
| 5 | Pharmacy | Pharmacy Staff + Patient | ✅ |
| 6 | Labs | Lab Staff + Patient + Doctor | ✅ |
| 7 | Emergency | All | ✅ |
| 8 | Insurance | Insurance Staff + Patient | ✅ |
| 9 | Billing | Patient + Hospital + Franchise | ✅ |
| 10 | Notifications | All | ✅ |
| 11 | Analytics | Admin + Hospital + Franchise | ✅ |
| 12 | STL System | Governance + All | ✅ |
| 13 | Governance | Super Admin + AI Moderator | ✅ |
| 14 | CRB Records | All (read), Governance (write) | ✅ |

---

## 1. Patient Management

| Section | Spec |
|---|---|
| **Purpose** | Manage all patient lifecycle: signup, profile, medical history, consent, emergency contacts |
| **Users** | Patient (own data), Doctor (assigned), Hospital Admin (aggregate), Super Admin (audit) |
| **Features** | Profile CRUD, history timeline, consent vault, emergency contacts, allergy tracking, family linking |
| **User Flows** | Signup (Flow 1), Login (Flow 2), View Reports (Flow 9) |
| **AI Behavior** | Personalization, allergy cross-check on prescriptions, history summarization |
| **Permissions** | RBAC + STL: Patient L0+ (own), Doctor L4+ (assigned), Hospital Admin L6+ (aggregate) |
| **Notifications** | Profile updates, consent grants, milestone reminders |
| **DB Entities** | `users`, `patient_profiles`, `medical_history`, `emergency_contacts`, `consent_records` |
| **APIs** | `/patients/me`, `/patients/{id}`, `/patients/me/history`, `/patients/me/emergency-contacts` |
| **Security** | PHI encrypted at rest (AES-256), consent-gated sharing, audit on every read |

---

## 2. Doctor Management

| Section | Spec |
|---|---|
| **Purpose** | Doctor lifecycle: onboarding, verification, scheduling, specialization, STL tracking |
| **Users** | Doctor (own), Hospital Admin (affiliated), Patient (search/view), Super Admin |
| **Features** | Profile + qualifications, schedule, specialty tags, hospital affiliations, license verification, ratings |
| **User Flows** | Doctor Onboarding (Flow 10), Re-verification (Flow 11), Schedule Mgmt (Flow 14) |
| **AI Behavior** | Document AI for license validation, fraud AI for fake doctor detection |
| **Permissions** | RBAC + STL: Doctor L4+ (verified to be visible), Hospital Admin manages affiliations |
| **Notifications** | Verification status, license expiry warnings, new patient bookings |
| **DB Entities** | `doctors`, `doctor_qualifications`, `doctor_schedules`, `doctor_affiliations`, `doctor_ratings` |
| **APIs** | `/doctors/me`, `/doctors/{id}`, `/doctors/me/schedule`, `/doctors/search` |
| **Security** | License hash on CRB chain, PSS verification job, anti-fraud checks |

---

## 3. Hospital Management

| Section | Spec |
|---|---|
| **Purpose** | Hospital ops: beds, ICU, staff, departments, emergency intake, analytics |
| **Users** | Hospital Admin (own), Doctor (read), Franchise Owner (regional aggregate), Super Admin |
| **Features** | Bed/ICU mgmt, staff roster, department mgmt, emergency intake, hospital STL |
| **User Flows** | Hospital Onboarding (15), Doctor Mgmt (16), Emergency Handling (17), Bed Allocation (18) |
| **AI Behavior** | Bed turnover prediction, emergency triage assistance |
| **Permissions** | Hospital Admin L6+ (own), Franchise Owner L7+ (regional read), Super Admin (full) |
| **Notifications** | Capacity alerts, emergency pre-alerts, staff shift reminders |
| **DB Entities** | `hospitals`, `beds`, `departments`, `staff_assignments`, `hospital_partners` |
| **APIs** | `/hospitals/me`, `/hospitals/me/beds`, `/hospitals/me/doctors`, `/hospitals/me/staff` |
| **Security** | License-anchored, audit on aggregated PHI views |

---

## 4. Telemedicine

| Section | Spec |
|---|---|
| **Purpose** | Video + chat consultations between patient and doctor remotely |
| **Users** | Patient + Doctor (peers), Super Admin (audit) |
| **Features** | Video session, chat, file share, recording (consented), AI captions, post-call summary |
| **User Flows** | Telemedicine Session (Flow 5) |
| **AI Behavior** | Real-time captions, sentiment analysis, post-call summary |
| **Permissions** | Active appointment required, both parties verified |
| **Notifications** | 5-min pre-call, call start, recording consent, summary delivered |
| **DB Entities** | `sessions`, `session_messages`, `session_files`, `session_recordings` |
| **APIs** | `/telemedicine/sessions`, `/telemedicine/sessions/{id}/join`, WebSocket `/ws/session/{id}` |
| **Security** | E2E WebRTC encryption, recordings AES-256 in HSM, recording access audit-logged |

---

## 5. Pharmacy

| Section | Spec |
|---|---|
| **Purpose** | Connect prescriptions to medicine fulfillment + delivery |
| **Users** | Patient (orderer), Pharmacy Staff (fulfiller), Doctor (rx issuer) |
| **Features** | Inventory search, Rx validation (QR), order placement, delivery tracking, refunds |
| **User Flows** | Pharmacy Order (Flow 7) |
| **AI Behavior** | Drug interaction check, fraud detection (duplicate Rx) |
| **Permissions** | Pharmacy Staff L3+ (standard), L5+ (controlled substances) |
| **Notifications** | Order placed, accepted, dispatched, delivered |
| **DB Entities** | `medicines`, `pharmacy_orders`, `order_items`, `deliveries`, `pharmacies` |
| **APIs** | `/pharmacy/medicines/search`, `/pharmacy/orders`, `/pharmacy/orders/{id}/track` |
| **Security** | Controlled-substance double-verification, anti-duplicate-Rx |

---

## 6. Labs

| Section | Spec |
|---|---|
| **Purpose** | Lab test booking, sample collection, report upload, AI summary |
| **Users** | Patient (booker), Lab Staff (uploader), Doctor (orderer/reviewer) |
| **Features** | Test catalog, booking, sample collection scheduling, report upload, AI summary |
| **User Flows** | Test Booking → Sample Collection → Report Upload → AI Summary → Doctor Review |
| **AI Behavior** | Report AI generates plain-language summary, highlights out-of-range values |
| **Permissions** | Lab Staff L3+ (standard), L5+ (sensitive tests like genetic/oncology) |
| **Notifications** | Booking confirmed, sample collected, report ready, summary available |
| **DB Entities** | `lab_tests`, `lab_bookings`, `lab_reports`, `labs` |
| **APIs** | `/labs/tests/book`, `/labs/reports`, `/labs/reports/{id}/ai-summary` |
| **Security** | Reports immutable post-submission (corrections via versioned addenda) |

---

## 7. Emergency

| Section | Spec |
|---|---|
| **Purpose** | SOS, ambulance dispatch, hospital pre-alert, live tracking |
| **Users** | Patient (trigger), Ambulance Staff (responder), Hospital ER (receiver), AI (auto-detect) |
| **Features** | SOS button, AI severity detection, nearest hospital routing, live GPS, family notification |
| **User Flows** | Emergency SOS (Flow 6) |
| **AI Behavior** | Emergency AI auto-escalation, severity scoring, voice first-aid guidance |
| **Permissions** | All users can trigger; abuse → DMO review (3+ false in 24h) |
| **Notifications** | Emergency contacts SMS+call, hospital pre-alert, family status updates |
| **DB Entities** | `emergency_cases`, `ambulance_dispatches`, `live_tracking`, `emergency_logs` |
| **APIs** | `/emergency/sos`, `/emergency/ambulance/{id}/track`, WebSocket `/ws/emergency/{id}` |
| **Security** | Highest priority (bypass rate limits), tamper-resistant trigger |

---

## 8. Insurance

| Section | Spec |
|---|---|
| **Purpose** | Policy mgmt, claim filing, coverage validation, reimbursement |
| **Users** | Patient (claimant), Insurance Staff (reviewer), Doctor (treatment provider), Super Admin |
| **Features** | Policy view, claim filing, document upload, claim tracking, reimbursement to wallet |
| **User Flows** | Insurance Claim (Flow 8) |
| **AI Behavior** | Fraud AI flags suspicious claims, document AI validates receipts |
| **Permissions** | Insurance Staff L5+ (standard), L7+ (high-value claims) |
| **Notifications** | Claim submitted, more docs needed, approved/rejected, reimbursed |
| **DB Entities** | `insurance_policies`, `insurance_claims`, `claim_documents`, `insurers` |
| **APIs** | `/insurance/policies/me`, `/insurance/claims`, `/webhooks/insurance/{provider_id}` |
| **Security** | Conflict-of-interest blocks (cannot self-approve family), fraud-AI gate |

---

## 9. Billing

| Section | Spec |
|---|---|
| **Purpose** | Payment processing, revenue split, refunds, wallet management |
| **Users** | Patient (payer), Doctor/Hospital (payee), Franchise (split recipient), HQ |
| **Features** | Payment intent, multi-payment-method, EHBGC wallet, auto revenue split, refunds |
| **User Flows** | Payment confirmation (sub-flow of appointments, telemedicine, pharmacy, etc.) |
| **AI Behavior** | Fraud detection on transactions, anomaly detection |
| **Permissions** | Patient (own), Doctor (own earnings), Franchise (regional aggregate read) |
| **Notifications** | Payment processed, payout received, refund issued |
| **DB Entities** | `payments`, `wallets`, `wallet_transactions`, `refunds`, `revenue_splits` |
| **APIs** | `/payments/intent`, `/payments/{id}/confirm`, `/wallet/me`, `/payments/{id}/refund` |
| **Security** | PCI-DSS for cards, on-chain verification for EHBGC, fraud monitoring 24/7 |

> **Revenue Split (canonical 85/10/5):** Provider 85 / EHB HQ 10 / Franchise chain 5. ⚠️ Drift flagged with Phase 13 — founder confirmation needed.

---

## 10. Notifications

| Section | Spec |
|---|---|
| **Purpose** | Multi-channel messaging: SMS, push, email, WhatsApp, in-app |
| **Users** | All (recipients), Super Admin (templates + analytics) |
| **Features** | Template system, channel preferences, delivery tracking, multi-language |
| **User Flows** | Embedded in every other flow |
| **AI Behavior** | Personalized timing, smart batching to avoid notification fatigue |
| **Permissions** | All recipients (own); admin to send broadcasts |
| **Notifications** | Self-managed |
| **DB Entities** | `notifications`, `notification_templates`, `delivery_logs`, `user_preferences` |
| **APIs** | `/notifications/send`, `/notifications/me`, `/webhooks/sms/delivery` |
| **Security** | Templates pre-approved, no PHI in SMS body (links instead), delivery logs encrypted |

---

## 11. Analytics

| Section | Spec |
|---|---|
| **Purpose** | Track + visualize operational, medical, AI, financial, governance metrics |
| **Users** | Hospital Admin, Franchise Owner, Super Admin, AI Moderator |
| **Features** | Real-time dashboards, KPI tracking, custom reports, export (PDF/Excel/CSV) |
| **User Flows** | Dashboard views (per role) |
| **AI Behavior** | Anomaly detection, predictive insights, AI-generated narrative summaries |
| **Permissions** | Scope-limited by role: Hospital Admin sees own hospital, Franchise sees region |
| **Notifications** | Threshold alerts (e.g., emergency response time spike) |
| **DB Entities** | `analytics_events`, `kpi_snapshots`, `dashboard_configs`, `reports` |
| **APIs** | `/analytics/dashboards/{role}`, `/analytics/reports/export` |
| **Security** | PHI redacted in aggregations, audit on every export |

---

## 12. STL System

| Section | Spec |
|---|---|
| **Purpose** | Compute, track, and enforce Service Trust Level scores across all users |
| **Users** | Read by all, write by governance only |
| **Features** | STL formula execution (PSS×0.4 + CRB×0.3 + DMO×0.3, MIN-chain), upgrade requests, history |
| **User Flows** | Scheduled recalculation + on-demand from any action |
| **AI Behavior** | Pattern detection for STL gaming attempts, predictive STL trajectories |
| **Permissions** | All can read own; Governance/Super Admin can write |
| **Notifications** | STL upgrade, STL drop, STL freeze events |
| **DB Entities** | `stl_scores`, `stl_history`, `stl_components`, `stl_upgrade_requests` |
| **APIs** | `/stl/{user_id}`, `/stl/{user_id}/recalculate`, `/stl/validate` |
| **Security** | Score writes immutable + chain-anchored, MIN-chain enforced server-side |

---

## 13. Governance

| Section | Spec |
|---|---|
| **Purpose** | Permission resolution, fraud detection, audit logging, dispute resolution |
| **Users** | Super Admin, AI Moderator, all (subject to checks) |
| **Features** | EGCF (rules), AAMPE (AI permissions), ERFIS (fraud), UATIG (audit), SITES (trust econ) |
| **User Flows** | Inline checks on every other flow |
| **AI Behavior** | Fraud AI continuously runs, governance AI suggests rule adjustments |
| **Permissions** | Super Admin (rules), AI Moderator (AI rules), all (subject) |
| **Notifications** | Fraud alerts, complaint received, dispute opened, decision made |
| **DB Entities** | `permissions`, `fraud_cases`, `audit_logs`, `disputes`, `governance_rules` |
| **APIs** | `/governance/check`, `/governance/fraud/report`, `/audit/logs`, `/governance/disputes` |
| **Security** | All actions append-only, founder co-sign for rule changes |

---

## 14. CRB Records

| Section | Spec |
|---|---|
| **Purpose** | Immutable medical + verification records on blockchain (BSC → Mosaic → Polkadot) |
| **Users** | All (read with permission), Governance (write) |
| **Features** | Record write, hash verification, retrieval, chain explorer integration |
| **User Flows** | Background — invoked by other flows (prescriptions, verifications, etc.) |
| **AI Behavior** | Anomaly detection on chain writes |
| **Permissions** | Read by record subjects + assigned providers; write by governance only |
| **Notifications** | Major chain events (license renewal, fraud finding, etc.) |
| **DB Entities** | `crb_records`, `crb_hashes`, `crb_chain_pointers` |
| **APIs** | `/crb/write`, `/crb/verify`, `/crb/records/{id}` |
| **Security** | Cryptographic anchoring, multi-sig for sensitive writes |

---

## 📂 FILE METADATA

```yaml
filename: WMS_Modules_Master_Document
phase: 4
version: 1.0
status: LOCKED
date_locked: 2026-05-07
modules_documented: 14
note: Each module follows 10-section template per founder's golden rule.
```

---

*WMS_Modules_Master_Document v1.0 · LOCKED 2026-05-07*
