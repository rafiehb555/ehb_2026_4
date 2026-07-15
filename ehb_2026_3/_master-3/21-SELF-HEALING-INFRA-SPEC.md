# 🩺 EHB AI · Self-Healing Infrastructure Spec V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Per:** F.13 EDU Autonomous Governance · Self-Healing Infra + AI Risk Prediction
> **Audience:** Dev team (post-hire) · senior advisor · founder reference
> **Implementation phase:** Sprint S0-S2 · before alpha launch

---

## Why this spec?

Without monitoring + auto-recovery · the team gets paged at 2 AM for things that should fix themselves. With this spec:

- 80% of common failures auto-recover before paging anyone
- 15% trigger soft alerts (Slack/WhatsApp · low priority)
- 5% page founder/senior dev (true emergencies)

**Goal:** Founder never wakes up at 2 AM unless there's actual fire. Dev team focused on building features · not firefighting.

---

## 1 · Health check architecture

### 1.1 Three layers of checks

```
LAYER 1 · LIVENESS (every 10s)
  Is the service even running?
  └─ HTTP 200 on /health
  └─ Process responding to signals

LAYER 2 · READINESS (every 30s)
  Can the service handle traffic?
  └─ DB connection alive
  └─ Redis connection alive
  └─ External APIs reachable (OpenAI, etc.)
  └─ Migration state correct

LAYER 3 · DEEP HEALTH (every 5min)
  Is the service performing well?
  └─ Latency p50 < threshold
  └─ Error rate < 1%
  └─ Memory usage < 80%
  └─ AI quality score > 0.7
```

### 1.2 Standard endpoints (all services)

```
GET /health         → 200 always (liveness)
GET /health/ready   → 200 if all deps OK
GET /health/deep    → 200 with metrics JSON
```

Every service (web · api · ai · worker) implements all three.

---

## 2 · Critical metrics to monitor

### 2.1 · Application metrics

| Metric | Target | Alert at |
|--------|--------|----------|
| API p50 latency | <100ms | >300ms |
| API p99 latency | <500ms | >2s |
| API error rate | <0.5% | >2% |
| Frontend page load | <2s | >5s |
| AI streaming TTFT | <1s | >3s |
| AI response time | <8s | >20s |
| WebSocket connections | active | >5min disconnect |

### 2.2 · Database metrics

| Metric | Target | Alert at |
|--------|--------|----------|
| Mongo connection pool | <70% | >90% |
| Slow queries | <5/min | >20/min |
| Replication lag | <1s | >10s |
| Disk usage | <70% | >85% |
| Backup status | daily | missed >24hr |

### 2.3 · Cache metrics

| Metric | Target | Alert at |
|--------|--------|----------|
| Redis hit rate | >85% | <60% |
| Redis memory | <70% | >90% |
| Eviction rate | <100/min | >1K/min |
| Connection errors | 0 | >10/min |

### 2.4 · AI metrics (per F.7 + F.13)

| Metric | Target | Alert at |
|--------|--------|----------|
| Daily cost | <$100 | >$80 (warn) >$100 (kill) |
| Cost per user | <$0.30 | >$0.50 |
| Hallucination rate | <2% | >5% |
| User feedback positive | >75% | <60% |
| Sensitive route trigger rate | <2% | >5% |
| Model latency (gpt-4o-mini) | <1s | >3s |

### 2.5 · Business metrics

| Metric | Target | Alert at |
|--------|--------|----------|
| Active users (real-time) | varies | -50% from prev day |
| Signup rate | varies | -50% from baseline |
| Quiz completion rate | >70% | <40% |
| 5-star feedback | >60% | <40% |

---

## 3 · Alert tiers · who wakes up

### Tier 0 · Auto-fixed (no alert)

System fixes itself. Logged for review · no notification.
- API instance restarted (memory leak recovered)
- Mongo connection retried successfully
- Redis cache rebuilt
- Worker job retried with success

### Tier 1 · Slack #ops (silent)

Logged · visible · no immediate action needed.
- Single retry happened
- Latency spike <30s
- Single 500 error
- Cost spend at 70% of cap

### Tier 2 · Slack #ops + WhatsApp dev-team (urgent · 30 min response)

Senior dev or on-call investigates within 30 min.
- p99 latency >2s for >5 min
- Error rate >2% for >5 min
- Mongo replication lag >10s
- AI cost at 80% of cap
- Multiple service restarts (>3 in 1 hr)

### Tier 3 · Page senior dev + founder (15 min response)

True production fire · wake up.
- Service down >2 min
- Mongo primary unreachable
- Redis cluster down
- Daily AI cap reached (force throttle)
- Error rate >10% sustained
- Anomalous traffic (DDoS suspected)

### Tier 4 · Page everyone (founder + EAB convene)

Existential. Founder · senior advisor · lawyer all paged.
- Data leak detected
- Customer data breach
- Critical security vulnerability exploited
- Regulator action notice received
- Sustained outage >30 min affecting all users

---

## 4 · Auto-recovery patterns

### 4.1 · Service crash recovery

```
DETECTION (Layer 1 fails)
  ↓
ATTEMPT 1 · graceful restart (within 30s)
  ↓ if fails
ATTEMPT 2 · forced kill + restart
  ↓ if fails
ATTEMPT 3 · spin up new instance · drain old
  ↓ if fails
ALERT TIER 3 · page senior dev
```

### 4.2 · Database connection lost

```
DETECTION (connection error)
  ↓
RETRY exponential backoff (1s · 2s · 4s · 8s · 16s)
  ↓ if all 5 fail
SWITCH to read replica (if available)
  ↓ if no replica
ENABLE degraded mode (read-only · cached responses)
  ↓
ALERT TIER 2 · investigate Mongo state
```

### 4.3 · OpenAI API down

```
DETECTION (5xx or timeout from OpenAI)
  ↓
RETRY with exponential backoff (max 3)
  ↓ if all fail
FALLBACK 1 · try Anthropic Claude (same prompt)
  ↓ if fails
FALLBACK 2 · cached canned response from KB
  ↓
USER MESSAGE · "AI thoda busy hai · 30 sec me wapas try karein"
ALERT TIER 1 · log incident
```

### 4.4 · AI cost runaway

```
DETECTION (hourly cost > $4.20 OR daily > $100)
  ↓
AUTO-ACTION 1 · force gpt-4o-mini for ALL queries (no gpt-4o · gpt-4)
  ↓ if cost still climbing
AUTO-ACTION 2 · enable rate limiting (max 1 query per user per minute)
  ↓ if cost still climbing
AUTO-ACTION 3 · disable AI Tutor entirely · user-facing message
  ↓
ALERT TIER 3 · page founder · cost emergency
```

### 4.5 · Memory leak detection

```
DETECTION (memory > 80% for >5 min)
  ↓
AUTO-ACTION 1 · trigger graceful restart at next 0-traffic window
  ↓ if no quiet window in 30 min
AUTO-ACTION 2 · spin up replacement · drain old
  ↓
ALERT TIER 2 · investigate leak in code review
```

### 4.6 · Bot / abuse detection

```
DETECTION (>50 queries from single user in 5 min · or pattern match)
  ↓
AUTO-ACTION 1 · CAPTCHA challenge
  ↓ if failed
AUTO-ACTION 2 · rate limit (1 query per minute)
  ↓ if pattern persists
AUTO-ACTION 3 · IP block (24-hour) + user account suspend
  ↓
ALERT TIER 2 · officer review (DMO)
```

---

## 5 · AI risk prediction (per F.13)

### 5.1 · What we predict

| Risk | Signal | Action |
|------|--------|--------|
| Cost spike | Hourly trending up >150% from baseline | Force cheaper model |
| Quality drop | 👎 rate up >50% in 1 hr | Alert + sample review |
| Hallucination cluster | Same wrong answer pattern across users | Pull response · review |
| Sensitive subject overflow | Auto-route triggers >5% of queries | Add human capacity |
| User churn signal | Active users -20% in 24 hr | Founder review |
| Tutor stress | DMO complaints >3 from same tutor in 1 day | Suspend pending review |
| Server saturation | Latency p99 trending up | Pre-scale instances |
| Data anomaly | Sudden insert rate change | Audit log · check schema |

### 5.2 · Prediction model (V1 · simple thresholds)

```
class RiskPredictor:
    def assess_cost_risk(self):
        current_hour = get_current_hour_spend()
        baseline = get_7day_average_at_this_hour()
        if current_hour > baseline * 1.5:
            return Risk(level='medium', action='force_cheap_model')
        if current_hour > baseline * 2.5:
            return Risk(level='high', action='throttle_immediately')
        return Risk(level='ok')
```

### 5.3 · Prediction model (V2 · ML-driven · post-launch)

After 3 months of data:
- Train model on incident history
- Predict outages 5-15 min before they happen
- Pre-scale or pre-mitigate proactively
- Use Prophet or simple LSTM for time series

---

## 6 · Runbooks · common failures

### 6.1 · Service won't start

```
1. Check logs · last 100 lines
2. Verify env vars present (.env loaded?)
3. Check port not in use (lsof -i :PORT)
4. Verify Mongo connection string
5. Try local vs prod config
6. If still stuck · git revert last commit · retry
```

### 6.2 · Database slow

```
1. Run db.currentOp() · find long-running queries
2. Kill if obviously stuck (>30 sec)
3. Check missing indexes (db.collection.find().explain())
4. Check disk usage · cleanup old logs
5. If repeated · escalate to senior dev
```

### 6.3 · AI responses degraded

```
1. Check OpenAI status (https://status.openai.com)
2. Check our error logs for specific error code
3. Test with curl directly (bypass our wrappers)
4. Check API key valid + has billing
5. Check our prompt template hasn't broken
6. Switch to fallback model temporarily
```

### 6.4 · Customer can't login

```
1. Check OTP service running (twilio dashboard)
2. Verify phone format expected (+92...)
3. Check rate limiter not blocking
4. Check Redis storing OTP (not deleted prematurely)
5. If single user · clear their session · resend OTP
6. If many users · roll back recent auth changes
```

### 6.5 · "Site is down"

```
1. Cloudflare status (status.cloudflare.com)
2. DigitalOcean droplet alive (web console)
3. Internal services responding (curl localhost)
4. DNS resolving correctly (dig ehb.ai)
5. SSL cert valid (expiry?)
6. Roll back to last known good deploy if needed
```

---

## 7 · Monitoring stack recommendation

### V1 · simple + free (first 6 months)

| Layer | Tool | Cost |
|-------|------|------|
| Uptime | UptimeRobot | Free (50 monitors) |
| Logs | DigitalOcean Logs | Included |
| Metrics | Prometheus + Grafana (self-hosted on $5 droplet) | $5/mo |
| Alerts | Slack webhook + WhatsApp via Twilio | $0-10/mo |
| Error tracking | Sentry free tier | Free (5K events) |

**Total V1 monthly:** ~$15-25 · acceptable for budget.

### V2 · post-Series A (after 1000+ users)

| Layer | Tool | Cost |
|-------|------|------|
| APM | DataDog or New Relic | $80-150/mo |
| Logs | DataDog Logs | $50-100/mo |
| Errors | Sentry team plan | $26/mo |
| Synthetic | DataDog Synthetics | $20/mo |

**Total V2 monthly:** ~$180-300 · acceptable post Series A.

---

## 8 · Logging conventions

### 8.1 · Log levels

```
ERROR  · system unable to function · alert immediately
WARN   · degraded but functioning · investigate soon
INFO   · normal operation milestone (request handled · job complete)
DEBUG  · troubleshooting only · disabled in prod
TRACE  · most verbose · only in dev
```

### 8.2 · Log format (JSON · machine-readable)

```json
{
  "timestamp": "2026-05-09T16:42:31Z",
  "level": "INFO",
  "service": "api",
  "trace_id": "abc-123-def",
  "user_id": "user_xyz",
  "endpoint": "/api/learn/ai",
  "method": "POST",
  "status": 200,
  "latency_ms": 78,
  "msg": "AI response streamed"
}
```

### 8.3 · PII handling

NEVER log:
- Phone numbers (mask: 03**-***-1234)
- Emails (mask: a***@example.com)
- Full names (use user_id reference)
- Children's chat content (only metadata)

ALWAYS log:
- Request ID + trace ID
- Endpoint hit
- Latency + status
- Error messages (redacted of PII)

---

## 9 · Incident response

### 9.1 · Severity levels

| Severity | Definition | Response |
|----------|------------|----------|
| SEV1 | Production down · users blocked | War room within 15 min |
| SEV2 | Major degradation · subset blocked | War room within 1 hour |
| SEV3 | Minor degradation · workaround exists | Same-day fix |
| SEV4 | Cosmetic · doesn't block | Backlog |

### 9.2 · Incident commander role

When SEV1 declared:
1. First responder = Incident Commander (until handed off)
2. Open war room (WhatsApp Voice or Zoom)
3. Stop the bleeding (rollback · disable · escalate)
4. Communicate every 15 min in #ops
5. Postmortem within 48 hours

### 9.3 · Postmortem template

```markdown
# Incident Postmortem · [DATE]

## Summary
[1 paragraph · what happened · impact]

## Timeline
- HH:MM · first signal
- HH:MM · alert fired
- HH:MM · responder paged
- HH:MM · investigation started
- HH:MM · root cause found
- HH:MM · mitigation applied
- HH:MM · service restored

## Root cause
[Technical detail · 5 whys analysis]

## Impact
- Users affected: __
- Duration: __ min
- Revenue impact: __ ₨ (if applicable)

## What went well
- [thing 1]
- [thing 2]

## What went poorly
- [thing 1]
- [thing 2]

## Action items
| Action | Owner | Due |
|--------|-------|-----|
| __ | __ | __ |

## Lessons
- [insight for team]

Date: __
Author: __
Reviewers: senior advisor · founder
```

---

## 10 · Founder role in incidents

### Tier 1-2 incidents (SEV3-SEV4)
- Senior dev handles
- Founder gets summary in next standup

### Tier 3 incidents (SEV2)
- Senior dev handles
- Founder notified within 30 min
- Founder may approve war room escalation

### Tier 4 incidents (SEV1)
- Founder always involved
- Decisions: rollback · scale · communicate · refund
- Founder is spokesperson if public

### Crisis (data breach · regulator)
- Per `18-FOUNDER-PRESS-KIT.md` Section 8
- Founder + senior advisor + lawyer immediately
- EAB convene within 24 hours

---

## 11 · Implementation roadmap

### Sprint S0 (Week 1-2 · audit + setup)

- [ ] Health check endpoints in all 3 services
- [ ] UptimeRobot configured (50 monitors)
- [ ] Slack webhook for ops channel
- [ ] WhatsApp dev-team group created
- [ ] Sentry SDK integrated · error tracking live

### Sprint S1 (Week 3-4 · auto-recovery)

- [ ] Service auto-restart on crash (PM2 or systemd)
- [ ] Mongo connection retry logic
- [ ] OpenAI fallback to Anthropic Claude
- [ ] Cost throttle automation (forced model downgrade)
- [ ] Memory leak detection + restart

### Sprint S2 (Week 5-6 · risk prediction V1)

- [ ] Cost spike predictor
- [ ] Quality drop predictor (👎 rate spike)
- [ ] Bot detection rule (CAPTCHA → ratelimit → ban)
- [ ] Sensitive subject auto-route
- [ ] Daily ops dashboard (founder cost view)

### Sprint S3+ (post-launch)

- [ ] Full Prometheus + Grafana stack
- [ ] Load testing automation
- [ ] Disaster recovery runbook
- [ ] ML-driven prediction (V2)
- [ ] Multi-region failover (when scale demands)

---

## 12 · Founder dashboard for ops health

Founder daily 60-second check (see `13-LIVE-DEMO-SCRIPT.md` for live demo · ops dashboard mockup separately):

```
GREEN ALL = healthy
- API uptime 24h: __%
- AI cost today: $__
- Active users: __
- Open incidents: __
- 5-star ratings today: __%

RED FLAGS = wake founder
- Uptime <99.5%
- Cost >80% cap
- Active users -50% from prev day
- Open SEV1 unresolved >2 hours
```

---

## Version log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-09 | Initial spec · 5 alert tiers · 6 auto-recovery patterns · 5 runbooks · monitoring stack |

---

*EHB AI · Self-Healing Infrastructure Spec v1.0 · 2026-05-09 · author: Claude*
