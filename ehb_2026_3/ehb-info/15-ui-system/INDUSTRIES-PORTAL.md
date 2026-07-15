# EHB Industries Portal — UI/UX Spec

> **Status:** LOCKED v1.0 · 2026-05-05
> **Owner:** Founder + UI Lead
> **Type:** Premium-tier user-facing canonical
> **Scope:** Top-nav 🌐 Industries pill + `/industries` premium hub + 38 industry dashboards

---

## 🎯 Purpose

Every EHB user belongs to **one or more industries** (Education, Health, Business, etc.). The Industries Portal is the daily-driver entry point: pick your industry once → land on a tailored dashboard that runs your day.

Goal: a non-technical user (school student, doctor, lawyer, shop-keeper) opens EHB → in 1 click reaches their industry-specific dashboard → sees their work for the day with trust-verified data and AI co-pilot.

---

## 🔝 Top-nav 🌐 Industries pill

Position: between regular nav links and the 🤖 EHB Dev AI gold pill.

### States

1. **No industry chosen** → label `🌐 Industries` · neutral white-on-glass.
2. **Industry chosen** → label `🌐 Education ▾` · industry-tinted background (subtle gradient using industry's `gradient.from`) · small purple dot showing "saved to your account".

### Click → dropdown panel

- Width: 360px desktop · full-width sheet on mobile
- Rows: search bar (top), 3 pillar tabs (Education / Health / Business), grid of 38 industry chips
- Each chip: icon + 3-letter code + name + status badge (live · beta · planned)
- Active industry: gold ring + "Currently selected" subline
- Bottom row: link `Browse all industries →` (goes to `/industries` hub)

### Persistence

- Last-chosen industry stored in `localStorage.ehb.industry` AND server-side on `users.preferredIndustry`
- Top-nav pill remembers across sessions
- Dashboard auto-loads chosen industry on `/dashboard`

---

## 🏠 `/industries` premium hub redesign

### Hero band

- Gradient: deep navy → purple → magenta (matches Dev AI hero family)
- H1 headline: `One platform. 38 industries. Your daily co-pilot.`
- Sub-copy: 2-line plain-language explainer (no jargon)
- Quick chip row: "I am a ____" → 8 personas (Student, Doctor, Lawyer, Shopkeeper, Driver, Farmer, Freelancer, Investor) — clicking jumps user to most-relevant industry

### 38-industry grid

- 3-column desktop · 2-column tablet · 1-column mobile
- Each card: large icon · industry name · 1-line tagline · `Live / Beta / Planned` chip · STL trust chip · click → industry dashboard
- Premium polish: glass card · subtle plastic gloss · hover lifts card 4px + reveals "Open dashboard →" CTA at bottom
- Filter strip: All · Education · Health · Business · Live-only · Beta · Planned

### Footer band

- "Don't see your industry? Tell us → " (link to founder feedback)

---

## 🧱 Industry dashboard template

Each of the 38 industries gets a dashboard at `/industries/{slug}` (or canonical alias `/{slug}` for primary 6: education, wms, ols, jps, gsm, frx).

### Universal section blocks (template)

1. **Hero band** — industry gradient + icon + name + 1-line tagline + STL trust strip
2. **Today's snapshot** — 4 KPI tiles tailored per industry (e.g. Education: today's classes · pending homework · books read · AI calls)
3. **Quick-actions** — 6 large "what do you want to do today?" buttons
4. **AI co-pilot inline panel** — collapsed by default · expand for industry-tuned EHB Dev AI
5. **Trust ladder breakdown** — user's STL for THIS industry (PSS+CRB+DMO components)
6. **Connected services** — 4-6 in-industry tools/sub-services
7. **Community/leaderboard strip** — top 5 people in this industry locally

Industries with the deepest custom UX (build first):
- **Education** — full split-screen book reader + AI tutor (this doc)
- **Health (WMS)** — symptom triage + appointments + medication safety
- **Legal (OLS)** — contract drafting + case helper + lawyer match
- **Career (JPS)** — resume + interview prep + job match
- **Business (GSM)** — sales playbook + pricing + customer segmentation
- **Franchise (FRX)** — ROI calculator + tier picker + region guide

Other 32: stub with universal template + "Coming soon — premium dashboard" hero block.

---

## 🎨 Visual language

### Color tokens

- Hero gradient family: `#0C2E5C → #3B2F8A → #7A1F50` (matches Dev AI)
- Card surface: `#13162A` with 1px border `rgba(255,255,255,0.08)`
- Plastic coating: 3-layer (gloss top + shimmer mid + depth shadow bottom) per `apps/web/lib/dmo/theme.ts`
- Industry-tinted accents: each card pulls its `gradient.from` for top stripe + icon ring

### Typography

- DM Sans · headers 28-44px · body 14px · meta 11px
- Industry name always weight 700 · tagline always 400

### Motion

- Page entry: fade-up 200ms · stagger 30ms per card
- Hover lift: -4px translate · 1.02 scale · 250ms ease
- Click-through: route transition 180ms

### Mobile

- Single-column · sticky filter bar at top · floating "Switch industry" pill bottom-right
- Touch targets ≥ 44pt
- Hero shrinks to 60vh max

---

## 🔗 Links

- `15-ui-system/EDUCATION-AI-DASHBOARD.md` — Education industry deep-dive
- `15-ui-system/DEV-AI-PAGE-UX-FLOW.md` — Dev AI parent page
- `10-ai-system/DEV-AI-MASTER-PLAN.md` — system mission
- `lib/industries.ts` — 38-industry data source

---

*Industries Portal v1.0 · LOCKED 2026-05-05 · Owner: Founder*
