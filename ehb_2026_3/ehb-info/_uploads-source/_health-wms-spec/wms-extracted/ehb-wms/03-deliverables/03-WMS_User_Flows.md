# 🔄 WMS_User_Flows

> **Document Type:** Phase 3 Deliverable — Master User Flows Specification
> **Module:** WMS (World Medical Services) — EHB Industry Code 9101
> **Status:** v1.0 — LOCKED 2026-05-07
> **Owner:** Muhammad Rafi (Founder) + Claude pair
> **Audience:** Backend devs · Frontend devs · QA · Product

---

## 🧠 GOLDEN RULE — Every Flow Has 10 Sections

| Section | Purpose |
|---|---|
| 1. Trigger | What initiates the flow |
| 2. Pre-conditions | What must already be true |
| 3. Steps | Sequential actions |
| 4. APIs | Endpoints called |
| 5. Screens | UI states involved |
| 6. Notifications | Who gets pinged, when, how |
| 7. AI Actions | AI behavior at each step |
| 8. Governance Checks | STL + role + EGCF/AAMPE/SITES validations |
| 9. Audit Events | UATIG log entries |
| 10. Error Cases | Failure modes + recovery |

---

## 📋 TABLE OF CONTENTS

**Patient Flows:**
1. Patient Signup
2. Patient Login
3. Book Appointment
4. AI Symptom Checker
5. Telemedicine Session
6. Emergency SOS
7. Pharmacy Order
8. Insurance Claim
9. View Reports

**Doctor Flows:**
10. Doctor Onboarding
11. Doctor Verification
12. Consultation
13. Issue Prescription
14. Schedule Management

**Hospital Flows:**
15. Hospital Onboarding
16. Doctor Management
17. Emergency Handling
18. Bed Allocation

**AI Flows:**
19. Symptom AI Pipeline
20. Routing AI Pipeline
21. Emergency AI Pipeline
22. Report AI Pipeline

---

# PATIENT FLOWS

## Flow 1 — Patient Signup

**Trigger:** New user opens app → taps "Sign Up"

**Pre-conditions:** Valid phone number, internet connection.

**Steps:**
1. User enters phone + name + email
2. System sends OTP via SMS
3. User enters OTP (max 3 attempts, 5-min expiry)
4. User sets password (min 8 chars, mixed case + number)
5. User accepts T&C + privacy policy (consent logged)
6. System creates user record (STL = L0)
7. PSS triggers identity verification background job
8. User redirected to onboarding tour

**APIs:** `POST /auth/signup` → `POST /auth/otp/send` → `POST /auth/otp/verify` → `POST /governance/consent/record`

**Screens:** Welcome → Phone entry → OTP entry → Password set → T&C → Onboarding

**Notifications:**
- SMS: OTP code
- Email: Welcome + verification link
- Push (after install): Setup complete

**AI Actions:**
- Fraud AI checks signup velocity (anti-bot)
- AI personalizes onboarding based on basic profile

**Governance Checks:**
- Phone number not already registered
- Not on EHB-wide blocklist
- Country supported
- T&C consent logged immutably (UATIG)

**Audit Events:** `user.signup.initiated`, `otp.sent`, `otp.verified`, `consent.recorded`, `user.created`

**Error Cases:**
- OTP expired → resend allowed (max 3/hr)
- Phone already exists → redirect to login
- 3 OTP failures → 15-min lockout
- Network failure → resume from last step

---

## Flow 2 — Patient Login

**Trigger:** User opens app → taps "Log In"

**Pre-conditions:** Existing account.

**Steps:**
1. User enters phone/email + password
2. System validates credentials
3. If 2FA enabled → OTP challenge
4. Device fingerprint check (new device → email alert + 2FA)
5. STL gate evaluated
6. JWT issued (1hr access, 30d refresh)
7. User lands on dashboard

**APIs:** `POST /auth/login` → `POST /auth/2fa/verify` (if needed) → `GET /patients/me`

**Screens:** Login → 2FA (conditional) → Dashboard

**Notifications:**
- New device → email alert with device info
- Suspicious login (different country) → SMS + email + governance flag

**AI Actions:**
- Fraud AI risk score per login attempt
- Anomaly AI flags impossible travel (last login 1hr ago in PK, now login from US)

**Governance Checks:**
- Account not suspended
- STL not frozen
- Brute-force lockout check (5 fails → 15-min lock)

**Audit Events:** `login.attempt`, `login.success`, `login.failure`, `device.new_detected`

**Error Cases:**
- Wrong password → 5 attempts allowed, then lockout
- Forgot password → reset flow via OTP
- Account suspended → contact support screen

---

## Flow 3 — Book Appointment

**Trigger:** Patient taps "Book Appointment"

**Pre-conditions:** Logged in (STL ≥ L1), wallet/payment method linked.

**Steps:**
1. Patient enters symptoms (optional) + specialty + preferred date
2. Routing AI suggests best-matching doctors (STL + proximity + availability)
3. Patient picks doctor + time slot
4. Payment intent created
5. Patient confirms payment (wallet / card)
6. Appointment confirmed
7. Doctor notified
8. Auto-reminders scheduled (24h, 1h, 15min before)

**APIs:** `GET /appointments/availability` → `POST /ai/routing/suggest` → `POST /payments/intent` → `POST /payments/{id}/confirm` → `POST /appointments`

**Screens:** Search → Doctor list → Doctor profile → Slot picker → Payment → Confirmation

**Notifications:**
- Patient: Confirmation push + email
- Doctor: New appointment push + dashboard badge
- Reminders: 24h / 1h / 15min via SMS + push

**AI Actions:**
- Routing AI matches based on STL of doctor + symptom relevance
- Pricing AI may suggest dynamic pricing in low-demand slots

**Governance Checks:**
- Patient STL ≥ L1
- Doctor STL ≥ L4 (verified)
- Doctor not on suspension
- Slot still available (race condition check)
- Payment validation passed

**Audit Events:** `appointment.search`, `appointment.booked`, `payment.completed`, `notification.scheduled`

**Error Cases:**
- Slot taken (race) → re-show availability
- Payment fails → hold slot 5 min, then release
- Doctor cancels → auto-rebook suggestion + refund

---

## Flow 4 — AI Symptom Checker

**Trigger:** Patient taps "AI Assistant" or describes symptoms in chat.

**Pre-conditions:** Logged in.

**Steps:**
1. Patient describes symptoms (text or voice → STT)
2. AI asks clarifying questions (max 5)
3. Symptom AI runs analysis
4. Confidence score generated
5. If confidence ≥ 0.85 + emergency signal → auto-trigger Emergency Flow
6. If confidence ≥ 0.70 → suggest possible conditions + specialty
7. If confidence < 0.70 → mark "human review recommended" + offer doctor consult
8. Conversation logged for AI audit

**APIs:** `POST /ai/symptom/analyze` → `POST /audit/ai-logs`

**Screens:** AI chat → Result card → Action buttons (book / SOS / consult)

**Notifications:**
- Emergency detected → SMS to emergency contacts
- Otherwise → no notifications (in-app only)

**AI Actions:**
- Symptom AI = primary inference
- Emergency AI runs in parallel as safety net
- Moderation AI checks for self-harm / unsafe queries

**Governance Checks:**
- Daily AI request quota (free tier: 5/day, paid: unlimited)
- AAMPE check: AI cannot diagnose, only suggest
- AI cannot prescribe under any circumstance

**Audit Events:** `ai.symptom.requested`, `ai.symptom.responded`, `ai.escalation.triggered`, `ai.moderation.flagged`

**Error Cases:**
- AI service down → fallback to "consult doctor" CTA
- Inappropriate input (self-harm) → show crisis resources + escalate
- Quota exceeded → upgrade prompt

---

## Flow 5 — Telemedicine Session

**Trigger:** Patient + Doctor join scheduled video appointment.

**Pre-conditions:** Confirmed appointment, both parties have camera/mic permissions.

**Steps:**
1. 5 min before slot → join button activates
2. Both parties hit "Join"
3. Consent confirmation (recording? yes/no)
4. WebRTC session established (E2E encrypted)
5. Chat available alongside video
6. File upload available (mid-session reports)
7. Doctor can issue prescription mid-call
8. Either party ends call → session summary
9. Auto-payment finalized (if pay-on-completion)
10. Recording (if consented) encrypted and stored

**APIs:** `POST /telemedicine/sessions` → `POST /telemedicine/sessions/{id}/join` → WebSocket `/ws/session/{id}` → `POST /telemedicine/sessions/{id}/end`

**Screens:** Pre-call lobby → Video call → Post-call summary → Rating

**Notifications:**
- 5 min before: "Your call starts soon" push
- Call ended: Summary + prescription (if any) emailed

**AI Actions:**
- Real-time captions (accessibility)
- Post-call AI summary of key points
- Sentiment AI flags if patient distressed

**Governance Checks:**
- Both parties verified (PSS)
- Doctor STL ≥ L4
- Recording consent logged before recording starts
- HIPAA-style audit on call metadata

**Audit Events:** `session.created`, `session.joined`, `session.recording.consented`, `session.ended`, `prescription.issued` (if any)

**Error Cases:**
- One party doesn't show → 10-min grace, then auto-cancel + partial refund
- Network drop → auto-rejoin window 2 min
- Doctor emergency → reschedule + full refund

---

## Flow 6 — Emergency SOS

**Trigger:** Patient holds SOS button 3 sec OR AI detects critical signal.

**Pre-conditions:** GPS permission granted (else manual address).

**Steps (must complete in <200ms API + <8min ambulance arrival):**
1. SOS triggered
2. Location captured (GPS or last known)
3. Emergency type detected (or asked)
4. Emergency AI assesses severity
5. Nearest Hospital + Ambulance pre-alerted
6. Emergency contacts notified (SMS)
7. Live tracking link generated
8. Patient sees "Help is on the way" screen with ETA
9. Ambulance accepts dispatch
10. Hospital ER notified with ETA + symptoms

**APIs:** `POST /emergency/sos` → `POST /emergency/ambulance/request` → `POST /emergency/hospital/{id}/alert` → WebSocket `/ws/emergency/{case_id}`

**Screens:** SOS confirm → Live tracking + ETA → Arrival confirmation

**Notifications:**
- Emergency contacts: SMS + call (auto-dialer)
- Patient: Push every 30 sec with ETA
- Hospital ER: Pre-alert with patient summary
- Insurance: Pre-authorization request

**AI Actions:**
- Emergency AI scores severity
- Routing AI picks nearest hospital with capacity + STL
- Voice AI may narrate first-aid steps while waiting

**Governance Checks:**
- 3 SOS in 24h without true emergency → DMO review (anti-abuse)
- Cannot cancel SOS without confirmation (anti-tamper)
- Highest priority: bypass all rate limits

**Audit Events:** `emergency.triggered`, `ambulance.dispatched`, `hospital.pre_alerted`, `contacts.notified`, `arrival.confirmed`

**Error Cases:**
- No GPS → use last known + ask manual confirm
- All ambulances busy → escalate to next franchise region
- Hospital full → reroute mid-trip
- Network failure → SMS fallback to local emergency number

---

## Flow 7 — Pharmacy Order

**Trigger:** Patient receives prescription → taps "Order Now".

**Pre-conditions:** Active valid prescription.

**Steps:**
1. Patient sees prescription details
2. System lists pharmacies with stock + price comparison
3. Patient picks pharmacy
4. Delivery address confirmed
5. Payment processed
6. Pharmacy validates prescription (QR scan + AI fraud check)
7. Order accepted
8. Delivery tracking activated
9. Patient receives medication
10. Confirmation (and rating prompt)

**APIs:** `GET /pharmacy/medicines/search` → `POST /pharmacy/prescriptions/{id}/validate` → `POST /pharmacy/orders` → `GET /pharmacy/orders/{id}/track`

**Screens:** Prescription view → Pharmacy list → Address → Payment → Track → Delivered

**Notifications:**
- Order placed: Push + SMS
- Pharmacy accepted: Push
- Out for delivery: Push + SMS with link
- Delivered: Push + email receipt

**AI Actions:**
- Fraud AI validates prescription not duplicated
- Drug interaction AI warns if conflicts with patient's other meds

**Governance Checks:**
- Prescription not expired
- Doctor STL ≥ L5 (prescription rights)
- Controlled substance → doctor STL ≥ L6
- Pharmacy STL ≥ L3
- Patient identity matches prescription

**Audit Events:** `prescription.scanned`, `order.placed`, `order.accepted`, `order.delivered`

**Error Cases:**
- Out of stock → suggest alternatives
- Delivery failure → re-attempt or refund
- Wrong meds delivered → instant escalation + replacement

---

## Flow 8 — Insurance Claim

**Trigger:** Patient taps "File Claim" after consultation/treatment.

**Pre-conditions:** Active insurance policy linked.

**Steps:**
1. Patient selects treatment to claim
2. System fetches receipts + reports auto
3. Patient adds notes
4. System checks policy coverage (real-time API)
5. Claim submitted
6. Insurance staff reviews
7. Approval / Request more docs / Reject
8. If approved → reimbursement to wallet

**APIs:** `GET /insurance/policies/me` → `POST /insurance/claims` → `POST /insurance/claims/{id}/documents`

**Screens:** Claim form → Document upload → Status tracker

**Notifications:**
- Submitted: Email + push
- Update from insurer: Push + email
- Approved/Rejected: Push + email + (if approved) wallet credit notification

**AI Actions:**
- Fraud AI flags suspicious patterns
- Document AI validates uploaded receipts

**Governance Checks:**
- Patient is policy beneficiary
- Treatment date within policy period
- No double claiming
- Insurance staff STL ≥ L5

**Audit Events:** `claim.filed`, `claim.documents.uploaded`, `claim.approved`, `claim.rejected`, `reimbursement.processed`

**Error Cases:**
- Policy expired → cannot file
- Coverage declined → appeal flow
- Missing docs → resume after upload

---

## Flow 9 — View Reports

**Trigger:** Patient taps "My Reports".

**Pre-conditions:** Logged in.

**Steps:**
1. Patient sees timeline of all medical events
2. Filter by type (lab / consultation / prescription / insurance)
3. Tap report → detail view
4. Optional: Generate AI plain-language summary
5. Optional: Share with doctor (consent flow)

**APIs:** `GET /patients/me/reports` → `GET /patients/me/reports/{id}` → `POST /labs/reports/{id}/ai-summary`

**Screens:** Report list → Detail view → Summary view → Share dialog

**Notifications:** None (read-only flow)

**AI Actions:** Report AI generates patient-friendly summary on demand

**Governance Checks:** Patient owns the record

**Audit Events:** `report.viewed`, `report.shared`, `ai.summary.generated`

**Error Cases:** Report deleted (impossible — append-only), encryption key missing → contact support

---

# DOCTOR FLOWS

## Flow 10 — Doctor Onboarding

**Trigger:** Doctor signs up via dedicated portal.

**Pre-conditions:** Has medical license + ID document.

**Steps:**
1. Doctor enters email + phone + basic info
2. OTP verification
3. Doctor uploads license + national ID + qualifications
4. PSS verification job initiated
5. CRB writes pending verification record
6. Hospital admin (if affiliated) approves
7. License board API (where available) cross-checks
8. Doctor STL set to L4 on full verification (else stays L0)
9. Doctor can now appear in patient search

**APIs:** `POST /auth/signup` → `POST /doctors/me` → `POST /governance/verification/initiate` → CRB chain write

**Screens:** Signup → Doc upload → Verification pending → Approved → Profile setup

**Notifications:**
- Doctor: Verification status updates
- Hospital admin: Approval request

**AI Actions:**
- Document AI validates license format
- Fraud AI cross-references known fake-doctor patterns

**Governance Checks:**
- License board match (where API exists)
- Hospital affiliation verified
- No prior suspension on EHB-wide registry

**Audit Events:** `doctor.signup`, `doctor.documents.uploaded`, `doctor.verified`, `crb.record.written`

**Error Cases:**
- Verification fails → manual review queue
- Hospital admin rejects → reason logged + appeal flow

---

## Flow 11 — Doctor Verification (Re-verification cycle)

**Trigger:** Quarterly auto-trigger OR DMO request.

**Pre-conditions:** Doctor active.

**Steps:**
1. System schedules re-verification
2. Doctor uploads renewal docs (if license renewed)
3. PSS re-checks
4. CRB writes updated record
5. STL recomputed
6. If STL drops below L4 → doctor profile hidden until restored

**APIs:** `POST /governance/verification/recurring` → `POST /stl/{user_id}/recalculate`

**Screens:** Verification reminder → Upload → Confirmation

**Notifications:** 30/15/7/1 day reminders

**AI Actions:** Same as onboarding

**Governance Checks:** Same as onboarding

**Audit Events:** `verification.recurring.triggered`, `verification.completed`, `stl.recalculated`

**Error Cases:** Doc not uploaded in time → STL freeze → patient bookings paused

---

## Flow 12 — Consultation (In-person or Telemedicine)

**Trigger:** Appointment time arrives.

**Pre-conditions:** Confirmed appointment, both verified.

**Steps:**
1. Doctor opens patient queue
2. Selects current patient
3. Reviews patient history (consent-gated)
4. Conducts consultation
5. Records findings + diagnosis
6. (Optional) Issues prescription → Flow 13
7. (Optional) Orders lab tests
8. Schedules follow-up if needed
9. Marks consultation complete
10. Payment finalized

**APIs:** `POST /doctors/me/consultations` → `GET /patients/{id}` → `POST /doctors/me/prescriptions` → `POST /labs/tests/book`

**Screens:** Queue → Patient detail → Consultation form → Prescription editor → Complete

**Notifications:**
- Patient: Consultation summary + Rx + lab orders

**AI Actions:**
- Decision support: similar case suggestions
- Drug interaction warnings
- ICD-10 code auto-suggest

**Governance Checks:**
- Doctor STL ≥ L4
- Active appointment
- Patient assigned to this doctor
- Prescription rights (STL ≥ L5)

**Audit Events:** `consultation.started`, `consultation.completed`, `prescription.issued`, `lab.test.ordered`

**Error Cases:** Patient no-show → 10 min grace → mark missed + partial refund

---

## Flow 13 — Issue Prescription

**Trigger:** Doctor adds Rx during/after consultation.

**Pre-conditions:** Active consultation, doctor STL ≥ L5.

**Steps:**
1. Doctor enters medications + dosage + duration
2. AI safety check (interactions, allergies, dosage limits)
3. AI flags concerns → doctor reviews
4. Doctor signs digitally (PIN or biometric)
5. QR code generated
6. Prescription emailed + pushed to patient
7. CRB records prescription hash
8. Pharmacy network notified (patient can choose)

**APIs:** `POST /doctors/me/prescriptions` → `POST /ai/fraud/check` → CRB write

**Screens:** Rx editor → AI warnings → Sign → Confirmation

**Notifications:**
- Patient: Prescription with QR
- (Optional) Pharmacy of patient's choice

**AI Actions:**
- Drug interaction check
- Allergy check (against patient profile)
- Dosage range check
- Fraud check (duplicate Rx, controlled substance over-issuing)

**Governance Checks:**
- Doctor STL ≥ L5
- Controlled substance → STL ≥ L6
- Patient consent for sharing with pharmacy

**Audit Events:** `prescription.draft`, `prescription.signed`, `prescription.delivered`, `crb.record.written`

**Error Cases:**
- AI flags critical interaction → doctor must override with reason
- Patient has allergy → mandatory acknowledge

---

## Flow 14 — Schedule Management

**Trigger:** Doctor opens "My Schedule".

**Pre-conditions:** Logged in, STL ≥ L4.

**Steps:**
1. Doctor sees calendar view
2. Sets recurring availability
3. Blocks specific times
4. Sets per-slot fees (within hospital/franchise bounds)
5. Save → propagates to patient booking

**APIs:** `POST /doctors/me/schedule` → `GET /doctors/me/schedule`

**Screens:** Calendar → Slot editor → Save

**Notifications:** Existing patients with appointments in changed slots → reschedule notification

**AI Actions:** Suggest optimal slots based on demand

**Governance Checks:** Cannot remove slots with confirmed appointments without notifying patients

**Audit Events:** `schedule.updated`, `appointment.rescheduled` (if cascading)

**Error Cases:** Conflict with existing appointment → show conflict resolution dialog

---

# HOSPITAL FLOWS

## Flow 15 — Hospital Onboarding

**Trigger:** Hospital admin applies via partnerships portal.

**Pre-conditions:** Has hospital license + tax ID.

**Steps:**
1. Hospital submits application (license, tax docs, infrastructure photos)
2. Franchise Owner reviews regional fit
3. PSS + CRB verification of legal entity
4. Site visit (if needed) coordinated
5. SLA contract signed digitally
6. Hospital STL initialized at L6
7. Hospital admin account created
8. Doctors can now affiliate

**APIs:** `POST /hospitals/applications` → `POST /governance/site-visit/schedule` → `POST /hospitals/{id}/activate`

**Notifications:**
- Hospital: Status updates at each stage
- Franchise Owner: Action required notifications

**AI Actions:** Document AI validates license

**Governance Checks:** License authority match, no prior suspension

**Audit Events:** `hospital.application`, `hospital.verified`, `hospital.activated`

**Error Cases:** License invalid → reject + appeal flow

---

## Flow 16 — Doctor Management (Hospital Side)

**Trigger:** Hospital admin opens "My Doctors".

**Steps:**
1. View all affiliated doctors + STL distribution
2. Approve new doctor affiliation requests
3. Suspend (with DMO request) for misconduct
4. Set department assignments
5. View earnings + referral patterns

**APIs:** `GET /hospitals/me/doctors` → `POST /hospitals/me/doctors/{id}/approve`

**Notifications:** Doctor notified on affiliation status changes

**Governance Checks:** Hospital admin STL ≥ L6, suspensions require DMO approval

**Audit Events:** `doctor.affiliated`, `doctor.suspended`, `doctor.unaffiliated`

---

## Flow 17 — Emergency Handling (Hospital Side)

**Trigger:** Incoming ambulance pre-alert (Flow 6).

**Pre-conditions:** Hospital online + ER capacity available.

**Steps:**
1. ER staff sees pre-alert with patient summary + ETA
2. Bed/ICU readiness confirmed
3. Specialist on-call notified
4. Patient arrives → check-in
5. Doctor takes over → consultation flow
6. Bed allocated
7. Ongoing care logged

**APIs:** WebSocket `/ws/emergency/{case_id}` → `POST /hospitals/me/beds/allocate`

**Screens:** ER dashboard → Pre-alert card → Bed allocation → Patient detail

**Notifications:**
- Specialist on-call: Emergency push
- Family contacts: Status updates

**AI Actions:** Triage AI suggests bed type + specialist match

**Governance Checks:** Hospital STL high enough for emergency tier

**Audit Events:** `emergency.received`, `bed.allocated`, `specialist.notified`

**Error Cases:** No bed → reroute to next nearest hospital mid-trip

---

## Flow 18 — Bed Allocation

**Trigger:** Patient admission OR scheduled procedure.

**Steps:**
1. System checks bed availability by type (general / ICU / isolation)
2. Hospital admin or auto-system assigns
3. Bed status updated real-time
4. Discharge triggers bed cleaning workflow
5. Cleaning complete → bed available again

**APIs:** `GET /hospitals/me/beds` → `POST /hospitals/me/beds/allocate` → `POST /hospitals/me/beds/{id}/discharge`

**Screens:** Bed map → Allocation → Discharge

**Notifications:** Family on admission/discharge

**AI Actions:** Predict bed turnover + recommend pre-allocation for incoming emergencies

**Governance Checks:** Hospital STL active

**Audit Events:** `bed.allocated`, `bed.discharged`, `bed.cleaned`

---

# AI FLOWS

## Flow 19 — Symptom AI Pipeline

**Trigger:** Patient submits symptoms (via chat/voice).

**Steps:**
1. Input parsed (NLP)
2. Patient context loaded (history, allergies, age, gender)
3. Symptom embedding computed
4. Model inference (with confidence)
5. Output generated (possible conditions + probabilities)
6. Moderation check (no harmful suggestions)
7. Response logged
8. Patient sees results + actions

**APIs:** `POST /ai/symptom/analyze`

**Governance:** Cannot diagnose, must say "possible conditions". Confidence < 0.70 → flag for human.

**Audit:** Every input + output logged with model version + confidence

---

## Flow 20 — Routing AI Pipeline

**Trigger:** Patient books appointment OR Symptom AI suggests specialist.

**Steps:**
1. Patient symptoms + location + insurance loaded
2. Available doctors scored:
   - Specialty match (40%)
   - STL (30%)
   - Proximity (15%)
   - Availability (10%)
   - Past patient rating (5%)
3. Top 5 returned with explanation
4. Patient chooses

**Governance:** STL of doctor capped at L4+ (verified only)

---

## Flow 21 — Emergency AI Pipeline

**Trigger:** Patient describes critical symptoms OR vitals from wearable.

**Steps:**
1. Real-time inference (must complete <500ms)
2. If confidence ≥ 0.85 + critical signal → auto-trigger SOS Flow
3. Notify Symptom AI to defer to Emergency AI
4. Always log + always escalate to human review

**Governance:** This AI has highest authority — can bypass user confirmation in true emergency. Audit double-logged.

---

## Flow 22 — Report AI Pipeline

**Trigger:** Lab uploads report OR patient requests summary.

**Steps:**
1. PDF/image OCR'd
2. Medical entities extracted (NER)
3. Reference ranges checked
4. Plain-language summary generated
5. Concerning values highlighted
6. Recommendations: "Discuss with your doctor"

**Governance:** Cannot interpret without doctor disclaimer. Confidence < 0.75 → human review.

---

## 📂 FILE METADATA

```yaml
filename: WMS_User_Flows
phase: 3
version: 1.0
status: LOCKED
date_locked: 2026-05-07
flows_documented: 22
patient_flows: 9
doctor_flows: 5
hospital_flows: 4
ai_flows: 4
note: Each flow has 10-section structure per founder's golden rule.
```

---

*WMS_User_Flows v1.0 · LOCKED 2026-05-07*
