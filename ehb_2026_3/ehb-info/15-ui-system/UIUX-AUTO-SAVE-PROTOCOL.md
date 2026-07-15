# UI/UX Auto-Save Protocol — MANDATORY Change Management

> **Status:** LOCKED v1.0 · 2026-05-02
> **Owner:** Founder (Muhammad Rafi)
> **Enforcement:** Claude / AI agents MUST follow this on every UI/UX task
> **Linked from:** `CLAUDE.md` §Hard Rules

---

## 🚨 The Rule

**Every time UI/UX is changed, the canonical files MUST be updated in the same task.** No code change without doc change. No design tweak without spec update.

This applies to:
- Home page sections (add/remove/reorder)
- Card patterns (any visual change)
- Color tokens (theme.ts modifications)
- Component anatomy (props, layout, behavior)
- New page creation
- Any change to `apps/web/components/` or `apps/web/app/`
- Any change to `apps/web/lib/dmo/theme.ts`
- Any change to `apps/web/lib/data/home-sections.ts` and siblings

---

## 📂 Canonical Save Locations (single source of truth)

All UI/UX state lives in `ehb-info/15-ui-system/`:

| File | Owns |
|------|------|
| `HOME-PAGE-DESIGN.md` | Home page LOCKED spec — sections, theme, tokens |
| `STL-LADDER-COMPONENT.md` | 10-level ladder spec |
| `COMPANIES-BY-STL.md` | Country × STL company data |
| `SECTION-CATALOG.md` | Every home page row's data structure |
| `UIUX-DESIGN-SYSTEM.md` | Global colors, typography, spacing |
| `COMPONENT-LIBRARY.md` | Reusable components catalog |
| `PAGE-DATA-MAP.md` | Page-by-page data spec |
| `PAGES-LIST.md` | All 80+ pages |
| `UI-RULES.md` | Hard UI rules |
| `ACTION-MAP.md` | CTAs and navigation |
| `FEATURE-FLAGS.md` | Feature toggle flags |
| `STATE.md` | UI state machine |
| `PAGE-TOOLS-MAP.md` | Tools per page |
| `PAGE-SETTINGS.md` | Settings per page |
| `AI-MARKETPLACE-UIUX.md` | AI Marketplace spec |
| `UIUX-AUTO-SAVE-PROTOCOL.md` | THIS FILE |

> **DO NOT** create UI specs anywhere else (no scattered docs). If a spec doesn't fit an existing file, create a new file in **this folder** and add it to the table above.

---

## ✅ The Auto-Save Checklist (run on every UI/UX change)

When doing ANY UI/UX work, Claude MUST:

### 1. Before changing code
- [ ] Read relevant canonical files (`HOME-PAGE-DESIGN.md`, etc.)
- [ ] Check if change is allowed (some specs are LOCKED)
- [ ] If LOCKED, get founder approval first

### 2. While changing code
- [ ] Mirror every code change in the canonical file in the SAME task
- [ ] Use grep to find every consumer of changed token/component
- [ ] Update `theme.ts` AND its doc together
- [ ] Update component AND its spec together

### 3. After changing code
- [ ] Run `pnpm --filter web build` to verify
- [ ] Update `HOME-PAGE-DESIGN.md` acceptance checklist
- [ ] Add an entry to the changelog (bottom of this file)
- [ ] Commit message: `feat(ui): <change> + canonical doc update`

### 4. Auto-verify hook (optional but recommended)
- [ ] `scripts/verify-uiux-canonical.mjs` — checks code matches doc
- [ ] CI runs on every PR touching `apps/web/**`

---

## 🔁 Change Categories

### Category A: LOCKED (founder approval required)
- Home page section count or order
- STL ladder formula display
- Theme switcher behavior
- iOS Classic / Diamond color tokens (already 58 tests in stlService)
- Plastic coating tokens
- 10-level gradient palette

### Category B: SEMI-LOCKED (canonical update mandatory)
- Card anatomy (within existing pattern)
- New section addition (with doc + data file)
- Component prop additions
- Copy/text changes

### Category C: FREE (still document)
- Internal padding/spacing tweaks
- Bug fixes
- A11y improvements

> Even Category C requires a one-line entry in this file's changelog.

---

## 📝 Change Log (append latest at top)

| Date | Change | Files updated | Author |
|------|--------|---------------|--------|
| 2026-05-04 | Phase 3 START · Founder Control Panel `/founder`. Sections: Hero with daily greeting + period toggle (Today/7d/30d) · 6 KPI cards (DAU · MRR · AI calls · 👍 rate · Avg STL · franchises) · 30d revenue SVG sparkline · Daily Founder Brief (5 auto bullets) · Pending Actions queue (prompt-push · refund · freeze · invite with Approve/Defer buttons) · Top Users by AI usage (rank medal badges) · Per-module AI Quality alerts (severity colored, 👍 rate + delta) · Complaints/DMO table with SLA timers · Phase Progress 5-row bars (P1 100% · P2 100% · P3 45% · P4 0% · P5 0%) · Quick Nav cards. Top nav 👑 Founder pill (xl+ only). | `app/founder/page.tsx` (new ~360 lines), `components/ui/public-nav.tsx` (Founder pill added), `15-ui-system/FOUNDER-CONTROL-PANEL.md` (new canonical) | Claude (Cowork) |
| 2026-05-04 | LOCK · `/dev-ai` page UX 100% ready: 3-pane layout (sidebar+main+right panel) · Hero with Current Plan card · STL filter strip (All + L1-L10 colored) · Mode chips with live agent counter · Intent strip (All + 8 intents with auto-actions) · Right panel 3 states + TTS speaker + Live Canvas toggles · Live Canvas renders 6 module-specific artifacts (doctors, lawyers, books, products+cart, resume builder, franchise tiers, scheduler) · Multi-step diagnostic follow-up question chains · Filters wired into panel.ask() · /industries/ai redirect · top nav gold pill | `15-ui-system/DEV-AI-PAGE-UX-FLOW.md` (new — full UX spec), `components/ai/dev-ai-panel-context.tsx` (DevAiAskContext + setActiveModuleManually), `components/ai/dev-ai-canvas.tsx` (canvas renders on activeModule even before messages), `app/dev-ai/page.tsx` (filters wired + auto-actions on intent click), `components/ai/dev-ai-side-panel.tsx` (TTS + canvas header buttons), `components/ai/dev-ai-sidebar.tsx` (AI Mode toggle), `components/ui/public-nav.tsx` (gold pill), `app/industries/ai/page.tsx` (redirect) | Claude (Cowork) |
| 2026-05-04 | Re-built Section 7.5 EHB Dev AI promo card + dedicated landing page at `/dev-ai` (route changed from `/ehb-dev-ai` because of filename block in earlier session — files were never actually saved). Card uses gold-purple-magenta tri-color gradient with 96px AI bot, 6 module pills, gold CTA pill, 5-stat strip. Landing has Hero+ask+voice / What is / 6 Modules / 3 Modes / Multi-AI Box transparency / Pricing teaser / Trust+Safety / Final CTA | `apps/web/components/home/dev-ai-card.tsx` (new), `apps/web/app/dev-ai/page.tsx` (new), `apps/web/components/home/index.ts` (added EhbDevAiCard export), `apps/web/app/page.tsx` (Section 7.5 wired between §7 EarnPathsRow and §8 DealsRow), `15-ui-system/HOME-PAGE-DESIGN.md` (route updated to /dev-ai), `15-ui-system/SECTION-CATALOG.md` (route updated to /dev-ai + file path noted) | Claude (Cowork) |
| 2026-05-03 | EHB Dev AI promo card (Section 7.5) + dedicated `/ehb-dev-ai` landing page (hero + 6 modules + 3 modes + 4 transparency boxes + pricing teaser + safety + final CTA) | `apps/web/components/home/ehb-dev-ai-card.tsx` (new), `apps/web/app/ehb-dev-ai/page.tsx` (new — full landing), `home/index.ts` (export), `app/page.tsx` (Section 7.5 wired between Earn and Deals), `15-ui-system/HOME-PAGE-DESIGN.md` (Section 7.5 row), `15-ui-system/SECTION-CATALOG.md` (full Section 7.5 spec) | Claude (Cowork) |
| 2026-05-03 | EHB Dev AI banner button (Section 2.5) on home page · v1.1 with founder feedback applied (icon 58px · "Ask anything…" placeholder · trust strip rewrite · trending row · social proof chip · voice mic · functional input → /ai-marketplace?q=) | `apps/web/components/home/ehb-dev-ai-banner.tsx` (new), `apps/web/components/home/index.ts` (export), `apps/web/app/page.tsx` (Section 2.5 wired between Hero and STL Ladder), `15-ui-system/HOME-PAGE-DESIGN.md` (Section 2.5 row added), `15-ui-system/SECTION-CATALOG.md` (full Section 2.5 spec with v1.1 notes) | Claude (Cowork) |
| 2026-05-03 | WhatsApp invite + referral seed (3-friend reward = L3 AI 30d unlock) | `10-ai-system/WHATSAPP-REFERRAL-SYSTEM.md` (new — locked scope), `services/api/src/models/ReferralClick.js` (new), `services/api/src/routes/referral.js` (new — /me /track /convert /claim-reward), `apps/web/components/ai/invite-button.tsx` (new — modal with WhatsApp/Copy/native share + progress bar), embedded in `/learn/dashboard` (top-right) and quiz result (after score ≥70%) | Claude (Cowork) |
| 2026-05-03 | Mini AI Quality Dashboard `/admin/ai-quality` (focused scope · feedback monitoring only) | `10-ai-system/AI-QUALITY-DASHBOARD.md` (new — locked scope), `services/api/src/routes/learn.js` (extended /feedback/stats with days + module filter + summary), `apps/web/app/admin/ai-quality/page.tsx` (new — 4 summary cards + filterable table + Improve-this CTA) | Claude (Cowork) |
| 2026-05-03 | Education AI quality polish v2.0: anti-repetition prompts + ELI5 + 2-min Crash Course + 👍/👎 feedback loop | `10-ai-system/EDUCATION-AI-QUALITY.md` (new — quality bar + testing checklist + success metrics), `services/ai-modules/tutor.js` (rewritten with structured prompts + 2 WOW functions), `services/api/src/models/AiFeedback.js` (new — micro-feedback), `services/api/src/routes/learn.js` (added /eli5, /crash-course, /feedback, /feedback/stats endpoints), `apps/web/app/learn/[book]/page.tsx` (2 WOW buttons + FeedbackBar + ELI5/Crash panels) | Claude (Cowork) |
| 2026-05-03 | Build Education AI (book reader · AI panel · dashboard · 4 tutor functions) + Multi-AI Box transparency system | `10-ai-system/NEXT-PHASES-ROADMAP.md` (new — locks priority sequence), `services/api/src/models/{LearningSession,QuizResult}.js` (new), `services/api/src/routes/learn.js` (new — 10 REST endpoints), `services/ai-modules/tutor.js` (4 new functions: summary/explain/generateQuiz/evaluate), `apps/web/app/learn/{page,[book]/page,dashboard/page}.tsx` (3 new pages — 2-col reader + dashboard + catalog), `apps/web/components/ai/ai-response-boxes.tsx` (new — 4 transparency boxes), `services/ai-modules/_shared.js` (buildResponse extended with boxes) | Claude (Cowork) |
| 2026-05-03 | Lock 13 founder decisions Round 2 (LLM hybrid + risk classification + voice + retention + demo seed + JazzCash priority) | `0-index/FOUNDER-DECISIONS-FINAL-2026-05-03.md` (new — all 13 answers), `apps/web/lib/data/industry-risk.ts` (new — 37-industry classification), `4-flows/SERVICE-PROVIDER-ONBOARDING.md` (full risk table), `services/ai-modules/_shared.js` (hybrid GPT-4/4o-mini routing), all 6 modules (industry passed to LLM), `apps/web/components/ai/ai-voice.tsx` (new — Web Speech API), `smart-boxes.tsx` (after-action trigger), `ai-plan-picker.tsx` (demo mode + JazzCash), `services/api/src/models/AiMemory.js` (180-day retention), `scripts/seed-demo-data.mjs` (new — 50 users + 50 services + 15 AI tools) | Claude (Cowork) |
| 2026-05-03 | Lock EHB Dev AI master plan + integrate cross-references in canonical files | `10-ai-system/EHB-DEV-AI-MASTER-PLAN.md` (new ⭐⭐⭐ single source of truth tying 14+ specs), `0-index/AGENT-CONTEXT-BUNDLE.md` (added EHB Dev AI section + 5 lookup rows), `3-departments/AI.md` (v2.0 header + master plan reference), `_settings/SOURCE-OF-TRUTH.md` (new EHB Dev AI ownership table — 11 topics) | Claude (Cowork) |
| 2026-05-03 | Phase 2: Memory upgrade (Redis + Mongo) + Agent Mode (engine + 7 tools + L7/L9 gates) | `10-ai-system/AI-MEMORY-SYSTEM.md` (new, 3-layer storage spec), `10-ai-system/AI-AGENT-MODE.md` (new, multi-step orchestrator spec), `services/api/src/models/AiMemory.js` (new, Mongoose), `services/ai-core/memory.js` (rewritten with Redis+Mongo+fallback), `services/ai-core/agentEngine.js` (new, planTask + runAgent), `services/ai-core/tools/{index,searchCandidates,rankCandidates,shortlist,extractSkills,buildCV,pricingSuggest,verifyDocs}.js` (new, 8 files), `services/ai-core/router.js` (mode=agent/robot wired) | Claude (Cowork) |
| 2026-05-03 | Lock STL ≠ AI Level separation + 11-tier AI Subscription system + 4-gate access control | `10-ai-system/AI-LEVEL-SYSTEM.md` (new, founder lock — STL is trust, AI Level is power), `services/api/src/models/AiSubscription.js` (new, Mongoose), `services/api/src/services/aiSubscriptionService.js` (new, business logic + 15-day trial), `services/api/src/routes/aiSubscription.js` (new, REST endpoints), `services/api/src/middleware/aiAccessControl.js` (added AI Level gate + AI_LEVEL_PER_SERVICE map), `apps/web/lib/data/ai-subscription-plans.ts` (new, 11 plans), `apps/web/components/ai/ai-plan-picker.tsx` (new, upgrade UI), `apps/web/app/ai-subscription/page.tsx` (new) | Claude (Cowork) |
| 2026-05-03 | Lock Premium AI Architecture: AI Core (5 files) · 6 AI Modules · Smart Boxes · User Controls · Franchise AI module | `10-ai-system/AI-ARCHITECTURE-PREMIUM.md` (new), `services/ai-core/{router,context,memory,stl-check,learning,index}.js` (new, 6 files), `services/ai-modules/{_shared,lawyer,diagnosis,tutor,resume,business,franchise}.js` (new, 7 files), `apps/web/components/ai/{ai-widget,smart-boxes,ai-controls,index}.tsx/ts` (new, 4 files), `apps/web/app/layout.tsx` (SmartBoxes mount) | Claude (Cowork) |
| 2026-05-03 | Lock 6 founder decisions + AI Marketplace build Steps 1-5 (intent rule · access matrix · quota middleware · floating widget) | `0-index/FOUNDER-DECISIONS-2026-05-03.md` (new), `15-ui-system/AI-MARKETPLACE-USER-MATRIX.md` (new), `4-flows/SERVICE-PROVIDER-ONBOARDING.md` (Q1-Q4 answered), `services/api/src/routes/ai.route.js` (ai intent), `services/api/src/middleware/aiAccessControl.js` (new), `apps/web/lib/data/ai-access-matrix.ts` (new), `apps/web/components/ai-widget.tsx` (new), `apps/web/app/layout.tsx` (mount widget) | Claude (Cowork) |
| 2026-05-02 | Lock service provider onboarding 8-step flow + franchise verification dashboard spec | `4-flows/SERVICE-PROVIDER-ONBOARDING.md` (new, 8-step canonical), `15-ui-system/FRANCHISE-VERIFICATION-DASHBOARD.md` (new, full UI/UX spec) | Claude (Cowork) |
| 2026-05-02 | Add 5 remaining sections: Trust deals, Nearby pros, JPS jobs, EHB Tube, New sellers | `home-sections.ts` (+5 interfaces & data sets), `extra-rows.tsx` (new file with 5 components), `home/index.ts` (exports), `app/page.tsx` (5 sections wired in correct positions) | Claude (Cowork) |
| 2026-05-02 | Lock home page premium dark + MS Store layout (20 sections) | `HOME-PAGE-DESIGN.md`, `STL-LADDER-COMPONENT.md`, `COMPANIES-BY-STL.md`, `SECTION-CATALOG.md`, `UIUX-AUTO-SAVE-PROTOCOL.md`, `theme.ts`, `apps/web/app/page.tsx`, `apps/web/components/home/*` | Claude (Cowork) |
| 2026-04-30 | AI Marketplace UI/UX spec | `AI-MARKETPLACE-UIUX.md`, `AI-MARKETPLACE-FLOW.md` | Claude |
| 2026-04-21 | Created 15-ui-system folder | 8 initial files | Claude |

---

## 🛡 Enforcement (Claude system prompt)

Add the following to `CLAUDE.md` Hard Rules `Do` section:

```
- On ANY UI/UX change (code in apps/web/**, theme.ts, components/, lib/data/),
  ALWAYS update the relevant canonical file in ehb-info/15-ui-system/ in the
  SAME task. See UIUX-AUTO-SAVE-PROTOCOL.md.
```

And to the `Don't` section:

```
- Never change UI/UX code without updating its canonical spec file.
- Never duplicate UI specs outside ehb-info/15-ui-system/.
- Never change LOCKED tokens without founder approval.
```

---

## 🤖 For AI Agents

When user says: "add a new section to home page" / "change card color" / "redesign X":

1. **Read** `HOME-PAGE-DESIGN.md` first
2. **Plan** which canonical files will need updating
3. **Update** spec files first (so they describe the desired state)
4. **Implement** code to match spec
5. **Verify** code === spec
6. **Append** changelog entry above

If you skip these steps, the EHB project loses its single source of truth and future agents will produce drift. **This is the most important rule of the UI/UX layer.**

---

## Linked
- `CLAUDE.md` (root) — agent rules including this protocol
- `HOME-PAGE-DESIGN.md` — locked home page
- `UIUX-DESIGN-SYSTEM.md` — global tokens
- `_settings/SOURCE-OF-TRUTH.md` — overall ownership
- `0-index/AGENT-CONTEXT-BUNDLE.md` — auto-load index
