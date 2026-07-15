# EHB — Work Manifest (session 2026-07-03)

> Har file jo is session mein **banayi** (＋) ya **change** (✎) ki gayi, uske path aur kaam ke saath. Grouped by task.

---

## 1) JPS — Canon + Prototype (latest focus)

| # | File | What |
|---|---|---|
| ✎ | `ehb-info/3-departments/JPS.md` | **THE single JPS canon file.** Charter (founder-locked) ＋ Charter Addendum (RBAC · multi-tenant · Passport · STL · payroll · credential authority · 🧬 Enterprise DNA · lock status) ＋ **Volume 1 Master Architecture** (18 sections) ＋ **Canon Parts 1–200** ＋ **Part II Build Book** (B0 build order · B1 data/entity model · B2 UI/UX system). ~3,700 lines. |
| ＋ | `EHB-V1-001/EHB-V1-001/ehb-jps/EHB-JPS-PROTOTYPE.html` | **JPS UI/UX flow prototype** — PLOS ＋ 4 layers ＋ interactive 18-stage "Professional Life Journey" (click a stage → what happens · screens · AI role · dept hooks) ＋ 4 supporting flows (hiring/learning/payroll/nav) ＋ 6 screen mockups ＋ 6 charter locks. |
| ✎ | `EHB-MASTER-PROTOTYPE.html` (root) | JPS module deeply extended: name→"Job & Professional System (PLOS)", 🔒 Charter entry ＋ 8 canon-cluster sections (Lifecycle · Learning University · Office Ops · HR/Payroll · Performance · AI Layer · Enterprise Arch · Governance/Future). |
| ✎ (stub) | `ehb-info/3-departments/JPS-VOL1-MASTER-ARCHITECTURE.md` | Consolidated into JPS.md → now a "MOVED" pointer. |

---

## 2) EHB Home page (new design + old chrome) — runs from `ehb-home`

| # | File | What |
|---|---|---|
| ＋copy | `EHB-V1-001/EHB-V1-001/ehb-home/**` | Full copy of `ehb_2026_3/apps/web` (robocopy, no data loss) — the home frontend now lives here. ＋ `tsconfig.base.json`, `.env` (ports 3100/5100/8081). |
| ✎ | `ehb-home/public/EHB-HOME.html` | New home design. Added **STL level cards** ("All" default ＋ L1–L10, click→detail) ＋ **embed-mode** (hide own top-bar/sidebar when `?embed=1`). |
| ✎ | `ehb-home/app/page.tsx` | Home content = `<iframe src="/EHB-HOME.html?embed=1">` inside the React shell (old top bar ＋ sidebar kept). |
| ✎ | `ehb-home/components/layout/app-shell.tsx` | `/` uses the global shell (old top bar ＋ sidebar). |
| ＋ | `EHB-V1-001/EHB-V1-001/RUN-EHB-HOME.bat` | Runs the home from `ehb-home` on **http://localhost:3100** (kills old node, links deps from ehb_2026_3, `npm run dev`, logs to `ehb-home-next.log`). |

---

## 3) AI Marketplace (`/ai-marketplace`)

| # | File | What |
|---|---|---|
| ✎ | `EHB-AI-MARKETPLACE.html` (root) | Rich card info added: verification chips (PSS/CRB/KYB/on-chain/inspector) · AI module · payout · bond/wallet · area-franchise STL · trust badge. ＋ merged "AI Services" section (7 services → detail pages). |
| ✎ | `ehb_2026_3/apps/web/app/ai-marketplace/page.tsx` | Full-screen iframe of the merged prototype. |
| ＋ | `ehb_2026_3/apps/web/app/ai-marketplace/embed/route.ts` | Serves the prototype HTML fresh (server-side read). |

---

## 4) GoSellr (`/gosellr`)

| # | File | What |
|---|---|---|
| ✎ | `ehb_2026_3/apps/web/app/gosellr/page.tsx` | Fully rebuilt: **MIN-enforced STL trust chain** (Product·Seller·Company·Owner→Final, weakest highlighted), seller-type taxonomy, verification chips, escrow, review window, weighted rating; functional search/sort/Min-STL. |

---

## 5) EHB STL Level page (`/stl`)

| # | File | What |
|---|---|---|
| ✎ | `ehb_2026_3/apps/web/app/stl/page.tsx` | Added **interactive 10-level ladder** (L1 FREE→L10 SUPREME, click→authority/rules/eligibility/user-types/upgrade-downgrade) ＋ **department flows** (PSS/CRB/DMO step-by-step). |

---

## 6) Global chrome — top bar + sidebar (app-shell)

| # | File | What |
|---|---|---|
| ＋ | `ehb_2026_3/apps/web/components/layout/app-shell.tsx` | **Persistent app shell** in root layout — top nav ＋ sidebar render once, never disappear on navigation, never double. (Portal/DMO/dev-ai exceptions handled.) |
| ＋ | `ehb_2026_3/apps/web/components/home/home-sidebar.tsx` | Collapsible left sidebar: My EHB · Trust Departments · Services · Earn · More · **Live Apps (V1)** ＋ **Admin Panel** button. |
| ＋ | `ehb_2026_3/apps/web/components/home/live-apps-row.tsx` | Home row linking to running V1 apps ＋ Admin Panel. |
| ＋ | `ehb_2026_3/apps/web/lib/ehb-apps.ts` | V1 live-app map (GoSellr :4002 · PSS :4001 · JPS :4006 · Franchises :4010 · Main :4000 · Landing :3000 · **Admin/Backoffice :4011**). |
| ✎ | `ehb_2026_3/apps/web/components/ui/public-nav.tsx` | Added **global search bar** (quick-jump to any department/service) ＋ **Admin Panel** button; sticky z-50 (always on top). |
| ✎ | `ehb_2026_3/apps/web/app/layout.tsx` | Wraps children in `<AppShell>`. |
| ✎ | `ehb_2026_3/apps/web/app/profile/page.tsx` | Fixed JSX build error (`</div>`→`</main>` tag mismatch). |
| ✎ | ~26 pages under `apps/web/app/**` | Removed per-page `<PublicNav/>` (now provided globally by AppShell). |

---

## 7) Ports — permanent fix (run EHB home + GoSellr together)

| # | File | What |
|---|---|---|
| ✎ | `ehb_2026_3/apps/web/package.json` | `next dev/start -p 3100`. |
| ✎ | `ehb_2026_3/services/api/src/index.js` · `services/ai/src/index.js` | Default ports **5100 / 8081**. |
| ✎ | `ehb_2026_3/.env` · `apps/web/next.config.js` · `lib/api-client.ts` · 10 web files | URLs/ports → **5100/8081**; web **3100**. |
| ✎ | `D:\ehb_2026_3\CLAUDE.md` | Port table → 3100/5100/8081. |

**Result:** EHB home (3100/5100/8081) ＋ GoSellr/V1-001 (3000/4002/5000…) ab **saath chal sakte hain**, koi clash nahi.

---

## 8) Auto-run + helper scripts

| # | File | What |
|---|---|---|
| ✎ | `EHB-V1-001/EHB-V1-001/START-NEW-FRONTENDS.bat` · `START-EHB-ALL.bat` | `ehb-home` added → **GoSellr start karte hi home auto-run**. |
| ＋ | `ehb_2026_3/START-EHB3-CUSTOM-PORTS.bat` (pre-existing) · `_PUBLISH-EHBHOME.bat` · `_COPY-WEB-TO-EHBHOME.bat` | Launch / publish `EHB-HOME.html` to `public/` / copy web→ehb-home. |

---

## 9) Canonical docs updated

| # | File | What |
|---|---|---|
| ✎ | `ehb-info/15-ui-system/HOME-PAGE-DESIGN.md` | Sidebar ＋ global app-shell notes. |

---

### Live URLs (jab servers chal rahe hon)
- **EHB Home (new design):** http://localhost:3100/  · static design file: `ehb-home/public/EHB-HOME.html`
- **GoSellr:** http://localhost:4002 · **Admin Panel:** http://localhost:4011
- Prototypes (double-click to open): `ehb-jps/EHB-JPS-PROTOTYPE.html` · `EHB-MASTER-PROTOTYPE.html` · `EHB-AI-MARKETPLACE.html`

*Manifest generated 2026-07-03.*
