# 🛠️🧑‍🎨 EHB Industries #14 + #15 · GES General Services + PSS·svc Personal Services

> **Status:** ✅ LOCKED v1.0
> **Industries:** GES (Position #14) · PSS·svc (Position #15) · Phase 3 BEGINS
> **Date:** May 10, 2026
> **Pair-of:** 54-MASTER + 55-61 industry docs

---

# 🛠️ Industry #14 · GES · General + Home Services

## Section 1 · Industry Identity

```
Pura naam:  General Services + Home Services
Short code: GES
Category:   Service marketplace (B2C primarily)
Tagline:    "Ghar ka kaam · ek tap pe · trust ke saath"
Mission:    Plumber · electrician · carpenter · painter · AC repair · appliance
            fixing · cleaning · pest control · home repairs · sab unified
            marketplace · informal sector ko trust score se organize · women-safe
            home service · halal-friendly options · senior-care extension
```

## Section 2 · Pakistani Market Context

```
Total home services market:    ₨150+ billion / year (2026)
Active service providers:      ~400,000 (mostly informal · WhatsApp/word-of-mouth)
Smartphone customers:          ~15M households
City coverage:                 Major cities · rural is gap

TOP PLAYERS:
1. Foree (small · Karachi-Lahore focus)
2. UrbanCompany (NOT in PK · big gap they don't fill)
3. Local WhatsApp groups + neighborhood referrals (95% market)
4. JustDial / Sulekha-PK (small online directories)

GAP: NO trusted nationwide home services app · TalentRover · UrbanClap
     equivalent missing in Pakistan

REGULATORS:
- City Trade Licensing (KMC · LMC · ICT · etc.)
- Provincial Industry Departments
- DRAP (for chemical use · pesticides)
- Pakistan Standards & Quality Control Authority (PSQCA)
- POSH Act (10+ employees)
- FBR (sales tax · services 13-16%)
- Workers Welfare (EOBI registration)
```

## Section 3 · Roles

```
1. CUSTOMER (homeowner · tenant · business)
2. SERVICE PROVIDER (individual freelancer · skilled worker)
3. SERVICE COMPANY (small business · 5-50 workers)
4. INSPECTOR (DMO partnered · quality + safety)
5. TRAINER (vocational training partner · CRB exam prep)
6. WAREHOUSE (parts · supplies · Phase 2)
```

## Section 4 · Service Catalog

```
1. PLUMBING (12%)
   - Leakage repair
   - New installation
   - Drain cleaning
   - Water heater service
   - Bathroom renovation (CNS overlap)

2. ELECTRICAL (12%)
   - Wiring repair
   - Switch/socket installation
   - Solar panel installation (growing)
   - Generator service
   - UPS + inverter repair

3. AC + HVAC SERVICE (15%)
   - AC installation · uninstallation
   - Gas refilling
   - Cleaning + maintenance
   - Repair + replacement
   - Multi-AC corporate contracts

4. APPLIANCE REPAIR (10%)
   - Washing machine
   - Refrigerator
   - Microwave
   - TV / electronics
   - Brand-specific (Haier · Samsung · etc.)

5. CARPENTRY (8%)
   - Furniture repair
   - Custom woodwork
   - Door + window
   - Cabinet making

6. PAINTING (10%)
   - Interior · exterior
   - Touch-up
   - Special effects (texture · etc.)
   - Eco-friendly paints

7. CLEANING (10%)
   - Deep cleaning (move-in · move-out)
   - Regular maintenance
   - Carpet shampooing
   - Window cleaning
   - Office cleaning B2B

8. PEST CONTROL (5%)
   - Termite treatment
   - Cockroach · mouse
   - Mosquito (seasonal · monsoon)
   - Wasps + bees safe removal

9. HOME SECURITY (3%)
   - CCTV installation
   - Alarm systems
   - Smart locks
   - Phase 2: integrated security systems

10. GARDENING + LANDSCAPING (3%)
    - Lawn maintenance
    - Tree pruning
    - Plant care
    - Garden design

11. HOME RENOVATION COORDINATION (2%)
    - Multi-trade coordination
    - Small renovations (CNS overlap for big)

12. MISC (10%)
    - Tile work
    - Glass + aluminum
    - Movers (LDS partner)
    - Junk removal
    - Lock smith
```

## Section 5 · STL Gating

### Customer side

```
L0:  Browse only
L3:  Book service ≤₨5,000 (CNIC + phone OTP)
L4:  Book service ≤₨50,000 · subscription plans
L5:  Multi-service contracts · home maintenance subscription
L7+: Corporate / B2B accounts
```

### Service Provider side

```
L4:  Register (CNIC + skill certification + CRB Trade exam + portfolio)
L5:  Listed publicly · book online
L7:  Premium provider (50+ jobs · 4.5+ rating)
L8:  Multi-service (e.g. plumber + electrician dual)
L9+: Service company franchise eligible
```

### Service Company side

```
L7:  Register company (corporate KYB + 5+ workers + CRB Operations exam)
L8:  Listed · multi-trade
L9:  Premium · multi-city · enterprise contracts
```

## Section 6 · CRB Exam

### Service Provider CRB (per trade)

```
Title:        GES · [Trade] Skills + Customer Ethics
Questions:    30 MCQ + practical evidence
Pass marks:   85%
Topics:
  - Trade-specific skills (10 Q)
  - Safety practices (5 Q)
  - Customer ethics + transparent pricing (5 Q)
  - Tool + material quality (3 Q)
  - Anti-fraud + theft prevention (3 Q)
  - Halal/clean practices (2 Q)
  - Documentation + invoicing (2 Q)

Practical: Photo evidence of past jobs · 5 minimum

Refill: Yearly
Trade variants:
  - GES-PLUMB · Plumbing
  - GES-ELEC · Electrical
  - GES-AC · AC/HVAC
  - GES-APPL · Appliance Repair
  - GES-PAINT · Painting
  - GES-CLEAN · Cleaning
  - GES-PEST · Pest Control (DRAP-aware)
  - GES-CARP · Carpentry
  - GES-SECURE · Home Security
```

### Service Company CRB (KYB)

```
Pre-requisite: Corporate registration · 5+ workers
Verification:  Business license · safety record · client testimonials
Topics:        Operations · staff management · customer service · safety
Refill: Every 2 years
```

### Inspector CRB (DMO)

```
Pre-requisite: Trade specialist with 10+ years
Practical:     Quality assessment · safety audits
Refill:        Every 6 months
```

## Section 7 · AI Module

### Primary: AGT_SERVICE_MATCH

```
Purpose: Customer ki problem se sahi service provider match · cost predict ·
         emergency vs scheduled

Capabilities:
  - "Mera AC theek nahin chal raha · Lahore DHA · aaj chahiye"
  - Photo-based diagnosis (leakage · damage · etc.)
  - Cost prediction (range)
  - Emergency dispatch (urgent vs scheduled)
  - Voice (Urdu + English)
  - Women-safe option (women provider preference)

Underlying:
  - GPT-4o for natural problem description
  - Photo analysis (computer vision · damage level)
  - Provider matching (skill + rating + distance + availability)
  - Pakistani service-pricing model
```

### Secondary

```
AGT_QUOTE_PRO
  - Multi-quote comparison
  - Fair price detection (vs market)
  - Anti-overcharge alerts

AGT_EMERGENCY
  - Urgent dispatch (24/7 · Phase 2)
  - Worst-case escalation
  - Insurance claim integration
```

## Section 8 · Pricing Model

### Service commission

```
Plumbing service ₨2,000:
  Provider:          ₨1,600 (80%)
  EHB platform:      ₨240 (12%)
  Franchise:         ₨120 (6%)
  Reserve / DMO:     ₨40 (2%)

Electrical service ₨3,000: same 80/12/6/2
AC service ₨5,000: same split
Larger jobs (₨50k+): 7% EHB · 4% franchise (lower commission high-value)
```

### Subscription tiers

```
Customer Free: Standard booking
Customer Plus (₨299/mo): Priority booking · 10% off · 1 free emergency call/year
Customer Premium (₨999/mo): All services 15% off · monthly maintenance plan · dedicated agent

Provider Free: 5 active services · 10 jobs/month
Provider Pro (₨2k/mo): Unlimited · featured · analytics
Provider Elite (₨6k/mo): Premium placement · lead routing · own brand badge

Service Company Basic (₨5k/mo): Up to 10 workers
Service Company Pro (₨15k/mo): Up to 50 workers · multi-city
Service Company Elite (₨50k/mo): Unlimited · enterprise contracts
```

## Section 9 · UI / UX

```
Key pages:
1. Home (service category icons · "kya kaam karwana hai?")
2. Service category pages (plumber · electrician · etc.)
3. Provider listings (filter: rating · price · distance · availability)
4. Provider profile (portfolio · ratings · STL · CRB cert)
5. Booking flow (date · time · address · description · photo)
6. Live tracking (provider on the way · ETA)
7. Service in progress (chat with provider · live updates)
8. Payment + rating (after service)
9. Maintenance subscription (monthly plans)
10. Provider dashboard (jobs · earnings · ratings)
11. Service company dashboard (workers · jobs · revenue)
12. DMO complaints + verification
```

### Special features

```
- Women-only provider filter (default option for women customers)
- Halal-clean filter (no alcohol-handling · etc.)
- Senior-friendly mode (large fonts · phone booking · simple)
- Emergency dispatch (24/7 in Phase 2)
- Photo-based booking (upload damage photo · AI diagnoses)
- Subscription maintenance plans (monthly AC service · etc.)
- Multi-service bundle (whole-home maintenance)
- Insurance for repairs (₨10k claim free)
- Provider safety verification badge (CNIC + police clearance)
- Customer safety (women-only filter · live tracking · panic button)
- Bilingual (Urdu primary)
```

## Section 10 · Compliance

```
1. City Trade License verification
2. PSQCA standards for parts/materials
3. DRAP for pest control chemicals
4. POSH Act (10+ workers)
5. EOBI worker registration
6. Sales tax compliance (services 13-16%)
7. Anti-fraud + theft prevention
8. Customer safety (background checks for providers)
9. Electrical safety (PEC standards for major work)
10. Insurance + liability coverage
11. Data privacy (address · CNIC · sensitive)
```

## Section 11 · Launch Strategy

```
Wave 1 · Month 1-2 (Lahore + Islamabad · 5 core services)
  - 200 verified providers (plumber · electrician · AC · cleaning · appliance)
  - 50 service companies
  - Marketing: "ghar ka kaam · 5 min mein book · trust + warranty"
  - Goal: 5,000 bookings/month · ₨50L commission

Wave 2 · Month 3-6 (+ Karachi · all 12 services)
  - 2,000 providers · 200 service companies
  - Goal: 100,000 bookings/month · ₨5 cr commission

Year 1: Full PK · 10,000 providers · ₨500 cr GMV · ₨60 cr revenue
Year 2: + UAE diaspora-driven home service · ₨150 cr revenue
Year 3: + UK + USA + corporate B2B · ₨350 cr revenue
```

## Section 12 · Revenue Projection

```
Year 1: ₨60 cr revenue · ₨12 cr profit
Year 2: ₨150 cr revenue · ₨38 cr profit
Year 3: ₨350 cr revenue · ₨95 cr profit

Break-even: Month 7 (volume-driven · faster than EAS)
Initial investment: ₨2 cr (₨1 cr tech + ₨1 cr provider acquisition)
```

---

# 🧑‍🎨 Industry #15 · PSS·svc · Personal + Lifestyle Services

> **Note:** PSS·svc (Personal Services Industry) ≠ PSS pillar (Personal Security Score). Code disambiguation important.

## Section 1 · Industry Identity

```
Pura naam:  Personal + Lifestyle Services
Short code: PSS·svc (or PLS to avoid confusion)
Category:   Service marketplace (skilled professionals · lifestyle)
Tagline:    "Aap ki personal needs · skilled professionals · trust ke saath"
Mission:    Tailor · dry cleaner · personal trainer · nutritionist · life coach ·
            language tutor · photographer · videographer · DJ · event planner ·
            party organizer · sab unified · women-safe · halal lifestyle · ek
            jagah · skilled workers ko digital identity
```

## Section 2 · Pakistani Market Context

```
Total personal services market: ₨80+ billion / year
Tailoring market:               ~₨30 billion (huge · informal)
Personal trainers + fitness:    ~₨10 billion (FWS overlap)
Photography + videography:      ~₨15 billion (events + commercial)
Event planning:                 ~₨10 billion
Language tutoring:              ~₨3 billion (English coaching boom)
Life coaching + therapy:        ~₨2 billion (small but growing)

TOP PLAYERS:
1. Local Insta sellers (tailoring · photography · etc.) — 90% informal
2. Foree (small home service)
3. NO unified player

GAP: NO trusted Pakistani personal services app · BIG opportunity

REGULATORS:
- City Trade Licensing
- PEC for some specialized (engineers as trainers · etc.)
- Pakistan Council of Music + Arts (for performers · DJs)
- Pakistan Sports Board (for trainers · Phase 2)
- POSH Act (10+ employees)
- FBR (sales tax)
- DRAP for nutritionists prescribing supplements
- Council of Islamic Ideology (for religious tutoring · halal lifestyle)
```

## Section 3 · Roles

```
1. CUSTOMER (individual · family · corporate)
2. TAILOR / DRY CLEANER
3. PERSONAL TRAINER (gym · home · online)
4. NUTRITIONIST / DIETITIAN
5. LIFE COACH / THERAPIST (verified)
6. LANGUAGE TUTOR (English · Urdu · Arabic · etc.)
7. PHOTOGRAPHER / VIDEOGRAPHER
8. EVENT PLANNER (weddings · parties)
9. DJ / MUSICIAN (halal-friendly options)
10. CALLIGRAPHER / ARTIST
11. ASTROLOGER / TAROT (Phase 2 · with disclaimers)
12. INSPECTOR (DMO partnered)
13. RELIGIOUS TUTOR (Quran · Hadith · Islamic studies)
```

## Section 4 · Service Catalog

```
1. TAILORING (25%)
   - Custom stitching (men + women)
   - Bridal tailoring
   - Alterations
   - Suit + uniform
   - Cultural attire (shalwar kameez · saree · abaya)

2. DRY CLEANING + LAUNDRY (10%)
   - Home pickup + delivery
   - Subscription plans
   - Special items (carpets · curtains)

3. PERSONAL TRAINING (15%)
   - Home + gym training
   - Online sessions (Phase 2)
   - Specialty (weight-loss · post-pregnancy · senior fitness)
   - Women-only trainers (separate filter)

4. NUTRITION + DIET (5%)
   - Meal planning
   - Diabetic + heart-healthy
   - Halal-certified meal plans
   - Senior nutrition

5. LIFE COACHING + THERAPY (3%)
   - Mental health (verified therapists)
   - Career coaching
   - Marriage counseling
   - Family therapy (cultural sensitivity)

6. LANGUAGE TUTORING (10%)
   - English (massive demand · IELTS · TOEFL)
   - Arabic (religious · diaspora)
   - Urdu (foreign learners)
   - Kids language classes
   - Online + in-person

7. PHOTOGRAPHY + VIDEOGRAPHY (15%)
   - Wedding (massive Pakistani market)
   - Maternity + newborn
   - Birthday + events
   - Corporate
   - Real estate (RES partner)
   - Auto (ATS partner)

8. EVENT PLANNING (8%)
   - Wedding planning (Mehndi · Barat · Walima)
   - Birthday parties
   - Corporate events
   - Religious events
   - Bridal shower · baby shower

9. DJ + MUSICIAN (3%)
   - Halal-friendly options (no music · poetry only)
   - Cultural music (qawwali · ghazal)
   - Modern DJ
   - Bands

10. CALLIGRAPHY + ART (1%)
    - Wedding invitations
    - Quranic calligraphy
    - Custom artwork
    - Portrait painting

11. RELIGIOUS TUTORING (5%)
    - Quran teacher (online · in-person · home visits)
    - Tajweed
    - Hifz programs
    - Islamic studies for kids

12. SPECIALIZED LIFESTYLE (Phase 2 · 1%)
    - Astrology (with strict disclaimers)
    - Tarot · palm reading
    - Spiritual coaching
    - Herbal medicine consultants
```

## Section 5 · STL Gating

### Customer side

```
L0:  Browse only
L3:  Book service ≤₨5,000 (CNIC + phone OTP)
L4:  Book ₨50k+ services (events · weddings · etc.)
L5:  Premium services · multi-day events · life coaching contracts
L7+: Corporate accounts
```

### Service Provider side

```
L4:  Register (CNIC + portfolio + CRB Trade exam)
L5:  Listed publicly
L7:  Premium provider (50+ jobs · 4.5+ rating)
L8:  Specialist (e.g. master photographer)
```

### Religious Tutor side (extra strict)

```
L5:  Verified scholar (madrasa cert + Council of Islamic Ideology endorsement)
L6:  Listed for online + in-person
L7:  Premium · home visits · specialized programs (hifz · etc.)
```

### Therapist / Life Coach side

```
L7:  Certified (psychology degree + license + CRB Mental Health exam)
L8:  Premium · specialty · practitioner
```

## Section 6 · CRB Exam

### Tailor CRB

```
Title:        PSS·svc · Tailoring + Customer Service
Questions:    25 MCQ + portfolio
Pass marks:   80%
Topics:        Skill demonstration · customer ethics · timeline · pricing honesty
Refill: 2 years
```

### Personal Trainer CRB

```
Title:        PSS·svc · Personal Training + Safety
Questions:    35 MCQ
Pass marks:   85%
Topics:
  - Anatomy + physiology basics
  - Injury prevention
  - Customer safety (women-only sensitivity)
  - Halal-friendly practices (gender-aware)
  - Medical contraindications
Refill: Yearly
```

### Photographer / Videographer CRB

```
Title:        PSS·svc · Photography + Customer Ethics
Questions:    20 MCQ + portfolio (10 samples)
Pass marks:   85%
Topics:        Wedding etiquette · privacy · file delivery · pricing honesty
Refill: 2 years
```

### Therapist / Life Coach CRB (CRITICAL)

```
Pre-requisite: Psychology / Counseling degree + verified license
EHB exam:      40 MCQ + case studies
Pass marks:    95%
Topics:
  - Mental health ethics
  - Cultural sensitivity (Pakistani families)
  - Crisis intervention (suicide · etc.)
  - Halal counseling (Islamic-aware)
  - Privacy + confidentiality
Refill: Every 6 months
```

### Religious Tutor CRB (CRITICAL · religious sensitivity)

```
Pre-requisite: Madrasa certification + Sharia knowledge
Verification:  Council of Islamic Ideology partnership
EHB exam:      30 MCQ + viva (oral)
Pass marks:    95%
Topics:
  - Tajweed standards
  - Hadith authentic chains
  - Children-safe teaching practices
  - Halal lifestyle
Refill: Yearly
```

### Event Planner CRB

```
Title:        PSS·svc · Event Planning Coordination
Questions:    25 MCQ + portfolio
Pass marks:   85%
Topics:        Multi-vendor coordination · halal-aware (no alcohol · etc.) · timeline · refunds
Refill: 2 years
```

## Section 7 · AI Module

### Primary: AGT_LIFESTYLE_MATCH

```
Purpose: Customer ki personal need · preference · cultural · halal-needs se
         best service + provider match

Capabilities:
  - "Wedding photographer · Lahore · 25 Sept · ₨50k budget · halal-friendly"
  - "Online English tutor · child 12 · 1 hour daily · Aga Khan Board prep"
  - Voice (Urdu primary)
  - Cultural-aware (women preference filters · halal events)
  - Photo-based service request (upload "yeh dress design" · find tailor)

Underlying:
  - GPT-4o for natural conversation
  - Pakistani lifestyle preference model
  - Halal/cultural filter database
  - Photo + style matching (computer vision)
```

### Secondary

```
AGT_WEDDING_PLAN
  - End-to-end wedding planning
  - Multi-vendor coordination
  - Halal Mehndi/Barat/Walima specifics
  - Timeline + budget tracker

AGT_HEALTH_GUIDE (with disclaimers)
  - Diet + fitness recommendations
  - Halal meal plans
  - Sensitive: refer to actual professional for medical advice
  - Strict: NEVER replaces doctor

AGT_QURAN_TEACHER
  - Tajweed practice helper
  - Pronunciation review
  - Memorization tracking
  - Pair with verified Quran tutor (NOT replace)
```

## Section 8 · Pricing Model

### Service commission

```
Tailoring ₨3,000 stitching:
  Tailor:            ₨2,400 (80%)
  EHB platform:      ₨360 (12%)
  Franchise:         ₨180 (6%)
  Reserve:           ₨60 (2%)

Personal trainer ₨2,000/session:
  Trainer:           ₨1,600 (80%)
  EHB:               ₨240 (12%)
  Franchise:         ₨120 (6%)
  Reserve:           ₨40 (2%)

Therapist ₨5,000/session (lower commission · sensitivity):
  Therapist:         ₨4,500 (90%)
  EHB:               ₨300 (6%)
  Franchise:         ₨150 (3%)
  Reserve:           ₨50 (1%)

Religious Tutor ₨1,500/session (LOWEST commission · religious sensitivity):
  Tutor:             ₨1,425 (95%)
  EHB:               ₨50 (3.3%)
  Franchise:         ₨20 (1.3%)
  Reserve:           ₨5 (0.4%)

Wedding photographer ₨50,000:
  Photographer:      ₨42,500 (85%)
  EHB:               ₨5,000 (10%)
  Franchise:         ₨2,000 (4%)
  Reserve:           ₨500 (1%)

Event planner ₨1 lakh wedding:
  Planner:           ₨85,000 (85%)
  EHB:               ₨10,000 (10%)
  Franchise:         ₨4,000 (4%)
  Reserve:           ₨1,000 (1%)
```

### Subscription tiers

```
Customer Free: Standard booking
Customer Plus (₨299/mo): Priority booking · loyalty rewards
Customer Premium (₨999/mo): All services 10% off · concierge · dedicated agent

Provider Free: 5 active services
Provider Pro (₨1.5k/mo): Unlimited · featured · analytics
Provider Elite (₨5k/mo): Premium · marketing tools
```

## Section 9 · UI / UX

```
Key pages:
1. Home (lifestyle categories · "kya chahiye?")
2. Category pages (tailor · trainer · photographer · etc.)
3. Provider listings (filter: rating · price · women-only · halal-aware)
4. Provider profile (portfolio · ratings · STL · CRB cert)
5. Booking flow (date · time · description · photo upload)
6. Wedding planner (multi-vendor)
7. Subscription plans (monthly tutoring · etc.)
8. Live session room (online tutoring · trainer · therapist)
9. Provider dashboard
10. DMO complaints + verification
```

### Special features

```
- WOMEN-ONLY MODE (filter providers · default ON for women customers)
- Halal-aware filter (Islamic events · halal nutrition · religious tutors)
- Family-friendly (kid-safe · age-appropriate matching)
- Senior-friendly (large fonts · phone booking · simple flow)
- Cultural sensitivity (Mehndi specific filters · etc.)
- Privacy-first (therapist sessions · women-only · religious classes)
- Multi-language (Urdu primary · regional · Arabic for religious)
- Online session support (Zoom integration · Phase 2)
- Photo-based booking (upload reference · find tailor/photographer)
- Anti-fake reviews (DMO verification)
```

## Section 10 · Compliance

```
1. City Trade Licensing
2. PSQCA standards
3. POSH Act (10+ workers)
4. EOBI worker registration
5. Sales tax compliance
6. DRAP for nutrition supplements
7. Mental health licensing (therapists · life coaches)
8. Council of Islamic Ideology (religious tutoring)
9. Anti-fraud (fake portfolios · etc.)
10. Customer safety (background checks for home visits)
11. Privacy (therapist confidentiality · women-only)
12. Children safety (special protocols for tutors · trainers)
```

## Section 11 · Launch Strategy

```
Wave 1 · Month 1-2 (Lahore + Islamabad · 5 core categories)
  - 100 tailors · 50 trainers · 80 photographers · 30 tutors · 20 event planners
  - Marketing: "wedding season approach · trusted personal services"
  - Goal: 3,000 bookings/month · ₨30L commission

Wave 2 · Month 3-6 (+ Karachi · all 12 categories)
  - 1,000 providers across all categories
  - Goal: 50,000 bookings/month · ₨3 cr commission

Year 1: Full PK · 5,000 providers · ₨300 cr GMV · ₨35 cr revenue
Year 2: + UAE diaspora wedding services · ₨80 cr revenue
Year 3: + UK + USA + premium concierge · ₨180 cr revenue
```

## Section 12 · Revenue Projection

```
Year 1: ₨35 cr revenue · ₨7 cr profit
Year 2: ₨80 cr revenue · ₨18 cr profit
Year 3: ₨180 cr revenue · ₨45 cr profit

Break-even: Month 9 (medium ramp · trust + quality matter)
Initial investment: ₨1.5 cr
```

---

# 🔗 Phase 3 Progress

```
Industry           Year 1 Rev  Year 3 Rev  Status
─────────────────────────────────────────────────
GES General Svc    ₨60 cr      ₨350 cr     ✅ NEW
PSS·svc Personal   ₨35 cr      ₨180 cr     ✅ NEW
STS Software       —           —           Next
ITS Internet Tech  —           —           Next
SOT Service Tech   —           —           Next
MFS Manufacturing  —           —           Next
ELS Events         —           —           Next
EFS Entertainment  —           —           Next
FWS Fitness        —           —           Next
GSS Garments       —           —           Next
─────────────────────────────────────────────────
2/10 Phase 3 done · 8 to go
```

---

## ✅ Doc #62 · Final Status

```
Industries:    2 (GES + PSS·svc)
Sections:      12 each · 24 total · all complete
Status:        ✅ LOCKED v1.0
Phase 3:       2/10 done

Progress:
  Phase 1: ▰▰▰▰▰ (5/5) ✅
  Phase 2: ▰▰▰▰▰▰▰▰ (8/8) ✅
  Phase 3: ▰▰▱▱▱▱▱▱▱▱ (2/10)
  Phase 4: ▱▱▱▱▱▱▱▱▱ (0/9)
  Phase 5: ▱▱▱▱▱ (0/5)
  ──────────────────────────────
  TOTAL:   15/37 (41%)
```

### Founder approval points (defaults work · optional confirm)

```
[ ] GES women-only provider filter default for women — default agree?
[ ] GES emergency dispatch 24/7 Phase 2 — default agree?
[ ] PSS·svc religious tutor commission only 3% (sensitivity) — default agree?
[ ] PSS·svc therapist 6% commission · 95% pass marks · medical-grade — default agree?
[ ] Both industries · halal/cultural filters prominent — default agree?
```

---

*EHB Industries #14 + #15 · GES + PSS·svc · v1.0 · 2026-05-10 · Claude*
*Phase 3 Position 1-2/10 · 22 industries to go*
