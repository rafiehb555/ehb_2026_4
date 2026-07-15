# EHB STL — COMPLETE USER FLOW (canonical, ehb-info se)
> Source: ehb-info/3-departments/STL.md v3.0 · 4-flows/USER-FLOW-02-PSS-LADDER.md ·
> INDUSTRY-STL-MULTIPLIER.md · REPUTATION-SYSTEM.md · SERVICE-PROVIDER-ONBOARDING.md ·
> PRODUCT-VERIFICATION-FLOW.md
> Live page: http://localhost:4004/flow · Updated: 2026-06-05

## PHASE 1 — ENTRY (PSS KYC Ladder, sequential)
1. Signup (email+OTP) → PSS L1 — sirf browse (EHB responsibility 0%)
2. PSS L2: CNIC + NADRA (≥85% match auto-pass, warna officer 24h) → buying unlock
3. PSS L3: Selfie + AI liveness (≥95%) → SELLING unlock → CRB path khulta hai
4. PSS L4: Utility bill + GPS (<500m match) → home-services/teaching
5. PSS L5: 15-min video KYC → franchise apply + wallet unlock

## PHASE 2 — CRB CERTIFICATION (service providers)
6. CRB exam: Theory 50 MCQ (2h, ≥70%) + Practical 5 tasks + proof → CRB L4
   (fail → 7-din cooldown)
7. Franchise physical verification: cascade (industry Sub → geo Sub → Master),
   3–90 din (target STL ke hisaab se), daily GPS-tagged uploads
   → pass → CRB L5 + PSS L5 auto-unlock

## PHASE 3 — WALLET LOCK (EHBGC / PKR sim)
8. Base lock: L1 0 · L3 100 · L5 500 · L6 1,000 · L8 5,000 · L10 25,000 EHBGC
9. Industry multiplier: 2.0× (WMS/OLS/FIN/INS) · 1.5× (RES/CNS/ERS/MFS/LSM/HCS/SCS) ·
   1.3× (GSM/ITS/SOT) · 1.2× (HPS/EDS/ATS/MAS/TCS/RRS) · 1.1× (PTS/GSS) · 1.0× baqi
   Final lock = Base × Multiplier (Doctor L7 = 800 × 2.0 = 1,600)
   [Code sim: PKR table {2:1000 … 10:100000} — STL_LOCK_PKR_TABLE env]

## PHASE 4 — STL COMPUTE (LOCKED formula)
10. points = (level/10) × 40 per source (PSS·CRB·DMO) → Score = Σ/1.2 (0–100)
11. Final = MIN(score-band, weakest_source+1, source-cap)
    Source caps: PSS-only → L5 · +CRB → L9 · +DMO → L10
12. Bands: L1 FREE 0–20 · L2 BASIC 21–40 · L3 NORMAL 41–60 · L4 STANDARD 61–75 ·
    L5 ADVANCED 76–85 · L6 HIGH 86–92 · L7 PRO 93–96 · L8 VIP 97–98 ·
    L9 ELITE 99 · L10 SUPREME 100
    EHB responsibility: 10/20/40/55/70/80/90/95/98/100%

## PHASE 5 — UPGRADE (5 sharten, sab zaroori)
13. (1) PSS floor (2) CRB requirements (3) DMO floor (4) Wallet lock ≥ minimum
    (5) Complaints ≤ cap → tab N+1
14. L8+ sirf DMO manual approval (audit-logged) · L9 invitation/95% success ·
    L10 Founder Council vote + zero complaints

## PHASE 6 — DOWNGRADE & RECOVERY
15. 3+ unresolved complaints ≥3 hafte → −2 levels · lock girne par 15-din grace →
    −2 · missed CRB refill · fraud flag
16. Recovery: +1/4★ order · +5/CRB refill (6×saal) · +10/new cert (3×saal) ·
    +2/L5+ review (50×saal) · +3/DMO arbitration — 6 mahine tak slash baseline cap
17. STL↔PSS loop: drop ≥10 → PSS re-verify · drop ≥30 → PSS L0 reset ·
    ≥80 for 90 din → PSS upgrade prompt

## PHASE 7 — PLATFORM VISIBILITY (7 jagah)
18. Product page MIN-chain: FINAL = MIN(product, seller, company, owner) + blockingLayer
19. Seller dashboard 3-pillar gauge · 20. Verified badge (STL ≥ L5 + CRB) ·
21. Search ranking (STL boost) · 22. Cross-industry boost +5%×(N−1) permanent ·
23. JPS matching (STL > Skills > CRB > Exp > Location) · 24. Fee tiers (high STL = kam fees)
25. Reviewer weight: L8-10 ×3 · L7 ×2 · L6 ×1.5 · L4-5 ×1 · L3 ×0.5 · L1-2 ×0.3

## CODE MAP (live)
- Engine API 3004: compute/upsert/upgrade-check/manual-review-queue/badge/validate-product
- UI 4004: / (engine) · /flow (ye flow live) · /my-stl · /queue · /leaderboard · /embed · /prototype.html
- GoSellr feed: orders/reviews/complaints/wallet stl-lock → stl-client → Engine
