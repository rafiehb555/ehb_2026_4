# 📊 EHB AI · Metrics + Analytics Implementation Guide V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Use:** Dev team · founder daily · senior advisor weekly
> **Implementation:** Sprint S2-S4
> **Companion:** `21-SELF-HEALING-INFRA-SPEC.md` · cost dashboard mockup

---

## 1 · Why measure?

Without metrics:
- 5/5 KPI gate guesswork (per `08-FOUNDER-DAY1-CHECKLIST.md`)
- AI cost surprises ($100/day cap unmonitored)
- Churn detected too late (after user gone)
- Investor pitches with vague claims
- Founder decisions on gut · not data

With metrics:
- 5/5 KPI gate measurable weekly
- Cost protected by automated alerts
- Churn predicted 1-2 weeks early
- Investor confidence (real numbers)
- Founder informed decisions

**Pakistani-context principle:** Measure what matters · don't drown in dashboards. Dev team should spend 5% time on analytics · 95% on product.

---

## 2 · The 5/5 KPI gate (master metric per F.1)

These 5 are the only metrics that gate scaling decisions:

| KPI | Target | Definition |
|-----|--------|------------|
| **Active users** | 100 by Month 6 | Logged in 7+ days/30 |
| **Retention** | 30% week-over-week | Returning user / new user |
| **Positive feedback** | 75%+ | 👍 / (👍 + 👎) ratio |
| **Avg session** | 20 min | Median session length |
| **Quiz/user/wk** | 5+ | Quizzes per active user weekly |

If 5/5 hit at Month 6 · move to public launch.
If <5 hit · per `19-30-DAY-SPRINT-PLAN.md` Section 7 (recovery options).

---

## 3 · AARRR funnel · 5-stage tracking

Standard SaaS acquisition funnel · adapted Pakistani-context:

```
ACQUISITION → ACTIVATION → RETENTION → REVENUE → REFERRAL
   (signup)     (5+ sessions)  (30% WoW)  (paid sub)  (refer 1+)
```

### 3.1 · Acquisition

**Target:** Source · CAC · per-channel performance.

Metrics:
| Metric | Formula | Target |
|--------|---------|--------|
| Daily signups | New accounts / day | 5-10 (V1) |
| Signups by channel | Per-source breakdown | track all |
| Conversion rate | Signup / pageview | >5% |
| CAC by channel | Spend / signups | per `37-CAC-MARKETING-PLAYBOOK.md` |
| Time-to-first-value | Signup → 1st session | <10 min |

### 3.2 · Activation

**Target:** User completes "aha moment" · 5+ sessions in week 1.

Metrics:
| Metric | Formula | Target |
|--------|---------|--------|
| Activated users | 5+ sessions / week | 60% |
| First quiz attempted | First quiz / signups | 80% in 24h |
| Onboarding completion | Class+subject+OTP / signup | 85% |
| 7-day return rate | Active week 2 / week 1 | 50% |

### 3.3 · Retention

**Target:** 30% WoW retention · 5/5 KPI gate.

Metrics:
| Metric | Formula | Target |
|--------|---------|--------|
| WoW retention | Returning users / total | 30% |
| Cohort retention | Per-cohort over weeks | track curve |
| Daily active users (DAU) | Distinct users / day | varies |
| Monthly active users (MAU) | Distinct users / month | varies |
| DAU/MAU ratio | DAU / MAU | 0.20+ (engaged) |
| Avg session length | Total session time / sessions | 20 min |
| Streak length | Consecutive days active | track median |

### 3.4 · Revenue

**Target:** Per-user revenue · subscription growth.

Metrics:
| Metric | Formula | Target |
|--------|---------|--------|
| MRR | Total subscription / month | growing |
| ARR | MRR × 12 | growing |
| ARPU | MRR / paying users | ₨600 (mix) |
| LTV | ARPU × 8 mo | ₨4,800 |
| Churn rate | Churned / paying | 5-7% |
| Conversion to paid | Paid / signups | 30-40% |
| Upgrade rate | Family / Starter | 20-30% |

### 3.5 · Referral

**Target:** Per `37-CAC-MARKETING-PLAYBOOK.md` · referral as #1 channel.

Metrics:
| Metric | Formula | Target |
|--------|---------|--------|
| Referrals sent | Referral codes shared | track |
| Referrals converted | Successful referrals | 30% of users |
| Avg referrals per user | Total / paying users | 0.5+ |
| Referral CAC | Cost / referred user | <₨100 |

---

## 4 · Pakistani-specific metrics

Beyond AARRR · Pakistani-context-specific:

### 4.1 · Cultural engagement

```
- Roman Urdu vs English usage ratio
- Quiz mode preference (ELI5 most popular?)
- Pakistani example references in AI responses (auto-tagged)
- Sensitive subject auto-route triggers (frequency)
- Family Plan adoption (vs Starter)
- Multi-profile usage (siblings sharing)
```

### 4.2 · Regional split

```
- Islamabad / Pindi vs other regions
- Punjab vs KP vs Sindh adoption
- Urban vs suburban usage
- Pakistani cities (top 10)
```

### 4.3 · Sub-tutor metrics

```
- Verification completion rate (PSS+CRB+DMO)
- Time to first paid session
- Avg session price
- Sub-tutor monthly earnings
- Student-to-tutor matching speed
- DMO complaints per sub-tutor
- 3-strike rule activations
```

### 4.4 · Cost metrics (per `30-AI-PROMPT-LIBRARY.md` Section 4)

```
- Daily AI cost (track $4.20/hr cap)
- Cost per active user
- Model mix (gpt-4o-mini · gpt-4o · gpt-4)
- Sensitive subject routing rate
- Prompt cache hit rate
- Cost per paid user
```

---

## 5 · Implementation · where to track each

### Backend events (Mongo + ClickHouse later)

```javascript
// Per request · log to events collection
{
  event_type: 'session_start',
  user_id: 'u_abc',
  timestamp: '2026-05-09T16:42:00Z',
  metadata: {
    subject: 'math-class5',
    mode: 'eli5',
    referrer: 'whatsapp_friend',
    user_agent: '...'
  }
}
```

### Frontend events (per page)

```typescript
// Trigger via apps/web/lib/analytics.ts
analytics.track({
  event: 'quiz_completed',
  user_id,
  quiz_id,
  score: 0.85,
  timestamp: Date.now()
});
```

### Database schemas

```javascript
// services/api/src/models/Event.js (new in Sprint S2)
const EventSchema = new mongoose.Schema({
  user_id: { type: ObjectId, indexed: true },
  event_type: { type: String, indexed: true },
  timestamp: { type: Date, indexed: true },
  metadata: Object,
  device_type: String,  // mobile/desktop/tablet
  region: String,       // Islamabad/Pindi/Karachi/etc.
});

EventSchema.index({ user_id: 1, timestamp: -1 });
EventSchema.index({ event_type: 1, timestamp: -1 });
```

---

## 6 · Dashboard architecture · 3 levels

### Level 1 · Founder daily (60-second check)

```
┌──────────────────────────────────────────────────┐
│ EHB AI · Today's Snapshot · [Date]                │
├──────────────────────────────────────────────────┤
│ DAU · __  /  WoW retention · __%                  │
│ New signups · __  /  Churned · __                 │
│ AI cost today · $__  /  Revenue · ₨__             │
│                                                  │
│ 5/5 KPI Gate Progress:                            │
│  ✓ 100 users · __                                │
│  ✓ 30% retention · __                            │
│  ✓ 75% positive · __                             │
│  ✓ 20 min session · __                           │
│  ✓ 5+ quiz/user/wk · __                          │
│                                                  │
│ Top alert · ___                                   │
│ Trending up · ___                                 │
│ Trending down · ___                               │
└──────────────────────────────────────────────────┘
```

WhatsApp morning · 7 AM auto-sent.

### Level 2 · Senior advisor weekly (15-min review)

```
- Week-over-week trends (4-week view)
- Cohort analysis (signup week → retention curve)
- Channel ROI ranking
- Cost per user trend
- Top features by usage
- Sub-tutor pipeline status
- Investor metrics summary
```

### Level 3 · Investor / Board quarterly

```
- 5/5 KPI status
- Revenue + growth trajectory
- Cohort retention waterfall
- Geographic expansion
- Competitive positioning
- Product velocity (features shipped)
- Team health (NPS · burnout indicators)
```

---

## 7 · Tools recommendation

### V1 (V1 · pre-Series A · simple)

| Tool | Cost | Purpose |
|------|------|---------|
| **Mongo + custom dashboards** | Included | Backend events |
| **Grafana (free)** | $0 | Visualization |
| **Sentry (free tier)** | $0 | Error tracking |
| **UptimeRobot (free)** | $0 | Uptime |
| **Custom WhatsApp digest** | Founder builds | Daily founder check |

**Total V1 monthly:** ~$5 (negligible).

### V2 (post-Series A · 1000+ users)

| Tool | Cost | Purpose |
|------|------|---------|
| **PostHog or Mixpanel** | $300-500/mo | User behavior |
| **DataDog** | $80-150/mo | APM + errors |
| **Sentry team** | $26/mo | Error tracking |
| **ClickHouse + Grafana** | $100/mo | Long-tail analytics |
| **Custom dashboards** | Sprint cost | Founder/team views |

**Total V2 monthly:** $500-800.

### V3 (scale · 10K+ users)

| Tool | Cost | Purpose |
|------|------|---------|
| **Snowflake or BigQuery** | $1000-2000/mo | Data warehouse |
| **Tableau or Looker** | $300-500/mo | Business analytics |
| **Mixpanel pro** | $1000/mo | Behavioral |
| **DataDog pro** | $500-800/mo | Infrastructure |

**Total V3 monthly:** $3000+.

---

## 8 · Privacy-respecting metrics

Per `40-COMPLIANCE-CHECKLIST.md` Section 5 (PDP Bill 2023):

### Always log

- User_id (hashed for analytics · not PII)
- Event types
- Timestamps
- Generic device info
- Aggregate metrics

### NEVER log

- Plain phone numbers (use hash)
- Plain email addresses (use hash)
- Children's full names (initials only)
- Quiz answers in plaintext (only correctness)
- AI Tutor full responses (only metadata)

### PII redaction at logger level

```javascript
const sanitize = (data) => {
  const sanitized = { ...data };
  if (sanitized.phone) sanitized.phone = mask(sanitized.phone);
  if (sanitized.email) sanitized.email = mask(sanitized.email);
  if (sanitized.full_name) sanitized.full_name = initials(sanitized.full_name);
  return sanitized;
};
```

### Cross-border transfer

- Mongo Atlas hosted Singapore (per F.13)
- ClickHouse self-hosted DigitalOcean (Pakistan-friendly)
- No US/EU storage of PII without consent

---

## 9 · Pakistani-specific dashboards

### Family-friendly metrics view

```
┌─────────────────────────────────────────────┐
│ Aap ke bachay ka data · transparent        │
│                                             │
│ Total parhai (this week): 4 hours 23 min  │
│ Quiz pass: 12 / 14                          │
│ Streak: 7 days 🔥                            │
│ Weak area: Fractions (Math)                 │
│                                             │
│ AI Teacher said this week:                  │
│ "Beta · ammi roti banati hain..."          │
│                                             │
│ Aap ke privacy:                             │
│ ✓ PDP Bill 2023 compliant                   │
│ ✓ Singapore servers                         │
│ ✓ 30-day deletion right                     │
│ ✓ No third-party sharing                    │
└─────────────────────────────────────────────┘
```

Pakistani parents respect transparency. Show · don't hide.

### Sub-tutor view

```
┌─────────────────────────────────────────────┐
│ Aap ki teaching summary · this week         │
│                                             │
│ Sessions: 8 · Total earnings: ₨4,000        │
│ Avg rating: 4.8 / 5                         │
│ DMO complaints: 0 ✓                         │
│ STL: L7 (Trusted)                           │
│                                             │
│ Top student feedback:                       │
│ "Sir Imran ne bahut acha samjhaaya ELI5..." │
│                                             │
│ Pakistani Teacher Voice score: 92%          │
│ (Roti misalein · ammi · context · all good) │
└─────────────────────────────────────────────┘
```

---

## 10 · 5/5 KPI gate dashboard

### Founder weekly review (Sunday 8 PM)

```
┌──────────────────────────────────────────────────┐
│ 5/5 KPI Status · Week [N] · [Month YYYY]         │
├──────────────────────────────────────────────────┤
│                                                  │
│ ❶ Active Users (target: 100 by M6)               │
│    Current: 47 · WoW: +5                          │
│    Status: 🟡 (47% of target)                     │
│    Action: marketing push · 5-friend cycles       │
│                                                  │
│ ❷ Retention (target: 30% WoW)                     │
│    Current: 32% · last 4 weeks: 31% · 30% · 32% │
│    Status: ✅ ON TRACK                            │
│                                                  │
│ ❸ Positive Feedback (target: 75%)                 │
│    Current: 78% (👍 234 / (👍 234 + 👎 67))       │
│    Status: ✅ EXCEEDING                           │
│                                                  │
│ ❹ Avg Session (target: 20 min)                    │
│    Current: 18 min · last 4 weeks: 17 · 19 · 18 │
│    Status: 🟡 (90% of target)                     │
│    Action: introduce streak rewards · gamification│
│                                                  │
│ ❺ Quiz/User/Week (target: 5+)                     │
│    Current: 4.2 · last 4 weeks: 3.8 · 4.5 · 4.2 │
│    Status: 🟡 (84% of target)                     │
│    Action: quiz mode prominent placement          │
│                                                  │
│ OVERALL: 2/5 ✅ · 3/5 🟡 · 0/5 🔴                 │
│ Decision: Continue alpha · 6-month extension      │
│ Next review: [Date + 7 days]                      │
└──────────────────────────────────────────────────┘
```

This dashboard lives in founder's Sunday WhatsApp inbox.

---

## 11 · Cost monitoring (per `30-AI-PROMPT-LIBRARY.md`)

### Daily AI cost dashboard (founder phone)

```
┌──────────────────────────────────────────────────┐
│ AI Cost · Today · [Date]                         │
├──────────────────────────────────────────────────┤
│                                                  │
│ Spend today: $12.40 (₨3,500)                     │
│ vs daily cap ($100): 12.4% ✓                     │
│ Trend: down -8% from yesterday                    │
│                                                  │
│ By model:                                         │
│ - gpt-4o-mini: $8.20 (66%)                        │
│ - gpt-4o:        $3.40 (27%)                      │
│ - gpt-4:         $0.80 (7%)                       │
│                                                  │
│ By active user: $0.21/user (target: <$0.30)      │
│                                                  │
│ Anomalies: NONE today                            │
│ Auto-throttle: GREEN                             │
│                                                  │
│ This month: $168 / $500 cap (33.6% used)         │
└──────────────────────────────────────────────────┘
```

---

## 12 · Cohort analysis (retention waterfall)

```
Cohort: Users signed up Week 1 (May 2026)

Week 1: 50 users (100%)
Week 2: 32 (64%)
Week 3: 22 (44%)
Week 4: 18 (36%)
Week 5: 15 (30%) ← cohort steady state
Week 6: 14 (28%)
Week 7: 13 (26%)
Week 8: 12 (24%) - mature retention

Read this as: "After 8 weeks, 24% of original Week 1 cohort still active."
```

Founder uses this to forecast retention · adjust alpha cohort sizing.

---

## 13 · Implementation roadmap

### Sprint S2 (Month 2)

```
[ ] Event logging system
[ ] User_id hashing for analytics
[ ] Founder daily WhatsApp digest
[ ] Cost dashboard backend
[ ] 5/5 KPI tracking script
```

### Sprint S3 (Month 3)

```
[ ] Cohort analysis
[ ] Channel attribution (referrer tracking)
[ ] Pakistani-specific metrics
[ ] Privacy-redacted logging
[ ] Sub-tutor metrics dashboard
```

### Sprint S4 (Month 4)

```
[ ] Family parent dashboard
[ ] Sub-tutor self-view
[ ] Investor monthly auto-report
[ ] Dashboards live (founder · senior advisor · sub-tutor)
[ ] Daily/weekly automation
```

### Post-Series A (Sprint S6+)

```
[ ] PostHog/Mixpanel migration
[ ] ClickHouse data warehouse
[ ] Custom Looker/Tableau
[ ] ML predictions (churn risk · cost spike · etc.)
```

---

## 14 · Common founder mistakes

### ❌ Drowning in dashboards

15+ dashboards · founder reviews none · all stale.
**Right:** 3 dashboards · founder daily · senior advisor weekly · investor quarterly.

### ❌ Vanity metrics

"50K Twitter followers" · "100K downloads" · meaningless.
**Right:** Track 5/5 KPI gate metrics · ignore vanity.

### ❌ Privacy leaks in logs

Plain phone numbers in logs · PDP Bill violation.
**Right:** Hash all PII at logger level · per Section 8.

### ❌ Ignoring cost metrics

AI cost goes up · no one notices · $200/day spike.
**Right:** Daily founder dashboard · auto-throttle · per Section 11.

### ❌ Western-only metrics

Track only AARRR · ignore Pakistani-context.
**Right:** Add cultural · regional · sub-tutor metrics (Section 4).

### ❌ Too granular tracking

Track every button click · noise overwhelming.
**Right:** Track 20-30 events max in V1 · expand in V2.

### ❌ No cohort view

Aggregate "retention 30%" hides week-1 70% vs week-12 5%.
**Right:** Cohort analysis · per Section 12.

### ❌ Hiding metrics from team

Founder-only access · team flies blind.
**Right:** Senior advisor + dev team see same · transparency.

---

## 15 · Update protocol

This guide updates:
- **Quarterly** with metric refinement based on actual data
- **As needed** when new metrics emerge or fail
- **Annually** comprehensive revision

Founder + senior advisor approve changes.

---

## Version log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-09 | Initial · 5/5 KPI · AARRR · Pakistani metrics · 3-level dashboards |

---

*EHB AI · Metrics + Analytics Implementation Guide v1.0 · 2026-05-09 · author: Claude*
