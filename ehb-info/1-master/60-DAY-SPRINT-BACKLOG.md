# EHB Phase 1 MVP · 60-Day Sprint Backlog
**Hand this to your developer · day-by-day plan to launch June 5 2026**
**Created:** 2026-05-13

---

## 🎯 Goal

Build a working MVP in 60 days · 4 industries · 50+ users by Day 90.

**Scope (Locked · Don't Add):**
- ✅ 4 industries: HPS (Education tutors) · GSM (Marketplace) · OBS (Online courses) · ELS (Local Services)
- ✅ PSS L1-L3 (email · phone · CNIC mock)
- ✅ CRB L1-L3 (basic doc upload)
- ✅ Wallet basic (escrow + JazzCash sandbox)
- ✅ Sub Franchise dashboard
- ✅ Master approval queue
- ✅ AI Tutor (3 calls/day free)
- ✅ AI Business Advisor
- ✅ Multilingual: Roman Urdu + English (no Nastaleeq Phase 1)
- ✅ Mobile-responsive Web (native app Phase 2)

**Out of Scope (Phase 2):**
- ❌ Blockchain anchoring
- ❌ Multi-currency
- ❌ Voice biometric
- ❌ AI Lawyer · AI Diagnosis
- ❌ Physical CRB (L4-L10)
- ❌ Country expansion (UAE etc.)
- ❌ Native mobile apps

---

## 📋 Tech Stack (Locked · Per Skills)

| Layer | Technology |
|-------|------------|
| Backend | NestJS 10+ · TypeScript strict |
| Database | MongoDB Atlas (free → paid) |
| Frontend | Next.js 14 · React 18 · MUI v6 |
| Styling | Tailwind CSS + MUI sx props |
| State | Redux Toolkit + RTK Query |
| Auth | JWT + Passport.js |
| AI | Claude API (Anthropic) · OpenAI fallback |
| Payments | JazzCash sandbox → production |
| Hosting | DigitalOcean (Phase 1) → AWS (Phase 2) |
| CI/CD | GitHub Actions |
| Monitoring | Sentry · LogRocket |
| Email | AWS SES |
| SMS | Local PK SMS API · Twilio fallback |

---

## 📅 Day-by-Day Plan (60 Days)

### 🚀 Week 1: Foundation (Days 1-7)

#### Day 1 (Mon)
**Morning:**
- [ ] CTO/Dev signs employment contract
- [ ] Access provisioning (GitHub · DigitalOcean · MongoDB · Claude API · JazzCash sandbox · AWS)
- [ ] Read backend-developer skill (Nabeel polished v2.0)

**Afternoon:**
- [ ] Set up GitHub org + first repo (ehb-monorepo)
- [ ] Read ehb-master-orchestrator skill
- [ ] Read ehb-pss-auto-architect skill

**Evening:**
- [ ] Standup with founder · Q&A
- [ ] Plan Day 2

#### Day 2 (Tue)
- [ ] Initialize NestJS project (per backend-developer skill template)
- [ ] Set up MongoDB Atlas connection
- [ ] Configure Swagger at `/api/docs`
- [ ] Set up environment configs (`.env.example`)
- [ ] Set up CI/CD pipeline (GitHub Actions · lint + test)
- [ ] Deploy "Hello World" to DigitalOcean staging ($20/mo droplet)

#### Day 3 (Wed)
- [ ] Implement common middleware:
  - Global validation pipe
  - Global exception filter
  - Logging interceptor
  - Pagination DTO
  - Standard error envelope
- [ ] Health check endpoint `/api/v1/health`
- [ ] First Swagger doc generated

#### Day 4 (Thu)
- [ ] User schema (per PSS skill)
  - email · phone · password · pss_level · roles · created_at · etc.
- [ ] User module (NestJS structure)
- [ ] Register endpoint `/api/v1/auth/register` (basic)
- [ ] Login endpoint `/api/v1/auth/login` (JWT)
- [ ] JWT strategy + Passport setup

#### Day 5 (Fri)
- [ ] Email verification endpoint (`/api/v1/auth/verify-email`)
- [ ] AWS SES integration · welcome email + verification email
- [ ] Phone OTP endpoint (`/api/v1/auth/verify-phone`)
- [ ] Local PK SMS integration
- [ ] First end-to-end test (signup → email verify → phone verify)

#### Day 6 (Sat)
- [ ] Catch up from week
- [ ] Code review with founder (CTO walks founder through code)
- [ ] Document any tech decisions in `/docs/ADR/` (Architecture Decision Records)

#### Day 7 (Sun)
- [ ] Rest (founder should also rest)

**Week 1 Deliverable:**
- ✅ NestJS backend skeleton on staging
- ✅ MongoDB connected
- ✅ Auth (signup + email + phone)
- ✅ Swagger docs accessible
- ✅ CI/CD working

---

### 🎨 Week 2: Frontend + PSS L1-L3 (Days 8-14)

#### Day 8 (Mon)
- [ ] Initialize Next.js 14 project
- [ ] Configure MUI v6 + Tailwind
- [ ] Apply Theme A (MS Fluent · per UIUX skill)
- [ ] Set up Redux Toolkit + RTK Query
- [ ] Connect to backend Swagger (auto-gen types)

#### Day 9 (Tue)
- [ ] Universal layout component (per Home Dashboard Rule 1)
  - Profile button (top-right)
  - Search bar (top-center)
  - Notifications bell
  - AI Command Bar (floating bottom · placeholder)
  - Bottom nav (mobile)
  - Sidebar nav (desktop)
- [ ] Component library: Button · Card · Input · etc.

#### Day 10 (Wed)
- [ ] Signup wizard page (`/signup`)
  - Step 1: Email
  - Step 2: Phone OTP
  - Step 3: Welcome
- [ ] Bilingual support (Roman Urdu + English inline)
- [ ] Mobile-responsive (≥48px tap targets · per UIUX Rule 6)

#### Day 11 (Thu)
- [ ] CNIC upload mock (frontend ready · backend mock for Phase 1)
- [ ] AI Fraud Detector hook (basic doc validation · Claude API)
- [ ] PSS L3 backend logic (mock NADRA check)

#### Day 12 (Fri)
- [ ] Login page (`/login`)
- [ ] Forgot password flow
- [ ] User profile page (`/profile`)
- [ ] PSS level badge component (per UIUX Rule 4 · 10-color palette)

#### Day 13 (Sat)
- [ ] Bug fixes from week
- [ ] Performance check (Lighthouse)
- [ ] Mobile responsiveness audit

#### Day 14 (Sun)
- [ ] Rest

**Week 2 Deliverable:**
- ✅ Frontend live on staging
- ✅ Signup wizard working (3 PSS levels)
- ✅ Bilingual support active
- ✅ Universal layout consistent

---

### 📚 Week 3: HPS Industry (Education) (Days 15-21)

#### Day 15 (Mon)
- [ ] Industry config table (per industry-onboarder skill)
- [ ] HPS industry seed data
- [ ] CRB module skeleton
- [ ] CRB L1-L3 (basic doc upload · AI verification)

#### Day 16 (Tue)
- [ ] Teacher profile schema (HPS-specific)
- [ ] Teacher onboarding flow:
  - Step 1: Choose industry (HPS)
  - Step 2: Subjects + grades
  - Step 3: CRB L3 upload (HEC equivalence mock)
  - Step 4: Pricing setup
  - Step 5: Live profile

#### Day 17 (Wed)
- [ ] Student/Buyer view:
  - Browse teachers (search · filter)
  - Teacher profile page
  - STL chip prominent (verified status)
  - Book consultation button

#### Day 18 (Thu)
- [ ] Booking flow:
  - Date/time selection
  - Pricing display
  - Payment placeholder (Wallet next week)
  - Confirmation

#### Day 19 (Fri)
- [ ] AI Tutor module integration
- [ ] `/api/v1/ai/tutor/explain` endpoint
- [ ] Free tier: 3 calls/day for L0 users
- [ ] Frontend chat UI for AI Tutor

#### Day 20 (Sat)
- [ ] Refill reminder system (basic email · Day 1 · per CRB Auto-Manager 2)
- [ ] Refill submission form

#### Day 21 (Sun)
- [ ] Rest

**Week 3 Deliverable:**
- ✅ HPS industry live end-to-end
- ✅ Teacher signup + verification
- ✅ Student browse + book
- ✅ AI Tutor working (3 calls/day free)

---

### 💰 Week 4: Wallet + Settlement (Days 22-28)

#### Day 22 (Mon)
- [ ] Wallet schema (3 buckets: main · earnings · lock)
- [ ] Wallet endpoints:
  - GET balance
  - POST deposit
  - POST withdraw (placeholder)

#### Day 23 (Tue)
- [ ] JazzCash sandbox integration
- [ ] Deposit flow: Student pays → JazzCash → escrow lock
- [ ] Confirmation page · receipt

#### Day 24 (Wed)
- [ ] Escrow logic (per Wallet skill Rule 8)
- [ ] Order lifecycle:
  - Paid → Escrow LOCKED
  - Service delivered → Buyer confirms
  - Cooling-off 30 days (Phase 1: 7 days for speed)
  - Auto-release to seller

#### Day 25 (Thu)
- [ ] 5-way settlement engine (mock Phase 1 · auto Phase 2):
  - Seller (teacher): 70%
  - EHB HQ: 10%
  - Sub Franchise: 4% (Phase 1 founder-controlled)
  - Master: 2.5%
  - Reserve: 0.5%
  - (Corporate · Country merged to EHB HQ for Phase 1)

#### Day 26 (Fri)
- [ ] Transaction history page
- [ ] Wallet dashboard (3-bucket display per UIUX)
- [ ] Earnings widget for teachers

#### Day 27 (Sat)
- [ ] Bug fixes
- [ ] Integration tests for payment flow

#### Day 28 (Sun)
- [ ] Rest

**Week 4 Deliverable:**
- ✅ Payment flow working (sandbox)
- ✅ Escrow protecting buyer + seller
- ✅ Settlement engine running
- ✅ Earnings visible to providers

---

### 🛒 Week 5: GSM Industry (Marketplace) (Days 29-35)

#### Day 29 (Mon)
- [ ] GSM industry config (per industry catalog)
- [ ] Product schema · seller schema
- [ ] Product listing flow:
  - Create listing
  - AI auto-fill (per AI Business Advisor)
  - Pricing recommendation

#### Day 30 (Tue)
- [ ] Product browse page (buyer view)
- [ ] AI semantic search (Urdu + English)
- [ ] Product detail page · trust badges

#### Day 31 (Wed)
- [ ] Add to cart · checkout
- [ ] Reuses wallet escrow from Week 4
- [ ] Order tracking

#### Day 32 (Thu)
- [ ] Review/rating system
- [ ] Anti-bombing (per RATING.md spec · weighted reviews)
- [ ] STL impact from reviews

#### Day 33 (Fri)
- [ ] Seller dashboard
  - Active products
  - Pending orders
  - Earnings
  - Reviews

#### Day 34 (Sat)
- [ ] Bug fixes
- [ ] Lighthouse + performance audit

#### Day 35 (Sun)
- [ ] Rest

**Week 5 Deliverable:**
- ✅ GSM marketplace live
- ✅ Buyers can browse, buy, review
- ✅ Sellers can list, manage, earn
- ✅ AI semantic search working

---

### 🛡️ Week 6: DMO + Complaints (Days 36-42)

#### Day 36 (Mon)
- [ ] Complaint schema (per DMO skill)
- [ ] T0-T3 escalation logic
- [ ] Complaint creation endpoint

#### Day 37 (Tue)
- [ ] AI Triage (T1):
  - Auto-classify (fraud · refund · technical · dispute)
  - Suggest auto-resolution
  - Confidence threshold (≥0.85 for medical/legal · 0.70 standard)

#### Day 38 (Wed)
- [ ] T2 DMO Support officer queue
- [ ] Officer dashboard (Dark Glass theme · per UIUX)
- [ ] Quick actions: contact buyer · contact seller · resolve · escalate

#### Day 39 (Thu)
- [ ] T3 DMO Analyst investigation tools
- [ ] Evidence collection (photos · screenshots · messages)
- [ ] AI evidence relevance scoring

#### Day 40 (Fri)
- [ ] Slashing matrix (Phase 1: 1st-3rd violations only)
- [ ] Penalty application
- [ ] Appeal flow (14-day window)

#### Day 41 (Sat)
- [ ] Audit log table
- [ ] Audit viewer (officer access)

#### Day 42 (Sun)
- [ ] Rest

**Week 6 Deliverable:**
- ✅ Complaints can be filed and routed
- ✅ AI Triage active (60-70% auto-resolved)
- ✅ Officer queue working
- ✅ Slashing matrix applied

---

### 🤝 Week 7: Franchise (Sub) (Days 43-49)

#### Day 43 (Mon)
- [ ] Franchise schema (Sub tier focus Phase 1)
- [ ] Sub franchise onboarding (manual for Phase 1)
- [ ] Sub franchise dashboard (per FRANCHISE-DASHBOARDS doc)

#### Day 44 (Tue)
- [ ] Inspector mobile-web app (basic)
- [ ] Photo upload with EXIF
- [ ] GPS validation
- [ ] Inspection checklist (HPS · GSM only Phase 1)

#### Day 45 (Wed)
- [ ] CRB physical verification flow (Phase 1: optional · Phase 2: mandatory)
- [ ] Master approval queue
- [ ] AI risk score on each application

#### Day 46 (Thu)
- [ ] Internal 5-way split display (Owner · Sales · Support · Office · Tax)
- [ ] Salary disbursement tracking
- [ ] SLA monitoring (7-day disburse)

#### Day 47 (Fri)
- [ ] Sub leaderboard (per Master dashboard spec)
- [ ] Performance metrics

#### Day 48 (Sat)
- [ ] Bug fixes

#### Day 49 (Sun)
- [ ] Rest

**Week 7 Deliverable:**
- ✅ Sub Franchise model live
- ✅ Inspector app working
- ✅ Master approval queue
- ✅ Revenue routing visible

---

### 🎓 Week 8: OBS + ELS Industries (Days 50-56)

#### Day 50-52 (Mon-Wed)
- [ ] OBS industry (Online Business School)
- [ ] Course creator flow
- [ ] Course browse · enroll · access
- [ ] Pre-recorded course player

#### Day 53-55 (Thu-Sat)
- [ ] ELS industry (Local Services · home cleaning · plumber · etc.)
- [ ] Service provider onboarding
- [ ] Customer booking
- [ ] On-demand vs scheduled

#### Day 56 (Sun)
- [ ] Rest

**Week 8 Deliverable:**
- ✅ 4 industries live end-to-end
- ✅ HPS · GSM · OBS · ELS all working
- ✅ Cross-industry user experience consistent

---

### 🎛️ Week 9: Master Admin + Polish (Days 57-63)

#### Day 57 (Mon)
- [ ] Master Admin Panel skeleton (per spec)
- [ ] Home dashboard with KPI tiles
- [ ] AI Top 5 Briefing (mock data Phase 1)

#### Day 58 (Tue)
- [ ] PSS module panel
- [ ] CRB module panel
- [ ] DMO module panel

#### Day 59 (Wed)
- [ ] Kill switches (region only · industry only · Phase 1)
- [ ] Audit trail viewer
- [ ] Compliance dashboard

#### Day 60 (Thu) ⭐ DAY 60 MILESTONE
- [ ] AI Founder Co-Pilot beta (read-only NL queries)
- [ ] Founder daily briefing email
- [ ] **MVP FEATURE COMPLETE**

#### Day 61 (Fri)
- [ ] Final bug bash
- [ ] Performance audit (target: API p95 <500ms · page paint <1.5s)
- [ ] Security audit (OWASP top 10)

#### Day 62 (Sat)
- [ ] Load testing (k6 · simulate 1,000 concurrent users)
- [ ] Fix bottlenecks

#### Day 63 (Sun)
- [ ] Rest before UAT

**Week 9 Deliverable:**
- ✅ Master Admin Panel basic working
- ✅ Founder can monitor everything
- ✅ All MVP features stable
- ✅ Performance + security ready

---

### 🚀 Week 10: UAT + Soft Launch (Days 64-70)

#### Day 64-67 (Mon-Thu) · UAT
- [ ] 5 internal testers (founder + family + friends)
- [ ] Each tests: 1 PSS signup · 1 industry · 1 transaction
- [ ] Bug list collected
- [ ] Critical bugs fixed

#### Day 68 (Fri)
- [ ] Production deployment (DigitalOcean → AWS for Phase 2)
- [ ] Monitoring setup (Sentry · LogRocket · DataDog)
- [ ] Backup setup (daily MongoDB backups)
- [ ] Disaster recovery plan tested

#### Day 69 (Sat)
- [ ] **SOFT LAUNCH**
- [ ] 50 pilot users invited (from waitlist)
- [ ] First 5 onboarded manually with founder
- [ ] Real-time monitoring + support

#### Day 70 (Sun)
- [ ] First-day metrics review
- [ ] Initial user feedback collection
- [ ] Plan Week 11+ based on real usage

**Week 10 Deliverable:**
- ✅ Production-ready EHB MVP
- ✅ 50 pilot users onboarded
- ✅ First real transactions
- ✅ Real-time support active

---

## 📊 Daily Standup Template

For founder + CTO + dev to review each morning (15 min):

```
1. Yesterday's accomplishments:
   - [Specific tasks completed]
   - [Blockers resolved]

2. Today's plan:
   - [Top 3 priorities]
   - [Dependencies]

3. Blockers:
   - [Tech blockers]
   - [Need founder input on:]
   - [Need partner/vendor input on:]

4. Risk flags:
   - [Schedule slip risk]
   - [Quality concern]
   - [Resource issue]
```

---

## 🎯 Definition of Done (Per Sprint)

A feature is "done" when:
- ✅ Code merged to main branch
- ✅ Unit tests written (80% coverage)
- ✅ Integration test passing
- ✅ Swagger doc updated
- ✅ Mobile-responsive verified
- ✅ Bilingual (Urdu + English) tested
- ✅ Accessibility check (WCAG AA minimum Phase 1)
- ✅ Deployed to staging
- ✅ Founder QA'd and approved

---

## 💵 60-Day Budget Detail

| Item | Cost (USD) | Cost (PKR) |
|------|-----------:|-----------:|
| Senior Developer (60 days × $5K/mo) | $10,000 | PKR 2.8M |
| Junior Developer (optional · 60 days × $1.5K/mo) | $3,000 | PKR 840K |
| DigitalOcean (staging + prod) | $80 | PKR 22K |
| MongoDB Atlas (free → M10 paid) | $60 | PKR 17K |
| Claude API (Anthropic) | $300 | PKR 84K |
| AWS SES (email) | $20 | PKR 5.6K |
| Local PK SMS (Phase 1) | $50 | PKR 14K |
| Domain + SSL | $20 | PKR 5.6K |
| Sentry · LogRocket (monitoring) | $50 | PKR 14K |
| Tools (Figma · Notion · etc.) | $100 | PKR 28K |
| GitHub Enterprise (5 users) | $100 | PKR 28K |
| JazzCash sandbox · production | $0 (Phase 1) | PKR 0 |
| **TOTAL** | **$13,780** | **PKR 3.86M** |

---

## 🚨 Risk Mitigation

### Risk 1: Developer Delay
**Mitigation:** Hire 1 junior dev as backup. Pair programming.

### Risk 2: AI API Cost Overrun
**Mitigation:** Cap budget at $300 Phase 1. Aggressive caching.

### Risk 3: Performance Issues
**Mitigation:** Load testing in Week 9. AWS scaling Phase 2.

### Risk 4: User Adoption Slow
**Mitigation:** Customer discovery already validated. 50+ pilot waitlist.

### Risk 5: Regulatory Block
**Mitigation:** Phase 1 industries (HPS · GSM · OBS · ELS) are low-regulatory. No medical/legal Phase 1.

---

## ✅ Day-90 Success Metrics

| Metric | Target |
|--------|-------:|
| MVP launched | ✅ |
| Pilot users active | 50+ |
| Total signups | 200+ |
| Industries live | 4 |
| Transactions completed | 100+ |
| Revenue (PKR) | 500K+ |
| AI calls (total) | 10K+ |
| Bugs in production | <10 critical |
| Customer satisfaction | >4/5 |
| Founder weekly hours saved by AI | 20+ |

---

## 🎯 Bottom Line

**60 days · 1 developer + AI · 4 industries · 50+ pilot users · launch June 5 2026.**

Hand this document to your developer on Day 1. Track daily. Adjust as needed. Ship.

---

*EHB 60-Day Sprint Backlog · v1.0 · 2026-05-13*
*"Build less · launch sooner · iterate based on real users."*
