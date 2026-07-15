# 📧 EHB AI · Sub-Tutor Onboarding Email Sequence V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Use:** Trigger when sub-tutor completes `/education/teach` 6-step wizard
> **Cadence:** 7-email sequence over 30 days
> **Format:** Email + WhatsApp parallel (Pakistani context)
> **Companion:** `10-NOTIFICATION-TEMPLATES.md` · `15-WHATSAPP-REPLY-PLAYBOOK.md`

---

## 1 · Why a 30-day sequence?

Sub-tutor verification is non-trivial:
- PSS L4 KYC (NADRA + selfie + address) · 1-3 days
- CRB exam (subject competency) · 1 day to schedule + take
- Background check · 3-5 days
- Approval · 1 day

Without sequence:
- Sub-tutor confused about next steps
- Drops out at 30%+ rate (Pakistani context · process-heavy)
- Founder gets flooded with "kab ho jayega?" messages

With this sequence:
- Each step explained · what's next · timeline
- Drop-out rate <10%
- Sub-tutor feels supported · founder freed for higher-value work
- 30-day check-in retains them

---

## 2 · Sequence overview

| # | Email | Day | Purpose | Channel |
|---|-------|-----|---------|---------|
| 1 | Welcome + verification | Day 0 | Confirm signup · expectations set | Email + WhatsApp |
| 2 | PSS L4 KYC | Day 1 | NADRA + selfie + address steps | Email + WhatsApp |
| 3 | CRB exam preparation | Day 3 | Subject test ki tayyari | Email |
| 4 | Background check status | Day 5 | Reference verification update | Email |
| 5 | Approved + dashboard tour | Day 7 | Welcome to platform | Email + WhatsApp |
| 6 | First class success tips | Day 10 | First teaching session prep | Email |
| 7 | 30-day check-in | Day 30 | Review · feedback · next | Email + WhatsApp |

Plus 4 conditional templates:
- A · Rejection (gentle · supportive)
- B · Pause / re-application
- C · Stuck at PSS step (5+ days)
- D · Stuck at CRB step (5+ days)

---

## 3 · Email 1 · Welcome + verification (Day 0)

### Trigger

User completes `/education/teach` wizard · clicks "Submit Application"

### Email content

```
Subject: Welcome to EHB AI · Aap ki application receive ho gayi

Asalam-o-Alaikum [First Name] · main Muhammad Rafi · EHB AI ka founder.

Aap ne EHB AI me sub-tutor banane ke liye apply kiya · bahut shukriya. Aap ne pehla qadam liya · Pakistani K-12 students ki padhai me asal madad karne ka.

📋 Process at a glance · 7-10 din me complete:

1. PSS L4 KYC (1-3 din) · NADRA + selfie + address verify
2. CRB Exam (1 din) · subject competency test
3. Background check (3-5 din) · reference verification
4. Approval (1 din) · platform access milta hai

Aap ka reference number: TUT-[generated-id]
Sahaab WhatsApp: +92-XXX-XXXXXXX (24-hour response)

🎯 What you can expect once approved:

- ₨5,000 - ₨25,000 monthly earnings (subject to demand)
- 50% commission per session (₨250-500/hr typically)
- Verified students through PSS+CRB+DMO trust network
- Founder personal touch first 50 sub-tutors
- Lifetime "Founding Tutor" badge

Agla qadam · 24 ghante ke andar · main aap ko PSS L4 KYC instructions bhejunga.

Sawal · concern · feedback · seedha mujhe email ya WhatsApp pe likhein.

Allah hafiz · phir baat hogi.

Muhammad Rafi
Founder · EHB AI
ehb.rafi.mr@gmail.com
```

### WhatsApp parallel (5 min after email)

```
Asalam-o-Alaikum [Name] · email bhej diya · application confirm ho gayi.

Reference number: TUT-[id]
Process: 7-10 din total

Sawal ho to seedha yahan likhein · main personal handle karunga
first 50 sub-tutors.

Allah hafiz · phir baat hogi.
```

### Why this works

- Personal founder voice (not bot)
- Clear timeline (sets expectations)
- Earnings range (motivation)
- Reference number (Pakistani process familiarity)
- Both email + WhatsApp (Pakistani prefer WhatsApp)

---

## 4 · Email 2 · PSS L4 KYC (Day 1)

### Trigger

24 hours after Email 1 · regardless of any response

### Email content

```
Subject: PSS L4 KYC · Pakistani identity verification

Asalam-o-Alaikum [First Name] ·

Process me agla qadam · PSS L4 KYC. Yeh ek-time verification hai · 30-60 min lagega.

🔐 Aap ka data secure rahega:
- NADRA verify (third-party · Pakistan PDP Bill 2023 compliant)
- Servers Singapore me · encrypted
- Sirf hum dekhte hain (no third-party share)
- 30-day deletion right · jab marzi

📋 PSS L4 KYC ke 4 steps:

Step 1 · CNIC verification (5 min)
- ehb.ai/kyc kholein
- "PSS L4" select karein
- CNIC number daalein
- NADRA system se auto-verify

Step 2 · Selfie verification (5 min)
- Front + back photo CNIC
- Selfie · live face match
- Lighting: natural · no filter

Step 3 · Address proof (10 min)
- Utility bill (3 mahine se kam purana)
- Bank statement · ya rent agreement
- Picture clear · readable

Step 4 · Submit (5 min)
- Sab review karein
- "Submit" click karein
- 1-3 din me result

Total time · 30-60 min if uninterrupted.

⚠️ Common mistakes · avoid:
- Blurry CNIC photo (re-take)
- Old utility bill (>3 months)
- Different name on documents (CNIC must match)
- Face partially covered in selfie

🆘 Stuck? Yahan likhein · main personal madad karunga.

⏰ Deadline · 5 din me complete karna hai · warna application reset.

Allah hafiz · phir baat hogi.

Muhammad Rafi
Founder · EHB AI
```

### WhatsApp parallel

```
[Name] · PSS L4 KYC ka email bhej diya. 30-60 min ka kaam hai · 5 din ke andar complete karein.

Stuck ho · yahan likhein · seedha guide karunga.

CNIC + selfie + utility bill chahiye · ehb.ai/kyc se shuru karein.
```

### Backend trigger if no completion

Day 4 (if PSS not complete):
```
[Name] · 4 din ho gaye · PSS L4 KYC pending. Sab theek?

Help chahiye · yahan likhein · 5-min me theek karte hain.
```

Day 5 (if still no completion):
- Reset application (per email expiration)
- Send Conditional Template C (stuck at PSS)

---

## 5 · Email 3 · CRB exam preparation (Day 3)

### Trigger

Day 3 OR PSS L4 complete (whichever earlier)

### Email content

```
Subject: CRB Exam · Subject competency test

Asalam-o-Alaikum [First Name] ·

PSS L4 ho gayi · ya pending hai · main CRB exam ki info pehle se share kar deta hu.

🎓 CRB Exam = Cumulative Record Book test · subject me aap ki maharat verify karta hai.

📋 Format:
- 50 multiple choice questions
- 30 minutes · timed
- AI-graded · instant result
- Pass mark: 70%
- Fail · 7 din baad re-take · max 3 attempts

📚 Subjects available:
- Math (Class 1-12 different levels)
- Science (Bio · Phys · Chem · Class 9-12)
- English (Class 1-12)
- Urdu (Class 1-12)
- Islamiat (Class 1-10)
- Pakistan Studies (Class 9-12)
- Computer Studies (Class 9-12)
- Social Studies (Class 1-8)

📌 Aap ne select kiya: [Subject(s) from wizard]
📌 Class level: [Primary 1-5 · Middle 6-8 · Secondary 9-10 · Higher Sec 11-12]

🎯 Sample question (warming up):

"Class 5 Math · Fractions:
Aap ne 1 keek ko 4 doston me share kiya. Har dost ko kitna mila?
A) ½ · B) ¼ · C) ¾ · D) 1
Sahi jawab: B"

📖 Tayyari kaisey karein:

1. FBISE syllabus dekhein · aap ke level ka
2. Sample papers free hain · ehb.ai/crb/exams
3. Dost teacher se discuss karein
4. Quiet time block karein 30 min

⏰ Schedule: PSS L4 approved hone ke baad · 24 ghante me exam slot select karein.

Best of luck. Aap kar sakte hain · 5-10 saal teaching experience walay 80%+ pass karte hain.

Allah hafiz · phir baat hogi.

Muhammad Rafi
Founder · EHB AI
```

### WhatsApp parallel

```
[Name] · CRB exam ka email bhej diya. 50 sawal · 30 min · 70% pass.

Sample paper free hai · ehb.ai/crb/exams. Ek baar try karein.

Sawal ho to yahan likhein.
```

### Backend trigger if exam fails

```
[Name] · CRB exam · [score]% pass. Wajah · Class [X] [Subject] · 70% threshold.

7 din baad re-take · ek baar aur try karein. FBISE syllabus revisit karein · sample papers practice. Aap kar sakte hain.

Help chahiye · yahan likhein.
```

3rd fail · Conditional Template B (Pause).

---

## 6 · Email 4 · Background check status (Day 5)

### Trigger

Day 5 OR CRB exam pass (whichever earlier)

### Email content

```
Subject: Background check progress · update

Asalam-o-Alaikum [First Name] ·

PSS + CRB ho gaye · ab agla qadam · background check.

📋 Background check kya hota hai:

3 cheezein verify kar rahe hain:
1. Aap ki teaching experience (last 1-2 jagah · refer kal call karenge)
2. Education credentials (degree · certification)
3. Public record (no criminal · no fraud history)

📞 Reference call:

Aap ne wizard me 2 references diye thay:
- [Reference 1 · contact]
- [Reference 2 · contact]

3-5 din me hum unhein 5-min phone call karenge:
- "Aap ne [Sub-tutor name] ko teach karte dekha?"
- "Subject: [X] · class: [Y]"
- "Reliable · ethical · capable assess karein"

Reference call me delay ho · main aap ko bata dunga.

🆘 Reference change karna ho · yahan likhein · update kar denge.

⏰ Timeline · 3-5 din typical · 7 din maximum.

📬 Approval ho jaye to aap ko full welcome packet email + WhatsApp pe milega.

Allah hafiz · phir baat hogi.

Muhammad Rafi
Founder · EHB AI
```

### Backend trigger if reference unreachable

After 3 attempts (Day 4 · Day 6 · Day 8):
```
[Name] · [Reference name] ko reach nahin kar pa rahay 3 attempts me.

Alternate reference share karein (1 person · 5-min phone call ke liye willing).

Reference info: [name · phone · relationship · how they know you]

Replacement reference se 24 hours me hum reach karenge.
```

---

## 7 · Email 5 · Approved + dashboard tour (Day 7)

### Trigger

All checks pass (PSS + CRB + Background)

### Email content

```
Subject: 🎉 Mubarak ho · aap EHB AI sub-tutor ban gaye!

Asalam-o-Alaikum [First Name] ·

Mubarak ho · aap ne saare verifications pass kiye:
✅ PSS L4 (NADRA + selfie + address)
✅ CRB Exam · [Subject] · [Score]% pass
✅ Background check · references verified

Aap ab official EHB AI sub-tutor hain. Welcome to family.

🎓 Aap ke liye milte hain · "Founding Tutor · 2026" badge · lifetime active.

📊 Aap ka dashboard:

ehb.ai/tutor-dashboard

Sections:
- Profile (aap ki public profile · students dekhte hain)
- Subjects · classes (kya teach kar sakte hain)
- Schedule (available slots set karein)
- Earnings (real-time tracking)
- Students (jo aap se book kar rahe hain)
- DMO complaints (none expected · alert agar koi ho)

💰 Earnings setup:

- Per session ₨500-1,000 (subject + level dependent)
- Commission: 50% to you · 50% to platform
- Payment: weekly · JazzCash ya bank transfer
- First payment: 1 week after first session

📅 Pehli class kaise milegi:

Option 1 · Hum aap ko students recommend karenge (algorithm-matched)
Option 2 · Aap apne existing students invite karein (₨300 per signup commission)
Option 3 · Public profile dekh kar students book karenge

⏰ Pehla student typically 1-3 hafte me · alpha launch ho raha hai · slowly tutors aaye.

🎯 Aap ke liye expectations:

- Punctuality · class start time pe live
- Pakistani teacher voice (per `30-AI-PROMPT-LIBRARY.md` style)
- Sensitive subject auto-route (medical/legal/abuse · students ko humans ko refer)
- 3-strike rule · DMO complaints baar baar honay pe action
- Quarterly check-in · aap ka feedback hum ko zaroori

🆘 Support:

- WhatsApp: 24-hour response · main personally
- Tutor onboarding video: ehb.ai/tutor-tour (15 min)
- Sample student profile · ehb.ai/profiles/sample
- Sample first session script: ehb.ai/sub-tutor/first-class-tips

Allah hafiz · phir baat hogi.

Muhammad Rafi
Founder · EHB AI
ehb.rafi.mr@gmail.com

P.S. · Founding tutor ho · main aap ka quarterly dinner host karunga (Islamabad). Aap pehle 50 me se hain. Yeh moment yaad rakhein.
```

### WhatsApp parallel

```
🎉 [Name] · MUBARAK HO!

Aap ab official EHB AI sub-tutor hain. Email me details · dashboard link.

Pehla student 1-3 hafte me. Sawal yahan likhein · 24-hour response.

Aap ka journey shuru ho gayi.
```

---

## 8 · Email 6 · First class success tips (Day 10)

### Trigger

Day 10 · regardless of first session status

### Email content

```
Subject: Pehli class · success tips

Asalam-o-Alaikum [First Name] ·

3 din ho gaye approve hone ke baad. Pehli class soon · ya already ho gayi.

🎯 Pehli class · 5 important tips:

1. PUNCTUAL · 5 min pehle login (test connection)
   Pakistani parents · time qadar karte hain · 5-min late = trust loss.

2. INTRODUCE PAKISTANI TEACHER STYLE
   Don't open with: "Hi · let's start"
   Do open with: "Asalam-o-alaikum · main [aap ka naam] · aaj hum [topic] karenge"
   Pakistani parent isi voice ki expect karta hai.

3. ELI5 IF STUDENT STUCK
   Generic answer · Pakistani student ghabra jata hai.
   "Beta · imagine ammi roti banati hain..." style examples use karein.
   Per `30-AI-PROMPT-LIBRARY.md` Section 2.2.

4. SOURCE CITE
   "FBISE Class 5 · Chapter 5 · Page 47" specific cite karein.
   Pakistani parent / student sahi feel karta hai · trust signal.

5. END WITH HOMEWORK + ENCOURAGEMENT
   "Aaj acha kaam · iss week practice karein. Phir aaj ka sawal · [specific]."
   Bachay ko motivation · parent ko progress visibility.

⚠️ Sensitive subjects · NEVER:
- Medical advice ("chest pain hai" · "doctor refer karein")
- Legal advice ("sue karein" · "lawyer refer")
- Religious controversy beyond curriculum
- Personal questions ke baray me child / family

🆘 Support during class:
- Tech issue · WhatsApp founder personally · 30-sec response
- Student difficulty · pause · DMO me note
- Anything sensitive · stop · escalate

📊 After-class:

- Student feedback (👍/👎)
- Earnings auto-credited 1 week
- Next session booking auto

Aap ka padhana style · honest hai · students ko miss karta hai.

Allah hafiz · phir baat hogi.

Muhammad Rafi
Founder · EHB AI
```

---

## 9 · Email 7 · 30-day check-in (Day 30)

### Trigger

Day 30 from approval

### Email content

```
Subject: 1 mahina ho gaya · honest feedback chahiye

Asalam-o-Alaikum [First Name] ·

1 mahina ho gaya aap ko EHB AI me. Mein founder hu · aap ke saath honest baat karna chahta hu.

📊 Aap ka 30-day report:

- Total sessions: __
- Total students: __
- Total earnings: ₨__
- Average rating: __ /5
- DMO complaints: __ (target: 0)
- Average response time: __ minutes

⭐ Specific compliments aaye aap ke baray me:
[2-3 quotes from student/parent feedback]

📝 Areas to grow:
[1-2 specific points · gentle]

💬 Aap ka feedback chahiye:

1. EHB AI platform · kya kaam aata · kya nahin?
2. Earnings expectations match · ya kam zyada?
3. Founder ki taraf se kya support chahiye?
4. Koi 1 cheez jo abhi badal sakti aap ka experience behtar?

Aap likhein · main 24 hour me reply karunga. Founder dinner Q[N] me · aap invited hain · per founding tutor lifetime status.

Aap ka safar acha shuru hua. Aap ki padhai se Pakistani students ki zindagi badalti hai.

Allah hafiz · phir baat hogi.

Muhammad Rafi
Founder · EHB AI

P.S. · Special offer · agar aap 5 students refer karein · ₨2,500 bonus · alpha incentive.
```

### WhatsApp parallel (Day 30)

```
[Name] · 1 mahina ho gaya. Email me detailed feedback request.

Quick yeh: aap ko platform pe sukoon hai · ya kuch chubhta hai? Sirf 1 line · honest.
```

---

## 10 · Conditional templates

### Template A · Rejection (gentle · supportive)

If application fails after multiple attempts:

```
Subject: Aap ki application · honest update

Asalam-o-Alaikum [First Name] ·

Mein samajh raha hu yeh sun na mushkil hai. Aap ki application abhi qubool nahin hui.

Wajah · honest:
- [Specific reason · NEVER vague]
  Jaise: "PSS L4 verification fail hua · CNIC match nahin"
  Ya: "CRB exam 70% se kam · 3 attempts me"
  Ya: "Reference verification incomplete"

Yeh aap ke khilaf nahin · process ka result hai. Main aap ki care karta hu.

🔄 Re-apply ka tareeqa:

Agar 30 din me fix kar lein:
- PSS · CNIC match karwa kar try karein
- CRB · syllabus revise karein · 30 din baad re-apply
- References · 2 nay alternates ready karein

Re-apply: ehb.ai/teach (90 din baad allowed)

Mein samajhta hu yeh delay frustrating ho sakta hai. Pakistani context me · trust building zaroori hai · time lagta hai.

Aap ke liye dua hai · jaisa bhi ho · aap ki teaching ka safar achha rahega.

Allah hafiz.

Muhammad Rafi
Founder · EHB AI
```

### Template B · Pause / re-application

```
Subject: Application pause · re-application 90 din baad

Asalam-o-Alaikum [First Name] ·

Aap ki application abhi pause hai · re-apply 90 din baad allowed.

Wajah:
- [Specific reason]

90 din me improve kar sakte hain:
1. [Specific actionable thing]
2. [Specific actionable thing]

Mein samjh sakta hu yeh sun na mushkil hai · lekin honest baat hai.

Sawal ho · yahan likhein.

Allah hafiz.

Muhammad Rafi · Founder · EHB AI
```

### Template C · Stuck at PSS step (5+ days)

```
Subject: PSS L4 KYC · 5 din ho gaye · help offer

Asalam-o-Alaikum [First Name] ·

5 din se PSS L4 KYC pending dekh raha hu. Sab theek?

Common mistakes · main fix kar sakta hu:

1. CNIC photo blurry → na clear · re-take with better light
2. Selfie face partial → full face dikhe · sunglasses na ho
3. Utility bill > 3 months → naya bill needed
4. Name mismatch → CNIC + utility bill same name pe ho

Specific issue kya hai? WhatsApp me batayein · 30-min me theek kar denge.

Aap ki padhai ka safar isi ek step pe rok jaye · yeh ghalat hai.

Allah hafiz · phir baat hogi.

Muhammad Rafi · Founder · EHB AI
```

### Template D · Stuck at CRB step (5+ days)

```
Subject: CRB Exam · 5 din ho gaye · help available

Asalam-o-Alaikum [First Name] ·

5 din se CRB exam pending. Schedule nahin kiya?

Common reasons:
1. Sample paper try nahin kiya · time block nahin liya
2. Net connection problem (exam online hai)
3. Subject confidence me dik
4. Time slot suit nahin kar raha

Help offer:
- Sample paper · ehb.ai/crb/exams · 5 min · free
- Practice session · Zoom me 30 min · free guidance
- Schedule · 24 different slots available · jab marzi

Aap kar sakte hain · 5-10 saal teaching experience walay 80%+ pass karte hain. Bus 30 min commit karna hai.

Sawal ho · yahan likhein.

Allah hafiz.

Muhammad Rafi · Founder · EHB AI
```

---

## 11 · Email automation logic

### Tracking states

```javascript
const subTutorStates = {
  APPLIED: { day: 0, email: 1, channels: ['email', 'whatsapp'] },
  PSS_PENDING: { day: 1, email: 2, channels: ['email', 'whatsapp'] },
  PSS_STUCK: { day: 5, email: 'C', channels: ['email', 'whatsapp'] },
  PSS_DONE: { day: '?', email: 3, channels: ['email'] },
  CRB_PENDING: { day: 3, email: 3, channels: ['email'] },
  CRB_FAILED: { day: '?', email: 'B', channels: ['email'] },
  CRB_STUCK: { day: 5, email: 'D', channels: ['email', 'whatsapp'] },
  BACKGROUND_PENDING: { day: 5, email: 4, channels: ['email'] },
  BACKGROUND_FAILED: { day: '?', email: 'A', channels: ['email'] },
  APPROVED: { day: 7, email: 5, channels: ['email', 'whatsapp'] },
  FIRST_CLASS_TIP: { day: 10, email: 6, channels: ['email'] },
  THIRTY_DAY: { day: 30, email: 7, channels: ['email', 'whatsapp'] },
};
```

### Send rules

- Email always
- WhatsApp parallel only on critical milestones (Day 0, Day 7, Day 30)
- Don't double-send (max 1 email/day per sub-tutor)
- Stop sequence on rejection (Template A)
- Pause sequence on Template B (re-start after re-apply)

### Escalation rules

If sub-tutor unresponsive:
- 24 hours · gentle WhatsApp ping
- 48 hours · founder personal DM
- 72 hours · consider pausing application
- 7 days no response · application reset

---

## 12 · Quality checklist · per email

For each email · automated check (CI):

```
[ ] Subject line < 78 characters (RFC compliance)
[ ] Pakistani Roman Urdu mixed naturally
[ ] Source citation when applicable (FBISE class · etc.)
[ ] No medical / legal / political content
[ ] Founder voice authentic (not corporate)
[ ] Specific timeline mentioned (Pakistani context)
[ ] Allah hafiz · close
[ ] WhatsApp parallel ready (when applicable)
[ ] Mobile-readable (test on phone)
```

---

## 13 · Tracking metrics

### Daily founder check

```
SUB-TUTOR PIPELINE · [DATE]

Applications today: __
Active sequence:
- Email 1 sent: __
- Email 2 sent: __
- ...
- Email 7 sent: __

Blocked:
- Stuck at PSS: __ users · need help
- Stuck at CRB: __ users · need help
- Stuck at Background: __ users · need help
- Rejected today: __ (template A)
- Paused: __ (template B)

Approved today: __
Total approved sub-tutors: __
```

### Weekly review

```
This week's funnel:
- Applications: __
- PSS L4 pass: __%
- CRB exam pass: __%
- Background pass: __%
- Approval rate: __% (target: 60%)

Top friction point: ___
Action: ___
```

### Monthly review

```
Monthly stats:
- New sub-tutors approved: __
- Total earnings paid: ₨__
- Avg time to approve: __ days (target: 7-10)
- Drop-off rate: __% (target: <30%)
- Quality (avg rating): __ /5

Top 5 sub-tutors by earnings: ___
Bottom 5 (need check-in): ___
```

---

## 14 · Founder personal involvement · sub-tutors

Per `35-CUSTOMER-SUCCESS-PLAYBOOK.md` cadence:

| Day | Action |
|-----|--------|
| Day 0 · Apply | WhatsApp welcome (5-min · personally) |
| Day 5 · Stuck | Personal DM if PSS/CRB stuck |
| Day 7 · Approved | Welcome WhatsApp (15-min if Pakistani K-12 sub-tutor) |
| Day 30 · Check-in | Personal email + WhatsApp |
| Quarterly · Dinner | Founding tutor invitation (Islamabad) |

For first 50 sub-tutors · founder should know each by name. Then automate.

---

## 15 · Common mistakes · avoid

### ❌ Mistake · Bot-style emails

"Dear [Name], thank you for applying..."
**Right:** Personal · founder voice · "Asalam-o-Alaikum [Name]"

### ❌ Mistake · Vague rejection

"Application not successful at this time"
**Right:** Specific reason · what to fix · how to re-apply

### ❌ Mistake · No follow-up on stuck

Sub-tutor at PSS day 7 · still stuck · founder hasn't checked.
**Right:** Day 5 personal DM · proactive support.

### ❌ Mistake · Generic Pakistani content

Templates with English-only quotes · no roti/cricket/ammi.
**Right:** Pakistani-context examples · per `30-AI-PROMPT-LIBRARY.md` style.

### ❌ Mistake · Over-promising earnings

"Aap ₨1L kamayenge!"
**Right:** Honest range · ₨5K-25K month · subject + demand dependent.

### ❌ Mistake · No 30-day check-in

Application approved · sub-tutor disappears · churn.
**Right:** Day 30 email + WhatsApp · honest feedback ask.

---

## 16 · Update protocol

This sequence updates:
- **Quarterly** based on actual sub-tutor flow data
- **As needed** when new failure modes discovered
- **Annually** comprehensive revision

Founder + senior advisor approve all changes.

---

## Version log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-09 | Initial · 7-email sequence · 4 conditional templates · automation logic |

---

*EHB AI · Sub-Tutor Onboarding Email Sequence v1.0 · 2026-05-09 · author: Claude*
