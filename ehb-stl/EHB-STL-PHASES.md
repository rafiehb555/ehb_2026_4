# EHB STL — Full Development Phase Plan
**Date:** 2026-06-04 · **Source:** ehb-info/3-departments/STL.md (v3.0 canonical)
**DATA SAFETY:** sab changes ADDITIVE · history kabhi delete nahi · DB: ehb_stl_db

## FOUNDER DECISIONS (locked 2026-06-04)
1. **Ladder:** v3.0 — L0 pre-level + L1 FREE … L10 SUPREME (legacy L0–L8 band)
2. **DMO level source:** GoSellr se AUTO (orders complete +, complaints −, reviews) jab tak DMO dept nahi banta
3. **Token lock:** PKR wallet-lock SIMULATION (GoSellr wallet) — EHBGC launch pe migrate
4. **FE pages (4004):** My STL + DMO approval queue + Public leaderboard + Badge/widget embed — charon

## PHASE S0 — Foundation ✅ DONE
- [x] STL Engine service (3004): locked MIN-chain formula, bands, source caps, L8+ manual gate, additive history
- [x] Canonical v3.0 level names (FREE/BASIC/NORMAL/STANDARD/ADVANCED/HIGH/PRO/VIP/ELITE/SUPREME)
- [x] Engine dashboard (4004) + FULL PROTOTYPE (4004/prototype.html — ladder, MIN-chain, inputs, upgrade/downgrade) — LIVE verified

## PHASE S1 — Live Feed Pipeline ✅ CODE DONE (2026-06-04, build clean)
- [x] gosellr-be `modules/stl-client/` (@Global): Engine upsert x-service-key se, fire-and-forget (GoSellr flow kabhi nahi rukta)
- [x] PSS mapping: seller.sq_level (0–5) × 2 → pss_level — har feed pe fresh read
- [x] DMO auto heuristic v1 (env-tunable: STL_DMO_BASE/ORDER_BONUS_CAP/ORDERS_PER_POINT/COMPLAINT_PENALTY):
      base 5 + min(3, completed/10) − upheld×2 + (avg_rating−3), clamp 0–10
- [x] Hooks live: order COMPLETED · review created · complaint FILED · complaint UPHELD (refund)
- [x] Env: STL_API_URL + STL_SERVICE_KEY (gosellr .env + envs/)
- [ ] Live browser verification pending (Chrome reconnect pe) — Engine test call + GoSellr event demo
**Exit:** GoSellr pe order/complaint hote hi Engine record update + history entry.

## PHASE S2 — Upgrade Gates ✅ CODE DONE (2026-06-04, builds clean)
- [x] GoSellr wallet: `stl_locked` balance (additive) + POST /wallet/stl-lock · /wallet/stl-unlock (tx types stl_lock/stl_unlock, 15-din grace note) — lock/unlock par STL feed auto
- [x] Lock table per level (env `STL_LOCK_PKR_TABLE` JSON · default L2:1k → L10:100k PKR)
- [x] Engine upsert ADD: token_locked_pkr + active_complaints → `token_lock_ok` + **3+ active complaints = −2 level modifier** (STL.md §3.5)
- [x] GET /stl/.../**upgrade-check** → 5-shart checklist (pss/crb/dmo floors v1: ≥ next−1 · lock ≥ table[next] · complaints < 3) + eligible flag + L8+ manual note
- [x] Feeder ab har event pe lock + complaints bhi bhejta hai
- [ ] Live demo pending (services start hone pe S1 ke sath)
**Exit:** L(N+1) tabhi jab 5/5 sharten — checklist API se nazar aaye.

## PHASE S3 — Frontend 4 pages ✅ CODE DONE (2026-06-04, typecheck clean)
- [x] Engine ADD: toPublic history (last 10) · GET /stl/manual-review-queue · GET /stl/badge/:p/:t/:id.svg (SVG, level-colored, unverified=gray)
- [x] **/my-stl**: ID input (localStorage) → gauge + PSS/CRB/DMO + complaints modifier warning + **5-shart upgrade checklist** (progress bar, eligible flag) + history timeline
- [x] **/queue**: L8+ pending approvals + officer x-service-key + ✓ Approve (live refresh)
- [x] **/leaderboard**: platform (gosellr/jps/ehb) + entity-type filters, score bars, top-3 highlight
- [x] **/embed**: live badge preview + copy snippets (HTML img / Markdown / JSON API)
- [x] Sab pages pe shared TopNav (Engine · My STL · DMO Queue · Leaderboard · Badge Embed · Prototype)
- [ ] Live verify pending (services start hone pe S1+S2 ke sath)
**Exit:** charon pages live data ke sath.

## PHASE S4 — Platform Surface Integration ✅ CODE DONE (2026-06-04, builds clean)
- [x] Engine: **POST /stl/validate-product** — MIN(product, seller, company, owner) + `blockingLayer` (STL.md §4 "badge bleed")
- [x] Product entity feed: order completed → product DMO stats feed · **PSS SQ webhook decision → product feed** (sq_level×2)
- [x] GoSellr Trust Score page: **StlEngineCard** — live composite badge (SVG), score, PSS/CRB/DMO, "My STL" link · heading "Trust Score (EHB STL Level)" · 'EDR verification' → 'CRB verification'
- [x] Home page (3000) STL tile → 4004 (pehle ho chuka)
- [ ] Riders entity feed (rider flows kam use mn — S5 ke baad zaroorat pe)
- [ ] Live verify pending (services start hone pe)
**Exit:** GoSellr UI har jagah Engine-driven EHB STL Level.

## PHASE S5 — E2E Verify + Live Demo ✅ DONE (2026-06-04, live in founder's browser)
- [x] Feed → Engine: seller upsert (PSS 8 · CRB 7 · DMO 6) → STL 4 STANDARD, score 70 ✅
- [x] My STL page (4004/my-stl): 5-shart checklist live — pehle 4/5 (PKR lock fail Rs2,000 < Rs10,000) ✅
- [x] Wallet STL-lock Rs15,000 feed → token_lock_ok=true → 5/5 upgrade eligible! + history (last 10) ✅
- [x] L8+ hold: perfect seller (score 100, SUPREME candidate) → display L7 PRO capped + requires_manual_review ✅
- [x] DMO Approval Queue page (4004/queue) → approve-manual API → STL 10 SUPREME, queue khali ✅
- [x] Leaderboard (4004/leaderboard): #1 SUPREME, #2 STANDARD ✅
- [x] Badge SVG live (3004/api/stl/badge/...svg — green STL 10 SUPREME) + Badge Embed page snippets ✅
- [ ] Complaint → −2 modifier live demo (logic S2 mn coded + unit-verified; live re-run jab chahein)
- [ ] GoSellr Trust Score card live re-verify (GoSellr BE 3002 start hone pe — card S4 mn build + pehle verified)
**Note:** Demo entities: gosellr/seller/demo-syed-mussa, demo-vip-seller (ehb_stl_db). Sab data ADDITIVE.
