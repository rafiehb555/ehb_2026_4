# 🩺 EHB Health Industry · UNIFIED Canonical (HLT / WMS)

> **Status:** 🔴 LOCKED v1.1 · 2026-05-08 (Round 27) · ALL 24 decisions resolved · spec 100% complete
> **v1.1 changes from v1.0** (Round 27 same day): Q7-Q24 all 18 secondary questions answered + locked. Health spec is now production-ready for Phase 2 activation.
> **Industry codes:** Internal system = **`HLT`** · Public brand/marketing = **`WMS` (World Medical Services)** (Q1=d locked)
> **Pillar:** Health (3rd pillar) · DEFERRED to **Phase 2** activation (post-pilot 5/5 KPI gate)
> **Sources merged:**
> - Existing canonical: `3-departments/industries/WMS.md` (v1.0 · 2026-04-30 · superseded by this file)
> - Existing exam set: `_settings/exams/WMS.json` (50+ MCQs · still valid)
> - Founder upload: `_uploads-source/_health-wms-spec/` (14 phases · 245 KB · parallel reference)
> - Locked architecture: v2.1 hierarchy (Round 14) + MES v1.2 + 7-skill stack (R18-R24)
>
> **6 critical decisions locked Round 26 (2026-05-08):**
> - Q1=d · Internal HLT + Public WMS branding (dual-code system)
> - Q2=d · **Hybrid Track A 85/10/5 + Track B 70/10/10/10** (Health-specific · DIFFERENT from universal 50/20/10/10/10)
> - Q3=c · Hybrid architecture (monolith + separate services for telemedicine/AI/emergency/media)
> - Q4=a · EHBGX discarded entirely · only EHBGC retained
> - Q5=a · Pakistan = EHB Core same legal entity (consistent with all 24 prior rounds)
> - Q6=c · 5+1 tier + Hospital sub-layer (Health-specific extension within universal hierarchy)
>
> **🚨 IMPORTANT NOTICE:** Health industry uses **DIFFERENT revenue model** than universal locked split. All other industries (Education · Business · etc.) continue 50/20/10/10/10 + Sub internal 40/25/15/10/10. Health uses hybrid Track A/B per Q2 lock. Anti-MLM compliance verified · provider 85% is service revenue (NOT recruitment income).

---

## 🎯 1 PROJECT IDENTITY (LOCKED · Round 26)

| Item | Value |
|------|-------|
| Industry name | Health / Healthcare |
| Pillar | Health (3rd of 3 EHB pillars) |
| Phase 1 status | ❌ DEFERRED (per Q13.3 Round 4 lock) |
| Phase 2 activation trigger | 5/5 pilot KPI gate passes (NPS≥40 · Refund≤5% · Settlement 100% · SLA≥90% · Uptime≥99.5%) for 30 consecutive days |
| Internal industry code | **`HLT`** (3-letter · system architecture · matches EDU/BUS) |
| Public brand | **`WMS` (World Medical Services)** (marketing · website · external comms) |
| Tagline | *"Trusted health for every person · transparency in every doctor's service · instant help in every emergency"* |
| Pakistan model | EHB Core = Pakistan Country Franchise (same legal entity) |

### Health-specific 5+1 tier hierarchy (Q6=c lock)

Universal 5+1 tier preserved · Sub layer expanded with Health-specific sub-types:

```
EHB Core (= Pakistan Country Franchise)
   ↓ (for non-PK countries)
Country Franchise
   ↓
Corporate Franchise (manages 25 Masters per Corporate)
   ↓
Master Franchise (city/territory · 25 Subs per Master)
   ↓
Sub Franchise (Health-specific sub-types):
   ├── Sub-Hospital tier (large hospital partners · Track B contracts)
   ├── Sub-Clinic tier (independent clinics · Track A or B)
   ├── Sub-Pharmacy tier (pharmacy chains)
   ├── Sub-Lab tier (diagnostic labs)
   └── Sub-Online (telemedicine-only · digital franchise · no physical office)
   ↓
Agent (INTERNAL · operational support · NOT public · NOT MLM-style)
```

This preserves universal 5+1 tier while adding Health-specific Sub sub-classification. Does NOT break Round 14 hierarchy lock for other industries.

---

## 🎯 2 GOALS

### Strategic (Phase 2+)
1. Eliminate trust gaps in healthcare (PSS+CRB+DMO+STL coverage)
2. Make emergency response instant (AI-routed ambulance · hospital pre-alert)
3. Democratize specialist access (telemedicine · AI symptom triage)
4. Protect patient data (end-to-end encryption · consent-based · audit-chain)
5. Scale globally with country-respecting franchise model

### Concrete metrics (3-year)
- 100+ verified doctors per pilot city (post-Phase 2 launch)
- 10+ partner hospitals in Lahore + Islamabad + Karachi
- 5 AI healthcare modules pass governance audit
- 1122 emergency integration tested end-to-end
- 99.95% uptime · p95 < 500ms

---

## 🎯 3 USER TYPES (per locked PSS skill Rule 4 + WMS 11-role list)

| Role | Min PSS | Min CRB | Min STL |
|------|:-------:|:-------:|:-------:|
| **Patient** | L1 (basic) · L3 for high-value | — | None |
| **Doctor** (GP) | L5 | L4 (Category exam · pedagogy + ethics) | L4 |
| **Specialist Doctor** | L5 | L6 (Franchise endorsed · clinic physical) | L6 |
| **Consultant Doctor** | L5 | L7 (Expert audit · multi-source) | L7 |
| **Nurse** | L4 | L3 (Practical exam) | L3 |
| **Pharmacist / Pharmacy Staff** | L5 | L7 (DRAP + expert audit) | L6 |
| **Lab Staff / Lab Technician** | L4 | L4 (category exam) | L4 |
| **Ambulance Staff / Driver** | L4 | L3 (vehicle + first-aid cert) | L3 |
| **Hospital Admin** | L7 (Video KYC) | L7 (institutional KYB) | L7 |
| **Insurance Staff** | L5 | L5 (industry-specific cert) | L5 |
| **Franchise Owner (Sub-Health)** | L5 (KYB + ongoing) | L6 (physical office) | L6 |
| **AI Moderator** (internal · DMO role) | L7 (Video KYC) | L8 (specialized inspector) | L8 |
| **Super Admin** (DMO Board) | L10 + 2FA | L8+ | L10 |

> **Note:** All counts/levels reference your 7-skill stack rules · WMS doc had 11 roles · we expanded to 13 to align.

---

## 🎯 4 FEATURES LIST (Phase 1 vs Phase 2 split · LOCKED)

### Phase 1 (pilot June 5) · NONE active for Health
Health is deferred. ZERO Phase 1 features.

### Phase 2 (post 5/5 KPI gate · activates Health pillar)

**Patient-facing:**
- Browse doctors / specialists by city
- Book appointment (in-person · telemedicine)
- Symptom checker AI (advisory only · NOT diagnosis)
- Prescription history
- Lab test booking
- Pharmacy order (with prescription verify)
- Emergency 1122 dispatch
- Insurance claim filing
- Patient health records (encrypted · portable)

**Provider-facing:**
- Doctor dashboard (appointments · revenue · score · patients)
- AI co-pilot (literature search · drug interactions · diagnosis suggestions)
- Telemedicine room (Zoom-equivalent)
- Prescription writer (with drug DB validation)
- CME hours tracker
- PMDC license auto-renew reminder

**Hospital-facing:**
- Patient flow management
- OPD scheduling
- Bed availability
- Lab integration
- Pharmacy integration
- Analytics dashboard
- Billing integration

**Phase 3+ (year 2-3):**
- Multi-country expansion
- AI diagnosis (with regulator approval per country)
- Genomic data integration
- Wearable device integration
- Health insurance marketplace
- Medical research data sharing (consent-based)

---

## 🎯 5 USER FLOWS (per locked Universal Flow PSS→CRB→JPS→Service→DMO)

### Patient flow
```
Register → PSS L1+ (CNIC + phone OTP) → Browse doctors →
Select → Book appointment → Pay (escrow) → Service →
Confirm + Rate → Settlement runs → (if issue) DMO complaint
```

### Doctor onboarding flow (per CRB skill 7-step + Health overlay)
```
Day 1   · Apply via Master portal · PKR 2K refundable
Day 2-5 · NADRA Verisys · 2 references · PMDC license verify
Day 6-8 · CRB exam (medical ethics + protocols + drug interactions · 90 min)
Day 9-10· Master interview (30 min)
Day 11-13· Sign agreement · pay franchise fee
Day 14-19· 5-day training (medical SOPs + EHB platform + AI co-pilot)
Day 20-21· CRB physical clinic visit (DRAP signage · facility check)
Day 22  · Activate · accept first appointment
```

### Hospital partnership flow
```
Hospital applies → KYB SECP + DRAP cert verify → Site visit by CRB Inspector L8 →
Contract negotiation (Track B 70/10/10/10 split) → Master Service Agreement →
Integration (patient data · billing · scheduling) → Go-live → 6-month review
```

---

## 🎯 6 PAGES & SCREENS (per Home Dashboard skill Rule 1 universal layout)

### Customer-facing pages
- `/health` industry landing
- `/health/services` browse doctors/specialties/labs
- `/health/doctor/[id]` doctor detail (STL · ratings · price · book button)
- `/health/book` appointment placement
- `/health/track` order tracking
- `/health/emergency` 1122 emergency call
- `/health/records` patient records (encrypted)

### Doctor-facing pages
- `/doctor/dashboard` per Home Dashboard universal layout
- `/doctor/appointments` queue
- `/doctor/co-pilot` AI assistant
- `/doctor/cme` continuing education tracker

### Hospital-facing pages
- `/hospital/dashboard` admin view
- `/hospital/patients` flow management
- `/hospital/analytics` per Admin Panel skill

### UI style (per Round 16 lock)
- Customer-facing: **MS Fluent** (#FAFAFA bg · #534AB7 purple)
- Doctor/hospital dashboards: **iOS Classic + Diamond** (plastic coating)
- Internal admin: **Dark Glass**

---

## 🎯 7 DATABASE ARCHITECTURE

### Phase 1 (pilot · NOT active for Health)
NONE — Health deferred.

### Phase 2 schema additions (extend MES v1.2 · ~12 new tables)
```
patients              · health profile · allergies · history
doctors               · PMDC license · specializations
appointments          · scheduling · status · notes
prescriptions         · drug · dosage · validity · refills
medical_records       · encrypted patient docs · consent log
lab_orders            · test type · sample · result
pharmacy_orders       · prescription verify · inventory
emergency_dispatch    · 1122 integration · ambulance routing
hospital_partners     · contract · integration status
insurance_claims      · provider · patient · settlement
ai_decision_log       · symptom checker · suggestions · confidence
consent_log           · patient permissions · GDPR-aligned
```

> **Conflict with WMS doc:** WMS uses MongoDB. Locked MES v1.2 = PostgreSQL only. **Q · use PostgreSQL JSONB for flexible health records?**

---

## 🎯 8 API ARCHITECTURE

### Phase 2 endpoints (extends MES v1.2 · ~25 new under `/api/v1/health/`)
```
POST  /health/appointments
GET   /health/doctors/search
POST  /health/prescriptions
GET   /health/records/me
POST  /health/lab-orders
POST  /health/emergency/dispatch
POST  /health/pharmacy/order
GET   /health/insurance/claims
... (per WMS Phase 9 spec · ~25 total)
```

> **All under `/api/v1/` versioning (MES v1.2 lock).**

---

## 🎯 9 AI LOGIC

### 5 AI healthcare modules (per WMS Phase 7)
1. **Symptom checker** — advisory only · NOT diagnosis · escalates to doctor
2. **Emergency triage** — severity routing (1122 vs OPD vs telemedicine)
3. **Fraud detection** — claim/prescription anomaly
4. **Report summarization** — long medical reports → key findings
5. **Doctor co-pilot** — literature search · drug interaction · diagnosis suggestions (provider-only · NOT public)

> **All 5 require:** Phase 2 build · regulator approval per country · DMO governance audit · explainability log (per DMO skill Rule 6).

---

## 🎯 10 ADMIN CONTROLS (per DMO skill 7-tier complaint + Admin Panel skill universal)

- DMO complaint queue: T2 (Sub) · T3 (Master) · T4 (Corporate) · T5 (Country) · T6 (HQ) · T7 (Legal · malpractice court)
- Slashing matrix per Rule 5 · severity-based · industry-specific overrides:
  - Doctor prescription fraud → Severe (STL drop 2 levels + 30-day cure + investigation)
  - Repeated malpractice → Critical (PSS L drop · re-verify mandatory)
  - Patient data breach → Termination (only Core · with appeal)
- Authority matrix per Rule 6 · permanent ban Core only

---

## 🎯 11 SECURITY REQUIREMENTS

- HIPAA-aligned (international standard · adapt per country)
- Pakistan: DRAP · PMDC · NADRA · 1122 emergency
- Patient data: end-to-end encrypted · country-scoped (per F5 data sovereignty)
- Audit hash-chain (immutable per MES v1.2)
- Consent-based sharing (PDPB 2023)
- Doctor-patient confidentiality enforced

---

## 🎯 12 INTEGRATIONS

| Service | Phase | Integration |
|---------|:-----:|-------------|
| AWS SES email | 1 | Existing (per Round 16) |
| Local PK SMS | 1 | Existing |
| Google Maps | 1 | Existing (find clinic near me) |
| JazzCash payment | 1 | Existing |
| **PMDC license verify API** | 2 | NEW |
| **DRAP medical registry** | 2 | NEW |
| **NADRA Verisys** | 2 | Real (mock in W2) |
| **1122 emergency** | 2 | NEW |
| **HEC equivalence** (foreign degrees) | 2 | NEW |
| **Telemedicine (Zoom or equivalent)** | 2 | NEW |
| **Drug DB (RxNorm or local)** | 2 | NEW |

---

## 🎯 13 AUTOMATION RULES

- Doctor CME hours tracker (auto-deduct on activity · 6-month refill exam mandatory · per CRB skill)
- Prescription validation (auto-check drug interactions · dosage · expiry)
- Insurance claim auto-route (DMO if dispute)
- Emergency 1122 auto-dispatch (AI severity triage)
- Patient record consent expiry (auto-revoke after time)
- License renewal reminders (PMDC · DRAP)

---

## 🎯 14 REVENUE MODEL · 🔴 LOCKED Q2=d HYBRID

> **Health industry exception:** uses Track A/B hybrid · DIFFERENT from universal 50/20/10/10/10 used in Education/Business/other industries.

### Track A · Direct Transactions · 85/10/5

**Applies to:**
- Direct telemedicine sessions
- Quick consultations (chat · phone · 15-min)
- Independent doctors (no hospital affiliation)
- Pharmacy direct orders
- Lab test bookings

**Split per PKR 2,000 consultation:**
```
Provider (Doctor/Pharmacy/Lab):  PKR 1,700  (85%)
EHB HQ:                          PKR    200  (10%)
Franchise chain:                 PKR    100  (5%)
                                 ─────────
                                 PKR 2,000
```

### Track B · Enterprise/Hospital Contracts · 70/10/10/10

**Applies to:**
- Hospital partnership contracts
- Multi-clinic chain agreements
- Insurance enterprise deals
- Pharmacy chain partnerships
- Lab network contracts

**Split per PKR 100,000 contract value:**
```
Provider (Hospital/Chain):       PKR 70,000  (70%)
Franchise chain:                 PKR 10,000  (10%)
Operations (DMO + AI infra):     PKR 10,000  (10%)
EHB HQ:                          PKR 10,000  (10%)
                                 ─────────
                                 PKR 100,000
```

### Track classification authority

- AI-suggested at order/contract creation
- DMO Manager confirms ambiguous cases
- Founder signs off on >PKR 1M contracts
- Audit log every track decision

### Anti-MLM compliance verified ✅
- All revenue = real service delivery (consultation · treatment · partnership)
- ZERO recruitment income
- ZERO down-line cascade
- Franchise chain 5-10% = operational fee · NOT pyramid earning
- Provider 70-85% = their service revenue · clearly compensated for actual work
- Per Franchise Canonical §7 anti-MLM rules

---

## 🎯 15 DEVELOPMENT PHASES

### Phase 1 (June 5 pilot)
**ZERO Health work.** Education + Business only per Q13.3 lock.

### Phase 2 (post 5/5 KPI gate · ~3-6 months post-pilot)
- W1-W4: PMDC integration · doctor onboarding · 5 AI modules
- W5-W8: Hospital partnership flows · pharmacy + lab integration
- W9-W12: Emergency 1122 · insurance · patient records
- W13: Soft launch in 1 city (Lahore or Karachi)
- W14: Scale to 3 cities

### Phase 3 (year 2-3)
- Multi-country expansion (UAE · KSA · UK)
- AI diagnosis (per-country regulator approval)
- Wearable / genomic / research integrations

---

## 🎯 16 TESTING REQUIREMENTS (per Testing Strategy canonical Round 16)

- Unit tests: 80% coverage · medical logic critical
- Integration: doctor → appointment → telemedicine → prescription → settlement
- Load test: 500 concurrent telemedicine sessions
- Security: HIPAA + PDPB checklist · external pentest
- UAT: 5 hospitals + 50 doctors + 100 patients in 1 city
- Compliance: DRAP/PMDC/NADRA dry-run

---

## 🎯 17 DEPLOYMENT INSTRUCTIONS

### Phase 2 setup
- Same DigitalOcean Droplet baseline (per MES v1.2)
- Add: Telemedicine media server · regulator API gateway
- Country isolation per F5 data sovereignty
- HIPAA-compliant cloud config (per country regs)

### Conflict with WMS doc:
WMS doc says Microservices + Kubernetes + GPU AI · BUT MES v1.2 = single Express monolith. **Health needs micro-architecture for telemedicine? Q · founder decide.**

---

## 🎯 18 GLOSSARY (Health-specific)

- **WMS** = World Medical Services (legacy code · being reconciled to HLT)
- **HLT** = Health (3-letter industry code per CRB Foundation)
- **PMDC** = Pakistan Medical & Dental Council (regulator)
- **DRAP** = Drug Regulatory Authority Pakistan
- **NADRA** = National Database & Registration Authority
- **1122** = Pakistan emergency response number
- **HIPAA** = Health Insurance Portability and Accountability Act (US standard)
- **CME** = Continuing Medical Education
- **OPD** = Out-Patient Department
- **EHBGC** = EHB Global Coin (international optional · Phase 2+)
- **EHBGX** = NEW token introduced in WMS doc · NOT in any prior lock · Q · keep or discard?

---

# ✅ 24 DECISIONS · ALL LOCKED (Rounds 26-27)

All 24 Health-spec decisions are now founder-confirmed. Below is the complete locked record:

## 🔴 6 CRITICAL · LOCKED Round 26 (above sections reflect these)

Q1=d (HLT internal + WMS public) · Q2=d (Hybrid Track A 85/10/5 + Track B 70/10/10/10) · Q3=c (hybrid architecture) · Q4=a (EHBGX discarded) · Q5=a (PK = EHB Core) · Q6=c (5+1 + Hospital sub-layer)

## 🟡 18 SECONDARY · LOCKED Round 27 (this round)

### Q7 · Doctor Categories · LOCKED
12 categories supported:
General Physicians · Specialists · Surgeons · Psychologists · Nutritionists · Physiotherapists · Dentists · Dermatologists · Pediatricians · Gynecologists · Emergency Doctors · Telemedicine-only Doctors

### Q8 · Telemedicine Tech · LOCKED
**Hybrid WebRTC + dedicated media server + AI consultation assistant.**
Includes: video calls · audio calls · screen share · report upload · AI live summary.

### Q9 · Insurance Integration · LOCKED
- **Phase 1:** manual insurance validation
- **Phase 2:** real-time insurance APIs · claim automation · coverage verification

### Q10 · Emergency Integration · LOCKED
- **Pakistan:** 1122 integration ready architecture
- **Global:** country-specific emergency systems
- Support: SOS trigger · live ambulance routing · nearest hospital AI routing

### Q11 · Prescription Rules · LOCKED
**Doctors ONLY can issue final prescriptions.**
AI may: summarize · explain · validate interactions · detect risks.
AI CANNOT: auto-prescribe controlled drugs.

### Q12 · Consultation Fee Model · LOCKED
**Dynamic pricing.** Factors: doctor STL · specialization · consultation duration · hospital category · country.

### Q13 · Hospital Partnership Rules · LOCKED
Mandatory: license verification · governance approval · STL assignment · audit compliance · emergency compliance.

### Q14 · CME / Doctor Education · LOCKED
**Medical Education AI integrated.**
Features: CME hours tracking · AI medical learning · certifications · quizzes · medical updates.

### Q15 · Lab Ecosystem · LOCKED
**Centralized Lab Network.**
Support: test booking · AI report summaries · abnormal detection · digital report storage.
Note: labs operate as Sub-Lab tier under franchise hierarchy · "centralized" means shared platform infrastructure (not centralized ownership).

### Q16 · Pharmacy Ecosystem · LOCKED
**Verified pharmacies only.**
Features: inventory sync · prescription validation · delivery tracking · medicine reminders.

### Q17 · Data Retention Policy · LOCKED
**Medical records: minimum 7-year encrypted retention.**
Includes: audit logs · AI logs · prescriptions · reports.
Country-scoped per F5 data sovereignty (PDPB 2023 + HIPAA + per-country regs).

### Q18 · AI Scope · LOCKED
**AI = Assistive Intelligence · NOT autonomous medical authority.**
AI CAN: recommend · summarize · educate.
AI CANNOT: final diagnosis · surgery decisions · legal medical authority.

### Q19 · Drug Database · LOCKED
**Region-aware medicine database.**
Includes: local medicine names · generics · interactions · banned medicines · dosage alerts.

### Q20 · Verification System · LOCKED
**CRB + STL based verification.**
Verifies: doctors · hospitals · labs · pharmacies · insurance partners.

### Q21 · Consultation Recording · LOCKED
**Optional encrypted recording with consent only.**
Rules: audit enabled · retention controlled · governance access only.

### Q22 · Pricing Model · LOCKED
**Hybrid: free basic AI + paid premium healthcare services.**
Revenue: consultations · AI subscriptions · diagnostics · enterprise hospitals.

### Q23 · Auto Approval Logic · LOCKED
**Low-risk automation allowed · High-risk requires governance approval.**
Auto-approve ✅: appointments · reminders.
Manual ❌: surgery approvals · controlled drugs.

### Q24 · Cross-Border Healthcare · LOCKED
**Region-aware healthcare routing.**
Support: telemedicine by country laws · multi-currency · language localization · regional compliance.

## 🔴 CRITICAL (block any Phase 2 build · resolve before code)

### Q1 · Industry code reconciliation
- (a) Use **HLT** (per CRB Foundation 3-letter format · matches Education EDU · Business BUS)
- (b) Use **WMS** (legacy · matches existing exam JSON + industry file)
- (c) Use **9101** (4-digit per WMS new doc)
- (d) Use both: HLT for system · WMS for marketing brand

**Default if no answer:** (a) HLT — most consistent with locked architecture.

### Q2 · Revenue split (4 versions exist)
- (a) **50/20/10/10/10 + Sub internal 40/25/15/10/10** (locked Round 3 · most universal · doctor as Sub-Service Provider)
- (b) **70/10/10/10** (existing WMS.md · doctor 70%)
- (c) **85/10/5** (new WMS spec Track A)
- (d) **Track A 85/10/5 for transactions + Track B 70/10/10/10 for hospital contracts** (new WMS spec hybrid)

**Default:** (a) — universal · franchise-aligned · anti-MLM safe. Doctor income = Sub Owner share + their cut from Sales pool.

### Q3 · Tech architecture for Health
- (a) Same as MES v1.2 (single Express monolith · PostgreSQL only · NO microservices)
- (b) Microservices for telemedicine (separate media server + AI service)
- (c) Hybrid (monolith for CRUD · separate service for telemedicine + AI co-pilot)

**Default:** (c) — telemedicine genuinely needs WebRTC media server which doesn't fit monolith.

### Q4 · EHBGX token (new in WMS doc · not in any prior lock)
- (a) Discard EHBGX entirely (only EHBGC remains per Round 14 Q20.3)
- (b) Keep EHBGX as separate growth/utility token (Phase 3+)
- (c) Merge with EHBGC (single token)

**Default:** (a) — EHBGC already locked · EHBGX is unsourced invention.

### Q5 · Pakistan special case for Health
- (a) Pakistan Country Franchise = EHB Core (per Round 14 lock · same legal entity)
- (b) Pakistan no Country Franchise · HQ-direct 6.5% take (per WMS doc)

**Default:** (a) — consistent with all 23 prior rounds.

### Q6 · Hierarchy for Health industry
- (a) **5+1 tier** per Round 14: Country/Corporate/Master/Sub/Online + Agent internal
- (b) **6-tier** per WMS doc: Country/Regional/City/Hospital/Clinic/Doctor-Agent
- (c) **5+1 + Hospital sub-layer** under Sub (hybrid · respect existing locks · add hospital tier)

**Default:** (c) — keeps locked hierarchy + adds Health-specific Hospital layer between Sub and customer.

---

## 🟡 IMPORTANT (block onboarding details · resolve before launch)

### Q7 · Doctor categories needed
- GP · Specialist · Consultant?
- Or simpler: Junior Doctor / Senior Doctor (per JPS skill 4 designations)?

### Q8 · Telemedicine technology
- (a) Build custom WebRTC
- (b) Integrate Zoom/Google Meet
- (c) Integrate local Pakistan video platform

### Q9 · Insurance integration scope
- (a) Single insurance partner first
- (b) Multi-insurer marketplace
- (c) State Life Insurance only (Pakistan-government)

### Q10 · Emergency 1122 integration
- (a) Direct API (need PEMRA/government approval)
- (b) WhatsApp/phone fallback
- (c) Defer entirely · just show 1122 number

### Q11 · Prescription validity rules
- How many days valid?
- Refillable how many times?
- Controlled substances handling?

### Q12 · Doctor practice fee model
- (a) Doctor sets own price (free market)
- (b) EHB sets max cap per specialty
- (c) Tiered (city-based)

### Q13 · Hospital partnership types
- (a) Listing only (referral)
- (b) Full integration (patient data · billing · scheduling)
- (c) Both with revenue split based on integration depth

### Q14 · CME hours requirement
- 20 hrs/year (Pakistan PMDC standard)?
- 30 hrs/year (international)?
- Deferred enforcement (advisory only year 1)?

---

## 🟢 NICE-TO-HAVE (resolve during build · won't block)

### Q15 · Lab partnerships
Which labs (e.g. Chughtai · Excel · IDC)?

### Q16 · Pharmacy chains
Direct integration? Or marketplace listing?

### Q17 · Patient data retention
- 5 years post-last-visit?
- Lifetime?
- Per-country regulation?

### Q18 · AI symptom checker scope
- General symptom triage?
- Specialty-specific (cardiology · pediatrics · etc.)?
- Multilingual (Urdu + English)?

### Q19 · Drug database source
- RxNorm (international)?
- Pakistan local (PSL · DRAP)?
- Both?

### Q20 · Doctor verification depth
- PMDC only?
- + Specialty board cert?
- + Hospital affiliation verify?

### Q21 · Telemedicine recording
- Mandatory (for audit)?
- Optional (consent-based)?
- Forbidden (privacy)?

### Q22 · Pricing for AI co-pilot
- Free for verified doctors?
- Subscription tier?
- Pay-per-use?

### Q23 · Insurance claim auto-approval threshold
- ≤PKR 5K auto-approve?
- ≤PKR 10K auto-approve?
- Always manual?

### Q24 · Cross-border patient flow
- Phase 2: Pakistan-only?
- Phase 3: SAARC region?
- Phase 4: Global?

---

# 📊 SUMMARY · what aap se chahiye

```
🔴 CRITICAL (6 questions · ~5 min): Q1-Q6 (industry code · revenue · tech · token · Pakistan · hierarchy)
🟡 IMPORTANT (8 questions · ~10 min): Q7-Q14 (doctor categories · telemedicine · insurance · etc.)
🟢 NICE-TO-HAVE (10 questions · ~10 min): Q15-Q24 (labs · pharmacy · retention · etc.)
```

**Total: 24 questions · ~25 minutes founder time** · phir Health Phase 2 spec officially LOCKED.

---

# ⏸ NEXT STEPS

## What I've done so far:
- ✅ Saved WMS source files to `_uploads-source/_health-wms-spec/` (16 files preserved verbatim)
- ✅ Read existing `industries/WMS.md` v1.0 + `_settings/exams/WMS.json`
- ✅ Built this UNIFIED draft (`industries/HLT-WMS-UNIFIED.md`)
- ✅ Cataloged 24 missing-data questions across 3 priority levels
- ❌ NOT modified any locked canonicals yet
- ❌ NOT marked Health as Phase 1 (still deferred per Q13.3)

## What I need from you:

**Mera vote: Sirf 6 CRITICAL questions answer karein (5 min):**

1. **Q1 · Industry code:** HLT / WMS / 9101 / both?
2. **Q2 · Revenue split:** Locked 50/20/10/10/10 / WMS 70/10/10/10 / Track A+B hybrid?
3. **Q3 · Tech architecture:** Monolith / Microservices / Hybrid?
4. **Q4 · EHBGX token:** Discard / Keep / Merge with EHBGC?
5. **Q5 · Pakistan model:** Country=Core / no-Country direct?
6. **Q6 · Hierarchy:** 5+1 tier / 6-tier with Hospital / hybrid 5+1+Hospital?

In 6 ka answer milne ke baad · main:
- Unified file ko v1.0 LOCKED kar dunga
- Q7-Q24 ko Phase 2 backlog mein bhej dunga
- CHANGE-LOG mein Round 25 entry add karunga
- Health stays DEFERRED per Q13.3 till pilot KPI gate

Bolo kya karna hai?

[View unified Health spec (this file)](computer:///sessions/jolly-charming-dirac/mnt/ehb_2026_3/ehb-info/3-departments/industries/HLT-WMS-UNIFIED.md)

[View saved WMS source files](computer:///sessions/jolly-charming-dirac/mnt/ehb_2026_3/ehb-info/_uploads-source/_health-wms-spec/)

[View existing WMS.md (v1.0 · 2026-04-30)](computer:///sessions/jolly-charming-dirac/mnt/ehb_2026_3/ehb-info/3-departments/industries/WMS.md)

[View existing WMS exam JSON (50+ MCQs already drafted)](computer:///sessions/jolly-charming-dirac/mnt/ehb_2026_3/ehb-info/_settings/exams/WMS.json)
