# EHB Production Launch Checklist

> **Status:** LOCKED v1.0 · 2026-05-04
> **Owner:** Founder + DevOps + Legal
> **Type:** Go/no-go gate for public launch
> **Phases:** Beta (50 users) → Public (1K) → Scale (10K) → Global (100K+)

This is the **single decision document** for whether EHB is ready to ship to real users at each scale gate. Each row has owner + evidence + go/no-go.

---

## 🚦 Gate 1 — Beta Launch (50–100 users)

Target: **2026-05-15**

### Code & infrastructure
- [x] All 5 phases shipped (verified in `PRODUCTION-BLUEPRINT.md`)
- [x] Smoke test script (`scripts/smoke-test.mjs`) passing locally
- [ ] **Real `OPENAI_API_KEY`** wired in env (currently mock)
- [ ] **Stripe test→live mode** switch · webhook endpoints registered
- [ ] **JazzCash sandbox→production** credentials
- [ ] Mongo Atlas cluster M30+ provisioned (replace docker mongo)
- [ ] Redis Cloud / Upstash provisioned
- [ ] CloudFlare account · `ehb.ai` domain pointed
- [ ] Fly.io org created · 4 apps deployed (`fly deploy --config fly.{web,api,ai-core,worker}.toml`)
- [ ] CI/CD secrets set in GitHub Actions (`FLY_API_TOKEN` · `SLACK_DEPLOY_WEBHOOK`)
- [ ] Daily backups configured (Mongo Atlas snapshot · Redis AOF)

### Beta program
- [ ] 50 invitees vetted · email + WhatsApp ready
- [ ] `/beta` portal live · invite codes generated
- [ ] Onboarding email sequence T0-T5 templates uploaded to SES
- [ ] Slack workspace `ehb-beta` created · invite link in welcome email
- [ ] Beta NDA signed where needed (founder discretion)

### Quality gates
- [ ] AI 👍 rate ≥ 70% across all 6 modules in last 100 internal test runs
- [ ] STL formula 58 gold-master tests passing
- [ ] No P0 bugs in last 7 days
- [ ] Mobile app tested on real iOS + Android device

### Legal & compliance (`16-compliance/COMPLIANCE-CHECKLIST.md`)
- [ ] Privacy policy live at `/legal/privacy` · versioned
- [ ] Terms of service live at `/legal/terms`
- [ ] Cookie consent banner deployed (CMP)
- [ ] Founder + 2 advisors on the breach-response on-call list
- [ ] DPIA completed for WMS health data flow

### Founder go/no-go signal
- [ ] **Founder explicitly approves Gate 1** with written sign-off

---

## 🚦 Gate 2 — Public Launch (1K daily users)

Target: **2026-08-01**

### Backed by Gate 1 ✓ plus:

- [ ] Beta cohort 👍 rate ≥ 75%
- [ ] Beta retention day-7 ≥ 35%, day-30 ≥ 20%
- [ ] First MRR signal: ≥ 5% paid conversion in beta
- [ ] Mobile apps approved on App Store + Play Store
- [ ] Public-facing changelog has ≥ 30 entries (`/changelog`)
- [ ] Press kit ready · 3 media outreach emails drafted
- [ ] Pakistan-region Mongo Atlas replica live
- [ ] CloudFlare Edge AI Worker deployed (`infra/cloudflare/edge-ai-worker.js`)
- [ ] Real Stripe + JazzCash live keys with $5K reserved revenue guarantee
- [ ] Google Analytics + PostHog wired
- [ ] Sentry error reporting connected to all 4 services
- [ ] Customer support: email + WhatsApp · 8-hour SLA
- [ ] Founder has personal escalation access (24/7 mobile)

### Marketing assets
- [ ] Twitter / X thread queued · 5 graphics (Figma)
- [ ] LinkedIn post for founder network
- [ ] WhatsApp broadcast template ready
- [ ] One-pager PDF for partners (`5-fundraising/`)
- [ ] Demo video (2-min) on `/dev-ai` landing
- [ ] Founder podcast ready (3 podcasts identified)

### Go/no-go
- [ ] **Founder + advisors approve Gate 2** in board meeting

---

## 🚦 Gate 3 — Scale (10K daily AI calls / 5K DAU)

Target: **2026-11-01**

### Backed by Gate 2 ✓ plus:

- [ ] Mongo replica set 3 nodes (auto-elect primary) · `docker-compose.prod.yml` validated
- [ ] Redis Sentinel HA tested (failover drill)
- [ ] BullMQ workers scaled to 4+ replicas via `fly.worker.toml`
- [ ] **Mongo → ClickHouse migration cron** running nightly 02:00 PKT
- [ ] AI cost monitor alerts at $1K/day spend
- [ ] Paid plans collecting MRR ≥ $5K
- [ ] PSS verifications ≥ 1500 (proves user identity infra works)
- [ ] CRB exam library ≥ 5 industries with 100+ questions each
- [ ] DMO complaint resolution ≥ 95% within SLA
- [ ] First 10 white-label tenants onboarded (`/white-label`)
- [ ] Per-industry microservice split (`services/ai-modules/{wms,ols,...}/`) deployed for top-2 modules
- [ ] Region replicas: KSA + UAE Mongo replicas live
- [ ] Polkadot mainnet anchoring verified live (`polkadotMainnet.js`)

### Compliance milestones
- [ ] SOC 2 Type II audit started (12-month observation period)
- [ ] GDPR Article 30 RoPA published
- [ ] Saudi PDPL data residency confirmed via SDAIA filing

### Go/no-go
- [ ] **Board approves Gate 3** · Series A close OR self-sustained P&L

---

## 🚦 Gate 4 — Global (100K+ MAU / multi-region)

Target: **2027-04-01**

### Backed by Gate 3 ✓ plus:

- [ ] PK MAU > 100K
- [ ] Revenue > $50K/mo across all tiers + white-label
- [ ] All 4 regions live: PK · UAE · KSA · TR (or substitute)
- [ ] Multi-language UI: en · ur · ar · tr (next: bahasa, es)
- [ ] Country-localized industry KBs for active regions
- [ ] White-label SDK has ≥ 50 tenants
- [ ] Mobile apps localized in 4+ languages
- [ ] Edge AI handles ≥ 30% of L0 free queries (proven via analytics)
- [ ] All 6 industry modules running as standalone microservices
- [ ] ClickHouse warehouse > 100M ai_calls rows
- [ ] Founder hands off day-to-day to COO; sets Series B narrative

### Global compliance
- [ ] SOC 2 Type II report received
- [ ] GDPR · PDPL · DIFC DPL · Pakistan PDPA all green
- [ ] Per-country DPO appointed where required

---

## 🛟 Production runbook references

| Scenario | Runbook |
|----------|---------|
| AI quality drop on a module | `/founder` quality alerts → "Fix prompt" CTA |
| Payment failure spike | `/api/webhooks/health` + Stripe dashboard |
| Mongo failover | Atlas alerts → automatic primary re-election |
| Redis failure | Sentinel quorum → automatic master promotion |
| Worker queue stuck | `pnpm --filter @ehb/worker dev` to inspect · restart |
| Daily brief missed | `POST /api/daily-brief/run-now` (founder cookie) |
| Fraud signal flood | Auto-freeze + founder alert · review in `/founder` actions |
| Region failover | Fly.io regional fallback ladder (`khi → dxb → ams → iad`) |

---

## 📊 Smoke test before every deploy

```bash
# Local
API_BASE=http://localhost:5000 WEB_BASE=http://localhost:3000 node scripts/smoke-test.mjs

# Staging
API_BASE=https://staging.ehb-api.fly.dev WEB_BASE=https://staging.ehb.ai node scripts/smoke-test.mjs

# Production (with founder cookie for full coverage)
API_BASE=https://ehb-api.fly.dev WEB_BASE=https://ehb.ai \
  FOUNDER_COOKIE='ehb_session=...' \
  node scripts/smoke-test.mjs
```

Exit code 0 → deploy proceeds · 1 → blocks deploy.

---

## 🧯 Disaster recovery

| Tier | Restore time | Procedure |
|------|--------------|-----------|
| RTO | 30 min | Fly machine restart from latest image |
| RPO Mongo | 5 min | Atlas point-in-time restore |
| RPO Redis | 0 (Sentinel) | Auto-failover to replica |
| RPO ClickHouse | 24h | Daily backup to S3 · restore via `clickhouse-client --restore` |
| Region failure | 5 min | Fly DNS auto-routes to fallback region |

---

## 🔗 Linked

- `10-ai-system/PRODUCTION-BLUEPRINT.md` — full architecture (5 phases · 100% shipped)
- `15-ui-system/DEV-AI-PAGE-UX-FLOW.md` — `/dev-ai` UX spec
- `15-ui-system/FOUNDER-CONTROL-PANEL.md` — `/founder` spec
- `15-ui-system/UIUX-AUTO-SAVE-PROTOCOL.md` — change-management
- `16-compliance/COMPLIANCE-CHECKLIST.md` — SOC 2 · GDPR · PDPL
- `scripts/smoke-test.mjs` — automated E2E gate
- `docker-compose.prod.yml` · `fly.*.toml` — deploy targets
- `.github/workflows/deploy.yml` — CI/CD

---

*Production Launch Checklist v1.0 · LOCKED 2026-05-04 · Owner: Founder*
