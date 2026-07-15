# 🎫 EHB AI · Sprint S0 Ticket List V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Sprint:** S0 · Audit + Cleanup + Infra Setup
> **Duration:** 2 weeks · first sprint after dev hire
> **Goal:** Codebase running production · CI/CD live · monitoring active · zero blockers for S1

---

## Why S0 matters

Most teams skip "audit + cleanup" sprint and dive into features. Result:
- Tests fail in CI 3 weeks later · nobody knows why
- Production bugs from environment differences
- New devs can't run the codebase locally · waste 1 week
- Deploys break randomly · no monitoring

**S0 fixes all that in 2 weeks · then S1 onwards is pure feature velocity.**

---

## 1 · Pre-sprint checklist (before Day 1 of S0)

Founder + senior advisor confirm:
- [ ] All 3 devs hired · accepted offers · started
- [ ] GitHub repo access granted (org + repo level)
- [ ] WhatsApp Dev Team group created · all members joined
- [ ] OpenAI API key with billing in `.env.example`
- [ ] MongoDB Atlas free-tier cluster provisioned
- [ ] Redis Cloud free-tier instance provisioned
- [ ] DigitalOcean account active · staging droplet created
- [ ] Cloudflare account · domain pointed
- [ ] Sentry workspace · DSN ready

If any "no" · S0 starts late · communicate honestly to investors.

---

## 2 · Sprint S0 goal (one sentence)

> "Get the entire EHB AI codebase running in CI · deployed to staging · monitored end-to-end · with zero failing tests and a clean smoke run · ready for feature work in S1."

---

## 3 · Capacity + estimate

| Role | Person | Capacity (hrs) |
|------|--------|----------------|
| Backend dev | TBD | 80 |
| Frontend dev | TBD | 80 |
| AI/Full-stack dev | TBD | 80 |
| Senior advisor (review) | TBD | 8 |
| Founder (decisions only) | Rafi | 4 |
| **TOTAL** | | **252** |

---

## 4 · Tickets · Must-ship (do or die)

### S0-001 · Fix pnpm broken symlinks

```yaml
title: Fix pnpm broken symlinks · sandbox issue from audit
priority: P0
estimate: 4 hrs
owner: backend
acceptance:
  - rm -rf node_modules + .pnpm + lockfile
  - pnpm install runs clean (no warnings)
  - All 3 services (web · api · ai) start with pnpm dev
  - .gitignore includes pnpm/.pnpm-store
labels: [P0, infra, audit]
```

### S0-002 · Fix 2 failing EHBGC tests

```yaml
title: Fix 2 EHBGC tests failing in stlService.js
priority: P0
estimate: 6 hrs
owner: backend
acceptance:
  - 58/58 STL gold-master tests pass
  - npm test --filter @ehb/api green
  - No regressions in other test files
notes: |
  Per Phase 0 audit · 56/58 currently passing
  EHBGC token deprecated per pivot · update tests to new model
  Document changes in test file header comment
labels: [P0, tests, stl]
```

### S0-003 · Set up GitHub Actions CI

```yaml
title: GitHub Actions · CI on every PR
priority: P0
estimate: 8 hrs
owner: backend
acceptance:
  - .github/workflows/ci.yml created
  - Runs on every PR + push to main
  - Steps: lint · typecheck · unit tests · build
  - Status check required for merge to main
  - Average CI run <5 min
notes: |
  Use pnpm for install · cache node_modules
  Run all 3 services' tests in parallel
labels: [P0, ci/cd, infra]
```

### S0-004 · MongoDB Atlas connection + indexes

```yaml
title: Connect MongoDB Atlas · create indexes
priority: P0
estimate: 8 hrs
owner: backend
acceptance:
  - .env has working MONGO_URI
  - All 3 models (Progress · UserNote · Bookmark) connect
  - Compound indexes created (per model definitions)
  - Connection pool tuned (10-50 connections)
  - Retry logic on connection loss
notes: |
  Use the connection string from .env (founder provided)
  Atlas free tier · M0 cluster · OK for V1
labels: [P0, database, infra]
```

### S0-005 · Redis Cloud connection + caching layer

```yaml
title: Redis Cloud setup · OTP store + AI cache
priority: P0
estimate: 6 hrs
owner: backend
acceptance:
  - .env has working REDIS_URL
  - OTP storage moves from in-memory Map to Redis
  - AI response cache (1-hour TTL on common queries)
  - Rate limit counters in Redis
  - Eviction policy: allkeys-lru
labels: [P0, cache, infra]
```

### S0-006 · OpenAI API real integration

```yaml
title: Wire real OpenAI API · streaming + cost tracking
priority: P0
estimate: 12 hrs
owner: ai
acceptance:
  - services/ai-core/router.js connects to OpenAI
  - SSE streaming end-to-end · token-by-token in browser
  - Cost tracking per request (model · tokens · $)
  - 80/15/5 routing logic (mini · 4o · 4)
  - Sensitive subject auto-route working
  - Logged to ai_stream_events collection
notes: |
  Stub already in v1Endpoints.js · just swap in real call
  Per _master-3/09-SSE-STREAMING-PROTOCOL.md
labels: [P0, ai, openai]
```

### S0-007 · DigitalOcean staging deploy

```yaml
title: Deploy to staging.ehb.ai · all 3 services
priority: P0
estimate: 16 hrs
owner: backend (lead) + frontend (web)
acceptance:
  - 1 droplet ($24/mo · 2GB) running 3 services
  - Nginx reverse proxy: /api · /ai · / (web)
  - SSL cert via Let's Encrypt + Certbot
  - PM2 managing process restarts
  - DigitalOcean Spaces for static assets
  - Auto-deploy on merge to main (GitHub Actions)
  - staging.ehb.ai reachable from public internet
labels: [P0, deploy, infra]
```

### S0-008 · Smoke test all 11 routes

```yaml
title: Smoke test · every production route loads
priority: P0
estimate: 6 hrs
owner: frontend
acceptance:
  - Test runner hits each of 11 routes
  - Verifies HTTP 200 + key element present
  - Routes: /v2-home · /education/v2 · /education/learn/[id] ·
    /education/teach · /dashboard · /profile · /register/v2 ·
    /ai-marketplace/v2 · /founder/v2 · /dmo/v2 · root
  - Runs in CI on every PR
  - Failure messages clear (which route · what error)
labels: [P0, tests, e2e]
```

---

## 5 · Tickets · Should-ship (high priority)

### S0-009 · Health check endpoints

```yaml
title: /health · /health/ready · /health/deep on all services
priority: P1
estimate: 6 hrs
owner: backend
acceptance:
  - Per _master-3/21-SELF-HEALING-INFRA-SPEC.md Section 1
  - All 3 services implement
  - Liveness: 200 always
  - Readiness: 200 if DB + Redis + critical deps OK
  - Deep: returns metrics JSON (latency · errors · memory)
  - UptimeRobot configured to ping liveness every 60s
labels: [P1, infra, monitoring]
```

### S0-010 · Sentry error tracking

```yaml
title: Sentry SDK · all 3 services · web included
priority: P1
estimate: 5 hrs
owner: backend (api · ai) + frontend (web)
acceptance:
  - @sentry/node in api + ai
  - @sentry/nextjs in web
  - Source maps uploaded on build
  - Slack alert on new error
  - Privacy: no PII in error context
labels: [P1, monitoring, errors]
```

### S0-011 · UptimeRobot + Slack alerts

```yaml
title: Uptime monitoring · alert in #ops on down
priority: P1
estimate: 3 hrs
owner: backend
acceptance:
  - 3 monitors (web · api · ai) on 60s interval
  - Slack #ops channel webhook
  - Alert on 2-consecutive-fail (avoid flap)
  - Daily digest email to founder
labels: [P1, monitoring, alerts]
```

### S0-012 · Domain + Cloudflare DNS + SSL

```yaml
title: ehb.ai live · Cloudflare proxy · SSL cert
priority: P1
estimate: 4 hrs
owner: backend
acceptance:
  - DNS A record points to staging droplet
  - Cloudflare proxy enabled (orange cloud)
  - SSL "Full (strict)" mode
  - HTTPS redirects HTTP automatically
  - HSTS enabled
  - WAF rules: rate-limit aggressive bots
labels: [P1, infra, security]
```

### S0-013 · Lighthouse + WCAG audit (real machine)

```yaml
title: Run Lighthouse on all 11 routes · target >85
priority: P1
estimate: 8 hrs
owner: frontend
acceptance:
  - Lighthouse CI runs on every PR
  - Performance >85 · Accessibility >90 · SEO >85
  - WCAG 2.1 AA verified end-to-end (per F.5)
  - Generate report · checked into _master-3/audit-results/
  - Fix any blocker (focus traps · contrast · etc.)
notes: |
  12 a11y fixes already applied in code · this verifies
labels: [P1, audit, accessibility]
```

### S0-014 · TypeScript strict mode · zero errors

```yaml
title: Enable strict TS · fix all errors
priority: P1
estimate: 12 hrs
owner: frontend (web) + backend (api)
acceptance:
  - tsconfig.json: "strict": true
  - All files compile without errors
  - No `any` types except documented escapes
  - JSDoc comments on public APIs
labels: [P1, typescript, quality]
```

### S0-015 · ESLint + Prettier · uniform code style

```yaml
title: ESLint + Prettier · auto-fix on save · pre-commit hook
priority: P1
estimate: 4 hrs
owner: frontend
acceptance:
  - .eslintrc · .prettierrc configured
  - Husky pre-commit runs lint + format
  - VS Code settings.json shared
  - CI fails on lint errors
  - Existing code auto-fixed
labels: [P1, quality, tooling]
```

### S0-016 · Logger · structured JSON logs

```yaml
title: Pino or Winston · structured JSON logs in all services
priority: P1
estimate: 6 hrs
owner: backend
acceptance:
  - Per _master-3/21-SELF-HEALING-INFRA-SPEC.md Section 8
  - JSON format with timestamp · level · service · trace_id
  - Levels: ERROR · WARN · INFO · DEBUG · TRACE
  - PII redaction (phone · email · name)
  - Rotates daily (logrotate or pino-roll)
  - Pipe to DigitalOcean Logs aggregation
labels: [P1, logging, observability]
```

### S0-017 · Rate limiting middleware

```yaml
title: Express rate limiter · per-IP and per-user
priority: P1
estimate: 4 hrs
owner: backend
acceptance:
  - express-rate-limit + Redis store
  - 100 req/min per IP (anonymous)
  - 30 req/min per authenticated user (sensitive endpoints)
  - 429 response with Retry-After header
  - DDoS protection at Cloudflare layer (already in S0-012)
labels: [P1, security, api]
```

### S0-018 · Auth middleware · JWT real

```yaml
title: Real JWT auth · replace stub in V1 routes
priority: P1
estimate: 8 hrs
owner: backend
acceptance:
  - jsonwebtoken library
  - Token issued on /api/auth/otp-verify
  - 7-day expiry · refresh token mechanism
  - middleware/auth.js validates header
  - Per-user JWT_SECRET rotation (env var)
  - Logout endpoint invalidates token (Redis blocklist)
labels: [P1, auth, security]
```

---

## 6 · Tickets · Stretch (if time)

### S0-019 · OpenAPI / Swagger docs auto-gen

```yaml
title: OpenAPI 3 spec from code · serve at /docs
priority: P2
estimate: 6 hrs
owner: backend
acceptance:
  - Swagger UI at /api/docs
  - All V1 endpoints documented
  - Try-it-out works
  - Schema validation on requests
labels: [P2, docs, api]
```

### S0-020 · Backup + restore drill

```yaml
title: Mongo + Redis backup · weekly automated
priority: P2
estimate: 4 hrs
owner: backend
acceptance:
  - mongodump runs nightly · stored in DO Spaces
  - 30-day retention
  - Restore tested · documented in runbook
  - Founder receives weekly backup status email
labels: [P2, backup, ops]
```

### S0-021 · Performance baseline · load test

```yaml
title: k6 load test · capture baseline numbers
priority: P2
estimate: 6 hrs
owner: backend
acceptance:
  - Test scripts: 100 concurrent users · realistic mix
  - Capture p50 · p95 · p99 latencies
  - Check no regressions vs baseline
  - Document in _master-3/performance-baseline.md
labels: [P2, performance, load]
```

### S0-022 · Founder cost dashboard backend

```yaml
title: API endpoints for cost dashboard mockup
priority: P2
estimate: 8 hrs
owner: backend + ai
acceptance:
  - Per cost dashboard mockup (rendered in earlier round)
  - GET /api/founder/cost-summary · last 24h
  - GET /api/founder/cost-hourly · today by hour
  - GET /api/founder/cost-by-model · today
  - GET /api/founder/top-spenders · today
  - All require A0 auth (founder only)
labels: [P2, founder, api]
```

### S0-023 · Tailwind purge + bundle size budget

```yaml
title: Tailwind CSS purge · bundle <250KB JS · <50KB CSS
priority: P2
estimate: 4 hrs
owner: frontend
acceptance:
  - Tailwind purge enabled
  - JS bundle gzipped <250KB
  - CSS bundle gzipped <50KB
  - bundlephobia checked for any 3rd-party heavy lib
  - Bundle size budget enforced in CI
labels: [P2, performance, build]
```

### S0-024 · Email + SMS provider stubs to real

```yaml
title: Wire Twilio / Postmark / Jazz API · per playbook
priority: P2
estimate: 8 hrs
owner: backend
acceptance:
  - Per _master-3/10-NOTIFICATION-TEMPLATES.md
  - SMS via Twilio (or Jazz Pakistan)
  - Email via Postmark
  - WhatsApp via Twilio WA
  - Push via Expo (future · stub OK)
  - All template renders go through provider adapters
labels: [P2, notifications, providers]
```

### S0-025 · Founder weekly ops digest

```yaml
title: Sunday 10pm · automated WhatsApp digest to founder
priority: P2
estimate: 6 hrs
owner: backend
acceptance:
  - Cron job (or BullMQ scheduled)
  - WhatsApp message: KPIs · alerts · cost · top issues
  - Includes preview of next week's sprint
  - Founder can opt out anytime
labels: [P2, automation, founder]
```

---

## 7 · Out of scope (explicit · NO scope creep)

❌ Mobile app · Phase 2
❌ Voice features · Phase 1.5
❌ Multi-language UI beyond UR/EN/Roman · Phase 2
❌ Sub-tutor video class scheduling · S2-S3
❌ Admin DMO console real backend · S3
❌ Payment integration · S2
❌ Multi-region deploy · post-Series A

If any of these slip in via PR · close the PR · document in retro.

---

## 8 · Sprint demo · Friday week 2 · 4:00 PM

Audience: founder + senior advisor + (optionally) 1 investor

Demo script:
```
1. Walk through staging.ehb.ai · all 11 routes load (3 min)
2. Live AI Tutor stream demo · check streaming works (3 min)
3. Open Sentry dashboard · show error tracking (2 min)
4. Open UptimeRobot · show monitoring (2 min)
5. Run CI in background · all green (2 min)
6. Show Lighthouse audit results (3 min)
7. Show cost dashboard backend hitting real OpenAI (3 min)
8. Q&A · founder + advisor (10 min)
```

Total: 30 min hard · be ready to defend any failure.

---

## 9 · Definition of done

S0 sprint is "done" when:

### Technical gates
- [ ] All 8 must-ship tickets merged + deployed
- [ ] At least 8 of 10 should-ship tickets done
- [ ] CI green · all tests passing
- [ ] Lighthouse >85 on all routes
- [ ] No SEV1 incidents during sprint
- [ ] Production-ish: anyone can git pull + run locally in 10 min

### Business gates
- [ ] Founder can demo to investors on staging.ehb.ai
- [ ] First investor invited to view (NDA-ed)
- [ ] Cost tracking working · daily spend visible
- [ ] Senior advisor signs off on architecture review

### Team gates
- [ ] All 3 devs comfortable with codebase
- [ ] At least 5 PRs merged per dev
- [ ] No dev burnout signals (mood >3 per retro template)
- [ ] Senior advisor approved sprint quality

---

## 10 · Sprint retro template (Friday week 2)

Use template from `16-STANDUP-REVIEW-TEMPLATES.md` Section 5.B.

Specific for S0:
- What audit findings surprised us?
- Which "should-ship" got cut · is that OK?
- Confidence level for S1 (1-10)?
- Any infra debt to track?

Action items captured · reviewed in S1 kickoff.

---

## 11 · Ticket assignment matrix

```
BACKEND DEV (~80 hrs)
  S0-001 (4h)  · pnpm fix
  S0-002 (6h)  · STL tests
  S0-003 (8h)  · GitHub CI
  S0-004 (8h)  · Mongo Atlas
  S0-005 (6h)  · Redis
  S0-007 (8h)  · DO staging (lead)
  S0-009 (6h)  · health checks
  S0-010 (3h)  · Sentry api
  S0-011 (3h)  · UptimeRobot
  S0-012 (4h)  · DNS + SSL
  S0-016 (6h)  · Logger
  S0-017 (4h)  · Rate limit
  S0-018 (8h)  · JWT real
  TOTAL = 74h · room for 1-2 stretch

FRONTEND DEV (~80 hrs)
  S0-007 (8h)  · DO staging (web)
  S0-008 (6h)  · Smoke tests
  S0-010 (2h)  · Sentry web
  S0-013 (8h)  · Lighthouse
  S0-014 (12h) · TS strict
  S0-015 (4h)  · ESLint + Prettier
  S0-019 (4h, P2) · Swagger
  S0-023 (4h, P2) · Bundle budget
  TOTAL = 48h core · 32h stretch

AI / FULL-STACK DEV (~80 hrs)
  S0-006 (12h) · OpenAI real
  S0-022 (8h, P2) · Cost dashboard backend
  S0-024 (8h, P2) · Notif providers
  S0-025 (6h, P2) · Weekly digest
  TOTAL = 12h core · 22h stretch + 46h support
  (AI dev pairs with backend on infra · pairs with frontend on UX)

SENIOR ADVISOR (~8 hrs)
  Daily 15-min check-in (5 hrs total)
  Friday demo prep (1 hr)
  Architecture review · 1-1 founder (2 hrs)
```

---

## 12 · Risk register · S0 specific

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Devs can't run codebase Day 1 | Medium | High | Pre-document setup · pair-program if stuck |
| OpenAI API integration breaks | Low | High | Test early · stub fallback ready |
| Mongo Atlas auth issues | Low | Medium | Senior advisor pairs with backend |
| Lighthouse scores lower than expected | Medium | Low | Fix in S1 · don't block S0 |
| One dev sick whole week | Low | Medium | Reduce scope · push to S1 |
| Founder pulled into investor calls | Medium | Low | Senior advisor handles team Q&A |

---

## Version log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-09 | Initial S0 ticket list · 25 tickets · 252 hrs allocated · 2-week sprint |

---

*EHB AI · Sprint S0 Ticket List v1.0 · 2026-05-09 · author: Claude*
