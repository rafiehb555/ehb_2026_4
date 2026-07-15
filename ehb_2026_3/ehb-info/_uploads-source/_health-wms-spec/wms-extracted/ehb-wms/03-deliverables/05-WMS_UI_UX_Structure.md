# 🎨 WMS_UI_UX_Structure

> **Document Type:** Phase 5 Deliverable — UI/UX Master Specification
> **Module:** WMS — EHB 9101
> **Status:** v1.0 — LOCKED 2026-05-07
> **Audience:** UI/UX designers · Frontend devs · Mobile devs · Product

---

## 🧠 GOLDEN RULE

Healthcare UI must be: **clean · simple · fast · accessible · emergency-friendly**.

---

## 📋 TABLE OF CONTENTS

1. [Design System](#1-design-system)
2. [Navigation Structure](#2-navigation-structure)
3. [Patient App Screens](#3-patient-app-screens)
4. [Doctor App Screens](#4-doctor-app-screens)
5. [Hospital Panel Screens](#5-hospital-panel-screens)
6. [Admin Panel Screens](#6-admin-panel-screens)
7. [Component Library](#7-component-library)
8. [Accessibility Standards](#8-accessibility)
9. [Emergency UX Patterns](#9-emergency-ux)
10. [Multi-Language & Localization](#10-localization)

---

## 1. Design System

### 1.1 Brand Colors (EHB-aligned)
| Token | Hex | Usage |
|---|---|---|
| `--ehb-red` | #E53935 | Emergency, critical alerts |
| `--ehb-blue` | #29ABE2 | Primary actions, doctor brand |
| `--ehb-green` | #22B14C | Success, healthy status |
| `--ehb-orange` | #F59E0B | Warnings, pending status |
| `--ehb-gradient` | `linear-gradient(135deg, #E53935, #F59E0B 25%, #22B14C 50%, #29ABE2 75%)` | Hero sections |

### 1.2 STL Color Palette
| STL | Color | Hex |
|---|---|---|
| L1 | Gray | #9CA3AF |
| L2 | Light purple | #A78BFA |
| L3 | Light blue | #60A5FA |
| L4 | Light green | #34D399 |
| L5 | Yellow | #FBBF24 |
| L6 | Orange | #F59E0B |
| L7 | Emerald | #10B981 |
| L8 | Blue | #3B82F6 |
| L9 | Purple | #8B5CF6 |
| L10 | Pink | #EC4899 |

### 1.3 Typography
- **Family:** Inter (system fallback)
- **Headings:** 32 / 24 / 20 / 18 / 16 px (h1 → h5)
- **Body:** 16px (mobile), 14px (desktop)
- **Caption:** 12px
- **Line height:** 1.5 base, 1.2 for headings

### 1.4 Themes
- **Light mode** (default for medical clarity)
- **Dark mode** (night shifts)
- **High-contrast mode** (accessibility)

### 1.5 Spacing Grid
4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 px

---

## 2. Navigation Structure

### 2.1 Patient App (Bottom Tab Bar — 5 tabs)
```
🏠 Home  |  📅 Appointments  |  🆘 SOS (large center)  |  💊 Health  |  👤 Profile
```

### 2.2 Doctor App (Bottom Tab Bar — 5 tabs)
```
📋 Queue  |  📅 Schedule  |  🩺 Consultations  |  💰 Earnings  |  👤 Profile
```

### 2.3 Hospital Panel (Side Nav — 7 items)
```
Dashboard · Doctors · Beds & ICU · Emergency · Pharmacy · Lab · Analytics
```

### 2.4 Admin Panel (Side Nav — 9 items)
```
Overview · Users · Hospitals · Governance · AI Monitoring · STL · Audit · Franchise · Settings
```

### 2.5 Universal Patterns
- Hamburger menu (secondary actions)
- Search bar (top, sticky)
- Notification bell (top-right)
- Profile avatar (top-right)
- Emergency SOS button (always accessible — bottom or floating)

---

## 3. Patient App Screens

### 3.1 Dashboard
**Purpose:** At-a-glance health hub.
**Components:**
- Welcome banner with name + STL badge
- Next appointment card (with countdown)
- Active prescription reminders
- AI assistant entry point
- Recent reports card (last 3)
- Health tip of the day
- Emergency SOS button (sticky bottom)
**Actions:** Tap card → detail; tap AI → chat; tap SOS → emergency flow
**Permissions:** Patient L0+
**APIs:** `GET /patients/me`, `GET /appointments/me?status=upcoming`, `GET /patients/me/reports?limit=3`

### 3.2 Appointments
**Purpose:** Manage upcoming + past appointments.
**Components:**
- Tab: Upcoming / Past
- List card: Doctor name, specialty, date, mode (in-person/video), STL badge
- "+ Book new" button (FAB)
- Filter by doctor/specialty/date
**Actions:** Tap card → detail (reschedule, cancel, join video, navigate)
**Permissions:** Patient L1+
**APIs:** `GET /appointments/me`

### 3.3 AI Assistant
**Purpose:** Chat-based symptom checker + health Q&A.
**Components:**
- Chat thread (user bubbles right, AI left)
- Voice input button
- Quick suggestion chips (e.g., "I have a fever")
- AI confidence indicator
- "Talk to doctor" CTA when AI confidence low
- Emergency banner if critical signal detected
**Actions:** Type/voice query → AI response; CTA → book appointment / SOS
**Permissions:** Patient L0+ (rate-limited free tier: 5/day)
**APIs:** `POST /ai/symptom/analyze`

### 3.4 Reports
**Purpose:** Medical history timeline.
**Components:**
- Timeline view (newest first)
- Filter: Lab / Consultation / Prescription / Insurance / All
- Card: Date, type, provider, brief
- "AI Summary" button per report
- Share button (consent flow)
**Actions:** Tap → detail view; AI Summary → modal; Share → consent picker
**Permissions:** Patient L1+
**APIs:** `GET /patients/me/reports`, `GET /patients/me/reports/{id}`

### 3.5 Emergency
**Purpose:** Trigger emergency assistance.
**Components:**
- Large red SOS button (hold 3 sec to activate, vibration feedback)
- Emergency type chips (cardiac, accident, breathing, other)
- Emergency contacts list (with quick-call buttons)
- "What's nearby" map (hospitals, pharmacies)
- Active emergency status (if SOS triggered) with live ETA
**Actions:** Hold SOS → trigger; contact tap → call; map tap → directions
**Permissions:** All
**APIs:** `POST /emergency/sos`, WebSocket `/ws/emergency/{case_id}`

---

## 4. Doctor App Screens

### 4.1 Patient Queue
**Purpose:** Today's patients sorted by urgency.
**Components:**
- Filter: All / Urgent / Scheduled / Walk-in
- Card: Patient name, symptom hint, time, AI urgency tag
- Quick actions: Start consultation / View history / Reschedule
**APIs:** `GET /doctors/me/queue`

### 4.2 Schedule
**Purpose:** Calendar of availability + bookings.
**Components:**
- Week view + day view
- Color coding: Available / Booked / Blocked
- Add/Block slot button
- Bulk recurring slot setter
**APIs:** `GET /doctors/me/schedule`, `POST /doctors/me/schedule`

### 4.3 Consultation Room
**Purpose:** Live consultation interface (in-person or video).
**Components:**
- Patient summary panel (left)
- Notes editor (center)
- AI suggestions panel (right, collapsible)
- Prescription editor (modal)
- Lab order button
- Video tile (if telemedicine)
- "Complete consultation" button
**APIs:** `POST /doctors/me/consultations`, `GET /patients/{id}`, telemedicine WS

### 4.4 Prescription Editor
**Purpose:** Create + sign digital prescription.
**Components:**
- Medication search (autocomplete)
- Dosage / duration / instructions per item
- AI safety warnings (interactions, allergies)
- Sign button (PIN/biometric)
- Preview with QR code
**APIs:** `POST /doctors/me/prescriptions`

### 4.5 Earnings
**Purpose:** Track income + payouts.
**Components:**
- Total this month
- Breakdown by appointment type
- Pending payouts
- STL impact on earnings
- Export button
**APIs:** `GET /doctors/me/earnings`

---

## 5. Hospital Panel Screens

### 5.1 Dashboard
**Purpose:** At-a-glance hospital state.
**Components:** ICU occupancy gauge, bed availability heatmap, emergency load chart, today's revenue, staff on-shift count
**APIs:** `GET /hospitals/me/dashboard`

### 5.2 Beds & ICU
**Purpose:** Real-time bed management.
**Components:** Floor map, bed-by-bed status, color-coded (free/occupied/cleaning/reserved), allocation form
**APIs:** `GET /hospitals/me/beds`, `POST /hospitals/me/beds/allocate`

### 5.3 Doctors
**Purpose:** Manage affiliated doctors.
**Components:** Doctor list with STL, performance metrics, schedule overview, approve/suspend actions
**APIs:** `GET /hospitals/me/doctors`

### 5.4 Emergency Center
**Purpose:** Real-time emergency intake.
**Components:** Active dispatches (live map), pre-alerts queue, ER capacity, specialist on-call list
**APIs:** `GET /hospitals/me/emergencies`, WS `/ws/emergency/hospital/{id}`

### 5.5 Pharmacy & Lab
**Purpose:** Internal pharmacy + lab management.
**Components:** Inventory, pending orders, today's tests, low-stock alerts
**APIs:** `GET /hospitals/me/pharmacy/inventory`, `GET /hospitals/me/lab/tests`

### 5.6 Analytics
**Purpose:** Hospital performance.
**Components:** Revenue, occupancy trends, doctor performance, patient satisfaction, emergency response times
**APIs:** `GET /analytics/dashboards/hospital`

---

## 6. Admin Panel Screens

### 6.1 Overview
**Purpose:** Platform-wide health.
**Components:** Total users by role, active sessions, today's transactions, system health, AI request volume

### 6.2 User Management
**Purpose:** Search + manage all users.
**Components:** Search + filter, user detail view, role assignment, suspension actions

### 6.3 Hospital Management
**Purpose:** Onboard + monitor hospitals.
**Components:** Hospital list, applications queue, STL distribution, activation toggles

### 6.4 Governance Center
**Purpose:** EGCF rules, fraud cases, complaints.
**Components:** Pending approvals, ERFIS fraud queue, DMO complaints, governance rule editor

### 6.5 AI Monitoring
**Purpose:** AI health + tuning.
**Components:** Per-model health score, confidence distribution, hallucination flag rate, override panel

### 6.6 STL Controls
**Purpose:** STL system management.
**Components:** STL distribution chart, manual override (audit-logged), formula viewer

### 6.7 Audit Search
**Purpose:** Find any action ever taken.
**Components:** Multi-field search, timeline view, export

### 6.8 Franchise View
**Purpose:** Franchise tree + revenue.
**Components:** Hierarchy tree (Global → Master → Sub → Agent), revenue waterfall, regional STL maps

---

## 7. Component Library

| Component | Purpose | Variants |
|---|---|---|
| Button | Primary action | Primary / Secondary / Danger / Ghost / Icon-only |
| Card | Content grouping | Default / Elevated / Outlined / Interactive |
| Badge | Status indicator | STL bands / Status dots / Count |
| Modal | Focused action | Confirm / Form / Detail / Fullscreen (mobile) |
| Toast | Notification | Success / Warning / Error / Info |
| Input | Form field | Text / Number / Date / OTP / Password / Search |
| Select | Choice | Dropdown / Multi-select / Searchable / Autocomplete |
| Table | Data display | Sortable / Filterable / Paginated |
| Tab | Navigation | Top / Bottom / Pills |
| FAB | Floating action | Single / Speed dial |
| SOS Button | Emergency | Always-visible variant |
| STL Chip | Trust display | All 10 levels |
| Avatar | User identity | With STL halo |
| Empty State | Zero data | Illustrated + CTA |
| Loading | Skeleton screens | Per content type |

---

## 8. Accessibility Standards

| Standard | Requirement |
|---|---|
| WCAG | AA minimum, AAA for emergency screens |
| Color contrast | 4.5:1 for text, 3:1 for icons |
| Touch targets | Minimum 44×44 px |
| Screen reader | All interactive elements labeled |
| Keyboard nav | Full app navigable via keyboard |
| Captions | Live captions in telemedicine |
| Font scaling | Support up to 200% without breaking layout |
| Voice control | OS-level support (iOS Voice Control, Android) |

---

## 9. Emergency UX Patterns

| Pattern | Detail |
|---|---|
| **SOS button** | Always visible — bottom of every screen for Patient app |
| **Hold-to-trigger** | 3 sec hold required (anti-accidental) |
| **Visual feedback** | Pulse + vibration on press |
| **One-tap call** | Direct dial to local emergency number as fallback |
| **Voice trigger** | "Hey EHB, emergency" via OS voice assistant |
| **High contrast mode** | Auto-activate during active emergency |
| **Simplified screens** | Strip non-essential UI during active emergency |
| **Family auto-notify** | SMS to emergency contacts even before user confirms |

---

## 10. Localization

### Languages (Phase 1: Pakistan)
- English (en) — default
- Urdu (ur) — local
- Arabic (ar) — Phase 2 expansion

### Localization Targets
- All UI labels
- Date/time formats
- Currency formats
- Number formats
- Right-to-left (RTL) support for Urdu/Arabic
- Voice prompts
- AI response language matching user's selection

### Cultural Adaptations
- Female doctor preference toggle (cultural sensitivity)
- Local healthcare term mapping
- Local emergency number routing

---

## 📂 FILE METADATA

```yaml
filename: WMS_UI_UX_Structure
phase: 5
version: 1.0
status: LOCKED
date_locked: 2026-05-07
screens_documented: 30+
component_library_items: 15
languages_planned: 3 (en, ur, ar)
accessibility_target: WCAG AA (AAA for emergency)
note: Mockups and visual designs separate — pair with frontend-design skill.
```

---

*WMS_UI_UX_Structure v1.0 · LOCKED 2026-05-07*
