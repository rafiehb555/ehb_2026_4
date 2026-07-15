# 🗄️ EHB AI · Investor Data Room Checklist V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Use:** Founder · before any investor reaches Stage 3 (pre-Hard-Commit)
> **Trigger:** Investor says "can I see your data room?" or asks for due diligence
> **Setup time:** 1 day if pre-prepared · 1-2 weeks if scrambling
> **Format:** Google Drive folder · NDA-gated · share view-only links

---

## Why a data room?

Before signing a Subscription Agreement · serious investors do due diligence:
- Verify what founder claimed in pitch
- Check legal · technical · financial substance
- Reduce risk of post-investment surprises

**Without data room:** Founder scrambles · sends docs piecemeal · investor doubts professionalism · deal stalls.

**With data room:** Investor reviews 1-2 weeks · founder available for questions · deal closes faster.

**Critical:** Data room = trust signal. Even if investor doesn't read every doc · having them ALL ready signals founder takes this seriously.

---

## 1 · When to share data room

### ✅ Share when

- Investor confirmed soft commit (verbal yes)
- NDA signed
- Specific ticket size discussed
- Stage 3 reached in tracker
- 14+ days of relationship building done

### ❌ Don't share when

- Cold investor · first meeting
- Anyone hasn't signed NDA
- Competitor employee/founder asks
- Multiple investors at once (per-investor links)
- Pre-NDA "just curious" requesters

### 🟡 Consider carefully

- Pakistani angel network member (often connected to founders/competitors)
- Family member of competitor (rare but possible)
- "Research" without specific commitment intent

---

## 2 · Data room structure (8 sections · 50+ documents)

```
EHB-AI-DATA-ROOM/  (Google Drive · view-only)
├── 00-START-HERE.md
├── 01-COMPANY/
├── 02-PRODUCT/
├── 03-LEGAL/
├── 04-FINANCIAL/
├── 05-TEAM/
├── 06-MARKET/
├── 07-OPERATIONS/
└── 08-INVESTOR-AGREEMENTS/
```

---

## 3 · Section 01 · Company

| # | Document | Status | Where |
|---|----------|--------|-------|
| 1.1 | SECP Certificate of Incorporation | 🟡 founder-action | SECP website |
| 1.2 | NTN Certificate (FBR) | 🟡 founder-action | FBR portal |
| 1.3 | Memorandum of Association | 🟡 lawyer-pending | post-SECP |
| 1.4 | Articles of Association | 🟡 lawyer-pending | post-SECP |
| 1.5 | Registered office proof (lease/utility) | 🟡 founder-action | physical doc |
| 1.6 | Company logo + brand kit | ✅ | `_master-3/17-BRAND-GUIDELINES.md` |
| 1.7 | Founder CNIC | 🟡 founder-action | personal |
| 1.8 | Founder bank statement (3 months) | 🟡 founder-action | bank |
| 1.9 | Initial cap table | 🟡 founder-action | Cap Table sheet of `EHB-AI-FINANCIAL-MODEL-V1.xlsx` |
| 1.10 | Director declaration form | 🟡 lawyer-pending | post-SECP |

---

## 4 · Section 02 · Product

| # | Document | Status | Where |
|---|----------|--------|-------|
| 2.1 | Product overview deck | ✅ | `EHB-AI-INVESTOR-PITCH-DECK-V2.pdf` |
| 2.2 | 1-pager summary | ✅ | `EHB-AI-INVESTOR-1PAGER.pdf` |
| 2.3 | Architecture overview | ✅ | `_master-3/03-EHB-AI-INTEGRATION-MASTER-PLAN.md` |
| 2.4 | Master data index (56 canonicals) | ✅ | `_master-3/01-EHB-AI-MASTER-DATA-INDEX.md` |
| 2.5 | User stories + flows | ✅ | `_master-3/02-EHB-AI-USER-STORIES-FLOWS-MAPPING.md` |
| 2.6 | API contracts (SSE protocol) | ✅ | `_master-3/09-SSE-STREAMING-PROTOCOL.md` |
| 2.7 | Self-healing infra spec | ✅ | `_master-3/21-SELF-HEALING-INFRA-SPEC.md` |
| 2.8 | AI prompt library | ✅ | `_master-3/30-AI-PROMPT-LIBRARY.md` |
| 2.9 | STL formula + 58 gold-master tests | ✅ | `services/api/src/services/stlService.js` (NDA only) |
| 2.10 | Codebase access · GitHub repo | 🟡 founder-action | `github.com/ehb-technologies/ehb-2026-3` |
| 2.11 | Live demo URL | 🟡 post-S0 | `staging.ehb.ai` (post-Sprint S0) |
| 2.12 | Demo video (60-sec) | 🟡 founder-records | TBD |
| 2.13 | Live demo script | ✅ | `_master-3/13-LIVE-DEMO-SCRIPT.md` |
| 2.14 | Mobile + accessibility audit | ✅ | `_master-3/06-MOBILE-A11Y-AUDIT.md` |

---

## 5 · Section 03 · Legal

| # | Document | Status | Where |
|---|----------|--------|-------|
| 3.1 | Privacy Policy (PDP Bill 2023 compliant) | 🟡 lawyer-pending | `_master-3/07-LEGAL-DRAFTS-V1.md` |
| 3.2 | Terms of Service | 🟡 lawyer-pending | `_master-3/07-LEGAL-DRAFTS-V1.md` |
| 3.3 | POSH Policy (workplace harassment) | 🟡 lawyer-pending | `_master-3/07-LEGAL-DRAFTS-V1.md` |
| 3.4 | Child Safeguarding Policy | 🟡 lawyer-pending | `_master-3/07-LEGAL-DRAFTS-V1.md` |
| 3.5 | Cookie Policy | 🟡 lawyer-pending | `_master-3/07-LEGAL-DRAFTS-V1.md` |
| 3.6 | Refund Policy | 🟡 lawyer-pending | `_master-3/07-LEGAL-DRAFTS-V1.md` |
| 3.7 | Trademark search (EHB AI name availability) | 🟡 lawyer-pending | requires lawyer query |
| 3.8 | IP assignment form (founder → company) | 🟡 lawyer-pending | per Subscription Agreement Article 4.3 |
| 3.9 | Pakistani lawyer engagement letter | 🟡 founder-action | post-engagement |
| 3.10 | Insurance certificate (post-Series A) | 🔴 future | not yet needed |
| 3.11 | DMO governance summary | ✅ | `_master-3/20-SUCCESSOR-FRAMEWORK.md` + per F.18 in `ehb-info/` |

---

## 6 · Section 04 · Financial

| # | Document | Status | Where |
|---|----------|--------|-------|
| 4.1 | 5-year financial model | ✅ | `EHB-AI-FINANCIAL-MODEL-V1.xlsx` |
| 4.2 | Revenue projection (60-month) | ✅ | Revenue sheet |
| 4.3 | Cost structure (60-month) | ✅ | Costs sheet |
| 4.4 | Cash flow + runway analysis | ✅ | Cash Flow sheet |
| 4.5 | Cap table evolution | ✅ | Cap Table sheet |
| 4.6 | Sensitivity analysis | ✅ | Sensitivity sheet |
| 4.7 | Use of funds breakdown (₨50L) | ✅ | Pitch deck Slide 9 + 1-pager |
| 4.8 | Burn rate + runway | ✅ | Cash Flow sheet |
| 4.9 | Unit economics (CAC · LTV · ARPU) | 🟡 founder-action | TBD post-alpha |
| 4.10 | Pricing strategy + comp set | ✅ | `_master-3/14-INVESTOR-FAQ.md` Section A.3 |
| 4.11 | AI cost economics (per user) | ✅ | `_master-3/30-AI-PROMPT-LIBRARY.md` Section 4 |
| 4.12 | Founder bank statement (3 months) | 🟡 founder-action | personal |
| 4.13 | Pre-existing capital declaration | 🟡 founder-action | self-declared |

---

## 7 · Section 05 · Team

| # | Document | Status | Where |
|---|----------|--------|-------|
| 5.1 | Founder bio (250-word) | ✅ | `_master-3/18-FOUNDER-PRESS-KIT.md` Section 1 |
| 5.2 | Founder background CV | 🟡 founder-action | LinkedIn export OK |
| 5.3 | Founder reference letters (2-3) | 🟡 founder-action | TBD |
| 5.4 | Senior advisor profile + bio | 🟡 founder-action | post-engagement |
| 5.5 | Senior advisor reference | 🟡 founder-action | independent verification |
| 5.6 | Hiring package (4 job posts) | ✅ | `_master-3/05-HIRING-PACKAGE-V1.md` |
| 5.7 | Hiring pipeline status | 🟡 founder-action | TBD |
| 5.8 | Pakistani lawyer profile | 🟡 founder-action | post-engagement |
| 5.9 | Successor framework | ✅ | `_master-3/20-SUCCESSOR-FRAMEWORK.md` |
| 5.10 | Team photos (post-hire) | 🔴 future | post-team-formation |

---

## 8 · Section 06 · Market

| # | Document | Status | Where |
|---|----------|--------|-------|
| 6.1 | Market size analysis (TAM · SAM · SOM) | ✅ | Pitch deck Slide 6 + FAQ A.4 |
| 6.2 | Competitor analysis | 🟡 founder-action | TBD · 1-pager comparison |
| 6.3 | Pakistani EdTech landscape | ✅ | FAQ A.1 + A.3 |
| 6.4 | Customer interview synthesis | 🔴 alpha-pending | per `_master-3/31-CUSTOMER-INTERVIEW-SCRIPT.md` |
| 6.5 | User personas (3-5 archetypes) | 🔴 alpha-pending | post-interviews |
| 6.6 | Sub-tutor market analysis | 🟡 founder-action | TBD |
| 6.7 | Pricing comparison (Khan · Sabaq · Coursera) | 🟡 founder-action | TBD · table |
| 6.8 | Pakistani K-12 stats (PSLM · UNESCO) | 🟡 founder-action | research compiled |
| 6.9 | International expansion plan | ✅ | FAQ G.2 |

---

## 9 · Section 07 · Operations

| # | Document | Status | Where |
|---|----------|--------|-------|
| 7.1 | 30-day execution sprint plan | ✅ | `_master-3/19-30-DAY-SPRINT-PLAN.md` |
| 7.2 | Sprint S0 ticket list (25 tickets) | ✅ | `_master-3/22-SPRINT-S0-TICKETS.md` |
| 7.3 | Code review checklist | ✅ | `_master-3/23-CODE-REVIEW-CHECKLIST.md` |
| 7.4 | Performance review templates | ✅ | `_master-3/25-PERFORMANCE-REVIEWS.md` |
| 7.5 | Notification templates (4 channels) | ✅ | `_master-3/10-NOTIFICATION-TEMPLATES.md` |
| 7.6 | WhatsApp Business reply playbook | ✅ | `_master-3/15-WHATSAPP-REPLY-PLAYBOOK.md` |
| 7.7 | Standup + review templates | ✅ | `_master-3/16-STANDUP-REVIEW-TEMPLATES.md` |
| 7.8 | Quarterly investor call template | ✅ | `_master-3/28-QUARTERLY-INVESTOR-CALL.md` |
| 7.9 | Customer interview script | ✅ | `_master-3/31-CUSTOMER-INTERVIEW-SCRIPT.md` |
| 7.10 | Day-1 dev onboarding plan | ✅ | `_master-3/12-DEV-DAY1-ONBOARDING.md` |
| 7.11 | Brand guidelines | ✅ | `_master-3/17-BRAND-GUIDELINES.md` |
| 7.12 | Master index (find anything) | ✅ | `_master-3/00-MASTER-INDEX.md` |

---

## 10 · Section 08 · Investor agreements

| # | Document | Status | Where |
|---|----------|--------|-------|
| 8.1 | Term sheet (template) | 🟡 lawyer-pending | `_master-3/24-INVESTOR-LEGAL-DRAFTS.md` Doc 1 |
| 8.2 | Subscription Agreement (template) | 🟡 lawyer-pending | `_master-3/24-INVESTOR-LEGAL-DRAFTS.md` Doc 2 |
| 8.3 | NDA template | 🟡 lawyer-pending | TBD · standard mutual NDA |
| 8.4 | Investor monthly update samples | ✅ | `_master-3/16-STANDUP-REVIEW-TEMPLATES.md` Section 4 |
| 8.5 | Investor FAQ (30 Q&A) | ✅ | `_master-3/14-INVESTOR-FAQ.md` |
| 8.6 | Pitch deck speaker notes | ✅ | `_master-3/11-PITCH-DECK-SPEAKER-NOTES.md` |
| 8.7 | Investor tracker (sanitized) | ✅ | `_master-3/EHB-AI-INVESTOR-TRACKER.xlsx` (anonymized version for share) |
| 8.8 | Cooling period mechanism | ✅ | per Subscription Agreement Article 9 |
| 8.9 | Cap table (current + projected) | ✅ | Financial Model Cap Table sheet |

---

## 11 · `00-START-HERE.md` · investor welcome doc

The first file investors see in the data room:

```markdown
# Welcome to EHB AI Data Room

[Investor Name] · thank you for considering investment in EHB AI.

## Suggested reading order (90 minutes total)

If you have 5 min:
1. Read 1-pager (Section 02) · 3 min

If you have 30 min:
1. 1-pager (3 min)
2. Pitch deck (15 min)
3. Investor FAQ (12 min)

If you have 90 min:
1. 1-pager (3 min)
2. Pitch deck (15 min)
3. Investor FAQ (30 min)
4. Financial model (15 min)
5. Successor framework (15 min)
6. Term sheet draft (12 min)

If you have a full afternoon:
- Read everything · 4-5 hours total

## Key documents to review

- Section 02 · Product (architecture · code · demo)
- Section 04 · Financial (5-yr model · cap table · sensitivity)
- Section 08 · Investor agreements (term sheet · subscription · NDA)

## Questions

WhatsApp · ehb.rafi.mr@gmail.com · or schedule 1-on-1 call.

Standard process from here:
1. You review (1-2 weeks)
2. Q&A call (60 min)
3. If interested · sign Term Sheet
4. 7-day cooling period
5. Wire investment · receive share certificate

Allah hafiz · phir baat hogi.

— Muhammad Rafi · Founder
```

---

## 12 · NDA template (basic · before sharing data room)

```
MUTUAL NON-DISCLOSURE AGREEMENT

Date: [DATE]

Between:
- EHB Technologies (Pvt.) Ltd. (Company)
- [Investor Name + CNIC] (Investor)

Both parties agree to keep confidential all information shared during 
investment evaluation including:
- Business plans · strategies · roadmaps
- Financial information · projections · cap tables
- Code · architecture · technical details
- Customer lists · sub-tutor information
- Founder personal information

Term: 5 years from signing date.

Exclusions: information already public · independently developed · 
required by law.

Breach: ₨1,000,000 liquidated damages + injunction relief.

Pakistani jurisdiction · Islamabad arbitration first.

Signed:
___________ (Founder)
___________ (Investor)
___________ (Witness)
```

Pakistani lawyer reviews + finalizes before any sharing.

---

## 13 · Access management

### Per-investor folder

Don't share single folder with all investors. Each gets their own:

```
EHB-AI-DATA-ROOM/
├── investor-rafiq/  (Mr. Rafiq · ₨5L commit)
├── investor-ahmed/  (Mr. Ahmed · ₨10L commit)
├── investor-sara/   (Ms. Sara · ₨3L commit)
└── master/  (founder-only)
```

Each folder has:
- Same content (symlinked or copied)
- Audit log of who viewed what
- Easy revocation if NDA breached

### Watermarking (recommended)

Use Adobe Acrobat or Google Docs to add watermark:

```
"CONFIDENTIAL · [Investor Name] · [Date] · NDA-Protected"
```

Discourages forwarding · provides accountability if leaked.

### Revocation triggers

Remove access if:
- NDA expired (5 years)
- Investor declined and 90 days passed
- Suspected leak detected
- Investor's situation changed (e.g., joined competitor)

---

## 14 · Investor questions you'll likely get

### Technical questions

- "Can we see the code?" → Yes · GitHub access via `1.10 + 2.10`
- "What's your tech stack?" → Per `2.3 architecture overview`
- "How do you handle scale?" → Per `2.7 self-healing infra spec`
- "What about AI hallucinations?" → Per `2.8 AI prompt library` Section 5

### Financial questions

- "When are you profitable?" → Per Cash Flow sheet · row 13
- "How are unit economics?" → Per `4.9 unit economics` (TBD post-alpha)
- "What's your AI cost?" → Per `4.11 AI cost economics` · ~$0.21/user/day at 100 users
- "Is the model conservative?" → Per Sensitivity sheet (Worst case 30% probability)

### Legal questions

- "Privacy compliance?" → Per `3.1 PDP Bill 2023` (lawyer-vetted)
- "What if data breach?" → Per `3.4 child safeguarding` + DMO Tier 6
- "Founder departure protection?" → Per `3.11 DMO governance` + `5.9 Successor framework`

### Operational questions

- "How fast is execution?" → Per `7.1 30-day plan` + `7.2 Sprint S0 tickets`
- "What about hiring?" → Per `5.6 hiring package` + `7.10 dev onboarding`
- "How do you handle complaints?" → Per `7.6 WhatsApp playbook`

---

## 15 · Founder readiness checklist (before sharing)

Before opening data room to first investor:

```
DOCUMENTATION
[ ] All Section 02 (Product) · 95%+ complete
[ ] All Section 04 (Financial) · 100% complete
[ ] All Section 07 (Operations) · 95%+ complete
[ ] Section 03 (Legal) · 60%+ ready (rest TBD with lawyer)
[ ] Section 08 (Investor agreements) · 80%+ ready

ACCESS
[ ] Google Drive folder created · per-investor
[ ] NDA template ready (lawyer-finalized)
[ ] Watermarking process tested
[ ] View-only links generated
[ ] Audit log enabled

PROCESS
[ ] 00-START-HERE.md prepared per investor
[ ] Investor onboarding email template ready
[ ] Q&A schedule blocks in calendar (60 min/investor)
[ ] Senior advisor briefed
[ ] Lawyer on standby for legal questions
```

---

## 16 · Pre-share investor email template

```
Subject: EHB AI · Data Room Access for Investment Review

Asalam-o-Alaikum [Name] bhai,

Aap ne pichle hafte EHB AI me dilchaspi dikhayi · shukriya. Ab next 
qadam · investment review ke liye data room access bhej raha hu.

Attached:
- NDA · please sign + scan back
- Welcome letter (00-START-HERE.md)

Process:
1. NDA sign · WhatsApp ya email me return
2. Main personal Drive link bhej dunga (view-only)
3. Aap 1-2 hafte review karein · sawal puchein
4. Phir 60-min call · technical + legal Q&A
5. Aap committed hain to Term Sheet sign · 7-day cooling
6. Wire instructions · share certificate

Pressure nahin · jitna time chahein lijiye. Honest hu kahin agar 
sawal hain.

Ek call book karein agle hafte agar suit kare:
[Calendar link]

Allah hafiz · phir baat hogi.

— Muhammad Rafi
   Founder · EHB AI
```

---

## 17 · After investor declines

If investor reviews data room and says no:

```
[ ] Send polite "shukriya for review" message
[ ] Ask: "Honest feedback · what would have made you yes?"
[ ] Document feedback in tracker (`investor-tracker.xlsx`)
[ ] Mark "PASSED" in tracker
[ ] Maintain warm relationship for future rounds
[ ] Revoke data room access at 90 days
```

Some "no" today become "yes" 6 months later when traction shows.

---

## 18 · Common mistakes founders make

### ❌ Sending xlsx · not PDF

Investor opens model · sees formula bar · gets confused · breaks something.
**Fix:** Always send PDF version. Keep xlsx for internal use.

### ❌ Sharing GitHub publicly

Code goes viral · competitors copy · IP risk.
**Fix:** Private repo · per-investor read-only access · revoke after 90 days.

### ❌ Same Drive link for all investors

Investor A sees Investor B's name in audit log · confidentiality violated.
**Fix:** Per-investor folder · separate access.

### ❌ No NDA before sharing

Investor leaks · founder has no legal recourse.
**Fix:** NDA always · before any document shared.

### ❌ Stale documents

Founder updates pitch deck · forgets data room · investor reads old version.
**Fix:** Update both simultaneously · version control filenames.

### ❌ Over-sharing financial details

Founder shares 100% transparency · investor over-analyzes minor issues.
**Fix:** Share what's needed · not everything · founder controls narrative.

---

## 19 · Update protocol

This data room updates:
- **Monthly** with KPI numbers (if alpha live)
- **Quarterly** with strategic updates (revenue · user growth)
- **On major changes** (new hire · pivot · regulatory issue)

Founder signs off on each update before re-sharing.

---

## 20 · Founder time investment

Initial setup: **1 day** (8 hours)
- 4 hr · upload all existing `_master-3` docs
- 2 hr · gather founder personal docs (CNIC · bank · etc.)
- 1 hr · create per-investor Drive folders
- 1 hr · prepare NDA + welcome letter templates

Ongoing: **2-3 hr/month**
- Update KPI numbers
- Add new investors · revoke old access
- Monthly investor digest

---

## Version log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-09 | Initial · 50+ document checklist · 8 sections · investor process |

---

*EHB AI · Investor Data Room Checklist v1.0 · 2026-05-09 · author: Claude*
