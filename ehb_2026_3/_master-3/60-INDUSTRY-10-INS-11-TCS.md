# 🛡️✈️ EHB Industries #10 + #11 · INS Insurance + TCS Tour/Travel

> **Status:** ✅ LOCKED v1.0
> **Industries:** INS (Position #10) · TCS (Position #11) · Phase 2
> **Date:** May 10, 2026
> **Pair-of:** 54-MASTER + 55-59 industry docs

---

# 🛡️ Industry #10 · INS · Insurance Services

## Section 1 · Industry Identity

```
Pura naam:  Insurance Services + Takaful
Short code: INS
Category:   Marketplace + Brokerage hybrid
Tagline:    "Pakistan ki suraksha · halal aur trust ke saath"
Mission:    Health · auto · life · travel · crop · business insurance ko
            unified marketplace mein lana · Takaful (halal alternative)
            prominent · low penetration (1-2% GDP) ko digitize karke 5%+
            tak le jana · diaspora cross-border coverage · claims
            transparent + AI-driven
```

## Section 2 · Pakistani Market Context

```
Total insurance market:        ₨400+ billion premium/year (2026)
Penetration:                   ~1.2% of GDP (very low · India 4% · world 7%)
Number of policyholders:       ~10 million (out of 240M population)
Auto insurance (mandatory):    ~3 million policies
Health insurance:              ~5 million covered (mostly govt + corporate)
Life insurance:                ~6 million policies
Takaful (halal):               ~₨50 billion (growing 25% CAGR)

TOP PLAYERS:
1. State Life Insurance Corp — govt giant · life
2. Adamjee Insurance — Pakistan's largest private (general)
3. EFU General + Life — major player
4. IGI Insurance — Habib group · all lines
5. Jubilee Insurance — Aga Khan group
6. Pak Qatar Family Takaful — halal leader
7. Pak Kuwait Takaful — halal #2

GAP: NO unified digital marketplace · most sold via agents · poor claims experience

REGULATORS:
- SECP (Securities & Exchange Commission)
- Insurance Ordinance 2000
- Federal Insurance Ombudsman (claims disputes)
- Sharia Advisory Council (Takaful)
- AML/CFT compliance
- Pakistan Insurance Institute (training)
- IRSA (Insurance Recovery & Supervisory Authority)
```

## Section 3 · Roles

```
1. INDIVIDUAL CUSTOMER (B2C)
2. SME / BUSINESS CUSTOMER (B2B)
3. INSURANCE COMPANY (insurer)
4. TAKAFUL OPERATOR (halal alternative)
5. INSURANCE BROKER (multi-company · independent)
6. INSURANCE AGENT (single-company tied)
7. CLAIMS ADJUSTER (loss assessment)
8. SURVEYOR (vehicle damage · property)
9. SHARIA SCHOLAR (Takaful endorsement)
10. ACTUARY (Phase 2 · risk modeling)
11. REINSURER (Phase 2 · backstop)
```

## Section 4 · Service Catalog

```
1. AUTO INSURANCE (35%)
   - Mandatory third-party
   - Comprehensive (Phase 1 · most cars)
   - Halal Takaful auto
   - Multi-car family

2. HEALTH INSURANCE (25%)
   - Individual
   - Family
   - Corporate group
   - Maternity-focused
   - Sehat Sahulat program (govt-linked)
   - Halal Takaful health

3. LIFE INSURANCE (15%)
   - Term life
   - Whole life
   - ULIPs (investment-linked)
   - Halal Takaful life
   - Hajj fund (special purpose)

4. TRAVEL INSURANCE (8%)
   - International (Schengen · UAE · UK · USA)
   - Hajj/Umrah specific
   - Multi-trip annual
   - Adventure travel (Hunza · Skardu)

5. CROP INSURANCE (5%)
   - Weather-based
   - Yield-based
   - Govt subsidy programs
   - AGTS partner

6. BUSINESS / COMMERCIAL (10%)
   - Property insurance
   - Liability
   - Marine cargo
   - Cyber insurance (Phase 2)
   - Worker compensation

7. SPECIALTY (Phase 2 · 2%)
   - Pet insurance
   - Wedding insurance
   - Event cancellation
   - Sports insurance
```

## Section 5 · STL Gating

### Customer side

```
L0:  Browse only
L4:  Buy auto/health/travel insurance (CNIC + NADRA verified)
L5:  Life insurance · larger sum insured
L7:  Business insurance · higher liability
L8+: Commercial · multi-policy · enterprise
```

### Insurer side

```
L9+: Insurance company (SECP licensed · KYB · solvency cert)
     Cannot sell without SECP approval
L10: Takaful operator (+ Sharia board approval)
```

### Broker / Agent side

```
L5:  Insurance broker (SECP brokerage license + CRB Insurance exam)
L7:  Premium broker (multi-company · 5+ years history)
L8+: Senior broker · specialized lines
```

## Section 6 · CRB Exam

### Insurance Broker / Agent CRB

```
Title:        INS · Insurance Sales + Customer Ethics
Questions:    50 MCQ
Pass marks:   90%
Topics:
  - Insurance products knowledge (10 Q)
  - SECP compliance + disclosure (8 Q)
  - Customer ethics (no mis-selling) (8 Q)
  - Claim assistance (5 Q)
  - Halal Takaful principles (5 Q)
  - Anti-fraud + recovery (5 Q)
  - Documentation (5 Q)
  - Multi-currency understanding (4 Q)

Refill: 6 months (high-stakes · regulatory)
```

### Claims Adjuster CRB

```
Title:        INS · Loss Assessment + Customer Service
Questions:    40 MCQ + practical case
Pass marks:   90%
Topics:
  - Vehicle damage assessment
  - Property damage standards
  - Anti-fraud detection
  - Customer empathy
  - Documentation + evidence
Refill: Yearly
```

### Sharia Scholar (Takaful) CRB

```
Pre-requisite: Sharia degree + Council of Islamic Ideology endorsement
Verification:  Annual scholarly review
Topics:        Takaful principles · Mudarabah · Wakalah models
Refill:        Continuous
```

## Section 7 · AI Module

### Primary: AGT_INSURANCE_MATCH

```
Purpose: Customer ko sahi insurance product match · halal/conventional · best price

Capabilities:
  - "₨5 lakh ki car · Civic 2020 · Lahore · halal Takaful chahiye"
  - 5+ insurer comparison (premium · coverage · exclusions)
  - Halal vs conventional explanation
  - Best-rated claims experience
  - Voice (Urdu + English)
  - Disclaimer: "informational · final decision aap ki"

Underlying:
  - GPT-4 with strict guardrails (NO advice · only info)
  - SECP product database
  - Insurer partner APIs
  - Halal Takaful database
  - Customer review aggregator
```

### Secondary

```
AGT_CLAIM_HELP
  - Claim filing assistance
  - Documentation checklist
  - Status tracking
  - Dispute escalation (if denied)

AGT_TAKAFUL_HELP
  - Halal product explanation
  - Sharia compliance check
  - Mudarabah vs Wakalah models
```

## Section 8 · Pricing Model

### Insurance commission (paid by insurer)

```
Auto insurance ₨50,000/year premium:
  EHB platform:      ₨5,000 (10% first-year · standard SECP rate)
  Franchise:         ₨1,000 (2%)
  Renewal:           50% of new commission · ₨2,500/year
  Customer:          NO additional EHB fee (transparent)

Health insurance: 12-15% first-year · 50% renewal
Life insurance: 25-40% first-year (high) · 5-10% renewal
Takaful (halal): same structure (Wakalah fee model)
```

### Claim assistance fee

```
EHB charges customer ₨500-2,000 for claim filing assistance:
  Customer benefits: faster + more transparent + documented
  EHB: ₨400 · franchise ₨100 · DMO reserve

For premium customers (₨999/mo subscription): FREE claim assistance
```

### Subscription tiers

```
Customer Free: Browse · compare · 1 quote/day
Customer Plus (₨299/mo): Unlimited quotes · claim assistance · priority
Customer Premium (₨999/mo): Family coverage · dedicated agent · concierge

Broker Basic (free 1mo · ₨3k/mo): Standard listing
Broker Pro (₨10k/mo): Featured + lead routing + analytics
Broker Elite (₨30k/mo): Premium · dedicated success manager + leads
```

## Section 9 · UI / UX

```
Key pages:
1. Home (insurance type categories · quick quote)
2. Quote tool (auto · health · life · travel · etc.)
3. Comparison page (5+ insurers side-by-side)
4. Insurer profile (rating · claims experience · STL)
5. Halal Takaful section (prominent toggle)
6. Buy flow (KYC + payment + policy issuance)
7. Claims dashboard (file new · track status · upload docs)
8. My policies (all active · renewal alerts)
9. Insurer dashboard (sales · claims · ratings)
10. Broker dashboard (leads · conversions · revenue)
11. DMO claims dispute queue
12. Compliance dashboard (admin · regulatory)
```

### Special features

```
- Halal-only filter (default ON for PK Muslim users)
- Family multi-policy bundle (auto + health + life · 15% discount)
- Senior-friendly (large fonts · simplified flows · phone support)
- Diaspora cross-border coverage (Pakistani in UAE health insurance)
- Auto-renewal with comparison (alert before renewal)
- Claim photo upload (instant assessment · AI)
- Sharia compliance badge (green tick on Takaful)
- Hajj-specific travel insurance (one-tap)
- Anti-mis-selling protection (forced disclosure of exclusions)
```

## Section 10 · Compliance

```
1. SECP Insurance Ordinance compliance
2. Federal Insurance Ombudsman registration
3. AML/CFT for premium >₨1M
4. Sharia Advisory Council (Takaful)
5. Solvency requirements (insurer-side · we just verify)
6. Consumer protection (mis-selling penalties)
7. Data privacy (medical history · sensitive)
8. Anti-fraud (claim verification)
9. Tax compliance (5% withholding tax on commissions)
10. Disclosure standards (full coverage + exclusions)
11. Refund/cancellation rules (15-day cooling-off)
```

## Section 11 · Launch Strategy

```
Wave 1 · Month 1-3 (Auto + Health focus)
  - 3 insurer partnerships (Adamjee · EFU + Pak Qatar Takaful)
  - 50 verified brokers
  - Marketing: "buy auto insurance in 5 min · halal Takaful option"
  - Goal: 5,000 policies · ₨5 cr GMV · ₨50L commission

Wave 2 · Month 4-9 (+ Life + Travel + Business)
  - 7 insurer partnerships
  - 200 brokers
  - Launch life · travel · business
  - Goal: 50,000 policies/month · ₨100 cr GMV · ₨10 cr commission

Year 1: All product lines · ₨500 cr GMV · ₨50 cr revenue
Year 2: + UAE expat insurance (cross-border) · ₨120 cr revenue
Year 3: + UK + USA diaspora · ₨280 cr revenue · IPO scope
```

## Section 12 · Revenue Projection

```
Year 1: ₨50 cr revenue · ₨10 cr profit
Year 2: ₨120 cr revenue · ₨32 cr profit
Year 3: ₨280 cr revenue · ₨85 cr profit

Break-even: Month 9 (regulatory + trust slow)
Initial investment: ₨2.5 cr (₨1 cr compliance + ₨1.5 cr tech)
```

---

# ✈️ Industry #11 · TCS · Tour + Travel Services

## Section 1 · Industry Identity

```
Pura naam:  Tour + Travel + Cargo Services
Short code: TCS
Category:   Marketplace + Service hybrid
Tagline:    "Pakistan ka safar · duniya ka raasta · halal aur trust ke saath"
Mission:    Domestic + international tours · flights · visas · religious tours
            (Hajj/Umrah) · adventure (northern PK boom) · diaspora-link ·
            cross-border cargo · ek unified platform · halal-friendly · safety-first
```

## Section 2 · Pakistani Market Context

```
Total tourism market:         ₨350+ billion / year (2026)
Domestic trips/year:          ~70 million (post-COVID rebound)
International outbound:       ~10 million (mostly UAE · KSA · Turkey)
Foreign inbound:              ~1.5M (rebuilding)
Religious tourism:            ~10M Hajj/Umrah travelers
Northern PK tourism:          ~25M trips/year (boom)
Online tour bookings:         ~₨50B (only 15% of market)

TOP PLAYERS:
1. Sastaticket.pk — flights + hotel · biggest online
2. Jovago / Travelocity-PK — fading
3. Local agents (95% market) — informal
4. Daewoo · Faisal Movers — bus partnerships
5. PIA · AirSial · etc. — direct airlines
6. Min of Religious Affairs licensed agents — Hajj/Umrah only

GAP: NO unified Pakistan-first travel platform · diaspora gaps too

REGULATORS:
- Pakistan Tourism Development Corporation (PTDC)
- Min of Religious Affairs (Hajj/Umrah · MANDATORY)
- Civil Aviation Authority (CAA)
- Provincial Tourism Departments
- DGIPS (Director General Immigration & Passports)
- Federal Investigation Agency (FIA · entry/exit)
- Travel Agents Association of Pakistan (TAAP)
```

## Section 3 · Roles

```
1. CUSTOMER (traveler · domestic · international · diaspora · foreign)
2. TOUR OPERATOR (multi-day packages)
3. TRAVEL AGENT (single trip · flight + hotel + visa)
4. HAJJ / UMRAH AGENT (Min Religious Affairs licensed)
5. ADVENTURE TOUR OPERATOR (Hunza · Skardu · K2 base camp)
6. TOURIST GUIDE (multi-language · verified)
7. AIRLINE PARTNER (PIA · AirSial · etc.)
8. HOTEL PARTNER (HMS overlap)
9. VISA AGENT (Schengen · UAE · UK · USA)
10. CARGO OPERATOR (cross-border · personal goods · Phase 2)
11. INSPECTOR (DMO partnered · safety + quality)
```

## Section 4 · Service Catalog

```
1. DOMESTIC TOURS (25%)
   - Northern PK (Hunza · Skardu · Naran · Kaghan)
   - Cultural (Lahore · Multan · Sindh historical)
   - Adventure (trekking · paragliding · rafting)
   - Family-friendly · senior-friendly variants

2. INTERNATIONAL TOURS (15%)
   - UAE (most popular) — shopping + family
   - Turkey — affordable luxury
   - Saudi Arabia — religious + leisure
   - Malaysia · Thailand — middle-class
   - Europe Schengen — high-end

3. FLIGHT BOOKING (20%)
   - Domestic
   - International
   - Multi-leg
   - Group bookings
   - Charter (Phase 2)

4. HAJJ + UMRAH PACKAGES (15%)
   - Authorized agents only (very strict)
   - 7-day Umrah · 14-day · 21-day Hajj
   - Family + group
   - Halal hotels mandatory
   - Jeddah/Madinah accommodation

5. VISA SERVICES (10%)
   - Schengen
   - UAE (visit + work)
   - UK
   - USA
   - Saudi Arabia (Hajj/Umrah specific)
   - Document preparation

6. ADVENTURE TOURS (5%)
   - Trekking (K2 base camp · etc.)
   - Mountaineering
   - Paragliding
   - White-water rafting
   - Photography expeditions

7. TOURIST GUIDE BOOKING (3%)
   - Day-tours
   - Multi-language (Urdu · English · Arabic · Chinese · Russian)
   - Specialized (heritage · adventure · religious)

8. CARGO + RELOCATION (Phase 2 · 5%)
   - Personal goods cross-border
   - Diaspora relocation (PK to UAE/UK/USA)
   - Excess baggage
   - Pet relocation
   - Vehicle shipping

9. CORPORATE TRAVEL (Phase 2 · 2%)
   - Business travel management
   - Bulk flight deals
   - Visa coordination
```

## Section 5 · STL Gating

### Customer side

```
L0:  Browse only
L3:  Domestic flights · domestic tours (CNIC verified)
L4:  International flights · simple visas
L5:  International tours · multi-country
L7:  Hajj/Umrah · adventure tours · group bookings
L9:  Diaspora cross-border · relocation
```

### Tour operator side

```
L7:  PATA registered + CRB Tour exam + 5+ tour history
L8:  Hajj/Umrah authorized (Min Religious Affairs partnership)
L9:  International tours · multi-country
L10: Premium adventure (K2 · etc. · special insurance)
```

### Travel agent side

```
L5:  CNIC + IATA accreditation (for flights) + CRB Travel exam
L6:  Multi-airline tickets · standard
L7:  Premium · corporate clients
```

### Visa agent side

```
L6:  CNIC + ISA verified + DGIPS connection + CRB Visa exam
L7:  Multi-country visa expert
L8:  Schengen/USA/UK specialist · high-volume
```

### Tourist guide side

```
L4:  CNIC + tourism dept registration + CRB Guide exam + language proficiency
L5:  Listed publicly · multi-language
L7:  Premium guide · specialty (mountaineering · religious)
```

## Section 6 · CRB Exam

### Tour Operator CRB

```
Title:        TCS · Tour Operator + Tourist Safety
Questions:    50 MCQ
Pass marks:   90%
Topics:
  - Tour planning + logistics (10 Q)
  - Tourist safety + emergency (10 Q)
  - Cultural sensitivity (5 Q)
  - Refund + cancellation policy (5 Q)
  - Halal compliance (food · accommodation) (5 Q)
  - Multi-language essentials (5 Q)
  - PTDC + provincial rules (5 Q)
  - Anti-fraud (fake itineraries) (5 Q)

Refill: Yearly
```

### Hajj/Umrah Agent CRB (CRITICAL)

```
Pre-requisite: Min Religious Affairs license
Verification:  Past Umrah trip records · 5+ years
EHB exam:      40 MCQ + interview
Pass marks:    98% (HIGHEST · religious sensitivity · zero tolerance for fraud)
Topics:
  - Religious obligations
  - Hotel halal compliance
  - Sharia-compliant transport
  - Group coordination
  - Emergency medical (Hajj season risks)
  - Saudi visa process
  - Refund + extreme situations
Refill: Every 6 months
```

### Travel Agent CRB

```
Title:        TCS · Multi-Airline Booking + Customer Service
Questions:    35 MCQ
Pass marks:   85%
Topics:
  - IATA standards
  - Multi-airline rules
  - Visa-related complications
  - Customer ethics (price honesty)
Refill: Yearly
```

### Tourist Guide CRB

```
Title:        TCS · Guide Skills + Cultural Knowledge
Questions:    30 MCQ + practical (live tour video review)
Pass marks:   85%
Topics:
  - Pakistani history + culture
  - Multi-language fluency
  - Tourist safety
  - Religious site etiquette
  - Customer engagement
Refill: Yearly
```

### Adventure Tour Operator CRB (extra strict)

```
Pre-requisite: Mountaineering / adventure certification
Practical:     Live trip portfolio · safety record
Topics:        Mountain rescue · weather assessment · medical emergency · gear
Insurance:     ₨10M minimum coverage required
Refill:        6 months
```

## Section 7 · AI Module

### Primary: AGT_TRAVEL_PRO

```
Purpose: Customer ko complete trip planning · budget · safety · halal-compliance

Capabilities:
  - "Family of 5 · Hunza 5 days · ₨1 lakh budget · halal food only · senior friendly"
  - Auto itinerary (day-by-day with timings)
  - Multi-platform price comparison (vs Booking.com · Sastaticket)
  - Visa requirement check (auto-detect)
  - Voice (Urdu · English · Arabic for Hajj users)
  - Photo-based destination preview

Underlying:
  - GPT-4 + Pakistan tourism custom dataset
  - Real-time pricing scrapers
  - Halal hotel/restaurant database
  - Weather + road condition API
  - Government safety advisories integration
```

### Secondary

```
AGT_HAJJ_GUIDE
  - Religious obligation timeline
  - Daily routine guide
  - Sahih reference quotes
  - Emergency medical info
  - Sharia-compliant choices

AGT_VISA_PRO
  - Document checklist (per country)
  - Application status tracker
  - Risk assessment (visa rejection probability)
  - Alternative routes if rejected

AGT_ADVENTURE_SAFETY
  - Trail conditions
  - Weather-based go/no-go
  - Gear checklist
  - Emergency contacts
```

## Section 8 · Pricing Model

### Tour package commission

```
Domestic tour ₨50,000 (5-day Hunza):
  Operator gets:     ₨42,500 (85%)
  EHB platform:      ₨5,000 (10%)
  Franchise:         ₨1,500 (3%)
  Reserve / DMO:     ₨1,000 (2%)

International tour ₨2 lakh (UAE 7-day):
  Operator:          ₨1.7 lakh (85%)
  EHB:               ₨20,000 (10%)
  Franchise:         ₨6,000 (3%)
  Reserve:           ₨4,000 (2%)
```

### Flight commission

```
Domestic flight ₨15,000:
  Airline:           ₨14,250 (95%)
  EHB platform:      ₨500 (3.3%)
  Franchise:         ₨150 (1%)
  Reserve:           ₨100 (0.7%)

International flight ₨80,000:
  Airline:           ₨76,000 (95%)
  EHB:               ₨2,500 (3.1%)
  Franchise:         ₨1,000 (1.25%)
  Reserve:           ₨500 (0.65%)

(Comparison: Sastaticket charges similar · EHB transparent breakdown)
```

### Hajj/Umrah commission (LOWER · religious sensitivity)

```
₨400k Umrah package:
  Authorized agent:  ₨380k (95%)
  EHB:               ₨12,000 (3% · low for religious)
  Franchise:         ₨5,000 (1.25%)
  Reserve:           ₨3,000 (0.75%)

(Govt regulated · cannot inflate · religious ethics)
```

### Visa service

```
Per visa application: ₨3,000-15,000 depending on country
  Visa agent:        ₨2,000-12,000 (varies)
  EHB:               ₨500-1,500 (15-25%)
  Franchise:         ₨300-1,000 (10-15%)
  Reserve:           ₨200-500 (5%)

Plus: actual visa fee (paid to embassy · pass-through · transparent)
```

### Tourist guide

```
Per-day ₨5,000:
  Guide:             ₨4,000 (80%)
  EHB:               ₨600 (12%)
  Franchise:         ₨300 (6%)
  Reserve:           ₨100 (2%)
```

### Subscription tiers

```
Customer Free: Standard search · 5 quotes/day
Customer Plus (₨499/mo): Unlimited quotes · AI assistant · priority booking
Customer Premium (₨1,499/mo): Concierge service · dedicated agent · loyalty bonus

Tour Operator Pro (₨5k/mo): 10 tours · standard
Tour Operator Elite (₨20k/mo): Unlimited · featured · lead routing

Travel Agent Pro (₨3k/mo): IATA tools · analytics
```

## Section 9 · UI / UX

```
Key pages:
1. Home (search bar · destination · dates · travelers · type)
2. Tour packages gallery (filter: domestic · international · religious · adventure)
3. Tour detail (itinerary · photos · operator · STL · halal cert)
4. Flight booking (multi-airline comparison)
5. Visa services (per-country wizard)
6. Hajj/Umrah special section (very curated · vetted)
7. Adventure tours (extra disclaimers + safety info)
8. Itinerary planner (AI multi-day)
9. My trips (booked · upcoming · past)
10. Operator dashboard
11. Travel agent dashboard
12. Visa agent dashboard
13. Guide dashboard
14. DMO complaints + verification
```

### Special features

```
- Halal-only filter (food · hotels · transport)
- Senior-friendly mode (large fonts · simplified · phone support)
- Family-friendly tour filter (kid amenities · safe destinations)
- Religious tourism prominent (Hajj/Umrah quick-access)
- Visa wizard (auto-checks document requirements)
- Multi-currency display
- Diaspora tools (PK to UAE/UK/USA · long-haul focus)
- Emergency support 24/7 (Phase 2 · for premium)
- Adventure waiver auto-generation
- Photo-based destination preview
```

## Section 10 · Compliance

```
1. PTDC + Provincial Tourism license verification
2. PATA membership (recommended)
3. Min of Religious Affairs (Hajj/Umrah · MANDATORY)
4. Civil Aviation Authority (CAA) for flights
5. DGIPS clearance (cross-border)
6. FIA reporting (foreign tourists in PK)
7. Halal certification (food + halal-friendly)
8. Anti-trafficking compliance
9. Foreign exchange rules (SBP)
10. Tax compliance
11. Data privacy (passport · CNIC)
12. Adventure-specific insurance verification
```

## Section 11 · Launch Strategy

```
Wave 1 · Month 1-2 (Northern PK domestic + UAE international)
  - 30 verified tour operators
  - 50 travel agents
  - 10 visa agents (UAE specialists)
  - 100 guides (multi-language)
  - 5 Hajj/Umrah agents (very vetted)
  - Marketing: "Pakistan ka safar · 30% sasta · trust ke saath"
  - Goal: 5,000 bookings · ₨5 cr GMV · ₨50L commission

Wave 2 · Month 3-6 (+ Karachi · all major cities · Turkey + Malaysia)
  - 200 tour operators · 500 travel agents · 50 visa agents
  - 500 guides
  - 20 Hajj/Umrah agents
  - Goal: 50,000 bookings/month · ₨50 cr GMV · ₨5 cr commission

Year 1: Full PK + key international · ₨300 cr GMV · ₨30 cr revenue
Year 2: + Diaspora-focus (UAE · UK · USA · KSA) · ₨80 cr revenue
Year 3: Major regional player · ₨200 cr revenue · IPO track
```

## Section 12 · Revenue Projection

```
Year 1: ₨30 cr revenue · ₨5 cr profit
Year 2: ₨80 cr revenue · ₨18 cr profit
Year 3: ₨200 cr revenue · ₨55 cr profit

Break-even: Month 11 (low margin · trust + relationships needed)
Initial investment: ₨2 cr (₨1 cr tech · ₨1 cr marketing/partnerships)
```

---

# 🔗 Phase 2 Progress

## Status

```
Industry      Year 1 Rev  Year 3 Rev  Status
─────────────────────────────────────────────
HMS Hotel     ₨50 cr      ₨280 cr     ✅
LDS Logistics ₨80 cr      ₨500 cr     ✅
AGTS Agri     ₨30 cr      ₨180 cr     ✅
FIN Finance   ₨80 cr      ₨500 cr     ✅
INS Insurance ₨50 cr      ₨280 cr     ✅ NEW
TCS Tour      ₨30 cr      ₨200 cr     ✅ NEW
OBS Books     —           —           Next
EAS Engineer  —           —           Next
─────────────────────────────────────────────
6/8 Phase 2 done · 2 to go
```

## Cross-references

```
Pair-of:
  - 54-MASTER · 55 · 56 · 57 · 58 · 59

Future:
  - Doc #61 = OBS (Online Books) + EAS (Engineering) → PHASE 2 COMPLETE
  - Doc #62 starts Phase 3 (10 industries)
```

---

## ✅ Doc #60 · Final Status

```
Industries:    2 (INS + TCS)
Sections:      12 each · 24 total · all complete
Status:        ✅ LOCKED v1.0
Phase 2:       6/8 done

Progress:
  Phase 1: ▰▰▰▰▰ (5/5) ✅
  Phase 2: ▰▰▰▰▰▰▱▱ (6/8)
  Phase 3: ▱▱▱▱▱▱▱▱▱▱ (0/10)
  Phase 4: ▱▱▱▱▱▱▱▱▱ (0/9)
  Phase 5: ▱▱▱▱▱ (0/5)
  ──────────────────────────────
  TOTAL:   11/37 (30%)
```

### Founder approval points (defaults work · optional confirm)

```
[ ] INS Takaful (halal) prominent · Sharia advisory partnership — default agree?
[ ] INS commission 10% (auto) · 12-15% (health) · 25-40% (life · standard) — default agree?
[ ] INS family multi-policy bundle 15% discount — default agree?
[ ] TCS Hajj/Umrah agents 98% pass marks · 3% commission only — default agree?
[ ] TCS adventure tours mandatory ₨10M insurance — default agree?
[ ] TCS senior-friendly + diaspora-focused features — default agree?
```

---

*EHB Industries #10 + #11 · INS + TCS · v1.0 · 2026-05-10 · Claude*
*Phase 2 Position 5-6/8 · 26 industries to go*
