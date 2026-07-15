# EHB-CORE

Foundation monorepo for the **EHB Core** (Volumes 0–6). Built **Core-first**: platform + 10 Universal Engines, then products.

> Canon: `ehb-info/EHB-VOLUME-0-CORE.md` … `EHB-VOLUME-6-DEVELOPER-BLUEPRINT.md` + `ehb-info/EHB-CORE-ENGINES.md`.

## Layout (Vol 6 §2)
```
EHB-CORE/
├─ apps/                    # (later) web · ai-ocean
├─ services/
│  └─ core-api/             # NestJS — module per engine
│     └─ src/uide/          # ✅ F1 — Universal Identity Engine
├─ packages/
│  ├─ contracts/            # shared API + event types (Vol 5) + entity codes (Vol 3)
│  └─ config/               # industry/country/role CONFIG (not rules)
└─ infra/                   # (later) CI/CD, deploy
```

## Build order (Vol 6 §4)
**Phase F (foundation):** F1 UIDE → F2 gateway/multi-tenant → F3 UGE (RBAC/audit) → F4 Event Bus → F5 Integration Bus.
Then **Phase E (engines)** → **Phase P (products, JPS first)**.

## Status — ✅ Phase F (Foundation) + ✅ Phase E (Engines) COMPLETE

**Phase F — Foundation**
- ✅ F1 UIDE · F2 Gateway/multi-tenant · F3 UGE (RBAC + human-gates + audit) · F4 Event Bus · F5 Integration Bus.

**Phase E — all 10 Universal Engines**
- ✅ E1 UWE (work) · E2 USE (settlement) · E3 UCRE (cases) · E4 UPPE (passport) · E5 UPRE (reputation) · E6 UNE (notify) · E7 UKE (knowledge) · E8 UAE (analytics) · E9 AI Ocean.

**Live event chains:** `work.completed → USE → UPRE → UPPE → UAE → UNE` · `case.decided → USE/UPRE/UPPE` · `identity.created → UGE + UPPE`.

> Cumulative logic checks: **212/212 passing** (sandbox). Full NestJS/Prisma typecheck + jest + **58 STL gold-master** need `pnpm install` + Postgres + Mongo (Vol 6).

**Next — Phase P (Products):** JPS first, then GoSellr · Wallet UI · PSS · DMO console · EDU · HLT — UI + orchestration only; all rules/data/money/trust live in the engines.

## Run (after `pnpm install`)
```
# Postgres required (see services/core-api/.env.example)
pnpm --filter @ehb/core-api prisma migrate dev
pnpm --filter @ehb/core-api start:dev      # http://localhost:5100
```

## Rules (from canon)
- Products/engines talk **only via contracts + events** — no cross-module DB.
- Every entity has a UIDE UUID; nothing invents its own ID.
- AI advises; humans/DMO decide. Sensitive actions pass a UGE gate (F3).
