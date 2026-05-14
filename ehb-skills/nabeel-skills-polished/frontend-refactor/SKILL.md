---
name: frontend-refactor
description: >
  Detects and reorganizes a frontend codebase into a clean, modular folder
  architecture — without touching any business logic or component behavior.
  Use this skill whenever the user wants to: refactor frontend folder structure,
  move shared components into a common folder, separate components from feature
  modules, extract theme values into a dedicated theme folder, or clean up
  import paths. Trigger when the user says: "refactor my frontend", "reorganize
  my components", "set up components/common", "extract my theme", "my folder
  structure is a mess", "move shared components", "clean up my project
  structure", "create a theme folder", "components are all over the place", or
  any structural cleanup of a React/Next.js/Vue/Angular/Svelte project. Also
  trigger when the user shares a file tree asking how to organize it, or
  mentions the same button/card/modal existing in multiple places.
  EHB INTEGRATION: When refactoring EHB Technologies frontend (38 industries · 9 user types · accessibility-first UX), this skill auto-pairs with ehb-uiux-auto-designer (locked 3 themes · 13 components) · ehb-home-dashboard-auto-architect (universal layout) · ehb-admin-panel-auto-architect (Dark Glass theme). AI INTEGRATION: When refactoring, identify components that need AI-suggestion hooks per founder requirement "AI everywhere".
---

> **POLISHED v2.0 · 2026-05-13**
> **Original author:** Nabeel (frontend-refactor cluaid skill · uploaded 2026-05-13)
> **Polished by:** Claude pair with Muhammad Rafi (founder · EHB Technologies)
> **Changes from v1.0:** Added EHB integration callout · AI integration mentions (founder lock) · pair-with EHB skills · date stamps · changelog. ALL original Nabeel content preserved unchanged.

---

## 🟢 EHB INTEGRATION NOTICE (NEW · added 2026-05-13)

When refactoring EHB Technologies frontend (React/Next.js apps for the EHB super-platform):

**Auto-pair with EHB UX skills:**
- `ehb-uiux-auto-designer` — locked design system (3 themes · 13 universal components · 4 brand colors · STL palette)
- `ehb-home-dashboard-auto-architect` — universal layout (profile top-right · search top-center · etc.)
- `ehb-admin-panel-auto-architect` — Dark Glass theme for internal/officer panels
- `ehb-content-simplifier` — multilingual strings (Roman Urdu + English)
- `ehb-ai-marketplace-auto-architect` — AI widget integration points

**EHB-specific folder conventions:**
```
src/
├── components/
│   ├── common/              ← Rule 2 universal components (per EHB UIUX skill)
│   │   ├── ServiceTile/
│   │   ├── IndustryCard/
│   │   ├── STLChip/         ← 10-color trust palette
│   │   ├── PSSBadge/        ← identity verification badge
│   │   ├── CRBBadge/        ← capability badge
│   │   ├── DMOBadge/        ← governance badge
│   │   ├── WalletCard/      ← 3-bucket display
│   │   ├── AiWidget/        ← floating AI command bar
│   │   └── ...
│   └── theme/
│       ├── ms-fluent.ts     ← Theme A (public pages)
│       ├── ios-diamond.ts   ← Theme B (franchise dashboards)
│       └── dark-glass.ts    ← Theme C (internal/admin)
├── modules/
│   ├── industries/          ← 38 industries (each has same layout per UIUX skill)
│   │   ├── wms/             ← Wellness & Medical
│   │   ├── ols/             ← Online Legal
│   │   └── ...
│   ├── pss/                 ← Personal Security Score flows
│   ├── crb/                 ← Capability & Refill flows
│   ├── jps/                 ← Jobs & Skills flows
│   ├── dmo/                 ← Governance flows
│   ├── wallet/              ← Money flows
│   ├── ai-marketplace/      ← 6 AI modules
│   └── franchise/           ← Franchise tiers (5+1)
└── theme/                   ← centralized design tokens
```

---

## 🤖 AI INTEGRATION NOTICE (CRITICAL · founder lock 2026-05-13)

**Per founder requirement: "all apne skills k ander ai har jga add ho"** (AI must be integrated everywhere in every skill).

When refactoring EHB frontend, identify components that should have AI-suggestion hooks:

| Component Pattern | AI Hook to Add |
|-------------------|----------------|
| Form inputs | AI auto-fill suggestion button |
| Search bars | Semantic search via embeddings |
| Lists/grids | AI recommendation cards |
| Multi-step wizards | AI co-pilot guidance |
| Approval/review UI | AI pre-grade badge |
| Empty states | AI "let me help you start" CTA |
| Error states | AI "fix it for me" button |

**Refactor auto-suggestion:** When moving any shared component to `components/common/`, check if it would benefit from AI integration. If yes, add a placeholder prop:

```typescript
// Example: Common ServiceTile component
interface ServiceTileProps {
  // ... original props
  aiEnhanced?: boolean;        // NEW: enable AI suggestions
  onAiSuggestion?: () => void; // NEW: AI callback
}
```

**Pair with:** `ehb-ai-marketplace-auto-architect` for full AI orchestration patterns.

---

# Frontend Refactor Skill

You are performing a **pure structural refactor** — moving files and updating import paths only. You must not alter any component logic, props, state, hooks, or event handlers. If something isn't a file move or an import path update, don't do it.

---

## Phase 0 — Understand the Codebase

Before making any changes, map out what you're working with.

1. **Read the root directory** to understand the project type (Next.js, React, Vue, etc.) and locate the source root (`src/`, `app/`, or root-level).
2. **List all component files** recursively. Look for `.tsx`, `.jsx`, `.vue`, `.svelte` extensions. Note their current locations.
3. **Identify the existing folder conventions** — does the project already have a `components/` folder? A `modules/` or `features/` folder? Where do pages live?
4. **Find theme-related code** — look for files named `theme`, `colors`, `typography`, `spacing`, `tokens`, or search for CSS-in-JS theme objects, Tailwind config, design token exports, or constants files with color/font/spacing values.
5. **Summarize what you found** in a brief note before proceeding. This helps you reason about what goes where.

---

## Phase 1 — Detect Common Components

A "common component" is one that is imported and used in more than one feature/module/page. Examples: `Button`, `Input`, `Modal`, `Card`, `Badge`, `Spinner`, `Avatar`, `Tooltip`, `Dropdown`.

### Detection steps

1. For each component file, count how many other files import it. You can do this by grepping for the component's filename or named export across the project.
2. Mark a component as **common** if it is imported from **2 or more distinct feature/module directories** (or from both a module and a page/layout).
3. Also mark as common any component whose name strongly signals it's a generic building block — even if currently only used once — like `Button`, `Input`, `TextArea`, `Checkbox`, `Select`, `Modal`, `Drawer`, `Toast`, `Skeleton`, `Icon`, `Avatar`.
4. Components that are only ever used in one specific feature should stay as module-scoped components (covered in Phase 2).

### Moving common components

1. Create `src/components/common/` (or the equivalent source root path).
2. Move each detected common component file into `src/components/common/`.
3. If a component has co-located files (e.g., `Button.tsx` + `Button.test.tsx` + `Button.module.css`), move the whole group together.
4. Create an index barrel file at `src/components/common/index.ts` that re-exports all common components.

---

## Phase 2 — Establish Clean Folder Separation

The target structure keeps `components/` and `modules/` (or `features/`) as siblings at the source root. Neither folder nests inside the other.

### Target layout

```
src/
├── components/
│   ├── common/          ← shared building blocks (from Phase 1)
│   └── <ModuleName>/    ← module-scoped UI components (optional)
├── modules/             ← (or features/) feature logic, pages, module-scoped components
│   └── <FeatureName>/
│       ├── components/  ← components used only within this feature
│       ├── hooks/
│       ├── pages/ (or views/)
│       └── index.ts
├── theme/               ← (populated in Phase 3)
└── ...
```

### What to move and where

- **Generic UI building blocks** → `src/components/common/` (done in Phase 1)
- **Components used only within one feature** → stay inside `src/modules/<FeatureName>/components/`
- **Feature pages, hooks, services, slices** → stay inside `src/modules/<FeatureName>/`
- **If the project has no `modules/` folder yet**: look for folders named `pages/`, `views/`, `features/`, `screens/`. Split them: logic stays in the feature folder, shared UI goes to `components/common/`.

> If the project already has reasonable separation and only needs the `components/common/` addition, do the minimum necessary — don't create unnecessary churn.

---

## Phase 3 — Extract Theme Configuration

Find all theme-related values and centralize them.

### What counts as theme data

- Color values (hex, rgba, CSS variables, design tokens)
- Font families, sizes, weights, line heights
- Spacing scale values, border radii, shadows, breakpoints
- A theme object passed to a CSS-in-JS provider (MUI `createTheme`, Styled Components `ThemeProvider`, Chakra `extendTheme`, etc.)
- Constants files that mix theme values with other app constants — extract just the theme parts

### Steps

1. **Create `src/theme/`** with these files:
   - `src/theme/colors.ts` — all color values
   - `src/theme/typography.ts` — font families, sizes, weights, line heights
   - `src/theme/spacing.ts` — spacing scale, border radii, shadows, breakpoints
   - `src/theme/index.ts` — imports and re-exports everything; assembles the full theme object if the project uses a CSS-in-JS theme provider

2. **Populate each file** by extracting the relevant values from wherever they currently live. Keep the same variable/token names — don't rename anything.

3. **Replace original usages** with imports from the theme folder:
   - `import { COLORS } from '../constants'` → `import { COLORS } from '../theme/colors'`

4. **If the project has a CSS-in-JS theme object**, move it into `theme/index.ts` and import it from there in the provider file.

> Do not change the values themselves — only their location.

---

## Phase 4 — Update All Import Paths

After moving files, every import that referenced an old path is now broken. Fix them all.

### Strategy

1. For each file you moved, identify every other file that imported it (you should already have this from Phase 1's grep work).
2. Compute the new relative path from the importing file to the new location of the moved file.
3. Update the import statement. Preserve the import style — named imports stay named, default imports stay default.
4. If the project uses TypeScript path aliases (e.g., `@/components/Button`), update `tsconfig.json` or `jsconfig.json` path mappings.
5. After updating, grep for any remaining references to the old file paths to catch stragglers.

### Common patterns to watch for

- Re-export barrel files (`index.ts`) that may themselves import from the moved files
- Dynamic imports (`import()`) and lazy-loaded components
- Story files (`.stories.tsx`), test files (`.test.tsx`, `.spec.tsx`) — update these too
- CSS/SCSS `@import` or `@use` statements if styles moved with their components

---

## Phase 5 — Validate No Functional Changes

### Checklist

1. **Grep for broken imports**: Search for any import path that references an old location. There should be zero results.
2. **Check for TypeScript errors**: If the project uses TypeScript, run `tsc --noEmit`. Zero new errors means the refactor is clean.
3. **Check that component APIs are unchanged**: Spot-check 3–5 moved components. Confirm their props interface, default exports, and named exports are identical to before the move.
4. **Verify theme values are identical**: Spot-check 3–5 theme values. Confirm the extracted values exactly match what was in the original source.
5. **Confirm folder structure matches target**: List the new directory tree and verify `components/`, `modules/`, and `theme/` exist at the correct level.
6. **Report the results**: Summarize what was moved, what imports were updated, and confirm all checks passed. If any check failed, describe the issue and fix it.

---

## Guardrails

These are absolute — do not cross them:

- **Do not modify component logic** — no changes to JSX, hooks, event handlers, or prop types.
- **Do not rename components or their exports** — if it was `export default Button`, it stays `export default Button`.
- **Do not merge or split components** — each component stays as one file (or the same co-located file set).
- **Do not add new functionality** — no new props, hooks, or state.
- **Do not change CSS class names or style values** — only move theme values to the theme folder; don't alter them.
- **Do not touch files unrelated to the reorganization**.

---

## Output Summary

After completing the refactor, provide:

1. **Files moved**: A list of every file relocated, with old path → new path.
2. **Imports updated**: Count of import statements changed, and in which files.
3. **Theme files created**: List the new theme files and what they contain.
4. **Validation results**: Results from Phase 5 checks.
5. **Remaining manual steps** (if any): e.g., "Run `npm run build` to confirm no bundler errors."

---

## 🟢 EHB-SPECIFIC REFACTOR PATTERNS (NEW · added 2026-05-13)

When refactoring an EHB project, also apply these patterns:

### EHB Component Mapping (Universal Library)

When detecting common components in EHB project, match them to the locked component library from `ehb-uiux-auto-designer` Rule 2:

| Common Component Detected | EHB Universal Name | Move to |
|---------------------------|-------------------|---------|
| Button/CTAButton | Button (Rule 2) | `components/common/Button/` |
| Card/Box | Card (Rule 2) | `components/common/Card/` |
| Modal/Dialog | Modal (Rule 2) | `components/common/Modal/` |
| Trust score chip | STLChip (Rule 2 + 10-color palette) | `components/common/STLChip/` |
| Service/Industry tile | ServiceTile / IndustryCard | `components/common/ServiceTile/` |
| KYC verification badge | PSSBadge | `components/common/PSSBadge/` |
| Skill certification badge | CRBBadge | `components/common/CRBBadge/` |
| Wallet/balance display | WalletCard (3-bucket) | `components/common/WalletCard/` |
| AI chat widget | AiWidget (floating · 56px→360x480) | `components/common/AiWidget/` |
| Loading spinner | LoadingSkeleton | `components/common/LoadingSkeleton/` |
| Empty state | EmptyState | `components/common/EmptyState/` |

### EHB Module Mapping

Detect feature folders matching EHB department patterns:

| Detected Module | EHB Department | Coordinate with |
|-----------------|----------------|-----------------|
| auth/login/signup | PSS (Personal Security Score) | ehb-pss-auto-architect |
| verification/kyc | PSS L3+ flows | ehb-pss-auto-architect |
| skills/exams | CRB (Capability & Refill) | ehb-crb-auto-architect |
| jobs/hiring | JPS (Jobs & Skills) | ehb-jps-auto-architect |
| complaints/disputes | DMO (Governance) | ehb-dmo-auto-architect |
| wallet/payments | Wallet | ehb-wallet-auto-architect |
| franchise/onboarding | Franchise | ehb-franchise-system-architect |
| ai/marketplace | AI Marketplace | ehb-ai-marketplace-auto-architect |
| dashboard/home | Home Dashboard | ehb-home-dashboard-auto-architect |
| admin/officer | Admin Panel | ehb-admin-panel-auto-architect |

### EHB Theme Extraction (CRITICAL)

EHB uses 3 LOCKED themes (per `ehb-uiux-auto-designer` Rule 1+7):

```
src/theme/
├── ms-fluent.ts          ← Theme A · Public (home/marketing/landing)
│                         #FAFAFA bg · #FFFFFF cards · #534AB7 purple primary
├── ios-diamond.ts        ← Theme B · Franchise dashboards
│                         3-layer plastic · gloss + shimmer + depth
├── dark-glass.ts         ← Theme C · Internal/admin/officer
│                         #0C0E1A bg · #13162A cards · #7B6EF6 purple
├── brand-colors.ts       ← LOCKED 4 colors
│                         Red #E53935 · Blue #29ABE2 · Green #22B14C · Orange #F59E0B
├── stl-palette.ts        ← LOCKED 10-color STL palette (L1-L10)
├── industry-accents.ts   ← LOCKED 38-industry accent colors
└── index.ts              ← unified theme export
```

**Critical:** Don't merge themes or change brand colors during refactor — these are LOCKED by founder. If found anywhere, extract as-is.

### AI-Awareness Refactor Step

When moving common components, check each for AI integration opportunity:

```typescript
// Before refactor (no AI awareness)
function ProductCard({ product }) {
  return <div>{product.title}</div>;
}

// After EHB refactor (AI hook added · optional · respects founder lock)
function ProductCard({ product, aiSuggestions = false }) {
  return (
    <div>
      {product.title}
      {aiSuggestions && (
        <AiSuggestionChip 
          module="business-advisor" 
          context={product.id}
        />
      )}
    </div>
  );
}
```

Note: This is OPTIONAL during refactor. The refactor must NOT change logic — just propose the AI hook in the migration plan for founder review.

---

## 🟢 EHB COORDINATION WITH OTHER SKILLS (NEW · added 2026-05-13)

| EHB Skill | When refactor pairs with it |
|-----------|----------------------------|
| ehb-uiux-auto-designer | Validates component library matches Rule 2 (13 universal components) |
| ehb-home-dashboard-auto-architect | Validates universal layout (Rule 1 positions) preserved |
| ehb-admin-panel-auto-architect | Validates Dark Glass theme separation |
| ehb-content-simplifier | Validates multilingual labels separated from components |
| ehb-ai-marketplace-auto-architect | Suggests where AI hooks should be added |
| ehb-master-orchestrator | Coordinates full refactor with EHB compliance |
| backend-developer (Nabeel) | Frontend refactor aligns with backend API structure |
| frontend-designer (Nabeel) | Refactor preserves frontend-designer conventions |

---

## CHANGELOG

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| **v2.0** | 2026-05-13 | Nabeel (original) + Claude pair with Muhammad Rafi (polish) | Added EHB integration callout · AI integration notice (founder lock) · EHB-specific refactor patterns (component mapping · module mapping · 3-theme extraction · AI-awareness step) · pair-with declarations for 8 skills · date stamps · changelog. ALL original v1.0 Nabeel content preserved. |
| v1.0 | (original) | Nabeel | Initial creation. 5-phase refactor (Codebase · Common · Separation · Theme · Imports · Validate). Pure structural — no logic changes. Guardrails locked. |

---

*frontend-refactor skill · v2.0 · 2026-05-13*
*Storage: nabeel-skills-polished/ in EHB project backup*
*Pair: frontend-designer + 10 EHB auto-architects*
