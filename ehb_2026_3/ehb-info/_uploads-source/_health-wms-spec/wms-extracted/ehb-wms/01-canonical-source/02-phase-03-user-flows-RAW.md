# 📥 RAW FOUNDER INPUT — Phase 3: User Flows

> **Status:** UNTOUCHED — Founder's original wording preserved
> **Received:** 2026-05-07
> **Source:** Direct founder message
> **Output Target:** `WMS_User_Flows`

---

# 🚀 PHASE 3 — WMS User Flows System

Document purpose: developer ke liye app logic, backend logic, APIs, screens, notifications, AI behavior, governance actions sab clear karta hai.

---

## 🧠 USER FLOW KA GOLDEN RULE

Har flow me ye 10 chezen honi chahiye:

| Section | Purpose |
|---|---|
| Trigger | flow start kaise hota hai |
| Actors | kaun involved hai |
| Preconditions | kya required hai |
| Main Flow | normal steps |
| Alternate Flow | optional path |
| Error Flow | failure cases |
| AI Actions | AI kya karegi |
| Notifications | alerts |
| Governance Checks | permissions |
| Final Output | end result |

---

## 📂 FILE STRUCTURE

```
1. Patient Flows
2. Doctor Flows
3. Hospital Flows
4. Emergency Flows
5. Pharmacy Flows
6. Lab Flows
7. Insurance Flows
8. AI Flows
9. Governance Flows
10. STL Validation Flows
```

---

# 👤 SECTION 1 — PATIENT FLOWS

## A. PATIENT REGISTRATION FLOW

**Purpose:** New patient account creation.

**Main Flow:**
```
Open App → Choose Country → Select Language → Enter Mobile/Email → OTP Verification → Create Password → Accept Terms → Setup Health Profile → Dashboard Created
```

**Data Collected:** name, age, gender, blood group, allergies, emergency contacts

**AI Actions:** detect country/language, recommend profile completion

**Notifications:** OTP, welcome notification, account creation confirmation

**Governance Checks:** duplicate account detection, fraud screening

---

## B. PATIENT LOGIN FLOW

```
Open App → Enter Credentials → 2FA/OTP Verification → STL Validation → Dashboard Access
```

---

## C. APPOINTMENT BOOKING FLOW

**Main Flow:**
```
Patient Dashboard → Search Specialty → Select Doctor → View Availability → Choose Time Slot → Confirm Appointment → Payment Processing → Appointment Created → Doctor Notified → Reminder Scheduled
```

**Alternate Flows — No Slots Available:**
```
Show Alternative Doctors → Suggest Nearby Hospitals
```

**Error Cases:** payment failed, doctor unavailable, internet disconnected

**AI Actions:** recommend specialist, suggest nearby doctors, urgency analysis

---

## D. TELEMEDICINE FLOW

```
Appointment Time Reached → Patient Joins Session → Doctor Joins Session → Video Consultation Starts → Medical Notes Added → Prescription Uploaded → Consultation Saved → CRB Updated
```

---

## E. AI SYMPTOM CHECKER FLOW

**Main Flow:**
```
Open AI Assistant → Enter Symptoms → AI Asks Follow-up Questions → Risk Classification → Urgency Detection → Doctor Recommendation → Hospital Suggestion → Emergency Escalation (if needed) → Summary Saved
```

**AI Restrictions:**
- ✅ AI guidance de sakti hai
- ✅ AI recommendations de sakti hai
- ❌ AI final diagnosis nahi degi
- ❌ AI dangerous prescriptions nahi degi

---

## F. EMERGENCY FLOW

**Main Flow:**
```
Press Emergency Button → GPS Location Captured → Emergency AI Activated → Nearest Ambulance Search → Nearest Hospital Search → Emergency Contacts Notified → Ambulance Assigned → Live Tracking Enabled → DMO Monitoring Activated
```

**AI Actions:** severity classification, emergency prioritization, hospital routing

**Governance Checks:** emergency audit logging, false alert detection

---

# 💊 SECTION 2 — PHARMACY FLOWS

## MEDICINE ORDER FLOW
```
Upload Prescription → Prescription Validation → Nearby Pharmacies Listed → Medicine Availability Checked → Payment → Delivery Assignment → Tracking Started → Delivery Completed
```

**AI Actions:** drug interaction warnings, duplicate medicine detection, dosage reminders

---

# 🧪 SECTION 3 — LAB FLOWS

## LAB TEST FLOW
```
Doctor Requests Test → Patient Selects Lab → Booking Confirmed → Sample Collection → Lab Processing → Report Uploaded → AI Report Summary Generated → Doctor Notified → Patient Dashboard Updated
```

---

# 🚑 SECTION 4 — AMBULANCE FLOWS

## AMBULANCE DISPATCH FLOW
```
Emergency Detected → Nearby Ambulances Searched → Best Ambulance Assigned → Driver Notified → Hospital Notified → Live Navigation Started → Patient Pickup → Hospital Arrival
```

---

# 🏥 SECTION 5 — HOSPITAL FLOWS

## HOSPITAL ONBOARDING FLOW
```
Hospital Registration → License Upload → Compliance Verification → Governance Review → STL Assignment → Dashboard Activation → Department Setup → Doctor Linking
```

---

# 👨‍⚕️ SECTION 6 — DOCTOR FLOWS

## DOCTOR VERIFICATION FLOW
```
Doctor Signup → Identity Verification → Medical License Upload → Certification Review → Hospital Affiliation Check → Governance Approval → STL Trust Score Assigned → Doctor Dashboard Activated
```

## CONSULTATION FLOW
```
Doctor Receives Appointment → Reviews Patient History → Starts Consultation → Adds Diagnosis Notes → Uploads Prescription → Requests Lab Tests → Consultation Closed → CRB Updated
```

---

# 🛡 SECTION 7 — GOVERNANCE FLOWS

## MEDICAL GOVERNANCE FLOW
```
Action Triggered → Role Validation → STL Verification → AI Safety Check → Fraud Detection → Audit Logging → Approval/Rejection
```

---

# 🚨 SECTION 8 — AI EMERGENCY ESCALATION FLOW
```
Critical Symptoms Detected → Risk Level = High → Emergency AI Triggered → Hospital Routing → Ambulance Recommendation → Emergency Contacts Alerted → DMO Monitoring Enabled
```

---

# 📊 SECTION 9 — STL VALIDATION FLOWS
```
Action Requested → STL Level Checked → Permission Validation → Governance Rules Applied → Access Granted/Denied
```

---

# 🔔 SECTION 10 — NOTIFICATION FLOWS

**Notification Types:**
| Type | Purpose |
|---|---|
| SMS | OTP/emergency |
| Push | reminders |
| Email | reports |
| WhatsApp | alerts |

**Appointment Reminder Flow:**
```
Appointment Created → Reminder Scheduled → 24 Hour Reminder → 1 Hour Reminder → Doctor Reminder → Follow-up Reminder
```

---

## 🧠 PROFESSIONAL TIP

Developer ko features se zyada workflows important lagte hain — kyunki:
```
workflow = actual system behavior
```

---

## 📂 FINAL OUTPUT FILE
`WMS_User_Flows`

## ✅ AFTER THIS PHASE
Next: `PHASE 4 — WMS_Modules_Master_Document`

---

*Saved verbatim: 2026-05-07*
