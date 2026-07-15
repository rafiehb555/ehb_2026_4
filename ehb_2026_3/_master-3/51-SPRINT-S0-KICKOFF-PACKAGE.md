# 🚀 EHB · Item #51 · Sprint S0 Kickoff Package

> **Status:** ✅ READY · Dev-Team-Executable
> **Owner:** Tech Lead (TL) · Backend (BE) · Frontend (FE) · DevOps (DO)
> **Phase:** Sprint S0 · Foundation Hardening · Week 1-2
> **Capital:** ₨3 crore total · S0 budget ~₨6L
> **Source plan:** `50-IMPLEMENTATION-ROADMAP.md` Section 4
> **Date:** May 10, 2026

---

## 🎯 Sprint S0 · One-Line Goal

> **"14 din mein · existing codebase ko Decision #1-7 implementation ke leay tayyar karna · without breaking GoSellr."**

Translation: Take whatever is already built (60-70% per audit) · clean it · lock guardrails · so Sprint S1 onwards we build pillars and plugins on a solid base.

---

## 📋 Section 1 · Sprint S0 Scope (NO scope creep)

### IN scope (do this · only this)

```
✅ Repo cleanup + monorepo structure (pnpm + Turborepo locked)
✅ ESLint + Prettier + TypeScript strict mode enforced
✅ Module boundary ESLint rule (Decision #2 · Modular Monolith guardrail)
✅ Folder skeleton ready for Decisions #1-7 (empty folders OK)
✅ CI/CD pipeline · GitHub Actions · test + lint + build per PR
✅ Database schema base (User · Org · Audit · core/) deployed to dev DB
✅ OpenAPI spec scaffolding (Decision #6 · openapi.yaml at repo root)
✅ Health check endpoints · /health · /ready (all 3 services)
✅ Logger + error handler middleware (services/api · services/ai)
✅ Environment config consolidation (.env.example complete)
✅ Backup of existing GoSellr/EHB AI code → backup/pre-s0-2026-05-10/
✅ Dev onboarding doc updated (12-DEV-DAY1-ONBOARDING.md verified)
```

### OUT of scope (NOT in S0 · do later)

```
❌ Pillars implementation (PSS · CRB · DMO · etc.) → Sprint S1
❌ Industry engine (config-loader · plugin-loader) → Sprint S2
❌ Education plugin · GoSellr plugin → Sprint S3
❌ Workers + BullMQ · Redis events → Sprint S4
❌ UI Shell + Dynamic modules → Sprint S5
❌ Alpha launch prep · KPI dashboard → Sprint S6
❌ New features anywhere · "while we're at it" additions
```

**Rule:** Agar koi ticket "out of scope" se overlap kare · Tech Lead reject kare. S0 = foundation only.

---

## 📅 Section 2 · 14-Day Calendar

### Week 1 · Foundation Cleanup

```
Day 1 (Mon · May 11)
- 09:00 · Sprint S0 kickoff meeting (45 min · all-hands)
- 10:00 · Backup existing code → backup/pre-s0-2026-05-10/
- 11:00 · TL · Repo audit · what exists / what's missing list
- 14:00 · BE · pnpm + Turborepo setup verification
- 16:00 · DO · GitHub Actions CI scaffold
- 17:00 · End-of-day · WhatsApp standup to founder

Day 2 (Tue · May 12)
- 09:00 · Standup (15 min)
- 10:00 · BE · TS strict mode enable · fix critical errors
- 14:00 · BE · ESLint + Prettier config · enforce on all packages
- 16:00 · TL · Module boundary rule design · ESLint custom rule

Day 3 (Wed · May 13)
- 09:00 · Standup
- 10:00 · BE · Module boundary ESLint rule · implement
- 14:00 · TL · Folder skeleton create (per Decision #1-7 structure)
- 16:00 · FE · apps/web TS strict mode + ESLint enforcement

Day 4 (Thu · May 14)
- 09:00 · Standup
- 10:00 · DO · CI/CD pipeline complete · test + lint + build per PR
- 14:00 · BE · Health check endpoints (/health · /ready)
- 16:00 · BE · Logger middleware (Pino · structured logging)

Day 5 (Fri · May 15)
- 09:00 · Standup
- 10:00 · BE · Error handler middleware · centralized
- 14:00 · TL · Environment config consolidation · .env.example
- 16:00 · End-of-week review · founder demo (15 min · WhatsApp video)
```

### Week 2 · Database + API Spec + Polish

```
Day 6 (Mon · May 18)
- 09:00 · Standup + Week 2 plan
- 10:00 · BE · MongoDB schema · core/ tables (User · Org · Audit)
- 14:00 · BE · Mongoose models · core/ tables
- 16:00 · BE · Database migration scripts · setup

Day 7 (Tue · May 19)
- 09:00 · Standup
- 10:00 · BE · OpenAPI spec scaffolding · openapi.yaml root
- 14:00 · BE · Auth endpoints (login · signup · refresh) · OpenAPI define
- 16:00 · BE · Auth implementation · JWT base

Day 8 (Wed · May 20)
- 09:00 · Standup
- 10:00 · BE · Auth tests · 100% coverage on auth flow
- 14:00 · FE · API client generated from OpenAPI
- 16:00 · FE · Auth UI · login + signup screens (basic)

Day 9 (Thu · May 21)
- 09:00 · Standup
- 10:00 · TL · Code review · all PRs merged this week
- 14:00 · DO · Dev environment deploy verify
- 16:00 · BE · Stress test base · 1000 req/sec on /health

Day 10 (Fri · May 22)
- 09:00 · Standup
- 10:00 · TL · S0 acceptance criteria checklist · go/no-go
- 14:00 · Documentation · update CLAUDE.md + ehb-status.json
- 16:00 · S0 retro (45 min) + S1 prep
- 17:00 · Founder demo · S0 complete (30 min · video call)
```

---

## 👥 Section 3 · Dev Roles · S0 Specific

### Required for S0

```
Tech Lead (TL) · 1 person · ₨120k/mo
- Sprint owner · daily standups
- Code review · architectural decisions
- Founder communication
- Module boundary rule design

Backend Senior (BE) · 1 person · ₨100k/mo
- Repo + monorepo setup
- ESLint + TS strict
- DB schema + migrations
- OpenAPI scaffolding
- Auth implementation

Frontend Mid-Senior (FE) · 1 person · ₨80k/mo
- apps/web cleanup
- Auth UI screens
- API client generation

DevOps Mid (DO) · 1 person · ₨70k/mo (or 0.5 FTE consultant)
- GitHub Actions CI/CD
- Dev environment
- Stress test setup
```

**Total S0 team cost:** ₨370k/mo · 14 days = ₨1.85L
**Plus advisor (5h):** ₨25k
**S0 actual budget:** ~₨2.1L (well within ₨6L allocated)

### Hiring status check (per audit B1-B4)

```
- TL hired? __________ (per audit B2)
- BE hired? __________
- FE hired? __________
- DO hired? __________ (or consultant identified?)
- Senior advisor confirmed? __________ (per audit B4)
```

**If any "no":** S0 cannot start. Hiring is a founder dependency · per `42-FOUNDER-ACTION-GUIDE.md`.

---

## ✅ Section 4 · Acceptance Criteria · Day 10 Go/No-Go

### Must-pass tests (TL verifies)

```
[ ] pnpm install · runs clean · zero errors
[ ] pnpm build · all packages build · zero errors
[ ] pnpm test · all existing tests pass + new auth tests pass
[ ] pnpm lint · zero ESLint errors across monorepo
[ ] pnpm type-check · zero TS strict mode errors
[ ] Module boundary rule blocks invalid cross-imports (test it)
[ ] CI runs on every PR · 4 checks (lint + type + test + build) green
[ ] Folder skeleton matches Decision #1-7 layout (per 47-ARCHITECTURE-DECISIONS.md Section 8)
[ ] /health · /ready endpoints return 200 on all 3 services
[ ] OpenAPI spec validates · auth endpoints documented
[ ] Auth flow works · login · signup · refresh (e2e test passes)
[ ] Dev environment deployed · accessible to all 4 devs
[ ] Logger structured · requestId correlation works
[ ] Error handler returns consistent shape · {error, code, requestId}
[ ] Database migration runs cleanly on fresh DB
[ ] Backup folder verified · existing GoSellr code preserved
[ ] CLAUDE.md updated with new folder structure
[ ] ehb-status.json updated with S0 complete + S1 priorities
```

### Pass threshold

- 17/17 must pass = S0 complete · proceed S1
- 15-16/17 pass = grace day extension (Day 11-12) · re-test Day 12
- <15 pass = S0 extended · no S1 start until 17/17

**No exceptions.** Foundation must be solid before pillars built on top.

---

## 🛡️ Section 5 · Module Boundary Rule (Decision #2 Guardrail)

### Why this matters

Modular Monolith ka core promise: pillars + plugins · in-process speed · but isolated. Without ESLint rule · code mein cross-imports honge · 6 mahine baad spaghetti banega · Decision #2 fail.

### Rule definition

```js
// .eslintrc.cjs · custom rule
{
  rules: {
    "boundaries/element-types": ["error", {
      default: "disallow",
      rules: [
        { from: "core", allow: ["shared"] },
        { from: "pillars", allow: ["core", "shared"] },
        { from: "industry-engine", allow: ["core", "pillars", "shared"] },
        { from: "plugins", allow: ["core", "pillars", "shared"] },
        { from: "workers", allow: ["core", "pillars", "shared"] },
        { from: "shared", allow: [] }, // shared = pure utils only
      ],
    }],
  },
}
```

**Folder mapping:**
```
services/api/src/
├── core/         → element-type: "core"
├── pillars/      → element-type: "pillars"
├── industry-engine/ → element-type: "industry-engine"
├── plugins/      → element-type: "plugins"
├── workers/      → element-type: "workers"
└── shared/       → element-type: "shared"
```

### Test (must pass · Day 3)

```ts
// __tests__/module-boundary.test.ts
test("plugins cannot import from other plugins", () => {
  // Try: import x from "../../plugins/education/foo"
  // Should error
});
test("plugins can import from pillars", () => {
  // Try: import { pssCheck } from "../../pillars/pss"
  // Should pass
});
test("shared cannot import from anything", () => {
  // Try: import { x } from "../../core/foo"
  // Should error
});
```

---

## 📁 Section 6 · Folder Skeleton (Day 3 Output)

### services/api/src/

```
services/api/src/
├── core/
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.routes.ts
│   ├── users/
│   ├── orgs/
│   ├── audit/
│   └── index.ts
├── pillars/
│   ├── pss/        # Empty · S1 fill
│   │   └── .gitkeep
│   ├── crb/
│   │   └── .gitkeep
│   ├── dmo/
│   │   └── .gitkeep
│   ├── jps/
│   │   └── .gitkeep
│   ├── stl/
│   │   └── .gitkeep
│   └── wallet/
│       └── .gitkeep
├── industry-engine/  # Empty · S2 fill
│   └── .gitkeep
├── plugins/          # Empty · S3 fill
│   └── .gitkeep
├── workers/          # Empty · S4 fill
│   └── .gitkeep
└── shared/
    ├── logger.ts
    ├── error-handler.ts
    ├── db.ts
    └── index.ts
```

### config/

```
config/
├── industries/       # Empty · S2 fill
│   └── README.md ("S2 onwards · YAML files here")
└── env/
    └── .env.example
```

### apps/web/

```
apps/web/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── signup/
│   ├── (shell)/      # Empty · S5 fill
│   │   └── .gitkeep
│   └── layout.tsx
├── components/
│   ├── ui/           # Existing · keep
│   └── shell/        # Empty · S5 fill
│       └── .gitkeep
└── lib/
    ├── api-client/   # Generated from OpenAPI · Day 8
    └── utils.ts
```

### Repo root

```
ehb-2026/
├── apps/
│   └── web/
├── services/
│   ├── api/
│   └── ai/
├── packages/
│   ├── shared-types/    # Generated from openapi.yaml
│   └── eslint-config/   # Custom boundary rule lives here
├── config/
├── backup/
│   └── pre-s0-2026-05-10/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── pr-check.yml
├── openapi.yaml         # OpenAPI spec · Day 7+
├── pnpm-workspace.yaml
├── turbo.json
├── tsconfig.base.json
├── .eslintrc.cjs
├── .prettierrc
├── .env.example
├── CLAUDE.md
├── README.md
└── ehb-status.json
```

---

## 🔗 Section 7 · OpenAPI Spec Scaffolding (Day 7)

### openapi.yaml structure (root)

```yaml
openapi: 3.1.0
info:
  title: EHB Platform API
  version: 0.1.0
  description: |
    EHB Multi-Industry Platform · Sprint S0 baseline.
    Pillars + Industries added in S1+.

servers:
  - url: http://localhost:5000
    description: Dev
  - url: https://api.ehb.ai
    description: Production (TBD)

tags:
  - name: auth
    description: Authentication · login · signup · refresh
  - name: health
    description: Health checks

paths:
  /health:
    get:
      tags: [health]
      summary: Liveness check
      responses:
        '200': { description: OK }
  /ready:
    get:
      tags: [health]
      summary: Readiness check (DB + Redis)
      responses:
        '200': { description: Ready }
        '503': { description: Not ready }
  /auth/login:
    post:
      tags: [auth]
      summary: Login with email + password
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [email, password]
              properties:
                email: { type: string, format: email }
                password: { type: string, minLength: 8 }
      responses:
        '200':
          content:
            application/json:
              schema:
                type: object
                properties:
                  token: { type: string }
                  refreshToken: { type: string }
                  user: { $ref: '#/components/schemas/User' }
        '401': { $ref: '#/components/responses/Unauthorized' }

components:
  schemas:
    User:
      type: object
      properties:
        id: { type: string }
        email: { type: string }
        role: { type: string, enum: [user, admin, founder] }
  responses:
    Unauthorized:
      description: Invalid credentials
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/Error'
```

### Type generation (Day 8)

```bash
# packages/shared-types/package.json
{
  "scripts": {
    "generate": "openapi-typescript ../../openapi.yaml -o src/api.ts"
  }
}

# Run before every build
pnpm --filter shared-types generate
```

**Result:** Types auto-flow · BE + FE same source · zero drift.

---

## 🚦 Section 8 · CI/CD Pipeline (Day 4)

### .github/workflows/ci.yml

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main, dev]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with: { version: 9 }
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint

  type-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with: { version: 9 }
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm type-check

  test:
    runs-on: ubuntu-latest
    services:
      mongodb:
        image: mongo:7
        ports: [27017:27017]
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with: { version: 9 }
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm test
        env:
          MONGODB_URI: mongodb://localhost:27017/ehb_test

  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with: { version: 9 }
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm build
```

**Result:** PR cannot merge until all 4 jobs green.

---

## 📊 Section 9 · Daily Standup Format (15 min)

```
WhatsApp group · "EHB Sprint S0" · daily 09:00 PKT

Each dev posts (3 lines):
1. Yesterday: ___
2. Today: ___
3. Blocker (if any): ___

TL summary (5 min · if needed):
- On track / behind
- Founder action needed: yes/no
```

### Founder updates

```
Daily: WhatsApp message at 17:00 (1 line · "Day X · Y/17 done · on track")
Friday: 15-min video demo (Week 1 + Week 2)
```

---

## 🚨 Section 10 · Risks + Mitigations (S0 specific)

### Risk 1 · Existing code refuses TS strict mode

```
Probability: HIGH (60%)
Impact: 2-3 day delay
Mitigation:
- Day 2 audit · count TS errors per file
- If >100 errors per file · file-level @ts-nocheck (temp · S1 fix)
- Don't gold-plate · S0 = "compile clean" not "perfect types"
```

### Risk 2 · GoSellr code conflicts with new structure

```
Probability: MEDIUM (40%)
Impact: 1-2 day delay
Mitigation:
- Backup taken Day 1 (mandatory)
- GoSellr stays in current location until Sprint S3 (becomes plugin)
- New structure is additive · old code untouched
```

### Risk 3 · Dev hiring delays · S0 cannot start

```
Probability: MEDIUM (40%)
Impact: 1+ week delay
Mitigation:
- Founder action item priority #1
- TL hired first · can do solo S0 (slower · 3 weeks instead of 2)
- Consultant alternative for DO (₨50k for 5 days work)
```

### Risk 4 · Scope creep ("just one more thing")

```
Probability: HIGH (70%)
Impact: 2-5 day delay
Mitigation:
- TL has veto power · "Out of scope" list (Section 1) is law
- New ideas → backlog/S7-FUTURE.md · not S0
- Founder respects veto (per autonomy grant)
```

### Risk 5 · Module boundary rule too restrictive

```
Probability: LOW (20%)
Impact: 1 day delay (rule tuning)
Mitigation:
- Rule starts simple (Section 5) · expand in S1 if needed
- "shared" can be relaxed if utils need DB access (TL judgment)
```

---

## 💰 Section 11 · S0 Cost Tracking

### Budget allocated

```
Per 50-IMPLEMENTATION-ROADMAP.md Section 12:
S0 (Week 1-2) budget: ₨6L
```

### Actual breakdown

```
Team (4 devs · 14 days):
- TL ₨120k × 0.5mo = ₨60k
- BE ₨100k × 0.5mo = ₨50k
- FE ₨80k × 0.5mo = ₨40k
- DO ₨70k × 0.5mo = ₨35k (or consultant ₨50k flat)
Subtotal: ₨1.85L

Infrastructure:
- DigitalOcean dev droplets (2 × $20/mo) = ₨11k
- MongoDB Atlas free tier = ₨0
- GitHub Actions free tier = ₨0
- Domain renewal (existing) = ₨0
Subtotal: ₨11k

Tools + Licenses:
- VS Code (free) = ₨0
- Postman team (1 license) = ₨5k
Subtotal: ₨5k

Advisor consultation:
- 5 hours @ ₨5k/hr = ₨25k

S0 TOTAL: ~₨2.26L (well within ₨6L)
Buffer: ₨3.74L (held for S1 overrun)
```

### Founder approval

```
[ ] Founder approves S0 budget ₨2.26L (Day 0 · before kickoff)
[ ] Money in operational account · ready for transfers
[ ] Salaries Day 15 paid · per HR cycle
```

---

## 🤝 Section 12 · Communication Cadence

### Internal (dev team)

```
Daily 09:00 · WhatsApp standup (15 min · async OK)
Daily 17:00 · End-of-day code commits + PR
Weekly Friday 16:00 · 30-min sprint review
```

### Founder ↔ TL

```
Daily 17:00 · 1-line WhatsApp status
Friday 17:00 · 15-min video call (week recap)
Day 5 + Day 10 · 30-min demo call
On-blocker · WhatsApp call · within 2 hours
```

### Founder ↔ team

```
Day 1 kickoff · 45 min · all-hands
Day 10 retro · 45 min · all-hands
Mid-sprint · NOT on calls (let team work)
```

**Rule:** Founder ko code review nahin karna · TL ka kaam hai. Founder = strategy + unblocker · not micromanage.

---

## 📚 Section 13 · Day 1 Reading List (TL · BE · FE · DO)

### Mandatory before Day 1 (each dev)

```
1. /sessions/jolly-charming-dirac/mnt/ehb_2026_3/CLAUDE.md (15 min)
2. _master-3/47-ARCHITECTURE-DECISIONS.md (45 min · all 7 decisions)
3. _master-3/50-IMPLEMENTATION-ROADMAP.md Section 4 (S0 details · 20 min)
4. _master-3/51-SPRINT-S0-KICKOFF-PACKAGE.md (this file · 30 min)
5. _master-3/12-DEV-DAY1-ONBOARDING.md (existing onboarding · 30 min)
```

### Role-specific (additional)

```
TL:
- _master-3/22-SPRINT-S0-TICKETS.md (existing ticket detail)
- _master-3/23-CODE-REVIEW-CHECKLIST.md
- _master-3/16-STANDUP-REVIEW-TEMPLATES.md

BE:
- _master-3/04-STL-DISPLAY-COMPONENTS-GUIDE.md (STL · later use)
- _master-3/03-EHB-AI-INTEGRATION-MASTER-PLAN.md

FE:
- _master-3/43-FAMILY-FRIENDLY-UI.md (Decision #5 future)
- _master-3/06-MOBILE-A11Y-AUDIT.md

DO:
- _master-3/21-SELF-HEALING-INFRA-SPEC.md
- _master-3/39-CRISIS-RUNBOOK.md
```

**Total reading time:** 2.5-3 hours per dev. Day 0 (Sunday) · founder pays for it.

---

## 🎯 Section 14 · Sprint S0 Outputs (Day 14)

### Deliverables (TL submits to founder)

```
1. ✅ Working monorepo · pnpm + Turborepo
2. ✅ All 17 acceptance criteria (Section 4) green
3. ✅ Folder skeleton ready for S1+ (Section 6)
4. ✅ Module boundary rule enforced (Section 5)
5. ✅ CI/CD pipeline · 4 checks per PR (Section 8)
6. ✅ openapi.yaml scaffolding · auth endpoints documented (Section 7)
7. ✅ Auth flow working · login + signup + refresh + tests
8. ✅ Database schema deployed (User · Org · Audit core tables)
9. ✅ Logger + error handler · production-grade
10. ✅ Dev environment accessible · 4 devs onboarded
11. ✅ S1 prep doc · `52-SPRINT-S1-KICKOFF-PACKAGE.md` (TL drafts)
12. ✅ ehb-status.json updated · S0 complete · S1 priorities
13. ✅ Founder demo video (15 min · screen recorded · WhatsApp)
14. ✅ Sprint S0 retro doc · what worked · what didn't
```

### Founder Day 15 review

```
TL presents (30 min):
- 17/17 acceptance · screen demo (15 min)
- S0 retro · 3 wins + 3 lessons (5 min)
- S1 readiness · pillars start Monday (5 min)
- Costs · ₨2.26L spent · ₨3.74L buffer (5 min)

Founder approves:
[ ] S0 complete · pay salaries
[ ] S1 starts Monday May 25
[ ] Budget S1 released ₨10L
```

---

## 🚀 Section 15 · Sprint S1 Bridge (preview)

### What S1 builds (2 weeks · Week 3-4 · per Roadmap Section 5)

```
S1 Scope (PILLARS):
- pillars/pss · Personal Security Score (NADRA stub · L0-L10)
- pillars/crb · Compliance Record Book (refill cycle · expiry tracking)
- pillars/dmo · Dispute Management (7-tier escalation skeleton)
- pillars/jps · Jobs Platform & Skills (matching skeleton)
- pillars/stl · STL formula (existing 58 gold-master · don't break)
- pillars/wallet · Wallet skeleton (transactions · ledger)
- All pillars expose: industry hooks (Decision #3)
```

### S0 → S1 handoff

```
S0 outputs that S1 consumes:
1. Folder skeleton (pillars/* directories ready)
2. Module boundary rule (pillars cannot cross-import)
3. Database core tables (pillars extend with own tables)
4. OpenAPI spec (pillars add their endpoints)
5. CI pipeline (pillar tests run automatically)

S1 cannot start without S0 complete.
No "S0 + S1 parallel" — sequential.
```

---

## 📞 Section 16 · Escalation Path (S0 specific)

### When devs escalate

```
Code-level question · 30 min stuck → Slack channel
Architecture decision · ambiguity → TL (within 2 hours)
External blocker (creds · access · API key) → TL → Founder (within 4 hours)
Founder action needed · MUST-HAVE → TL → Founder WhatsApp call
Salary / HR / payment → Founder direct (not TL)
```

### Tech Lead escalation matrix

```
Decision impact on Decision #1-7? → Pause · founder approval needed
Decision adds >2 days delay? → Founder WhatsApp · 1 hour response
Decision is local · doesn't affect plan? → TL decides · log in retro
```

---

## ✅ Section 17 · Day 0 Pre-Flight Checklist (Founder)

Before Day 1 · founder confirms:

```
TEAM
[ ] TL hired + start date confirmed
[ ] BE hired + start date confirmed
[ ] FE hired + start date confirmed
[ ] DO hired or consultant identified
[ ] Senior advisor available for 5h/week (if hired per audit B4)

ACCESS
[ ] All 4 devs added to GitHub org · admin/maintain role
[ ] All 4 devs MongoDB Atlas access (dev cluster)
[ ] All 4 devs OpenAI API key (dev key · separate from prod)
[ ] All 4 devs DigitalOcean access (dev project)
[ ] WhatsApp group "EHB Sprint S0" created · all 4 + founder + TL

LEGAL
[ ] All 4 devs signed offer letters
[ ] All 4 devs signed NDA
[ ] All 4 devs signed IP assignment

FINANCIAL
[ ] First month salary held in operational account
[ ] Bank transfer instructions documented
[ ] Tax/SECP compliance verified for payroll

DOCUMENTS
[ ] CLAUDE.md updated · current
[ ] 47-ARCHITECTURE-DECISIONS.md final · v2.0 locked
[ ] 50-IMPLEMENTATION-ROADMAP.md ratified
[ ] 51-SPRINT-S0-KICKOFF-PACKAGE.md (this file) shared with team
[ ] ehb-status.json reflects S0 = "in-progress" Day 1
```

**If any "no" · Day 1 delayed.** No exceptions · foundation matters.

---

## 🎬 Section 18 · Sprint S0 Kickoff Speech (Founder Day 1)

### 5-minute opening (founder delivers · or TL delivers)

```
"Salam team.

Aaj se EHB ka real foundation kaam shuru. 14 din mein jo
foundation hum lagayenge · uske upar 38 industries banni hain.
Ghar ki bunyaad jaisi cheez · kachi rahegi to imarat girjayegi.

3 cheezen yaad rakhna:

1. SCOPE LOCK · S0 mein sirf Section 1 · "IN scope" wala kaam.
   Koi 'while we're at it' nahin. TL ke paas veto power hai.

2. MODULE BOUNDARY · Decision #2 ka core. Cross-imports
   ESLint block karega. Yeh rule hai · advisory nahin.

3. DAILY UPDATES · 17:00 PKT WhatsApp pe 1-line. Aaj kya hua.
   Block hai to bolna · main 2 hour mein response dunga.

Mein aap ko detailed code review nahin karunga. TL ka kaam.
Mein strategy · unblocker · supplier-side. Aap kaam karein.

14 din baad · pillars start. Phir industries. Phir scale.
EHB Pakistan ka super-app hai · aur aap log founder layer ka
core team. Kaam karke proud hona · main proud hu.

Allah karam karein. Shuru karte hain."
```

---

## 🔚 Section 19 · S0 Definition of Done

### Hard criteria

```
✅ All 17 acceptance criteria green (Section 4)
✅ All 14 deliverables submitted (Section 14)
✅ Founder demo passed (Day 15)
✅ Cost within budget (₨6L allocated · ~₨2.3L used)
✅ Zero P0 bugs in core/auth flow
✅ S1 kickoff doc drafted (52-SPRINT-S1-KICKOFF-PACKAGE.md)
✅ Team retro completed · 3 wins + 3 lessons logged
```

### Soft criteria

```
✅ Team morale: "Yeh kaam mein pride feel hota hai"
✅ Founder confidence: "Foundation solid hai · agla level confident"
✅ Documentation: New dev can onboard in 1 day (per CLAUDE.md)
```

---

## 📋 Section 20 · Quick Reference Card (1-page TL)

```
SPRINT S0 · WEEK 1-2 · MAY 11-22, 2026
─────────────────────────────────────────

GOAL: Foundation hardening · 17/17 criteria green

TEAM: TL + BE + FE + DO (4 devs)
COST: ₨2.26L (within ₨6L budget)
DAILY: 09:00 standup · 17:00 founder update

WEEK 1 (Cleanup):
Day 1 - Backup + repo audit
Day 2 - TS strict + ESLint
Day 3 - Module boundary + folder skeleton
Day 4 - CI/CD + health checks
Day 5 - Logger + error handler + .env

WEEK 2 (DB + API + Polish):
Day 6 - DB schema + Mongoose models
Day 7 - OpenAPI scaffolding + auth endpoints
Day 8 - Auth tests + API client + UI
Day 9 - Code review + dev env verify
Day 10 - Acceptance + retro + founder demo

ACCEPTANCE: 17/17 criteria (Section 4)
RISKS: Hiring · TS strict · scope creep
ESCALATION: TL → Founder (2-4 hour SLA)

NEXT: Sprint S1 · Pillars (May 25 · pending S0 complete)
```

---

## 📝 Founder Notes Box

```
S0 START DATE CONFIRMED:        ____________
TL CONFIRMED:                   ____________
TEAM 4/4 HIRED:                 ____________
BUDGET ₨2.26L APPROVED:         ____________
DAY 1 KICKOFF SCHEDULED:        ____________
DAY 15 REVIEW DATE:             ____________

FOUNDER COMMITMENT:
[ ] WhatsApp updates daily 17:00 · 5-min response
[ ] Friday demos · 30 min · uninterrupted
[ ] Day 5 + Day 10 demos · 30 min each
[ ] No mid-sprint code review (let team work)
[ ] TL has veto power · founder respects scope lock
[ ] Salaries Day 15 paid · no delays
```

---

## 🔚 Closing · Founder Honest Note

> Bhai · 14 din ka kaam · ₨2.3 lakh · zindagi-bhar ka foundation.
> Ye foundation strong hua to 38 industries upar laga sakte hain.
> Ye foundation kacha hua to 6 mahine baad spaghetti hoga.
>
> Sprint S0 boring lagega — naya feature nahin · sirf cleanup.
> But yeh Decision #1-7 ka foundation hai. Iske bina baqi sab fail.
>
> 14 din focus rakhein · 17/17 criteria pass karein · phir
> pillars · phir industries · phir alpha launch · phir scale.
>
> Allah karam karein · execution start karte hain.

---

*EHB · Item #51 · Sprint S0 Kickoff Package · v1.0 · 2026-05-10 · Claude*
*Pair-of: 50-IMPLEMENTATION-ROADMAP.md · 47-ARCHITECTURE-DECISIONS.md · 22-SPRINT-S0-TICKETS.md*
