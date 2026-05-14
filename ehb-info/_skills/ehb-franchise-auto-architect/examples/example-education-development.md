# Example: Education industry development (auto-skill output)

> This shows what the skill auto-generates when founder says: *"Education industry ka full development karo"*

---

## Context summary (auto-detected by skill)

```
Industry: Education (code: EDU)
Pillar: 1 of 3 (Health deferred)
Phase 1 active: YES (pilot pillar)
Existing canonicals applied:
  - EHB-FRANCHISE-CANONICAL-V2.md v2.1 (5+1 hierarchy · revenue split)
  - EHB-CRB-INDUSTRY-FOUNDATION.md (CRB scope · serial format)
  - EHB-PILOT-SERVICE-CATALOG.md (12 services drafted)
  - PHASE-1-MES-ARCHITECTURE.md v1.2 (14 tables · 15 endpoints)

Drift check: ✅ no conflicts detected
Pilot critical: YES (Education is one of 2 active pillars)
```

---

## 17-section auto-output

### 1 · Project Overview
Education industry within EHB · teaching/tutoring services · pillar 1 of 3 (Health deferred per Q13.3).

### 2 · Project Goals
- Pilot 5-Sub Education across 5 cities by June 5
- 50 customer orders month 1 (target)
- NPS ≥ 40 in 30 days
- Average order value PKR 5K-30K depending on service

### 3 · User Types
| Role | Source |
|------|--------|
| Customer (student/parent) | Universal |
| Teacher (service provider) | Education-specific · HEC verified |
| Sub (Education-focused) | Universal franchise tier · pilot specialty |
| Master (territory) | Universal franchise tier |
| CRB Verifier (Education) | Department · checks HEC equivalence |

### 4 · Features List

Phase 1 (active in pilot):
- Service browse (12 Education services)
- Order placement + JazzCash payment
- Sub assigns teacher
- Session delivery (offline · in-person)
- Customer rating
- Settlement (5-way + Sub internal)
- Complaints

Phase 2 (post-pilot):
- Calendar booking system
- Zoom/Google Meet integration
- Course progress tracker
- Teacher matching AI
- Session recordings
- Group classes

### 5 · User Flow
```
Customer flow:
  Browse Education services → Filter by city → Select service →
  Register if new (CNIC + OTP) → Place order → Pay JazzCash →
  Sub assigns teacher → Session occurs → Rate + settle

Teacher onboarding:
  Sub recruits teacher → Sub registers teacher in dashboard →
  CRB verifies HEC equivalence + degree → Teacher activated →
  Sub assigns first order

Sub onboarding (Education-focused):
  Standard 7-step (per canonical §5) +
  Education-specific 5-day training (HEC compliance · teacher hiring · quality control)
```

### 6 · Pages & Screens

Customer-facing:
- `/edu` Education industry landing page
- `/edu/services` Browse with filter (subject · grade · city · price)
- `/edu/service/[id]` Service detail (Sub info · teacher · price · reviews)
- `/edu/book` Order placement
- `/order/[id]/track` Track session

Sub-facing:
- `/sub/edu/teachers` Teacher roster (5-15 teachers per Sub)
- `/sub/edu/orders` Education-specific order queue
- `/sub/edu/quality` Education quality metrics

CRB-facing:
- `/crb/queue?type=teacher` Teacher verification queue (HEC checks)

### 7 · Database
✅ All MES v1.2 tables sufficient. Industry metadata stored as JSONB on `orders.payload_json`:
```json
{
  "industry": "EDU",
  "service_subtype": "math_tuition",
  "grade_level": "FSC",
  "session_type": "in_person",
  "teacher_id": "uuid",
  "schedule": "Mon Wed Fri 4pm"
}
```

NO new tables needed for Phase 1.

### 8 · API
✅ All MES v1.2 endpoints sufficient. Industry-specific data via `payload_json`. Phase 2 adds:
- `GET /api/v1/edu/teachers/:sub_id` (teacher roster per Sub)
- `POST /api/v1/edu/sessions/:id/recording` (Phase 2)

### 9 · AI Logic
Phase 1: 4 hard-coded fraud rules (universal · DUP_DEVICE · HIGH_REFUND · COMPLAINT_CLUSTER · VELOCITY).
Phase 2: Teacher-student match AI · learning outcome predictor · attendance anomaly detection.

### 10 · Admin Controls
- Master sees all Subs in territory + their teachers
- Sub sees own teachers + own orders
- CRB verifies new teachers (HEC equivalence mandatory · Phase 2 video credential check)
- Customer files complaint about teacher → Sub responds 4h → Master 4h → HQ Operations

### 11 · Security Requirements
- Teacher: HEC degree verification (mock W2 · real Phase 2)
- Customer: CNIC NADRA Verisys (universal)
- Session location: address verification before in-person
- Recording (Phase 2): explicit consent per PDPB 2023

### 12 · Integrations
Phase 1: AWS SES (email) · Local SMS (Telenor) · Google Maps (find tutor near me) · JazzCash (payment).
Phase 2: Zoom API · Google Meet · YouTube (educational content).

### 13 · Automation Rules
- Daily cron 00:00 PKT: STL Score recompute (Education-specific weighting? Same as universal · Round 7 lock)
- 4h escalation cron: complaints (universal)
- Teacher inactivity check: weekly · auto-pause if no orders 90 days

### 14 · Revenue Model
✅ Standard 50/20/10/10/10 + Sub internal 40/25/15/10/10. Education-specific:
- Course refund: pro-rata if course incomplete (vs full refund for failed delivery)
- Subscription model (Phase 2): monthly recurring · auto-billing

### 15 · Development Phases
| Sprint | Education-specific tasks |
|--------|---------------------------|
| W1 | Universal foundation (auth · franchises) — Education uses standard schema |
| W2 | Universal trust (STL · complaints · CRB basic for users) |
| W3 | Universal treasury (payment · settlement · refund) |
| W4 | Industry polish: Education landing page · service catalog seed · 5 Subs onboarded |

### 16 · Testing Requirements
- Education-specific E2E: customer books math tuition → Sub assigns teacher → session held → rated → settled
- Refund scenarios: course incomplete · teacher no-show · quality issue
- HEC verification mock test
- Mobile responsive (Pakistan majority Android)

### 17 · Deployment
✅ Same DO Droplet as universal · no Education-specific deployment needs.

---

## Files to create/update

```
ehb-info/3-departments/industries/EDU.md                  ← NEW · industry canonical
ehb-info/4-flows/USER-STORIES.md                          ← UPDATE · append EDU stories
ehb-info/0-index/AGENT-CONTEXT-BUNDLE.md                  ← UPDATE · pointer added
ehb-info/0-index/CHANGE-LOG.md                            ← UPDATE · Round 18 entry
```

---

## Founder questions auto-detected (none in this case)

✅ All Education industry decisions covered by existing locked canonicals + Pilot Service Catalog.

If user said: *"Health industry develop karo"*
→ Skill would detect Q13.3 lock (Health = Phase 2)
→ Ask: "Health is Phase 2 deferred per Q13.3. Phir bhi develop karain · Phase 2 reference doc bana doon? Ya pilot ko priority dein?"

---

## Pilot critical gate

✅ YES — Education is one of 2 active pilot pillars. Build aligned with W1-W4 sprint plan.

---

## Recommended next action

Founder picks one:
- (A) Approve and create files automatically
- (B) Edit Service Catalog draft first (24 services already drafted)
- (C) Defer to post-pilot (only Business pillar in pilot)

Default: (A) — Education already locked as pilot pillar.
