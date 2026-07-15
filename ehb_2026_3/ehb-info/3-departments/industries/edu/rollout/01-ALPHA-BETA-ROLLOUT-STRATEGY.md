# EDU Rollout 01 · Alpha + Beta Rollout Strategy · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase F.6 · Education execution Priority 11)
> **Founder rule:** "ROLL OUT SLOWLY · VALIDATE CONSTANTLY"
> **Strategy:** Light canonical · references Round 27 Pilot Service Catalog · existing W1-W4 sprint tickets · KPI gates

---

## 1. SCOPE

This canonical defines **Education AI rollout phases** (Alpha → Private Beta → Public Beta → School Pilot → Regional → National). 

**Heavy reference to existing locks** (NOT new):
- Round 27 Pilot Service Catalog (12 EDU services for June 5)
- Phase 1 + Phase 2 Build Order (locked)
- W1-W4 Sprint Tickets (existing)
- 5/5 KPI Gate (locked Round 16)
- 5 Pilot Subs · 5 cities (locked)

---

## 2. 6-STAGE ROLLOUT (LOCKED)

| Stage | Audience | Duration | KPI Gate | Action |
|:-----:|----------|:--------:|:--------:|--------|
| **1 · Internal Alpha** | EHB team (founder + 3 devs + 5 close advisors) | 2 weeks (W4 + W5) | Internal sign-off | Bug bash · core flow validation |
| **2 · Private Beta** | 50-100 invited (Sub-Tutor friends · selected students) | 2-4 weeks | NPS ≥ 40 internal | Real usage · AI quality · UX feedback |
| **3 · Controlled Public Beta** | 500-1000 (waitlist · invite codes) | 4-6 weeks | 5/5 KPI gate · 30-day | Per locked Round 16 KPIs |
| **4 · School Pilot** | 5 schools/academies in 5 pilot cities | 4-8 weeks | 70%+ student retention · 80%+ NPS | School-level operations · curriculum integration |
| **5 · Regional Expansion** | All Punjab (per Q5 OLS pattern · Punjab first for Education too?) | 8-16 weeks | 5/5 KPI sustained · franchise activation | Sub-Academy onboarding scale |
| **6 · National Expansion** | All Pakistan + diaspora | Ongoing | Founder go-no-go quarterly | Multi-region · multi-currency · multilingual full |

---

## 3. STAGE 1 · INTERNAL ALPHA (W4 + W5 · prior to June 5 pilot)

### Audience
- Founder (Muhammad Rafi)
- 3 hired devs (Backend · Frontend · UI/UX)
- 5 close advisors (selected by founder · NDA signed)
- 0 actual external users

### Goals
1. Verify all 12 EDU pilot services flows work end-to-end
2. AI Tutor responds correctly across 8 educational categories
3. Settlement flows correctly per Universal 50/20/10/10/10
4. Audit hash chain unbroken
5. 4 dashboards (User · Sub · Master · Admin) functional

### Methodology
- Daily bug bash sessions (1 hour · founder hosts)
- Each tester completes 5 specific learning journeys
- Issues logged in GitHub Issues
- Weekly retrospective

### Success Criteria (Internal Alpha → Private Beta gate)
- 0 P0 bugs open
- ≤ 5 P1 bugs open
- All 4 dashboards functional
- AI Tutor response p95 < 3s
- Settlement Engine 58 STL gold-master tests pass
- Founder sign-off

### Tools Used
- GitHub Issues (bug tracking)
- Existing /admin/ai-quality dashboard (per task #194)
- Daily standup (per Backend Workflow)

---

## 4. STAGE 2 · PRIVATE BETA (post-pilot launch · ~late June)

### Audience
- 50-100 invited testers
- Mix: students (under-13 with guardians · 13-18 · 18+ adults)
- Recruited via: founder network · 5 Sub-Tutor friends · LinkedIn beta-testers
- Pakistan-only

### Goals
1. Real-world AI Tutor quality (hallucination rate · multilingual EN/UR)
2. Learning Memory effectiveness (does AI remember meaningfully?)
3. Quiz engine (anti-cheat · adaptive difficulty)
4. STL discipline tracking
5. Engagement patterns (DAU · session length)

### Daily Operations (founder-led)
- Morning: review overnight feedback (👍/👎 ratio · escalations)
- Midday: AI Quality Dashboard review (per task #194)
- Evening: Daily summary email to beta cohort
- Weekly: 1-hour live Q&A (founder + students)

### Beta KPIs (track daily · per AI quality dashboard)
- Active users / 100 invited (target ≥ 30)
- AI Tutor satisfaction (👍/👎 ratio · target ≥ 80% positive)
- Hallucination reports (target < 2%)
- Quiz completion rate (target ≥ 60%)
- Multilingual usage (UR % · cultural fit)
- STL growth (avg per user · target +10/week)
- Burnout signals (alert if > 5% users flagged)

### Issues + Iteration
- Issues categorized: AI quality · UX · Performance · Content · Bug
- Iteration cycle: weekly hot-fixes · bi-weekly minor releases · monthly major
- Per Release Governance (queued · upcoming canonical)

### Success Criteria (Private Beta → Public Beta gate)
- ≥ 50% of invited active in week 4
- AI Tutor 👍 ratio ≥ 80%
- 0 P0 incidents in last 14 days
- 0 child safety incidents
- 0 emotional distress escalations unresolved
- NPS ≥ 40
- Founder sign-off

---

## 5. INVITE SYSTEM (Private Beta · controlled growth)

### Mechanism
- Waitlist on landing page (`/beta/waitlist`)
- Invite codes (8-char alphanumeric)
- Each invitee can invite 2 friends after 1 week active (viral element · controlled)
- Daily invite cap (50/day · prevents floods)

### Tracking
- DB table: `edu_beta_invites` (code · referrer_user_id · used_by_user_id · used_at)
- Analytics dashboard: invite tree visualization
- Conversion rate (invite sent → signup → active)

### Quality Filter
- Application form: age · grade · subject interest · why interested · device available
- Founder reviews applications (Phase 2 W1-W2 · ~30 min/day)
- AI-assisted scoring (per growth/onboarding pattern · existing build)

---

## 6. AI QUALITY OPERATIONS (Beta-onwards)

### Per existing builds (tasks #190 · #194 · #218)
- 👍/👎 micro-feedback (already built)
- /admin/ai-quality dashboard (already built)
- Multi-AI Box transparency (task #189 · already built)
- Validation phase mode active (≥ 30 votes · ≥ 5/handler · ≥ 2 handlers)

### Daily AI Operations Routine
1. **AM (9 AM PKT):** Review overnight 👎 reports
   - Categorize: Inaccurate · Off-topic · Too complex · Inappropriate · Other
   - Flag patterns (3+ same category in 24h = alert)
2. **Midday (1 PM PKT):** AI confidence trend check
   - If avg confidence drops > 10% in 24h → investigate
3. **PM (6 PM PKT):** Daily AI quality summary
   - Email to founder + AI Operations
   - Topics with declining quality flagged
4. **Weekly:** Re-train trigger if any handler quality < threshold

### Rollback Plan
Per Release Governance pattern (queued):
- AI handler version pinned in env var
- Roll back via env var change + restart
- Monitor 1 hour post-rollback
- Alert founder + AI Ops if metrics don't recover

---

## 7. INFRASTRUCTURE VALIDATION (per existing W3+W4 tickets)

### Already locked in tickets
- W3: 58 STL gold-master tests
- W3: Race condition test (10K runs · 0 lost money)
- W4: External pentest (OWASP Top 10)
- W4: Load testing (k6 · 1K concurrent)
- W4: Monitoring (Prometheus + Grafana 6 dashboards)

### EDU-Specific Stress Tests (Beta phase)
- 100 concurrent AI Tutor sessions (target p95 < 3s)
- 1K students taking quiz simultaneously (timer accuracy ± 1s)
- Memory retrieval at scale (500 active students · vector search p95 < 200ms)
- LiveKit live class with 50 students (Phase 2 · video quality)
- Multilingual response generation under load (no degradation EN vs UR)

---

## 8. SUPPORT OPERATIONS (Beta-onwards)

### Tier 1 · Self-Service
- FAQ page (multilingual)
- AI Tutor itself answers basic questions
- Searchable knowledge base
- Video tutorials (5-min onboarding)

### Tier 2 · Founder + Support Lead
- Email: support@ehb-tech.com (Phase 2 hire: Support Lead)
- Phase 1: founder responds personally (Beta = small audience · feasible)
- Response SLA: 24h (Beta) → 12h (Public) → 4h (School Pilot)
- WhatsApp Business (popular Pakistan channel)

### Tier 3 · Critical Incidents (per EDU Security canonical Section 6)
- Self-harm signal: 30-min response · founder + DMO
- Mass AI hallucination: 1-hour response
- Security breach: immediate · founder
- Guardian escalation (under-13): 4-hour response

---

## 9. GOVERNANCE MONITORING (Beta-onwards)

Per OLS Governance pattern + EDU Security:
- Daily Bar Council-equivalent check (HEC for EDU)
- Weekly DMO complaint review (per 7-tier escalation)
- Monthly governance audit
- Quarterly compliance report (founder · investors)

EDU-specific checks:
- Under-13 student session lengths (no overworking)
- Burnout risk score trends
- Guardian satisfaction (post-month survey)
- Cheating incidents (graduated consequences applied correctly)
- Content moderation false positive rate

---

## 10. CONTROLLED SCALING RULES

```
Stage 1→2 transition:  Manual · founder approval per cohort (50 at a time)
Stage 2→3 transition:  KPI gate (5/5 KPI · 30 days)
Stage 3→4 transition:  School-level MOU + onboarding · 5 schools/cities
Stage 4→5 transition:  KPI sustained · franchise system activation
Stage 5→6 transition:  Quarterly board review (when team scales)

Throttle controls:
- Max signups/day: 50 (Beta) · 200 (Public Beta) · 1K (School) · unlimited (Regional)
- AI request quota: per tier (L0=3/day · L1+=unlimited)
- Concurrent users: scale infrastructure 1 step ahead
```

---

## 11. BACKEND OF ROLLOUT (data layer)

### Tables (extends EDU LMS Core schema)
```sql
-- Beta cohort tracking (Phase 2 add)
CREATE TABLE edu_beta_cohorts (
  id UUID PRIMARY KEY,
  name VARCHAR(50),                  -- "Internal Alpha" · "Private Beta 1" · etc.
  stage SMALLINT,                    -- 1-6
  invite_count INT DEFAULT 0,
  active_count INT DEFAULT 0,
  started_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  outcomes JSONB                     -- KPI snapshots
);

-- Invite tracking
CREATE TABLE edu_beta_invites (
  id UUID PRIMARY KEY,
  code VARCHAR(10) UNIQUE,
  cohort_id UUID REFERENCES edu_beta_cohorts(id),
  referrer_user_id UUID REFERENCES users(id),
  used_by_user_id UUID REFERENCES users(id),
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  used_at TIMESTAMPTZ
);
```

### Feature flags (per Release Governance · queued canonical)
- `edu_alpha_only` (gates Stage 1 features)
- `edu_beta_invites` (gates invite system)
- `edu_school_pilot` (gates B2B school features)
- `edu_regional_lock` (geo-restrict during Stages 1-4)

---

## 12. SUCCESS METRICS PER STAGE

| Stage | Success Metric | Target |
|:-----:|----------------|:------:|
| 1 · Alpha | 0 P0 bugs · 58 tests pass | 100% |
| 2 · Private Beta | NPS · weekly retention | NPS ≥ 40 · WAU/MAU ≥ 40% |
| 3 · Public Beta | 5/5 KPI gate (per Round 16) | All 5 pass |
| 4 · School Pilot | School satisfaction · student retention | 80%+ NPS · 70%+ retention |
| 5 · Regional | Province growth · franchise activations | 5+ Sub-Academies · 100+ teachers |
| 6 · National | Total students · GMV | 100K+ students · PKR 10M+ GMV |

---

## 🔗 BINDING REFERENCES

- `EHB-PILOT-SERVICE-CATALOG.md` v1.1 (12 EDU services for June 5)
- `EHB-PRIORITY-BUILD-ORDER.md` v1.0 (Phase 1 W1-W4)
- `_planning/W4-STABILIZATION-TICKETS.md` (UAT · pentest · monitoring)
- `EHB-FOUNDER-MASTER-PLAN-V1.md` (5/5 KPI gate per Round 16)
- `EDUCATION-AI-QUALITY.md` (AI quality dashboard · validation phase mode)
- `EDU-EDUCATION-UNIFIED.md` v1.1
- `01-IDENTITY-AI-SAFETY-ARCHITECTURE.md` v1.0 (incident response · governance)
- `01-LEARNING-MEMORY-ARCHITECTURE.md` v1.0 (privacy · burnout signals)
- Existing tasks #190 · #194 · #218 (AI quality · feedback systems)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase F.6 · EDU Rollout 01 · Education execution Priority 11)** — Created. 6-stage rollout (Alpha → Private Beta → Public Beta → School Pilot → Regional → National). Per founder spec FIRST TASK = Internal Alpha + Private Beta architecture. Lighter canonical (~500 lines · NOT 700) · heavy cross-reference to existing locks (Round 27 Pilot · W1-W4 tickets · 5/5 KPI gate · existing AI quality builds). Invite system · daily AI ops routine · stage transition rules · success metrics · backend tables.

---

*EDU Rollout 01 · Alpha + Beta Strategy · v1.0 LOCKED 2026-05-08 · "Roll out slowly · validate constantly · controlled growth · 6-stage gates."*
