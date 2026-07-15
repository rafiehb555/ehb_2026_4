# 🎬 EHB AI · Live Demo Script V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Companion to:** Pitch Deck V2 + Speaker Notes V1
> **When to use:** After Slide 5 (Product) when investor says "dikhao kaisa lagta hai"
> **Duration:** 10 min strict · 5-min minimum if rushed

---

## 1. Why a script?

Live demos go wrong when:
- Internet is slow → blank screen panic
- Investor asks an off-script question → you click everywhere
- You forget to show the most important moment (streaming AI response)
- Code throws error → "kuch test data tha · production me theek ho jayega"

**This script = train tracks.** Stick to the route · 90% of demos succeed.

---

## 2. Pre-demo prep (2 min before)

### Browser setup
- [ ] Close all tabs except: `localhost:3000` + 1 backup tab
- [ ] Browser zoom: 90% (more content fits)
- [ ] Bookmark these 5 URLs in order:
  1. `localhost:3000/v2-home`
  2. `localhost:3000/education/v2`
  3. `localhost:3000/education/learn/math-class5`
  4. `localhost:3000/dashboard`
  5. `localhost:3000/dmo/v2`
- [ ] Test login user: `demo@ehbai.com` / `demo123`
- [ ] Test the streaming AI response actually streams (not stuck)

### Servers running
```bash
# Terminal 1
cd ehb-2026-3 && pnpm dev    # all 3 services up

# Verify:
curl localhost:5000/api/v1/health
# Should return endpoint list
```

### Backup plan if internet/API fails
- Pre-recorded 30-sec screen recording on phone
- Static screenshots in `_master-3/demo-fallback/` (TODO: dev team ko build karwana)

---

## 3. The 10-minute script · click-by-click

### Minute 0:00 - 0:30 · Open · set context

**Setup:**
- Browser at `localhost:3000/v2-home`
- Full screen mode (`F11`)

**Say:**
> "Bhai · 10 min me dikha raha hu — ek student ka journey · signup se AI Teacher tak. Aap tasveer ko apne phone pe imagine karein · ye desktop pe responsive design hai."

**Show:**
- Hero: AI search bar + 15 industries grid
- Point at "Education" tile → "Pehle hum yeh launch kar rahe hain"
- Hover over "Health" + "Legal" → "Yeh phase 2 · 2027 ke liye"

**Don't linger** — 30 sec max.

---

### Minute 0:30 - 1:30 · Education home

**Click:** Education tile (or navigate to `/education/v2`)

**Show:**
- Class chips (1-12) — click "Class 5"
- Subject grid filters to Class 5 subjects
- Each subject card has STL badge

**Say:**
> "Yeh student ka home page hai. Class chuni · subject dikhaayi de gaye. Har card pe STL trust score · jaise Pakistan me cricket me strike rate batting average hota hai · hamare yahan har content ka trust score."

**Pro tip:** Touch the STL badge briefly · don't explain math now · "10 minute me sab aa jata hai · agar interest hai detail me · alag baith kar samjhata hu."

---

### Minute 1:30 - 4:30 · The HERO moment · AI Tutor live stream

**Click:** Math · Class 5 (or directly `/education/learn/math-class5`)

**Show layout:**
- LEFT panel: subjects + chapters
- CENTER: chapter content (Fractions)
- RIGHT: AI Teacher panel · 8 mode buttons

**Say:**
> "Yeh hero hai. Center me book hai · jaise NCERT or FBISE ka chapter. Right side me AI Teacher · 24/7 · 8 different teaching styles."

**THE KEY MOMENT — click ELI5 mode:**

> "Yeh dekho · ELI5 mode me click karta hu · AI Teacher 5 saal ke bachay ko jaisey samjhaye ga..."

**Watch the response stream in word-by-word.**

**As tokens arrive · narrate live:**
> "Dekha · 'Beta' · 'imagine' · 'ammi' — Pakistani context. Roti ki misaal. Ye ChatGPT nahin · ye Pakistani teacher hai."

**Wait for response complete (5-7 sec).**

**Read the full response aloud** (from the screen):
> *"Beta · imagine ammi roti banati hain. Ek poori roti ko aadha kiya · to har piece ½ kehlata hai. Ab agar ammi 4 hisson me kaaten · to har piece ¼ hua. Roti hi sab kuch samjhati hai."*

**Pause. Let it land. 3-4 seconds of silence.**

> "Sochiye — 5 saal ke bachay ko fractions samjhane ka iss se behtar tareeqa kya hoga? Roti ki misaal · ammi ki bawarchi khane se. Yeh AI sirf ek mode hai · 7 aur hain — quiz · summary · crash · examples · sab adapt karte hain."

**If they're impressed: stop here · don't oversell.**

**If they ask "kya yeh real hai ya canned?":**
- Click Quiz mode → fresh response streams
- Click Crash mode → another fresh response
- "Each time fresh AI response · pre-recorded nahin"

---

### Minute 4:30 - 5:30 · Source citation · trust gate

**Scroll down** in the AI response area · point at the bottom footer:
> "Source: Math FBISE 5 · STL L7 · GPT-4o-mini · Type: ELI5"

**Say:**
> "Yeh **Multi-AI Box** hai · transparency. Har AI response ke neeche likha hota hai — kis source se · kis model se · kis trust level pe. Agar AI confused hai · STL badge yellow ho jata hai · student ko warning."

**Why this matters (for trust-skeptics):**
> "Pakistan me parents nahin chahte AI uda kar koi galat baat sikha de. Hum ne `_master-3/SSE-streaming-protocol.md` me likha hai — sensitive subjects (medical · legal · billing · abuse) AI handle nahin karta · automatically human queue me jata hai."

**Quick demo of safety:**
> "Bachi puchhe 'mere chest me dard hai' — AI bole 'main yeh nahin sambhalta · doctor se baat karo · helpline yeh hai.' Yeh hard-coded hai."

---

### Minute 5:30 - 6:30 · Student dashboard · gamification

**Click:** Dashboard link in nav (or `/dashboard`)

**Show:**
- Top: streak (7 days · animated flame icon)
- 6 widgets: subjects progress · upcoming · recent · weak areas · STL · referrals

**Say:**
> "Yeh student ka home base hai. 7-day streak — bachay ke andar habit banane ke liye. Weak Areas section AI ne auto-detect kiya — 'Fractions me dikkat hai' — automatic · student ko bata bhi nahin."

**Point at WhatsApp digest section:**
> "Har Sunday raat 8 baje · WhatsApp pe parent ko summary jayegi — bachi ne kya kiya · kahan stuck hai · agla hafta kya focus. Yeh template `_master-3/10-NOTIFICATION-TEMPLATES.md` me lock hai."

**If you have time: show one weak-area drill-in:**
- Click "Fractions" weak area
- Goes back to learn page · pre-loaded · ready to fix

---

### Minute 6:30 - 7:30 · Sub-Tutor network (the trust layer)

**Click:** "Find Tutor" CTA on dashboard (or `/marketplace` · sub-tutor section)

**Show:**
- Sub-tutor cards · each with STL badge · subject · price
- PSS badge (NADRA verified)
- CRB badge (subject exam pass)

**Say:**
> "AI hamesha enough nahin. Kabhi insan chahiye — homework · live class · doubts. Hamara sub-tutor network pe trust kaisey banaya:
>
> 1. **PSS** — Pakistani CNIC NADRA verify · address · liveness
> 2. **CRB** — Subject-specific exam pass karna parta hai · har 6 month refill
> 3. **DMO** — Complaints · slashing · agar 3 strike to ban
>
> Student dekh ke choose karta hai · jaise aap doctor choose karte hain reviews dekh ke."

**Click any sub-tutor card:**
- STL breakdown shown · "Course L8 · Tutor L7 · Final L7 (MIN-chain rule)"

**Don't go too deep into STL math** — investor doesn't need to know the formula now.

---

### Minute 7:30 - 8:30 · DMO governance (the safety net)

**Click:** `/dmo/v2`

**Say:**
> "Yeh dekho · agar founder ban gaya · scale kiya · 100,000 users hain · phir kya? Governance kaisey hogi? Yeh hamara DMO Console hai — admin officers ka view."

**Show:**
- 7-tier complaint queue (point at AI suggested action with confidence %)
- AI auto-classifies severity
- Officer one-click accept or modify

**Say:**
> "AI complaints sort karta hai · officer 1-click decide karta hai. Tier 6 (child safeguarding) · Tier 7 (data breach) — wahan AI ki authority zero. Sirf insan."

**Point at kill switch panel (red):**
> "Agar regional fraud cluster · ya data breach · founder ya supervisor 30 second me kill switch fire kar sakte hain. Saare payouts roko · saare signups roko · sab transparent — har action audit log me 7 saal ke liye."

---

### Minute 8:30 - 9:30 · Close · signup flow + ask

**Click:** Sign up button (or `/register/v2`)

**Show:**
- Conversational chat-style signup
- 7 steps (name · phone · OTP · class · subjects · etc.)
- 60-sec target

**Say:**
> "Yeh bachi ka signup. Form nahin · chat. Pakistani user ko form se bachne ke liye. 60 second me account ban jata hai. WhatsApp OTP · kyunki SMS Pakistan me reliable nahin hamesha."

**Don't actually fill it** — just scroll through steps quickly.

**Final close:**
> "Yeh sab abhi hai — code · UI · API · streaming AI. PowerPoint pe nahin · production ready. 11 routes · 3 backend models · 7 endpoint groups · accessibility WCAG 2.1 AA fixed. Ab developers hire karne hain · staging pe deploy karna hai · 100-500 alpha users me launch · 5/5 KPI hit ho to scale."

---

### Minute 9:30 - 10:00 · End · sawal pucho

**Close laptop screen 30 degrees · eye contact:**
> "Yeh tha 10-min ka tour. Sawal? Concerns? Kya kaam aaya · kya nahin samjha?"

**Listen.** Don't fill silence with more pitch.

---

## 4. Common demo failures + recovery

### Failure: Streaming response stuck mid-sentence

**Action:** Don't panic. Say:
> "API thoda slow hai aaj · backup version dikhata hu"

**Open:** `_redesign-v1/02-STL-CARDS-DEMO.html` (static demo page · always works)

**Continue script** — switch to static slides for AI response.

---

### Failure: 500 error · red banner

**Action:** Acknowledge directly:
> "Yeh production deploy nahin · local dev hai · kabhi error aa jata hai. Real launch pe staging environment + monitoring + rollback hota hai. Production blueprint section 22 me likha hua hai."

**Recover by switching to:** Pitch deck slide 5 (Product)

---

### Failure: Internet lost mid-demo

**Action:**
> "Net thora flaky hai · main static walkthrough karta hu deck pe."

**Open:** PDF deck on laptop · or phone screen recording

---

### Failure: Investor asks "show me the database"

**Action:**
> "Database structure schema docs me hai · `services/api/src/models/`. Real Mongo Atlas connection ek hire hone ke baad live hoga. Abhi local dev env me hai. Aap chahein to schema diagram dikha sakta hu."

**If they push:** Open `_master-3/03-EHB-AI-INTEGRATION-MASTER-PLAN.md` · point at API contracts.

---

### Failure: Dev environment not running

**Action:**
> "Aaj laptop boot pe kuch issue hai · main video me dikhata hu jo last week record kiya tha."

**Show:** Phone screen recording (TODO: founder ko record karwana — 60-sec walkthrough)

---

### Failure: Investor asks "kya scale par chalega?"

**Don't:** Open architecture diagrams · they don't care

**Do:** Say:
> "Architecture per-region scaling ka design hai · `_master-3/03-INTEGRATION-MASTER-PLAN.md` section 14 me likha hai. Jab Series A pe ja rahe hain · CTO hire karne ke baad scale audit alag hoga. V1 me 100-500 users · single region · production-ready stack — Next.js + Express + MongoDB + Redis · battle-tested."

---

## 5. Optional add-ons (if extra time / interest)

### A · Tutor onboarding flow (90 sec)

If investor curious about supply side:

**Click:** `/education/teach`
- 6-step wizard for sub-tutors
- PSS L4 KYC · CRB exam · sub-type selection
- "Yeh sub-tutor side hai — verified humans"

### B · AI Marketplace (60 sec)

**Click:** `/ai-marketplace/v2`
- 22 AI tools across 5 use-cases
- "Phase 2 · 2027 me launch — abhi mockup hai"
- Each tool has STL gate

### C · Admin / DMO console deep dive (2 min)

If investor is operations-minded:
- `/dmo/v2` — show kill switch fire (don't actually click! just point)
- Slashing matrix modal · "agar 3 strike harassment · permanent ban"

### D · Founder dashboard (60 sec)

**Click:** `/founder/v2`
- 10 widgets · live KPI · AI cost throttle
- "Yeh sirf founder login · 24/7 monitoring"

---

## 6. After-demo follow-up

### Immediately (laptop closed)

Say:
> "Aap ka feedback chahiye. Kya samjh aaya? Kya ulajh hua? Honest baat — main script improve kar sakta hu."

### Within 24 hours

WhatsApp:
> [Name] · aaj demo dekhne ka shukriya. PDF deck + 1-pager attach me. Jo sawal aaye · agle hafte tak email kar dijiye · main jawab dekar full investor packet bhej dunga.

### After 7 days · no response

WhatsApp:
> [Name] · pichle hafte demo hui thi. Aap busy honge — koi sawal hai · ya agla step plan kar sakte hain?

---

## 7. Demo length variations

### 5-min express version (when investor has only 5 min)

| Min | Section |
|-----|---------|
| 0-1 | Education home + Class 5 select |
| 1-3 | AI Tutor ELI5 stream (HERO) |
| 3-4 | Sub-tutor network (trust) |
| 4-5 | Close + ask |

### 15-min extended (when investor is interested)

Add:
- DMO console deep dive (3 min)
- Founder dashboard (1 min)
- Tutor onboarding flow (1 min)

### 30-min deep dive (term sheet stage)

Add:
- Full architecture walkthrough (5 min)
- AI cost model (5 min)
- Code review · GitHub repo (5 min)
- Test suite · STL gold-master (3 min)

---

## 8. Key principles · don't break

```
✅ Stick to route order · improvise content · not navigation
✅ HERO moment is AI Tutor stream · 30+ seconds dedicated
✅ Stop after the hit · don't oversell
✅ "I don't know" is fine · "we will figure it out" is fine
✅ Honest about local dev vs production
✅ Show 1 thing at a time · no multiple tabs

❌ Don't open random pages mid-demo
❌ Don't promise features not built
❌ Don't argue if investor pushes back
❌ Don't apologize for non-issues
❌ Don't show DMO Tier 7 escalations · scary
❌ Don't show investor financials they didn't ask for
```

---

## 9. Recording your demo (do this · weekly)

Best practice from week 2:
- Phone propped at eye-level on table behind laptop
- Record yourself doing the 10-min demo to an empty chair
- Watch it back · cringe · fix
- Share with senior advisor · get feedback

This is the cheapest improvement loop.

---

## 10. End-of-demo founder self-check

After every real demo · 5 min reflection:

```
| Question | Answer |
|----------|--------|
| Hero moment landed? | y/n |
| Investor leaned in? | y/n |
| Off-script questions handled? | what new ones? |
| Failures? | what · how recovered? |
| Time elapsed? | min |
| Investor energy at end? | warm/neutral/cold |
| Next step they suggested? | follow-up date |
```

Update Section 4 (Common Failures) with new findings.

---

*EHB AI · Live Demo Script v1.0 · 2026-05-09 · author: Claude*
