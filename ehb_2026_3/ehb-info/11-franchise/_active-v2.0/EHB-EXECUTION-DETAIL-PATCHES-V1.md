# EHB Execution Detail Patches · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase C.0.1 · founder execution detail directive)
> **Authority:** Founder (Muhammad Rafi) · execution detail patch (NOT architecture)
> **Scope:** 15 implementation-ready execution patches (A-O) for devs to use as direct build inputs
>
> 🚨 **HARD RULE (per Phase C.0 lock):**
> - ✅ Architecture phase remains LOCKED
> - ✅ Governance preserved
> - ✅ Hierarchy preserved
> - ✅ Revenue model preserved
> - ✅ This is implementation patch ONLY
>
> **3 reconciliation flags raised below · founder must confirm before code starts.**

---

## 🎯 PURPOSE

Founder provided 15 categories (A-O) of execution-level detail. This canonical captures them verbatim as **implementation patches** that Backend/Frontend/UI/UX devs use directly to write code. Each patch maps to its parent execution spec category from `EHB-WMS-REMAINING-EXECUTION-SPECS-MASTER.md`.

---

## ⚠ 3 RECONCILIATION FLAGS (founder confirmation needed before W1 code starts)

### Flag 1: `STL_level: "L3"` string in users table vs locked dual-mode

**Founder patch (Section C):**
```
users.STL_level   ← string like "L3"
```

**Locked architecture (Round 7 · STL-SCORE-MAPPING-V2.md):**
```
System stores Score (0-100 integer) · UI displays both Score + Level (L1-L10)
```

**Question for founder:**
- Option A: Store `stl_score INT(0-100)` · derive `STL_level` in API response (RECOMMENDED · matches Round 7 lock)
- Option B: Store both columns · `stl_score` + `stl_level_string` (denormalized · drift risk)
- Option C: Override Round 7 lock · store only level string (NOT recommended · breaks 58 gold-master tests)

**My recommendation: Option A** · default unless founder picks other.

---

### Flag 2: KPI gates · 2 different sets exist

**Founder patch (Section M · launch readiness):**
| KPI | Target |
|-----|:------:|
| Uptime | 99% |
| Payment Success | 95% |
| Complaint Resolution | <24h |
| STL Accuracy | 100% |
| Emergency Routing | <60 sec |

**Locked Phase 2 unlock gate (Round 16 · 5/5 KPI):**
| KPI | Target |
|-----|:------:|
| NPS | ≥ 40 |
| Refund rate | ≤ 5% |
| Settlement accuracy | 100% |
| SLA compliance | ≥ 90% |
| Uptime | ≥ 99.5% |

**Question for founder:**
- These are 2 different gates serving 2 different purposes:
  - Section M = **Day-1 launch readiness** (technical health check before pilot goes live)
  - Round 16 = **30-day Phase 2 unlock** (business KPI gate before Health activates)
- Both can co-exist without conflict
- Recommendation: KEEP BOTH · rename for clarity:
  - "Pilot Go-Live Gate" (Section M · Day 1 minimums · technical)
  - "Phase 2 Unlock Gate" (Round 16 · 30-day · business)

**My recommendation: KEEP BOTH (renamed)** · default unless founder rejects.

---

### Flag 3: Appointments/Telemedicine/Emergency tables · scope check

**Founder patch (Section C):**
- `appointments` table
- `telemedicine_sessions` table
- `emergency_cases` table

**Architecture lock (Round 26-27):**
- Health (HLT/WMS) = Phase 2 deferred (post 5/5 KPI gate · ~July+)
- Pilot June 5 = Education + Business ONLY (no Health)

**Question for founder:**
- These 3 tables are **Health-specific** (per HLT-WMS-UNIFIED.md v1.1)
- Pilot pe inka data flow nahi hoga (Education + Business mein appointments/telemed/emergency nahi hain)
- Aap chahte hain main:
  - Option A: **Mark these as Phase 2 schema** (RECOMMENDED · pilot devs ignore · Health team activates later)
  - Option B: **Build empty tables in Phase 1** (waste of W1 effort · pilot pe use nahi hongay)
  - Option C: **Replace with `orders` + `service_sessions` generic** (Phase 1 actually needs these for Education/Business)

**My recommendation: Option A (mark Phase 2) + Option C parallel (Phase 1 generic orders)** · default unless founder picks other.

---

## 📋 15 EXECUTION PATCHES (A-O · founder verbatim)

---

### A. Settlement Engine Execution Detail (W3 · Phase 1)

**Maps to:** Master Canonical Item 1 (DB Schemas) + Item 4 (Integrations · JC/EP)

#### Final revenue flow

```
Customer Payment
↓
Escrow Wallet
↓
Fraud Validation
↓
STL Validation
↓
Settlement Engine
↓
Auto Revenue Distribution
↓
Audit Logging
```

#### Required wallet tables

**`wallets`**
```sql
wallet_id UUID PK
user_id UUID FK
wallet_type ENUM('user', 'sub', 'master', 'corporate', 'country', 'hq', 'reserve', 'escrow')
currency CHAR(3) DEFAULT 'PKR'
available_balance DECIMAL(18,2)
locked_balance DECIMAL(18,2)
status ENUM('active', 'frozen', 'closed')
created_at TIMESTAMP
updated_at TIMESTAMP
```

**`wallet_transactions`**
```sql
transaction_id UUID PK
wallet_id UUID FK
transaction_type ENUM('credit', 'debit', 'lock', 'unlock', 'refund', 'fee')
amount DECIMAL(18,2)
currency CHAR(3)
reference_id UUID    -- FK to order_id / settlement_id / refund_id
status ENUM('pending', 'completed', 'failed', 'reversed')
fraud_score INT(0-100)
created_at TIMESTAMP
```

**`settlements`**
```sql
settlement_id UUID PK
order_id UUID FK
gross_amount DECIMAL(18,2)
platform_fee DECIMAL(18,2)        -- HQ 50%
franchise_fee DECIMAL(18,2)       -- Sub 20% + Master 10%
provider_fee DECIMAL(18,2)        -- 70% (universal) or 85% Track A / 70% Track B
tax_amount DECIMAL(18,2)
net_amount DECIMAL(18,2)
status ENUM('pending', 'processed', 'reversed')
processed_at TIMESTAMP
created_at TIMESTAMP
```

#### Required logic

**Escrow rules:**
- Funds lock until service completion
- Disputes freeze payout
- Refunds reverse split automatically (race-condition safe)

**Fraud rules:**
- Duplicate payout detection (idempotency key)
- Abnormal STL payout blocking (auto-flag if payout > median × 5)
- High-risk transaction hold (manual DMO review queue)

---

### B. 58 STL Gold-Master Tests · Complete Structure (W3 · Phase 1)

**Maps to:** Master Canonical Item 13 (QA · STL gold-master tests)

#### Test groups

| Group | Tests |
|-------|:-----:|
| STL Access | 8 |
| STL Upgrades | 7 |
| STL Penalties | 6 |
| STL Visibility | 5 |
| STL Automation | 8 |
| STL Governance | 7 |
| STL Fraud Impact | 5 |
| STL Emergency Logic | 4 |
| STL Audit Trails | 4 |
| STL Revenue Logic | 4 |
| **TOTAL** | **58** |

#### Example test

```
Test:
  Low STL doctor attempts restricted emergency override
Expected:
  - Blocked
  - Governance alert triggered
  - Audit log created
```

> **Note:** Tests must be regression-locked. Any STL formula change requires re-running all 58 (per CLAUDE.md rule).

---

### C. DB Schema · Column Level (W1 · Phase 1)

**Maps to:** Master Canonical Item 1

#### Phase 1 universal table (REVISED per Flag 1)

**`users`**
```sql
id UUID PK
full_name VARCHAR(200)
phone_number VARCHAR(20) UNIQUE
email VARCHAR(200) UNIQUE
password_hash VARCHAR(255)
cnic_hash VARCHAR(255)        -- encrypted
role_id UUID FK
stl_score INT(0-100)          -- per Round 7 dual-mode (Flag 1)
status ENUM('active','suspended','banned','deleted')
is_verified BOOLEAN
created_at TIMESTAMP
updated_at TIMESTAMP
deleted_at TIMESTAMP NULLABLE
```
> Derive `stl_level` (L1-L10) in API response · per `STL-SCORE-MAPPING-V2.md`.

#### Phase 2 Health-specific tables (NOT Phase 1 · per Flag 3)

**`appointments`** (Phase 2 · Health)
```sql
appointment_id UUID PK
patient_id UUID FK
doctor_id UUID FK
hospital_id UUID FK
appointment_type ENUM('consultation','followup','emergency','telemedicine')
appointment_status ENUM('scheduled','in_progress','completed','cancelled','no_show')
scheduled_time TIMESTAMP
consultation_fee DECIMAL(18,2)
payment_status ENUM('pending','paid','refunded')
ai_summary_id UUID FK NULLABLE
created_at TIMESTAMP
updated_at TIMESTAMP
```

**`telemedicine_sessions`** (Phase 2 · Health)
```sql
session_id UUID PK
appointment_id UUID FK
session_provider ENUM('livekit','mediasoup','janus','agora')   -- LiveKit Phase 2 default per Section G
recording_enabled BOOLEAN
encryption_status ENUM('aes256','aes128','none')
session_start TIMESTAMP
session_end TIMESTAMP NULLABLE
session_status ENUM('scheduled','active','ended','failed')
created_at TIMESTAMP
```

**`emergency_cases`** (Phase 2 · Health)
```sql
case_id UUID PK
patient_id UUID FK
severity_level ENUM('critical','high','moderate','low')
location_coordinates POINT     -- PostGIS or lat/lng JSON
assigned_hospital_id UUID FK NULLABLE
ambulance_status ENUM('not_dispatched','dispatched','en_route','arrived','completed')
ai_risk_score INT(0-100)
governance_flag BOOLEAN DEFAULT FALSE
created_at TIMESTAMP
```

> **Phase 1 needs (parallel · per Flag 3 Option C):** Generic `orders` + `service_sessions` tables for Education/Business pilot. To be detailed in DB schema W1 ticket.

---

### D. OpenAPI Execution Format (W1-W3 · Phase 1)

**Maps to:** Master Canonical Item 2

#### Login API · `POST /api/v1/auth/login`

**Request:**
```json
{
  "phone_number": "+923001234567",
  "password": "******"
}
```

**Response (200):**
```json
{
  "token": "jwt_token",
  "refresh_token": "refresh_token",
  "user": {
    "id": "uuid",
    "role": "doctor",
    "stl_score": 75,
    "stl_level": "L7"
  }
}
```

**Errors:**
- `401` Invalid credentials
- `403` STL restricted (e.g. account suspended)
- `429` Too many requests (rate limit)
- `500` Server error

> Same pattern applies to all 15 MES endpoints · OpenAPI 3.0 spec to be generated W1-W3.

---

### E. AI Prompt Engineering · Symptom AI (Phase 2 · Health)

**Maps to:** Master Canonical Item 3

#### Master rule

```
AI MUST:
  - Identify symptoms
  - Classify urgency (critical/high/moderate/low)
  - Recommend next steps (self-care/GP/specialist/emergency)
  - Escalate emergencies (auto-route to Rescue 1122)

AI MUST NOT:
  - Issue legal diagnosis (per Q18 lock)
  - Prescribe controlled medication (per Q11 lock · doctors only)
  - Override doctors (per Q18 lock · AI assists only)
```

#### Output format (JSON)

```json
{
  "symptoms_identified": ["chest pain", "shortness of breath"],
  "concern_level": "high",
  "recommended_action": "immediate_emergency",
  "emergency_risk": true,
  "suggested_specialist": "cardiologist",
  "explainability_log_id": "uuid"
}
```

#### Auto-escalation triggers (immediate Rescue 1122 dispatch)

- Chest pain
- Stroke indicators (FAST: face droop · arm weakness · speech difficulty)
- Breathing failure
- Unconsciousness
- Suicidal indicators (per mental health protocol)

---

### F. PMDC Verification Flow (Phase 2 · Health)

**Maps to:** Master Canonical Item 4

```
Doctor Signup
↓
PMDC Number Submitted
↓
PMDC Verification API (real-time check vs registry)
↓
CRB Validation (credentials match · NADRA Verisys)
↓
Governance Review (DMO Manager confirms ambiguous)
↓
Doctor Approved
↓
STL Assigned (initial L3 · climbs with performance)
```

> CME credit tracking auto-pauses profile if credits expire (per Q14 lock).

---

### G. Telemedicine · Final Decision

**Maps to:** Master Canonical Item 5

| Phase | Choice | Reason |
|:-----:|--------|--------|
| **Phase 2 (initial)** | **LiveKit** | Easiest scaling · WebRTC-optimized · recording support · lower complexity · fast MVP deployment |
| **Phase 3 (advanced)** | **mediasoup** | Advanced scaling · custom routing · cost optimization at high volume |

> Decision LOCKED · no further research needed for Phase 2 build.

---

### H. Figma Execution Structure

**Maps to:** Master Canonical Item 6

#### Phase 1 (pilot) Figma files

1. **Customer mobile app** (Education + Business)
   - Onboarding · Service browse · Order · Tracking · Complaint · Profile

2. **4 Dashboards** (User · Sub · Master · Admin)
   - Per Round 16 lock · MS Fluent + iOS Diamond + Dark Glass

#### Phase 2 (Health) Figma files

1. **Patient mobile app** (Health-specific)
   - Onboarding · AI assistant · Appointments · Reports · Pharmacy · Emergency

2. **Doctor dashboard**
   - Patient queue · Consultation room · AI co-pilot · Prescriptions · Earnings

3. **Hospital dashboard**
   - ICU · Emergency board · Bed management · Analytics

#### Design system colors

```css
--primary:    #0F172A;   /* Slate 900 */
--secondary:  #2563EB;   /* Blue 600 */
--emergency:  #DC2626;   /* Red 600 */
--success:    #16A34A;   /* Green 600 */
```

> Per UI/UX skill Rule 1+2 · universal layout · uniform across dashboards.

---

### I. Legal Doc Execution Structure

**Maps to:** Master Canonical Item 7

#### Privacy Policy · required clauses

- Health data handling (HIPAA-equivalent Pakistan)
- AI usage disclosure (per Q18 lock · advisory only)
- Telemedicine limitations (per Q11 · doctors prescribe)
- Emergency handling (per Q10 · 1122 routing)
- Consent management (per Q21 · 90-day default)

#### Doctor Agreement · required clauses

- Verification obligations (PMDC · CRB · CME credits)
- Prescription rules (per Q11 lock)
- STL compliance (auto-pause on expired CME)
- Governance audits (DMO right to inspect)

> Phase 1 minimum: Privacy · ToS · Refund · Anti-MLM · Cookie · Telemedicine disclaimer · AI disclaimer (7 docs · per Section N).

---

### J. DigitalOcean Production Architecture (Phase 1)

**Maps to:** Master Canonical Item 11

#### Phase 1 setup

```
1× App Droplet (4vCPU · 8GB · 160GB · Ubuntu 24)
1× DO Managed PostgreSQL 16
1× Redis 7 (in-droplet OK for Phase 1 · managed for Phase 2)
1× DO Spaces (S3-compatible · for uploads)
Cloudflare CDN (DNS + DDoS protection · free tier)
```

#### Server specs

| Component | Spec |
|-----------|------|
| CPU | 4 vCPU |
| RAM | 8 GB |
| Storage | 160 GB SSD |
| OS | Ubuntu 24.04 LTS |
| Runtime | Node.js 20 LTS |
| DB | PostgreSQL 16 |
| Cache | Redis 7 |
| Reverse Proxy | Nginx |
| Process Manager | PM2 |
| SSL | Let's Encrypt + Certbot |

> **Estimated monthly cost:** ~USD 80-150 (Phase 1) · scales to ~USD 500-800 (Phase 2).

---

### K. DevOps Execution · CI/CD

**Maps to:** Master Canonical Item 10

#### Pipeline flow

```
GitHub Push
↓
Automated Tests (lint + unit + integration)
↓
Security Scan (npm audit + SAST)
↓
Staging Deploy (auto)
↓
QA Approval (manual · founder/QA Lead)
↓
Production Deploy (PM2 reload · zero downtime)
```

#### Required tools

| Tool | Purpose |
|------|---------|
| Docker | Containers (dev parity) |
| GitHub Actions | CI/CD orchestration |
| Nginx | Reverse proxy + SSL termination |
| Prometheus | Metrics collection |
| Grafana | Dashboards + alerts |

---

### L. Incident Response Playbook

**Maps to:** Master Canonical Item 16

#### P0 · Critical (immediate response)

```
Triggers:
  - Full outage
  - Emergency systems down (Phase 2)
  - Security breach

Response:
  - Immediate escalation (founder + dev lead)
  - Rollback to last green tag
  - Governance notification (DMO + audit log)
  - Status page update (within 5 min)
  - Post-mortem within 48h
```

#### P1 · High (response within 30 min)

```
Triggers:
  - AI failures (response > 30s · error rate > 5%)
  - Payment failures (success < 90% in 5-min window)
  - Telemedicine instability (Phase 2)

Response:
  - On-call dev investigates
  - Failover to backup if available
  - User-facing alert if > 15 min
```

#### P2 · Medium (response within 4h)
- Performance degradation · individual feature issues · non-critical bugs

---

### M. Pilot KPI Gates · Day-1 Launch Readiness

**Maps to:** Master Canonical Item 16 · Flag 2 (NEW gate · "Pilot Go-Live Gate")

| KPI | Target | Measurement window |
|-----|:------:|--------------------|
| Uptime | ≥ 99% | First 7 days post-launch |
| Payment Success | ≥ 95% | Per JazzCash + Easypaisa transaction |
| Complaint Resolution | < 24h | T1 complaints (low severity) |
| STL Accuracy | 100% | 58 gold-master tests pass |
| Emergency Routing | < 60 sec | Phase 2 only · 1122 dispatch |

> **NOT to be confused with:** "Phase 2 Unlock Gate" (Round 16 · 30-day · NPS≥40 · Refund≤5% · Settlement 100% · SLA≥90% · Uptime≥99.5%) · per Flag 2 both gates coexist.

---

### N. Phase 1 Legal Docs · Complete List

**Maps to:** Master Canonical Item 7

#### Build immediately (lawyer + Claude templates)

```
1. Privacy Policy
2. Terms of Service
3. Refund Policy
4. Anti-MLM Disclosure
5. Cookie Policy
6. Telemedicine Disclaimer (Phase 2 activation)
7. AI Assistance Disclaimer
```

> Claude can draft 80% · lawyer reviews + finalizes · founder signs.

---

### O. Hiring Message Structure

**Maps to:** Master Canonical Item 15 (already locked · Round 27)

#### Backend Dev required skills

```
- Node.js (4+ years)
- PostgreSQL (3+ years)
- Redis
- Docker
- JWT authentication
- REST APIs
Healthcare/security experience preferred
```

#### Frontend Dev required skills

```
- Next.js (4+ years)
- Tailwind CSS
- Dashboard systems
- Responsive design
- TypeScript
```

> Full job specs already in `EHB-TEAM-STRUCTURE.md` v1.0 · Section O is condensed version for LinkedIn/FB posts.

---

## 🚦 ANTI-CREEP STATUS RE-AFFIRMED

| Lock | Status |
|------|:------:|
| Architecture Round 1-27 | ✅ Preserved |
| MES v1.2 (14 tables · 15 endpoints) | ✅ Preserved |
| Universal hierarchy | ✅ Preserved |
| Universal revenue 50/20/10/10/10 + Health Track A/B | ✅ Preserved |
| Anti-MLM §7 | ✅ Preserved |
| Phase 1 = Education + Business pilot | ✅ Preserved |
| Health = Phase 2 deferred | ✅ Preserved · 3 Health tables marked Phase 2 |
| STL dual-mode (Score 0-100 + Level L1-L10) | ✅ Preserved · Flag 1 routes founder back to Round 7 lock |

**Zero architecture drift detected.** All 15 patches are implementation-level only.

---

## 🔗 BINDING REFERENCES

- `EHB-WMS-REMAINING-EXECUTION-SPECS-MASTER.md` v1.0 (parent canonical)
- `STL-SCORE-MAPPING-V2.md` (Flag 1 reference)
- `EHB-FOUNDER-MASTER-PLAN-V1.md` §10 KPI gates (Flag 2 reference)
- `HLT-WMS-UNIFIED.md` v1.1 (Flag 3 reference · Health = Phase 2)
- `PHASE-1-MES-ARCHITECTURE.md` v1.2 (14 tables baseline)
- `EHB-FRANCHISE-CANONICAL-V2.md` v2.1
- `EHB-PRIORITY-BUILD-ORDER.md` v1.0
- `EHB-TEAM-STRUCTURE.md` v1.0
- `EHB-PILOT-SERVICE-CATALOG.md` v1.1

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase C.0.1 · founder execution detail directive)** — Created. 15 execution patches A-O captured verbatim. 3 reconciliation flags raised (STL_level format · KPI gates dual-set · Health tables Phase 2). Architecture LOCKED preserved.

---

*Execution Detail Patches v1.0 LOCKED · 2026-05-08 · "Implementation-ready · Architecture protected · Code execution ready."*
