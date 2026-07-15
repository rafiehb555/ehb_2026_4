# EHB STL — Master Reference (Data + UI/UX)

> **Single source for all EHB STL work.** Compiled from `ehb-info` docs + the running
> apps (`code/ehb-stl-be`, `code/ehb-stl-fe`). Use this as the working file for further STL work.
>
> Sources: `ehb-info/3-departments/STL.md`, `ehb-info/15-ui-system/STL-LADDER-COMPONENT.md`,
> `ehb-info/11-franchise/_active-v2.0/STL-SCORE-MAPPING-V2.md`, `ehb-info/4-flows/INDUSTRY-STL-MULTIPLIER.md`,
> `code/ehb-stl-be/src/stl/stl-formula.ts`, `code/ehb-stl-fe/components/shared.tsx`.

---

## 1. What STL is

**STL = Service Trust Level** — the core ranking + trust score that controls every entity's
**visibility, earnings, access, and fee tier** across EHB. Every entity has an STL. Designed to be
**fraud-resistant, dynamic, and auditable**. No manual STL edits — everything is derived from events.

### 5 STL entity types
1. **Personal STL** — user's own identity trust (Master Key — blocks all others if low)
2. **Product STL** — Seller STL + CRB + reviews + complaints
3. **Service STL** — service provider trust
4. **Franchise STL** — franchise territory trust
5. **Production Company STL** — manufacturer trust

**Master anti-fraud (MIN chain):** `FINAL = MIN(productSTL, sellerSTL, companySTL, ownerSTL)`.
If any layer is FREE, the whole chain is FREE — cannot be bypassed by upgrading the product alone.

---

## 2. The 10-Level Ladder (canonical)

| L# | Name | Score band | Lock (EHBGC) | EHB Resp. | Role in ecosystem |
|----|------|:----------:|-------------:|:---------:|---|
| L0 | FREE (pre-level) | — | 0 | 0% | Browse/search only, outside STL system |
| L1 | FREE | 0–20 | 0 | 10% | Email verified, heavy restrictions, browser |
| L2 | BASIC | 21–40 | 50 | 20% | Phone/email verified — rider, micro |
| L3 | NORMAL | 41–60 | 100 | 40% | KYC verified — seller, lawyer |
| L4 | STANDARD | 61–75 | 250 | 55% | CRB basic + streak — doctor, AI inspector |
| L5 | ADVANCED | 76–85 | 500 | 70% | CRB advanced, refills — sub franchise |
| L6 | HIGH | 86–92 | 1,000 | 80% | CRB professional — CRB inspector |
| L7 | PRO | 93–96 | 2,500 | 90% | Verified professional — wholesale, master |
| L8 | VIP | 97–98 | 5,000 | 95% | Top-tier earnings — DMO officer |
| L9 | ELITE | 99 | 10,000 | 98% | By DMO invitation — corporate franchise |
| L10 | SUPREME | 100 | 25,000+ | 100% | Manual DMO approval — country, founder |

**Source of truth:** `services/api/src/services/stlService.js` — protected by **58 gold-master tests**.
Any formula change requires founder sign-off + regenerating tests.

---

## 3. Composite Score Formula (LOCKED — backend)

```
PSS_points = (pss_level / 10) × 40        // 0–40 (identity/KYC, weight 0.4)
CRB_points = (crb_level / 10) × 40        // 0–40 (certification/refills, weight 0.3)
DMO_points = (dmo_level / 10) × 40        // 0–40 (behaviour/activity, weight 0.3)

Score120   = PSS_points + CRB_points + DMO_points   // 0–120
Score100   = Score120 / 1.2                          // 0–100
```

### MIN-chain rule (anti-fraud — weakest link wins)
```
cap_from_min = MIN(provided levels) + 1
final_level  = MIN(level_from_score, cap_from_min, source_cap)
```
Example: PSS L3 + CRB L10 + DMO L10 → final capped at ≈L3 (identity is weakest link).

### Source caps (immutable)
- Only PSS → max **L5** (ADVANCED)
- Only CRB → max **L9** (ELITE)
- DMO included → max **L10** (SUPREME)
- **L8+** (VIP/ELITE/SUPREME) → **manual DMO approval** required flag

### Level bands (Score100)
`L1 0–20 · L2 21–40 · L3 41–60 · L4 61–75 · L5 76–85 · L6 86–92 · L7 93–96 · L8 97–98 · L9 99 · L10 100`

### Level names
`1 FREE · 2 BASIC · 3 NORMAL · 4 STANDARD · 5 ADVANCED · 6 HIGH · 7 PRO · 8 VIP · 9 ELITE · 10 SUPREME`

---

## 4. Score ↔ STL Dual-Mode Mapping (v2.0, founder-locked)

DB stores **Performance Score 0–100**; UI/governance show **STL L1–L10** (or both).

| Score | STL | Band | Consequence |
|:-----:|:---:|------|-------------|
| 0–9 | L1 | Critical (−) | Auto-suspended (<60 floor) |
| 10–59 | L2–L6 | Critical | −50% routing · 30-day cure or termination |
| 60–69 | L7 | Warning | Mandatory coaching · 30-day plan |
| 70–79 | L8 | Acceptable | Standard routing |
| 80–89 | L9 | Strong | Standard routing · no penalties |
| 90–100 | L10 | Excellent | +5 daily orders · priority routing · promotion eligible |

Performance Score formula: `Rating×30% + Speed×25% + Completion×25% + ComplaintInverse×20%` (daily at midnight PK).
API returns both: `{ "performance_score": 87, "stl_tier": "L9", "stl_band": "Strong" }`.

---

## 5. Industry STL Multipliers (38 industries)

`Final Lock = Base STL Lock × Industry Multiplier`. Example: L7 base 800 EHBGC × Healthcare 2.0 = 1,600 EHBGC.

| Multiplier | Industries |
|:---:|---|
| **2.0×** (highest risk / regulated) | WMS · OLS · FIN · INS |
| **1.5×** (high risk / safety) | RES · CNS · ERS · MFS · LSM · HCS · SCS |
| **1.3×** (medium-high) | GSM · ITS · SOT |
| **1.2×** (medium) | HPS · EDS · ATS · MAS · TCS · RRS |
| **1.1×** (low-medium) | PTS · GSS |
| **1.0×** (base) | OBS · LDS · AGTS · EPS · EAS · ELS · EHB_TUBE · FBS · BCS · FWS · GES · EHB_MUSIC · WES · CMS |

Reasons: life-impact (WMS 2.0), legal liability (OLS 2.0), financial fraud (FIN/INS 2.0), safety (RES/CNS 1.5), property (ERS 1.5), food/supply (MFS/LSM 1.5).

---

## 6. Upgrade / Downgrade

**Upgrade to N+1 needs ALL five:** (1) PSS stable above floor, (2) CRB met (verifications + exam + refills),
(3) DMO activity above floor, (4) wallet EHBGC ≥ minimum, (5) complaints ≤ cap.

**Downgrade triggers (any one, DMO confirms):** complaints breach cap · locked coins below minimum ·
activity below floor · missed/expired refill · Up-Guard fraud flag.

**Complaints modifier:** 3+ unresolved ≥3 weeks → −2 STL levels.
**Token lock removal:** 15-day grace + 2-level downgrade.

---

## 7. Effects by level
- **Higher STL** → better search ranking, lower fees, higher earning cap, faster payout, verified badge.
- **Lower STL** → reduced visibility, capped daily earnings, fewer categories, manual review on big orders.

---

## 8. Recalculation model
- **Event-driven:** order complete, complaint filed, refill submitted, coin-lock change, exam pass.
- **Periodic:** nightly sweep for decay, streak bonuses, complaint-window rollover.

---

## 9. STL ↔ PSS Feedback Loop

| STL Event | PSS Effect |
|---|---|
| STL drop ≥10 pts / 30 days | Auto PSS re-verification (liveness + address) |
| STL drop ≥30 pts (red) | Force PSS L0 reset — re-verify from scratch |
| STL ≥80 for 90 days | PSS upgrade prompt · skip-the-line review |
| 5+ catastrophic slashings (linked accounts) | PSS network blacklist (CNIC · phone · device · IP) |
| STL red→green after 6 months | PSS +1 "recovery" badge on profile |

---

## 10. STL Recovery Roadmap

| Event | STL Gain | Cap |
|---|:---:|---|
| Completed txn, ≥4-star rating | +1 | No cap |
| 30-day CRB refill cycle | +5 | 6×/year |
| New certification | +10 | 3×/year |
| Verified positive review from PSS L5+ | +2 | 50×/year |
| Volunteer DMO arbitration (Tier-1 helper) | +3 | Unlimited |

**Slow re-build:** cannot exceed previous slash baseline for 6 months (anti-gaming).

---

## 11. Boost Path (3-tile companion UI)

| Path | Boost | Difficulty | Cost | Note |
|------|:---:|---|---|---|
| Pass CRB exam | CRB +1 | 15-min · 70% pass | Free | per-industry exam |
| Lock 250 EHBGC | PSS +1 | instant | ~$10 | earns 12% APY |
| 30 days clean DMO | DMO +1 | 30 days | none | zero complaints |

---

## 12. Accessibility (color-blind safe)
- **Color + number + shape:** "🔴 12/100 · TRIANGLE" — never color alone.
- **4 zone shapes:** circle / square / diamond / triangle.
- **Screen reader:** "Service Trust Level 12 out of 100, low trust, caution recommended."
- **High-contrast mode** forces text labels. **Urdu:** "Trust Level: 12 / 100 — Kam (low)".

---

# UI / UX

## 13. Ladder Tile Design Spec (LOCKED v1.0)

Horizontal-scrolling row of premium "plastic-coated" tiles, L1→L10. Highlight current level; lock L9/L10.

**Per-level gradient (155deg) + icon:**

| L# | Gradient (from → to) | Icon | Roles |
|----|---------------------|------|-------|
| L1 | `#5C6072 → #2C2E3A` | dot | browser |
| L2 | `#4A7FBC → #1E3A5F` | leaf | rider, micro |
| L3 | `#4DAB7E → #1F5A3E` | check | seller, lawyer |
| L4 | `#4DA8B5 → #1E5862` | shield | doctor, AI inspector |
| L5 | `#6F62D6 → #3B2F8A` | star | sub franchise |
| L6 | `#8B4DC4 → #4F1F7A` | gem | CRB inspector |
| L7 | `#C44D8B → #7A1F50` | trophy | wholesale, master |
| L8 | `#F0B90B → #7A5A04` | crown | DMO officer |
| L9 | `#8B6B3F → #3F2D14` | lightning | corporate franchise |
| L10 | `#5F4D7A → #2F1F4A` | sun | country, founder |

**Tile anatomy:** gradient bg · 35% white gloss top overlay · `L#` label (9px) · centered SVG icon (22–46px) ·
NAME (13px/500, letter-spacing 1px) · pts range (9px) · `X EHBGC` lock (9px) · responsibility % (11px bottom).
Shadow: `0 4px 14px rgba(level,0.3), inset 0 1px 0 rgba(255,255,255,0.18)`.

- **Current user (e.g. L8):** ★ YOU badge top-right, border `rgba(255,255,255,0.25)`, glow `0 4px 18px rgba(240,185,11,0.5)`.
- **L9/L10 locked:** dark bronze/purple bg + `rgba(0,0,0,0.5)` overlay + `blur(2px)` + centered lock SVG.

**Interactions:** click → drawer (requirements, top companies at level, exam links, EHBGC stake CTA) ·
hover → lift +2px, glow ↑ · locked click → "Reach L9 by [requirements]" modal.

**Component API:**
```ts
interface StlLevel { level:1..10; name:string; ptsRange:[number,number]; lockEhbgc:number;
  responsibilityPct:number; gradient:{from:string;to:string};
  icon:'dot'|'leaf'|'check'|'shield'|'star'|'gem'|'trophy'|'crown'|'lightning'|'sun';
  roles:string[]; locked:boolean; }
interface StlLadderRowProps { currentLevel:number; country:'PK'|'AE'|'SA'|'TR'|'MY'|string;
  onTileClick?:(level:number)=>void; showCountrySwitch?:boolean; }
```

## 14. Running app — design tokens (`ehb-stl-fe/components/shared.tsx`)

**API base:** `process.env.NEXT_PUBLIC_STL_API_URL ?? 'http://localhost:3004/api'`

**Level colors (engine UI — simpler than the premium ladder):**
```
0 #8A8A8A · 1 #94a3b8 · 2 #64748b · 3 #0891b2 · 4 #0284c7 · 5 #2563eb
6 #7c3aed · 7 #9333ea · 8 #d97706 · 9 #ea580c · 10 #16a34a
```
**Card:** white · 1px #e2e8f0 · radius 14 · pad 20 · shadow `0 1px 3px rgba(0,0,0,.05)`.
**Input:** 1px #e2e8f0 · radius 10 · pad 9/12 · 13px · bg #f8fafc.

**Dark theme tokens:** pageBg #0b1220 · cardBg #101a2e · border #1e2a44 · text #e2e8f0 · heading #f1f5f9 ·
subtext #94a3b8 · inputBg #0b1424. Toggle persists in `localStorage('ehb-stl-theme')`.

**Shared components:** `TopNav`, `Gauge` (conic-gradient ring showing `STL {level}` + name + score), theme hooks.

## 15. Pages (running `ehb-stl-fe`)

| Route | Title | Purpose |
|---|---|---|
| `/` | **EHB STL Engine** | Live formula calculator — enter PSS/CRB/DMO → see computed STL |
| `/flow` | **EHB STL — Complete User Flow** | End-to-end journey visualization |
| `/my-stl` | **My EHB STL Level** | User's STL, selected industry, multiplier, boost path |
| `/queue` | **DMO — Governance & Approvals** | Manual-review queue for L8+ approvals |
| `/leaderboard` | **EHB STL Leaderboard** | Ranked entities by STL |
| `/embed` | **Badge Embed** | Generate + copy SVG STL badge snippets |
| `/prototype.html` | Prototype | Static premium prototype |

**TopNav order:** Engine · Flow · My STL · DMO Queue · Leaderboard · Badge Embed · Prototype.

## 16. Backend API (`ehb-stl-be`, `@Controller('stl')`, default port 3004)

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/stl/compute` | Compute STL from PSS/CRB/DMO inputs |
| GET | `/stl/levels` | List the 10 levels (names, bands, locks) |
| POST | `/stl/platforms/:platformId/entities/:entityType/:entityId/levels` | Set entity component levels |
| POST | `…/entities/:entityType/:entityId/approve-manual` | DMO manual approval (L8+) |
| GET | `…/entities/:entityType/:entityId` | Get entity STL record |
| GET | `…/entities/:entityType/:entityId/upgrade-check` | Can-upgrade check |
| POST | `/stl/validate-product` | MIN-chain validation → `{ finalStl, blockingLayer }` |
| GET | `…/users/:userId/profile` | User STL profile |
| GET | `/stl/manual-review-queue` | L8+ review queue (DMO) |
| GET | `/stl/badge/:platformId/:entityType/:entityId.svg` | SVG trust badge |
| GET | `/stl/platforms/:platformId/leaderboard` | Leaderboard |

**Backend files:** `stl-formula.ts` (locked formula), `stl.service.ts`, `stl.controller.ts`,
`stl-record.schema.ts`, `service-key.guard.ts` (service-to-service auth).

---

## 17. Security invariants
- No manual STL edits from admin UI — everything derived from events.
- Every STL delta logged (audit trail), optionally on-chain.
- Formula protected by **58 gold-master tests** — any breaking change rolled back.
- Migration: feature flag `STL_V3_ENABLED` to switch legacy L0–L8 → new L1–L10 ladder. Do not rewrite `stlService.js` until sign-off + tests regenerated.

---

## 18. Open questions (for next work)
1. Production weight numbers (w_pss, w_crb, w_dmo, w_lock, w_complaint).
2. Decay rate when idle.
3. Complaint window (30/60/90 days?).
4. Score bands for non-user entities (same 0–100?).
5. L10 SUPREME approver (DMO council? founder?).

---

## 19. Suggested next steps (to build on)
- **Wire `/my-stl` to live data** (currently demo) — pull entity STL + industry multiplier from BE.
- **Drawer + boost-path** on the premium ladder (per §11, §13).
- **DMO queue actions** — approve/reject L8+ with reasons + audit.
- **Badge embed** — finalize SVG endpoint + copy-snippet variants (light/dark).
- **Leaderboard filters** — by country/industry/entity-type.
- **Accessibility pass** — shapes + screen-reader + Urdu labels (per §12).
- **Franchise integration** — franchise dashboards already read STL (cap L8) via `/stl`; extend to show MIN-chain blocking layer.
