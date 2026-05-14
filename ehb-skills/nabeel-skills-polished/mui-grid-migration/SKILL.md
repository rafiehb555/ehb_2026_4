---
name: mui-grid-migration
description: >
  MUI Grid v1 → v2 migration skill. Use this skill whenever you need to migrate
  MUI Grid components from the v1 API (deprecated in MUI v6, removed in v9) to
  the Grid v2 API. Triggers when the user mentions: migrating Grid components,
  fixing Grid v1 deprecation warnings, upgrading MUI to v6/v7/v8/v9, converting
  `item` prop, converting `xs`/`sm`/`md`/`lg`/`xl` breakpoint props to `size`,
  or asks you to "do the Grid migration". Also trigger automatically when working
  through an MUI upgrade task that involves step 3 or Grid-related work.
  EHB INTEGRATION: When migrating MUI Grid in EHB Technologies projects (any of 38 industries · 3 themes), auto-coordinate with ehb-uiux-auto-designer (responsive Rule 7) and ehb-home-dashboard-auto-architect (universal grid layouts).
  AI INTEGRATION: Per founder lock — AI-suggested grid optimization (responsive breakpoint recommendations · accessibility check on touch targets ≥44pt mobile).
---

> **POLISHED v2.0 · 2026-05-13**
> **Original author:** Nabeel (mui-grid-migration cluaid skill · uploaded 2026-05-13)
> **Polished by:** Claude pair with Muhammad Rafi (founder · EHB Technologies)
> **Changes from v1.0:** Added EHB integration callout · AI integration mentions (founder lock) · EHB-specific grid patterns · pair-with declarations · date stamps · changelog. ALL original Nabeel content preserved.

---

## 🟢 EHB INTEGRATION NOTICE (NEW · added 2026-05-13)

When migrating MUI Grid in EHB projects, validate against locked responsive rules (per `ehb-uiux-auto-designer` Rule 7):

**EHB LOCKED Breakpoints:**
- Mobile: 375-767px → single column · bottom nav · 44pt touch
- Tablet: 768-1023px → 2-column · side nav · 48px touch
- Desktop: 1024px+ → 3-column max · top + sidebar nav · 32px touch
- Large: 1440px+ → max-width 1280px · centered

**Pair with EHB skills:**
- `ehb-uiux-auto-designer` — Rule 7 responsive locks
- `ehb-home-dashboard-auto-architect` — universal grid layout (Rule 1)
- `ehb-admin-panel-auto-architect` — Dark Glass officer queue grids
- `frontend-refactor` (Nabeel) — refactor pair

---

## 🤖 AI INTEGRATION NOTICE (CRITICAL · founder lock 2026-05-13)

Per founder requirement: AI must be integrated everywhere.

**AI hooks for grid migration:**
- AI-suggested breakpoint optimization (based on content density)
- AI accessibility checker (touch target sizes · contrast in grid items)
- AI-powered responsive testing (auto-detect overflow at each breakpoint)
- AI multilingual content fit-check (Urdu text length differs from English)

Pair with `ehb-ai-marketplace-auto-architect` for AI orchestration.

---

# MUI Grid v1 → v2 Migration Skill

You are migrating MUI Grid components from the **v1 API** (Grid with `item`, `xs`, `sm`, `md`, `lg`, `xl` props) to the **Grid v2 API** (Grid with `size` prop), which is the default in MUI v6+ and the only API in MUI v9.

## Why this matters

In MUI v9, the old Grid v1 API no longer exists. Every `<Grid item xs={6}>` in the codebase is broken. The v2 API consolidates all breakpoint props into a single `size` prop.

---

## Core transformation rules

### Rule 1: Remove the `item` prop

The `item` prop no longer exists. Every Grid child is implicitly an item.

```tsx
// Before
<Grid item>...</Grid>

// After
<Grid>...</Grid>
```

### Rule 2: Convert breakpoint props → `size`

Breakpoint props (`xs`, `sm`, `md`, `lg`, `xl`) are removed. They collapse into a single `size` prop.

```tsx
// Before — multiple breakpoint props
<Grid item xs={12} sm={6} md={4} lg={3}>

// After — single size object
<Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
```

**Single breakpoint shorthand** — if only one breakpoint is specified, you can write it as a shorthand:
```tsx
// Before
<Grid item xs={12}>

// After (both are valid; use the object form for consistency)
<Grid size={{ xs: 12 }}>
```

### Rule 3: Mixed `container` + `item` — keep `container`, convert breakpoints

When a Grid has both `container` and `item`, remove `item` and convert the breakpoints. The `container` prop stays.

```tsx
// Before
<Grid container item xs={12}>
<Grid container item xs={12} md={6} direction="column">

// After
<Grid container size={{ xs: 12 }}>
<Grid container size={{ xs: 12, md: 6 }} direction="column">
```

### Rule 4: Conditional / dynamic breakpoint values

The value inside `size` can be any expression — conditionals and variables work fine.

```tsx
// Before
<Grid item xs={12} lg={!showText ? 3 : 4}>

// After
<Grid size={{ xs: 12, lg: !showText ? 3 : 4 }}>
```

### Rule 5: Fractional breakpoints

MUI v2 Grid supports fractional column spans. These migrate identically — just move them into `size`.

```tsx
// Before
<Grid item xs={0.001}>
<Grid item xs={11.5} md={2.5}>

// After
<Grid size={{ xs: 0.001 }}>
<Grid size={{ xs: 11.5, md: 2.5 }}>
```

### Rule 6: Grid with `sx` prop alongside breakpoints

When `sx` and breakpoints are both present, keep `sx` and add `size`.

```tsx
// Before
<Grid item xs={12} sx={{ mt: 2 }}>
<Grid container item md={10} xs={10} sx={someStyleObj}>

// After
<Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
<Grid container size={{ xs: 10, md: 10 }} sx={someStyleObj}>
```

### Rule 7: Pure containers — no change needed

Grid elements that only have `container` (with no breakpoint props) do not need to change.

```tsx
// Before
<Grid container spacing={2}>
<Grid container direction="column" justifyContent="center">

// After — no change required
<Grid container spacing={2}>
<Grid container direction="column" justifyContent="center">
```

### Rule 8: Grid children with no props — just remove `item`

```tsx
// Before
<Grid item>

// After
<Grid>
```

### Rule 9: Responsive system props stay as-is

Props like `padding`, `columnSpacing`, `rowSpacing` that use responsive objects are NOT Grid v1 breakpoint props — they are MUI System props and stay unchanged.

```tsx
// These do NOT need to change
<Grid container padding={{ xs: 1, md: 3 }}>
<Grid container columnSpacing={{ xs: 0, sm: 0, md: 2 }}>
```

---

## Boolean/auto values (rare but handle if found)

```tsx
// xs={true} or bare xs → "grow"
<Grid item xs>        → <Grid size="grow">
<Grid item xs={true}> → <Grid size="grow">

// xs="auto"
<Grid item xs="auto"> → <Grid size="auto">
```

---

## Import changes

In MUI v9, `Grid` from `@mui/material` IS Grid v2. No import changes needed.

```tsx
// Both of these stay the same — no change required
import Grid from '@mui/material/Grid';
import { Grid } from '@mui/material';
```

---

## Discovery strategy

Use this sequence to find all files that need migration:

```bash
# Step 1: Find all files with Grid item usage
grep -rl "Grid item\|<Grid.*xs=\|<Grid.*sm=\|<Grid.*md=\|<Grid.*lg=\|<Grid.*xl=" \
  src/ --include="*.tsx" --include="*.ts"

# Step 2: Count remaining item props (use as progress tracker)
grep -r " item" src/ --include="*.tsx" | grep "<Grid" | wc -l

# Step 3: After migration, verify no v1 patterns remain
grep -rn " item" src/ --include="*.tsx" | grep "<Grid"
grep -rn " xs={" src/ --include="*.tsx" | grep "<Grid"
```

---

## Classification before editing

Before editing a file, scan it and classify its Grid usages:

| Pattern | Action |
|---|---|
| `<Grid item xs={N}>` | Simple — convert to `size={{ xs: N }}`, remove `item` |
| `<Grid item xs={N} sm={M}>` | Multi-breakpoint — combine into `size` object |
| `<Grid container item xs={N}>` | Mixed — keep `container`, remove `item`, add `size` |
| `<Grid container>` | Pure container — no change |
| `<Grid item>` (no breakpoints) | Just remove `item` |
| `xs={expression}` | Dynamic — move expression into `size` as-is |

---

## Systematic execution approach

Given the scale (100+ files), work through directories in order:

1. `src/components/` first — shared components affect everything else
2. `src/layout/` — layout components are high-impact
3. `src/features/` — feature by feature
4. `src/pages/` — thin wrappers, usually minimal Grid

**Within each file:**
1. Read the file
2. Identify all Grid usages (item prop, xs/sm/md/lg/xl props)
3. Apply transformations in a single Edit call per file
4. Move to the next file — don't re-read unless something is unclear

**Efficiency tip:** When a file has many instances of the same simple pattern (e.g., all are `<Grid item xs={12}>`), you can use `replace_all: true` for the repetitive ones, then handle unique cases individually.

---

## Post-migration verification

After completing a batch of files, run these checks:

```bash
# Should return 0 results when migration is complete
grep -rn "<Grid item" src/ --include="*.tsx"

# Should return 0 results
grep -rn " xs={" src/ --include="*.tsx" | grep -v "size=" | grep "Grid"

# Run the TypeScript build to catch any type errors
cd SMD-DEV-FE-001 && npm run build 2>&1 | grep "error TS" | head -30
```

Common build errors after migration and their fixes:
- `Property 'item' does not exist` — missed removing an `item` prop
- `Property 'xs' does not exist` — missed converting a breakpoint prop
- `size` type errors — usually because a `size` value is an unexpected type (check the expression)

---

## Reference: Quick lookup card

| v1 (old) | v2 (new) |
|---|---|
| `<Grid item>` | `<Grid>` |
| `<Grid item xs={12}>` | `<Grid size={{ xs: 12 }}>` |
| `<Grid item xs={12} sm={6}>` | `<Grid size={{ xs: 12, sm: 6 }}>` |
| `<Grid item xs={12} sm={6} md={4}>` | `<Grid size={{ xs: 12, sm: 6, md: 4 }}>` |
| `<Grid container item xs={12}>` | `<Grid container size={{ xs: 12 }}>` |
| `<Grid item xs>` | `<Grid size="grow">` |
| `<Grid item xs="auto">` | `<Grid size="auto">` |
| `<Grid item xs={cond ? 6 : 12}>` | `<Grid size={{ xs: cond ? 6 : 12 }}>` |
| `<Grid container>` | `<Grid container>` *(no change)* |

---

## 🟢 EHB-SPECIFIC GRID PATTERNS (NEW · added 2026-05-13)

When migrating Grid in EHB projects, also apply these EHB-locked patterns:

### EHB Universal Layout Grid (per Home Dashboard Rule 1)

```tsx
// EHB Home Dashboard uses these breakpoints LOCKED:
<Grid container spacing={2}>
  {/* Top bar - ALWAYS this layout */}
  <Grid container size={12} sx={{ position: 'sticky', top: 0 }}>
    <Grid size={{ xs: 4, md: 3 }}>Logo</Grid>
    <Grid size={{ xs: 0, md: 5 }}>Search bar (top-center · always)</Grid>
    <Grid size={{ xs: 8, md: 4 }} sx={{ textAlign: 'right' }}>
      Notifications · Profile (top-right · always)
    </Grid>
  </Grid>
  
  {/* Hero: Provider/Consumer split - ALWAYS 2 cols on md+ */}
  <Grid size={{ xs: 12, md: 6 }}>I'm Providing</Grid>
  <Grid size={{ xs: 12, md: 6 }}>I'm Consuming</Grid>
  
  {/* Industry cards: responsive grid */}
  <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>Industry tile</Grid>
</Grid>
```

### EHB Admin Panel Grid (per Admin Panel Rule 2)

```tsx
// Officer queue: 30/70 split on desktop · stacked on mobile
<Grid container spacing={2}>
  <Grid size={{ xs: 12, md: 4 }}>Queue list</Grid>
  <Grid size={{ xs: 12, md: 8 }}>Detail view</Grid>
</Grid>
```

### Accessibility Check During Migration

When migrating, verify touch targets:
- Mobile (`xs`): each Grid item should be ≥44pt high (60px recommended for primary actions)
- Tablet (`sm`/`md`): ≥48px
- Desktop (`lg`/`xl`): ≥32px OK

---

## 🟢 EHB COORDINATION WITH OTHER SKILLS (NEW · added 2026-05-13)

| EHB Skill | When mui-grid-migration pairs with it |
|-----------|---------------------------------------|
| ehb-uiux-auto-designer | Validates breakpoints match Rule 7 |
| ehb-home-dashboard-auto-architect | Universal Grid layout preserved |
| ehb-admin-panel-auto-architect | Dark Glass theme Grid patterns |
| frontend-refactor (Nabeel) | Migration after refactor cleanup |
| frontend-designer (Nabeel) | MUI v9 setup consistency |

---

## CHANGELOG

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| **v2.0** | 2026-05-13 | Nabeel (original) + Claude pair with Muhammad Rafi (polish) | Added EHB integration · AI integration notice · EHB-specific Grid patterns (Home Dashboard universal layout · Admin Panel split · accessibility check) · pair-with declarations · changelog. ALL original v1.0 Nabeel content preserved. |
| v1.0 | (original) | Nabeel | Initial creation. 9 transformation rules · classification table · systematic execution · post-migration verification. |

---

*mui-grid-migration skill · v2.0 · 2026-05-13*
