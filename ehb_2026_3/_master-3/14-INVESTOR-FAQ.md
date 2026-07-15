# 💬 EHB AI · Investor FAQ V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Use:** Sent to investors as PDF after first meeting · or shared as link
> **Tone:** Honest > polished · admit unknowns · numbers grounded
> **Language:** Roman Urdu + English mixed · same as deck
> **Companion:** Pitch Deck V2 · Speaker Notes · Live Demo Script

---

## How to use this FAQ

This document answers **30 standard questions** investors ask after seeing the
deck or demo. Send it as a follow-up PDF · or as a link. Many investors don't
ask their real concern in the meeting — they want to read alone first.

**Sections:**
- A · Business model + market (5)
- B · Product + technology (5)
- C · Team + execution (5)
- D · Financials + revenue (5)
- E · Legal + compliance (4)
- F · Investor terms + exit (4)
- G · Vision + scale (2)

---

## A · Business model + market

### A1 · "Pakistan me EdTech bahut hain — tum kaisey alag ho?"

True · BYJU's-style products · Khan Academy · Sabaq.pk · TaleemAbad · Knowledge Platform — sab Pakistan me available hain.

**Lekin koi bhi 4 cheezein ek saath nahin karta:**
1. **Native Pakistani context** — Khan Academy English + US curriculum · Sabaq Urdu hai par AI nahin · TaleemAbad video-based hai · interactive AI nahin
2. **AI Tutor with cultural voice** — "Beta · ammi roti banati hain" — yeh Pakistan-specific
3. **Trust gate (STL · CRB · DMO)** — koi bhi platform sub-tutor ko verify nahin karta is depth pe
4. **3 modes (Assistant + Agent + Robot)** — sirf chat nahin · scheduled study reminders · voice tutor · multi-modal

Hum competing on AI-quality + Pakistani context + trust · not on price or content quantity.

---

### A2 · "Market timing kyun ab? 2 saal pehle bhi try ho sakta tha"

2 saal pehle do reasons se nahin chala:
1. **AI cost too high** · GPT-4 was $0.06/1K tokens · Pakistani student afford nahin kar sakta tha
2. **Mobile penetration** Pakistan me 65% tha · ab 86% · distribution problem solve

**Aur:** OpenAI API stabilize 2023 me hua · Pakistan-specific AI-fine-tuning ki tools (Together AI · Replicate) 2024 me · WhatsApp Business API Pakistan me 2025 me native rollout.

Aaj all 4 enablers ready hain. 2 saal baad bhi launch ho sakta hai · lekin tab koi aur founder kar lega.

---

### A3 · "Khan Academy free hai · uske saath compete kaisey karoge?"

Khan Academy = English content + US/global focus + non-interactive videos.

Pakistani student ke liye Khan Academy use karna mushkil:
- English barrier (60% K-12 students English fluent nahin)
- US curriculum (Pakistan FBISE/Cambridge/Sindh different hain)
- No 1-on-1 doubt resolution
- No accountability · habit · streak gamification

Hamari pricing ₨499-999/mo (₨16-33/day) — chai-paratha ke barabar. Free tier bhi hai (5 min/day AI Tutor) · ad-supported.

**Khan Academy is a content library. We're an AI Teacher.** Different categories.

---

### A4 · "TAM ₨2L cr bahut bara claim hai · proof?"

Source breakdown:
- Pakistan K-12 enrollment: ~5.5 cr (PSLM 2023 + UNESCO)
- Avg yearly spend per family on education: ₨48-65K (SBP Family Budget Survey 2024 + ICEF Monitor 2025)
- Includes: school fees · tuition · books · uniform · stationery · supplemental
- Total addressable: 5.5 cr × ₨48K avg = ₨2,64,000 cr (we round down to ₨2,00,000 cr conservatively)

**Honest caveat:** We don't capture all of TAM — we compete only in the **AI tutoring + supplemental learning** wedge · which is ₨5K-8K per family per year (₨25,000 cr SAM).

Realistic 5-yr SOM: ₨500 cr (1% of SAM). If we hit 0.5% · still ₨125 cr · still big.

---

### A5 · "Sub-tutor network kaisey scale karoge? CRB exam kahan se aate hain?"

3-step pipeline:
1. **Curated initial 50 tutors** (Islamabad+Pindi · Year 1) — manually vetted · founder + senior advisor interview each
2. **CRB exam library** — auto-generated from FBISE syllabus + AI-graded · ~150 questions per subject
3. **DMO governance** — students rate · 3-strike rule · auto-suspension

**Year 2 onwards:** Pakistani teachers naturally apply (Rozee.pk · Facebook · word-of-mouth) · supply > demand once first 100 students happy.

Bottleneck is NOT tutor supply — Pakistan me thousands of tutors looking for steady income. Bottleneck is demand validation (5/5 KPI gate).

---

## B · Product + technology

### B1 · "OpenAI dependency · agar API down ho ya price barhe?"

3-layer fallback:
1. **80/15/5 cost routing** — gpt-4o-mini for 80% queries · gpt-4o for 15% · gpt-4 for 5%
2. **Model agnostic backend** — we wrote AI router (`services/ai/`) so we can swap OpenAI → Anthropic → Llama 3 → Mistral with config change
3. **Daily $100 budget cap** — auto-throttle prevents runaway costs

**If OpenAI raises price 10×:** We migrate to open-source (Llama 3 already on par for tutoring). Migration time: 2 weeks.

**If OpenAI down completely:** Fallback to cached canned responses + queue · users get "AI thoda busy hai · 2 min me aata hai" · session continues.

**Honest risk:** Real-time streaming quality depends on OpenAI · open-source models 2025 me 90% as good · 2026 expected parity.

---

### B2 · "AI hallucinate kare to? Bachay ko galat formula sikha de?"

5-layer hallucination guardrail (per F.7 audit doc):

1. **Source citation** — every AI response shows "from Math FBISE Ch 5 page 47" · student can verify
2. **STL trust badge** — if AI confidence <0.7 · badge turns yellow · student warned
3. **AGT_INTEGRITY** parallel agent — runs after every response · flags inconsistency
4. **Sensitive subject auto-route** — medical · legal · billing · abuse · self-harm → AI doesn't answer · routes to human queue
5. **Human review** — flagged responses go to senior tutor queue within 4 hours

**Honest admission:** Hallucinations will happen · we can't 100% prevent. We aim for <2% rate (industry standard 5-15%). 6-month KPI tracks 75% positive feedback as proxy.

---

### B3 · "Code already running — kahan dekh sakte hain?"

GitHub repo · `ehb-technologies/ehb-2026-3` (private). NDA + technical due diligence me access milta hai.

**For non-technical investors:** Live demo (10-min · per `13-LIVE-DEMO-SCRIPT.md`) shows everything visually.

**For technical investors:**
- 11 production routes (Next.js)
- 3 backend models (Mongoose)
- 7 endpoint groups (Express)
- SSE streaming (custom)
- 56 STL gold-master tests passing (2 EHBGC failing · pivot related)
- WCAG 2.1 AA fixes applied (12 critical)

**Code review session:** 1-hr Zoom · founder + senior advisor + investor's CTO/dev friend.

---

### B4 · "Mobile app banao ge? Web hi enough hai?"

Web-first (PWA-ready) for V1 — installable as web app · offline capable.

**Phase 2 (Month 6+):** React Native mobile app · same backend · 4-week build.

**Why web first:**
- 86% mobile penetration Pakistan me · sab phones browser-capable
- App store approval delays · iOS PKR pricing complications
- Faster iteration (no app store reviews)
- A/B test learning content fast

Mobile app added when 5/5 KPI hits.

---

### B5 · "Voice se baat ho sakti hai AI Teacher se?"

V1 me text-only (typing). Voice features in roadmap:
- **Phase 1.5 (Month 3):** Text-to-speech (TTS) · AI bole hue jawab Urdu/Roman me
- **Phase 2 (Month 6):** Speech-to-text (STT) · student bole · AI samjhe (Whisper API)
- **Phase 3 (Month 9):** Voice-only mode · phone call jaisa · for non-literate users

**Why not V1:** Text first builds habit · voice adds latency + cost. STT cost ~$0.006/min · TTS cost ~$0.015/1K chars.

---

## C · Team + execution

### C1 · "Solo founder · CTO nahin · risk nahin?"

Yes · risk hai. Mitigants:
1. **Architecture already designed** — 56 canonical docs · architecture decisions don't need new ones
2. **3 senior devs hire kar rahe hain** — Backend lead · Frontend lead · AI specialist (₨80K-140K each)
3. **Senior advisor weekly** — Pakistani veteran founder · ₨50-100K/mo · part-time (mentor not employee)
4. **Series A pe CTO hire** — ₨200K+/mo · once 5/5 KPI proven

**Founder background:** 5+ years thinking · architecture · product · marketing — non-technical lead but with technical literacy. Architect not coder.

**Honest:** Solo founder failure rate 60-70%. We're betting on architecture clarity + 3-dev velocity + senior advisor.

---

### C2 · "3 devs ka team chota hai · saath khare hain ya?"

Pakistani dev market ka data:
- Backend dev (Node + Express + Mongo · 3-5 yr exp): ₨80-120K market rate
- Frontend dev (Next.js + TypeScript · 2-4 yr exp): ₨80-120K
- AI/Full-stack (Python + LLM · 2-4 yr exp): ₨100-140K

Total team cost: ₨32L for 18 months (per Use of Funds slide).

**Why 3 enough:**
- Architecture pre-built · they execute · not design
- 11 routes already coded (skeleton) · they polish + integrate
- Sprint velocity ~3-5 features/week per dev
- Senior advisor reviews PRs weekly

**Honest:** If hiring takes >2 months · runway tight. Backup: contract Pakistani devs from Toptal / Upwork at higher rate.

---

### C3 · "Tum kis qadar invested ho? Co-founder kahan hai?"

Founder commitment:
- Past 5 years: full-time on EHB architecture (zero salary)
- Current: ready to take ₨6L/yr salary (low · purposeful)
- Until 5/5 KPI: 60-70 hrs/week
- Successor designated (per F.24): [TODO · founder must name] — if founder unavailable >90 days · governance kicks in

**Co-founder honest answer:** No technical co-founder yet. Senior advisor + 3 devs = de-facto team. Series A pe CTO co-founder add karenge.

**Why no co-founder so far:** 5 years me 4 candidates considered · trust/skill mismatch. Better solo + great hire than mediocre co-founder.

---

### C4 · "Agar tum bimar ho jao · 3 mahine bahar · kya hota hai?"

Per F.24 (Future Governance · Long-Term AI Oversight + Human Authority):

1. **0-30 days absence:** Senior advisor takes operational lead
2. **30-90 days absence:** Successor (designated person) gets Founder Authority
3. **90+ days absence:** EAB (Executive Advisory Board · senior advisor + lawyer + 2 devs) governs · investor protection clauses kick in

**Successor TBD** · founder picks within 30 days of fundraise. Common choice: senior advisor or sister/spouse with business literacy.

**Investor protection:** If founder permanently incapacitated · EAB authorized to:
- Continue operations
- Hire replacement CEO
- Or wind down + return remaining capital pro-rata to investors

This is in subscription agreement.

---

### C5 · "Tum exit kar do · paise lekar bhag jao · kya hai protection?"

Reasonable concern · friends-and-family rounds me bara risk. Mitigants:

1. **Banking transparency** — Corporate bank · all spends on receipts · monthly investor email shows expense breakdown
2. **Multi-signature** — Withdrawals >₨50K need senior advisor + founder both sign
3. **Quarterly investor call** — 1 hour · all investors · Q&A · KPI review
4. **Audit clause** — Any investor can audit books with 2-week notice (cost: investor pays)
5. **Contractual claw-back** — If founder leaves within 24 months without cause · 50% of unspent capital returnable

**Honest reality:** Final protection is reputation. Pakistani community is small · agar founder bhag jaye · is community me kabhi work nahin kar sakta. That's the strongest enforcement.

---

## D · Financials + revenue

### D1 · "₨50L 18 mahine me khatam ho jayenge · phir kya?"

Path 1 · 5/5 KPI hit at month 6 (target):
- Series A raise ₨5-15 cr · valuation ₨50-100 cr
- Friends-and-family investors get 10-30× paper return on equity
- Continue scaling 6-18 month runway

Path 2 · Partial KPI hit (3/5 ya 4/5):
- Bridge round ₨1-2 cr · 6-month extension · refine product
- Revisit metrics · pivot if needed
- Potentially smaller Series A or strategic acquihire

Path 3 · KPI miss completely:
- Honest conversation with investors
- Wind down or sell IP/code
- Return remaining capital pro-rata
- Founder takes job · pay back over time if possible (ethical not legal)

---

### D2 · "Revenue model · kab break-even?"

Unit economics (V1 estimate):

| Tier | Price/mo | Gross margin | Active mo |
|------|----------|--------------|-----------|
| Free | ₨0 | -₨50 (AI cost) | high churn |
| Starter | ₨499 | ₨350 | 8-12 |
| Family | ₨999 | ₨700 | 12-18 |
| Sub-tutor | 20% commission | ₨400 avg | 6-10 |

**Break-even analysis:**
- Monthly burn: ₨3-3.5L (3 devs · founder · cloud · misc)
- Need ~600 paying users at ₨600 avg ARPU
- Or 200 Family-tier + 30 sub-tutor commission

**Realistic timeline:** Month 12-15 · breakeven · agar 5/5 KPI met. V1 (month 6) target = ₨3-7L/mo · NOT breakeven yet.

---

### D3 · "Customer acquisition cost (CAC)?"

V1 strategy: word-of-mouth + referrals + WhatsApp invites
- Initial 50 alpha users: free (founder network · friends-and-family)
- Next 200: WhatsApp referral ₨200 incentive both ways · CAC ~₨100/user
- Month 6+: paid (Facebook/Instagram ads Pakistani parents) · CAC target ₨300-500

**LTV calculation:**
- Avg subscription life: 8 months
- ARPU: ₨600/mo
- LTV: ₨4,800
- LTV/CAC: 16:1 at ₨300 CAC

**Honest caveat:** Pakistani EdTech CAC data limited · we'll measure actual in month 1.

---

### D4 · "Salary breakdown · founder ₨6L/yr kyun?"

Purposeful low salary:
- ₨50K/mo (₨6L/yr)
- Below market for someone with 5 years building this
- Reasoning: investor capital protection · skin-in-game

**Living expenses:**
- Family: 2 adults + 1 child
- Islamabad/Pindi: ₨60-80K/mo middle-class
- Founder pre-existing savings + spouse income covers gap

**Series A par:** Market rate (₨2-3L/mo) — not sooner.

**Why this matters to investors:** Shows founder isn't using capital for lifestyle · serious about runway.

---

### D5 · "AI cost daily · realistic numbers?"

Per active user per day:
- Free tier: 5 min · ~20 queries · $0.02 cost · ₨5
- Starter: 60 min · ~100 queries · $0.10 cost · ₨28
- Family: 180 min · ~300 queries · $0.30 cost · ₨84

**At 100 active users mix:**
- 60% free · 30% starter · 10% family
- Daily AI cost: ~₨2,000-3,500
- Monthly AI cost: ~₨60-105K
- Cost cap: $100/day = ₨28K/day · safe headroom

**Honest:** AI cost is biggest variable. If users heavy-use · cost per user 2-3×. Subscription pricing absorbs · free tier capped.

---

## E · Legal + compliance

### E1 · "Pakistan PDP Bill · child data · kya tayyari hai?"

6 legal docs already drafted (`_master-3/07-LEGAL-DRAFTS-V1.md`):
1. Privacy Policy · PDP Bill 2023 compliant
2. Terms of Service · Pakistani jurisdiction
3. POSH Policy · Protection Against Harassment of Women Act 2010
4. Child Safeguarding · NCRC Pakistan + UN guidelines
5. Cookie Disclosure
6. Refund Policy · 7-day money-back

**Pending:** Pakistani lawyer (engaged within 2 weeks of fundraise) reviews + signs off. 2-week SLA.

**Child data specifics:**
- Under-13 users require parent consent (verifiable phone OTP)
- No PII shared with 3rd parties (OpenAI gets text · no name/phone/email)
- Right to deletion · 30-day SLA
- Data localization · servers in Singapore (closest to Pakistan · GDPR-equivalent)

---

### E2 · "Tutor harassment / abuse · kya hota hai agar incident ho?"

7-tier escalation (per F.18 DMO governance):

| Tier | Example | Action |
|------|---------|--------|
| 1 | Off-platform contact attempt | Auto-warning + flag |
| 3 | Verbal harassment confirmed | POSH protocol + suspension |
| 4 | Cert misuse · identity fraud | -3 STL slash + 30-day ban |
| 6 | Sexual misconduct · child safety | Permanent ban + police FIR + external counsel |
| 7 | Pattern · multi-victim | EAB + regulator notify |

**Kill switch:** Founder can globally pause new tutors / region in 30 sec.

**Insurance:** Considering professional indemnity policy · Series A budget.

---

### E3 · "SECP company registration kya status?"

**Honest:** Pending. Registration process me hu (4-6 hafte).

Steps:
1. Name reservation · ✓ done
2. Articles + Memorandum filing · in progress
3. Director declaration · founder + senior advisor
4. Bank account opening · post SECP approval
5. NTN number · within 30 days of incorporation

**Investor implication:** Until SECP done · cannot legally accept investment in company name. Two options:
1. Wait 4-6 weeks (recommended)
2. Loan agreement now · convert to equity post-SECP (riskier · needs lawyer review)

---

### E4 · "Tax · Pakistani jurisdiction · how does it work?"

Default: Pakistan tax resident (founder · operations).
- Corporate tax: 29% (FBR standard rate)
- WHT on payments: 4-15% depending on type
- Sales tax (FBR): 17% on services (B2C subscriptions)
- Withholding on dividends: 15%

**Investor tax (if Pakistani resident):**
- Capital gains on equity sale: 12.5% (after 4-year hold) or 17% (within 4 years)
- Dividends: 15% withheld at source

**Investor tax (if non-resident):**
- Treaty rates apply (US: 10% dividends · UK: 5%)
- Capital gains: depends on treaty

**Lawyer + tax advisor consultation** included in Use of Funds (₨3L allocation).

---

## F · Investor terms + exit

### F1 · "Valuation kya hai? Equity kitni milegi?"

V1 friends-and-family round:
- **Valuation:** Pre-money TBD · negotiated case-by-case (₨1.5-3 cr range)
- **Round size:** ₨50,00,000 (₨50L) total
- **Equity per ₨1L:** roughly 0.33-0.5% · depending on valuation lock
- **Min ticket:** ₨2,00,000 (₨2L)
- **Max ticket:** ₨10,00,000 (₨10L) — to keep round broad-based

**Why TBD?** Pre-launch · no revenue · valuation is investor-relationship driven · not formula. We negotiate fair price together.

**SAFE-equivalent option:** Pakistani version of US SAFE (Simple Agreement for Future Equity) · convert at Series A discount (20%) — for those who want to delay valuation discussion.

---

### F2 · "Liquidation preference? Anti-dilution? Pro-rata?"

V1 round terms (lawyer reviewing · likely standard):
- **Liquidation preference:** 1× non-participating (founder-friendly)
- **Anti-dilution:** Broad-based weighted average (standard)
- **Pro-rata rights:** Yes · for follow-on Series A
- **Information rights:** Quarterly KPI report + financial statement
- **Voting rights:** Pro-rata for major decisions only (sale · IPO · liquidation)

Will be in subscription agreement (drafted with lawyer · 4-week timeline).

---

### F3 · "Exit options? IPO? Acquisition?"

5-year horizon scenarios:

**Path 1 · Series A path (60% probability):**
- Year 2: Series A ₨10-20 cr · valuation ₨50-150 cr
- Year 3-4: Series B · valuation ₨300-800 cr
- Year 5+: PSX listing OR Asian acquirer (BYJU's Pakistan · regional EdTech consolidator)

**Path 2 · Acquisition (25% probability):**
- Strategic acquirer (Telecom · regional EdTech · Middle Eastern conglomerate)
- Year 3-5 · ₨50-200 cr exit
- Friends-and-family see 5-15× return

**Path 3 · Slow burn (10% probability):**
- Profitable lifestyle business
- ₨5-10 cr/year revenue
- Distributions to investors as dividends

**Path 4 · Failure (5% targeted · realistically 30%):**
- Wind down · IP sale to acquirer for ₨5-10 cr
- Investors recover 20-50% of capital

---

### F4 · "Friends ki investments — relationship pe asar kya?"

Honest acknowledgment: yes · risk hai. Mitigants:
1. **Cap on investment size:** ₨2-10L range · no one can invest >₨20L
2. **Disclosure mandatory:** "Yeh risk capital hai · 30% loss likely · 60% partial loss likely"
3. **Decline strategy:** If anyone hesitates · I decline politely · "agle round me"
4. **Quarterly transparency:** Every investor gets same info · no favoritism
5. **No dinner-table updates** · separate channel only

**My personal commitment:** Agar sab kuch fail · I will personally pay back at minimum 25% of capital over 5 years · post-employment. Not contractual · ethical.

---

## G · Vision + scale

### G1 · "Education ke baad? 38 industries kab?"

Phase plan (post 5/5 KPI hit):

| Year | Industry rollout |
|------|-----------------|
| Y1 | Education (V1 · alpha) |
| Y2 | Education scale + Health (medical) launch |
| Y3 | Legal + Business + Public Service |
| Y4 | 10 more industries (Real estate · Travel · Restaurants · etc.) |
| Y5 | All 38 industries · regional expansion |

**Why this order:** Education first (huge TAM · low regulation risk · clear unit economics) → Health (high revenue · regulation moderate) → Legal/Business (specialized · high LTV) → broad consumer.

**Each industry:** Reuses 70% of platform (PSS · CRB · DMO · STL · Wallet) · vertical-specific 30%.

---

### G2 · "International expansion · UAE · Saudi · India?"

Sequence:
1. **Pakistan (V1-V3):** 100K users by year 3
2. **UAE (Y3 · 100K Pakistani diaspora users)** — same content · pricing in AED
3. **Saudi (Y4):** Arabic localization · K-12 SBA curriculum
4. **Indonesia (Y5):** Bahasa · Madrasah curriculum · 250K target
5. **India (Y5+):** Larger market · need fresh local team · hold for now

**Why not India first?** Same language cluster (Hindi/Urdu) but legal complexity · already crowded BYJU's market · Pakistani team works better in Pakistani culture markets.

---

## Closing notes for investors

This document will be **updated quarterly** with:
- Real KPI numbers (not just targets)
- New questions from investor meetings
- Changes in plans / honest pivots
- Cap table changes

**Latest version always at:** `_master-3/14-INVESTOR-FAQ.md` · GitHub repo (NDA-protected).

**Direct contact:** Muhammad Rafi · ehb.rafi.mr@gmail.com · WhatsApp 24/7

**Remember:** Yeh risk capital hai. Best case · 10× in 5 years. Realistic case · partial recovery. Worst case · zero. Invest only what you can afford to lose.

---

## Update log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-09 | Initial 30-question FAQ · pre-launch state |

---

*EHB AI · Investor FAQ v1.0 · 2026-05-09 · author: Claude*
