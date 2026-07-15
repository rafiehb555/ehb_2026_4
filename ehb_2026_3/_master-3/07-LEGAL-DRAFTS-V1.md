# ⚖️ EHB AI · Legal Drafts V1 (Founder Review · Lawyer Final-Pass)

> **Status:** 🔴 LOCKED v1.0 DRAFT · 2026-05-08
> **Authority:** Founder Muhammad Rafi · per F.14 + F.5 + Pakistan PDP Bill
> **CRITICAL:** Founder + lawyer (Pakistani counsel) MUST review before going live
> **Use:** Drop into `apps/web/app/{privacy,terms,posh,child-safeguarding}/page.tsx` after lawyer review
> **Timeline:** Drafts done · founder reviews this week · lawyer final-pass within 2 weeks · live before pilot

---

# 📑 INDEX

1. Privacy Policy (PDP Bill compliant)
2. Terms of Service
3. POSH Policy (Protection from Sexual Harassment Act 2010)
4. Child Safeguarding Policy (mandatory K-12 work)
5. Cookie / Tracking disclosure
6. Refund Policy (V1 free · placeholder for V2)
7. Lawyer review checklist

---

## ⚠️ DISCLAIMER

These are LAWYER-READY DRAFTS · not yet legal counsel-reviewed. They reflect:
- Pakistan Data Protection Bill (Senate-passed draft 2025) best-practice
- POSH Act 2010 requirements
- Child safeguarding international standards (UNICEF · UN CRC)
- F.5 + F.14 + F.21 + F.24 architectural locks
- EHB AI specific data flows (3-tier memory · Lifelong Vault · STL ledger)

**Founder MUST engage Pakistani legal counsel for final-pass before publishing.**

---

# 1. 📄 PRIVACY POLICY (PDP Bill Compliant)

```markdown
# Privacy Policy · EHB AI

**Effective:** [DATE · post lawyer review]
**Last updated:** [DATE]
**Operator:** EHB Technologies (Pvt.) Ltd. · Pakistan
**Contact:** ehb.rafi.mr@gmail.com · WhatsApp: [+92-XXX-XXXXXXX]

## 1. Who We Are

EHB Technologies (Pvt.) Ltd. ("we", "us", "EHB") is a Pakistan-registered
private limited company building EHB AI — an AI-Native Operating System
for education · health · law · business · 38 industries.

For V1 (2026), we operate Education AI for students aged 8-25 in
Pakistan, primarily Islamabad and Rawalpindi.

## 2. Data We Collect

### A. Account data (required to provide service)
- Full name (as you provide · for dashboard display)
- Phone number (for OTP verification · login)
- Class/grade selection
- Preferred language (Urdu / English / Roman Urdu)

### B. Optional KYC data (PSS Level 1+)
- CNIC number (for adult users · L4+ only)
- Selfie (for liveness verification)
- Address proof (for STL L5+)

### C. Learning data (to personalize AI tutoring)
- Subjects studied · chapters completed · time spent
- Quiz attempts · scores · weak topics
- AI Tutor interactions (mode used · feedback given)
- Bookmarks · saved notes
- Streak count · badges earned

### D. Technical data (automatic)
- Device type (mobile · desktop)
- Network class (NC-A through NC-OFFLINE per F.19)
- IP address (last-octet truncated within 24h)
- Approximate location (city-level only · Islamabad/Rawalpindi V1)

### E. We DO NOT collect
- Voice recordings (without explicit per-session consent)
- Camera frames (without explicit per-session consent)
- Sensitive personal data (religion · political views · sexual orientation) unless you volunteer
- Browsing history outside EHB AI domain
- Contacts list

## 3. Why We Collect (Lawful Basis)

| Purpose | Lawful basis | Data classes used |
|---|---|---|
| Provide AI tutoring | Consent (signup) + contract performance | A · C |
| Personalize learning | Consent (Memory feature · opt-out anytime) | C |
| Identity verification | Legitimate interest + consent | B |
| Trust scoring (STL system) | Contract + legitimate interest | A · B · C · D |
| Service security · fraud prevention | Legitimate interest | D |
| Legal compliance (POSH · Child Safeguarding) | Legal obligation | A · B |

## 4. How Long We Keep Data

| Data class | Retention | After expiry |
|---|---|---|
| Active session (Redis short-term) | 30 days | Auto-deleted |
| Learning memory (Mongo medium-term) | 1 year | Auto-deleted unless renewed |
| Long-term context (Vector store) | 3 years (default) | Auto-deleted |
| Lifelong Memory Vault | 30 years · OPT-IN ONLY · default OFF · yearly affirmation required | Auto-decay if 5 years inactive |
| KYC records | 7 years (legal · per regulator requirement) | Auto-deleted |
| Audit chain | 7 years (hash-chained · tamper-evident) | Archived in cold storage |

You can REQUEST DELETION at any time via `/profile · Account actions · Delete AI memory` or by emailing us.

## 5. Where Data is Stored (Data Sovereignty)

🇵🇰 **All Pakistani user data is stored within Pakistan** (per F.9 + F.17 mesh rules):

- Hot storage: Mongo Atlas Pakistan region (Karachi DC)
- Warm storage: DigitalOcean Pakistan (Lahore DC)
- Cold backups: Multi-region Pakistani redundancy
- AI inference: OpenAI API (data masked · PII redacted before send · per F.5)

We do NOT transfer Pakistani user data outside Pakistan without:
- Your explicit consent, OR
- Aggregated/anonymized form (per F.16 differential privacy · k-anonymity ≥50)

## 6. Who We Share Data With

We do NOT sell or rent user data. Period.

We share with:
- **OpenAI** (AI inference · queries are PII-masked · audit-logged) — they're a processor, not a controller
- **Pakistan SMS/WhatsApp providers** (for OTP only · phone number minimum)
- **Pakistan banks/payment providers** (for V2 paid tier · transaction confirmation only)
- **Government regulators** (only if legally compelled · we'll notify you unless prohibited)

We will NEVER share with:
- Marketers
- Advertisers
- Third parties for commercial gain

## 7. Your Rights (PDP Bill Article 12-18)

You have the right to:
- **Access** all data we hold about you (via `/profile · Account actions · Export my data`)
- **Correct** any inaccuracy
- **Delete** your data (we delete within 14 days · backups within 30 days)
- **Restrict** processing for specific purposes
- **Withdraw consent** at any time
- **Lodge a complaint** with the Pakistan PDP Authority (when established)

To exercise: email ehb.rafi.mr@gmail.com with subject "PDP Request"

## 8. AI-Specific Disclosures

EHB AI uses OpenAI GPT-4 family models (GPT-4o-mini · GPT-4o · GPT-4):
- Your queries are sent to OpenAI for inference
- We DO NOT train models on your private data
- AI responses are NOT 100% accurate — verify with teachers/professionals
- AI is NEVER used for medical · legal · billing · safety-critical decisions
- All AI interactions are audit-logged for quality improvement

## 9. Children's Privacy (Critical)

For users under 18:
- Parent/guardian consent required for accounts
- Child Safeguarding Policy (separate document) applies
- No targeted advertising
- No data shared except as legally required
- Lifelong Vault feature DISABLED by default

If you are under 13: please use the platform with parent/guardian
direct supervision. We follow UNICEF Pakistan guidelines.

## 10. Security

We implement:
- TLS 1.3 for all data transit
- Encryption at rest (AES-256)
- Hash-chained audit logs (tamper-evident · per F.13)
- Sensitive subject auto-routing (medical/legal/billing/abuse → human queue · per F.21)
- Automatic anomaly detection
- Annual independent security audits (post-pilot)

## 11. Changes to This Policy

We will notify you via in-app notification + email at least 30 days
before any material change. You can reject changes by deleting your
account.

## 12. Contact

EHB Technologies (Pvt.) Ltd.
[Registered address · TBC]
Email: ehb.rafi.mr@gmail.com
WhatsApp: [+92-XXX-XXXXXXX]

For Data Protection Officer: [TBC · founder for now]

---
```

---

# 2. 📜 TERMS OF SERVICE

```markdown
# Terms of Service · EHB AI

**Effective:** [DATE]
**Operator:** EHB Technologies (Pvt.) Ltd.

## 1. Acceptance

By using EHB AI, you agree to these Terms. If you don't agree, please
don't use the platform.

For users under 18: a parent/guardian must accept on your behalf.

## 2. Service Description

EHB AI is an AI-powered learning platform for Pakistani students.
V1 features:
- AI Tutor (8 modes: Explain · ELI5 · Summary · Quiz · Ask · Weak · Notes · Crash)
- Adaptive learning · weak-area detection · personalization
- Multilingual support (Urdu · English · Roman Urdu)
- STL trust system (PSS · CRB · DMO scoring)
- Free tier: 3 AI queries/day (PSS L0)
- Paid tier: V2 launch (TBA)

## 3. Account · Eligibility

- Minimum age: 8 (with guardian consent under 18)
- One account per person
- Provide accurate information (Pakistan PDP Bill requires)
- You're responsible for keeping login secure
- Phone number must be Pakistani (V1 lock)

## 4. Acceptable Use

You agree NOT to:
- Use the platform for illegal activities
- Harass · bully · or harm other users
- Share inappropriate content (defined in Child Safeguarding Policy)
- Try to manipulate STL · gamify scores artificially
- Use automated tools (bots · scrapers) without permission
- Reverse-engineer · copy our AI prompts or system
- Resell access to others
- Submit false claims (CNIC · academic records · etc.)

## 5. Pakistan-Specific Rules

EHB AI is Pakistan-first. We follow:
- Pakistan PDP Bill (data protection)
- POSH Act 2010 (sexual harassment)
- Article 25-A Constitution (right to free education for ages 5-16)
- Pakistan Telecommunication Authority guidelines
- FBISE/PCTB curriculum compliance
- Cultural sensitivity (Wafaq guidance for religious content)

## 6. STL Trust System

Your STL (System Trust Level · 0-100) is computed from:
- PSS (identity verification) × 0.4
- CRB (capability/certification) × 0.3
- DMO (governance/complaint history) × 0.3
- MIN-chain rule (lowest component caps total)

STL is NOT a guarantee of trustworthiness · it's a tool. Final decisions
are always human.

## 7. AI Limitations

EHB AI is a learning aid, NOT:
- A replacement for qualified teachers
- A medical/legal/financial advisor
- A guarantee of academic results
- An authoritative source on sensitive topics

For medical · legal · billing · self-harm queries · we route you to
human professionals immediately. NEVER act on AI advice for life-critical
decisions.

## 8. User Content (Notes · Bookmarks)

- You retain ownership of content you create
- We get a license to display it for your account
- We may delete content that violates these Terms (with notice when possible)
- AI-generated content is not copyrightable in the traditional sense
- Translations: must be reviewed by CRB-cert reviewers (not auto-MT)

## 9. Pricing (V2)

V1 launches FREE for all users.
V2 paid tier (planned · 2027):
- Tier amounts: TBC
- Auto-renewal disclosed at checkout
- Cancel anytime · prorated refund within 7 days

## 10. Termination

You may delete your account anytime via /profile.
We may suspend/terminate for violations · with 7-day notice unless safety-critical.

## 11. Disclaimers

EHB AI is provided "as is". We make no warranties about:
- AI response accuracy
- Service uptime (we target 99.5% but don't guarantee)
- Specific learning outcomes
- Compatibility with all devices

## 12. Liability Cap

To the extent allowed by Pakistani law, our total liability is capped
at the amount you paid us in the 12 months prior (or PKR 1,000 for free users).

## 13. Disputes

- First: contact us · we resolve in 30 days
- If unresolved: Pakistani courts with jurisdiction in Islamabad
- Class action waiver (where permitted)

## 14. Changes

We may update these Terms with 30-day notice. Continued use = acceptance.

## 15. Contact

EHB Technologies (Pvt.) Ltd. · ehb.rafi.mr@gmail.com

---
```

---

# 3. 🛡️ POSH POLICY (Protection from Sexual Harassment)

```markdown
# Protection from Sexual Harassment Policy · EHB AI

**Per:** Protection Against Harassment of Women at the Workplace Act 2010 (Pakistan)
**Effective:** [DATE]
**Applies to:** All EHB employees · contractors · advisors · franchise owners · tutors · users

## 1. Zero-Tolerance Statement

EHB Technologies (Pvt.) Ltd. has ZERO TOLERANCE for sexual harassment in
any form. Anyone — regardless of role · gender · age — has the right to
work and learn free from harassment.

## 2. What is Sexual Harassment

Sexual harassment includes:
- Unwelcome sexual advances
- Inappropriate comments about gender · appearance · sexuality
- Sharing or requesting sexual content
- Threatening · pressuring · or rewarding for sexual favors
- Persistent unwanted contact
- Creating a hostile environment through any of the above

It can happen:
- Verbal · written · electronic (in chat · email · WhatsApp)
- Physical · visual (sharing images · gestures)
- Quid pro quo (e.g., "I'll give you better grades if...")

## 3. Specific to EHB AI Platform

- AI Tutor responses NEVER include inappropriate content (per F.21 sensitive subject auto-route)
- Tutor-student interactions are AI-monitored for safety signals
- Parents see all interactions for users under 18
- Reporting mechanisms one-click visible
- Anonymous reporting supported

## 4. Reporting

Anyone (employee · tutor · student · parent · third party) can report by:
- Email: posh-complaint@ehb.com (set up Day 1)
- Phone: [+92-XXX-XXXXXXX]
- In-app: `/complaints/file` with Tier 3 escalation
- WhatsApp: [+92-XXX-XXXXXXX]

You can report:
- Yourself · or
- On someone else's behalf (with their consent if known)

## 5. Investigation Process (Per Act 2010)

Within 3 days of receipt:
1. Internal Complaints Committee (ICC) reviews
2. Investigates within 30 days
3. Confidential · subject to natural justice
4. Findings reported to founder (DMO) for action
5. Appeals process: external District Ombudsman

## 6. ICC Composition (Per Act)

- Chairperson (senior · ideally female)
- Member (employee representative)
- Member (external · from civil society)

Until full ICC formed: founder + senior advisor + external lawyer act as interim.

## 7. Consequences

For substantiated complaints:
- Verbal warning (first minor offense)
- Written warning · 3 strikes
- Suspension
- Termination
- Account ban (for users)
- Sub-Tutor / Franchise revocation
- Police referral (if criminal · per Pakistan Penal Code)
- DMO permanent flag (per F.13 audit chain)

## 8. Anti-Retaliation

Anyone who reports in good faith is protected from:
- Demotion · termination · pay cut
- Account suspension
- Sub-Tutor revocation
- STL drops as retaliation

Any retaliation is itself a violation.

## 9. False Complaints

Knowingly false complaints carry consequences (per Act 2010 · same scale as actual harassment). Honest concerns that turn out unfounded are NOT considered false.

## 10. Training (Mandatory)

All employees · advisors · franchise owners · tutors must complete:
- Annual POSH training (online · 1 hour)
- Initial POSH onboarding (Day 7 of joining)
- CRB POSH cert renewal every 2 years

## 11. Confidentiality

All complaints · investigations · outcomes are CONFIDENTIAL except:
- To investigators · ICC members
- To affected parties
- To law enforcement if legally required
- To regulators if compelled

## 12. Updates

Updated annually or as Pakistan law changes.

---
```

---

# 4. 👶 CHILD SAFEGUARDING POLICY

```markdown
# Child Safeguarding Policy · EHB AI

**Effective:** [DATE]
**Applies to:** All users under 18 (default for Education AI students)

## 1. Mission

EHB AI is COMMITTED to creating a safe online learning environment for
children. Pakistani parents must trust this platform.

## 2. Definitions

- "Child" = anyone under 18 (UN CRC standard)
- "Parent/Guardian" = legal caregiver who consents on child's behalf
- "Sensitive content" = anything inappropriate for children's age (gradual scale)
- "Trusted adult" = parent · teacher · counselor

## 3. Pre-Use Verification

Before a child uses EHB AI:
- Parent/guardian consent (digital signature)
- Phone OTP to parent's phone (V1)
- Child's age confirmed (we use grade as proxy V1)
- Class/grade sets sensitivity ceiling

## 4. AI Tutor Safety Rules (Hard Locks · per F.21 · F.5)

AI Tutor will REFUSE and route to human queue if asked about:
- Self-harm · suicide · eating disorders
- Abuse · violence · bullying
- Adult content · sexual queries
- Drugs · alcohol · illegal activity
- Mental health crisis

When detected, the AI:
1. Politely declines to answer
2. Shows: "Yeh sensitive topic hai · main aap ko ek insan se baat karwana zyada acha samjhta hu."
3. Surfaces help resources:
   - Pakistan Helpline: [helpline number TBC]
   - Trusted teacher contact (if Sub-Academy)
   - Parent notification (if user under 18)

## 5. Parental Visibility

Parents (default for under-18 accounts):
- See child's progress · weak areas · session times
- See aggregated AI Tutor topics (NOT full chat content for privacy)
- Get safety alerts (sensitive subject detected · long-session warnings)
- Can view/delete child's data anytime
- Can revoke consent / close account

## 6. Tutor Vetting (Sub-Tutor + Sub-Academy)

All tutors undergo:
- PSS L4+ (full identity verification with NADRA)
- CRB subject certification + POSH training
- Background check · police clearance
- Reference check · 3 minimum
- Continuous monitoring (rating · complaints · behavior signals)

3-strike suspension policy:
- 1 complaint → review
- 2 complaints → suspension
- 3 complaints → permanent ban

## 7. Communication Rules

- All tutor-student communication MUST be via EHB platform (audit-logged)
- NO personal phone/email/social exchange
- AI moderates all messages (per F.21 AGT_MOD)
- Recording WITH consent only (parent + child both)
- 1-on-1 voice/video lessons require parent in-room initially

## 8. No-Photo Policy (V1)

V1: NO photo upload feature for under-18 users
V2 (with parent consent): photo upload for homework only · auto-blurred faces · expires 7 days

## 9. Reporting Mechanisms

- One-tap "Report" on every screen
- Anonymous (with optional contact)
- Routed to DMO Officer Tier 3 (escalation pending >2h flagged)
- Parent CC'd if reporter is under 18 user

## 10. Mandatory Reporting (Legal)

We will report to Pakistan authorities:
- Suspected child abuse (Pakistan Penal Code Section 328-A)
- Trafficking signals
- Self-harm crisis (after first attempting in-app intervention)

We follow UNICEF Pakistan guidelines.

## 11. Data Minimization

For under-18 accounts:
- Lifelong Vault DISABLED by default
- 1-year memory retention (vs 3-year for adults)
- No biometric data collected
- Geographic precision: city-level only
- No targeted advertising (ever · for any age · per company policy)

## 12. Crisis Response

If a user (any age) shows crisis signs:
1. AI immediately routes to human (no AI delivery)
2. Tier 3 DMO Officer alerted within 2 hours
3. Pakistan Helpline shown
4. Parent contacted (under 18) within 24 hours
5. Safety check-in scheduled within 7 days
6. Case audit-logged · anonymized · 7-year retention

## 13. Annual Audit

Independent audit of:
- AI Tutor sensitive-subject detection accuracy (target ≥95%)
- Tutor behavior signals
- Complaint resolution times
- Crisis response protocol compliance

Results published in Annual Public Trust Report (per F.24).

## 14. Updates

Updated annually or as Pakistan law / international best practice evolves.

---
```

---

# 5. 🍪 COOKIE / TRACKING DISCLOSURE (short form)

```markdown
# Cookies + Tracking · EHB AI

V1 minimal · we use:
- Essential cookies (session · login · CSRF) — no consent needed (functional)
- Analytics cookies (anonymized · aggregated) — opt-out via /profile

We do NOT use:
- 3rd-party tracking
- Advertising cookies
- Cross-site tracking
- Fingerprinting
- Behavioral profiling for ads

You can control cookies via your browser. Per PDP Bill, we require opt-in for non-essential cookies.
```

---

# 6. 💸 REFUND POLICY (V1 Free · V2 Placeholder)

```markdown
# Refund Policy · EHB AI

V1 (2026): All features FREE. No refunds needed.

V2 (2027 · paid tier launch):
- 7-day money-back guarantee (full refund)
- Pro-rated refund within 30 days for unused portion
- Annual subscription cancellation: 30-day pro-rated
- Refund processed via JazzCash · Easypaisa · bank transfer (whichever you used)
- Processing time: 5-7 business days
- Disputed transactions: routed to DMO Tier 2 · resolved within 14 days

Free tier users: no refunds · no charges.
```

---

# 7. 📋 LAWYER REVIEW CHECKLIST (founder action · this week)

When founder engages Pakistani legal counsel · lawyer reviews:

| Document | Lawyer to verify |
|---|---|
| Privacy Policy | PDP Bill draft 2025 conformance · data residency clauses · 7-year retention defensibility |
| Terms of Service | Pakistan jurisdiction · Article 25-A reference · liability cap reasonable |
| POSH Policy | Act 2010 conformance · ICC composition · reporting mechanisms · external Ombudsman appeal |
| Child Safeguarding | Pakistan Penal Code Section 328-A reference · UNICEF guidelines · mandatory reporting clarity |
| Cookie disclosure | PDP Bill consent requirements · CCPA-equivalence if any non-PK users |
| Refund Policy | Consumer Protection Act 2017 conformance · clarity on V2 transitions |

**Estimated lawyer cost:** ₨50,000 – ₨150,000 for first review · ₨25,000 annual updates.

**Lawyer recommendations (LinkedIn):**
- LEAD Pakistan
- Mandviwalla & Zafar
- Liaquat Ali Khan & Associates
- Or any boutique IP/tech firm

---

## ⏭ WHAT FOUNDER DOES TODAY

1. Read these 6 drafts (~30 min)
2. Note ANY changes you want (highlight or list separately)
3. Find a Pakistani lawyer · 3-quote shortlist
4. Engage lawyer · share these drafts · 2-week turnaround
5. After lawyer approval · upload to:
   - `apps/web/app/privacy/page.tsx`
   - `apps/web/app/terms/page.tsx`
   - `apps/web/app/posh/page.tsx`
   - `apps/web/app/child-safeguarding/page.tsx`
   - Footer links update

**Until live · DON'T launch to real users.** 🔴 Hard rule.

---

*EHB AI · Legal Drafts V1 · 2026-05-08 · author: Claude · ⚠️ NOT legal advice · founder must engage Pakistani counsel · per F.5 + F.14 + F.24 lock*
