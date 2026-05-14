# ⚠ DEPRECATED CONTENT · DO NOT USE AS CANONICAL

> **Status:** All files in this folder describe the **v1.x EHB vision** (5-tier · 38 industries · STL L1-L10 · EHBGC · USD-based) which was **DEPRECATED on 2026-05-06**.
> **Replacement:** `../_active-v2.0/EHB-FRANCHISE-CANONICAL-V2.md`
> **Why preserved:** Reference history · backward compatibility for old links · audit trail.
> **Do not:** quote these as truth · update them · build code from them.
> **Do:** read for historical context · understand what changed · reference deprecation source.

---

## What changed on 2026-05-06

The founder uploaded 8 source documents (Master Reference · Revenue Architecture · Agreement Draft · daily summaries · technical architecture · project status · dashboard system) which together established a **major pivot** to a simpler PK-first MVP model. See:

- `ehb-info/0-index/EHB-MODEL-V2-PIVOT.md` — system-wide pivot canonical
- `ehb-info/0-index/CHANGE-LOG.md` — audit entry
- `../00-FRANCHISE-MASTER-INDEX.md` — top-level navigation

---

## Per-file deprecation reasons

| File | Why deprecated | Replaced by |
|------|----------------|-------------|
| `EHB-FRANCHISE-MODEL.md` | 5-tier hierarchy (Country/Master/Corporate/Sub/Micro) | 4-tier (HQ/Master/Sub/Agent) |
| `FRANCHISE-MODEL.md` | Older 4-tier with different splits (40/25/20/15) | 50/20/10/10/10 v2.0 |
| `FRANCHISE-REVENUE-FLOW.md` | 70/10/10/10 + franchise pool 40/25/15/15/5 | 50/20/10/10/10 (single split) |
| `FRANCHISE-EARNINGS.md` | USD-based · 5-tier earnings | PKR-based · 4-tier |
| `FRANCHISE-STL.md` | STL L1-L10 ladder | Performance Score 0-100 |
| `FRANCHISE-TYPES.md` | 5 tier types incl Country/Corporate/Micro | 4 types only |
| `FRANCHISE-VERIFICATION.md` | Trusty Wallet 400 EHBGC × capacity | EHBGC deprecated · simplified verification (TBD) |
| `FRANCHISE-TERRITORY.md` | Country-Region-City-Zone-Tier-Industry hierarchy | Pakistan city/zone only (Phase 1) |
| `FRANCHISE-PENALTY.md` | Slashing rules with EHBGC | Performance Score 50% routing reduction · termination |
| `FRANCHISE-OPS.md` | Multi-tier SLA framework | Master/Sub/Agent SLAs (4-tier) |
| `FRANCHISE-ONBOARDING.md` | LOCKED → CERTIFIED → VERIFIED → LICENSED → ACTIVE (5-state) | Application → Training → Activation (simpler) |
| `FRANCHISE-REQUIREMENTS.md` | STL gates per tier | Performance Score thresholds |
| `FRANCHISE-DASHBOARD.md` | 5-tier dashboard sections | 4-tier (HQ/Master/Sub/Agent dashboards) |
| `FRANCHISE-ROLES.md` | 5-tier authority matrix | 4-tier authority matrix |
| `FRANCHISE-CONFIG.md` | Tier limits per 5-tier | 4-tier limits |
| `MICRO-FRANCHISE.md` | Micro tier (entire concept) | Agent tier replaces Micro role |
| `EHB-INDUSTRY-FRANCHISE-MAP.md` | 38 industries × 5 tiers grid | 3 pillars × 4 tiers (much smaller) |
| `COUNTRY-FRANCHISE-LIST.md` | 5-country Phase 1 (PK + AE + SA + TR + MY) | Pakistan only (Phase 1) |
| `Franchise-3-departments.md` (cross-folder copy) | 5-tier department spec | 4-tier (will be rewritten in Phase B) |
| `FRANCHISE-ANALYTICS-13-analytics.md` (cross-folder copy) | STL-based metrics | Performance Score-based metrics |
| `FRANCHISE-VERIFICATION-DASHBOARD-15-ui.md` (cross-folder copy) | EHBGC + STL UI | Performance Score UI (TBD) |
| `EHB-PHASE-1-DMO-FRANCHISE-AI-2-phases.md` (cross-folder copy) | Phase 1 with 5-tier + 38-industry | Phase 1 = PK MVP with 4-tier + 3 pillars |

---

## What you CAN still use from these files

Some content is still valid and will be **carried into v2.0** when those canonicals are written:

✅ Daily / weekly / monthly operational routines (concept-level)
✅ Customer dispute resolution flow (concept-level)
✅ Mystery customer audit pattern
✅ Score-band consequences ladder (with new Performance Score numbers)
✅ Coaching protocol structure
✅ Termination escalation ladder
✅ Forms index pattern (35 form codes)
✅ Anti-fraud rules (device fingerprinting · IP checks)
✅ Inspector workflow concept

These will be re-canonicalized in `../_active-v2.0/` as Phase B progresses.

---

## What you must NOT use from these files

❌ Specific revenue split percentages (40/25/15/15/5 · 70/10/10/10)
❌ STL L1-L10 references
❌ EHBGC coin amounts
❌ USD pricing
❌ 5-country Phase 1 list
❌ 38 industry codes
❌ Country/Corporate/Micro tier names
❌ Polkadot anchoring references
❌ "Trusty Wallet" verification model
❌ Mongo/Mongoose stack assumptions

---

## When to remove these files entirely

These files will be **moved out of `ehb-info/`** entirely in Phase C (1-2 weeks post-launch) once:
1. v2.0 canonicals are fully written (Phase B done)
2. Code is updated to v2.0 (Phase C done)
3. No external references remain to these files

Until then they stay here as a safety net.

---

*Deprecation notice locked 2026-05-06 · Owner: Founder + Claude*
