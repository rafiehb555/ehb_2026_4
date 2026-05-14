# EHB USER FLOW MAPS — COMPLETE VISUAL LIBRARY

**Document Version:** 1.0 (LOCKED)
**Date:** 2026-05-13
**Founder:** Muhammad Rafi
**Purpose:** Single source of truth for ALL user journey diagrams across EHB platform
**Format:** Mermaid (renders in GitHub · Notion · VS Code) + ASCII fallback

---

## INDEX

1. [Universal Onboarding Flow](#1-universal-onboarding-flow)
2. [PSS Verification Flow (L0 → L10)](#2-pss-verification-flow)
3. [CRB Verification Flow](#3-crb-verification-flow)
4. [JPS Hiring Flow](#4-jps-hiring-flow)
5. [DMO Complaint Escalation Flow](#5-dmo-complaint-escalation-flow)
6. [Wallet Top-Up + Withdrawal Flow](#6-wallet-flow)
7. [Franchise Revenue Split Flow](#7-franchise-revenue-flow)
8. [AI Subscription Tier Flow](#8-ai-subscription-flow)
9. [Seller Onboarding Flow (GSM)](#9-seller-onboarding-gsm)
10. [Buyer Purchase Flow (GSM)](#10-buyer-purchase-flow)
11. [School Onboarding Flow (HPS)](#11-school-onboarding-hps)
12. [Parent Enrollment Flow (HPS)](#12-parent-enrollment-hps)
13. [Tutor Booking Flow (OBS)](#13-tutor-booking-obs)
14. [Local Service Booking Flow (ELS)](#14-local-service-booking-els)
15. [Certificate Issuance Flow](#15-certificate-issuance)
16. [Franchise Application Flow](#16-franchise-application)
17. [AI Flagship Module Flow](#17-ai-flagship-flow)
18. [Fraud Detection Flow](#18-fraud-detection-flow)
19. [Admin Panel Decision Flow](#19-admin-panel-flow)
20. [Universal System Architecture](#20-system-architecture)

---

## 1. UNIVERSAL ONBOARDING FLOW

Every new EHB user — regardless of role — passes through this universal entry funnel.

```mermaid
flowchart TD
    A[User opens EHB app/web] --> B{Has account?}
    B -->|No| C[Signup: Phone + OTP]
    B -->|Yes| D[Login: Phone + OTP/Password]
    C --> E[CNIC entry + NADRA validation]
    E --> F[Selfie + Liveness check]
    F --> G[AI Quality Check<br/>blur · lighting · face]
    G -->|Pass| H[PSS L1 Achieved<br/>Green Badge]
    G -->|Fail| F
    H --> I[Home Dashboard<br/>Universal Layout]
    D --> I
    I --> J{User Intent?}
    J -->|Buy services| K[Browse Marketplace]
    J -->|Sell services| L[Seller Onboarding<br/>→ CRB Flow]
    J -->|Get hired| M[JPS Profile Build]
    J -->|File complaint| N[DMO Complaint Form]
    J -->|Apply franchise| O[Franchise Application]
    J -->|Use AI tools| P[AI Marketplace<br/>L0 Free Tier]
```

**ASCII Fallback:**
```
[Open App] → [Signup/Login] → [Phone OTP] → [CNIC + NADRA]
    → [Selfie + AI Liveness] → [PSS L1 Badge]
    → [Home Dashboard] → [User Picks Intent]
        ├─ Buy → Marketplace
        ├─ Sell → CRB Verification
        ├─ Get Hired → JPS Profile
        ├─ Complaint → DMO Form
        ├─ Franchise → Application
        └─ AI Tools → AI Marketplace
```

**STL/PSS Gates:**
- Buy services: PSS L1 minimum (free)
- Sell services: PSS L3 + CRB L1 required
- Franchise application: PSS L5 + CRB L3 + AML clearance

---

## 2. PSS VERIFICATION FLOW (L0 → L10)

Personal Security Score — identity trust ladder.

```mermaid
flowchart LR
    L0[L0 Anonymous<br/>Guest] --> L1[L1 Phone+OTP<br/>Basic]
    L1 --> L2[L2 CNIC+NADRA<br/>Identity]
    L2 --> L3[L3 Selfie+Liveness<br/>Live Person]
    L3 --> L4[L4 Address+Utility Bill<br/>Geo-verified]
    L4 --> L5[L5 Video KYC<br/>15-min call]
    L5 --> L6[L6 Reference Checks<br/>2 verified contacts]
    L6 --> L7[L7 Background Check<br/>Criminal record clear]
    L7 --> L8[L8 KYB<br/>Business verification]
    L8 --> L9[L9 AML Full Audit<br/>Bank statements]
    L9 --> L10[L10 Trusted Network<br/>Founder/Officer tier]

    style L0 fill:#9E9E9E
    style L1 fill:#FF9800
    style L2 fill:#FFC107
    style L3 fill:#FFEB3B
    style L4 fill:#CDDC39
    style L5 fill:#8BC34A
    style L6 fill:#4CAF50
    style L7 fill:#009688
    style L8 fill:#00BCD4
    style L9 fill:#03A9F4
    style L10 fill:#2196F3
```

**Per-level evidence required:**

```
L0  → Nothing (browse only)
L1  → Phone OTP verified
L2  → CNIC scanned + NADRA API match
L3  → Selfie + liveness + AI quality check
L4  → Utility bill OR rental agreement + GPS pin
L5  → Live 15-min video call with PSS officer
L6  → 2 reference contacts (each PSS L3+) confirm relationship
L7  → NADRA criminal record check + 90-day social signal scan
L8  → SECP/FBR business document + ownership chain
L9  → 6-month bank statements + source-of-funds declaration
L10 → Manual approval by EHB Country Officer + Founder sign-off
```

**Refill cycle:** PSS auto-decays 1 level per 6 months without renewal evidence.

---

## 3. CRB VERIFICATION FLOW

Capability + Refill + Background — service-provider trust ladder.

```mermaid
flowchart TD
    Start[Seller Signup Intent] --> P1{PSS Level Check}
    P1 -->|< L3| P2[Force PSS Upgrade]
    P2 --> P1
    P1 -->|≥ L3| C1[Industry Selection]
    C1 --> C2[Upload Credentials<br/>Degrees · Licenses · Certifications]
    C2 --> C3[AI OCR Extraction]
    C3 --> C4{Regulator Auto-Validate}
    C4 -->|HEC · PMDC · PSQCA<br/>ICAP · PTA · FBR · DRAP| C5[Cross-Check API]
    C5 -->|Verified| C6[Industry Exam<br/>AI-generated 50 MCQs]
    C5 -->|Fail| C7[Reject + Reason]
    C6 --> C8{Score ≥ 70%}
    C8 -->|No| C9[Retry in 7 days · Max 3 attempts]
    C8 -->|Yes| C10[Physical Verification<br/>Franchise field agent]
    C10 --> C11{GPS Check-in + Photo Proof}
    C11 -->|Tampered/Fail| C7
    C11 -->|Pass| C12[CRB L1 Issued<br/>QR + Blockchain Hash]
    C12 --> C13[Refill Schedule Set<br/>Auto-reminder 30 days before expiry]
    C13 --> Active[Seller ACTIVE on Platform]
```

**CRB Levels:**

```
L1  → Basic capability proven (exam pass)
L2  → 10 completed jobs + 4.0+ rating
L3  → 50 jobs + 4.5 rating + 1 refill cycle
L4  → 100 jobs + advanced cert + background re-check
L5  → 500 jobs + master cert + multi-industry capability
L6  → 1000+ jobs + trainer status (can certify L1s)
L7-L10 → Industry leader · expert reviewer · founder-tier
```

---

## 4. JPS HIRING FLOW (Jobs Platform & Skills)

Job posting → AI matching → contract → work tracking → payment.

```mermaid
sequenceDiagram
    participant Emp as Employer
    participant JPS as JPS Engine
    participant AI as AI Matcher
    participant Cand as Candidate
    participant DMO as DMO Officer
    participant Wal as Wallet

    Emp->>JPS: Post Job (PSS L2 + CRB L1 required)
    JPS->>AI: Run match priority<br/>STL > Skills > CRB > Experience > Location
    AI->>Cand: Push notification to top 10 matches
    Cand->>JPS: Apply (with PSS + CRB + Resume)
    JPS->>Emp: Show ranked applicants
    Emp->>JPS: Shortlist + Interview
    Emp->>JPS: Make Offer
    JPS->>Cand: Offer notification
    Cand->>JPS: Accept Offer
    JPS->>Wal: Lock employer escrow
    JPS->>Cand: Contract issued (template-based)
    Cand->>JPS: Work GPS check-in (if field job)
    Cand->>JPS: Upload proof of completion
    JPS->>AI: Verify proof authenticity
    AI-->>JPS: Verified
    JPS->>Wal: Release payment to candidate
    Wal->>Cand: PKR credited
    JPS->>DMO: Log contract closure
    Note over DMO: If dispute → escalate to Tier 1
```

---

## 5. DMO COMPLAINT ESCALATION FLOW

7-tier escalation queue with AI-first triage.

```mermaid
flowchart TD
    User[User Files Complaint] --> AI1[AI Triage<br/>severity · category · evidence]
    AI1 -->|Low risk| AI2[AI Auto-Resolve<br/>refund · re-match · apology]
    AI1 -->|Medium/High| T1[Tier 1: Junior Officer<br/>Response 24h SLA]
    T1 -->|Unresolved| T2[Tier 2: Senior Officer<br/>72h SLA]
    T2 -->|Unresolved| T3[Tier 3: Industry Specialist<br/>5 days]
    T3 -->|Unresolved| T4[Tier 4: Regional Manager<br/>7 days]
    T4 -->|Unresolved| T5[Tier 5: Country Head<br/>10 days]
    T5 -->|Unresolved| T6[Tier 6: DMO Director<br/>14 days]
    T6 -->|Unresolved| T7[Tier 7: Founder Council<br/>30 days · final]
    AI2 --> Closed[Closed · Logged]
    T1 --> Action{Action Taken}
    T2 --> Action
    T3 --> Action
    T4 --> Action
    T5 --> Action
    T6 --> Action
    T7 --> Action
    Action --> Slash[Slashing Matrix Applied<br/>STL drop · fine · suspension · ban]
    Slash --> Audit[Immutable Audit Log]
    Audit --> Closed
```

**Slashing Matrix (configurable per industry):**

```
Minor (late delivery)     → -1 STL point · warning
Moderate (poor quality)   → -3 STL · 15% refund · 7-day suspension
Major (fraud attempt)     → -10 STL · 100% refund · 90-day ban
Severe (illegal activity) → Permanent ban · law enforcement referral
Catastrophic (CSAM/terror)→ Instant ban · network-wide blacklist · LEA
```

---

## 6. WALLET FLOW (Top-Up + Withdrawal)

```mermaid
flowchart LR
    subgraph TopUp [TOP-UP FLOW]
        T1[User clicks Top-Up] --> T2{Payment Method}
        T2 -->|JazzCash| T3[JazzCash sandbox/prod]
        T2 -->|Easypaisa| T4[Easypaisa]
        T2 -->|HBL Card| T5[HBL gateway]
        T3 --> T6[Confirmation webhook]
        T4 --> T6
        T5 --> T6
        T6 --> T7[Wallet credited<br/>immediate]
        T7 --> T8[Audit log entry]
    end

    subgraph Withdraw [WITHDRAW FLOW]
        W1[User clicks Withdraw] --> W2[Amount + Bank/Wallet]
        W2 --> W3{AML Check}
        W3 -->|Flag| W4[DMO Review<br/>72h hold]
        W3 -->|Clear| W5[Pending Queue]
        W5 --> W6[Officer Approval]
        W6 -->|Approved| W7[JazzCash Disburse API]
        W6 -->|Rejected| W8[Refund to wallet + reason]
        W7 --> W9[User notified · audit log]
    end
```

**Auto-AML triggers:**
- Single txn > PKR 50,000
- 24h cumulative > PKR 100,000
- 30-day cumulative > PKR 500,000
- Unusual pattern detected by AI fraud detector

---

## 7. FRANCHISE REVENUE SPLIT FLOW (LOCKED)

Every transaction on EHB splits per this rule. Configurable only by Founder.

```mermaid
flowchart TD
    Txn[Transaction Completed<br/>e.g. PKR 1,000] --> Split[Revenue Split Engine]
    Split --> HQ[HQ 50%<br/>PKR 500]
    Split --> Sub[Sub Franchise 20%<br/>PKR 200]
    Split --> Master[Master Franchise 10%<br/>PKR 100]
    Split --> Agent[Agent/Online OF 10%<br/>PKR 100]
    Split --> Reserve[Reserve Fund 10%<br/>PKR 100]

    Sub --> SubInternal[Sub Internal Split<br/>PKR 200 = 100%]
    SubInternal --> Owner[Owner 40%<br/>PKR 80]
    SubInternal --> Sales[Sales 25%<br/>PKR 50]
    SubInternal --> Support[Support 15%<br/>PKR 30]
    SubInternal --> Office[Office 10%<br/>PKR 20]
    SubInternal --> Tax[Tax 10%<br/>PKR 20]

    Reserve --> Pool[Insurance + Refund Pool<br/>+ Future Buy-back]
```

**Anti-MLM §7 compliance:** Revenue comes ONLY from real transactions · never from recruitment fees or referral chains. No franchise sells "memberships" to make money.

---

## 8. AI SUBSCRIPTION TIER FLOW (L0 → L10)

11-tier subscription gating for AI Marketplace.

```mermaid
flowchart TB
    L0[L0 FREE<br/>5 questions/day<br/>AI Tutor basic] -->|Upgrade| L1
    L1[L1 BASIC PKR 99/mo<br/>50 questions/day<br/>+ AI Resume Builder] --> L2
    L2[L2 STARTER PKR 299/mo<br/>Unlimited Tutor<br/>+ AI Lawyer trial] --> L3
    L3[L3 PRO PKR 599/mo<br/>AI Lawyer full<br/>+ document drafting] --> L4
    L4[L4 ADVANCED PKR 999/mo<br/>AI Diagnosis<br/>+ medical advice disclaimer] --> L5
    L5[L5 BUSINESS PKR 1999/mo<br/>AI Business Advisor<br/>+ analytics] --> L6
    L6[L6 ENTERPRISE PKR 4999/mo<br/>Team accounts 5 users<br/>+ priority support] --> L7
    L7[L7 PREMIUM PKR 9999/mo<br/>Agent Mode<br/>+ workflow automation] --> L8
    L8[L8 ELITE PKR 19999/mo<br/>20 users<br/>+ custom AI training] --> L9
    L9[L9 INSTITUTIONAL PKR 49999/mo<br/>100 users<br/>+ API access] --> L10
    L10[L10 SUPREME PKR 99999/mo<br/>Unlimited<br/>+ Robot Mode + white-label]
```

**3 AI Modes available per tier:**
- **Assistant** (L0+): Q&A · suggestions
- **Agent** (L7+): Multi-step task execution
- **Robot** (L10): Fully autonomous workflows

---

## 9. SELLER ONBOARDING FLOW (GSM Marketplace)

```mermaid
flowchart TD
    Start[I want to sell] --> S1[PSS Check L3+]
    S1 -->|< L3| S2[Upgrade PSS first]
    S2 --> S1
    S1 -->|≥ L3| S3[Business Type<br/>Individual · SME · Brand]
    S3 --> S4[Upload Business Docs<br/>SECP · FBR · Trade License]
    S4 --> S5[AI OCR + KYB]
    S5 -->|Reject| S6[Reason + Fix Path]
    S6 --> S4
    S5 -->|Pass| S7[Product Categories<br/>Multi-select]
    S7 --> S8[Bank Account Add<br/>for payouts]
    S8 --> S9[GSM-specific CRB Exam<br/>Marketplace rules · returns · taxes]
    S9 -->|Fail| S10[Retry 7 days]
    S9 -->|Pass| S11[Storefront Setup<br/>Logo · banner · policies]
    S11 --> S12[Add First 5 Products<br/>required to go live]
    S12 --> S13[AI Quality Check<br/>images · description · pricing]
    S13 -->|Issues| S14[Fix + resubmit]
    S14 --> S13
    S13 -->|Pass| S15[Physical Verification<br/>franchise agent visits warehouse]
    S15 --> S16[CRB L1 Issued<br/>Seller LIVE]
```

---

## 10. BUYER PURCHASE FLOW (GSM)

```mermaid
sequenceDiagram
    participant B as Buyer
    participant App as EHB App
    participant Search as AI Search
    participant Seller as Seller
    participant Wal as Wallet
    participant Logi as Logistics
    participant DMO as DMO

    B->>App: Browse / search product
    App->>Search: Query (STL-weighted ranking)
    Search-->>App: Ranked results
    B->>App: Add to cart · checkout
    App->>Wal: Check balance / payment
    Wal-->>App: Confirmed
    App->>Seller: Order placed (escrow held)
    Seller->>App: Order confirmed
    Seller->>Logi: Shipped + tracking #
    Logi-->>App: In transit
    Logi->>B: Delivered + photo proof
    B->>App: Confirm receipt · rate seller
    App->>Wal: Release escrow to seller
    Wal->>Seller: PKR credited (after revenue split)
    Note over DMO: If buyer disputes within 7 days → DMO opens case
```

---

## 11. SCHOOL ONBOARDING FLOW (HPS Education)

```mermaid
flowchart TD
    A[School Owner Signup] --> B[PSS L4 required<br/>verified individual]
    B --> C[School Type<br/>K-12 · College · Madarsa · Vocational]
    C --> D[Upload Documents<br/>SECP/Trust · NOC · HEC registration]
    D --> E[AI OCR + Cross-check<br/>HEC/regulator API]
    E -->|Reject| F[Reason + path]
    F --> D
    E -->|Pass| G[Add Teaching Staff<br/>each teacher independently CRB-verified]
    G --> H[Each Teacher Flow]
    H --> H1[Teacher PSS L3+]
    H1 --> H2[Upload Degrees]
    H2 --> H3[HEC Cross-check]
    H3 --> H4[Teaching Cert Exam]
    H4 --> H5[Teacher CRB L1]
    H5 --> I[Curriculum Setup<br/>grade levels · subjects · fees]
    I --> J[Physical Verification<br/>franchise agent visits campus]
    J --> K[School CRB L1 Issued<br/>School LIVE]
    K --> L[Listed on HPS Browse Page]
```

---

## 12. PARENT ENROLLMENT FLOW (HPS)

```mermaid
flowchart LR
    P[Parent opens HPS] --> S1[Search Schools<br/>by city · STL · fees · grade]
    S1 --> S2[Filter + Compare]
    S2 --> S3[View School Profile<br/>STL · CRB · reviews · photos]
    S3 --> S4[Add Child Details<br/>name · grade · CNIC if any]
    S4 --> S5[Submit Enrollment Request]
    S5 --> S6[School Admin Reviews]
    S6 -->|Accept| S7[Fee Schedule Shown]
    S6 -->|Reject| S8[Reason + alternative schools]
    S7 --> S9[Pay First Month + Admission Fee<br/>via wallet]
    S9 --> S10[Enrollment Confirmed]
    S10 --> S11[Parent Dashboard Active<br/>attendance · grades · fees · messages]
    S11 --> S12[Monthly Auto-debit<br/>tuition from wallet]
```

---

## 13. TUTOR BOOKING FLOW (OBS Online School)

```mermaid
flowchart TD
    Student[Student/Parent] --> Browse[Browse Tutors<br/>by subject · level · rating · price]
    Browse --> Filter[AI Recommends Top 5<br/>STL-weighted]
    Filter --> Profile[View Tutor Profile<br/>video intro · qualifications · slots]
    Profile --> Book[Book 1-on-1 Session<br/>OR group class]
    Book --> Pay[Pay from wallet<br/>escrow held]
    Pay --> Schedule[Calendar invite + reminder]
    Schedule --> Join[At session time:<br/>Join via in-app video]
    Join --> Class[Live Class<br/>whiteboard · screen share · chat]
    Class --> Record[Auto-recorded + AI transcript]
    Class --> End[Session Ends]
    End --> Review[Rate tutor · feedback]
    Review --> Release[Escrow released to tutor]
    Release --> AI[AI generates summary +<br/>follow-up quiz for student]
```

---

## 14. LOCAL SERVICE BOOKING FLOW (ELS)

Electrician · plumber · home cleaning · cook · driver.

```mermaid
sequenceDiagram
    participant C as Customer
    participant App as EHB App
    participant AI as AI Matcher
    participant P as Provider
    participant Wal as Wallet
    participant DMO as DMO

    C->>App: Request service (e.g. plumber)
    App->>App: GPS location captured
    App->>AI: Find nearest available<br/>STL > distance > price
    AI-->>App: Top 5 providers
    C->>App: Pick provider · describe issue
    App->>P: Notification (auto-accept if pre-set)
    P->>App: Accept · ETA shown
    App->>C: Provider on the way · live GPS
    P->>App: GPS check-in at location
    P->>App: Photo of issue
    P->>App: Quote (if not flat-rate)
    C->>App: Approve quote
    App->>Wal: Lock escrow
    P->>App: Work completed · photo proof
    App->>AI: Verify before-after photos
    AI-->>App: Verified
    App->>C: Confirm completion
    C->>App: Rate provider
    App->>Wal: Release escrow (after split)
    Note over DMO: If dispute → 7-day window · DMO case opens
```

---

## 15. CERTIFICATE ISSUANCE FLOW

Used in HPS · CRB · JPS upskill certs.

```mermaid
flowchart LR
    A[User Completes Course/Exam] --> B[AI Auto-Grade]
    B -->|< 70%| C[Retry Path]
    B -->|≥ 70%| D[Cert Generator]
    D --> E[Unique Cert ID + QR]
    E --> F[Hash to Blockchain<br/>BSC Phase 1]
    F --> G[Issuer Sign + Timestamp]
    G --> H[PDF + Mobile Wallet Card]
    H --> I[Email + SMS to user]
    I --> J[Share to LinkedIn Button]
    J --> K[Listed in user's Public Profile]
    K --> L[Anyone can verify via QR scan<br/>→ blockchain lookup]
```

**Anti-fraud:** Cert can't be edited · forking the URL just shows the real blockchain record · tampered certs fail QR verify.

---

## 16. FRANCHISE APPLICATION FLOW

```mermaid
flowchart TD
    A[Want to be Franchise] --> B[Pick Tier<br/>Online OF · Sub L1-L10 · Master · Corporate]
    B --> C{PSS Gate}
    C -->|< L5 for Sub<br/>< L7 for Master| D[Upgrade PSS]
    D --> C
    C -->|Pass| E[Pick Region<br/>1 city per Sub · 1 country per Master]
    E --> F{Region Available?}
    F -->|Taken| G[Suggest nearby region OR waitlist]
    F -->|Available| H[Capital Deposit<br/>Sub: PKR 500K · Master: PKR 5M]
    H --> I[Application Form<br/>biz plan · team · marketing approach]
    I --> J[KYB + AML Audit]
    J -->|Fail| K[Reject + reason]
    J -->|Pass| L[Interview with Country Head]
    L -->|Reject| K
    L -->|Pass| M[Franchise Agreement signed<br/>5-year auto-renewable]
    M --> N[Capital deposit held by HQ]
    N --> O[Training: 14-day intensive]
    O --> P[Franchise Dashboard Active<br/>tools · CRM · revenue tracking]
    P --> Q[Go-live in territory<br/>first 30 days = onboarding sellers]
```

---

## 17. AI FLAGSHIP MODULE FLOW

Generic flow applicable to all 6 modules.

```mermaid
flowchart TB
    User[User Opens AI Module] --> Tier{Subscription Tier Check}
    Tier -->|Below Required| Up[Upgrade Prompt]
    Tier -->|Sufficient| Context[Load User Context<br/>PSS · CRB · history · industry]
    Context --> Mode{Mode Selection}
    Mode -->|Assistant| Q1[Q&A · suggestions]
    Mode -->|Agent L7+| Q2[Multi-step task]
    Mode -->|Robot L10| Q3[Autonomous workflow]
    Q1 --> AI[Send to Claude API]
    Q2 --> AI
    Q3 --> AI
    AI --> Safety[Safety Filter<br/>no harm · no illegal · disclaimer]
    Safety --> Resp[Generate Response]
    Resp --> Log[Log for audit + improvement]
    Log --> Disp[Display to User]
    Disp --> Fb{User Feedback}
    Fb -->|Good| Train[Used for fine-tuning Phase 3]
    Fb -->|Bad| DMO[Auto-route to DMO if harmful]
```

**Per-module specifics:**
```
AI Lawyer        → Doc templates · Q&A · legal lookup (NOT court representation)
AI Diagnosis     → Symptom checker · medication info · referral to WMS doctors
AI Resume Builder→ Pulls JPS data · generates ATS-friendly PDF/DOCX
AI Tutor         → Subject-specific · Urdu+English · K-12 + uni level
AI Business Adv  → Sales analytics · pricing · marketing for sellers
AI Fraud Detector→ Runs in background on every txn · escalates to DMO
```

---

## 18. FRAUD DETECTION FLOW

Always-on background process.

```mermaid
flowchart TD
    Event[Any Transaction/Action] --> Stream[Event Stream]
    Stream --> Rules[Rule Engine<br/>velocity · location · pattern · amount]
    Rules -->|Clean| Pass[Pass · log only]
    Rules -->|Anomaly| AI[AI Pattern Analysis<br/>ML model + historical fraud]
    AI -->|Low risk| Watch[Watchlist · monitor 30 days]
    AI -->|Medium risk| Freeze[Soft freeze · DMO review 24h]
    AI -->|High risk| Hard[Hard freeze · all assets locked<br/>· user notified]
    Hard --> DMO[DMO Tier 3+ investigates]
    DMO -->|False positive| Release[Apology + release + compensation]
    DMO -->|Confirmed fraud| Action[Permanent ban + LEA referral]
    Action --> Slash[Slashing Matrix Applied]
    Slash --> Network[Network-wide blacklist<br/>CNIC · phone · device · IP]
```

---

## 19. ADMIN PANEL DECISION FLOW

What happens when a DMO officer opens the admin panel.

```mermaid
flowchart LR
    Login[Admin Login<br/>PSS L7+ required] --> Role{Role Check}
    Role -->|Tier 1 Officer| Q1[Junior Queue<br/>refunds · re-matches]
    Role -->|Tier 3 Specialist| Q2[Industry-specific complaints]
    Role -->|Tier 5 Country Head| Q3[Regional kill switch<br/>policy override]
    Role -->|Tier 7 Founder| Q4[System-wide controls<br/>revenue · STL · subscription]
    Q1 --> Act1[Approve/Reject queue]
    Q2 --> Act2[Investigate + decide]
    Q3 --> Act3[Pause region/industry<br/>if needed]
    Q4 --> Act4[Founder-only:<br/>change locked rules]
    Act1 --> Log[Audit log entry]
    Act2 --> Log
    Act3 --> Log
    Act4 --> Log
    Log --> Notify[Stakeholders notified]
```

---

## 20. UNIVERSAL SYSTEM ARCHITECTURE

How all the pieces connect.

```mermaid
flowchart TB
    subgraph Frontend
        FE_Web[Next.js Web]
        FE_Mob[React Native Mobile]
        FE_Adm[Admin Panel]
        FE_Fr[Franchise Dashboard]
    end

    subgraph Backend [NestJS API Layer]
        Auth[Auth Module]
        PSS_M[PSS Module]
        CRB_M[CRB Module]
        JPS_M[JPS Module]
        DMO_M[DMO Module]
        Wal_M[Wallet Module]
        Fr_M[Franchise Module]
        AI_M[AI Module]
        Ind_M[Industry Registry]
    end

    subgraph Data [Data Layer]
        Mongo[(MongoDB Atlas)]
        Redis[(Redis Cache)]
        S3[(S3 File Storage)]
        BC[(BSC Blockchain)]
    end

    subgraph External
        NADRA[NADRA API]
        HEC[HEC API]
        JC[JazzCash API]
        EP[Easypaisa API]
        HBL[HBL Gateway]
        Claude[Claude API]
        FCM[Push Notifications]
        SMS[SMS Gateway]
    end

    FE_Web --> Auth
    FE_Mob --> Auth
    FE_Adm --> Auth
    FE_Fr --> Auth
    Auth --> PSS_M
    PSS_M --> CRB_M
    CRB_M --> JPS_M
    JPS_M --> Wal_M
    Wal_M --> Fr_M
    Fr_M --> DMO_M
    DMO_M --> AI_M
    AI_M --> Ind_M

    PSS_M --> NADRA
    CRB_M --> HEC
    Wal_M --> JC
    Wal_M --> EP
    Wal_M --> HBL
    AI_M --> Claude
    DMO_M --> SMS
    PSS_M --> FCM

    PSS_M --> Mongo
    CRB_M --> Mongo
    JPS_M --> Mongo
    Wal_M --> Mongo
    Fr_M --> Mongo
    DMO_M --> Mongo
    Ind_M --> Redis
    PSS_M --> S3
    CRB_M --> BC
```

---

## CROSS-FLOW DEPENDENCIES (MATRIX)

| Flow | Triggers | Triggered By |
|---|---|---|
| Onboarding | New user signup | App open |
| PSS | Level upgrade needed | Onboarding · CRB · Franchise app |
| CRB | Sell intent | PSS L3+ achieved |
| JPS | Job post / apply | PSS + CRB |
| DMO | Complaint filed | Any user action · fraud alert |
| Wallet | Top-up / withdraw / purchase | Every txn |
| Franchise | Application | PSS L5+ · capital ready |
| AI Sub | Subscribe / upgrade | Wallet check |
| Certificate | Course/exam complete | CRB · HPS · OBS |
| Fraud | Any txn | Always on |

---

## ROMAN URDU LABEL TRANSLATIONS (UI consistency)

```
Sign up          → Khaata banao
Login            → Andar aao
Verify           → Tasdeeq karo
Approve          → Manzoor karo
Reject           → Inkaar karo
Pending          → Zir-e-ghaur
Active           → Chalu
Suspended        → Roka gaya
Banned           → Hamesha k liye band
Refund           → Wapasi
Withdraw         → Nikalo
Top-up           → Bharo
Wallet balance   → Battwa raqam
Score            → Number
Level upgrade    → Darja barhao
Complaint        → Shikayat
Dispute          → Jhagra
Fraud            → Dhoka
Penalty          → Jormana
Certificate      → Sanad
```

---

## DOCUMENT STATUS

- **Total Diagrams:** 20
- **Format:** Mermaid (primary) + ASCII (fallback)
- **Render-tested:** GitHub · Notion · VS Code preview
- **Owner:** Founder · Locked v1.0
- **Update trigger:** Any new industry · department · or flow added requires diagram update

**Next companion docs:**
- Today's Final Summary Report (next)
- Founder's Personal Daily Checklist
- Phase 2 Industry Selection Plan
