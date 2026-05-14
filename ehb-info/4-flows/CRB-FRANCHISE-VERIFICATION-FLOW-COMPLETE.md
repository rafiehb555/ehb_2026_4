# CRB + Franchise Verification Flow · COMPLETE
**Founder explicit ask:** "CRB related franchise model or others franchise model sa verification kase krwa ra ha with flow fully details or plan or uiux"
**Created:** 2026-05-13 · Claude pair with Muhammad Rafi
**Status:** v1.0 · LOCKED · ready for implementation
**Skills used:** ehb-crb-auto-architect + ehb-franchise-system-architect + ehb-pss-auto-architect + ehb-dmo-auto-architect + ehb-wallet-auto-architect + ehb-uiux-auto-designer + ehb-ai-marketplace-auto-architect + ehb-content-simplifier + ehb-user-story-generator + ehb-blockchain-auto-architect

---

## 🎯 Executive Summary

**Yeh document complete reference hai:**
- CRB physical verification kaise hota hai EHB mein
- Franchise hierarchy through verification routing
- All 5+1 franchise tiers ka role
- Fee distribution (LOCKED 45/37/5/5/5/2/1)
- Per-industry overlays
- Complete UI/UX specs for 4 user types
- AI integration at every step (founder lock)
- Phase 1 (pilot) vs Phase 2 (full) split

**Key principle:** Trust comes from PHYSICAL presence + AI VERIFICATION + IMMUTABLE record. No trust without all 3.

---

## 🔐 Part 1 — Verification Universal Flow (LOCKED)

### Why CRB Verification Exists

```
PSS asks "WHO are you?" (identity)
CRB asks "WHAT can you do · and ARE you still doing it?" (capability + activity)
```

EHB makes a unique promise: **every seller · service provider · franchise has been PHYSICALLY verified by a human inspector**. This is impossible to fake. Competitors can do KYC. They cannot do physical inspection at 38-industry scale. That's our moat.

### Universal Flow Order (LOCKED · per Master Orchestrator)

```
ENTRY → PSS (gate 2) → CRB (gate 3 · YOU ARE HERE) → JPS (gate 4) → SERVICE (gate 5) → DMO (gate 6 governance)
```

**No physical verification = no L6+ capability · no franchise tier · no high-value service offering.**

---

## 📊 Part 2 — CRB Level Ladder (LOCKED · 10 levels)

| Level | Name | Components | Verification Method | Refills | STL pts |
|------:|------|------------|--------------------|---------|--------:|
| L1 | Basic Docs | Document upload | AI doc check | 1 | 4 |
| L2 | Compliance | + compliance fields | AI compliance API | 1 | 8 |
| L3 | Financial | + business reg + KYB | Manual + KYB API | 2 | 12 |
| L4 | Category | + category exam | Theory MCQ (AI graded) | 3 | 16 |
| L5 | Professional | + practical exam | AI + manual review | 4 | 20 |
| L6 | **Franchise Endorsed** | **+ physical verification by Sub** | **Sub L8+ inspector visits** | 5 | 24 |
| L7 | Expert | + expert audit | Master franchise audit | 6 | 28 |
| L8 | Certified Pro | + multi-source validation | Corporate level + 3rd party | 7 | 32 |
| L9 | High Assurance | + continuous monitoring | Country level + AI 24/7 | 8 | 36 |
| L10 | Certified Elite | + governance approval | EHB Core (founder sign-off) | 10+ | 40 |

**Physical verification kicks in at L6.** L1-L5 = digital only. L6+ = physical mandatory.

---

## 📊 Part 3 — Franchise Hierarchy × Verification Roles

### 5+1 Tier Structure (LOCKED · Round 14)

```
EHB Core (= Pakistan Country Franchise · same legal entity)
  ↓
Country Franchise (per country · 1 each)
  ↓
Corporate Franchise (manages 25 Masters)
  ↓
Master Franchise (1 per territory · 5-yr exclusive · 25 Subs)
  ↓
Sub Franchise (3 tiers PKR 50K/100K/200K · multi per city)
  ↓
Online Franchise (digital · no office · global-friendly · L1-L4 OF)
  
Internal: Agent (operational support · NOT public · NO commission chain)
```

### Verification Role per Tier

| Franchise Tier | Verification Role | Can Verify Up to CRB Level |
|----------------|-------------------|---------------------------:|
| **Online OF1-OF4** | Digital-only intake · forwards to Sub | L1-L4 (digital methods only) |
| **Sub L1-L7** | Initial inspection · documents | L1-L5 (no physical at this level) |
| **Sub L8+** | **Primary physical inspector** | L6-L7 (physical visits) |
| **Master Franchise** | Expert audits · escalation | L7-L8 |
| **Corporate Franchise** | Multi-region · cross-Sub audits | L8 |
| **Country Franchise** | National-scale audits · regulator | L9 |
| **EHB Core** | Governance · L10 SUPREME | L10 (founder + DMO sign-off) |

### Verifier Cascade (LOCKED · 4-step fallback)

When L6+ physical verification needed, system auto-routes:

```
PRIORITY 1: Sub Franchise L8/L9/L10 in user's area (within 50km)
   ↓ if not available
PRIORITY 2: Sub Franchise L8+ in nearest CRB-tree city
   ↓ if not available
PRIORITY 3: Master Franchise (same metro / nearest)
   ↓ if not available
PRIORITY 4: Country Franchise auto-routes
   ↓ ultimate fallback
PRIORITY 5: EHB Core dispatches inspector
```

**SLA at each priority:** 4 hours response · escalates if no response.

---

## 📊 Part 4 — Industry-Specific Verification Requirements

Per `ehb-crb-auto-architect` Rule 4:

### High-Trust Industries (L6+ Physical Mandatory)

| Industry | CRB Level | What's Inspected |
|----------|----------|-----------------|
| **WMS Wellness/Medical** | L6 Doctor | Clinic premises · PMDC license · DRAP cert · diploma display · GPS · 5 photos · 30s video |
| **OLS Online Legal** | L6 Lawyer | Bar Council membership · office premises · diploma · 5 photos |
| **HPS Tutor** | L6 Teacher | Classroom premises · HEC equivalence · sample lessons · student safety |
| **LDS Delivery** | L6 Rider | Vehicle inspection · driver license · vehicle registration · insurance · vehicle photos |
| **RES Real Estate** | L7 Agent | Office premises · SECP registration · property portfolio |
| **CNS Construction** | L7 Contractor | Site visit · PEC engineer license · safety equipment · sample project |
| **FBS Food/Beverage** | L6 Restaurant | HACCP compliance · kitchen inspection · supplier verification · health cert |
| **WES Wellness/Fitness** | L6 Gym/Spa | Premises · equipment safety · trainer certification · sanitation |
| **BCS Beauty/Cosmetics** | L6 Salon | Premises · cosmetologist license · hygiene · product DRAP cert |
| **AGTS Agro-Tech** | L6 Farm | Farm visit · GPS · crop verification · equipment · seasonal calendar |

### Medium-Trust Industries (L4-L5 Mostly Digital)

| Industry | CRB Level | Verification Method |
|----------|----------|---------------------|
| GSM GoSellr Standard Seller | L3 | Digital + financial |
| GSM Specialist Seller | L4 | + category exam + video |
| ITS IT Services | L4 | Portfolio + work samples |
| FWS Fashion | L4 | Brand registration + samples |
| GES Gaming | L3 | Digital portfolio |
| EHB_TUBE Video Creator | L3 | Content quality review |
| OBS Online Business School | L1-L2 | Digital only |
| JPS Jobs Platform | L1 | Basic listing |

### Critical-Trust Industries (L7+ Mandatory · Multi-Source)

| Industry | CRB Level | What's Required |
|----------|----------|----------------|
| **FIN Finance/Banking** | L7 Banker | SBP license + multi-region audit + AML monitoring |
| **INS Insurance** | L7 | SBP license + SECP + reinsurance verification |
| **HCS Health/Childcare** | L7 | PMDC + Edn Commission + multi-source background |
| **LSM Legal Senior** | L7 | Bar Council senior member + court history |
| **GSS Government** | L8 | Government license + national audit · continuous |

---

## 📊 Part 5 — Complete Verification Flow (Step-by-Step)

### Phase A — Application (Days 1-2)

**Step 1: User Initiates**
- User in industry X · current STL Ly
- Wants to upgrade to L6 (e.g. Doctor wants L6 Franchise Endorsed)
- App detects: physical verification required
- User pays verification fee (PKR 500-2,000 per Rule 6)
- Auto-routes per Verifier Cascade

**Step 2: AI Pre-Screening**
- Application reaches CRB module
- AI Fraud Detector runs preliminary checks:
  - Document authenticity (forgery detection)
  - Cross-reference NADRA (PSS L3+ already done)
  - Industry license API (PMDC/HEC/ICAP/SECP)
  - Risk score generated (0-100)
- If score >70 (high risk) → flag for manual review
- If score <30 (low risk) → fast-track to physical
- AI confidence threshold: ≥0.85

**Step 3: Physical Verification Scheduling**
- System finds nearest Sub L8+ in user's industry specialty
- Slot booking algorithm:
  - Sub's capacity (max 5 verifications/day)
  - Geographic proximity (≤50km preferred)
  - Industry expertise match
- 4-hour SLA: Sub must accept/decline within 4 hours
- If declined or no response → escalate to Master Franchise
- Notification sent to user (multilingual · TTS available)

### Phase B — Physical Inspection (Day 3-5)

**Step 4: Inspector Arrives at Premises**
- Sub L8+ inspector arrives at user's premises
- Mobile app: EHB CRB Inspector App
- Industry-specific checklist auto-loaded
- AI co-pilot guides inspector (per checklist)

**Step 5: Multimedia Proof Collection**
- **Minimum required per industry:**
  - 5+ photos (premises · documents · key equipment)
  - 10-30s video walking through premises
  - GPS coordinates (auto-captured · validated against Sub territory)
  - Signed inspection form (digital signature on phone)
  - All encrypted before upload
  
- **Industry-specific additions:**
  - Medical (WMS): clinic signage · diploma display · DRAP cert visible · clean facility
  - Education (HPS): classroom condition · safety features · sample lesson plan
  - Food (FBS): kitchen hygiene · cold chain · pest control
  - Etc.

**Step 6: AI Verification of Proofs**
- AI Fraud Detector runs:
  - Image forensics (EXIF · reverse search · copy-paste detection)
  - Video tampering (frame inconsistency · audio mismatch)
  - GPS validation (within Sub's territory · not VPN)
  - Timestamp validation (recent · not pre-dated)
  - Document forgery (font · pixel · AI watermark)
- AI confidence threshold: ≥0.90 for medical/legal
- If any check fails → escalate to DMO Investigation

**Step 7: Inspector Submits Report**
- All data uploaded to EHB CRB database
- Report status: "Submitted" → "AI Pre-Reviewed" → "Awaiting Master Approval"
- User notified
- Inspector earns fee (auto-routed via Wallet per Rule 6)

### Phase C — Approval (Day 6-7)

**Step 8: Master Franchise Review**
- Master Franchise of user's region reviews report
- 24-hour SLA
- Can:
  - Approve (90% of cases) → auto-issue L6 cert
  - Request additional info (5%) → loops back to inspector
  - Reject with reason (3%) → user can appeal
  - Escalate to Corporate (2%) → high-stakes review

**Step 9: Certificate Auto-Issuance**
- AI Cert Generator (per CRB Rule 5):
  - PDF generated (industry-specific template)
  - QR code embedded (links to blockchain explorer)
  - Serial number (EHB-PK-WMS-Karachi-P2-L6-0001 format)
  - 1-year validity
  - Auto-emailed (Urdu + English)
  - Auto-SMS via JazzCash partner
- Blockchain hash anchored (Phase 2: BSC immediate, Phase 3: Polkadot)
- Public Trust Profile updated (shareable URL)

**Step 10: User Profile Updated**
- CRB level updated: L5 → L6
- STL recalc triggered (per CRB Rule 3 formula)
- Industry-specific features unlocked
- User notified: "Mubarak ho! Aap ab L6 verified doctor hain"
- Marketing prompts: "Add to LinkedIn · share QR code · increase visibility"

### Phase D — Ongoing (6-month refills)

**Step 11: Refill Reminders**
- AI Refill Scheduler (per CRB Rule 5):
  - 30 days before: gentle reminder
  - 14 days before: urgent reminder
  - 7 days before: critical alert
  - 1 day before: final warning
  - Day-of: refill submission required
- Multilingual notifications · in-app + SMS + email
- Voice TTS for accessibility

**Step 12: Refill Verification**
- Industry-specific refill content:
  - Doctor: CME hours proof · 1 new patient case study
  - Teacher: New lesson plan · student feedback survey
  - Designer: Updated portfolio · 1 new project
  - Etc.
- AI grades refill (≥0.85 confidence)
- Miss 1: warning + 7-day grace
- Miss 2: downgrade L6 → L4 + listing pause
- Miss 3: downgrade L6 → L2 + audit

### Phase E — Failure Handling

**Document Rejection (Phase A)**
- AI auto-suggests fix ("Photo too blurry · re-upload")
- 3 retries allowed
- Then manual review by Sub

**Compliance Failure (Phase A-B)**
- Block + request specific docs
- Show user exactly what's missing

**Physical Inspection Failure (Phase B)**
- Premises doesn't match application
- Sub re-visit option (PKR 500 fee)
- L6 lock for 90 days
- DMO audit triggered

**Multimedia Fraud Detection (Phase B-C)**
- Immediate suspension
- DMO investigation queue
- AML alert if financial fraud
- Could lead to permanent ban

**Expert Audit Failure (Phase C · L7+)**
- L7 lock for 180 days
- Physical re-audit required
- Could escalate to Corporate review

---

## 💰 Part 6 — Fee Distribution (LOCKED)

### Per-Visit Fee Structure (PKR 500-2,000)

Fee depends on industry · region · L-level:

| Industry Type | Fee Range | Example |
|---------------|----------:|---------|
| Low-touch (digital docs) | PKR 200-500 | Tutor verification |
| Medium-touch | PKR 500-1,000 | Standard seller |
| High-touch (premises) | PKR 1,000-1,500 | Clinic · classroom · workshop |
| Critical-touch (regulated) | PKR 1,500-2,000 | Medical · legal · financial |

### LOCKED Fee Distribution (per CRB Rule + Franchise Rule)

For every PKR 1,000 fee:

| Recipient | % | Amount | Why |
|-----------|--:|-------:|-----|
| **Verifier (Sub Inspector)** | 45% | PKR 450 | Did the actual work |
| **EHB Core** | 37% | PKR 370 | Platform infrastructure · AI · audit |
| **Master Franchise** | 5% | PKR 50 | Approval review · oversight |
| **Referral (if any)** | 5% | PKR 50 | If user came via affiliate |
| **DMO** | 5% | PKR 50 | Governance · audit trail |
| **Corporate Franchise** | 2% | PKR 20 | Multi-region oversight |
| **Country Franchise** | 1% | PKR 10 | National audit |

**Total: 100%**

Disbursement: Auto-routed via Wallet within 24 hours of approval.

---

## 🎨 Part 7 — Complete UI/UX Specs (4 User Types)

### User Type 1: Verification Applicant (e.g. Doctor seeking L6)

**Theme:** MS Fluent (Theme A · public)
**Background:** #FAFAFA · Cards: #FFFFFF · Primary: #534AB7

**Screen 1: "Upgrade to L6 Franchise Endorsed"**

```
┌─────────────────────────────────────────────────────────────┐
│ EHB · Verification Upgrade                          [×]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Aap ka current level:  L5 Professional ⭐⭐⭐⭐⭐         │
│   Aap upgrade kar rahe:  L6 Franchise Endorsed             │
│                                                             │
│   Yeh kya milega:                                          │
│   ✓ Doctor verified badge (PMDC verified)                  │
│   ✓ Patient profile pe trust chip                          │
│   ✓ Wholesale price unlock                                  │
│   ✓ 50%+ booking rate increase (avg)                       │
│                                                             │
│   Kya chahiye:                                             │
│   • Physical clinic visit (Sub franchise will visit)       │
│   • PMDC license proof                                     │
│   • Diploma display                                        │
│   • Fee: PKR 1,500                                         │
│                                                             │
│   Estimated time: 5-7 working days                         │
│                                                             │
│   [Yes · Start Verification]  [Maybe later]                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Components used:**
- ServiceTile (current L5)
- ProgressRing (showing L5 → L6 progress)
- BulletList (benefits + requirements)
- CTAPrimary "Start Verification"
- CTASecondary "Maybe later"

**Accessibility:**
- Big icons (64×64 stethoscope · check marks)
- Voice prompt: "Aap apni clinic verify karwana chahte hain?"
- TTS reads benefits aloud
- Bilingual (Urdu + English inline)

**Screen 2: "Inspector Coming · Wait Confirmation"**

```
┌─────────────────────────────────────────────────────────────┐
│ Verification Booked!                                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   ⏳ Looking for nearest inspector...                       │
│                                                             │
│   ✓ Found: Dr. Khalid Mehmood (Sub L9)                     │
│     Karachi · Health specialty · 4.8 ⭐ (147 visits)        │
│                                                             │
│   📅 Scheduled: Tomorrow · 10:00 AM                        │
│   📍 Your clinic address: [DHA · Karachi]                  │
│                                                             │
│   What inspector will check:                                │
│   • Clinic premises (signage · cleanliness · equipment)    │
│   • Your PMDC license (original document)                  │
│   • Your degree (original document)                        │
│   • Take 5 photos + 30s video                              │
│   • Sign your inspection report                            │
│                                                             │
│   Inspector's WhatsApp: +92 333 ... (auto-shared)          │
│                                                             │
│   [Reschedule]    [Cancel · refund minus PKR 200]          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Screen 3: "Verification Complete · L6 Active!"**

```
┌─────────────────────────────────────────────────────────────┐
│  🎉 Mubarak ho! L6 Verified                                 │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Aap ab EHB Verified Doctor hain · L6 Franchise Endorsed  │
│                                                             │
│   [QR Code Image]                                          │
│                                                             │
│   Cert: EHB-PK-WMS-Karachi-P2-L6-0001                      │
│   Valid: 12 months (until 2027-05-13)                      │
│   Blockchain: ✓ Anchored on BSC                            │
│                                                             │
│   What changed:                                            │
│   ✓ Patient profile now shows: "L6 Verified ⭐⭐⭐⭐⭐⭐"   │
│   ✓ Booking rate expected to increase 50%+                 │
│   ✓ Can offer high-value consultations (>PKR 5,000)        │
│   ✓ Unlimited appointments/day                             │
│                                                             │
│   Next refill due: 2026-11-13 (in 6 months)                │
│                                                             │
│   [Download Cert PDF]  [Share on LinkedIn]  [View Profile] │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### User Type 2: Inspector (Sub L8+ Franchise)

**Theme:** iOS Diamond (Theme B · franchise)
**Background:** Plastic coating · gloss + shimmer

**Screen 1: "Today's Verification Queue"**

```
┌─────────────────────────────────────────────────────────────┐
│ EHB Inspector Dashboard                          Dr. Khalid │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Today's queue: 3 inspections                              │
│   Estimated earnings: PKR 3,500                            │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐  │
│   │ #1 · 10:00 AM · Dr. Ahmed (Clinic)                  │  │
│   │     DHA Karachi · WMS L6 upgrade                    │  │
│   │     Fee: PKR 1,500 (45% = PKR 675 to you)          │  │
│   │     [Navigate]  [WhatsApp]  [Start Verification]    │  │
│   └─────────────────────────────────────────────────────┘  │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐  │
│   │ #2 · 2:00 PM · Ms. Sara (Tuition)                  │  │
│   │     Gulshan · HPS L6 upgrade                        │  │
│   │     Fee: PKR 1,000 (45% = PKR 450 to you)          │  │
│   │     [Navigate]  [WhatsApp]  [Pending]               │  │
│   └─────────────────────────────────────────────────────┘  │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐  │
│   │ #3 · 5:00 PM · Restaurant XYZ                       │  │
│   │     North Nazimabad · FBS L6 upgrade                │  │
│   │     Fee: PKR 1,500 (45% = PKR 675 to you)          │  │
│   │     [Navigate]  [WhatsApp]  [Pending]               │  │
│   └─────────────────────────────────────────────────────┘  │
│                                                             │
│   STL today: 87 (target: 90+)                              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Screen 2: "On-Site Inspection Checklist"**

```
┌─────────────────────────────────────────────────────────────┐
│ Inspecting Dr. Ahmed · WMS L6 Upgrade        [GPS verified]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   AI Co-Pilot guidance:                                    │
│   "Pehle premises ka tour len · phir documents check"     │
│                                                             │
│   ☐ Premises Photos (5 required)                          │
│      [📸 Take Photo]  Photos: 0/5                          │
│                                                             │
│   ☐ Video Walk-Through (30 seconds)                       │
│      [🎥 Record Video]  Duration: 0:00                     │
│                                                             │
│   ☐ PMDC License (original)                               │
│      [📸 Photo]  Status: Pending                          │
│      AI will verify against PMDC API                       │
│                                                             │
│   ☐ Degree Certificate (original)                         │
│      [📸 Photo]  Status: Pending                          │
│      AI will verify against HEC API                        │
│                                                             │
│   ☐ Clinic Signage Visible                                │
│      [✓ Confirm]                                          │
│                                                             │
│   ☐ Cleanliness Score (1-5)                               │
│      [⭐⭐⭐⭐⭐]                                            │
│                                                             │
│   ☐ Equipment Operational                                 │
│      [✓ Confirm]                                          │
│                                                             │
│   ☐ Doctor's Signature                                    │
│      [✏️ Sign on screen]                                  │
│                                                             │
│   GPS: ✓ Verified (within Karachi territory)               │
│                                                             │
│   [Submit Inspection Report]                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### User Type 3: Master Franchise (Approver)

**Theme:** iOS Diamond (Theme B)

**Screen 1: "Approval Queue"**

```
┌─────────────────────────────────────────────────────────────┐
│ Master Franchise Dashboard · Karachi · Health Module        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Pending Approvals: 12 · Avg time: 4.2 hours              │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐  │
│   │ Dr. Ahmed (Clinic) · L6 Upgrade                     │  │
│   │ Inspector: Dr. Khalid (Sub L9)                      │  │
│   │ Submitted: 2 hours ago                              │  │
│   │ AI Score: 92/100 ✓ (Low risk)                       │  │
│   │ [Quick Approve]  [View Details]                     │  │
│   └─────────────────────────────────────────────────────┘  │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐  │
│   │ Restaurant XYZ · L6 Upgrade                         │  │
│   │ Inspector: Mr. Ali (Sub L8)                         │  │
│   │ Submitted: 5 hours ago                              │  │
│   │ AI Score: 67/100 ⚠ (Medium risk · check HACCP)      │  │
│   │ [Review Carefully]  [View Details]                  │  │
│   └─────────────────────────────────────────────────────┘  │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐  │
│   │ Beauty Salon ABC · L6 Upgrade                       │  │
│   │ Inspector: Ms. Sara (Sub L8)                        │  │
│   │ Submitted: 8 hours ago                              │  │
│   │ AI Score: 45/100 🚨 (High risk · DRAP missing)      │  │
│   │ [Reject]  [Request Info]  [View Details]            │  │
│   └─────────────────────────────────────────────────────┘  │
│                                                             │
│   This week: Approved 38 · Rejected 2 · Escalated 1        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### User Type 4: DMO Officer (Internal · Dark Glass)

**Theme:** Dark Glass (Theme C · internal)
**Background:** #0C0E1A · Cards: #13162A · Primary: #7B6EF6

**Screen 1: "DMO Verification Audit Queue"**

```
┌─────────────────────────────────────────────────────────────┐
│ DMO_INSPECTOR Dashboard · Health Module                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   🚨 Flagged Verifications: 3                              │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐  │
│   │ Restaurant XYZ · FRAUD DETECTED                     │  │
│   │ Photos appear staged · GPS mismatch                 │  │
│   │ Risk: 95/100 🚨🚨🚨                                │  │
│   │ AI confidence: 0.94                                 │  │
│   │ Inspector: Mr. Ali (Sub L8) · ⚠ 3rd flag this month│  │
│   │                                                     │  │
│   │ Suggested actions:                                  │  │
│   │ ☐ Suspend verification                              │  │
│   │ ☐ Re-inspect via different Sub                      │  │
│   │ ☐ Investigate inspector pattern                     │  │
│   │ ☐ Slash applicant (if confirmed)                    │  │
│   │                                                     │  │
│   │ [View AI Analysis]  [Take Action]                   │  │
│   └─────────────────────────────────────────────────────┘  │
│                                                             │
│   This week: 47 audits · 3 flagged · 0 false positives     │
│   AI accuracy: 96.4%                                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🤖 Part 8 — AI Integration at Every Step (Founder Lock)

Per founder requirement: "AI har jagah".

### AI Hooks Mapped to Flow

| Phase | Step | AI Module | What It Does |
|-------|------|-----------|--------------|
| A | App pre-screen | Fraud Detector | Doc forgery · cross-ref NADRA · risk score |
| A | Inspector routing | Business Advisor | Optimal inspector match (skill · location · capacity) |
| A | Multilingual notifications | Content Simplifier | Auto-translate to user language |
| B | Inspector co-pilot | Tutor + Business | Guides inspector through checklist · industry rules |
| B | Photo verification | Fraud Detector | EXIF · reverse search · forgery detection |
| B | Video verification | Fraud Detector | Frame consistency · audio analysis · deepfake detection |
| B | GPS validation | Fraud Detector | Sub territory · VPN detection · timezone match |
| B | Document API | Fraud Detector | PMDC/HEC/ICAP/SECP cross-check |
| C | Master review | Business Advisor | AI risk score · approval recommendation |
| C | Cert generation | Tutor (writing) | Multilingual cert · QR · serial · blockchain hash |
| D | Refill reminders | Business Advisor | Personalized timing · language · channel optimization |
| D | Refill grading | Tutor | AI grades refill submissions |
| E | Failure handling | Fraud Detector | Pattern detection · auto-suspend on critical |
| E | DMO investigation | Lawyer + Fraud | Compile evidence · suggest action |

**Total AI hooks in verification flow: 14**
**Phase 1 hooks (live at pilot): 8**
**Phase 2 hooks (post-pilot): 6**

---

## 📊 Part 9 — API Endpoints (Backend Developer Skill Output)

```
POST   /api/v1/crb/applications              · Create new application
GET    /api/v1/crb/applications/:id          · Get application status
POST   /api/v1/crb/inspections/schedule      · Schedule inspector visit
GET    /api/v1/crb/inspections/queue         · Inspector queue
POST   /api/v1/crb/inspections/:id/start     · Start inspection (GPS verified)
POST   /api/v1/crb/inspections/:id/submit    · Submit report with proofs
POST   /api/v1/crb/proofs/upload             · Upload multimedia proofs
POST   /api/v1/crb/proofs/:id/verify-ai      · AI verification trigger
GET    /api/v1/crb/approvals/queue           · Master approval queue
POST   /api/v1/crb/approvals/:id/decision    · Approve/reject/request-info
POST   /api/v1/crb/certificates/issue        · Auto-issue cert (after approval)
GET    /api/v1/crb/certificates/:id          · Public cert verification
GET    /api/v1/crb/certificates/:id/qr       · QR code for cert
POST   /api/v1/crb/refills/:id/submit        · Submit refill
GET    /api/v1/crb/refills/upcoming          · User's upcoming refills
POST   /api/v1/franchise/inspectors/match    · Auto-route to nearest inspector
GET    /api/v1/franchise/inspectors/earnings · Inspector earnings dashboard
POST   /api/v1/wallet/inspector-payout       · Trigger inspector payment
POST   /api/v1/blockchain/cert-anchor        · Anchor cert hash on-chain
POST   /api/v1/dmo/verifications/flag        · DMO officer flags verification
```

All endpoints:
- Versioned `/api/v1/`
- `pssGate(minLevel)` middleware applied
- Standard error envelope
- Audit auto-logs

---

## 📊 Part 10 — Database Schema (NestJS + MongoDB)

```typescript
// crb_applications
{
  _id: ObjectId,
  user_id: string,
  industry_code: string,         // 'WMS' | 'OLS' | ...
  target_crb_level: number,      // 1-10
  application_status: enum,       // 'submitted' | 'ai_screened' | 'inspector_assigned' | etc.
  ai_risk_score: number,         // 0-100
  fee_paid: number,
  fee_currency: 'PKR' | 'USD' | 'EHBGC',
  created_at: Date,
  approved_at: Date
}

// crb_inspections
{
  _id: ObjectId,
  application_id: string,
  inspector_user_id: string,     // Sub franchise inspector
  inspector_franchise_tier: enum,
  scheduled_at: Date,
  arrived_at: Date,
  gps_lat: number,
  gps_lng: number,
  gps_verified: boolean,
  status: enum,
  fee_distribution: {
    inspector: number,           // 45% of fee
    ehb_core: number,            // 37%
    master: number,              // 5%
    referral: number,            // 5%
    dmo: number,                 // 5%
    corporate: number,           // 2%
    country: number              // 1%
  }
}

// crb_inspection_proofs (one record per proof)
{
  _id: ObjectId,
  inspection_id: string,
  proof_type: enum,              // 'photo' | 'video' | 'document'
  file_url: string,              // encrypted S3 URL
  file_hash: string,             // SHA-256
  ai_verification: {
    forgery_score: number,       // 0-1
    reverse_search_match: boolean,
    exif_consistent: boolean,
    timestamp_valid: boolean,
    gps_match: boolean,
    confidence: number,          // 0-1
    flags: string[]              // [] or ['suspicious_lighting', ...]
  },
  uploaded_at: Date
}

// crb_certificates
{
  _id: ObjectId,
  user_id: string,
  serial: string,                // 'EHB-PK-WMS-Karachi-P2-L6-0001'
  crb_level: number,
  industry_code: string,
  issue_date: Date,
  expiry_date: Date,
  blockchain_hash: string,
  qr_code_url: string,
  pdf_url: string,
  revoked: boolean,
  revoke_reason: string,
  refill_due_at: Date
}

// crb_refills
{
  _id: ObjectId,
  cert_id: string,
  user_id: string,
  due_at: Date,
  submitted_at: Date,
  industry_specific_content: object, // varies per industry
  ai_grade: number,              // 0-100
  status: enum                   // 'pending' | 'submitted' | 'graded' | 'failed' | 'expired'
}

// franchise_verifier_routing (tracks inspector cascade)
{
  _id: ObjectId,
  application_id: string,
  attempted_priorities: [
    { priority: 1, inspector_id: '...', status: 'declined', reason: '...' },
    { priority: 2, inspector_id: '...', status: 'accepted' }
  ],
  final_inspector_id: string,
  sla_breaches: number
}
```

---

## 📊 Part 11 — User Stories (Auto-Generated · 15 Stories)

### Story 1 · Happy Path · Doctor L5 → L6 (Patient view)

```
As a Patient at PSS L1 booking a doctor,
I want to see L6 verified doctors with PMDC verified badge,
so that I trust the doctor is real and licensed.

Acceptance:
[ ] Doctor profile shows L6 chip + PMDC badge + QR
[ ] Click chip → see verification chain (PSS · CRB · DMO clean)
[ ] Click QR → opens blockchain explorer · proves authenticity
[ ] If L6 expired → red badge + "Renewal pending"

Pilot critical: N (Phase 2 health)
Sprint: Q3 2026
Industry: WMS · STL gate: L0+ · PSS gate: L1+
Multilingual: "Verified Doctor · L6 · PMDC ✓"
```

### Story 2 · Happy Path · Doctor Applies for L6

```
As a Doctor at PSS L3 + CRB L5,
I want to upgrade to L6 with physical clinic verification,
so that patients trust me more and I get more bookings.

Acceptance:
[ ] One-click "Upgrade to L6" button visible
[ ] Wizard explains process (5-7 days · PKR 1,500 fee)
[ ] Inspector auto-assigned within 4 hours
[ ] Receive WhatsApp from inspector
[ ] Inspection completed · cert in 5-7 days
[ ] Booking rate increase tracked

Pilot critical: N
Sprint: Q3 2026
```

### Story 3 · Inspector Role · Daily Workflow

```
As a Sub L9 Inspector in Karachi (Health specialty),
I want to see my daily inspection queue + earnings,
so that I know what to do and what I'll earn.

Acceptance:
[ ] Today's queue shows all scheduled inspections
[ ] GPS-aware (sorted by distance)
[ ] Earnings preview per inspection
[ ] One-click navigation · WhatsApp · start inspection
[ ] Industry-specific checklist auto-loads
[ ] Inspection report templates pre-filled
```

### Story 4 · Master Franchise Approval

```
As a Master Franchise in Karachi (Health module),
I want to review inspector reports with AI risk score,
so that I approve quickly when low-risk · scrutinize when high-risk.

Acceptance:
[ ] Approval queue sorted by AI risk (high to low)
[ ] One-click approve for AI score >85
[ ] Detail view for medium/high risk
[ ] Can request additional info from inspector
[ ] Can escalate to Corporate
```

### Story 5 · DMO Fraud Investigation

```
As a DMO_INSPECTOR officer,
I want to see flagged verifications with AI confidence,
so that I investigate suspicious patterns + auto-suspend confirmed fraud.

Acceptance:
[ ] Flagged queue auto-populates from AI scans
[ ] Visual evidence side-by-side (original vs AI analysis)
[ ] One-click suspend · re-inspect · slash
[ ] Pattern detection on inspectors (if same inspector flagged multiple times)
[ ] Audit trail anchored to blockchain (T3+)
```

### Story 6 · Denied Access · L3 User

```
As a User at PSS L3 + CRB L3,
when I try to apply for L6 directly,
I see "Complete L4 and L5 first · they're prerequisites".

Acceptance:
[ ] Clear path shown: L3 → L4 (exam) → L5 (practical) → L6 (physical)
[ ] Each step's requirements listed
[ ] No "Skip to L6" option
[ ] Fast-track option if industry expert
```

### Story 7 · Failure · Inspector No-Show

```
As a User at L5 who scheduled inspection,
when inspector doesn't arrive (or cancels last minute),
the system auto-reroutes to next priority inspector + extends fee validity.

Acceptance:
[ ] No-show detected after 30-min wait
[ ] Auto-WhatsApp inspector to confirm
[ ] If no response in 1 hour → escalate
[ ] Next inspector auto-found within 4 hours
[ ] User notified of new schedule
[ ] Original inspector's STL drops -5 (no-show penalty)
```

### Story 8 · Edge · Foreign-Trained Doctor

```
As a Doctor with foreign MBBS (UK/USA),
my CRB L6 requires HEC equivalence + PMDC + clinic verify.

Acceptance:
[ ] HEC equivalence API check (3-7 days)
[ ] If foreign degree not recognized → manual review queue
[ ] PMDC registration required (separate flow)
[ ] Only after both → schedule physical clinic inspection
[ ] Cert mentions "Foreign-trained · HEC equivalent"
```

### Story 9 · Refill · 30 days before due

```
As a Doctor with L6 cert (5 months ago),
I receive a reminder that my refill is due in 30 days.

Acceptance:
[ ] In-app notification + WhatsApp + email
[ ] Shows what refill content I need (CME hours · case study)
[ ] One-click "Start Refill" button
[ ] AI co-pilot to fill content
[ ] Submit · AI grades · approved if ≥0.85 confidence
```

### Story 10 · Refill Miss · Downgrade

```
As a Doctor who missed 2 refills,
my L6 auto-downgrades to L4 + listing pauses.

Acceptance:
[ ] Day 1 after due: warning + 7-day grace
[ ] Day 7: downgrade L6→L4 · listing paused
[ ] Notification: "Aap ka cert expired · refill submit karein"
[ ] Pathway shown to recover
[ ] Patients see "Cert expired · doctor unavailable"
```

### Story 11 · Cross-Industry · Multi-Specialty

```
As a Doctor who is also a Pharmacist,
I need separate CRB verifications for each.

Acceptance:
[ ] Can apply for CRB L6 in WMS (Doctor)
[ ] AND separately L7 in PHA (Pharmacist)
[ ] Each has own cert + serial
[ ] Profile shows both badges
[ ] Refills tracked separately
```

### Story 12 · Edge · Inspector Conflict of Interest

```
As an Applicant in a small town with only 1 Sub L8 inspector,
and that inspector happens to be my brother-in-law,
the system flags conflict + routes to next priority.

Acceptance:
[ ] Family relation check (CNIC family link from NADRA)
[ ] If detected → block inspector + route to Master Franchise level
[ ] User notified of routing
[ ] No additional fee for re-routing
```

### Story 13 · Multilingual · Punjabi-Speaking Applicant

```
As a Doctor in Lahore who prefers Punjabi,
I can request the inspection report in Punjabi.

Acceptance:
[ ] Language preference set in profile
[ ] Inspector report auto-translated (AI · Phase 2)
[ ] Cert PDF available in Punjabi
[ ] TTS voice in Punjabi (Phase 2)
[ ] WhatsApp messages in Punjabi
```

### Story 14 · Accessibility · Visually Impaired Applicant

```
As a Visually impaired Lawyer applying for L7,
I can complete the entire application via voice.

Acceptance:
[ ] All forms voice-input compatible
[ ] TTS reads back every confirmation
[ ] Screen reader compatible
[ ] Inspector aware (mentioned in checklist)
[ ] Accessibility considerations in approval review
```

### Story 15 · Audit · Founder Wants Statistics

```
As Founder (Muhammad Rafi),
I want a weekly dashboard of CRB verifications.

Acceptance:
[ ] Total verifications this week
[ ] By industry · by tier · by region
[ ] AI flag rate · DMO investigation rate
[ ] Inspector performance leaderboard
[ ] Cost per verification
[ ] Revenue per verification (fees)
[ ] Quality metrics (refill success · complaint rate)
```

---

## 📊 Part 12 — Phase 1 vs Phase 2 Implementation Plan

### Phase 1 (Pilot · June 5 2026)

**Live:**
- CRB L1-L3 only (digital methods)
- 2 industries: HPS (Education) · GSM (GoSellr Business)
- Manual inspector routing (founder/Master decides)
- Existing 4 fraud rules
- Manual cert PDF (no auto-issue)
- No regulator APIs yet
- No blockchain anchor

**Deferred to Phase 2:**
- L4-L10 ladder
- Physical inspection routing
- AI auto-grading
- Regulator APIs (PMDC · HEC · etc.)
- Auto cert generation with QR
- Blockchain anchoring
- 6 of 9 industries
- Multimedia fraud detection

### Phase 2 (Post 5/5 KPI Gate)

**Activates:**
- L4-L9 full ladder (L10 only governance)
- All 9 high-trust industries (WMS · OLS · HPS · LDS · RES · CNS · FBS · WES · BCS · AGTS)
- AI-graded practical exams
- Auto refill scheduler with reminders
- Auto cert with QR + blockchain hash
- Regulator APIs (PMDC · HEC · ICAP · SECP · FBR · DRAP · PTA · Bar Council)
- Physical verification routing automation (4-tier cascade)
- Multimedia fraud detection (image · video · GPS)
- Inspector mobile app
- Master Franchise approval dashboard
- DMO investigation queue

### Phase 3 (2027+)

**Advanced:**
- L10 SUPREME governance approval
- Multi-country verification (UAE · SA · TR · MY)
- Cross-border equivalence
- Continuous monitoring (L9-L10)
- AI bias auditing
- DAO governance for inspector promotions

---

## 📊 Part 13 — Founder Decision Points

Before Phase 1 launch, founder needs to decide:

| # | Decision | Default | Approve? |
|---|----------|---------|:--------:|
| 1 | CRB Phase 1 limited to L1-L3 only | ✅ Yes | [ ] |
| 2 | Only HPS + GSM in Phase 1 pilot | ✅ Yes | [ ] |
| 3 | Manual inspector routing in Phase 1 | ✅ Yes | [ ] |
| 4 | Physical verification deferred to Phase 2 | ✅ Yes | [ ] |
| 5 | Fee distribution: 45/37/5/5/5/2/1 | ✅ Yes (LOCKED) | [ ] |
| 6 | 4-step verifier cascade | ✅ Yes | [ ] |
| 7 | 6-month refill cycle | ✅ Yes | [ ] |
| 8 | 1-year cert validity | ✅ Yes | [ ] |
| 9 | AI risk score threshold 0.85 for medical/legal | ✅ Yes | [ ] |
| 10 | Blockchain anchoring weekly batches Phase 1 | ✅ Yes | [ ] |

---

## 🎯 Bottom Line

**Aap ke paas ab complete CRB + Franchise Verification System hai:**

✅ Universal flow LOCKED (PSS → CRB → JPS → SERVICE → DMO)
✅ 10-level ladder with physical at L6+
✅ 4-step verifier cascade (Sub → Master → Corporate → Country)
✅ Fee distribution LOCKED (45/37/5/5/5/2/1)
✅ Industry-specific overlays for 10 high-trust industries
✅ Complete UI/UX for 4 user types (Applicant · Inspector · Master · DMO)
✅ 14 AI hooks integrated (per founder lock)
✅ 20 API endpoints designed
✅ 6 MongoDB collections specified
✅ 15 user stories with acceptance criteria
✅ Phase 1/2/3 split clearly defined
✅ Founder 10 decision points listed

**This is your competitive moat:** No other platform has 38-industry × physical verification × AI fraud detection × blockchain anchoring × franchise distribution at this depth.

---

## Sources

- ehb-crb-auto-architect (v1.0)
- ehb-franchise-system-architect (v2.0)
- ehb-pss-auto-architect (v1.0)
- ehb-dmo-auto-architect (v1.0)
- ehb-wallet-auto-architect (v1.0)
- ehb-uiux-auto-designer (v1.0)
- ehb-ai-marketplace-auto-architect (v1.0)
- ehb-content-simplifier (v1.0)
- ehb-user-story-generator (v1.0)
- ehb-blockchain-auto-architect (v1.0)
- backend-developer (Nabeel polished v2.0)

## Changelog

| Date | Update |
|------|--------|
| 2026-05-13 | v1.0 · Complete CRB+Franchise Verification Flow · 13 parts · 4 UI/UX user types · 14 AI hooks · 20 APIs · 15 stories · 10 founder decisions |

---

*CRB + Franchise Verification Flow · v1.0 · 2026-05-13*
*"Physical · AI · Blockchain — three layers of trust nobody else has."*
*Owner: Muhammad Rafi · Maintained: Claude pair*
