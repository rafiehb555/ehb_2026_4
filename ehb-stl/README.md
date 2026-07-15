# EHB-STL — Service Trust Level Engine
**Status:** ✅ SERVICE LIVE — `code/ehb-stl-be` (BE 3004, Swagger /api/docs) · FE 4004 pending
**Source of truth:** `../ehb-info/3-departments/STL.md` — hamesha pehle ye parho.

## Formula (LOCKED — STL.md §3)
PSS_points = (PSS_level/10)×40 · CRB_points = (CRB_level/10)×40 · DMO_points = (DMO_level/10)×40
Score = sum (0–120) → Final_STL = MIN(Score/1.2, lowest_component+1)   // MIN-chain rule
Product_STL = MIN(product_quality, seller_stl, company_stl, owner_stl)

## Levels (0–100)
L1 0-20 FREE · L2 21-40 · L3 41-60 · L4 61-75 · L5 76-85 · L6 86-92 · L7 93-96 · L8 97-98 VIP(manual) · L9 99 ELITE · L10 100 SUPREME
Source caps: PSS-only→L5 · Franchise-only→L8 · CRB-only→L9 · DMO→L10

## Events jo recalc trigger karte hain
order_completed (+0.1/+0.2) · complaint_upheld (−1.0) · late_delivery×3 (−1.0) · refill_miss · review


## Service endpoints (code/ehb-stl-be — 2026-06-04)
- POST `/api/stl/compute` — formula preview (locked MIN-chain)
- GET  `/api/stl/levels` — L1 FREE … L10 SUPREME bands
- POST `/api/stl/platforms/:pid/entities/:type/:id/levels` — upsert + recompute (x-service-key)
- POST `/api/stl/platforms/:pid/entities/:type/:id/approve-manual` — L8+ DMO approval
- GET  `/api/stl/platforms/:pid/entities/:type/:id` — public read (badge_label = "STL n — NAME")
- GET  `/api/stl/platforms/:pid/leaderboard`
DB: `ehb_stl_db` (nayi — kisi purane data ko touch nahi) · History additive.
Pehli dafa chalane se pehle GO-LIVE.bat npm install khud karega.
