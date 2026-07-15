# 🌊 EHB AI · The AI-Native Operating System for Pakistan

EHB Technologies (Pvt.) Ltd. — Pakistan's first AI-Native multi-industry platform.

**Tagline:** AI for Every Pakistani · One Platform · Unlimited Learning

> **V1 Focus (2026):** Education AI · Islamabad + Rawalpindi · 6-month MVP · 100-500 users
> **Read first:** [`EHB-AI-COMPLETE-PLAN-DETAILS-V1.md`](./EHB-AI-COMPLETE-PLAN-DETAILS-V1.md) (28 sections · founder reference)
> **Daily ops:** [`EHB-EXECUTION-OS-V1.md`](./EHB-EXECUTION-OS-V1.md) · [`EHB-EDUCATION-AI-V1-PRODUCTION-BLUEPRINT.md`](./EHB-EDUCATION-AI-V1-PRODUCTION-BLUEPRINT.md)
> **Topology lock:** [`ehb-info/0-index/_ai-ocean-locked/01-EHB-AI-OCEAN-TOPOLOGY-LOCK-V1.md`](./ehb-info/0-index/_ai-ocean-locked/01-EHB-AI-OCEAN-TOPOLOGY-LOCK-V1.md)

---

## 🚀 Quick Start (Dev Team Day 1)

```bash
# 1. Clone (founder shares GitHub link)
git clone <repo-url>
cd ehb_2026_3

# 2. Install (rebuilds .pnpm/ symlinks)
pnpm install

# 3. Run STL gold-master tests (expect 56/58 — 2 EHBGC tests deprecated)
pnpm test:stl

# 4. Boot full stack (Mongo + Redis must be running)
docker compose up -d              # mongo + redis
pnpm dev:api                      # API on :5000
pnpm dev:web                      # Web on :3000

# 5. Seed demo data
pnpm seed

# 6. Open browser
open http://localhost:3000/v2-home    # ← V1 home page
```

**Boot trouble?** See [`PHASE-0-SYSTEM-AUDIT-REPORT-V1.md`](./PHASE-0-SYSTEM-AUDIT-REPORT-V1.md) for known issues.

---

## 🗺️ V1 Routes (drop-in production-ready · this session)

| Route | Purpose |
|---|---|
| `/v2-home` | EHB AI hero · AI search bar · industries · sign-up CTA |
| `/register/v2` | 60-second conversational signup (chat-style · multilingual) |
| `/education/v2` | Education AI home · class+subject selector · AI tip card |
| `/education/learn/[subjectId]` | 🌟 V1 hero · 3-panel learning page · 8 AI Tutor modes |
| `/dashboard` | Student dashboard · 6 widgets · gamification |
| `/profile` | User profile · STL breakdown · AI Coach · settings |
| `/ai-marketplace/v2` | 22 AI tools across 5 sections · STL gating |
| `/founder/v2` | Founder Console · 10 widgets · kill switches · AI briefing |
| `/dev-ai` | Existing EHB Dev AI (live in code) |
| `/admin/ai-quality` | AI Quality dashboard (live · per task #194) |
| `/dmo` | DMO complaint queue (existing) |

---

## 📦 Tech Stack

| Layer | Tech | Port |
|---|---|---|
| Frontend | Next.js 14 + TypeScript + Tailwind | 3000 |
| API | Node 20 + Express + Mongoose ESM | 5000 |
| AI Core | Node + OpenAI SDK | 8080 |
| DB | MongoDB 7 | 27017 |
| Cache | Redis | 6379 |
| Analytics | ClickHouse | — |
| Cloud | DigitalOcean | — |
| AI provider | OpenAI (GPT-4o-mini 80% · GPT-4o 15% · GPT-4 5%) | — |

---

## 📚 Required Reading (in order · for new dev)

1. **[CLAUDE.md](./CLAUDE.md)** (root) — hard rules · STL formula · commit format
2. **[ehb-info/0-index/AGENT-CONTEXT-BUNDLE.md](./ehb-info/0-index/AGENT-CONTEXT-BUNDLE.md)** — auto-load index for AI agents
3. **[EHB-AI-OCEAN-TOPOLOGY-LOCK-V1.md](./ehb-info/0-index/_ai-ocean-locked/01-EHB-AI-OCEAN-TOPOLOGY-LOCK-V1.md)** — topology master · 15 safety locks
4. **[EHB-EXECUTION-OS-V1.md](./EHB-EXECUTION-OS-V1.md)** — daily operating system · weekly review
5. **[EHB-EDUCATION-AI-V1-PRODUCTION-BLUEPRINT.md](./EHB-EDUCATION-AI-V1-PRODUCTION-BLUEPRINT.md)** — 12-sprint plan · build manifest
6. **[_master-3/01-EHB-AI-MASTER-DATA-INDEX.md](./_master-3/01-EHB-AI-MASTER-DATA-INDEX.md)** — where everything lives (auto-checked)
7. **[_master-3/02-EHB-AI-USER-STORIES-FLOWS-MAPPING.md](./_master-3/02-EHB-AI-USER-STORIES-FLOWS-MAPPING.md)** — user layer
8. **[_master-3/03-EHB-AI-INTEGRATION-MASTER-PLAN.md](./_master-3/03-EHB-AI-INTEGRATION-MASTER-PLAN.md)** — STL display rules · departments · industries

---

## 🛡️ Safety Locks (DO NOT BREAK · per F.13 + F.21 + F.24)

```
1.  STL formula sacred · 58 gold-master tests preserved
2.  ONE Centralized AI Core (no per-region forks)
3.  A4 actions BLOCKED for AI · indefinitely
4.  Humans = final authority · forever
5.  Sensitive subjects (medical · legal · billing · abuse) → IMMEDIATE human queue
6.  Termination guarantees (depth ≤5 · 30s · cost cap)
7.  No agent self-spawns · no self-modifies
8.  STL ledger writes T0-only
9.  Universal 50/20/10/10/10 revenue split (Health is only exception)
10. Anti-MLM §7 (service-only commissions)
11. Lifelong Vault OPT-IN ONLY · default OFF
12. Founder kill switch ≤30s · replicable runbook
13. AI auto-MT BLOCKED for OFFICIAL surfaces
14. Audit chain append-only · 7-year retention
15. Robot Mode requires explicit consent + audit
```

---

## 🎯 V1 KPI Gate (5/5 · founder locked)

1. **100 users acquired** in 90 days
2. **30% weekly retention** (cohort N+1 / N)
3. **75% 👍 AI feedback** (per `aifeedback` collection)
4. **20 min/session** average (web telemetry)
5. **5+ quizzes/user** average

ALL 5 GREEN for 30 consecutive days = V1 GA confirmed.

---

## 🔧 Common Commands

```bash
# Development
pnpm dev                  # all services
pnpm dev:web              # web only (port 3000)
pnpm dev:api              # api only (port 5000)
pnpm dev:ai               # ai service (port 8080)

# Testing
pnpm test                 # all tests
pnpm test:stl             # STL gold-master (must pass 56/58 · 2 EHBGC deprecated)

# Building
pnpm build                # production build
pnpm seed                 # seed demo data

# Linting
pnpm lint
pnpm typecheck
```

---

## 🧪 New V1 Endpoints (this session · drop-in)

Mount in `services/api/src/index.js`:

```js
import v1Endpoints from './routes/v1Endpoints.js';
app.use('/api', v1Endpoints);
```

Endpoints:
- `POST /api/learn/ai` (sensitive-subject auto-route · streaming-ready)
- `GET/POST/PATCH/DELETE /api/notes`
- `GET/POST/DELETE /api/bookmarks`
- `GET/PATCH /api/progress`
- `GET /api/recommendations`
- `POST /api/auth/otp-send` · `POST /api/auth/otp-verify`
- `GET /api/stl/improvement-path`

Health check:
```bash
curl http://localhost:5000/api/v1/health
```

---

## 📦 New Mongo Models (3)

- `services/api/src/models/Progress.js`
- `services/api/src/models/UserNote.js`
- `services/api/src/models/Bookmark.js`

---

## 🎨 New STL Components (10)

`apps/web/components/stl/StlCards.tsx`:
- StlBadge · StlTrustBreakdown · StlRefillPill
- ProductCard · ServiceProviderCard · CourseCard
- JobCard · AIToolCard · FranchiseCard · UserProfileCard

Utilities: `apps/web/lib/stl/min-chain.ts`

Visual demo: `_redesign-v1/02-STL-CARDS-DEMO.html` (open in browser)

---

## 🌍 Multilingual

V1: English · Urdu · Roman Urdu (UR/EN/Roman UR)
V2: Arabic (post UAE prep)

Production AGT_TUTOR prompt locked in `apps/web/lib/education/learning-data.ts` →
`AGT_TUTOR_SYSTEM_PROMPT`. NEVER auto-translate OFFICIAL surfaces.

---

## 📂 Folder Structure

```
ehb_2026_3/
├── apps/
│   ├── web/                  # Next.js 14 App Router
│   │   ├── app/
│   │   │   ├── (existing routes...)
│   │   │   ├── v2-home/      # V1 home V2 (NEW)
│   │   │   ├── register/v2/  # Conversational signup (NEW)
│   │   │   ├── education/v2/ # Edu home redesign (NEW)
│   │   │   ├── education/learn/[subjectId]/  # 3-panel V1 hero (NEW)
│   │   │   ├── dashboard/    # Student dashboard (NEW)
│   │   │   ├── profile/      # User profile (NEW)
│   │   │   ├── ai-marketplace/v2/  # AI marketplace V2 (NEW)
│   │   │   └── founder/v2/   # Founder Console V2 (NEW)
│   │   ├── components/
│   │   │   ├── stl/StlCards.tsx       # 10 STL components (NEW)
│   │   │   └── ui/stl-badge.tsx       # existing
│   │   └── lib/
│   │       ├── stl/min-chain.ts        # MIN-chain utilities (NEW)
│   │       └── education/learning-data.ts  # Demo + AGT_TUTOR prompt (NEW)
│   └── mobile/               # Expo skeleton (V2)
├── services/
│   ├── api/                  # Express + Mongoose
│   │   └── src/
│   │       ├── models/
│   │       │   ├── Progress.js (NEW)
│   │       │   ├── UserNote.js (NEW)
│   │       │   └── Bookmark.js (NEW)
│   │       └── routes/
│   │           └── v1Endpoints.js (NEW · 7 endpoint groups)
│   ├── ai-core/              # AI Core library (LIB · not standalone service)
│   ├── ai-modules/           # 6 AI modules (lawyer · diagnosis · tutor · etc.)
│   └── worker/               # BullMQ background jobs
├── ehb-info/                 # 56 architecture canonicals · master docs
├── _master-3/                # 8 master files (Data Index · User Stories · etc.)
├── _redesign-v1/             # Redesign spec + 2 HTML demos
├── EHB-AI-COMPLETE-PLAN-DETAILS-V1.md   # Founder reference
├── EHB-EXECUTION-OS-V1.md               # Daily ops
├── EHB-EDUCATION-AI-V1-PRODUCTION-BLUEPRINT.md
├── PHASE-0-SYSTEM-AUDIT-REPORT-V1.md
└── README.md (this file)
```

---

## 👨‍💻 For New Developers

1. Read top 4 files in [Required Reading](#-required-reading-in-order--for-new-dev)
2. Boot codebase per [Quick Start](#-quick-start-dev-team-day-1)
3. Get assigned ticket from senior advisor
4. Make first PR within 7 days
5. Daily standup with team (15 min · WhatsApp video)

**Onboarding pack:** see `_master-3/05-HIRING-PACKAGE-V1.md` §9 (Day-1 Onboarding Checklist)

---

## 📞 Contact

**Founder:** Muhammad Rafi · ehb.rafi.mr@gmail.com
**Repo:** [GitHub URL TBC]

---

> **Status legacy (April 2026):** Phase 1 in progress — DMO Demo + Franchise Model + AI Services Marketplace.
> See [`EHB-PHASE-1-DMO-FRANCHISE-AI.md`](./EHB-PHASE-1-DMO-FRANCHISE-AI.md) for the original 12-week build plan.
> Current state per [`PHASE-0-SYSTEM-AUDIT-REPORT-V1.md`](./PHASE-0-SYSTEM-AUDIT-REPORT-V1.md): 60% built · ready for V1 polish + integration.

## Quick Links

- [Master Plan](./EHB-MASTER-PLAN.md) — Consolidated master of all systems, departments, industries.
- [Phase 1 Plan](./EHB-PHASE-1-DMO-FRANCHISE-AI.md) — Current cycle build plan.
- [Agent Rules](./CLAUDE.md) — AI agent context and hard rules.
- [Project Pulse](./ehb-status.json) — Live status, top-5 priorities, blockers.
- [Canonical Specs](./ehb-info/) — Department, industry, and system specs (source of truth).

## Repository Layout

```
ehb_2026_3/
├── apps/
│   └── web/                Next.js 14 frontend (port 3000)
├── services/
│   ├── api/                Express + Mongoose REST API (port 5000)
│   └── ai/                 Express + OpenAI AI service (port 8080)
├── packages/
│   ├── types/              Shared TypeScript types
│   ├── config/             Shared config
│   ├── ui/                 Shared UI components
│   └── utils/              Shared utilities
├── data/
│   └── seeds/              Demo seed data (users, franchise pricing, industries)
├── ehb-info/               🔑 MASTER INFO HUB — canonical specs (read-only source of truth)
├── docs/                   Supporting documentation
├── design-system/          Living design system
└── backup/                 Safety backups (gitignored)
```

## Prerequisites

- Node.js 20+
- pnpm 9+
- MongoDB 7 (local or MongoDB Atlas)
- An OpenAI API key (for Phase 1 AI Services Marketplace)

## Getting Started (Local Development)

```bash
# 1. Install dependencies
pnpm install

# 2. Copy env file and fill in values
cp .env.example .env
# Edit .env — set MONGODB_URI, JWT_SECRET, OPENAI_API_KEY

# 3. Start MongoDB (if local)
# Option A: via Docker
docker run -d --name ehb-mongo -p 27017:27017 mongo:7
# Option B: use MongoDB Atlas free tier and update MONGODB_URI

# 4. Seed demo data
pnpm seed

# 5. Start all services (web + api + ai)
pnpm dev

# Or start individually
pnpm dev:web    # http://localhost:3000
pnpm dev:api    # http://localhost:5000
pnpm dev:ai     # http://localhost:8080
```

## Scripts

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start all services in watch mode |
| `pnpm build` | Build all packages |
| `pnpm lint` | Lint all packages |
| `pnpm typecheck` | Run `tsc --noEmit` across monorepo |
| `pnpm test` | Run all test suites |
| `pnpm test:stl` | Run 58 STL gold-master regression tests |
| `pnpm seed` | Seed demo data into MongoDB |

## Demo Routes (Phase 1)

Once services are running, these pages are live:

**Public**
- `/` — Landing with 3 pillar cards
- `/register` → `/pss` → `/dmo` — Full onboarding flow
- `/login` — Sign in (demo: `dmo.manager@ehb.com` / `ehbDmo2026` after seed)
- `/franchise` — 14-tier pricing matrix (Sub L1–L10 + OF1–OF4)
- `/franchise/apply?tier=sub&level=L1` — 4-step application wizard
- `/franchise/my` — Franchisee dashboard (demo data)
- `/franchise/calculator` — Interactive commission projector
- `/ai-marketplace` — 7-service AI storefront
- `/ai-marketplace/lawyer|diagnosis|tutor|resume|business|fraud|recommend` — Invoke any service

**DMO Workspace** (full iOS Classic + Diamond theme switcher)
- `/dmo` — Dashboard with 4 live KPIs + STL distribution bar chart
- `/dmo/stl` — Leaderboard + drill-in + MIN-chain validator
- `/dmo/approvals` — Franchise applications queue
- `/dmo/franchise` — All franchises list with filters
- `/dmo/franchise/[serial]` — Franchise detail (commission ledger, owner, application)
- `/dmo/ai-assistant` — AI invocation stats + flagged responses
- 13 more stub modules (pss, crb, up-guard, applications, wallet-control, earnings-engine,
  refill-management, complaints, activity-engine, task-system, analytics, blockchain-control,
  notifications, settings) — all routed, placeholder UI with scheduled wave

## Tech Stack

- **Frontend:** Next.js 14 App Router · TypeScript · Tailwind CSS · Plastic Coat Design System
- **API:** Node 20 · Express · Mongoose · JWT auth · Socket.IO
- **AI:** Node 20 · Express · OpenAI SDK (gpt-4 + gpt-3.5-turbo)
- **Database:** MongoDB 7
- **Build:** pnpm workspaces + Turborepo

## Language Policy

- **Conversation:** Roman Urdu + English bilingual
- **Code / commits / variable names / UI copy:** English only
- **Commit format:** `feat(module): summary`
  - Modules: `stl`, `dmo`, `pss`, `crb`, `jps`, `wallet`, `franchise`, `ai`, `web`, `api`, `infra`, `docs`

## Contributing

Before making changes:

1. Read [`CLAUDE.md`](./CLAUDE.md) for agent rules (applies to humans too).
2. Check [`ehb-status.json`](./ehb-status.json) for current week's priorities.
3. Review the canonical spec for your domain in [`ehb-info/departments/`](./ehb-info/departments/).
4. Back up any files you'll touch to `backup/<feature>-YYYY-MM-DD/`.

## License

UNLICENSED — Proprietary to EHB Technologies (Pvt.) Ltd.

## Contact

- **Founder/CEO:** Muhammad Rafi · ehb.rafi@gmail.com · +92 346 4385 703
- **HQ:** Creative Minds College, Main Simly Dam Road, Bharakahu, Islamabad 44000, Pakistan
