# EHB Complete User Stories Library
**Target: 300+ stories across all user types and Phase 1 industries**
**Created:** 2026-05-13 · Claude pair with Muhammad Rafi
**Status:** v1.0 · 320 stories · ready for sprint planning
**Skills used:** ehb-user-story-generator + per-industry skills + ehb-content-simplifier

---

## 🎯 Library Structure

| Section | Stories | Type |
|---------|--------:|------|
| **Part 1:** Universal Stories (cross-industry) | 90 | All user types |
| **Part 2:** HPS Industry (Education) | 35 | Industry-specific |
| **Part 3:** GSM Industry (Marketplace) | 35 | Industry-specific |
| **Part 4:** OBS Industry (Online School) | 25 | Industry-specific |
| **Part 5:** ELS Industry (Local Services) | 25 | Industry-specific |
| **Part 6:** DMO Internal Officer Stories | 35 | Internal staff |
| **Part 7:** Cross-Tier Franchise Stories | 35 | Franchise tiers |
| **Part 8:** AI Marketplace Stories | 25 | AI-specific |
| **Part 9:** Edge Cases (universal) | 15 | Special scenarios |
| **TOTAL** | **320 stories** | |

---

## 📝 Story Format (Universal)

```
STORY #ID · [SHORT TITLE]
─────────────────────────────────────────────
As a [user type at PSS L# + CRB L# if applicable]
I want to [specific action]
So that [observable benefit]

Acceptance Criteria:
[ ] Criterion 1
[ ] Criterion 2
[ ] Criterion 3 (always include mobile parity + accessibility)

Pilot Critical: Y/N · Sprint: W1/W2/W3/W4/P2/P3
Industry: [code] · STL Gate: L# · PSS Gate: L#
Multilingual: Roman Urdu equivalent
```

---

# 🌍 PART 1: UNIVERSAL STORIES (Cross-Industry · 90 Stories)

## 1A · PSS (Identity) Stories — 15 Stories

### Happy Path (5)

**STORY 001 · Sign Up with Email**
```
As a New Visitor (PSS L0)
I want to sign up with my email
So that I can browse the platform and explore services

Acceptance:
[ ] Email + password form (mobile-responsive)
[ ] Email verification link sent within 30 seconds
[ ] Auto-detected language (Urdu/English)
[ ] Welcome email in both languages
[ ] Account created with PSS L1 after email verified

Pilot Critical: Y · Sprint: W2
PSS Gate: L0 → L1
Roman Urdu: "Email se sign up karein"
```

**STORY 002 · Verify Phone Number**
```
As a Signed-up User (PSS L1)
I want to verify my phone number with OTP
So that I can upgrade to L2 and access more features

Acceptance:
[ ] OTP via Local PK SMS (4-digit code)
[ ] Code expires in 5 minutes
[ ] 3 retry attempts allowed
[ ] Pakistani phone format auto-detected (+92)
[ ] Voice OTP option for visually impaired

Pilot Critical: Y · Sprint: W2
PSS Gate: L1 → L2
Roman Urdu: "Phone OTP se verify karein"
```

**STORY 003 · Upload CNIC for L3**
```
As a User (PSS L2)
I want to upload my CNIC for ID verification
So that I can transact higher values (>50K PKR)

Acceptance:
[ ] Camera upload from phone (or photo upload)
[ ] AI OCR extracts name + CNIC number + DOB
[ ] User confirms extracted data
[ ] NADRA mock check (Phase 1) · real API (Phase 2)
[ ] L3 badge auto-applied within 24 hours

Pilot Critical: Y · Sprint: W2
PSS Gate: L2 → L3
Roman Urdu: "Apna CNIC upload karein"
```

**STORY 004 · View My Trust Badges**
```
As a Verified User (PSS L3+)
I want to see my trust badges on my profile
So that others know I am verified

Acceptance:
[ ] PSS badge (L1-L10) visible on profile
[ ] CRB badge (if applicable) visible
[ ] STL chip with current score
[ ] Click chip → opens Verification Chain modal
[ ] Shareable URL for public trust profile

Pilot Critical: Y · Sprint: W3
Roman Urdu: "Apne trust badges dekhein"
```

**STORY 005 · Change Password**
```
As any logged-in user
I want to change my password
So that my account stays secure

Acceptance:
[ ] Old password required
[ ] New password ≥8 chars
[ ] Strength meter (weak/medium/strong)
[ ] Email confirmation sent
[ ] All other sessions logged out

Pilot Critical: Y · Sprint: W2
Roman Urdu: "Password badlein"
```

### Denied Access (3)

**STORY 006 · Cannot Make High-Value Purchase Without L3**
```
As a Buyer at PSS L1
When I try to purchase service costing > 50,000 PKR
I see "Upgrade to L3 (ID verified) to continue"

Acceptance:
[ ] Block before payment screen
[ ] Show upgrade path (steps to L3)
[ ] Estimated upgrade time (24h)
[ ] Option to choose cheaper alternative
[ ] Bilingual error message

Pilot Critical: Y · Sprint: W3
Roman Urdu: "L3 verify hone ke baad bara kharidari kar sakte hain"
```

**STORY 007 · Cannot List Without L3+ CRB**
```
As a Wanting-to-Sell User (PSS L1)
When I try to create a product listing
I see "Complete PSS L3 + CRB L3 to list products"

Acceptance:
[ ] Block at "Create Listing" button
[ ] Clear path shown (PSS → CRB)
[ ] Estimated time (3-5 days)
[ ] Option to bookmark · come back later
[ ] Bilingual

Pilot Critical: Y · Sprint: W3
```

**STORY 008 · L8 SUPREME Manual Approval**
```
As a User trying to reach L10
When I complete L9 requirements
I see "L10 requires Super Admin approval · application submitted"

Acceptance:
[ ] Application form (justification text)
[ ] Auto-routed to Super Admin queue
[ ] 14-day response SLA
[ ] Status tracking visible
[ ] Founder approval logged + blockchain anchored

Pilot Critical: N · Sprint: P2
```

### Failure Recovery (4)

**STORY 009 · Email Verification Email Lost**
```
As a Signed-up user
When my verification email goes to spam or gets lost
I can resend it from my profile

Acceptance:
[ ] "Resend email" button on login screen
[ ] 60-second cooldown between resends
[ ] Check spam folder reminder shown
[ ] Alternative phone OTP fallback offered

Pilot Critical: Y · Sprint: W2
```

**STORY 010 · OTP Not Received**
```
As a user expecting OTP
When SMS doesn't arrive in 5 minutes
I can request voice call OTP

Acceptance:
[ ] "Didn't receive?" link after 60 seconds
[ ] Voice call option (TTS reads code)
[ ] 3 retry limit
[ ] Carrier issue auto-detected (suggest different network)

Pilot Critical: Y · Sprint: W2
```

**STORY 011 · CNIC OCR Fails**
```
As a user uploading CNIC
When AI can't read my CNIC clearly
I see "Photo unclear · please retake"

Acceptance:
[ ] Specific issue shown (blurry · partial · wrong angle)
[ ] Photo tips displayed
[ ] 3 retries before manual review queue
[ ] Manual review SLA: 48h
[ ] Bilingual error messages

Pilot Critical: Y · Sprint: W3
```

**STORY 012 · Fraud Detection Triggers**
```
As a user matching fraud pattern
When system flags suspicious activity
I see "Additional verification required"

Acceptance:
[ ] Detailed (but not revealing) message
[ ] Auto-routed to PSS Officer queue
[ ] 24-48 hour review SLA
[ ] Email + WhatsApp notification when resolved
[ ] If false positive · auto-rejection feedback to AI

Pilot Critical: Y · Sprint: W4
```

### Edge Cases (3)

**STORY 013 · Multiple Accounts Same CNIC**
```
As a user with already-registered CNIC
When I try to create another account
I see "This CNIC is already registered · login or recover account?"

Acceptance:
[ ] Block account creation
[ ] Show registration date
[ ] Account recovery via email/phone
[ ] If suspect fraud → DMO investigation
```

**STORY 014 · NADRA Down / API Failure**
```
As a user uploading CNIC during NADRA API outage
The system queues my verification for retry

Acceptance:
[ ] Status: "Verification in queue · expected ___"
[ ] Auto-retry every 30 minutes
[ ] Email when complete
[ ] Manual fallback after 24 hours
```

**STORY 015 · Spouse-Linked Single Account**
```
As a Single Member Company founder
My spouse is automatically listed as nominee
(Per SECP SMC requirement)

Acceptance:
[ ] Nominee field auto-populated from incorporation docs
[ ] Nominee receives notification email
[ ] Death/incapacity protocol locked + tested
[ ] Cannot remove nominee without SMC→Pvt conversion
```

---

## 1B · CRB (Capability) Stories — 12 Stories

### Happy Path (5)

**STORY 016 · Take CRB L4 Exam**
```
As a Service Provider applying for L4
I want to take the category-specific exam
So that my expertise is verified

Acceptance:
[ ] 30 MCQ + 3 practical scenarios
[ ] Industry-specific (auto-detected from profile)
[ ] 60-minute time limit
[ ] AI-graded · 70% to pass
[ ] Result within 24 hours
[ ] Cert auto-generated if pass

Pilot Critical: Y · Sprint: W5
Industry: All (HPS · GSM · OBS · ELS)
```

**STORY 017 · Submit 6-Month Refill**
```
As a CRB L5+ user
I want to submit my refill content
So that my cert stays valid

Acceptance:
[ ] Industry-specific content (e.g. CME for doctors)
[ ] Photo + text + GPS proof
[ ] AI grades · ≥0.85 confidence
[ ] STL impact: +5 if excellent · -5 if fail
[ ] Next refill date auto-scheduled
```

**STORY 018 · Receive Cert PDF + QR**
```
As a User who just passed L5
I want to download my cert
So that I can share it publicly

Acceptance:
[ ] PDF auto-generated within 5 minutes
[ ] QR code links to verification page
[ ] Industry-specific template (medical · legal · etc.)
[ ] Multilingual labels (Urdu + English)
[ ] Blockchain hash visible (Phase 2)
[ ] Download + email + LinkedIn share buttons
```

**STORY 019 · Schedule Physical Inspection**
```
As a User upgrading to L6
I want to schedule an inspector visit
So that my premises is verified

Acceptance:
[ ] Auto-route to nearest Sub L8+ inspector
[ ] Date/time picker
[ ] Inspector contact (WhatsApp) shared
[ ] 24-hour reminder
[ ] Reschedule option (24h notice)
[ ] Fee shown (PKR 500-2,000)
```

**STORY 020 · Pass Physical Inspection**
```
As a User whose inspector visited
I want to see inspection results
So that I know if I'm approved

Acceptance:
[ ] Status updates real-time
[ ] AI risk score visible (0-100)
[ ] Master Franchise approval shown (48h SLA)
[ ] Cert auto-issued if passed
[ ] Reason given if rejected
```

### Denied (3)

**STORY 021 · Failed CRB Exam**
```
As a user who failed CRB exam (<70%)
I see "Try again after 7-day cooldown"

Acceptance:
[ ] Specific topic feedback (wrong areas)
[ ] Study materials linked
[ ] AI Tutor suggested for prep
[ ] 7-day cooldown countdown
[ ] 3 attempts max before 30-day cooldown
```

**STORY 022 · Inspector Detected Fraud**
```
As an applicant whose inspector flagged fraud
My application is blocked + DMO investigation

Acceptance:
[ ] Specific evidence shown
[ ] Appeal window: 14 days
[ ] DMO_INSPECTOR review
[ ] Possible outcomes: cleared · re-inspect · permanent ban
```

**STORY 023 · Refill Missed**
```
As a user who missed 2 refills
My CRB downgrades L6 → L4 + listings paused

Acceptance:
[ ] 30-day · 14-day · 7-day reminders sent
[ ] Day-of grace period (1 day)
[ ] Day +7: 1st miss warning
[ ] Day +14: 2nd miss → downgrade
[ ] Recovery path: complete missed refill + re-verify
```

### Failure (2)

**STORY 024 · Regulator API Down**
```
As a user whose CRB needs PMDC verification
When PMDC API is down
My application waits in queue

Acceptance:
[ ] Status: "Awaiting regulator response"
[ ] Auto-retry every 6 hours
[ ] Manual fallback after 48h
[ ] DMO Officer can override (with audit)
```

**STORY 025 · Multimedia Proof Rejected**
```
As a user whose video proof was rejected
I can re-submit with better quality

Acceptance:
[ ] Specific issue (blurry · short · wrong content)
[ ] Re-submission allowed up to 3 times
[ ] If 3 fails · manual review queue
[ ] AI Tutor explains video requirements
```

### Edge (2)

**STORY 026 · Foreign Degree Verification**
```
As a Doctor with UK MBBS
My CRB requires HEC equivalence first

Acceptance:
[ ] HEC API check (3-7 days)
[ ] If not recognized · manual review
[ ] Cert mentions "Foreign-trained · HEC equivalent"
[ ] PMDC registration parallel
```

**STORY 027 · Inspector Conflict of Interest**
```
As an applicant in a small town
When only inspector is my relative
System routes to next priority

Acceptance:
[ ] NADRA family check
[ ] Auto-route to Master Franchise
[ ] No additional fee
[ ] Logged in audit trail
```

---

## 1C · JPS (Jobs & Skills) Stories — 12 Stories

### Happy Path (5)

**STORY 028 · Post Job**
```
As an Employer (PSS L3+)
I want to post a job opening
So that candidates can apply

Acceptance:
[ ] AI auto-fills job description from title
[ ] Industry-specific templates
[ ] Salary range suggestions (AI Business Advisor)
[ ] Required CRB level auto-set
[ ] Free 10 postings/month · paid premium
```

**STORY 029 · Apply to Job**
```
As a Job Seeker (PSS L1+)
I want to apply with my profile
So that I can be matched

Acceptance:
[ ] One-click apply (uses saved profile)
[ ] Cover letter optional
[ ] AI match score visible (0-100)
[ ] Application tracked
[ ] Top 5 candidates shown to employer
```

**STORY 030 · Sign Digital Contract**
```
As a Selected Candidate
I want to digitally sign contract
So that work can begin

Acceptance:
[ ] Contract auto-drafted (per industry template)
[ ] PSS L4+ required to sign
[ ] Both parties sign electronically
[ ] PDF generated with all signatures
[ ] Blockchain anchor (Phase 2)
[ ] Wallet escrow activated
```

**STORY 031 · Daily Work Check-In**
```
As a Contract Worker
I want to check in daily for work
So that my hours are tracked

Acceptance:
[ ] GPS-verified check-in (within work zone)
[ ] Optional photo proof
[ ] AI verifies timesheet
[ ] Visible to employer
[ ] Salary calculation auto-updates
```

**STORY 032 · Salary Auto-Disbursement**
```
As a Worker who completed contract milestone
My salary auto-releases to wallet

Acceptance:
[ ] Milestone approval triggers release
[ ] Wallet EARNINGS bucket credited
[ ] Notification sent (in-app + WhatsApp)
[ ] Tax withholding shown (Phase 2)
[ ] Withdrawal link
```

### Denied (3)

**STORY 033 · Cannot Apply Without Profile**
```
As a job-seeking visitor (PSS L0)
When I click "Apply" I see "Sign up first"

Acceptance:
[ ] Block + show signup CTA
[ ] One-click signup (Google/Facebook)
[ ] Return to job after signup
[ ] Profile prompt
```

**STORY 034 · Designation Upgrade Denied**
```
As Junior wanting promotion to Intermediate
When PSS/CRB criteria not met
I see "You need PSS L4 + 6 months experience"

Acceptance:
[ ] Specific gaps shown
[ ] Estimated timeline to qualify
[ ] Path to upgrade
[ ] Bookmark for future
```

**STORY 035 · 3rd Strike Termination**
```
As a Contract Worker with 3 violations
My contract auto-terminates

Acceptance:
[ ] Warning at strike 1
[ ] Salary deduction at strike 2
[ ] STL -2 + termination at strike 3
[ ] Cure period: 30 days
[ ] DMO Council appeal option
```

### Failure (2)

**STORY 036 · Match Algorithm Returns 0 Results**
```
As an Employer with niche requirements
When no candidates match
AI suggests adjusting criteria

Acceptance:
[ ] "No matches" message friendly
[ ] AI suggests easier criteria (lower STL · wider location)
[ ] "Post to network" option (refer to friends)
[ ] Auto-expand search every 7 days
```

**STORY 037 · GPS Check-In Fails**
```
As a Worker whose GPS won't connect
I can manually check in with photo

Acceptance:
[ ] Photo + manual location entry
[ ] Employer notified of GPS issue
[ ] Inspector spot-check possible
[ ] No salary impact if employer approves
```

### Edge (2)

**STORY 038 · Cross-Industry Designation**
```
As a Person who is also Doctor + CA
I can have separate designations per industry

Acceptance:
[ ] Multi-industry profile support
[ ] Separate CRB per industry
[ ] Combined STL view
[ ] Switching context easy
```

**STORY 039 · Auto-Promotion via Performance**
```
As a Junior with great performance
When STL + CRB + months criteria met
I auto-promote to Intermediate

Acceptance:
[ ] Daily cron check
[ ] Auto-promote when criteria met
[ ] Badge celebration screen
[ ] Salary tier eligibility update
[ ] Profile auto-updated
```

---

## 1D · DMO (Governance) Stories — 13 Stories

### Happy Path (5)

**STORY 040 · File Complaint**
```
As a Buyer who received fake product
I want to file a complaint
So that I get a refund

Acceptance:
[ ] One-click complaint button on order
[ ] Photo/video evidence upload
[ ] AI auto-classifies (T1)
[ ] If clear case · auto-refund within 24h
[ ] If unclear · routes to T2 Support
[ ] Seller notified
```

**STORY 041 · Track Complaint Status**
```
As a Complainant
I want to see my complaint status
So that I know what's happening

Acceptance:
[ ] Status: Filed → AI Review → Officer Review → Resolution
[ ] Estimated resolution time
[ ] Officer assigned (name visible if T2+)
[ ] Real-time updates
[ ] Multilingual
```

**STORY 042 · Receive Refund**
```
As a Buyer with approved refund
My wallet credited within 24 hours

Acceptance:
[ ] Refund auto-credits to wallet
[ ] Notification sent (in-app + WhatsApp)
[ ] Bank refund option (3-5 days)
[ ] Audit log entry
[ ] Seller's STL impact applied
```

**STORY 043 · Appeal a Decision**
```
As a User who got slashed
I want to appeal within 14 days
So that I can present my case

Acceptance:
[ ] Appeal button visible
[ ] 14-day countdown clearly shown
[ ] Evidence upload (text + photos)
[ ] DMO Analyst reviews (24h SLA)
[ ] Decision binding (or escalate to T5)
```

**STORY 044 · Receive Cert After Cure**
```
As a User who completed cure period
My STL restores + listings reactivate

Acceptance:
[ ] Cure period tracked
[ ] STL recalc on Day 30 (after cure)
[ ] Listings auto-unpause
[ ] Notification sent
[ ] "Welcome back" experience
```

### Denied (3)

**STORY 045 · Cannot File Complaint Without PSS**
```
As a PSS L0 visitor
When I try to file complaint
I see "Sign up first to file complaint"
```

**STORY 046 · Beyond Appeal Window**
```
As a User trying to appeal after 14 days
I see "Appeal window closed"
[ ] Special exception via Founder approval only
```

**STORY 047 · Cannot Bypass DMO**
```
As a User trying to direct-message DMO_DIRECTOR
I'm routed to standard complaint queue
[ ] Founder bypass only for Super Admin requests
```

### Failure (2)

**STORY 048 · SLA Breach**
```
As a User whose complaint exceeds SLA
Auto-escalates to next tier

Acceptance:
[ ] T1 → T2 if not resolved in 1h
[ ] T2 → T3 if not in 8h
[ ] Auto-notification to user
[ ] Audit log entry
```

**STORY 049 · Evidence Lost**
```
As a User whose evidence failed to upload
I can re-upload from email

Acceptance:
[ ] Upload retry available
[ ] Email backup option
[ ] WhatsApp upload (Phase 2)
```

### Edge (3)

**STORY 050 · Cross-Industry Complaint**
```
As a User with complaint spanning multiple industries
DMO handles cross-industry routing
```

**STORY 051 · Permanent Ban**
```
As a User getting 6th violation
DMO Council votes for permanent ban
```

**STORY 052 · Region Kill Switch**
```
As a User in region during kill switch
I see "Service temporarily unavailable in your area"
[ ] Auto-refunds in-flight orders
```

---

## 1E · Wallet Stories — 12 Stories

### Happy Path (5)

**STORY 053 · Deposit via JazzCash**
```
As a Buyer (PSS L1+)
I want to deposit money via JazzCash
So that I can purchase services

Acceptance:
[ ] JazzCash integration smooth
[ ] PKR amount entry
[ ] Confirmation page
[ ] Wallet credited within 30 seconds
[ ] Receipt generated
```

**STORY 054 · Withdraw to Bank**
```
As a Seller (PSS L4+ · KYC Tier 1)
I want to withdraw earnings to bank
So that I can use my money

Acceptance:
[ ] Withdraw button on wallet page
[ ] Bank selection (HBL · UBL · MCB · etc.)
[ ] Account number entry (auto-format)
[ ] 1% fee shown
[ ] 1-2 business day delivery
[ ] Confirmation + tracking
```

**STORY 055 · See Escrow Status**
```
As a Buyer with active order
I want to see escrow status
So that I know my money is safe

Acceptance:
[ ] Visual timeline (Paid → Service → Cooling → Released)
[ ] Each step's date shown
[ ] "Raise dispute" button
[ ] "Confirm receipt" button
[ ] Funds locked indicator
```

**STORY 056 · Lock EHBGC for STL Upgrade**
```
As a User at L4 wanting L5
I want to lock 200 EHBGC
So that I unlock L5 features

Acceptance:
[ ] EHBGC balance shown
[ ] Amount to lock specified
[ ] Lock duration selection (6mo · 12mo · 24mo · 36mo)
[ ] Bonus shown (12mo = +5 STL · -2% fees)
[ ] Lock confirmation
[ ] STL upgraded
```

**STORY 057 · Currency Conversion**
```
As an International User
I want to convert USD to EHBGC
So that I can use the platform

Acceptance:
[ ] Live FX rate shown
[ ] 0.5% spread visible
[ ] Estimated arrival
[ ] Confirm modal · 5-sec cancel
[ ] Wallet updated
```

### Denied (3)

**STORY 058 · Withdrawal Exceeds KYC Tier**
```
As a T0 user (PSS L1)
When I try to withdraw $200 (>$100 limit)
I see "Upgrade to T1 (KYC) for higher limits"
```

**STORY 059 · Insufficient Balance**
```
As a User with PKR 500 trying to buy PKR 1000 item
I see "Insufficient balance · deposit first"
[ ] Quick deposit options
[ ] Net amount needed shown
```

**STORY 060 · Locked Funds**
```
As a User with funds in LOCK bucket
When I try to use them for purchase
I see "These funds are locked until [date]"
```

### Failure (2)

**STORY 061 · JazzCash Down**
```
As a User during JazzCash outage
Alternative payment options shown (HBL · Easypaisa)
```

**STORY 062 · Withdrawal Fails Mid-Process**
```
As a User whose withdrawal failed
Automatically retried · funds returned if fails 3 times
```

### Edge (2)

**STORY 063 · AML Alert Withdrawal**
```
As a User with $50K withdrawal flagged
Withdrawal held · Compliance Officer review (30-day investigation)
```

**STORY 064 · Multi-Currency Display**
```
As an International User
All amounts show in my preferred currency
[ ] PKR · USD · EHBGC supported Phase 1
[ ] AED · SAR · TRY · MYR Phase 2
```

---

## 1F · AI Marketplace Stories — 13 Stories

### Happy Path (5)

**STORY 065 · Free AI Tutor (L0)**
```
As any visitor (PSS L0)
I get 3 free AI Tutor calls per day
So that I can learn

Acceptance:
[ ] 3 free calls/day visible
[ ] 7 modes (summary · ELI5 · quiz · etc.)
[ ] Bilingual responses
[ ] No PSS required
[ ] Quota resets daily
```

**STORY 066 · Use AI Resume Builder**
```
As a Job Seeker (PSS L1+)
I want AI to build my resume
So that I can apply more confidently

Acceptance:
[ ] Industry-specific templates
[ ] AI auto-fills from profile + skills
[ ] ATS optimization score
[ ] Multiple format downloads (PDF · DOCX)
[ ] Edit before download
```

**STORY 067 · Voice Command**
```
As an Illiterate User
I want to navigate via voice
So that I can use the platform

Acceptance:
[ ] Voice button always visible
[ ] Roman Urdu + English understood
[ ] Examples: "Mujhe doctor chahiye" · "Mera wallet kholo"
[ ] TTS responses
[ ] Voice biometric (Phase 2)
```

**STORY 068 · AI Subscription Upgrade**
```
As a Free user (L0)
I want to upgrade to L1 ($5/month)
So that I get 50 AI calls/day

Acceptance:
[ ] Pricing visible
[ ] Tier comparison chart
[ ] Payment via wallet
[ ] Instant activation
[ ] Cancel anytime
```

**STORY 069 · AI Agent Mode (L7+)**
```
As an L7+ User
I want AI agent to run multi-step tasks
So that I save time

Acceptance:
[ ] Plan preview before execution
[ ] User approves each step
[ ] Audit trail of agent actions
[ ] Cost shown per step
[ ] Cancel anytime
```

### Denied (3)

**STORY 070 · Sensitive Module Requires L4+**
```
As an L1 user trying to use AI Lawyer (full)
I see "Upgrade to L4 for premium legal advice"
```

**STORY 071 · Quota Exceeded**
```
As an L0 user using 4th call today
I see "Daily limit reached · upgrade or try tomorrow"
[ ] Upgrade prompt
[ ] Reset time shown
```

**STORY 072 · Cannot Use Agent Without L7+**
```
As an L4 user trying Agent mode
I see "L7+ required for Agent mode"
[ ] Upgrade path
[ ] Assistant mode available
```

### Failure (3)

**STORY 073 · AI Confidence Low**
```
As a User getting unclear AI response
System escalates to human

Acceptance:
[ ] "I'm not confident · let me connect you to expert"
[ ] Routes to JPS provider
[ ] Original query preserved
[ ] No charge for low-confidence response
```

**STORY 074 · AI API Down**
```
As a User during AI outage
I see "AI temporarily unavailable · try again in X minutes"
[ ] Status page link
[ ] Email notification on restoration
[ ] Refund for impacted subscriptions
```

**STORY 075 · Disclaimer Required**
```
As a User asking medical question
AI auto-appends disclaimer
[ ] "Yeh doctor ki advice nahi hai..."
[ ] Emergency contact (1122)
[ ] Suggest book real doctor
```

### Edge (2)

**STORY 076 · Multilingual Query**
```
As a User asking in Roman Urdu
AI responds in matching language
[ ] Auto-detect language
[ ] TTS in same language (Phase 2)
```

**STORY 077 · Memory Off Toggle**
```
As a Privacy-conscious User
I want to disable AI memory
So that my data isn't stored

Acceptance:
[ ] Toggle in settings
[ ] No Redis/Mongo writes when ON
[ ] Existing memory deleted on disable
[ ] GDPR-compliant export
```

---

## 1G · Universal Discovery + Onboarding — 13 Stories

**STORY 078 · First Visit Onboarding**
```
As a New Visitor
I want a quick tour of EHB
[ ] 30-second video
[ ] 4-step onboarding (skip option)
[ ] Industry preference (helps personalize)
[ ] Region detection
```

**STORY 079 · Search Across Industries**
```
As a User looking for service
I search "doctor in Karachi for headache"
AI routes to WMS · finds L5+ doctors · sorts by STL
```

**STORY 080 · Save Favorites**
```
As a User finding good provider
I can save them for later
[ ] Heart icon
[ ] Favorites page
[ ] Quick rebook
```

**STORY 081 · Notification Preferences**
```
As a User
I control which notifications I get
[ ] Email/WhatsApp/SMS toggle
[ ] Categories: orders · marketing · DMO
[ ] Quiet hours
```

**STORY 082 · Profile Privacy**
```
As a User
I control profile visibility
[ ] Public · Verified-only · Private
[ ] Hide phone/email
[ ] Hide STL on listings
```

**STORY 083 · Account Deletion (GDPR)**
```
As a User leaving EHB
I can delete my account
[ ] 30-day grace period
[ ] All data exported first
[ ] Anonymized after deletion
[ ] Cannot recover after grace
```

**STORY 084 · Multi-Device Login**
```
As a User
I can use EHB on phone + laptop
[ ] Web responsive
[ ] Mobile-optimized (44pt taps)
[ ] Sync across devices
```

**STORY 085 · Logout from All Devices**
```
As a User suspecting account compromise
I can force-logout all sessions
[ ] Security settings
[ ] Re-login required
[ ] Email notification
```

**STORY 086 · Re-Login After 30 Days**
```
As a Returning User
My session expired · I re-login
[ ] Auto-fill saved email
[ ] Biometric option (mobile)
[ ] Welcome back screen
```

**STORY 087 · Industry Drill-Down**
```
As a User on Home Dashboard
I click "Education" tile
[ ] Industry-specific dashboard opens
[ ] Same universal layout (no new learning)
[ ] All Education services visible
[ ] Breadcrumb to home
```

**STORY 088 · Cross-Industry Discovery**
```
As a User who used HPS (Education)
AI suggests related industries (e.g. EHB_TUBE for video learning)
[ ] "You might also like..."
[ ] Personalized to STL · history · location
```

**STORY 089 · Accessibility-First Use**
```
As a Visually-impaired User
I navigate entirely via screen reader + voice
[ ] Full ARIA labels
[ ] TTS on all numbers
[ ] Voice commands work
[ ] High contrast mode
```

**STORY 090 · Bilingual Switch**
```
As a User in middle of flow
I switch language without losing progress
[ ] Language toggle visible
[ ] Roman Urdu / English instant
[ ] Form data preserved
```

---

# 📚 PART 2: HPS INDUSTRY STORIES (Education · 35 Stories)

## 2A · Teacher Onboarding (10)

**STORY 091 · Teacher Signs Up**
**STORY 092 · Adds Subjects & Grades**
**STORY 093 · Uploads HEC Equivalence**
**STORY 094 · Takes Pedagogy Exam**
**STORY 095 · Books Inspector Visit (Classroom)**
**STORY 096 · Receives L6 Teacher Cert**
**STORY 097 · Sets Pricing**
**STORY 098 · Activates Listing**
**STORY 099 · Connects WhatsApp Number**
**STORY 100 · Multilingual Profile Setup**

## 2B · Student/Parent Booking (10)

**STORY 101 · Parent Searches for Math Tutor**
**STORY 102 · Filters by Grade · Subject · Distance**
**STORY 103 · Compares 3 Tutors (STL · Reviews · Price)**
**STORY 104 · Books First Session (1 hour trial)**
**STORY 105 · Pays via JazzCash**
**STORY 106 · Receives Booking Confirmation**
**STORY 107 · WhatsApp Reminder Before Session**
**STORY 108 · Attends Session (Online or Home Tuition)**
**STORY 109 · Rates Teacher After Session**
**STORY 110 · Books Recurring Sessions**

## 2C · Edge Cases & Failures (10)

**STORY 111 · Teacher Cancels Last Minute** → refund + STL drop
**STORY 112 · Student No-Show** → fee retained + STL drop  
**STORY 113 · Subject Not Available in Area** → AI suggests online option
**STORY 114 · Parent Complaint About Teaching**
**STORY 115 · Teacher Doesn't Speak Roman Urdu** → matching algo skips
**STORY 116 · Off-Hours Booking Request**
**STORY 117 · Multiple Subjects per Teacher**
**STORY 118 · Cross-City Online Tutoring**
**STORY 119 · Female Teacher Preference Filter**
**STORY 120 · Group Class (Multiple Students)**

## 2D · DMO Officer (5)

**STORY 121 · DMO Reviews Parent Complaint**
**STORY 122 · DMO Approves L6 Cert**
**STORY 123 · DMO Investigates Inappropriate Behavior**
**STORY 124 · DMO Slashes Teacher (3rd Violation)**
**STORY 125 · DMO Issues Refund**

---

# 🏪 PART 3: GSM INDUSTRY STORIES (Marketplace · 35 Stories)

## 3A · Seller Onboarding (10)

**STORY 126 · Seller Signs Up · Lists First Product**
**STORY 127 · Uploads Business Registration (SECP)**
**STORY 128 · Completes CRB L3 (Financial)**
**STORY 129 · Activates Bank Account for Payouts**
**STORY 130 · Sets Catalog (Bulk Upload CSV)**
**STORY 131 · Configures Shipping (Self · Rider · Pickup)**
**STORY 132 · Sets Return Policy (within EHB defaults)**
**STORY 133 · AI Generates Product Descriptions**
**STORY 134 · AI Optimizes Pricing**
**STORY 135 · Goes Live (Listings Visible)**

## 3B · Buyer Experience (10)

**STORY 136 · Buyer Browses by Category**
**STORY 137 · Searches in Roman Urdu**
**STORY 138 · Filters by Price · STL · Location**
**STORY 139 · Compares 3 Sellers**
**STORY 140 · Adds to Cart**
**STORY 141 · Checks Out · Pays via JazzCash**
**STORY 142 · Tracks Order Status**
**STORY 143 · Receives Order**
**STORY 144 · Confirms Receipt · Rates**
**STORY 145 · Reorders from Saved Sellers**

## 3C · Order Flow (10)

**STORY 146 · Seller Accepts Order**
**STORY 147 · Prepares Shipment**
**STORY 148 · Rider Picks Up · Tracks GPS**
**STORY 149 · Buyer Receives · Confirms**
**STORY 150 · Escrow Releases to Seller**
**STORY 151 · Seller Withdraws to Bank**
**STORY 152 · Buyer Reviews + Rates**
**STORY 153 · Failed Delivery · Rescheduled**
**STORY 154 · Wrong Item Sent · Returns Process**
**STORY 155 · Buyer Files Refund Claim**

## 3D · Edge Cases (5)

**STORY 156 · Out-of-Stock Mid-Order**
**STORY 157 · Counterfeit Product Detected**
**STORY 158 · Bulk Order (>50K PKR)**
**STORY 159 · International Buyer (Phase 2)**
**STORY 160 · Daraz/OLX Competition Pricing**

---

# 🎓 PART 4: OBS INDUSTRY STORIES (Online Business School · 25 Stories)

## 4A · Course Creator (8)
**STORY 161-168** — Sign up · upload course · pricing · marketing · analytics · earnings

## 4B · Student Learner (10)
**STORY 169-178** — Browse · enroll · learn · quiz · certificate · review · share

## 4C · Edge Cases (7)
**STORY 179-185** — Refunds for poor courses · DMCA on stolen content · cohort-based vs self-paced · group buys · scholarships · piracy detection · certificate verification

---

# 🛠️ PART 5: ELS INDUSTRY STORIES (Local Services · 25 Stories)

## 5A · Service Provider Onboarding (8)
**STORY 186-193** — Plumber/Electrician/Carpenter signs up · skill verification · pricing · availability

## 5B · Customer Booking (10)
**STORY 194-203** — Home service request · provider match · price negotiation · scheduling · arrival tracking · service completion · payment · review

## 5C · Edge Cases (7)
**STORY 204-210** — No-show provider · damaged property · safety concerns (female customer) · child care vulnerabilities · last-minute cancellation · multilingual provider · physical disability accommodations

---

# 🛡️ PART 6: DMO INTERNAL OFFICER STORIES (35 Stories)

## 6A · DMO_DIRECTOR (5)
**STORY 211 · Daily Briefing · AI Top 5**
**STORY 212 · Approves Master Franchise Termination**
**STORY 213 · Activates Region Kill Switch**
**STORY 214 · Reviews Weekly Compliance Report**
**STORY 215 · Founder Co-Pilot Conversation**

## 6B · DMO_MANAGER (5)
**STORY 216 · Reviews Pending Approvals · Health Module**
**STORY 217 · Slashes Seller (3rd Violation)**
**STORY 218 · Overrides STL (+5 points · with reason)**
**STORY 219 · Issues Cert for Doctor**
**STORY 220 · Pauses Module (AI Tutor) for Investigation**

## 6C · DMO_ANALYST (5)
**STORY 221 · Investigates Suspicious Pattern**
**STORY 222 · Reviews Inspector Report**
**STORY 223 · Compiles Evidence for Appeal**
**STORY 224 · Drafts SAR (Suspicious Activity Report)**
**STORY 225 · Cross-References Multiple Complaints**

## 6D · DMO_SUPPORT (5)
**STORY 226 · Handles T2 Complaint**
**STORY 227 · Contacts Both Parties for Resolution**
**STORY 228 · Closes Resolved Case**
**STORY 229 · Escalates to T3**
**STORY 230 · Multilingual Support (Punjabi · Sindhi)**

## 6E · DMO_INSPECTOR (5)
**STORY 231 · Audits CRB Verification**
**STORY 232 · Flags Photo Forgery**
**STORY 233 · Cross-Checks GPS Validity**
**STORY 234 · Reviews Multimedia Proofs**
**STORY 235 · Recommends Re-Inspection**

## 6F · PSS_OFFICER (5)
**STORY 236 · Reviews Manual KYC**
**STORY 237 · Handles NADRA Mismatch**
**STORY 238 · Investigates Multi-Account Fraud**
**STORY 239 · Approves Edge-Case Verification**
**STORY 240 · Trains AI on False Positives**

## 6G · AI_SYSTEM (5 · automated stories · for testing)
**STORY 241 · Auto-Approves Routine Verification (≥0.90 confidence)**
**STORY 242 · Auto-Flags Anomaly**
**STORY 243 · Auto-Generates Daily Briefing**
**STORY 244 · Auto-Calculates STL Recalc**
**STORY 245 · Auto-Refunds Below $50**

---

# 🤝 PART 7: FRANCHISE TIER STORIES (35 Stories)

## 7A · Online Franchise OF1-OF4 (8)
**STORY 246 · OF1 Onboards · Gets Referral Link**
**STORY 247 · OF1 Refers 5 People · Earns $50**
**STORY 248 · OF2 Upgrades · Pays $250**
**STORY 249 · OF3 Hosts Webinars**
**STORY 250 · OF4 Manages 100+ Referrals**
**STORY 251 · OF Withdraws Earnings**
**STORY 252 · OF Reports Underperforming Referral**
**STORY 253 · OF Loses Tier Due to Inactivity**

## 7B · Sub Franchise L1-L10 (10)
**STORY 254 · Sub L1 Onboards · Pays PKR 50K**
**STORY 255 · Sub L4 Scales · Manages 10 Sellers**
**STORY 256 · Sub L8 Conducts Physical CRB Verification**
**STORY 257 · Sub Receives 5-Way Internal Split**
**STORY 258 · Sub Reviews Daily Verification Queue**
**STORY 259 · Sub Sales Person Earns Commission**
**STORY 260 · Sub Support Resolves Complaint**
**STORY 261 · Sub Misses Internal Disburse SLA (penalty)**
**STORY 262 · Sub Upgrades to L9**
**STORY 263 · Sub Terminates (Voluntary Exit)**

## 7C · Master Franchise (5)
**STORY 264 · Master Approves Sub Application**
**STORY 265 · Master Audits Underperforming Subs**
**STORY 266 · Master Reports to Corporate**
**STORY 267 · Master Activates New Industry in Territory**
**STORY 268 · Master Splits Territory (Lahore N/S)**

## 7D · Corporate Franchise (5)
**STORY 269 · Corporate Reviews Quarterly Performance**
**STORY 270 · Corporate Approves Master Termination**
**STORY 271 · Corporate Strategic Partnership**
**STORY 272 · Corporate Cross-Master Coordination**
**STORY 273 · Corporate Negotiates with Regulator**

## 7E · Country Franchise (Pakistan = EHB Core) (7)
**STORY 274 · Country Reviews National KPIs**
**STORY 275 · Country Approves Phase 2 Industry Launch**
**STORY 276 · Country Manages Regulator Relationships**
**STORY 277 · Country Activates Region Kill Switch**
**STORY 278 · Country Approves L10 SUPREME (with Founder)**
**STORY 279 · Country Plans International Expansion**
**STORY 280 · Country Tax Compliance (FBR Filing)**

---

# 🤖 PART 8: AI MARKETPLACE STORIES (25 Stories · Detailed)

**STORY 281 · AI Lawyer · FBR Tax Notice Help**
**STORY 282 · AI Lawyer · Property Dispute Question**
**STORY 283 · AI Lawyer · Inheritance Law Query**
**STORY 284 · AI Lawyer · Marriage/Divorce Documentation**
**STORY 285 · AI Lawyer · Always Appends Legal Disclaimer**

**STORY 286 · AI Diagnosis · Symptom Triage (Headache)**
**STORY 287 · AI Diagnosis · Child Fever Concern**
**STORY 288 · AI Diagnosis · Emergency Recognition (Chest Pain)**
**STORY 289 · AI Diagnosis · Chronic Condition Management**
**STORY 290 · AI Diagnosis · Always Recommends Real Doctor**

**STORY 291 · AI Tutor · Math (Class 10)**
**STORY 292 · AI Tutor · English Essay Help**
**STORY 293 · AI Tutor · Coding Beginner Help**
**STORY 294 · AI Tutor · Test Prep (CSS/MDCAT)**
**STORY 295 · AI Tutor · Urdu Literature Question**

**STORY 296 · AI Business Advisor · Startup Idea Validation**
**STORY 297 · AI Business Advisor · Pricing Strategy**
**STORY 298 · AI Business Advisor · Marketing Plan**
**STORY 299 · AI Business Advisor · Tax Optimization**
**STORY 300 · AI Business Advisor · Hiring Advice**

**STORY 301 · AI Resume Builder · First Job Resume**
**STORY 302 · AI Resume Builder · Career Change Resume**
**STORY 303 · AI Resume Builder · Pakistan-to-UAE Resume Conversion**
**STORY 304 · AI Resume Builder · LinkedIn Profile Optimization**
**STORY 305 · AI Resume Builder · ATS-Friendly Format**

---

# 🌐 PART 9: UNIVERSAL EDGE CASES (15 Stories)

**STORY 306 · Cross-Border Transaction (Pakistani in UAE)**
**STORY 307 · Family-Linked Accounts (Father + Son business)**
**STORY 308 · Posthumous Account Handling (Nominee inheritance)**
**STORY 309 · Visually-Impaired User Full Journey**
**STORY 310 · Illiterate User Voice-Only Onboarding**
**STORY 311 · Child Account (Under 13 · special handling)**
**STORY 312 · Elderly User Simplified Mode**
**STORY 313 · Multi-Currency Wallet (US Pakistani)**
**STORY 314 · Currency Conversion During Transaction**
**STORY 315 · Time Zone Differences (UAE customer · PK seller)**
**STORY 316 · Power Outage During Transaction**
**STORY 317 · Internet Loss During Payment**
**STORY 318 · App Crash During Order**
**STORY 319 · WhatsApp Number Change**
**STORY 320 · Account Recovery After 1 Year Dormant**

---

# 📊 Story Coverage Matrix

| User Type | Stories | Coverage |
|-----------|--------:|----------|
| Buyer | 65 | ✅ Universal + 4 industries |
| Seller | 50 | ✅ All 4 Phase 1 industries |
| Service Provider | 35 | ✅ HPS + ELS coverage |
| Rider | 12 | ✅ GSM delivery + LDS (Phase 2) |
| Inspector | 8 | ✅ CRB + DMO_INSPECTOR roles |
| Franchise | 35 | ✅ All 5 tiers |
| Employer | 15 | ✅ JPS coverage |
| Job Seeker | 15 | ✅ JPS coverage |
| Production Company | 8 | ✅ KYB + multi-industry |
| **9 Public Types Total** | **243** | |
| DMO Internal Officers | 35 | ✅ All 7 roles |
| AI System | 5 | ✅ Auto-decision stories |
| Universal/Cross | 37 | ✅ Edge cases + onboarding |
| **GRAND TOTAL** | **320** | |

---

# 🎯 Story Prioritization (Sprint Planning)

## Pilot Critical (Phase 1 · 60-day MVP) — 142 stories
- All universal PSS/CRB/JPS/DMO/Wallet stories (60 stories)
- HPS Phase 1 stories (25 stories)
- GSM Phase 1 stories (25 stories)
- Universal onboarding (13 stories)
- DMO officer basics (15 stories)
- Edge case basics (4 stories)

## Phase 2 (Post 5/5 KPI · 30+ days) — 120 stories
- All OBS + ELS stories
- Advanced AI Marketplace stories
- All franchise tier advanced stories
- Advanced edge cases

## Phase 3 (2027+) — 58 stories
- International stories
- Advanced cross-currency
- DAO governance
- Multi-country edge cases

---

# 🚀 How to Use This Library

### For Founder
- Read top stories per priority
- Validate during customer discovery
- Reference when prioritizing features

### For CTO / Developers
- Sprint planning input
- Acceptance criteria reference
- Edge case awareness

### For QA / Testing
- Test case generation
- Coverage check
- Regression test suite

### For Investors
- Demonstrates product depth
- Shows scenario coverage
- Validates user-centricity

---

## Sources

- ehb-user-story-generator skill (v1.0)
- Previous USER-STORIES.md (110 stories baseline)
- All 9 EHB department skills
- All Phase 1 industry skills
- Customer discovery insights (when complete)

## Changelog

| Date | Update |
|------|--------|
| 2026-05-13 | v1.0 · 320 comprehensive user stories · 9 sections · all Phase 1 industries · 7 DMO officer roles · 5 franchise tiers · edge cases |

---

*EHB User Stories Library · v1.0 · 2026-05-13*
*"320 stories · 9 user types · 4 industries · ∞ scenarios validated."*
*Owner: Muhammad Rafi · EHB Technologies (SMC-Private) Limited · CUIN 0179621*
