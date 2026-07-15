# User Stories Template (per industry/department)

> Auto-generate user stories using these patterns when founder asks "[X] ke user stories banao"

---

## STANDARD FORMAT

```
As a [role], I want to [action], so that [outcome].

Acceptance criteria:
  - [Criterion 1: specific · measurable]
  - [Criterion 2: specific · measurable]
  - [Criterion 3: specific · measurable]

Pilot critical: [Yes / No]
Sprint: [W1 / W2 / W3 / W4 / Phase 2]
```

---

## ROLE TEMPLATES (use these for ANY industry/department)

### Customer (universal · all industries)

US-CUST-1: Discover services
```
As a customer, I want to browse services in my city by industry, so that I can find what I need.
Acceptance criteria:
  - Filter by industry (Education / Business)
  - Filter by city (5 pilot cities)
  - See Sub STL badge + verified status + price
  - See min 5 services per industry-city combination
Pilot critical: YES · Sprint: W4 (frontend)
```

US-CUST-2: Place order
```
As a customer, I want to order a service after registration, so that I can receive value.
Acceptance criteria:
  - Register with CNIC + phone OTP
  - Select service · enter address · pay JazzCash
  - Funds enter escrow (held until delivery)
  - Receive confirmation + order ID
Pilot critical: YES · Sprint: W3 (backend) + W4 (frontend)
```

US-CUST-3: Track order
```
As a customer, I want to see my order status, so that I know what's happening.
Acceptance criteria:
  - Order timeline: pending → paid → assigned → delivered → settled
  - SLA timer visible
  - Notification on each transition (in-app + SMS)
Pilot critical: YES · Sprint: W4
```

US-CUST-4: Rate Sub
```
As a customer, I want to rate the Sub after delivery, so that quality is recorded.
Acceptance criteria:
  - 1-5 star rating mandatory before settlement releases
  - Optional comment
  - Rating feeds Sub's Performance Score (Rating component 30%)
Pilot critical: YES · Sprint: W2 (Score) + W4 (UI)
```

US-CUST-5: File complaint
```
As a customer, I want to file a complaint if service was poor, so that I get resolution.
Acceptance criteria:
  - Form: category · description · attach proof
  - Sub notified within 5 min
  - 48h SLA · auto-escalate if Sub doesn't respond
  - Status visible in customer dashboard
Pilot critical: YES · Sprint: W2
```

---

### Sub Franchise (universal · all industries)

US-SUB-1: Manage order queue
```
As a Sub, I want to see all incoming orders for my territory, so that I can dispatch them.
Acceptance criteria:
  - Real-time order list (poll 30s · or websocket Phase 2)
  - Filter: pending / assigned / in-progress / delivered
  - Action: assign to staff · update status · upload delivery proof
Pilot critical: YES · Sprint: W2-W4
```

US-SUB-2: Manage team
```
As a Sub owner, I want to manage my Sales/Support/Office staff, so that I can run operations.
Acceptance criteria:
  - Add team member · assign role · set salary
  - Internal split disbursement (40/25/15/10/10) auto-tracked
  - Disbursement within 7 days · late = -50% routing penalty
Pilot critical: YES · Sprint: W3 (treasury wiring)
```

US-SUB-3: Respond to complaints
```
As a Sub, I want to respond to customer complaints within 4h, so that I avoid escalation.
Acceptance criteria:
  - Complaint queue with SLA timers (red if <30 min)
  - Action: respond · resolve · request more info · escalate
  - 4h auto-escalation to Master if no response
Pilot critical: YES · Sprint: W2
```

US-SUB-4: Monitor Score
```
As a Sub, I want to see my Performance Score daily, so that I can improve.
Acceptance criteria:
  - Display: current Score · STL band · trend (last 30 days)
  - Component breakdown (Rating · Speed · Completion · Complaints)
  - Score < 60 alert with specific action items
Pilot critical: YES · Sprint: W2 (Score cron) + W4 (UI)
```

US-SUB-5: Withdraw earnings
```
As a Sub owner, I want to withdraw my wallet balance, so that I receive my income.
Acceptance criteria:
  - Wallet balance visible
  - Withdrawal cap based on STL (50K low → 20M STL10 daily · F2 lock)
  - Bank transfer or JazzCash · 1-2 day settlement
Pilot critical: PHASE 2 (W3+ wiring partial · full Phase 2)
```

---

### Master Franchise (universal)

US-MASTER-1: Oversee Subs
```
As a Master, I want to see all Subs in my territory, so that I can monitor performance.
Acceptance criteria:
  - List of 25 Subs (max) with each Sub's: revenue · score · open complaints
  - Filter by score band · industry · zone
  - Click into Sub for detailed view
Pilot critical: YES · Sprint: W4
```

US-MASTER-2: Approve Sub applications
```
As a Master, I want to review and approve new Sub applications, so that I control my territory.
Acceptance criteria:
  - Application queue with candidate details + assessment scores
  - Action: approve · reject · interview · request more info
  - 7-step Sub onboarding flow per canonical §5
Pilot critical: PHASE 2 (manual in pilot · automated post-pilot)
```

US-MASTER-3: Resolve escalated complaints
```
As a Master, I want to resolve complaints escalated from Subs within 4h, so that customer trust is maintained.
Acceptance criteria:
  - Escalated complaint queue with SLA timers
  - Action: investigate · resolve · further escalate to HQ Operations
  - Audit trail of resolution
Pilot critical: YES · Sprint: W2
```

US-MASTER-4: Monitor territory revenue
```
As a Master, I want to see my territory's revenue, so that I can plan growth.
Acceptance criteria:
  - Revenue chart (last 30 days · 90 days · YTD)
  - 10% Master share calculated automatically
  - Breakdown by Sub
Pilot critical: YES · Sprint: W4 (dashboard)
```

US-MASTER-5: Renewal eligibility
```
As a Master, I want to know my renewal status, so that I plan for next term.
Acceptance criteria:
  - Display: years remaining · Score history · revenue growth %
  - Renewal criteria: Score ≥80 + 25% revenue growth + no major violations
  - Renewal fee: 50% of original (PKR 100K)
Pilot critical: PHASE 2
```

---

### CRB Verifier (department · universal scope)

US-CRB-1: Receive verification request
```
As a CRB verifier, I want to see incoming verification requests, so that I can act within SLA.
Acceptance criteria:
  - Queue filtered by region · type (user/product/brand/profile/etc.)
  - SLA timers visible (4h initial)
  - Action: approve · reject · request more info · escalate
Pilot critical: YES (basic) · W2 (CRB user verify only) · Phase 2 (8 entity types)
```

US-CRB-2: Run NADRA Verisys
```
As a CRB verifier, I want to run CNIC verification automatically, so that I can decide quickly.
Acceptance criteria:
  - Click "Verify CNIC" → call NADRA Verisys API (mock W2 · real Phase 2)
  - Result: verified / failed / not found
  - Auto-attach to verification record
Pilot critical: YES · Sprint: W2 (mock)
```

US-CRB-3: Escalate suspicious cases
```
As a CRB verifier, I want to escalate fraud-suspect cases, so that PSS reviews them.
Acceptance criteria:
  - Click "Escalate" → routes to PSS queue
  - Reason field mandatory
  - Audit trail of escalation
Pilot critical: PHASE 2
```

---

### Service Provider (per-industry · e.g. teacher · doctor · CA)

Generic template (substitute industry-specific role):

US-PROV-1: List service
```
As a [provider type · e.g. teacher · doctor · CA], I want to list my services on EHB, so that customers can find me.
Acceptance criteria:
  - Provide credentials (industry-specific: HEC/PMDC/ICAP)
  - Set service catalog (5-15 services from industry list)
  - Set pricing within industry range
  - Get verified by CRB before going live
Pilot critical: PARTIAL (Phase 1 manual via Sub) · Phase 2 self-serve
```

US-PROV-2: Accept assignments
```
As a service provider, I want to accept order assignments from my Sub, so that I can deliver.
Acceptance criteria:
  - Assignment notification (in-app + SMS)
  - Accept/decline within 30 min · auto-reassign if declined
  - Customer contact info shared after acceptance
Pilot critical: PHASE 2
```

---

### EHB Core / Founder (universal)

US-CORE-1: Monitor system health
```
As Core/Founder, I want to see the entire ecosystem health, so that I can spot issues.
Acceptance criteria:
  - National-scale: revenue · # franchises · # orders · # complaints
  - 5/5 KPI gate progress (NPS · refund · settlement · SLA · uptime)
  - Drill into any tier for details
Pilot critical: YES · Sprint: W4 (admin dashboard)
```

US-CORE-2: Approve permanent ban
```
As Core, I want to be the ONLY authority who permanently bans franchises, so that fairness is preserved.
Acceptance criteria:
  - Permanent ban request queue
  - Recommendation chain: Master → Corporate → Country → Core
  - Action: approve ban · reject · request more info
  - Audit trail mandatory
Pilot critical: PHASE 2 (no permanent bans expected in 30-day pilot)
```

US-CORE-3: Emergency shutdown
```
As Core, I want to globally freeze payouts in emergencies, so that I protect treasury.
Acceptance criteria:
  - Single-button "Freeze global payouts" with confirmation
  - All settlements paused
  - Notification to all tiers within 1h
  - Audit trail mandatory
Pilot critical: SAFETY · Sprint: W4
```

---

## PER-INDUSTRY OVERLAYS (industry-specific stories)

### Education-specific

US-EDU-CUST-1: Book session
```
As a parent/student, I want to book a tutoring session with a specific time slot, so that I can plan.
Acceptance criteria:
  - Calendar view of teacher availability
  - Book session → enter Zoom link (Phase 2) · physical address (Phase 1)
  - Reschedule allowed up to 24h before
Pilot critical: PARTIAL (Phase 1 manual) · Phase 2 calendar
```

### Business-specific

US-BUS-CUST-1: Track tax filing status
```
As a business customer, I want to track my tax filing status, so that I know it's done.
Acceptance criteria:
  - Status: docs submitted · verified · filed with FBR · acknowledged
  - Upload documents securely (PII handled per PDPB 2023)
  - Receipt of FBR submission
Pilot critical: YES · Sprint: W4
```

---

## OUTPUT FORMAT

Save user stories to:
```
ehb-info/4-flows/USER-STORIES.md (existing master file · append per industry)
```

Or per-industry:
```
ehb-info/3-departments/industries/[CODE]-USER-STORIES.md
```

---

## SPRINT MAPPING (which week to build)

| Story type | Sprint |
|------------|--------|
| Auth · users · franchises | W1 |
| Score · complaints · CRB basic · escalation | W2 |
| Wallet · escrow · settlement · refund | W3 |
| Dashboards · onboarding · UAT | W4 |
| Advanced (multi-tier · AI · Phase 2) | Phase 2 |
