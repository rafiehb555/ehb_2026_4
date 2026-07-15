# EHB Home Page — Section Catalog

> **Status:** LOCKED v1.0 · 2026-05-02
> **Parent:** `HOME-PAGE-DESIGN.md`

20 primary rows + 5 legacy preserved sections. Each row follows MS Store pattern (title + subtitle + nav arrows + horizontal scroll OR grid).

---

## Row pattern (template)

```
┌──────────────────────────────────────────────────────┐
│ [Title]  ›                     [country chips] [‹] [›]│
│ [Subtitle one line]                                   │
├──────────────────────────────────────────────────────┤
│ [tile][tile][tile][tile][tile]  → scroll →            │
└──────────────────────────────────────────────────────┘
```

---

## 1. Top Nav with Theme Switcher

- **Type:** Sticky bar (top)
- **Components:** EHB logo · 5 nav items (Home/Industries/AI/Franchise/Wallet) · iOS Classic/Diamond toggle · iPhone/PC Desktop toggle · RM avatar
- **Data:** static
- **Auth:** logged-in shows avatar, logged-out shows Login button

## 2. Hero — gauge + 2 side cards

- **Type:** 2-column premium card
- **Left:** EHB STL conic gauge (97/100) + Muhammad Rafi name + L8 VIP gold pill + EHBGC locked + Responsibility %
- **Right top:** Premium "Build EHB STL L4" (dark blue glass)
- **Right bottom:** Franchise "Sub L8 from $5K" (gold gloss)
- **Data:** session user + static promo cards

## 2.5 EHB Dev AI banner button (NEW · 2026-05-03 · v1.1 founder-tweaked)

- **Type:** Premium gold-gradient banner with functional inline ask box (Option A)
- **Position:** between Hero and STL Ladder (high-impact spot)
- **Components:**
  - **58px** AI bot icon (founder §4 — was 70, reduced for balance)
  - "⚡ NEW · POWERED BY EHB DEV AI" chip
  - "👥 Used by 10,000+ users" social proof chip (founder pro-upgrade)
  - Headline: "Ask anything. Get answers across 37 industries."
  - Subline: 6 modules listed
  - Primary CTA: "🤖 Try EHB Dev AI →" → routes to `/ai-marketplace`
  - Secondary link: **"See how it works ↗"** (founder §1 tweak — was 15-day trial)
  - **Functional inline ask box** with:
    - Rotating placeholder (6 prompts, 3.5s cycle)
    - Default placeholder: "Ask anything… (legal, business, health, jobs…)" (founder §2)
    - 🎤 voice button inside input (Web Speech API)
    - On submit → `router.push('/ai-marketplace?q=' + encoded)`
  - **🔥 Trending searches** row with 4 chips (founder pro-upgrade)
  - **Subtle dot pattern** on right side for visual balance (founder §4)
  - **Trust strip rewritten** (founder §3): ✔ Verified Results · ✔ Multi-AI Engine · ✔ Real-world tools
  - Bottom micro-stats: 3/day · 6 modules · L0–L10 · Voice+Text
- **Component:** `EhbDevAiBanner`
- **Data:** static (rotating placeholder + trending list inline)
- **Design feedback applied:** founder approval 2026-05-03 with 4 tweaks all incorporated

## 3. EHB STL Trust Ladder

- **Type:** Horizontal scroll (10 tiles)
- **Tiles:** L1 → L10 with per-level gradient + L8 ★ YOU + L9/L10 lock overlay
- **Country chips:** PK (active) · UAE · KSA
- **Data:** `stl-levels.ts`
- **Component:** `StlLadderRow`

## 4. Top {country} companies

- **Type:** Horizontal scroll (10 tiles)
- **Tiles:** Initials-square + name + sector + STL chip
- **Data:** `companies-by-stl.ts` filtered by country
- **Component:** `CompaniesRow`

## 5. EHB Dev AI for you

- **Type:** Horizontal scroll (5 large feature cards)
- **Modules:** MATCH (Industry/Service Matcher) · DETECT (Fraud/Plagiarism) · GENERATE (Listing/Cover Art) · ANALYZE (Daily Brief) · ANSWER (STL Coach)
- **Data:** `ai-modules.ts`
- **Component:** `AiServicesRow`

## 6. Featured industries

- **Type:** 4-column grid (2 rows)
- **Cards:** 8 industries with custom SVG illustrations
- **Industries:** WMS, OLS, GSM, HPS, LDS, FIN, AI, Franchise (8 featured)
- **Data:** `industries-featured.ts`
- **Component:** `FeaturedIndustriesGrid`

## 7. Earn with EHB

- **Type:** Horizontal scroll (6 small tiles)
- **Paths:** Sell GoSellr · Refer & earn · Stake EHBGC · Run franchise · JPS jobs · Rider deliver
- **Data:** `earn-paths.ts`
- **Component:** `EarnPathsRow`

## 7.5 EHB Dev AI promo card (NEW · 2026-05-03)

- **Type:** Premium gradient card (single tile, full-width)
- **Position:** between Earn paths (§7) and Trust deals (§8)
- **Distinct from §2.5 Banner:** that has inline ask box + voice; this is a richer brand promo card linking to the dedicated `/dev-ai` landing page
- **Components:**
  - 96px AI bot icon with strong gold glow
  - "⚡ EHB DEV AI · DEDICATED HUB" small chip
  - Headline: "One AI brain. 6 modules. 37 industries."
  - Subline: STL ≠ AI Level · Memory · Voice · Agent mode
  - 6 module pills (WMS Diagnosis · OLS Lawyer · HPS Tutor · JPS Resume · GSM Business · FRX Franchise)
  - "Visit EHB Dev AI →" gold pill CTA
  - Secondary: "15-day free L10 trial"
  - 2 status pills (✓ Live · L0–L10)
  - Bottom 5-stat strip: Modules · AI Levels · Free quota · Trial · Memory
- **Component:** `EhbDevAiCard`
- **Routes to:** `/dev-ai` (dedicated landing page)
- **Background:** tri-color gradient (#0C2E5C → #3B2F8A → #7A1F50) with dual radial glows

## 8. Trust-verified deals

- **Type:** Horizontal scroll
- **Tiles:** Discount % · service name · price · STL verification chip
- **Data:** API `/deals/featured`
- **Component:** `DealsRow`

## 9. Browse by category

- **Type:** 3-column grid (2 rows)
- **Categories:** Health · Education · Business · Legal & Finance · Lifestyle · Media & Tech (6 mega)
- **Data:** `categories.ts`
- **Component:** `CategoryGrid`

## 10. Become a franchisee

- **Type:** Horizontal scroll (5 tiles)
- **Tiers:** Country · Master · Corporate · Sub · Micro
- **Data:** `franchise-tiers.ts` (price, seats open, commission %)
- **Component:** `FranchiseSeatsRow`

## 11. Verified pros near you

- **Type:** Horizontal scroll
- **Tiles:** Initials + name + sector + rating + STL chip
- **Data:** API `/pros/nearby?lat=&lng=` (geo-located)
- **Component:** `NearbyProsRow`

## 12. JPS — jobs hiring now

- **Type:** 2-column grid
- **Cards:** Job title · salary · employer · STL · location
- **Data:** API `/jobs/featured`
- **Component:** `JobsRow`

## 13. EHB Tube — featured videos

- **Type:** Horizontal scroll
- **Tiles:** Thumbnail with play button · title · creator · views · duration
- **Data:** API `/tube/featured`
- **Component:** `TubeRow`

## 14. 17 country expansion

- **Type:** Horizontal scroll
- **Tiles:** Country code square + name + status chip (Live/Q3/2027/2028)
- **Data:** `countries.ts`
- **Component:** `CountryRow`

## 15. New on EHB this week

- **Type:** Horizontal scroll
- **Tiles:** Initials + name + sector + "New L#" chip
- **Data:** API `/sellers/new?since=7d`
- **Component:** `NewSellersRow`

## 16. Build your EHB STL

- **Type:** 3-column grid
- **Tiles:** Pass CRB exam (CRB+1) · Lock 250 EHBGC (PSS+1) · 30 days clean (DMO+1)
- **Data:** `stl-boost.ts`
- **Component:** `BoostStlRow`

## 17. Refer & earn banner

- **Type:** Premium full-width banner
- **Content:** "5% / 2% / 1% on 3 levels · Top earner: PKR 240K/mo" + CTA
- **Data:** static + (optional) live top-earner API
- **Component:** `ReferBanner`

## 18. Founder's pick

- **Type:** 2-column list
- **Items:** What Rafi recommends this week
- **Data:** `founder-picks.ts` (admin-curated)
- **Component:** `FoundersPickRow`

## 19. Collections

- **Type:** 2×2 grid
- **Bundles:** Family Health · Start a Business · Expat Kit · Fresher Pack
- **Data:** `collections.ts`
- **Component:** `CollectionsGrid`

## 20. Final CTA

- **Type:** Premium banner
- **Content:** "37 industries. 17 countries. 1 trust." + Get Started CTA
- **Data:** static
- **Component:** `FinalCta`

---

## Legacy preserved sections (insert between Row 19 and Row 20)

| L# | Section | Source | Lines (current page.tsx) |
|----|---------|--------|--------------------------|
| L1 | Affiliate quick action strip (8 buttons) | inline | 173–328 |
| L2 | What is EHB + SYSTEMS (PSS/CRB/DMO/STL) | inline | 331–391 |
| L3 | 8-step flow grid | inline | 394–443 |
| L4 | Audiences (6-role) | inline | 446–472 |
| L5 | FAQ accordion (8 Q&A) | inline | 514–535 |

These sections contain founder-curated copy and remain in the new home page **after** the new MS Store rows. They're considered LEGACY-LOCKED — preserved as-is.

---

## 📊 Section Render Order (final)

```
1.  Top Nav (sticky)
2.  Hero
3.  STL Trust Ladder
4.  Top {country} companies
5.  EHB Dev AI
6.  Featured industries
7.  Earn with EHB
8.  Trust-verified deals
9.  Browse by category
10. Become a franchisee
11. Verified pros near you
12. JPS jobs
13. EHB Tube
14. 17 country expansion
15. New on EHB
16. Build your EHB STL
17. Refer & earn banner

— LEGACY BLOCK —
L1. Affiliate quick action strip
L2. What is EHB + SYSTEMS
L3. 8-step flow
L4. Audiences
L5. FAQ

18. Founder's pick
19. Collections
20. Final CTA
```

---

## 🔁 Update Rule

When adding/removing/reordering sections:
1. Update this file (section number + position)
2. Update `HOME-PAGE-DESIGN.md` (lock statement + acceptance checklist)
3. Update `apps/web/app/page.tsx` (component order)
4. Update `apps/web/lib/data/home-sections.ts` (config array)
5. Run smoke test `pnpm --filter web build`

See `UIUX-AUTO-SAVE-PROTOCOL.md` for full change-management.
