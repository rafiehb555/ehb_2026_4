# 🚀 EHB AI · New Developer Day-1 Onboarding Schedule

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Use:** Hour-by-hour plan for any new dev's first day
> **Duration:** 9:00 AM - 5:00 PM PKT · 8 hours
> **Scope:** Backend / Frontend / Full-Stack-AI hires per `05-HIRING-PACKAGE-V1.md`

---

## Why this exists

Most startups waste day 1: laptop setup chaos, no clear first task, founder
distracted. New hire feels lost, confidence low. **In 8 hours every new EHB
dev should:**

1. Have working dev environment
2. Run the entire codebase locally
3. Understand high-level architecture
4. Submit one tiny PR (the "first contribution")
5. Meet the team + know who to ping for what
6. Feel like they made the right choice

Day 1 is **30% productivity, 70% confidence-building**. Plan with that in mind.

---

## Pre-Day-1 prep (founder · 24 hours before)

### Send WhatsApp the day before

> Asalam-o-alaikum [Name] · kal start hai 9:00 AM. Address: __ · Google Maps: __
>
> Pehlay din ka plan attach me. Phone fully charged · laptop saath. Lunch hum cover karenge.
>
> Welcome to EHB AI · excited to have you. — Rafi

**Attach** the schedule (this doc · PDF version).

### Items ready before they arrive

- [ ] Desk + chair · ergonomic enough
- [ ] Power strip · 3-way socket
- [ ] HDMI/USB-C dongle (if monitor available)
- [ ] WiFi password printed on a card
- [ ] Notebook · pen · branded EHB sticker (if budget)
- [ ] Tea/coffee · biscuits available
- [ ] Founder's calendar blocked 9-12 + 4-5

### Accounts to provision (founder · 1 hour before)

- [ ] GitHub: invite to `ehb-technologies` org · `ehb-2026-3` repo
- [ ] Email: ehb.com domain not ready · use Gmail with `@ehbai.team`
- [ ] WhatsApp: add to "EHB Dev Team" group
- [ ] Google Workspace: shared Drive + 2 calendars
- [ ] Cowork (or whichever channel) · invite link
- [ ] OpenAI: dev API key with $5/day cap
- [ ] MongoDB Atlas: free-tier cluster · connection string in `.env.example`
- [ ] DigitalOcean: read-only access to staging droplet (no prod access yet)

---

## Schedule · hour-by-hour

### 9:00 - 9:30 · Welcome + Orientation (Founder)

**Coffee/tea while you talk.**

> "Welcome bhai/sister! Aaj ka plan dikhata hu — 8 hours · structure hai · pressure nahin. Goal: aap ke laptop pe code chal jaye · ek choti PR submit ho jaye. Kal se real work."

**Walk through:**
- Building tour (where to sit · WC · kitchen · meeting room)
- Founder's role + how to reach him (WhatsApp anytime · 24/7)
- Senior advisor's role + when to escalate
- Lunch convention (12:30 · sometimes outside)
- Working hours flexible (10-7 ya 9-6 · just consistent)
- No-blame culture: agar bug aaye · "what · how to fix" not "kis ne kiya"

**Hand over:**
- Notebook + pen
- WiFi card
- Architecture printout (1 page · just the boxes)

---

### 9:30 - 10:30 · Environment Setup (Self-driven · founder available)

**Dev follows this checklist in `README.md` (already rewritten):**

- [ ] `git clone git@github.com:ehb-technologies/ehb-2026-3.git`
- [ ] `nvm use 20` (install if needed)
- [ ] `npm install -g pnpm` (broken locally? unfortunate but document)
- [ ] `pnpm install` at repo root
- [ ] Copy `.env.example` → `.env` · fill from team WhatsApp pinned message
- [ ] Start MongoDB locally (Docker preferred): `docker run -d -p 27017:27017 mongo:7`
- [ ] Or use Atlas cloud connection if Docker not setup
- [ ] `pnpm dev` (3 services up: web 3000 · api 5000 · ai 8080)

**Founder check-in at 10:00:**
- "Kahan phasy ho?"
- "Logs me kya error hai?"
- Be patient · this is the most painful step

**Common failures + fixes:**

| Error | Fix |
|-------|-----|
| `pnpm: command not found` | `npm i -g pnpm` (or use bash alias) |
| Mongo connection refused | Check Docker / Atlas URL in `.env` |
| Port 3000 in use | `lsof -ti :3000 \| xargs kill -9` |
| `EACCES` on npm install | `sudo chown -R $USER ~/.npm` |
| OpenAI 401 | Check `OPENAI_API_KEY` in `.env` |

**By 10:30:** dev should have all 3 services up + browser at `localhost:3000` showing home page.

---

### 10:30 - 11:00 · Coffee + tour the codebase (Founder)

**Founder driver. Dev observer.**

Open VS Code. Walk through the directory tree:

```
ehb-2026-3/
├── apps/
│   ├── web/          ← Next.js frontend (this is where most dev happens)
│   │   ├── app/      ← page.tsx files = routes
│   │   ├── components/  ← shared UI
│   │   └── lib/      ← utilities
│   └── ...
├── services/
│   ├── api/          ← Express backend (mongoose models · routes)
│   │   └── src/routes/v1Endpoints.js  ← V1 API stubs
│   ├── ai/           ← OpenAI router (stateless)
│   └── worker/       ← background jobs
├── packages/         ← shared TS types
├── ehb-info/         ← canonical docs (don't touch lightly)
├── _master-3/        ← founder + dev team contracts
│   ├── 03-EHB-AI-INTEGRATION-MASTER-PLAN.md  ← read this first
│   ├── 09-SSE-STREAMING-PROTOCOL.md          ← API contract
│   └── 10-NOTIFICATION-TEMPLATES.md          ← templates
├── README.md         ← rewritten · drop-in friendly
└── CLAUDE.md         ← AI agent instructions
```

**Key teaching points:**
- "Yeh `_master-3` folder · har file ek hafte ki research hai. Read 03 first — sab APIs wahan hain."
- "`ehb-info/` mat touch · jab tak founder approve nahin"
- "STL math protected hai · 58 gold-master tests · agar break ho gaye · CI red"
- "`pnpm test --filter @ehb/api` to run STL tests"

**Show the live demo:**
- Open `localhost:3000/education/learn/math-class5`
- Click ELI5 mode
- Tokens stream in (SSE working)
- "Ye exact UI tum baad me modify karoge"

---

### 11:00 - 12:30 · First micro-task (Self-driven · founder available)

**Hand them a tiny PR · scoped to their role:**

#### Backend dev
> "Add a `lastSeenAt` field to the User model · update on every login. Test with curl. PR to my GitHub branch."

#### Frontend dev
> "On the dashboard `/dashboard` · add a `🔥` emoji next to the streak counter. Make sure it's accessible (`aria-label`). PR to me."

#### Full-stack/AI dev
> "Add a new AI mode `mnemonic` (memory tricks) to `learning-data.ts` + a sample response. UI button auto-renders since modes is a list."

**Why these tasks?**
- Tiny enough to finish in 90 min
- Touches their full stack (model OR component OR both)
- Ends in a PR — first commit feels real
- Won't break anything if wrong

**Founder approval / merge same day** — gives confidence.

---

### 12:30 - 1:30 · Lunch (Team · social)

**No work talk for first 20 min.**

Topics that work:
- "Aap kahan se ho originally?"
- Family · siblings (Pakistani culture)
- Weekend plans
- Cricket · Pakistan team form
- Recent good restaurant in city
- Last Netflix series

**Founder pays.**

**After 20 min · light shop talk:**
- "What you've been excited about · tech-wise?"
- "Last side project?"
- "Biggest challenge in last job?"

**This is the day's most important hour for retention.** Make them feel seen.

---

### 1:30 - 2:30 · Architecture deep-dive (Founder · 1-hour walk-through)

**Whiteboard / paper · NOT a slide.**

Draw the system live:

```
[User phone]
     │
     ▼
[Cloudflare CDN] ──► [Next.js · 3000]
                          │
                          ├──► [API Express · 5000] ──► [MongoDB · 27017]
                          │                                  │
                          │                                  └──► [Redis · 6379]
                          │
                          └──► [AI Router · 8080] ──► [OpenAI gpt-4o-mini]
                                                  └──► [Anthropic · backup]
```

**Concepts to teach:**

1. **EHB Core Engine** — single AI/Wallet/Chain pattern · everything routes through
2. **STL math** — protected · 58 tests · MIN-chain rule · don't change without approval
3. **AI authority levels A0-A4** — A4 BLOCKED for AI · always human
4. **Universal 50/20/10/10/10 split** — every transaction
5. **PSS · CRB · DMO · JPS** — 4 pillars · know when each applies
6. **Sensitive subject auto-route** — medical/legal/billing/abuse always to humans

**Hands-on:**
- Open `_master-3/03-EHB-AI-INTEGRATION-MASTER-PLAN.md`
- Show STL display rules per card
- Show how API contracts work (SSE streaming protocol)

**End with:**
> "You don't need to remember all this · book me ye file hai. Bookmark karo · jab confused · ek baar aaja."

---

### 2:30 - 3:30 · First PR review + iteration (Founder)

By now their PR should be open. Review **live** (don't be asynchronous):

**Walk through:**
- "Code clean hai · choti suggestion: yahan use `?.` instead of explicit check"
- "Naming convention me yahan camelCase nahin · file-level snake_case rule hai"
- "Tests · zaroori nahin first PR me · lekin agle PR me test sath"

**Approve + merge** — celebrate the moment:
> "Mubarak · pehli production code merged. Ab yeh code Pakistani students ko parhayega."

If you're remote · WhatsApp emoji storm okay.

---

### 3:30 - 4:00 · Cowork / WhatsApp / process tour (Senior advisor or founder)

- WhatsApp Dev Team group conventions
- Daily standup time (suggest 9:30 AM · 15-min video on WhatsApp)
- Weekly review (Monday 11 AM)
- How to file a bug (GitHub issue template)
- How to suggest feature (Slack #ideas — to be created)
- AI cost dashboard (founder controls)
- DMO Tier 6+ kill switch (founder only)

**Show the shared Drive:**
- Founder weekly notes
- Investor update template
- Past hiring decisions
- Lessons-learned log (start contributing here)

---

### 4:00 - 4:30 · Founder Q&A (Open · whatever they want)

> "Koi bhi sawal? Salary · holiday · expectations · my role · how to grow?"

**Be honest:**
- Salary tier locked but reviewable in 6 months if 5/5 KPI hits
- Holidays: 14 paid + 14 sick + Eid + national
- Hours: flexible · result > office presence
- Growth: senior dev · tech lead · CTO · path is open

**If they ask "what's the company worth":**
- "Pre-launch · valuation TBD when investor commits. Honest answer · I don't know."
- "ESOP discussion in Series A — for now · trust me · we'll be fair."

**If they ask "what if it fails":**
- "60% startups fail. If we hit 5/5 KPI in 6 months · we're in 40% surviving group."
- "If we don't · I'll personally help you find next role · my reputation is on the line."

---

### 4:30 - 5:00 · Wrap + go home (Founder)

**Recap aloud:**
> "Aap ne aaj kya kiya:
> ✅ Setup complete
> ✅ Pehli PR merged
> ✅ Architecture samjha
> ✅ Team se mile
>
> Kal ka plan: __ feature pe kaam shuru. Daily standup 9:30. Salary on 1st."

**End with:**
> "Welcome to EHB AI · officially. Thank you for trusting us. Ghar jao · so jao · kal milte hain."

**WhatsApp at 8 PM:**
> Bhai · aaj acha din tha · shukriya. Subah milte hain. Sleep well 🌙

---

## Day-2 plan (preview · 5 min)

Hand them this on Day-1 evening:

> Subah 9:30 daily standup. Then:
> - 9:45-12:00: First real ticket [ticket # from board]
> - 12:00-1:30: Lunch · break
> - 1:30-4:00: Pair-programming with founder on [thing]
> - 4:00-5:00: Read `_master-3/03-INTEGRATION-MASTER-PLAN.md` end-to-end

---

## Things that go wrong on Day 1 (founder · prep mentally)

### Their laptop is too slow
- Backup: provision a DigitalOcean droplet · they SSH in
- Or pair-program from your machine

### `pnpm install` fails (broken store)
- Document workaround in this file
- Switch to `npm install` for Day 1

### They feel overwhelmed
- Stop the schedule · just talk
- "Pehlay 3 din me paas ho jayegi · pressure nahin"

### Major bug found in their first PR
- Don't merge · explain calmly
- "Ye learning hai · har dev ke saath hota hai"

### They get a competing offer mid-day
- Be calm · don't beg
- "Aap ka decision · aap ka future. Agar EHB me dil lage · welcome"

### Internet down
- Have offline copy of code on USB
- Smartphone hotspot ready

### Founder gets pulled into investor call mid-day
- Senior advisor takes over
- Reschedule architecture session

---

## End-of-Day-1 founder checklist

- [ ] First PR merged ✓
- [ ] Architecture session done ✓
- [ ] WhatsApp group active · welcomed ✓
- [ ] Lunch went well · no awkward silence ✓
- [ ] Day-2 plan handed over ✓
- [ ] My personal feeling: would I work for me as a junior?
- [ ] Update hiring lessons-learned doc

---

## End-of-Week-1 retrospective (Friday 4 PM · 30 min)

Ask the new dev:
1. What surprised you positively?
2. What surprised you negatively?
3. One thing I should improve?
4. Comfortable with WhatsApp standup?
5. Got a sense of what we're building?

Take notes. Improve the schedule for the next hire.

---

## Week 1 expectations (set on Day 1 · 4:30 conversation)

```
Day 1: Setup + first PR
Day 2-3: First real ticket (small · scoped)
Day 4: Pair-program · founder coding
Day 5: Solo ticket complete · first standup as full member
End of Week 1: Comfortable enough to ship features daily

Week 2-4: Sprint cycle starts
Month 2: Pace on real features · STL test discipline
Month 3: Ship to staging · production · alpha launch
```

---

## Resources kit (printed on Day 1)

Single page hand-out · keep at desk:

```
QUICK REFERENCE
━━━━━━━━━━━━━━

Run:        pnpm dev
Test:       pnpm test
Lint:       pnpm lint
Build:      pnpm build

WhatsApp:   EHB Dev Team
Founder:    +92-XXX-XXXXXXX (24/7 ok)
Senior:     +92-XXX-XXXXXXX (M-F 9-6)

Repo:       github.com/ehb-technologies/ehb-2026-3
Docs:       _master-3/03-INTEGRATION-MASTER-PLAN.md
API:        _master-3/09-SSE-STREAMING-PROTOCOL.md
Notif:      _master-3/10-NOTIFICATION-TEMPLATES.md

STL math:   PROTECTED · 58 tests · ask before changing
Folder ehb-info/: PROTECTED · ask before changing

When stuck (in order):
1. Read README.md
2. Search _master-3/* docs
3. Search ehb-info/0-index/AGENT-CONTEXT-BUNDLE.md
4. Ask in WhatsApp
5. Ping founder

Daily standup: 9:30 AM · video · 15 min
Weekly review: Monday 11 AM · 30 min · whole team
```

---

*EHB AI · New Developer Day-1 Onboarding Schedule v1.0 · 2026-05-09 · author: Claude*
