# 📅 EHB AI · Standup + Review Templates V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Use:** Activate Day 1 of dev team · all 5 templates ready
> **Per:** Execution OS §20 (Weekly review) + F.13 (Audit trail)
> **Cadence:** daily · weekly · monthly · sprint-bounded

---

## Why these templates?

Without structured rituals · early-stage teams drift in 2 weeks:
- Status unclear ("kya kaam ho raha hai?")
- Blockers compound silently
- Founder loses signal
- Investors get vague updates
- Sprint commitments slip without explanation

**Solution:** 5 templates · time-bounded · honest format · accountability built-in.

| # | Template | Cadence | Duration | Audience |
|---|----------|---------|----------|----------|
| 1 | Daily standup | Daily 9:30 AM | 15 min | Whole team |
| 2 | Weekly team review | Monday 11 AM | 30 min | Whole team |
| 3 | Founder weekly retro | Saturday | 30 min | Founder solo |
| 4 | Monthly investor update | 1st of month | written | All investors |
| 5 | Sprint kickoff + retro | Per sprint (2-week) | 60 min | Whole team |

---

## 1 · Daily Standup Template

**Cadence:** Daily 9:30 AM PKT · 15 min hard cap · WhatsApp video group

**Format:** Each person · 90 seconds max · 3 questions in order:

```
🎯 Yesterday: ___ (kya kiya · what shipped)
🚧 Today: ___ (kya plan hai · what's next)
🚨 Blockers: ___ (kya rok raha hai · who/what helps)
```

**Founder always last** — sets tone after team speaks.

**Rules:**
- ❌ No problem-solving in standup (take offline · 1-1)
- ❌ No reading code · architecture discussion
- ❌ No "I'm working on the same thing" — be specific
- ✅ "I shipped X" · "I'm starting Y" · "blocked by Z"
- ✅ If late > 5 min · skipped (catch up async)
- ✅ Recording optional · group chat note must

**Example (Backend dev · 90 sec):**

```
Yesterday:
✓ Shipped GET /api/notes pagination
✓ Fixed Mongo connection pool leak
~ Started OTP rate-limit (75% done)

Today:
→ Finish OTP rate-limit + tests
→ Review Frontend's PR #42 (1 hr)
→ Pair with AI dev on streaming SSE timeout

Blockers:
🚨 Need OpenAI billing limit decision (founder · 5 min)
```

**Async fallback (if dev sick / late):**

WhatsApp message before 9:30 AM:

```
SU [Name] · async standup
Y: shipped X · Y · Z
T: starting A · B
B: blocked by C
```

**Founder's own standup (always last):**

```
Yesterday:
✓ Investor call · Mr. Khan (warm · ₨3L commit)
✓ Reviewed 2 PRs (Backend · Frontend)

Today:
→ Lawyer call · 11 AM (legal docs sign-off)
→ Standup retro write-up
→ Hire interview candidate #3 (4 PM)

Blockers:
🚨 Bank account opening · stuck in branch verification
   (no team help · my action item)
```

---

## 2 · Weekly Team Review Template

**Cadence:** Monday 11:00 AM PKT · 30 min · video call (founder leads)

**Agenda (strict):**

```
0-5 min  · Last week wins
5-15 min · Last week issues + lessons
15-25 min · This week priorities (top 3)
25-30 min · Open questions / team feedback
```

### Template (paste into shared doc · founder fills with team input)

```markdown
# Week Review · [DATE]

## 1 · Last week wins (5 min)
- ✅ [thing shipped] · [who] · [impact]
- ✅ [thing shipped] · [who] · [impact]
- ✅ [thing shipped] · [who] · [impact]

(Celebrate. 1-2 sentences each. Energy is real signal.)

## 2 · Last week issues (10 min)
| Issue | Owner | Status | Lesson |
|-------|-------|--------|--------|
| [problem] | [person] | resolved/open | [what we learned] |
| [problem] | [person] | resolved/open | [what we learned] |

## 3 · This week priorities (10 min)
Top 3 max. If 4th appears · cut something.
1. [P1 · ticket # · owner · target Friday]
2. [P2 · ticket # · owner · target Friday]
3. [P3 · ticket # · owner · target Friday]

## 4 · Drift check (3 min)
- New features that snuck in this week? [yes/no · what]
- Architecture decisions made without founder approval? [yes/no · what]
- AI cost vs budget: ___% (target <80%)
- Production blueprint deviation? [yes/no]

## 5 · 5/5 KPI check (2 min)
| KPI | Target | Current | Trend |
|-----|--------|---------|-------|
| Active users | 100 | __ | ↑/↓/= |
| WoW retention | 30% | __% | ↑/↓/= |
| Positive feedback | 75% | __% | ↑/↓/= |
| Avg session | 20 min | __ | ↑/↓/= |
| Quizzes/user/wk | 5+ | __ | ↑/↓/= |

(All N/A pre-launch. Activate after V1 deploys.)

## 6 · Open team questions (5 min)
- [What does the team want from founder?]
- [Cross-team coordination needs?]
- [Tooling / process improvements?]

## 7 · Move HOLD ↔ ACTIVE (1 min)
Anything we should pause this week?
Anything paused that should restart?

## 8 · Next week preview
Brief mention of what's coming — sprint boundary check.

---
Recorder: [name]
Founder sign-off: Muhammad Rafi
Next review: [date]
```

**Critical rules:**
- ❌ No tech deep-dive (offline)
- ❌ No HR / salary discussions (1-1)
- ❌ No new feature debates (sprint kickoff only)
- ✅ Honest about misses · don't varnish
- ✅ Energy check · is anyone burnt out?
- ✅ Public commitment to next week priorities

---

## 3 · Founder Weekly Retro Template (Solo)

**Cadence:** Saturday morning · 30 min · alone with notebook

**Why solo retro matters:**
Team standups don't give founder space to ask "should we even be doing this?"
Saturday solo retro = strategic check-in · pivot signal detection.

### Template

```markdown
# Founder Retro · Week of [DATE]

## Energy + state
- Sleep this week (avg hours): __
- Family time score (1-10): __
- Burnout signal (1-10 · 10 = burnt out): __
- Excited about EHB this week (1-10): __

If burnout > 6 OR excited < 5 · STOP.
This week's plan = personal recovery · not work.

## What I built · what I avoided
✅ Things I showed up for: ___
❌ Things I avoided / procrastinated: ___
🤔 Why I avoided them (be honest): ___

## What surprised me
- Positive surprise: ___
- Negative surprise: ___

## Strategic question of the week
Pick ONE big question:
- "Are we on the right path?"
- "Is V1 scope still right?"
- "Is the team / advisor / investors mix working?"
- "What's the one thing if we did would unlock the most?"

Answer · 1 paragraph.

## 5 critical answers status
- [ ] Capital available: ___
- [ ] SECP company registered: ___
- [ ] GitHub URL: ___
- [ ] .env real key: ___
- [ ] Junior dev salary tier: ___

## Investor pulse
- Met this week: ___
- Committed this week: ___
- Pipeline value (warm + hot): ___
- Round close % complete: __%

## Hire pulse
- Open positions: ___
- Applications received: ___
- Stage 2 interviews this week: ___
- Stage 3 take-homes graded: ___
- Offers extended this week: ___

## Successor / risk check
- Designated successor named? Y/N · who: ___
- Bus factor: who's the only person who knows X? ___
- Single-point-of-failure mitigations needed: ___

## Top 3 actions for next week
1. ___
2. ___
3. ___

If 4 actions appear · cut the lowest-priority one.

## Letter to my future self (1 sentence)
___

(Read these at month 3 · year 1 · year 5. Patterns emerge.)

---
Date: [DATE]
Signed: Muhammad Rafi
```

**Founder discipline:**
- 30 min uninterrupted (phone away)
- Same place every week (kitchen table · cafe · masjid library)
- Save in `_master-3/founder-retros/[YYYY-MM-DD].md` (private)
- Read the previous 4 weeks before writing this one

---

## 4 · Monthly Investor Update Template

**Cadence:** 1st of every month · email + WhatsApp · all investors same content

**Length:** Strict 1 page · ~400 words · 5-min read

### Template

```markdown
# EHB AI · Monthly Update · [Month YYYY]

Asalam-o-Alaikum [investor first names],

[1-paragraph greeting · honest tone · acknowledge any miss]

## What we shipped this month
- [milestone 1]
- [milestone 2]
- [milestone 3]

## Numbers
| Metric | Last month | This month | Trend |
|--------|------------|------------|-------|
| Active users | __ | __ | ↑/↓/= |
| Paying users | __ | __ | ↑/↓/= |
| Monthly revenue (₨) | __ | __ | ↑/↓/= |
| AI cost (₨) | __ | __ | ↑/↓/= |
| Burn rate (₨/mo) | __ | __ | ↑/↓/= |
| Runway remaining | __ months | __ months | — |

## Wins
- [single best thing]
- [second best thing]

## Misses (honest section)
- [what didn't happen · why · learned what]
- [what didn't happen · why · learned what]

## What we need from you (specific asks · OK to skip if none)
- Connect us to: [type of person]
- Feedback on: [specific question]
- Promote on: [LinkedIn / WhatsApp etc.]

## What's next month
- [priority 1]
- [priority 2]

## Quote of the month (optional · if heartwarming)
"[anonymous student / parent / tutor quote]"

## Cap table changes
None this month / [if any: dilution · new investor · etc.]

## How to reach me
WhatsApp · email · or quarterly Q&A call (next: [date]).

Shukriya for your trust.

— Muhammad Rafi
   Founder & CEO · EHB AI
```

**Rules:**
- ❌ NEVER skip a month · even if month was bad ("nothing happened" is OK)
- ❌ NEVER hide misses · they find out anyway · honesty compounds trust
- ❌ NEVER promise next month results
- ✅ Same template every time (predictability builds trust)
- ✅ One page only · investors are busy
- ✅ Numbers always · directional words don't cut it

---

## 5 · Sprint Kickoff + Retro Templates

**Cadence:** Every 2 weeks · sprint boundary

**Sprint kickoff:** Monday morning · 60 min
**Sprint retro:** Friday afternoon · 60 min · 2 weeks later

### 5.A · Sprint Kickoff Template

```markdown
# Sprint S[N] Kickoff · [START DATE] - [END DATE]

## Sprint goal (one sentence)
[E.g. "Ship streaming AI Tutor with 3 modes to staging · 50 internal testers"]

## Sprint capacity
| Role | Person | Capacity (hrs) | OOO/blocked |
|------|--------|----------------|-------------|
| Backend | __ | __ | __ |
| Frontend | __ | __ | __ |
| AI/Full-stack | __ | __ | __ |
| Founder (review) | __ | __ | __ |

Total: __ hrs

## Tickets (estimated · committed)

### Must-ship (do or die)
| # | Title | Owner | Estimate | Acceptance |
|---|-------|-------|----------|-----------|
| __ | [feature] | __ | __ hrs | [demo-able] |

### Should-ship (high priority)
| # | Title | Owner | Estimate | Acceptance |
|---|-------|-------|----------|-----------|
| __ | [feature] | __ | __ hrs | [demo-able] |

### Stretch (if time)
| # | Title | Owner | Estimate | Acceptance |
|---|-------|-------|----------|-----------|
| __ | [feature] | __ | __ hrs | [demo-able] |

## Dependencies + risks
- Dependency: [external · what · who unblocks]
- Risk: [what could fail · mitigation]

## Out of scope (explicitly · prevent scope creep)
- [thing 1]
- [thing 2]

## Demo schedule (Friday week 2)
- 4:00 PM · founder + senior advisor + investor (optional)
- Demo prep: 3:30 PM
- Recording: yes/no

## Questions / ambiguity
- [ ] [What's unclear?]
- [ ] [What needs founder decision?]

---
Sprint #: S[N]
Recorded: [name]
Sign-off: founder + each owner
```

### 5.B · Sprint Retro Template

```markdown
# Sprint S[N] Retro · [DATE]

## Did we ship sprint goal?
✅ / 🟡 / 🔴 · [brief explanation]

## Velocity
| Category | Committed | Shipped | % |
|----------|-----------|---------|---|
| Must-ship | __ | __ | __% |
| Should-ship | __ | __ | __% |
| Stretch | __ | __ | __% |

## What went well · keep doing
- [thing 1]
- [thing 2]

## What went poorly · stop doing
- [thing 1]
- [thing 2]

## What we learned · start doing
- [thing 1]
- [thing 2]

## Action items for next sprint
| Action | Owner | Due | Status |
|--------|-------|-----|--------|
| __ | __ | __ | __ |

## Demo highlights
- [link to recording / screenshot]

## Investor / advisor feedback (if invited)
- [their key feedback]

## Founder mood / team mood (5 = great, 1 = bad)
| Person | Mood | Reason |
|--------|------|--------|
| Founder | __ | __ |
| Backend dev | __ | __ |
| Frontend dev | __ | __ |
| AI dev | __ | __ |

If anyone < 3 · 1-1 with founder before Monday.

---
Sprint #: S[N]
Date: [DATE]
Recorded: [name]
```

**Sprint retro rules:**
- ❌ No blame language ("you missed the deadline")
- ✅ System language ("the deadline missed because [process gap]")
- ❌ No surprise complaints (raise during sprint · not retro)
- ✅ Action items always have owner + due date
- ✅ Founder mood tracked publicly · normalizes vulnerability

---

## 6 · Founder ritual stack (combined view)

```
DAY      RITUAL                            DURATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Daily    Standup (9:30 AM)                 15 min
Mon      Weekly team review (11 AM)        30 min
Sat      Founder solo retro                30 min
1st      Monthly investor update           60 min (write)
Sprint   Kickoff (Mon · 2-wk)              60 min
Sprint   Retro (Fri · end)                 60 min
Quarter  Investor Q&A call                 60 min
Annual   Strategic offsite (founder + EAB) 1 day
```

**Total founder ritual time per week:** ~3 hours
**ROI:** Avoids 10+ hours of fire-fighting later

---

## 7 · Anti-pattern detection

If any of these appear · founder must intervene:

### Standup smells
- 🚨 Same blocker 3 days in row · escalate · don't wait
- 🚨 Vague "working on stuff" · break it down · be specific
- 🚨 "I forgot to mention" · standup not safe space yet
- 🚨 Founder skipped > 1 day · sets bad example

### Weekly review smells
- 🚨 Wins list bigger than issues list every single week · over-celebrating
- 🚨 Same issues recurring 4+ weeks · root cause not fixed
- 🚨 No "this week priorities" · drifting
- 🚨 5/5 KPI not improving 2+ weeks · pivot signal

### Sprint retro smells
- 🚨 Velocity < 60% commit 2 sprints in row · over-committing
- 🚨 No action items from retro · learning not applied
- 🚨 Mood < 3 anyone · burnout risk
- 🚨 Out-of-scope items shipped · prioritization broken

### Investor update smells
- 🚨 Skipped a month · trust erodes
- 🚨 Too many wins · no honest misses · investors stop reading
- 🚨 No specific asks · investors feel useless
- 🚨 Numbers ambiguous · "growing" not "+18%"

---

## 8 · Quick reference card (print + tape on wall)

```
DAILY STANDUP (9:30 · 15 min)
  Y / T / B
  No problem-solving
  Founder last

WEEKLY REVIEW (Mon 11 · 30 min)
  Wins → Issues → Top 3 → Drift → KPIs

FOUNDER RETRO (Sat · 30 min · solo)
  Energy → 5 critical → Strategic Q

INVESTOR UPDATE (1st · 1 page)
  Wins → Numbers → Misses → Asks

SPRINT (2-wk · kickoff + retro)
  Goal → Capacity → Must/Should/Stretch
```

---

*EHB AI · Standup + Review Templates v1.0 · 2026-05-09 · author: Claude*
