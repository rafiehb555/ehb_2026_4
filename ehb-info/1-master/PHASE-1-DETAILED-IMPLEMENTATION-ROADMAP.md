# PHASE 1 — DETAILED IMPLEMENTATION ROADMAP

**Document Version:** 1.0 (LOCKED)
**Date:** 2026-05-13
**Founder:** Muhammad Rafi
**Legal Entity:** EHB Technologies (SMC-Private) Limited · CUIN 0179621
**Scope:** 4 Pilot Industries × 9 Departments × 84 Days (12 Weeks)
**Goal:** Launch private beta with 100 real paying users by Day 84

---

## EXECUTIVE SUMMARY

This is the **day-by-day execution plan** that converts EHB documentation (28,000+ lines, 25 skills, 320 user stories, 38 industry catalog) into a **working pilot product** in 12 weeks.

**Phase 1 Pilot Industries (LOCKED):**

| # | Industry | Code | Why First |
|---|---|---|---|
| 1 | Education (HPS) | HPS | Highest social value · clear PSS/CRB need · school market is established |
| 2 | Marketplace (GSM) | GSM | Revenue from day 1 · seller listings · STL trust-building works visibly |
| 3 | Online School (OBS) | OBS | Digital-native · low CapEx · video-based · scales without geography |
| 4 | Local Services (ELS) | ELS | Riders/plumbers/electricians · franchise model proves itself · GPS proof |

**Departments active in Phase 1 (all 9, but pilot-scaled):**
PSS · CRB · JPS · DMO · Wallet · Franchise · AI · Admin Panel · Home Dashboard

**Team Size at Day 0 (target):**
1× CTO/Co-founder · 2× Senior FS Engineers (NestJS+Next.js) · 1× Mobile (React Native) · 1× UI/UX · 1× QA · 1× Founder (you, PM/PO) = **7 people**

**Budget Phase 1 (12 weeks):**
PKR 6,000,000 (~USD 21,500) — salaries 70% · infra 15% · tools 10% · legal+misc 5%
Bootstrap viable from founder's reserves; F&F round (PKR 10M) by Day 60.

---

## PRE-SPRINT (DAYS -14 to 0) — FOUNDATION SETUP

### Day -14 to -10: Legal + Hiring Push

**Day -14 (Wed):**
- ☐ Post CTO job (use `CTO-HIRING-PACKAGE.md`) on LinkedIn · Rozee · PSEB community · Plan9 alumni network
- ☐ Open SECP filing for SMC → Private Limited conversion (parallel track)
- ☐ Apply for PSEB registration (https://www.pseb.org.pk) — gives tax incentives
- ☐ File trademark "EHB" at IPO-Pakistan (https://ipo.gov.pk) — class 9, 35, 38, 42
- ☐ Open business bank account at HBL — Bahria Enclave branch (use CUIN 0179621)

**Day -13 to -10:**
- ☐ Screen CTO candidates · 10 phone interviews · 5 deep technical interviews
- ☐ Hire UI/UX designer first (lowest risk · fastest to start producing artifacts)
- ☐ Procure: 7× laptops (Dell XPS / MacBook Air M3) · 2× monitors for HQ
- ☐ Lease decision: K2 Tower Plaza office already secured (effective 27/04/2026)

### Day -9 to -5: Tool Stack + Cloud Setup

**Day -9:**
- ☐ AWS/Azure account opened · MFA enabled on root · CloudWatch billing alerts at PKR 50K
- ☐ Domain DNS: `ehb.app` (or `ehb.pk`) registered · Cloudflare front
- ☐ GitHub Org created: `ehb-tech` · 2FA required for all members · branch protection on `main`
- ☐ Notion or Linear workspace · sprint board template loaded
- ☐ Slack workspace: #general · #engineering · #design · #qa · #legal · #founder-cto-1on1

**Day -8 to -5:**
- ☐ MongoDB Atlas cluster M10 (production) + M0 (dev) · IP allowlist · backup daily
- ☐ Vercel project for Next.js frontend · CI/CD wired to GitHub `main`
- ☐ Render or Fly.io for NestJS backend · auto-deploy on `main` merge
- ☐ Sentry for error tracking · LogRocket for session replay · PostHog for product analytics
- ☐ JazzCash + Easypaisa merchant accounts initiated (KYC takes 7-14 days)
- ☐ HBL merchant account for card payments (Visa/Master) · 2% MDR negotiated

### Day -4 to 0: Team Onboarding + Kickoff

**Day -4 (Mon):**
- ☐ CTO Day 1 — orientation: read `00-START-HERE-FOUNDER.md`, `EHB-COMPLETE-AUDIT-2026-05-13.md`, full `ehb-info` folder
- ☐ CTO + Founder agree on team structure · titles · equity grants (sign letters Day -2)

**Day -3:**
- ☐ All 7 team members onboarded · laptops + accounts ready · first all-hands

**Day -2:**
- ☐ Sprint 0 kickoff meeting (2 hours) — walkthrough of:
  - LEGAL-ENTITY-CANONICAL.md
  - INDUSTRY-DEPARTMENT-INTEGRATION-MATRIX.md
  - USER-STORIES-COMPLETE-LIBRARY.md (focus on Phase 1: HPS · GSM · OBS · ELS sections)
  - 60-DAY-SPRINT-BACKLOG.md
- ☐ Definition of Done agreed: unit tests · code review (2 approvers) · QA pass · staging deploy

**Day -1:**
- ☐ Repos created: `ehb-backend`, `ehb-frontend`, `ehb-mobile`, `ehb-admin`, `ehb-shared-types`
- ☐ Boilerplates committed: NestJS scaffold · Next.js 14 App Router · React Native (Expo) · Mongoose models
- ☐ ESLint + Prettier + Husky + Commitlint configured

**Day 0 (Mon, Sprint 1 starts tomorrow):**
- ☐ Final founder sign-off on Sprint 1 backlog (locked next 14 days)
- ☐ First retro template ready · daily standup time set (9:30 AM PKT, 15 minutes max)

---

## SPRINT 1 (DAYS 1–14) — IDENTITY + WALLET + ADMIN SHELL

**Sprint Goal:** Any user can sign up · complete PSS L1 KYC · see wallet with PKR 0 balance · admin can view user list.

### Week 1 (Days 1–7)

**Day 1 (Mon):**
- Backend: User schema (Mongoose) · auth module (JWT + refresh tokens) · OTP service (Twilio/local SMS gateway)
- Frontend: Login + Signup screens (MS Fluent theme for public pages)
- Mobile: React Native shell · login screen parity
- Admin: Next.js admin app scaffold · login wall
- QA: Test plan v1 written for auth flows

**Day 2 (Tue):**
- Backend: CNIC validation endpoint (mock NADRA stub) · phone OTP send/verify
- Frontend: Phone OTP screen · CNIC input screen
- Mobile: Same screens
- Admin: User table — basic list view
- Design: PSS L1-L10 visual badge system finalized (10 colors locked)

**Day 3 (Wed):**
- Backend: Liveness check API (stub for now — accept any selfie) · S3 upload presigned URL
- Frontend: Selfie capture screen (webcam) · upload UX
- Mobile: Camera selfie capture (Expo Camera)
- Admin: User detail page · KYC artifacts viewer
- AI: First AI integration — Selfie quality check via Haiku vision API (blur · lighting · single face)

**Day 4 (Thu):**
- Backend: PSS scoring engine v1 (rule-based) · PSS level computation
- Frontend: PSS dashboard widget (badge + next-level CTA)
- Mobile: PSS widget on Home Dashboard
- Admin: PSS override panel (for DMO officers)
- QA: PSS L1 end-to-end test passes

**Day 5 (Fri):**
- Backend: Wallet schema · balance API · transaction log (immutable)
- Frontend: Wallet screen (balance · empty state · transactions list)
- Mobile: Wallet screen parity
- Admin: Wallet view per user · manual credit/debit (audit-logged)
- Demo: Internal Friday demo · founder reviews · feedback captured

**Day 6 (Sat):**
- Bug fixes from demo · half-day · team rest

**Day 7 (Sun):**
- OFF

### Week 2 (Days 8–14)

**Day 8 (Mon):**
- Backend: JazzCash deposit integration (sandbox) · Easypaisa parallel
- Frontend: Top-up flow · payment method selector
- Mobile: Top-up parity
- Admin: Reconciliation report (deposits vs. confirmed)

**Day 9 (Tue):**
- Backend: Withdrawal request endpoint · pending queue · DMO approval gate
- Frontend: Withdraw form · pending state
- Mobile: Same
- Admin: Withdrawal approval queue (DMO Officer Tier 1 view)

**Day 10 (Wed):**
- Backend: Home Dashboard API (per-user provided + consumed services placeholder)
- Frontend: Home Dashboard skeleton (universal layout · profile button top-right · big icons)
- Mobile: Home Dashboard parity (the most important screen — design quality matters)
- Accessibility audit: icons + Urdu labels + voice button stub

**Day 11 (Thu):**
- Backend: Notification service (in-app · SMS · email · push) · template engine
- Frontend: Notification center
- Mobile: Push notification setup (FCM/APNs)
- Admin: Notification broadcast tool

**Day 12 (Fri):**
- Backend: Audit log middleware on every state-changing endpoint
- Admin: Audit log viewer (filter by user · date · action)
- QA: Penetration test pass 1 (OWASP top 10 spot-check)
- Demo: Sprint 1 review · founder demo · stakeholders (advisors) invited

**Day 13 (Sat):**
- Sprint retro · velocity calculated · Sprint 2 backlog refined
- Bug bash · production deploy to staging URL

**Day 14 (Sun):**
- OFF

**Sprint 1 Exit Criteria:**
- ✅ 50 internal test users completed PSS L1 KYC
- ✅ Wallet top-up works in JazzCash sandbox
- ✅ Admin can see all users + audit log
- ✅ Home Dashboard renders for any signed-in user
- ✅ 0 critical bugs · ≤5 major bugs

---

## SPRINT 2 (DAYS 15–28) — CRB + JPS + DMO + FRANCHISE

**Sprint Goal:** Seller can register · upload credentials · pass CRB L1 · franchise officer can verify · DMO complaint queue live.

### Week 3 (Days 15–21)

**Day 15 (Mon):**
- Backend: CRB module · Capability scoring · Refill schedule · Background check pipeline
- Frontend: Seller signup wizard (Step 1: business type · Step 2: documents · Step 3: services)
- Mobile: Same wizard
- Admin: CRB officer queue

**Day 16 (Tue):**
- Backend: Document OCR via AWS Textract (CNIC · business license · academic certs)
- Frontend: Document upload with auto-OCR preview
- AI: AI validates OCR output against regulator database stubs (HEC · PMDC · PSQCA · ICAP)
- Admin: OCR review panel

**Day 17 (Wed):**
- Backend: Industry registry (configuration-driven · loaded from MongoDB)
- Frontend: Industry picker (38 industries · Phase 1 highlighted)
- Mobile: Same
- DevOps: Industry config can be hot-reloaded without code deploy

**Day 18 (Thu):**
- Backend: JPS module · job posting schema · application schema · salary computation
- Frontend: Post a job form (basic)
- Frontend: Apply to job flow
- Admin: Jobs moderation queue

**Day 19 (Fri):**
- Backend: AI matching engine v1 (STL > Skills > CRB > Experience > Location)
- Frontend: AI Match Suggestions widget on Home Dashboard
- Demo: Sprint 2 mid-demo

**Day 20 (Sat):**
- Bug fixes

**Day 21 (Sun):**
- OFF

### Week 4 (Days 22–28)

**Day 22 (Mon):**
- Backend: DMO module · 7-tier escalation queue · complaint schema
- Frontend: File a complaint form (any user)
- Mobile: Same
- Admin: DMO Tier 1 officer dashboard

**Day 23 (Tue):**
- Backend: Slashing matrix engine (rule-driven · configurable per industry)
- Backend: STL recompute trigger on slash
- Admin: DMO Tier 2-7 dashboards (different views per role)

**Day 24 (Wed):**
- Backend: Franchise module · Sub L1 onboarding · revenue split engine
- Backend: HQ 50% / Sub 20% / Master 10% / Agent 10% / Reserve 10% LOCKED
- Frontend: Franchise application form (public)
- Admin: Franchise approval queue

**Day 25 (Thu):**
- Backend: Sub internal split (Owner 40% / Sales 25% / Support 15% / Office 10% / Tax 10%)
- Frontend: Franchise dashboard (Sub L1 view)
- Mobile: Franchise app (separate from buyer/seller experience)
- Admin: Country dashboard view

**Day 26 (Fri):**
- Backend: Physical verification routing (franchise hierarchy → field agent assignment)
- Mobile: Field agent GPS check-in for verification
- AI: AI scans uploaded proof photos for tampering · EXIF check · reverse image search
- Demo: Sprint 2 review

**Day 27 (Sat):**
- Sprint 2 retro · Sprint 3 backlog locked

**Day 28 (Sun):**
- OFF

**Sprint 2 Exit Criteria:**
- ✅ 20 sellers onboarded across 4 industries (5 each)
- ✅ 3 Sub Franchises approved (1 each for Islamabad · Lahore · Karachi)
- ✅ DMO can receive · escalate · resolve a complaint
- ✅ JPS shows AI-matched jobs to 50 candidates

---

## SPRINT 3 (DAYS 29–42) — HPS (EDUCATION) VERTICAL

**Sprint Goal:** A school can list itself · parent can enroll a child · teacher can sign up · HPS certifications work · pay tuition via wallet.

### Week 5 (Days 29–35)

**Day 29 (Mon):**
- Backend: School schema · Teacher schema · Student schema · Class schema
- Frontend: School registration wizard (HPS-specific)
- Admin: School verification queue (special HEC/EDU regulator check)

**Day 30 (Tue):**
- Backend: Teacher application + HEC verification stub (real API integration if available)
- AI: AI scans uploaded teacher credentials · cross-checks against HEC degree DB (mock)
- Frontend: Teacher profile page
- Mobile: Teacher signup flow

**Day 31 (Wed):**
- Backend: Course catalog · curriculum tagging · grade levels
- Frontend: Browse schools page · filters (location · STL · fees · grades)
- Mobile: Same with map view

**Day 32 (Thu):**
- Backend: Enrollment flow · parent-child linking · sibling discounts
- Frontend: Enroll my child form (parent flow)
- Mobile: Same

**Day 33 (Fri):**
- Backend: Tuition fee scheduling · monthly invoicing · auto-wallet debit
- Frontend: Parent fee dashboard · payment history
- Demo: Mid-sprint demo with mock school owner

**Day 34 (Sat):**
- Bug fixes · UI polish

**Day 35 (Sun):**
- OFF

### Week 6 (Days 36–42)

**Day 36 (Mon):**
- Backend: Attendance API · class schedule · timetable
- Frontend: Teacher attendance marker
- Mobile: Teacher mobile attendance (offline-first · syncs when online)

**Day 37 (Tue):**
- Backend: Report card generator (per-subject · per-term)
- Frontend: Parent report card view · download PDF
- AI: AI Tutor module integration — student asks question · gets explanation in Urdu/English

**Day 38 (Wed):**
- Backend: HPS Certifications module · exam generation per industry
- AI: AI auto-generates 50-question exam from curriculum · MCQ format
- Frontend: Take exam screen (timed · proctored via webcam)
- AI: AI proctor watches for cheating signals · flags for human review

**Day 39 (Thu):**
- Backend: Certificate issuance with QR + blockchain hash (BSC testnet)
- Frontend: My Certificates page · share to LinkedIn
- Admin: Certificate fraud detection panel

**Day 40 (Fri):**
- E2E test: Full HPS journey — parent signs up · finds school · enrolls child · pays · child takes exam · gets certificate
- Demo: Sprint 3 review · invite 3 real school owners as observers

**Day 41 (Sat):**
- Retro · bug fixes

**Day 42 (Sun):**
- OFF

**Sprint 3 Exit Criteria:**
- ✅ 5 real schools listed (target: actual Islamabad/Rawalpindi schools)
- ✅ 15 real teachers signed up with HPS verification
- ✅ 50 real parents enrolled at least 1 child
- ✅ 10 certificates issued with valid blockchain hash

---

## SPRINT 4 (DAYS 43–56) — GSM + OBS + ELS VERTICALS (PARALLEL)

**Sprint Goal:** GSM marketplace live · OBS online classes streaming · ELS service providers can be booked with GPS proof.

### Week 7 (Days 43–49) — GSM Focus

**Day 43 (Mon):**
- Backend: GSM product schema · category tree · inventory · multi-image upload
- Frontend: Seller dashboard — add product · manage stock
- Mobile: Same

**Day 44 (Tue):**
- Backend: Buyer cart · checkout · shipping address · payment
- Frontend: Marketplace homepage · category browse · search
- AI: AI Search ranks by STL > price > reviews > distance

**Day 45 (Wed):**
- Backend: Order lifecycle (placed → confirmed → shipped → delivered → reviewed)
- Frontend: Order tracking page
- Mobile: Order timeline with delivery agent GPS (when ELS integration ready Day 50)

**Day 46 (Thu):**
- Backend: Review + rating system · feeds back into STL
- AI: AI detects fake reviews · sentiment + pattern analysis
- Frontend: Review submission flow

**Day 47 (Fri):**
- Backend: Refund + return module · DMO routing for disputes
- Demo: Sprint mid-demo · GSM live with 5 real sellers

**Day 48 (Sat):**
- Bug fixes

**Day 49 (Sun):**
- OFF

### Week 8 (Days 50–56) — OBS + ELS Focus

**Day 50 (Mon):**
- Backend (OBS): Live class schema · Zoom/Agora SDK integration · class booking
- Frontend (OBS): Tutor browse · book a class · video joins
- Mobile (OBS): In-app video join · whiteboard view

**Day 51 (Tue):**
- Backend (OBS): Recorded course library · video upload pipeline · DRM stub
- AI (OBS): AI auto-transcribes videos in Urdu/English · auto-generates quizzes
- Frontend (OBS): Course browse · purchase · watch

**Day 52 (Wed):**
- Backend (ELS): Service provider profile · service catalog · pricing
- Backend (ELS): Job request flow · provider matching (nearest first · STL-weighted)
- Frontend (ELS): Request a service form · provider list
- Mobile (ELS): Critical UX — big buttons · voice request option · low-literacy friendly

**Day 53 (Thu):**
- Backend (ELS): GPS check-in/check-out for provider arriving at customer location
- Mobile (ELS): Provider app — accept job · navigate · check-in · upload completion photo
- AI: AI verifies completion photo matches the service category

**Day 54 (Fri):**
- E2E tests across all 4 industries
- Demo: Sprint 4 review · all 4 verticals running
- Founder + advisors test on real phones

**Day 55 (Sat):**
- Bug fixes · UI polish

**Day 56 (Sun):**
- OFF

**Sprint 4 Exit Criteria:**
- ✅ GSM: 30 products listed · 10 orders completed
- ✅ OBS: 10 tutors · 5 live classes per week · 30 students
- ✅ ELS: 20 service providers · 50 service requests fulfilled with GPS proof

---

## SPRINT 5 (DAYS 57–70) — POLISH · AI FLAGSHIPS · FRAUD HARDENING

**Sprint Goal:** All 6 AI Flagship modules integrated · Fraud Detector live · Subscription tiers L0-L10 enforced · ready for paid beta.

### Week 9 (Days 57–63)

**Day 57 (Mon):**
- AI Flagship 1: **AI Lawyer** — answers legal queries · drafts agreements (NDA · employment · service)
- Frontend: AI Lawyer chat interface · template library
- Subscription gate: L3+ required

**Day 58 (Tue):**
- AI Flagship 2: **AI Diagnosis** — symptom checker (NOT medical advice · referral to doctor)
- Frontend: Symptom input flow · disclaimer · referral to verified WMS providers (when ready Phase 2)
- Subscription gate: L4+

**Day 59 (Wed):**
- AI Flagship 3: **AI Resume Builder** — generates ATS-friendly resume from JPS profile
- Frontend: Resume preview · template selector · download PDF/DOCX
- Subscription gate: L2+

**Day 60 (Thu):**
- AI Flagship 4: **AI Tutor** — homework helper · subject-specific · OBS integration
- Already partially built Day 37 · finalize subscription tiering
- Subscription gate: L1+ (free L0 gets 5 questions/day)

**Day 61 (Fri):**
- AI Flagship 5: **AI Business Advisor** — sales analytics · pricing suggestions · marketing tips for sellers
- Frontend: Seller dashboard analytics tab
- Subscription gate: L5+

**Day 62 (Sat):**
- AI Flagship 6: **AI Fraud Detector** — runs continuously on all transactions · escalates to DMO
- Backend: Anomaly detection model · pattern library
- Admin: Fraud alerts dashboard

**Day 63 (Sun):**
- OFF

### Week 10 (Days 64–70)

**Day 64 (Mon):**
- Backend: Subscription engine · L0-L10 tier enforcement · auto-renewal · wallet integration
- Frontend: Upgrade subscription flow · pricing page

**Day 65 (Tue):**
- Backend: 3 AI Modes (Assistant · Agent · Robot) tier-locked
- Frontend: Mode switcher in AI panel

**Day 66 (Wed):**
- Hardening: Rate limiting · DDoS protection · WAF rules
- Security: External pentest by hired contractor

**Day 67 (Thu):**
- Performance: Database indexes audit · slow query log review · caching layer (Redis)
- Frontend: Bundle size audit · Lighthouse scores ≥90 mobile · ≥95 desktop

**Day 68 (Fri):**
- Accessibility audit: Screen reader test · Urdu RTL test · voice commands working
- Founder UX walkthrough · "as if I'm an illiterate user from village"

**Day 69 (Sat):**
- Bug bash · all-hands · prizes for most bugs found

**Day 70 (Sun):**
- OFF

**Sprint 5 Exit Criteria:**
- ✅ All 6 AI Flagships live and tier-gated
- ✅ Fraud Detector caught at least 3 staged fraud attempts in testing
- ✅ Pentest report shows 0 critical · ≤2 high severity findings
- ✅ All Lighthouse + accessibility scores meet thresholds

---

## SPRINT 6 (DAYS 71–84) — PRIVATE BETA LAUNCH · 100 REAL USERS

**Sprint Goal:** 100 real paying users across 4 industries · gather metrics · iterate.

### Week 11 (Days 71–77)

**Day 71 (Mon):**
- Marketing: Founder records personal launch video (Urdu) · posts on YouTube + LinkedIn
- Community: Soft launch in Plan9 alumni group · LUMS startup group · NIC Islamabad
- Customer Discovery list: 30 pre-interviewed prospects invited first

**Day 72 (Tue):**
- Onboarding hand-holding: Founder + CTO personally onboard first 10 sellers via Zoom
- Support: WhatsApp Business line live (+92 346 4385703 dedicated)

**Day 73 (Wed):**
- Press: Reach out to ProPakistani · TechJuice · Pakistan Today tech section
- Influencer: Identify 5 niche tech YouTubers · offer free L5 subscription for review

**Day 74 (Thu):**
- Franchise launch: 3 Sub Franchise owners begin local outreach in Islamabad · Lahore · Karachi
- Each Sub commits to onboarding 20 sellers in 14 days

**Day 75 (Fri):**
- Public dashboard live: Real-time stats on https://ehb.app/stats (transparency builds trust)
- First weekly newsletter to all signed-up users

**Day 76 (Sat):**
- War room: Founder + CTO + Support · 9 AM to 6 PM · respond to every user issue within 1 hour

**Day 77 (Sun):**
- OFF (rotational on-call only)

### Week 12 (Days 78–84)

**Day 78 (Mon):**
- Metric review: Are we on track for 100 users by Day 84?
- If behind: Activate paid social ads (PKR 200K budget · Facebook + Instagram + TikTok)
- If ahead: Begin Phase 2 industry selection planning

**Day 79 (Tue):**
- Investor outreach: With real metrics (DAU · MAU · GMV · NPS) start Seed deck updates
- Use `INVESTOR-PITCH-PACKAGE.md` · plug in actual numbers · send to 5 angels first

**Day 80 (Wed):**
- Customer interviews: Founder personally interviews 10 active users for 30 min each
- Pain points · feature requests · would-you-pay-more questions

**Day 81 (Thu):**
- Phase 2 planning: Which 4 industries next? Likely WMS (Health) · LAW (Legal) · TPS (Travel) · AGR (Agriculture)
- Pre-Sprint -14 to 0 plan template applied for Phase 2

**Day 82 (Fri):**
- Phase 1 retrospective: Whole team · 3-hour deep retro
- What worked · what didn't · what to lock as standard · what to throw away

**Day 83 (Sat):**
- Sprint 6 demo + Phase 1 closing celebration
- Investors · advisors · first 100 users invited (virtual or hybrid)

**Day 84 (Sun):**
- Founder writes Phase 1 closing letter to all stakeholders · posts on company blog
- OFF for team · they earned it

**Sprint 6 Exit Criteria:**
- ✅ 100+ real paying users (paid at least PKR 100 for something)
- ✅ ≥30 DAU · ≥60 WAU · ≥80 MAU
- ✅ GMV ≥ PKR 500,000 across all 4 verticals
- ✅ NPS ≥ +30 (good · not yet great)
- ✅ ≥5 testimonial videos captured
- ✅ Seed deck v2 with real numbers ready to ship

---

## DAILY STANDUP TEMPLATE (15 MIN MAX · 9:30 AM PKT)

Each person answers exactly 3 questions in 90 seconds:
1. What I shipped yesterday (mention PR # if applicable)
2. What I'm shipping today
3. What's blocked (someone in this room must own unblocking before EOD)

Founder/CTO role: Listen · do NOT problem-solve in standup · take notes · follow up in #blocked channel.

---

## WEEKLY REVIEW TEMPLATE (FRIDAY 4 PM · 60 MIN)

1. **Sprint progress** (15 min): burndown chart · what's behind · who needs help
2. **Demo** (20 min): every dev demos 1 feature shipped this week (3-min cap each)
3. **Metrics review** (10 min): users · errors · costs · NPS
4. **Founder asks** (10 min): non-tech founder asks questions about anything · CTO translates if needed
5. **Next week lock** (5 min): no changes after Friday unless P0

---

## RISK REGISTER

| # | Risk | Probability | Impact | Mitigation |
|---|---|---|---|---|
| 1 | CTO hire delayed past Day -4 | M | Critical | Parallel screen 20 candidates · backup offer ready |
| 2 | NADRA/HEC APIs unavailable | H | High | Mock-first dev · real integration in Sprint 5 buffer |
| 3 | JazzCash KYC delay > 14 days | M | High | Apply Day -14 · backup Easypaisa + HBL card-only |
| 4 | Team member quits mid-sprint | M | Medium | Equity vesting (1 yr cliff) · culture · cross-training |
| 5 | Founder runs out of cash | L | Critical | F&F round prepped Day 30 · runway tracked weekly |
| 6 | Regulatory action (FBR · PSEB · SBP) | L | High | Lawyer on retainer · proactive compliance · LEGAL skill |
| 7 | Critical security breach | L | Critical | Pentest Sprint 5 · bug bounty post-launch · SOC2 by Phase 2 |
| 8 | Phase 1 misses 100 user goal | M | Medium | Sub Franchise activation Day 74 is the backup engine |
| 9 | AI hallucination causing user harm | M | High | Disclaimers · human-in-loop for L7+ decisions · DMO escalation |
| 10 | Founder burnout | M | Critical | Sunday OFF enforced · weekly 1-on-1 with co-founder/advisor |

---

## SUCCESS METRICS — PHASE 1 SCORECARD

| Metric | Target Day 84 | How Measured |
|---|---|---|
| Real Paying Users | ≥100 | Wallet has ≥PKR 100 spent |
| Daily Active Users | ≥30 | Mixpanel/PostHog |
| Monthly Active Users | ≥80 | Mixpanel/PostHog |
| GMV | ≥PKR 500,000 | Backend transactions table |
| Industries with traction | 4/4 | ≥10 paying users per industry |
| Sub Franchises onboarded | ≥3 | Franchise admin panel |
| Sellers verified (CRB L1+) | ≥50 | CRB DB |
| Schools listed (HPS) | ≥5 | School DB |
| Certificates issued | ≥30 | Blockchain hash log |
| AI Subscription paid (L1+) | ≥20 users | Subscriptions DB |
| DMO complaints resolved < 72h | ≥80% | DMO SLA dashboard |
| Net Promoter Score | ≥+30 | In-app NPS survey at Day 60 |
| Uptime | ≥99.5% | Status page · PagerDuty |
| Critical bugs at Day 84 | 0 | Sentry filtered "critical" |
| Pentest critical findings | 0 | External pentest report |

---

## BUDGET BREAKDOWN — PHASE 1 (12 WEEKS · PKR 6M)

| Category | PKR | % |
|---|---|---|
| Salaries (7 people × 3 months) | 4,200,000 | 70% |
| Cloud infra (AWS + Mongo + CDN) | 600,000 | 10% |
| Tools (GitHub + Linear + Slack + Sentry) | 300,000 | 5% |
| Legal (SECP + IPO + lawyer retainer) | 250,000 | 4% |
| Marketing (ads + influencer + content) | 350,000 | 6% |
| Office (utilities + supplies) | 200,000 | 3% |
| Misc / contingency | 100,000 | 2% |
| **Total** | **6,000,000** | **100%** |

**Salary breakdown (per month):**
- CTO/Co-founder: PKR 300K + equity 5%
- 2× Senior FS Engineers: PKR 200K each
- 1× Mobile Engineer: PKR 180K
- 1× UI/UX Designer: PKR 150K
- 1× QA Engineer: PKR 120K
- Founder: PKR 250K (minimum sustainable)

**Total monthly salaries: PKR 1,400,000 · 3 months = PKR 4,200,000**

---

## EXIT TO PHASE 2 — DECISION GATE

At Day 84, founder + CTO + advisor board reviews scorecard:

**GO to Phase 2 if:**
- Real Paying Users ≥80 (80% of goal)
- GMV ≥ PKR 400K (80% of goal)
- ≥3 of 4 industries showing traction
- Team morale ≥7/10 (anonymous survey)
- Seed round in active conversations

**PIVOT/PAUSE if:**
- Users <50 · GMV <PKR 200K · 2+ industries dead
- → Run 2-week diagnostic sprint · refocus on best industry · pivot Phase 2 scope

**SHUTDOWN if:**
- Users <20 · no monetization · team losing faith
- → Founder makes hard call with co-founder + advisors · returns remaining funds

---

## OWNER ACCOUNTABILITY

| Workstream | Owner | Backup |
|---|---|---|
| Backend + DB | CTO | Sr FS Engineer 1 |
| Frontend Web | Sr FS Engineer 2 | CTO |
| Mobile (RN) | Mobile Engineer | Sr FS Engineer 1 |
| Admin Panel | Sr FS Engineer 1 | CTO |
| UI/UX · Design System | Designer | CTO |
| QA · Test Strategy | QA Engineer | CTO |
| Product · Backlog · Roadmap | Founder | CTO |
| Hiring · Legal · Finance · Investors | Founder | Advisor (TBD) |
| Customer Support · Discovery | Founder | Sub Franchise Owners |
| AI Integrations | CTO + Founder (vision) | Sr FS Engineer 2 |
| DevOps · Security · Infra | CTO | Sr FS Engineer 1 |

---

## NEXT IMMEDIATE ACTIONS (DAY -14 = TODAY +1 IF YOU START TOMORROW)

1. **Post CTO job today** (use CTO-HIRING-PACKAGE.md verbatim)
2. **File SECP conversion paperwork** (SMC → Pvt Ltd) — lawyer can prep in 3 days
3. **Apply PSEB registration** — costs PKR 5,000 · gives tax break
4. **Set up business bank account** at HBL Bahria Enclave with CUIN 0179621
5. **Initiate JazzCash + Easypaisa KYC** — these are the longest-pole items
6. **Reach out to 5 designer candidates** (lowest-risk · fastest-to-ship hire)
7. **Open AWS + GitHub Org accounts** today — costs nothing
8. **Schedule advisor outreach** — find 2 advisors (1 tech · 1 business) — equity 0.5% each

---

**DOCUMENT STATUS:** Phase 1 Detailed Implementation Roadmap COMPLETE · Locked · v1.0
**OWNER:** Muhammad Rafi (founder) · Co-owner: CTO (when hired)
**NEXT REVIEW:** Day 14 (end of Sprint 1) · then weekly Friday 4 PM
**CHANGE CONTROL:** Any change to this roadmap requires founder + CTO sign-off in writing
