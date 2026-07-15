# 🚀 EHB EXECUTION DATA REQUEST · MASTER FILE

> **Purpose:** Founder-fillable single-source data collection for Execution Phase.
> **Per founder directive:** Architecture LOCKED at 96-98%. Stop expansion. Start execution.
> **Use:** Founder fills sections P0 first (critical-path) · then P1 (30d) · then P2 (90d).
> **Last action after fill:** Claude generates `MASTER EXECUTION OS + MES ROADMAP v1.0` from this data.
> **Format:** `[ FILL HERE ]` placeholders. Aap apni jagah type kar dein OR voice notes me bata dein.
> **Date:** 2026-05-08

---

## 🟥 P0 · CRITICAL-PATH (must fill this week — blocks everything else)

### 0.1 · Final scope-lock for MVP V1 (the most important decision in this file)

| Q | Answer |
|---|---|
| Industries in V1 | Education ONLY · OR Education + Health · OR Education + Health + Business · OR all 38 → **[ FILL ]** |
| Target country V1 | Pakistan only · OR PK + UAE shadow → **[ FILL ]** |
| Target user count V1 (90-day) | 100 · 500 · 1,000 · 5,000 → **[ FILL ]** |
| Pilot cities | List exactly which cities (5 default) → **[ FILL ]** |
| Pilot Subs (franchises) | 5 names + city + sub-type (Sub-Tutor / Sub-Academy / Sub-Online) → **[ FILL ]** |
| Free vs paid for V1 | All free Phase 1 · OR ₨X/month paid · OR freemium → **[ FILL ]** |
| Languages V1 | English + Urdu · OR English only · OR + Arabic → **[ FILL ]** |

---

### 0.2 · Founder profile

| Q | Answer |
|---|---|
| Full legal name | **[ FILL — already known: Muhammad Rafi · confirm if any change ]** |
| CNIC available + verified | YES / NO → **[ FILL ]** |
| Founder PSS L8 documents ready | CNIC · NTN · address · selfie · business proof · video KYC → which ones ready? **[ FILL ]** |
| Weekly hours available for EHB | 10 / 20 / 40 / 60+ hours/week → **[ FILL ]** |
| Daily decision SLA | Same-day · 24h · weekly slot only → **[ FILL ]** |
| Preferred meeting time | Morning · Afternoon · Evening · Night PK time → **[ FILL ]** |
| Communication channel | WhatsApp · Email · Slack · Discord · this Cowork chat → **[ FILL ]** |
| Co-founder(s)? | None · OR list names + role + equity % → **[ FILL ]** |

---

### 0.3 · Legal entity status

| Q | Answer | Notes |
|---|---|---|
| EHB Technologies (Pvt.) Ltd. registered with SECP? | YES / NO / IN-PROGRESS → **[ FILL ]** | Required for bank account · invoicing · MoUs |
| Registration number / CUIN | **[ FILL ]** | If registered |
| NTN active? | YES / NO → **[ FILL ]** | Required for sales tax · banking |
| Corporate bank account opened? | YES / NO / IN-PROGRESS → **[ FILL ]** | Which bank? |
| Bank name + branch | **[ FILL ]** | |
| IBAN | **[ FILL — if you want me to wire payment instructions ]** | optional |
| Registered office address | **[ FILL ]** | per SECP filing |
| Sales tax registration | YES / NO / N-A | |

---

### 0.4 · Financial capital + burn rate

| Q | Answer |
|---|---|
| Available capital RIGHT NOW (PKR or USD) | **[ FILL — round to nearest 1L PKR ]** |
| Monthly burn budget · Phase 1 (next 6 months) | **[ FILL — e.g., ₨2L · ₨5L · $5K · $15K ]** |
| Founder personal injection plan | One-time amount + monthly contribution → **[ FILL ]** |
| Investor status | None · friends&family round · seed in progress · seed closed → **[ FILL ]** |
| Investor amounts committed | Names (or anon) + amounts → **[ FILL ]** |
| Runway (months at current burn) | **[ FILL — months ]** |
| Hard floor (lowest acceptable bank balance) | **[ FILL — e.g., ₨5L emergency reserve ]** |
| Affordable per-dev salary (PKR/month) | Junior ₨60-90K · Mid ₨120-180K · Senior ₨220-350K → which tier? **[ FILL ]** |
| Affordable cloud + AI API budget (USD/month) | $200 · $500 · $1,500 · $3,000 → **[ FILL ]** |

---

### 0.5 · Hiring decisions (3 devs · breached May 7 deadline)

| Role | Need? | Salary offer/mo | Source candidate? | Start date target |
|---|---|---|---|---|
| Junior Backend Dev (Node + Mongo) | Y/N → **[ FILL ]** | **[ FILL PKR/mo ]** | YES (name) / NO (post job) → **[ FILL ]** | **[ FILL ]** |
| Junior Frontend Dev (Next.js + Tailwind) | Y/N → **[ FILL ]** | **[ FILL ]** | **[ FILL ]** | **[ FILL ]** |
| Junior AI/Full-stack Dev (OpenAI + prompt eng) | Y/N → **[ FILL ]** | **[ FILL ]** | **[ FILL ]** | **[ FILL ]** |
| **Hiring channel preference** | Rozee.pk / LinkedIn / referral / NUST/FAST campus / Founder network → **[ FILL ]** | | | |
| **Onboarding location** | Remote-first · OR specific city office → **[ FILL ]** | | | |
| **Equity for early hires** | YES (% range) / NO / Maybe → **[ FILL ]** | | | |

---

### 0.6 · Infrastructure accounts (do these exist? need credit card on file)

| Service | Account exists? | Owner email | Credit card on file? |
|---|---|---|---|
| GitHub Organization (`ehb-technologies` or other) | Y/N → **[ FILL ]** | **[ FILL ]** | n/a (free org) |
| DigitalOcean | Y/N → **[ FILL ]** | **[ FILL ]** | Y/N → **[ FILL ]** |
| OpenAI API | Y/N → **[ FILL ]** | **[ FILL ]** | Y/N → **[ FILL ]** |
| Anthropic API (optional) | Y/N → **[ FILL ]** | | |
| Domain registrar | Which domain? `ehb.com` / `ehb.pk` / other → **[ FILL ]** | | |
| Domain DNS (Cloudflare?) | Y/N → **[ FILL ]** | | |
| Email (Google Workspace) | Y/N → **[ FILL ]** | | |
| MongoDB Atlas | Y/N → **[ FILL ]** | | |

---

### 0.7 · Codebase ground truth

I see in `/sessions/.../ehb_2026_3/`:
- `apps/web/` (Next.js 14)
- `apps/mobile/` (folder · skeleton?)
- `services/api/` (Express + Mongoose)
- `services/ai/` · `services/ai-core/` · `services/ai-modules/` · `services/worker/`
- 19 Mongo models · 17 API routes · 58 STL gold-master tests
- `ehb-status.json` says Phase 1 + Phase 2 complete (last update April 2026)

**Need answers:**

| Q | Answer |
|---|---|
| Is this code on GitHub now? | YES (org + repo URL) / NO (only local) → **[ FILL ]** |
| Last working commit / date | **[ FILL ]** |
| `pnpm install` runs cleanly today? | YES / NO / not tested → **[ FILL ]** |
| `pnpm seed` ran successfully ever? | YES / NO → **[ FILL ]** |
| `pnpm test:stl` passes 58/58 today? | YES / NO / unknown → **[ FILL ]** |
| Any production deployment exists? | DO / Fly.io / Vercel / NONE → **[ FILL ]** |
| Live URL? | **[ FILL or NONE ]** |
| Mobile app status | Skeleton only · OR partial · OR functional → **[ FILL ]** |
| Codebase audit needed? | YES / NO → **[ FILL ]** (I recommend YES before any feature work) |

---

## 🟧 P1 · IMPORTANT (within 30 days)

### 1.1 · Pilot launch logistics

| Q | Answer |
|---|---|
| 5 Pilot Sub names + cities + contact persons | **[ FILL — 5 rows ]** |
| Existing teacher/tutor network you can recruit | Estimate count → **[ FILL ]** |
| Initial 100-500 students from where? | Existing network · ad spend · ministry · social → **[ FILL ]** |
| JazzCash merchant account status | YES / IN-PROGRESS / NO → **[ FILL ]** |
| Easypaisa merchant account status | YES / IN-PROGRESS / NO → **[ FILL ]** |
| Stripe / international gateway (for Phase 2 UAE) | Optional now → **[ FILL ]** |
| Pilot start date (MVP-V1 GO live) | **[ FILL — month/year target ]** |
| Customer support model | 1 person WhatsApp · OR call center · OR self-serve only → **[ FILL ]** |

---

### 1.2 · Government + ministry contacts

| Body | Pre-existing introduction? | Priority |
|---|---|---|
| MOFEPT (federal curriculum) | Y/N · contact name? → **[ FILL ]** | T2 within 12 mo |
| FBISE (federal exam board) | Y/N · contact? → **[ FILL ]** | T1 within 6 mo |
| PCTB (Punjab curriculum) | Y/N · contact? → **[ FILL ]** | T2 within 12 mo |
| HEC (universities) | Y/N · contact? → **[ FILL ]** | T1 within 6 mo |
| NAVTTC (vocational) | Y/N → **[ FILL ]** | Phase 2 |
| Wafaq-ul-Madaris | Y/N → **[ FILL ]** | Phase 3 |
| Provincial education depts | Y/N · which? → **[ FILL ]** | Phase 2 |
| KHDA / ADEK (UAE Phase 3) | Y/N → **[ FILL ]** | Phase 3 |

---

### 1.3 · Compliance + legal documents

| Document | Status |
|---|---|
| Privacy Policy (PDP Bill compliant) | drafted · reviewed · published → **[ FILL ]** |
| Terms of Service | **[ FILL ]** |
| Child safeguarding policy | **[ FILL ]** |
| POSH policy (mandatory K-12 work) | **[ FILL ]** |
| Data Processing Agreement template (for ministry MoUs) | **[ FILL ]** |
| Founder ICCT / ICT Authority registration (data controller) | **[ FILL ]** |
| Legal counsel engaged? | YES (firm name) / NO / friend lawyer → **[ FILL ]** |
| Trademark "EHB" registered? | YES / NO / IN-PROGRESS → **[ FILL ]** |

---

### 1.4 · Vendor + service decisions

| Service | Decision needed |
|---|---|
| Email transactional (SES · SendGrid · Mailgun) | **[ FILL ]** |
| SMS gateway (PK provider) | **[ FILL ]** |
| KYC provider for L4+ (Jumio · Onfido · NADRA Verisys) | **[ FILL ]** |
| Identity / video KYC | **[ FILL ]** |
| Object storage region (DO Spaces · S3 PK region · Wasabi) | **[ FILL ]** |
| Monitoring + logs (Grafana Cloud · Datadog · self-host) | **[ FILL ]** |
| Error tracking (Sentry?) | **[ FILL ]** |
| Customer support tooling (HelpScout · Crisp · WhatsApp Business API · custom) | **[ FILL ]** |

---

## 🟦 P2 · STRATEGIC (within 90 days)

### 2.1 · Brand + go-to-market

| Q | Answer |
|---|---|
| Brand voice (formal · friendly · academic) | **[ FILL ]** |
| Logo finalized? | Y/N → **[ FILL — share file if Y ]** |
| Marketing budget (first 6 mo) | **[ FILL ]** |
| Social media handles secured | FB / IG / X / YouTube / TikTok / LinkedIn → which? → **[ FILL ]** |
| Content team in-house or freelance | **[ FILL ]** |
| Initial PR / launch announcement plan | **[ FILL ]** |

---

### 2.2 · Business model choices

| Q | Answer |
|---|---|
| Revenue model V1 | Subscription · Pay-per-course · Free + ads · Institution license · Mixed → **[ FILL ]** |
| Pricing tier 1 (student) | ₨/month → **[ FILL ]** |
| Pricing tier 2 (institution) | ₨/month/student → **[ FILL ]** |
| Free tier scope | What features remain free? → **[ FILL ]** |
| Affiliate program activation? | YES (already locked at v3.13) · pause for now → **[ FILL ]** |
| Franchise revenue split confirmed | 50/20/10/10/10 universal · OR custom for EDU? → **[ FILL ]** |

---

### 2.3 · Founder governance

| Q | Answer |
|---|---|
| Designated Successor (per F.24 §2.3) | Name + relationship + PSS L9 status → **[ FILL ]** |
| EGC (EHB Governance Council) initial members | DMO Lead · GOC Lead · 2 external academics · 1 community rep → names? → **[ FILL ]** |
| EAB (Ethical AI Board) initial members | 3 internal + 3 external → names? → **[ FILL ]** |
| Founder weekly review meeting day/time | **[ FILL ]** |
| Monthly board / advisor meeting | Schedule → **[ FILL ]** |

---

## 🎯 P0 DECISION GRID (yes/no — one-line answers)

| # | Decision | YES/NO |
|---|---|---|
| D1 | Skip F.25 architecture · go straight to execution | **[ FILL ]** |
| D2 | Hire 3 junior devs in next 4 weeks (June 5) | **[ FILL ]** |
| D3 | Launch W1 pilot September-October 2026 (4-5 months from now) | **[ FILL ]** |
| D4 | Pause OLS (Law) and Health 100% · focus only Education | **[ FILL ]** |
| D5 | Use existing codebase (Phase 1+2 done) · NOT rewrite from scratch | **[ FILL ]** |
| D6 | Founder weekly review meeting · 1h · fixed day | **[ FILL ]** |
| D7 | First MoU target = single ministry (not multiple parallel) | **[ FILL ]** |
| D8 | Free tier for V1 first 6 months (acquire users · no monetization) | **[ FILL ]** |
| D9 | Mobile app deferred to V2 (web-first MVP) | **[ FILL ]** |
| D10 | English + Urdu only V1 · Arabic Phase 3 | **[ FILL ]** |
| D11 | Affiliate program kept active (already at v3.13 · don't waste it) | **[ FILL ]** |
| D12 | Settlement Engine zip + STL gold-master tests are V1 keepers | **[ FILL ]** |
| D13 | Approve $500/mo cloud budget + $300/mo OpenAI for Phase 1 | **[ FILL ]** |
| D14 | Approve total monthly burn budget = ₨___ (you fill the number) | **[ FILL ]** |
| D15 | Pause architecture canonical creation indefinitely (only on founder explicit request) | **[ FILL ]** |

---

## 📋 ONCE YOU FILL THIS · I WILL GENERATE

Once aap P0 (sections 0.1-0.7 + Decision Grid) fill kar dein, main yeh deliver karunga:

### Deliverable 1 · MASTER EXECUTION OS v1.0
- Daily standup template
- Weekly review template
- Sprint planning structure (2-week sprints)
- Release cadence
- Founder approval gates
- Escalation tree
- KPI dashboard scope

### Deliverable 2 · MES ROADMAP v1.0
- 90-day MVP-V1 execution plan
- Sprint-by-sprint feature list (from existing 55 canonicals · NOT new)
- Code audit checklist (existing repo health)
- Dev onboarding pack
- Pilot launch SOP
- 5/5 KPI Gate tracking

### Deliverable 3 · DAY-1 FOUNDER CHECKLIST
- 7-day · 30-day · 90-day execution checklist
- Personal action items vs delegated items
- Vendor procurement timeline
- Hire-then-deploy timeline

### Deliverable 4 · DEV ONBOARDING PACK
- Repo README rewrite
- Local dev setup guide
- First-week task list per role
- Coding standards reference
- Architecture quick-tour (links to 55 canonicals · NOT inline)

---

## 🟢 INSTRUCTIONS FOR FILLING

1. **P0 first** (0.1 to 0.7 + Decision Grid) — without this, nothing moves
2. **Aap voice ya text ya tabular** — koi bhi format theek hai · main parse kar lunga
3. **Don't know honestly fill "DK"** — main missing items ko separate batch me follow up karunga
4. **Aap is file ko edit kar sakte hain** directly · OR jawab chat me dijiye
5. **File location:** `EXECUTION-DATA-REQUEST-MASTER.md` (workspace root) — apke local me sync hogi

---

## 🟡 REMINDER · WHY THIS MATTERS

> **Aap ka master file (uploaded today):** "STOP heavy architecture expansion. START real implementation. The next war is Execution. NOT more endless planning."
>
> **Yeh file** uss directive ka first action hai. Aap ne 55 canonicals approve kiye · ~40,000 lines architecture · 24 EDU phases · 4 industries scoped · governance forever-locked.
>
> **Ab bas ek ek answer chahiye** taki Execution OS bana sakein.

---

*EHB Technologies (Pvt.) Ltd. — Execution Data Request · v1.0 · 2026-05-08 · Authored: Claude (architecture steward → execution coordinator)*
