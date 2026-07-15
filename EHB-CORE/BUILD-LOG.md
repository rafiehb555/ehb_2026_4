# EHB-CORE — Build Log

## 2026-07-06 · Phase F1 — UIDE (Universal Identity Engine)

**Prompt:** "phase F shuru kro" (start Phase F, after Core canon Vol 0–6 approved).
**Decision (founder):** location = new folder `D:\ehb_2026_4\EHB-CORE` · stack = Vol 6 hybrid (NestJS + Postgres/Prisma + Mongo).

**Goal:** Scaffold the Core monorepo + build F1 UIDE (identity + UUIDv7 + display serial + relationship graph) — first step of Vol 6 build order.

**Scope guard:** F1 UIDE only. F2 gateway/multi-tenant, F3 UGE, F4 Event Bus, F5 Integration Bus deferred. Existing `ehb_2026_3` and `EHB-V1-001` untouched (greenfield).

### Files created (all new)
| Area | Files |
|---|---|
| Root | `README.md` · `package.json` · `pnpm-workspace.yaml` · `turbo.json` · `.gitignore` |
| `packages/contracts` | `package.json` · `tsconfig.json` · `src/entity-codes.ts` (20 codes) · `src/identity.ts` · `src/events.ts` (envelope + catalog) · `src/index.ts` |
| `services/core-api` | `package.json` · `tsconfig.json` · `nest-cli.json` · `.env.example` · `jest.config.js` · `prisma/schema.prisma` (Identity · Relationship · SerialCounter) |
| `services/core-api/src` | `main.ts` (/api/v1 · :5100) · `app.module.ts` · `prisma/prisma.service.ts` · `common/id.util.ts` · `common/id.util.spec.ts` · `uide/uide.service.ts` · `uide/uide.controller.ts` · `uide/uide.module.ts` · `uide/dto.ts` |

### Canon compliance
- **Vol 3 §1:** UUIDv7 (PK) + display serial `EHB-{TYPE}-{REGION}-{SEQ}`, 20 entity codes, atomic per-(type,region) counter.
- **Vol 3 §3.1–3.2:** Identity + Relationship graph; verification attaches; serial immutable, only status changes.
- **Vol 5 §2.1:** UIDE endpoints `POST /identity`, `GET /identity/:id`, `POST /identity/:id/link`, `PATCH /identity/:id/status`, `GET /identity/:id/graph`.
- **Vol 6 §6:** Prisma degrades gracefully (no `process.exit` on DB down).
- Module-per-engine, exports `UideService` (other engines resolve entities by UUID).

### Verification
- **id.util logic (pure, no deps): 9/9 PASS** — UUIDv7 version/variant + time-ordering + 1000-uniqueness; serial format matches canon examples (`EHB-USR-PK-000123456`, `EHB-ORG-AE-000004521`); parse round-trip + rejects malformed. Run: `node` standalone (sandbox).
- **Full NestJS/Prisma typecheck + jest:** requires `pnpm install` + Postgres (per README / Vol 6). Not run in this environment (no install).

### Rollback
Delete `D:\ehb_2026_4\EHB-CORE` — no other code touched.

### Next
F2 — API gateway + multi-tenant/workspace (auth principal, `X-EHB-Workspace` stamping). Then F3 UGE (RBAC + approval + audit) which gates sensitive actions.

---

## 2026-07-06 · Phase F2 — Gateway + Multi-tenant / Workspace

**Prompt:** "yes" (continue to F2).
**Goal:** platform plane (Vol 1 Plane 2) — request context, workspace/tenant, isolation guard, RBAC port stub.
**Scope guard:** F2 only. Real JWT auth + UGE RBAC deferred (F3). F1 UIDE unchanged (additive).

### Files created / changed
| Area | Files |
|---|---|
| `packages/contracts` | +`src/workspace.ts` (Workspace · EhbContext · PermissionCheck) · `src/index.ts` (export) |
| Prisma | `schema.prisma` +`Workspace` model + `WorkspaceType`/`WorkspaceStatus` enums (Vol 3 §3.3) |
| `src/platform` | `request-context.ts` · `context.middleware.ts` (X-EHB-Principal/Workspace/Trace) · `decorators.ts` (@WorkspaceScoped·@Principal·@WorkspaceId) · `permission.port.ts` (PermissionPort + permissive stub) · `tenancy.guard.ts` · `workspace.service.ts` · `workspace.controller.ts` · `platform.module.ts` |
| Wiring | `app.module.ts` — imports PlatformModule + applies ContextMiddleware to all routes |

### Canon compliance
- **Vol 1 §5.3/§5.6, Vol 5 §5:** gateway context (principal + `X-EHB-Workspace` + trace); PermissionPort = step-2 RBAC hook (UGE F3 rebinds the `PERMISSION_PORT` token — no caller change).
- **Vol 2 §14 / Vol 3 §3.3:** workspace = UIDE entity (type WSP); membership = `member_of` edge in the UIDE graph (one source of truth, reused for multi-employment isolation).
- **TenancyGuard** enforces `@WorkspaceScoped` routes: member allowed, everyone else blocked (`WORKSPACE_SCOPE_VIOLATION`).

### Verification
- **F2 isolation semantics: 8/8 PASS** (sandbox sim) — member→ALLOW; non-member & cross-workspace→SCOPE_VIOLATION; missing workspace→WORKSPACE_REQUIRED; missing principal→AUTH_REQUIRED; non-scoped→ALLOW; permission stub denies anon / allows auth.
- Full NestJS/Prisma typecheck + jest still requires `pnpm install` + Postgres.

### Rollback
Remove `src/platform/`, the `Workspace` model + enums from `schema.prisma`, `workspace.ts` from contracts, and revert `app.module.ts` to the F1 version.

### Next
F3 — UGE (Universal Governance Engine): RBAC roles/permissions + policy + approval (human-gated sensitive actions) + immutable audit. UGE replaces the F2 PermissionPort stub with real RBAC.

---

## 2026-07-06 · Phase F3 — UGE (Universal Governance Engine)

**Prompt:** "yes" (continue to F3).
**Goal:** control plane — RBAC + policy + human-approval gates + immutable audit; replace F2 permission stub.
**Scope guard:** F3 only. F4 Event Bus + F5 Integration Bus deferred. F1/F2 additive.

### Files created / changed
| Area | Files |
|---|---|
| `packages/contracts` | +`src/governance.ts` (RoleName · Approval · AuditRecord · inputs) · `index.ts` export |
| Prisma | +`RoleAssignment` · `Policy` · `Approval` · `Audit` (append-only, `seq` + hash-chain) + enums `RoleName`/`ApprovalStatus` |
| `src/uge` | `governance.rules.ts` (ROLE_PERMISSIONS · HUMAN_GATED_ACTIONS · DECIDER_ROLES · permits/matches) · `audit.util.ts` (sha256 hash-chain + verify) · `uge.service.ts` (check/rolesOf/assignRole/requestApproval/decideApproval/createPolicy/audit/queryAudit) · `uge.controller.ts` (/gov) · `uge.module.ts` |
| Rebind | `platform.module.ts` — retired permissive stub, imports UgeModule; `PERMISSION_PORT` now = UgeService · `app.module.ts` imports UgeModule |

### Canon compliance (Vol 2 §9, Vol 3 §3.10, Vol 5 §2.10)
- **AI Golden Rule:** human-gated actions → `checkPermission` returns `NEEDS_HUMAN_APPROVAL`; `decideApproval` rejects `ai_agent` (`AI_CANNOT_DECIDE`). AI role = read/recommend only.
- **RBAC authority order** (founder→…→guest); permission wildcards (`*`, `domain.*`, `*.read`).
- **18 mandatory human-approval gates** (hiring · offer · promotion · termination · financial · policy_change · cert_approval · …).
- **Immutable audit hash-chain** (`hash = sha256(prev + record)`) with tamper verification; critical anchor on-chain deferred to F5.
- **PERMISSION_PORT rebind:** F2 stub → real UGE RBAC, zero caller change (token swap).

### Verification
- **F3 UGE logic: 17/17 PASS** (sandbox sim) — anon/member/manager/founder RBAC; AI read-allow + write-deny + recommend-allow; hiring/termination gated → NEEDS_HUMAN_APPROVAL; decide authority (ai→AI_CANNOT_DECIDE, member→RBAC_DENIED, dmo/manager→OK); audit chain valid + **tamper detected**.
- Full NestJS/Prisma typecheck + jest still requires `pnpm install` + Postgres.

### Rollback
Remove `src/uge/`, the F3 models/enums from `schema.prisma`, `governance.ts` from contracts; revert `platform.module.ts`/`app.module.ts` to F2 (restore permissive stub).

### Next
F4 — Event Bus (in-process, Vol 5 §3 envelope) + shared `contracts` event types wired so engines publish/subscribe facts. Then F5 — Integration Bus skeleton + secrets. That completes Phase F (foundation).

---

## 2026-07-06 · Phase F4 — Event Bus

**Prompt:** "yes" (continue to F4).
**Goal:** in-process Event Bus (Vol 5 §3) so engines publish/subscribe facts; wire first canonical chain.
**Scope guard:** F4 only. F5 Integration Bus next. Additive to F1–F3.

### Files created / changed
| Area | Files |
|---|---|
| `src/events` | `event-bus.ts` (publish → Vol 5 §3 envelope · subscribe · per-handler idempotent dedupe · error isolation + single retry) · `event-bus.module.ts` (@Global) |
| UIDE | `uide.service.ts` — inject EventBus; publish `identity.created` on mint, `identity.statusChanged` on setStatus |
| UGE | `uge.service.ts` — `OnModuleInit` subscribes to `identity.created` → writes audit (Vol 1 §8 chain) |
| Wiring | `app.module.ts` imports EventBusModule (global) |

### Canon compliance (Vol 5 §3, Vol 6 §1)
- Envelope: `{event, id (UUIDv7), occurredAt, actorId?, workspaceId?, subject{id,type}, payload, traceId?}`.
- Delivery: at-least-once + idempotent consumers (dedupe by envelope id); subscriber error never breaks the publisher or peers.
- In-process now; same envelope + API move to a broker in Phase 2 with **no engine change** (Vol 6 §1).
- First chain live: `identity.created` (UIDE) → audit (UGE) — the pattern all Vol 1 §8 chains follow.

### Verification
- **F4 Event Bus: 6/6 PASS** (sandbox sim) — subscriber receives; envelope well-formed; idempotent dedupe (no double-handle on re-dispatch); fan-out to all subscribers; error isolation (bad subscriber, good one still runs, publish returns); non-matching event does not fire.
- Full NestJS/Prisma typecheck + jest still requires `pnpm install` + Postgres.

### Rollback
Remove `src/events/`, revert EventBus injection in `uide.service.ts` + `uge.service.ts`, drop EventBusModule from `app.module.ts`.

### Next
F5 — Integration Bus skeleton (adapter pattern, provider-agnostic, credentials via secret store, no direct 3rd-party calls) + secrets handling. Completes Phase F (foundation) → then Phase E (engines: UWE→USE→UCRE→UPPE→UPRE→UNE→UKE→UAE→AI Ocean).

---

## 2026-07-06 · Phase F5 — Integration Bus  ·  ✅ PHASE F COMPLETE

**Prompt:** "yes" (continue to F5).
**Goal:** the only path to third parties — adapter pattern, provider-agnostic, secrets, retry + circuit-breaker.
**Scope guard:** F5 only (skeleton adapters, no real providers). Additive to F1–F4.

### Files created / changed
| Area | Files |
|---|---|
| `packages/contracts` | +`src/integration.ts` (IntegrationDomain · Intent · IntegrationResult) · `index.ts` export |
| `src/integration` | `adapter.port.ts` (IntegrationAdapter port + token) · `secret-store.ts` (env-backed, degrade) · `circuit-breaker.ts` (closed/open/half-open) · `integration-bus.ts` (route + retry + breaker) · `adapters/skeleton.adapters.ts` (messaging + chain skeletons) · `integration-bus.module.ts` (@Global) |
| Wiring | `app.module.ts` imports IntegrationBusModule |

### Canon compliance (Vol 5 §4, Vol 6 §6/§7)
- Products/engines raise an **Intent**; the bus routes to the domain adapter. **No direct 3rd-party calls** (adapter pattern, per CLAUDE.md).
- Credentials via **SecretStore** (env now, secret manager later, same interface); missing secret → degrade, never crash.
- Resilience: single retry + per-domain **circuit-breaker**.
- Skeleton adapters (messaging, chain) prove the contract; real providers (SES/Twilio/WhatsApp, banks, NADRA, Polkadot, model APIs) drop in behind the same port with **no product change**.

### Verification
- **F5 Integration Bus: 6/6 PASS** (sandbox sim) — routes to correct adapter; NO_ADAPTER when unregistered; retry recovers (2 calls); circuit opens after threshold then blocks (CIRCUIT_OPEN); secret missing degrades without throw.

### Rollback
Remove `src/integration/`, `integration.ts` from contracts, drop IntegrationBusModule from `app.module.ts`.

---

## ✅ PHASE F — FOUNDATION COMPLETE (2026-07-06)

| Step | Engine / concern | Verify |
|---|---|---|
| F1 | UIDE — identity + UUIDv7 + serial + graph | 9/9 |
| F2 | Gateway + multi-tenant/workspace + tenancy isolation | 8/8 |
| F3 | UGE — RBAC + human-gates (AI Golden Rule) + audit hash-chain | 17/17 |
| F4 | Event Bus — publish/subscribe, idempotent, error-isolated | 6/6 |
| F5 | Integration Bus — adapters, retry, circuit-breaker, secrets | 6/6 |

**Total: 46/46 logic checks passing.** Foundation ready for **Phase E (engines):** UWE → USE → UCRE → UPPE → UPRE → UNE → UKE → UAE → AI Ocean. (Full NestJS/Prisma typecheck + jest + Postgres to be run on a dev machine via `pnpm install` per Vol 6.)

---

## 2026-07-06 · Phase E1 — UWE (Universal Work Engine)

**Prompt:** "yes" (start Phase E).
**Goal:** the shared work engine — every job/project/task/order/service/employment runs one structure (Vol 2 §6).
**Scope guard:** E1 only. E2 USE (settlement) next — UWE emits `work.completed`, USE will subscribe.

### Files created / changed
| Area | Files |
|---|---|
| `packages/contracts` | +`src/work.ts` (WorkKind/State · EmploymentType/Branch/Stage/Status · inputs) · `index.ts` export |
| Prisma | +`WorkItem` · `Employment` + 6 enums (Vol 3 §3.7) |
| UGE | +`isApproved(approvalId, action)` helper for engine gates |
| `src/uwe` | `work.rules.ts` (state machine · branchFor · GATED_STAGES) · `uwe.service.ts` (create/assign/submit/review/approve + createEmployment/advanceStage) · `uwe.controller.ts` (/work · /employment) · `uwe.module.ts` |
| Wiring | `app.module.ts` imports UweModule |

### Canon compliance (Vol 2 §6/§9, Vol 5 §2.4/§3)
- Work-item **state machine** (created→assigned→accepted→in_progress→review→approved→closed, +disputed); invalid transitions rejected.
- **6 employment types → 2 branches** (full_time/part_time/contract → full_time_branch; freelancer/consultant/gig → freelancer_branch).
- **Human-gated stages** (offer/onboarding/confirmation/promotion/leadership) require an APPROVED UGE approval → else `NEEDS_HUMAN_APPROVAL`. AI can never grant (F3).
- **Payroll trigger:** entering `onboarding` sets `startedOn` = First Official Working Day (settlement itself = USE/E2).
- `approve` emits **`work.completed`** → drives the USE→UPRE→UPPE→UAE→UNE chain (Vol 1 §8); `create` emits `work.created`.

### Verification
- **E1 UWE: 23/23 PASS** (sandbox sim) — 10 state-machine cases (valid + blocked); 5 branch mappings; 7 gated-stage approval cases (blocked without/with wrong/pending approval, allowed with correct approval, non-gated pass); `work.completed` emitted on approve.

### Rollback
Remove `src/uwe/`, `WorkItem`/`Employment` + enums from `schema.prisma`, `work.ts` from contracts, `isApproved` from UGE, drop UweModule from `app.module.ts`.

### Next
E2 — USE (Universal Settlement Engine): settlement ledger (append-only), payment matrix per employment type, escrow, subscribe to `work.completed` → create settlement event; release/refund gated by UGE. Wallet = read interface.

---

## 2026-07-06 · Phase E2 — USE (Universal Settlement Engine)

**Prompt:** "yes" (continue Phase E).
**Goal:** all money movement — settlement ledger, payment matrix, escrow, release/refund (human-gated). Wallet = read interface only.
**Scope guard:** E2 only. E3 UCRE (disputes) next — will use USE logs + gate refunds.

### Files created / changed
| Area | Files |
|---|---|
| `packages/contracts` | +`src/settlement.ts` (16 SettlementType · 6 SettlementState · Wallet view · split) · `index.ts` export |
| Prisma | +`Settlement` ledger (amount in minor units) + enums |
| `src/use` | `settlement.rules.ts` (PAYMENT_MATRIX · workKind→settlement · financial gate) · `use.service.ts` (create/escrow/release/refund/hold/split/wallet + work.completed subscriber) · `use.controller.ts` (/settlement · /wallet) · `use.module.ts` |
| Wiring | `app.module.ts` imports UseModule |

### Canon compliance (Vol 2 §7/§9, Vol 3 §3.8, Vol 5 §2.5/§3)
- **Payment matrix (LOCK):** full_time→monthly · part_time→hourly · contract→monthly|milestone · freelancer→per_project · consultant→retainer|milestone · gig→per_task.
- **USE independent financial service; Wallet = READ interface** (balance = Σ released; no stored balance).
- **Release/refund = human-gated financial action:** require an APPROVED UGE approval (`financial`) → else `NEEDS_HUMAN_APPROVAL`; each posts an immutable audit.
- **Escrow** (hold on create) → emits `settlement.held`; release → `settlement.released`; refund → `settlement.refunded`.
- **Revenue split** (one payer → many subjects). Money as minor units (no float).
- **Chain:** subscribes to `work.completed` (from UWE) → records a scheduled settlement (Vol 1 §8); amount finalized before release.

### Verification
- **E2 USE: 24/24 PASS** (sandbox sim) — 7 payment-matrix/workkind; created-scheduled + wallet excludes scheduled; release blocked without/wrong/pending approval, allowed when approved; wallet counts released; escrow held + `settlement.held`; refund gated + applied; double-refund invalid-transition guard; split creates N rows + preserves sum; `work.completed`→scheduled `per_project` settlement; released/refunded events emitted.

### Rollback
Remove `src/use/`, `Settlement` model + enums, `settlement.ts` from contracts, drop UseModule from `app.module.ts`.

### Next
E3 — UCRE (Universal Case Resolution): open case → gather UWE + USE + UPRE logs → DMO/UGE decision → USE refund/release/hold → UPPE case history. `case.opened` / `case.decided` events.

---

## 2026-07-06 · Phase E3 — UCRE (Universal Case Resolution Engine)

**Prompt:** "yes" (continue Phase E).
**Goal:** all disputes/appeals under DMO — evidence, human decision, money outcome via USE.
**Scope guard:** E3 only. E4 UPPE (passport) next — will record case history.

### Files created / changed
| Area | Files |
|---|---|
| `packages/contracts` | +`src/case.ts` (13 CaseKind · 5 CaseState · 6 CaseOutcome · CollectedBy) · `index.ts` export |
| Prisma | +`Case` + `CaseEvidence` (append-only) + 4 enums (Vol 3 §3.9) |
| `src/ucre` | `ucre.service.ts` (open/attachEvidence/decide/appeal/archive) · `ucre.controller.ts` (/case) · `ucre.module.ts` |
| Wiring | `app.module.ts` imports UcreModule |

### Canon compliance (Vol 2 §8/§9, Vol 3 §3.9, Vol 5 §2.6/§3)
- **Dispute flow:** complaint → evidence (AI may collect, `collectedBy`) → under_review → **human/DMO decision** → outcome → audit → `case.decided`.
- **AI never decides:** `ai_agent`-only officer → `AI_CANNOT_DECIDE`; non-authorized role → `RBAC_DENIED`; only DECIDER_ROLES decide.
- **Money outcome executes through USE under a UGE approval created by the deciding officer** — money stays human-gated (officer's decision = the approval). refund/release/hold routed to USE.
- **Events:** `case.opened`, `case.decided`. Re-decide blocked once decided.

### Verification
- **E3 UCRE: 9/9 PASS** (sandbox sim) — case.opened emitted; evidence→under_review; member/AI cannot decide; DMO officer refund decides + gated USE refund executes; case.decided emitted; re-decide blocked; hold outcome → USE hold.

### Rollback
Remove `src/ucre/`, `Case`/`CaseEvidence` + enums, `case.ts` from contracts, drop UcreModule from `app.module.ts`.

### Next
E4 — UPPE (Universal Professional Passport): lifelong 25-section employee-owned passport (Mongo per Vol 6 §3); append records from work/settlement/reputation/case events; view scoping (public/employer/private).

---

## 2026-07-06 · Phase E4 — UPPE (Universal Professional Passport Engine)

**Prompt:** "yes" (continue Phase E).
**Goal:** lifelong, employee-owned, portable 25-section passport; append-only from fact events; view-scoped reads.
**Scope guard:** E4 only. E5 UPRE (reputation) next — its updates feed the passport reputation section.

### Files created / changed
| Area | Files |
|---|---|
| `packages/contracts` | +`src/passport.ts` (25 sections LOCK · views · append input) · `index.ts` export |
| Deps | `package.json` +`@nestjs/mongoose` +`mongoose`; `.env.example` +`MONGO_URL` |
| `src/uppe` | `passport.views.ts` (public/employer/private scoping + event→section map) · `passport.schema.ts` (Mongoose doc) · `uppe.service.ts` (ensure/appendRecord/getPassport/getSection + 4 event subscriptions) · `uppe.controller.ts` (/passport) · `uppe.module.ts` |
| Wiring | `app.module.ts` +MongooseModule.forRoot (Mongo) +UppeModule |

### Canon compliance (Vol 2 §10, Vol 3 §3.5, Vol 5 §2.2/§3, Vol 6 §3)
- **Mongo document store** for the 25-section passport (Vol 6 §3). Employee-owned, lifelong, portable, never deleted.
- **Append-only history** driven by events: `identity.created`(USR)→create passport; `work.completed`→projects; `settlement.released`→wallet_summary_view; `reputation.updated`→reputation; `case.decided`→dispute_summary_view. Emits `passport.updated`.
- **View scoping (LOCK):** public = 10 limited sections; employer = public + scoped extras (NOT private_notes / wallet); private = all 25.

### Verification
- **E4 UPPE: 17/17 PASS** (sandbox sim) — 25 sections; public hides private_notes/wallet/employment; employer sees employment but hides private/wallet; private sees all; append-only push; 4 event→section routes; event chain appends to correct sections.

### Rollback
Remove `src/uppe/`, `passport.ts` from contracts, mongoose deps + MONGO_URL, drop MongooseModule + UppeModule from `app.module.ts`.

### Next
E5 — UPRE (Universal Professional Reputation): 0–100 score + bands + weighted signals; subscribe to work.completed / case.decided → recordSignal → recompute → emit `reputation.updated` (which UPPE already consumes).

---

## 2026-07-06 · Phase E5 — UPRE (Universal Professional Reputation Engine)

**Prompt:** "yes" (continue Phase E).
**Goal:** ONE lifelong 0–100 reputation with bands, driven by weighted signals from work + cases.
**Scope guard:** E5 only. E6 UNE (notifications) next.

### Files created / changed
| Area | Files |
|---|---|
| `packages/contracts` | +`src/reputation.ts` (SignalSource · 6 bands · summary) · `index.ts` export |
| Prisma | +`Reputation` + `ReputationSignal` (append) + `SignalSource` enum |
| `src/upre` | `reputation.rules.ts` (SOURCE_WEIGHTS · computeScore · bandFor) · `upre.service.ts` (recordSignal/recompute/getReputation/getBand + subscriptions) · `upre.controller.ts` (/reputation) · `upre.module.ts` |
| UCRE | `ucre.service.ts` — `case.decided` payload now carries `againstId` + `workRef` (feeds UPRE) |
| Wiring | `app.module.ts` imports UpreModule |

### Canon compliance (Vol 2 §4, Vol 3 §3.6, Vol 5 §2.3/§3)
- **ONE lifelong 0–100 score**; `score = clamp(50 + Σ(value×weight×10), 0, 100)`, deterministic.
- **6 bands (LOCK):** Beginner 0–20 · Developing 21–40 · Professional 41–60 · Advanced 61–80 · Expert 81–95 · Elite 96–100.
- **Weighted signals** (performance/rating/work_quality/research/innovation/collaboration/learning) — append-only.
- **Event-driven:** `work.completed`→+work_quality signal; `case.decided` upheld/partial (with `againstId`)→negative performance signal. Recompute → emit `reputation.updated` → **UPPE reputation section updates** (chain closes).
- **Public = summary only** (score + band); detailed signals private.

### Verification
- **E5 UPRE: 23/23 PASS** (sandbox sim) — baseline 50/Professional; all 8 band boundaries; 10 completions→86/Expert; upheld case→42, partial→46; clamp floor 0 / ceil 100; mixed signals; work/case event→signal mapping (incl. null cases); recompute emits reputation.updated.

### Rollback
Remove `src/upre/`, `Reputation`/`ReputationSignal` + enum, `reputation.ts` from contracts, revert UCRE event payload, drop UpreModule from `app.module.ts`.

### Next
E6 — UNE (Universal Notification Engine): one outbound layer (email/SMS/push/WhatsApp/in-app); template + channel prefs; products raise events, UNE delivers via Integration Bus; delivery log.

---

## 2026-07-06 · Phase E6 — UNE (Universal Notification Engine)

**Prompt:** "yes" (continue Phase E).
**Goal:** one outbound layer — channel prefs, quiet hours, delivery via Integration Bus, delivery log.
**Scope guard:** E6 only. E7 UKE (knowledge) next.

### Files created / changed
| Area | Files |
|---|---|
| `packages/contracts` | +`src/notification.ts` (Channel · Status · Priority · send/prefs) · `index.ts` export |
| Prisma | +`Notification` (delivery log) + `NotificationPrefs` + 3 enums |
| `src/une` | `notification.rules.ts` (default channels · quiet-hours · defer · announce action) · `une.service.ts` (send/setPrefs/inbox/announce + 2 event subscriptions) · `une.controller.ts` (/notify) · `une.module.ts` |
| Wiring | `app.module.ts` imports UneModule |

### Canon compliance (Vol 2 §11, Vol 3 §3.11, Vol 5 §2.7)
- **Products never call providers directly** — they call `send` / raise events; UNE delivers through the **Integration Bus** (messaging adapter).
- **Channel resolution:** explicit → user preference → default; per-user **language** (Urdu/English/regional) + **quiet hours** (non-urgent deferred, urgent bypasses; midnight-wrap window supported).
- **Delivery log:** every message recorded with status (queued/sent/failed); `notification.sent` emitted only when actually sent.
- **Announce = governed broadcast:** requires `notify.announce` RBAC (UGE) + audited.
- **Event-driven:** `settlement.released`→notify subject; `case.decided`→notify against (high priority).

### Verification
- **E6 UNE: 21/21 PASS** (sandbox sim) — channel resolution (explicit/pref/default); quiet-hours normal + midnight-wrap + none; defer logic (non-urgent deferred, urgent bypasses); delivery ok→sent / fail→failed / quiet→queued; notification.sent only on sent; announce RBAC (member denied, company_admin/founder allowed); event→notify mapping.

### Rollback
Remove `src/une/`, `Notification`/`NotificationPrefs` + enums, `notification.ts` from contracts, drop UneModule from `app.module.ts`.

### Next
E7 — UKE (Universal Knowledge Engine): knowledge units (Mongo + vector-ref per Vol 6 §3), index/search/retrieve(RAG)/getPolicy; human-authored + approved canon; AI Ocean reads memory here.

---

## 2026-07-06 · Phase E7 — UKE (Universal Knowledge Engine)

**Prompt:** "yes" (continue Phase E).
**Goal:** one brain for canon/docs/policies/AI memory; human-authored + approved; AI Ocean reads here.
**Scope guard:** E7 only. E8 UAE (analytics) next.

### Files created / changed
| Area | Files |
|---|---|
| `packages/contracts` | +`src/knowledge.ts` (SourceClass · KnowledgeKind · Lifecycle · retrieve chunk) · `index.ts` export |
| `src/uke` | `knowledge.rules.ts` (lifecycle transitions · trust floors · canPublish gate) · `knowledge.schema.ts` (Mongoose doc + embeddingRef) · `uke.service.ts` (index/review/approve/deprecate/quarantine/search/retrieve/getPolicy) · `uke.controller.ts` (/knowledge) · `uke.module.ts` |
| Wiring | `app.module.ts` imports UkeModule |

### Canon compliance (Vol 2 §12, Vol 3 §3.12, Vol 5 §2.8, Vol 6 §3)
- **Canon is human-authored AND human-approved;** UKE indexes + serves, does not author truth. `approve` requires a human approver.
- **AI_GENERATED hard rule:** never published without `hallucinationClear` + human approval → else blocked.
- **Search / retrieve (RAG) serve OFFICIAL units only;** `embeddingRef` reserved for the vector store (wired later).
- **Lifecycle:** draft → review → official → deprecated/quarantined (invalid jumps blocked); quarantine = recall.
- **Trust floors** by kind (exercise 75 · lesson/canon/policy 70 · doc 60). `getPolicy` serves UGE. Emits `knowledge.updated`.

### Verification
- **E7 UKE: 21/21 PASS** (sandbox sim) — 7 lifecycle transitions (valid + blocked); 4 trust floors; publish gate (no approver blocked, human approved ok); AI_GENERATED (no clear blocked, no approver blocked, cleared+approved ok); search/retrieve official-only (excludes draft/quarantined); approve emits knowledge.updated.

### Rollback
Remove `src/uke/`, `knowledge.ts` from contracts, drop UkeModule from `app.module.ts`.

### Next
E8 — UAE (Universal Analytics Engine): read-model projections built from fact events; KPIs/reports/forecasts (advisory, never auto-execute). Then E9 — AI Ocean.

---

## 2026-07-06 · Phase E8 — UAE (Universal Analytics Engine)

**Prompt:** "yes" (continue Phase E).
**Goal:** analytics/BI layer — read-models from fact events; KPIs/reports/forecasts (advisory only).
**Scope guard:** E8 only. E9 AI Ocean is the last engine.

### Files created / changed
| Area | Files |
|---|---|
| `packages/contracts` | +`src/analytics.ts` (KpiValue · Forecast(advisory:true) · Dashboard) · `index.ts` export |
| Prisma | +`MetricCounter` read-model (name,scope composite; BigInt value) |
| `src/uae` | `analytics.rules.ts` (event→metric map · role dashboards) · `uae.service.ts` (subscribe fact events → bump counters; getKPI/getReport/forecast/dashboard) · `uae.controller.ts` (/analytics) · `uae.module.ts` |
| Wiring | `app.module.ts` imports UaeModule |

### Canon compliance (Vol 1 §9, Vol 2 §13, Vol 5 §2.9)
- **Read-models built from fact events ONLY** — UAE never queries other engines' stores live (projects from the Event Bus).
- Counts + money-flow sums (settlement.released.amount) per **scope** (workspace/global) — isolation preserved.
- **Analytics describe + predict; never auto-execute** — `forecast` returns `advisory: true` (naive baseline placeholder for the real model).
- **Role dashboards** (founder/dmo/company_admin) aggregate the relevant KPIs.

### Verification
- **E8 UAE: 13/13 PASS** (sandbox sim) — event→counter increment (x3); settlement count + amount sum; unknown KPI→0; scope isolation (wsp1 vs global); forecast advisory flag + current-from-counter + no-mutation; founder/dmo dashboard aggregation; unmapped event ignored.

### Rollback
Remove `src/uae/`, `MetricCounter` model, `analytics.ts` from contracts, drop UaeModule from `app.module.ts`.

### Next
E9 — AI Ocean (advisory intelligence layer): reads knowledge via UKE, sends via UNE, produces insight via UAE, every recommendation gated by UGE; 10 agents; NO direct DB / NO decisions. Completes Phase E → Core engines done.

---

## 2026-07-06 · Phase E9 — AI Ocean  ·  ✅ PHASE E COMPLETE (all 10 engines)

**Prompt:** "yes" (final engine).
**Goal:** the advisory intelligence layer — 10 agents, works only through engines, never decides.
**Scope guard:** E9 only. No Prisma/Mongo injected (structural "no direct DB").

### Files created / changed
| Area | Files |
|---|---|
| `packages/contracts` | +`src/ai-ocean.ts` (10 AiAgent · AiAnswer · AiRecommendation with `decidedBy:null`) · `index.ts` export |
| `src/ai-ocean` | `agents.ts` (10 agents) · `ai-ocean.service.ts` (ask/recommend/suggest/insight — injects ONLY UKE/UNE/UAE/UGE) · `ai-ocean.controller.ts` (/ai) · `ai-ocean.module.ts` |
| Wiring | `app.module.ts` imports AiOceanModule |

### Canon compliance (Vol 0 §2, Vol 1 §6)
- **NO direct DB path** — AI Ocean injects only other engines (UKE/UNE/UAE/UGE); never Prisma/Mongo. Structurally enforced.
- **AI advises, humans decide** — every output `advisory:true`, `decidedBy:null`. Human-gated actions come back `requiresHumanApproval:true` with a PENDING UGE approval for a human to decide; AI never calls decide.
- Reads knowledge via **UKE** (official only), sends via **UNE** (advisory), insight via **UAE** (read-only), gated by **UGE**. 10 agents = roles of one layer.

### Verification
- **E9 AI Ocean: 15/15 PASS** (sandbox sim) — 10 agents; unknown agent rejected; ask returns sources + advisory; no-knowledge → cannot advise; non-gated recommend advisory (no approval); gated recommend requires human approval + PENDING approval created; decidedBy always null; suggest via UNE (advisory); insight via UAE; no direct DB.

### Rollback
Remove `src/ai-ocean/`, `ai-ocean.ts` from contracts, drop AiOceanModule from `app.module.ts`.

---

## ✅✅ PHASE E — ENGINES COMPLETE (2026-07-06)

| Engine | Layer | Verify |
|---|---|---|
| E1 UWE — Work | Work | 23/23 |
| E2 USE — Settlement | Work | 24/24 |
| E3 UCRE — Case Resolution | Work | 9/9 |
| E4 UPPE — Passport | Identity&Trust | 17/17 |
| E5 UPRE — Reputation | Identity&Trust | 23/23 |
| E6 UNE — Notification | Communication | 21/21 |
| E7 UKE — Knowledge | Communication | 21/21 |
| E8 UAE — Analytics | Intelligence | 13/13 |
| E9 AI Ocean | Intelligence | 15/15 |

**All 10 Universal Engines built (F1 UIDE + E1–E9), plus platform + governance + buses.**
**Cumulative logic checks: 212/212 passing** (Phase F 46 + Phase E 166).

### Live canonical chains (event-driven)
```
work.completed  → USE (settlement) → UPRE (reputation) → UPPE (passport) → UAE (analytics) → UNE (notify)
case.decided    → USE (refund/hold, officer-gated) → UPRE (−signal) → UPPE (dispute history) → UNE (notify)
identity.created→ UGE (audit) + UPPE (passport init)
every fact event→ UAE (read-model)
```

### Next — Phase P (Products, only after founder confirms)
P1 **JPS first** (canon complete): compose the engines into the professional-lifecycle product (jobs · passport · learning · hiring · payroll) — UI + product orchestration ONLY; all rules/data/money/trust already in the engines.
Then GoSellr · Wallet UI · PSS · DMO console · EDU · HLT.
Also pending for real deployment: `pnpm install` + Postgres + Mongo on a dev machine → run full NestJS/Prisma typecheck + jest + the 58 STL gold-master tests (Vol 6).

---

## 2026-07-06 · Phase P1 — JPS Product (orchestration over engines)

**Prompt:** "complete all working so we can implement the flow on EHB Master Prototype."
**Goal:** build JPS as a thin product that composes the engines into the professional lifecycle flow, and map that flow to the prototype.
**Scope guard:** orchestration only — JPS owns no identity/money/trust logic (all in engines, Vol 1 §7).

### Files created
| Area | Files |
|---|---|
| `src/products/jps` | `jps.service.ts` (registerProfessional/verify/learning/registerEmployer/postJob/apply/hire/onboard/runPayroll/completeWork/openDispute/passport/reputation) · `jps.controller.ts` (/jps) · `jps.module.ts` (imports all engines) |
| Wiring | `app.module.ts` imports JpsModule |
| Bridge doc | `ehb-info/JPS-FLOW-IMPLEMENTATION-MAP.md` — 18-stage journey → engine → `/api/v1/jps` → prototype screen |

### Canon compliance (Vol 1 §7, Vol 2 §6/§7/§9)
- JPS composes UIDE·UPPE·UPRE·UWE·USE·UCRE·UKE·UGE; adds no core capability.
- Human gates enforced end-to-end: **job_publish · offer · joining · financial** (and promotion/leadership/probation_confirm) — each via an officer's UGE approval.
- Payroll trigger honoured (onboarding sets `startedOn`); work completion fires the full USE→UPRE→UPPE→UAE→UNE chain; disputes go to UCRE.

### Verification
- **P1 JPS flow: 17/17 PASS** (sandbox sim) — full journey register→verify→learning→employer→postJob(gated)→apply→hire(gated)→onboard(payroll trigger)→payroll(gated)→complete(chain)→dispute; passport sections written (identity/pss/learning/employment); workspace membership added; gate enforcement (onboarding + release blocked without approval).

### Next
Implement the flow on `EHB-MASTER-PROTOTYPE.html` / `EHB-JPS-PROTOTYPE.html` using `JPS-FLOW-IMPLEMENTATION-MAP.md` — wire each stage button to `/api/v1/jps/...`, render gate states, add officer approval action, re-fetch passport/reputation to show the live chain. Prototype = UI only.
