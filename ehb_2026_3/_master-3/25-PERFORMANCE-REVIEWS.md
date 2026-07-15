# 📈 EHB AI · Performance Review Templates V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Use:** Founder + senior advisor reviewing devs · 3-month · 6-month · annual
> **Audience:** Backend dev · Frontend dev · AI/Full-stack dev · Senior advisor (annual only)
> **First review:** ~90 days post hire start · per Hiring Package

---

## Why structured reviews?

Most Pakistani startups skip reviews. Result:
- Devs don't know how they're doing · low engagement
- Founder avoids hard conversations · debt accumulates
- Raises happen randomly · perceived as unfair
- Termination becomes traumatic event · should've been gradual signal

**With structured reviews:**
- Devs get clear feedback · improve faster
- Founder practices hard conversations · gets easier
- Raises feel earned · documented criteria
- Performance issues caught at 3-month · not 12-month

**Founder discipline:** Don't skip reviews even if "things going well." Compounds.

---

## 1 · Review cadence

| Time | Review type | Duration | Outcome |
|------|------------|----------|---------|
| Week 4 | Quick check-in | 30 min | "Going well?" + minor adjustments |
| Month 3 | First formal review | 90 min | Probation pass/fail · feedback · adjustments |
| Month 6 | Mid-year review | 90 min | Confirmation · raise consideration · path forward |
| Month 12 | Annual review | 2 hrs | Raise · promotion · or PIP |
| Annual | Senior advisor review | 1 hr | Founder reviews advisor · advisor reviews founder |

**Founder + senior advisor jointly conduct all dev reviews from Month 6 onwards.**

---

## 2 · Pre-review setup (founder · 2 days before)

### Data to gather

For each dev under review:
- [ ] PR count + merge rate (GitHub)
- [ ] Tickets shipped vs committed (sprint board)
- [ ] Code review feedback received (PR comments)
- [ ] Standup participation (founder's notes)
- [ ] Slack/WhatsApp engagement (subjective · responsive · helpful)
- [ ] Sprint retro mood scores (per `16-STANDUP-REVIEW-TEMPLATES.md`)
- [ ] Production incidents caused (if any)
- [ ] Any complaints (DMO-style · but rare for internal team)

### Self-review template (sent 7 days before)

```
EHB AI · Self-Review · [DATE]
Dev name: ___
Role: ___
Period: ___ to ___

1. WINS · what I'm proud of
   - 
   - 
   - 

2. STRUGGLES · what was hard
   - 
   - 
   - 

3. WHAT I LEARNED
   - 
   - 
   - 

4. GOAL PROGRESS
   - Goal 1 (from last review): ___ status
   - Goal 2: ___ status
   - Goal 3: ___ status

5. NEXT GOALS · what I want to focus on
   - 
   - 

6. AMA TO FOUNDER · what I want to ask/say
   - 

7. CONFIDENCE 1-10
   - In codebase: ___
   - In team: ___
   - In direction: ___

8. WANT TO STAY 1-10
   - ___
   - If <8 · what would change?
```

Dev fills out · sends back · founder reviews before meeting.

---

## 3 · 3-Month Review Template (probation)

### Pre-meeting (founder · 1 hr)

Read self-review · gather data · prepare:
- 3 specific wins to praise (concrete examples)
- 1-2 areas to grow (constructive · not personal)
- Honest assessment: pass · pass-with-conditions · fail probation

### Meeting agenda (90 min)

```
0-10 min   · Greeting + warm up · personal life check
10-30 min  · Dev's self-review · let them talk first
30-50 min  · Founder feedback · wins + growth areas
50-70 min  · Goals for next 3 months · jointly set
70-85 min  · Compensation discussion · if applicable
85-90 min  · Sign-off · next review date set
```

### Performance dimensions (rate 1-5)

```
TECHNICAL
[ ] Code quality (PRs · fewer bugs · clean architecture)        : __ /5
[ ] Velocity (tickets shipped vs committed)                     : __ /5
[ ] Independence (works without constant guidance)              : __ /5
[ ] Learning rate (picks up new tech · adapts)                  : __ /5

BEHAVIORAL
[ ] Communication (responsive · clear · proactive)              : __ /5
[ ] Collaboration (helpful · knowledge sharing · pair work)     : __ /5
[ ] Reliability (delivers on commitments · honest about delays) : __ /5
[ ] Professionalism (standup · meetings · feedback handling)    : __ /5

EHB-SPECIFIC
[ ] Architecture awareness (reads canonicals · doesn't drift)   : __ /5
[ ] User empathy (Pakistani context · accessibility)            : __ /5
[ ] Security mindset (no PII leaks · auth · data handling)      : __ /5

TOTAL: __ / 55
```

### Decision matrix

| Total | Decision | Action |
|-------|----------|--------|
| 45-55 | Strong pass | Continue · path to raise at 6M |
| 35-44 | Pass | Continue · 1-2 specific growth areas |
| 25-34 | Pass with conditions | 30-day improvement plan · check-in week 16 |
| 15-24 | Concern | Honest conversation · 60-day PIP · clear bar |
| <15 | Fail probation | Termination conversation · 30-day notice |

### Honest feedback delivery (Pakistani context)

#### When pass strong (45+)

> "[Name] · 3 mahine bahut achhe rahe hain. Specific cheez:
> [3 wins with examples]
>
> Aap continue karte rahein. Month 6 par hum salary review karenge.
> Agar trend yeh raha · raise ki strong case hai.
>
> Kuch sawal ya concern aapka?"

#### When pass with conditions (25-34)

> "[Name] · 3 mahine me kuch achha hua · kuch jagah hum behtar
> kar sakte hain. Specifically:
> [Wins · 2-3]
> [Growth areas · 1-2 · specific examples]
>
> Agle 30 din me main yeh dekhna chahta hu:
> [Specific measurable goal]
>
> Hum week 16 par phir baith ke baat karenge. Agar yeh achhe se
> hua · Month 6 review tak full pass."

#### When fail probation (<15)

> "[Name] · main aap se honest baat karna chahta hu. Probation
> review me · expectations match nahin hue. Specifically:
> [Specific data · not vague feelings]
>
> Yeh kahin se mistake nahin · sirf fit nahin hua. Aap ke liye
> bhi best yeh hai · hum 30-day notice par decide karen.
>
> Severance: ek month salary + outplacement help.
> Reference: positive on technical effort · honest about fit.
>
> Kya aap koi alternate dekha hai? Main personally help karunga
> next role find karne me."

**Critical Pakistani context:** Don't drag out. Don't humiliate. Honest + respectful + helpful next steps. This protects reputation in small Pakistani tech community.

### Goal-setting (next 3 months · 3 max)

```
GOAL 1 · TECHNICAL
Specific: ___
Measurable: ___ (how will we know it's done)
Owner: dev
Reviewer: senior advisor / founder
Due: month 6 review

GOAL 2 · BEHAVIORAL
Specific: ___
Measurable: ___
Owner: dev
Due: month 6

GOAL 3 · GROWTH (optional · stretch)
Specific: ___
Measurable: ___
Owner: dev
Due: month 6
```

---

## 4 · 6-Month Review Template

### Same structure as 3-month + add:

#### Compensation review

```
CURRENT COMP
- Base salary: ₨___ /month
- Equity grant: ___% (if any)
- Total comp: ₨___ /year

PERFORMANCE-LINKED ADJUSTMENT
Decision criteria:

Outstanding (50-55 total) → 15-20% raise OR equity bump
Strong (45-49) → 10-15% raise
Solid (40-44) → 5-10% raise
Acceptable (35-39) → No raise · clarification meeting
Concern (<35) → No raise · PIP

NEW COMP (effective month 7+):
- Base: ₨___ /month
- Equity: ___%
- Total: ₨___ /year
```

#### Path forward · 12-month outlook

Discuss honest:
- What does next 6 months look like?
- Senior dev path · tech lead consideration?
- Specialization (AI · backend · frontend lead)?
- Skill gaps to close?

Document in shared Drive.

---

## 5 · Annual Review Template

### Same as 6-month + add:

#### Promotion track

```
CURRENT LEVEL: Junior dev / Mid · Senior dev / Lead

PROMOTION CRITERIA (must hit 4 of 5):
[ ] Tech depth · independent design + execution
[ ] Mentorship · helps junior teammate or founder
[ ] Strategic thinking · suggests architecture improvements
[ ] Reliability · 95%+ ticket completion rate
[ ] Investor-ready · could demo to investor without founder

PROMOTION DECISION: __ (yes/no)

If yes:
- New title: ___
- New comp: ₨___ /month
- Equity bump: ___%
- Effective: ___

If no · path:
- 6-month plan to hit criteria
- Clear gating items
- Re-review at month 18
```

#### Pulse check

```
1-10 SCALE

Are you happy here? __
Recommend EHB to a friend? __
Founder's leadership effective? __
Senior advisor adding value? __
Compensation fair vs market? __
Growth opportunity sufficient? __
Work-life balance acceptable? __

ANY of these <6 · founder takes seriously · separate 1-1 to dig.
```

---

## 6 · Senior advisor review (annual · founder + advisor)

### Founder reviews advisor (30 min)

```
ADVISOR · ___
Period · last 12 months

VALUE DELIVERED
[ ] Strategic clarity (1-5): ___
[ ] Hiring help (1-5): ___
[ ] Investor intros (1-5): ___
[ ] Architecture sounding board (1-5): ___
[ ] Crisis support (1-5): ___

CONCERNS
- 

CONTRACT REVIEW
- Continue · adjust · part ways?
- Compensation review (₨50-100K/mo range)?

DECISION: ___ continue / ___ adjust / ___ part ways
```

### Advisor reviews founder (30 min)

Reverse · honest. Founder must hear:
- Where am I drifting?
- What am I avoiding?
- Am I burning out?
- Is the team feeling heard?

This is hardest meeting · most valuable.

---

## 7 · Performance Improvement Plan (PIP) template

When dev scores <35 in any review:

```
EHB AI · PIP · [DATE]
Dev name: ___
Period: 60 days from ___ to ___

REASON FOR PIP
- Specific deficiency 1
- Specific deficiency 2
- Specific deficiency 3

(no vague "needs to do better" · be specific with data)

GOALS · MUST HIT BY DAY 60
1. [Specific · measurable · time-bound]
2. [Specific · measurable · time-bound]
3. [Specific · measurable · time-bound]

SUPPORT PROVIDED
- Weekly 1-1 with founder (every Mon · 30 min)
- Pair-programming · 2 hrs/week with senior dev
- Specific resources · books · courses
- No additional cost to dev

CHECK-IN SCHEDULE
- Week 2 · informal status
- Week 4 · formal mid-PIP review
- Week 8 · final review · pass / fail decision

SUCCESS = PIP closed · normal track resumes
FAIL = 30-day notice · severance per contract

I understand this PIP and commit to good-faith effort:
Dev: ___________ Date: ___
Founder: ___________ Date: ___
```

---

## 8 · Termination conversation template

When PIP fails OR severe issue (theft · harassment · fraud):

```
CONVERSATION FLOW (45 min · founder + senior advisor)

0-5 min · Greeting · acknowledge difficult conversation

5-10 min · State decision clearly
"After [PIP / investigation] · we've decided to part ways. This
is final · not for negotiation. Today is your last day."

10-20 min · Walk through:
- Severance: 1 month salary · paid in 7 days
- Outplacement: founder helps find next role · references
- Equity vesting: stops as of today (stock per vesting schedule)
- Final paperwork: separation agreement · NDA reminder
- Access: revoked end-of-day · personal items returned

20-30 min · Listen to dev's response (don't argue)
Acknowledge feelings · stay respectful · don't apologize for decision

30-40 min · Practical handover
- Document current work
- Hand off WhatsApp Business / accounts
- Knowledge transfer to remaining team

40-45 min · End respectfully
"Yeh kahin se mistake nahin · sirf fit nahin hua. Aap ke liye
bhi best yeh hai. Main aap ki next role search me help karunga."

DOCUMENTATION (founder records same day):
- Date · time · attendees
- What was said · key decisions
- Severance + commitments
- Sign-offs (separation agreement)

NEVER:
- Surprise via email/WhatsApp (always in-person · ya video)
- Drag past 45 min (causes harm)
- Get into specific deficiencies again (already in PIP)
- Apologize for the decision itself
- Make it personal
```

### Pakistani-context cultural sensitivity

- Always Friday afternoon (gives weekend to process)
- Senior advisor present (not just founder · respect)
- Severance always paid (legal + ethical · ₨1-2 lakh range)
- No public announcement (preserve dignity in small community)
- References offered (positive on what was good · honest about fit)
- Help with next role search (genuine · not just lip service)

This is the founder's hardest job. Don't avoid it · don't rush it · don't drag it.

---

## 9 · Compensation philosophy (founder framework)

### Base salary anchors (V1 · post-fundraise)

| Role | Junior (0-2 yr) | Mid (2-5 yr) | Senior (5+ yr) |
|------|----------------|--------------|----------------|
| Backend | ₨80-100K | ₨100-130K | ₨130-180K |
| Frontend | ₨80-100K | ₨100-130K | ₨130-180K |
| AI/Full-stack | ₨100-120K | ₨120-160K | ₨160-200K |

### Raise cadence

- 6-month raise: 5-15% (strong performers)
- 12-month raise: 10-20% (consistent strong)
- Off-cycle raise: rare · only for retention

### Equity (post-Series A)

V1 friends-and-family round · NO dev equity (keep cap clean).

Post-Series A · ESOP pool 20%:
- Backend lead: 0.5-1%
- Frontend lead: 0.5-1%
- AI specialist: 0.5-1.5%
- Senior dev: 0.25-0.75%

Vesting: 4-yr · 1-yr cliff · same as founder.

### Bonus pool (post-cash-positive · year 2+)

- Hit yearly KPI: 2 months bonus
- Exceed: 3 months
- Company sells: pro-rata equity payout

---

## 10 · Documentation discipline

After every review:
- [ ] Notes saved in `_master-3/founder-decisions/reviews/[YYYY-MM-DD]-[dev].md`
- [ ] Goals tracked in shared Drive
- [ ] Compensation changes in cap table doc
- [ ] If PIP · separate doc with weekly updates
- [ ] If termination · legal docs in lawyer-held vault

Quarterly · founder reviews these docs for patterns.

---

## 11 · Founder self-discipline

### Common founder mistakes (avoid)

❌ Skipping a 3-month review because "things are going well"
❌ Promising raise verbally · not formalizing
❌ Avoiding PIP because uncomfortable · letting drift
❌ Hiring fast · firing slow (should be reverse)
❌ Treating Pakistani devs as "less than" Western devs
❌ Public criticism · private should-have-been
❌ Inconsistent expectations across devs

### What good founders do

✅ Reviews on calendar · non-negotiable
✅ Documented · consistent format
✅ Honest + respectful + actionable
✅ Lawyer-vetted termination process
✅ Pakistani-context-appropriate
✅ Senior advisor partner in hard conversations

---

## 12 · Annual cycle calendar

```
JAN  · Annual reviews start
FEB  · All annual reviews complete
MAR  · Compensation adjustments effective
APR  · Quarterly check-in standups
MAY  · 6-month interim reviews (if needed)
JUN  · Mid-year planning offsite
JUL  · Quarterly reviews
AUG  · Performance trend analysis
SEP  · Year-end planning · raise pool decisions
OCT  · Quarterly reviews
NOV  · Annual review prep · self-reviews requested
DEC  · Founder retro · advisor review

Repeat annually.
```

---

## Version log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-09 | Initial templates · 3-mo · 6-mo · annual · PIP · termination |

---

*EHB AI · Performance Review Templates v1.0 · 2026-05-09 · author: Claude*
