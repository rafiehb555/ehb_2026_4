---
name: reztro-design-system
description: Reztro restaurant dashboard design system — defines the exact visual language (colors, typography, spacing, components, layouts) for every UI built for the Reztro product. ALWAYS read this skill BEFORE writing any UI code, designing any screen, building any component, refactoring any frontend, or making any styling decisions for the Reztro project. Triggers on ANY mention of: dashboard UI, admin panel, building a screen, "design this page", "create a UI", "build a component", "style this", "make it look like Reztro", restyling existing screens, applying the design system, frontend work, React/Next.js components for Reztro, MUI styling, or any visual design task. This skill is the single source of truth — never invent colors, spacing, or components from scratch when this skill is available. If you're about to write `className=` or `sx=` or any CSS for Reztro, you MUST consult this skill first. EHB INTEGRATION NOTE: This skill is REZTRO-SPECIFIC (restaurant dashboard product). It is NOT for EHB Technologies projects. For EHB UI work, use ehb-uiux-auto-designer instead (with 3 EHB themes: MS Fluent · iOS Diamond · Dark Glass). Keep this skill loaded only when working on Reztro product. AI INTEGRATION: Per founder lock — AI-powered restaurant design recommendations · AI menu photography processing · AI accessibility check on Reztro screens.
---

> **POLISHED v2.0 · 2026-05-13**
> **Original author:** Nabeel (reztro-design-system cluaid skill · uploaded 2026-05-13)
> **Polished by:** Claude pair with Muhammad Rafi (founder)
> **Changes from v1.0:** Added scope clarification (REZTRO-only, not EHB) · AI integration mentions · changelog. ALL original Nabeel content preserved.

---

## ⚠️ SCOPE NOTICE — IMPORTANT DISTINCTION (NEW · 2026-05-13)

**This skill is for the REZTRO product (restaurant management dashboard), NOT for EHB Technologies.**

If working on **EHB Technologies** (Education · Health · Business super-app · 38 industries), use these EHB skills instead:
- `ehb-uiux-auto-designer` — 3 EHB themes (MS Fluent · iOS Diamond · Dark Glass)
- `ehb-home-dashboard-auto-architect` — universal layout for EHB
- `ehb-admin-panel-auto-architect` — Dark Glass theme for EHB internal panels

If working on **Reztro** (restaurant dashboard) — continue using this skill (Reztro design system).

**Why separate?** EHB has its own LOCKED design system (3 themes, brand gradient #E53935→#29ABE2, STL palette, etc.). Mixing Reztro tokens (orange #F97316) with EHB tokens would break EHB's brand identity. Keep them isolated.

---

## 🤖 AI INTEGRATION NOTICE (CRITICAL · founder lock 2026-05-13)

Per founder requirement: AI must be integrated everywhere — even in Reztro design system.

**AI hooks for Reztro UI:**
- AI-powered menu photography processing (auto-crop · auto-enhance for food photos)
- AI restaurant theme recommendations (per cuisine type · seasonal)
- AI accessibility check (WCAG AAA on Reztro screens)
- AI color contrast optimizer (warm tones · cream + orange harmony)
- AI menu translation (multilingual restaurant menus)

For Reztro: pair with any AI service for restaurant-specific intelligence.

---

# Reztro Design System

Reztro is a warm, food-friendly restaurant management dashboard. The aesthetic is **soft, airy, and appetizing** — cream backgrounds, vivid orange accents, generous whitespace, rounded corners, and real food photography. Every UI you build must feel like it belongs in this product.

**Read this entire file before writing any UI code. Do not skim.**

---

## 1. Design Tokens

### Colors

Use these exact values. Never invent new ones. If you need a shade not listed, derive it by adjusting opacity of an existing token rather than picking a new hex.

```
/* Backgrounds */
--bg-app:           #FDF6F0   /* main canvas — warm cream */
--bg-surface:       #FFFFFF   /* cards, modals, content surfaces */
--bg-subtle:        #FAF3EC   /* hover states, secondary surfaces */

/* Brand — Orange */
--orange-500:       #F97316   /* primary brand, CTAs, active nav, key numbers */
--orange-400:       #FB923C   /* hover state on primary */
--orange-100:       #FFEDD5   /* "On Process" pill bg, icon tile bg */
--orange-50:        #FFF7ED   /* softest tint, subtle highlights */

/* Neutrals */
--text-primary:     #1A1A1A   /* headings, primary text, "Cancelled" pill */
--text-secondary:   #6B7280   /* labels, captions, inactive nav */
--text-tertiary:    #9CA3AF   /* placeholder, disabled */
--border-subtle:    #F1E9E0   /* card borders, table dividers */
--border-default:   #E5E0D8   /* input borders */

/* Status */
--status-success-bg:    #F97316   /* "Completed" — solid orange */
--status-success-text:  #FFFFFF
--status-pending-bg:    #FFEDD5   /* "On Process" — peach */
--status-pending-text:  #C2410C
--status-error-bg:      #1A1A1A   /* "Cancelled" — solid black */
--status-error-text:    #FFFFFF

/* Chart colors (in priority order) */
--chart-1: #F97316   /* primary segment */
--chart-2: #FFEDD5   /* secondary segment */
--chart-3: #1A1A1A   /* tertiary / contrast segment */
--chart-4: #FED7AA   /* quaternary */
```

### Typography

Font family: **Inter** (or system sans-serif fallback). Never use serif or display fonts.

```
/* Sizes */
--text-xs:    12px   /* timestamps, micro-labels */
--text-sm:    14px   /* body, table cells, secondary info */
--text-base:  16px   /* default body */
--text-lg:    18px   /* card titles, item names */
--text-xl:    20px   /* section headings */
--text-2xl:   24px   /* page titles */
--text-3xl:   28px   /* large stat numbers */
--text-4xl:   32px   /* hero numbers ($184,839) */

/* Weights */
--weight-regular:  400   /* body, labels */
--weight-medium:   500   /* table headers, nav items */
--weight-semibold: 600   /* card titles, emphasized text */
--weight-bold:     700   /* page titles, big numbers */
```

**Hierarchy rule:** Numbers and headings are always **bold**. Labels and captions are always **regular weight + secondary color**. There is a strong size contrast between a stat's label (small, gray) and its number (large, black).

### Spacing

Use a 4px base scale. Stick to these values:

```
--space-1:  4px
--space-2:  8px
--space-3:  12px
--space-4:  16px   /* default card padding inner gap */
--space-5:  20px
--space-6:  24px   /* card padding */
--space-8:  32px   /* section gaps */
--space-10: 40px
--space-12: 48px   /* page padding */
```

### Border Radius

```
--radius-sm:   8px    /* small chips, icon tiles */
--radius-md:   12px   /* buttons, inputs, status pills */
--radius-lg:   16px   /* cards (DEFAULT for cards) */
--radius-xl:   20px   /* large promo cards */
--radius-full: 9999px /* pills, avatars, fully rounded buttons */
```

### Shadows

Shadows are **almost flat** — barely perceptible. Never use heavy drop shadows.

```
--shadow-card:  0 1px 2px rgba(26, 26, 26, 0.04)
--shadow-hover: 0 4px 12px rgba(249, 115, 22, 0.08)
--shadow-modal: 0 8px 24px rgba(26, 26, 26, 0.08)
```

---

## 2. Layout Architecture

Every full-page screen follows this structure:

```
┌─────────────────────────────────────────────────────────────┐
│ SIDEBAR │              TOP BAR                              │
│  240px  ├───────────────────────────────────────────────────┤
│  fixed  │                                                   │
│         │              MAIN CONTENT AREA                    │
│  Logo   │              padding: 32px 40px                   │
│  Nav    │              gap between sections: 24px           │
│         │                                                   │
│  Promo  │                                                   │
│  CTA    │                                                   │
└─────────┴───────────────────────────────────────────────────┘
```

### Sidebar (240px fixed width)

- Background: `--bg-app` (cream, same as canvas — sidebar blends in)
- Logo at top with brand name (28px circular orange logo + bold black wordmark)
- Nav items: 44px tall, 16px horizontal padding, 12px radius
  - **Active state:** `--orange-100` background, `--orange-500` text + icon, semibold
  - **Inactive state:** transparent background, `--text-secondary` text + icon, medium weight
  - **Hover state:** `--bg-subtle` background
- Bottom: illustrated promo card with "Upgrade Now" orange button
- Nav badges (e.g. "5" on Messages): small orange circle, white text, 12px

### Top Bar (~80px tall)

- Background: `--bg-app` (no border, blends with canvas)
- Left: page title (28px bold) + breadcrumb below (14px secondary)
- Center: search input — full white bg, rounded-full, search icon left, ~400px wide
- Right cluster: notification bell + settings gear (each 44px circular white button) + user profile (avatar + name + role)

### Main Content

- Background: `--bg-app`
- Padding: 32px 40px
- Section gap: 24px vertical
- Cards: white bg, 16px radius, 24px internal padding, almost-flat shadow

---

## 3. Component Library

### Stat Card (KPI tile)

```
┌─────────────────────────────────┐
│ [icon]   Total Orders           │
│ tile     48,652       ↗ 1.58%   │
└─────────────────────────────────┘
```

- White bg, 16px radius, 24px padding
- Icon tile: 48px square, `--orange-100` bg, 12px radius, `--orange-500` icon
- Label: 14px, `--text-secondary`, regular
- Number: 28px, `--text-primary`, bold
- Trend indicator: 12px, green for up / red for down, with arrow

### Data Card (chart container)

- White bg, 16px radius, 24px padding
- Header row: title (18px semibold) on left, filter dropdown (e.g. "This Week") on right
- Dropdown: small text + chevron, no border, just text styling
- Chart area below with generous padding

### Table

- White bg card wrapping table, 16px radius
- Header row: 14px medium, `--text-secondary`, sortable columns show ↕ icon
- Body rows: 14px regular, `--text-primary`, 64px row height
- Dividers: 1px `--border-subtle` between rows only (no vertical lines)
- Money values: `--orange-500`, semibold
- Image thumbnails in rows: 40px square, 8px radius
- Status pills inline at row end

### Status Pill

- 24px tall, 12px horizontal padding, 12px radius, 12px text, medium weight
- **Completed:** solid `--orange-500` bg, white text, optional check icon
- **On Process:** `--orange-100` bg, `--text-primary` text, optional dotted-circle icon
- **Cancelled:** solid `--text-primary` bg, white text, optional X icon

### Button

- **Primary:** `--orange-500` bg, white text, 12px radius, 12px vertical / 24px horizontal padding, 14px medium
- **Secondary:** `--orange-100` bg, `--orange-500` text, same dimensions
- **Ghost:** transparent bg, `--text-primary` text, 1px `--border-default` border
- **Hover:** primary darkens to `--orange-400`, secondary slightly deeper peach

### Input / Search

- White bg, 1px `--border-default` border, 12px radius, 44px tall
- 16px horizontal padding
- Icon (if any) left-aligned, 16px gray
- Placeholder: `--text-tertiary`
- Focus state: border becomes `--orange-500`, no heavy shadow

### Tabs (pill-style)

- Container: transparent
- Active tab: solid `--orange-500` bg, white text, 12px radius, 10px vertical / 20px horizontal padding
- Inactive tab: transparent bg, `--text-secondary` text, same dimensions

### Order Card (used on grid views)

- White bg, 16px radius, 20px padding
- Header: date + time on top row (small, gray)
- Customer name (large bold) + status pill on second row
- Order ID in `--orange-500` + order type tag on third row
- Items list with thumbnails (40px square, 8px radius), name + qty, price right-aligned
- Total row: bold label + bold orange amount
- Two buttons at bottom: "See Details" (ghost) + "Pay Bills" (secondary peach)

### Charts

- **Line/area charts:** primary line in `--orange-500`, secondary in `--text-primary`, soft area fill below
- **Bar charts:** rounded tops (4px radius), `--orange-100` for inactive bars, `--orange-500` for active/hovered
- **Donut charts:** `--orange-500` primary segment, `--orange-100` secondary, `--text-primary` for contrast slice
- **Tooltips:** dark `--text-primary` bg, white text, 8px radius, small triangle pointer
- Grid lines: very faint `--border-subtle`, dashed
- Axis labels: 12px `--text-secondary`

### Avatar

- Circular (border-radius: full)
- Sizes: 32px (table rows), 40px (top bar), 48px (profile cards)
- Optional small status dot bottom-right

---

## 4. Visual Personality Rules

These are non-negotiable feel-of-the-product rules:

1. **Warm, not cold.** Always use the cream `--bg-app` for canvas. Never pure white or gray backgrounds at the page level.
2. **Rounded, not sharp.** Default to 16px radius for cards, 12px for interactive elements, full radius for pills. Sharp corners (0–4px) are forbidden except for hairline dividers.
3. **Airy, not dense.** Use 24px+ padding inside cards. Use 24px gaps between sections. If something feels cramped, add more space.
4. **Photography over icons for food.** Real food photos in rounded thumbnails wherever menu items, dishes, or orders appear. Never use food emoji or generic icons in place of dish imagery.
5. **Orange is the hero.** Use it for: active states, CTAs, money values, primary chart segments, brand accents. Never use orange for body text or large surface fills.
6. **Black is for emphasis only.** Reserve `--text-primary` for headings, numbers, and the "Cancelled" status. Body text leans on `--text-secondary` more than you'd expect.
7. **Almost-flat shadows.** Cards barely lift off the page. If a shadow is visible from across the room, it's too heavy.
8. **Numbers are big.** Stat numbers, totals, and key metrics get the largest type sizes on a screen. Lean into the size contrast between label (small gray) and value (large black or orange).

---

## 5. Common Mistakes to Avoid

❌ Pure white page background → ✅ Use `--bg-app` cream
❌ Hard drop shadows on cards → ✅ Use `--shadow-card` (barely visible)
❌ Sharp 4px or 0px corners → ✅ Use 12px or 16px radius minimum
❌ Gray status pills → ✅ Status pills are orange / peach / black, never gray
❌ Generic Material UI defaults → ✅ Override with the tokens above
❌ Multiple shades of orange invented on the fly → ✅ Use only the four orange tokens
❌ Cramped 8px padding inside cards → ✅ 24px padding minimum
❌ Borders everywhere → ✅ Use shadows + whitespace to separate, borders only as table row dividers
❌ Bold text in body paragraphs → ✅ Bold is reserved for headings, numbers, and emphasis
❌ Icon-only food representation → ✅ Real food photography in rounded thumbnails

---

## 6. Workflow When Building or Updating UI

When the user asks for UI work on Reztro, follow this exact sequence:

1. **Read this entire SKILL.md first.** Do not skip to coding.
2. **Identify which components from Section 3 apply** to the screen being built. List them mentally before writing any code.
3. **Start from the layout architecture** in Section 2 — sidebar + top bar + main content area, in that order.
4. **Apply tokens directly** — every color, spacing, and radius value in your code must trace back to a token in Section 1. If you find yourself typing a hex value not in this file, stop and re-check.
5. **Cross-check against the personality rules** in Section 4 before declaring the work done. If the result feels cold, sharp, dense, or generic, it's wrong.
6. **For redesigns of existing screens:** keep the user's existing component structure and data flow, only swap the visual layer (colors, spacing, radius, typography, component shapes) to match this system. Don't re-architect.

---

## 7. Framework-Specific Notes

### Tailwind CSS

Add the tokens to `tailwind.config.js` under `theme.extend.colors`, `borderRadius`, etc., using the exact names from Section 1 (e.g., `bg-app`, `orange-500`, `radius-lg`). Then use utility classes throughout: `bg-bg-app`, `text-orange-500`, `rounded-lg`.

### MUI (sx prop)

Define the palette in your theme file:
```js
palette: {
  primary: { main: '#F97316', light: '#FFEDD5', dark: '#FB923C' },
  background: { default: '#FDF6F0', paper: '#FFFFFF' },
  text: { primary: '#1A1A1A', secondary: '#6B7280' },
}
```
Use `sx={{ bgcolor: 'primary.light', borderRadius: 2, p: 3 }}` style throughout. Never hardcode hex values inside sx props — always go through the theme.

### Plain CSS / styled-components

Define all tokens as CSS custom properties in `:root` and reference with `var(--token-name)` everywhere. No magic numbers.

---

## Final Reminder

This skill exists because the Reztro product has a specific, deliberate aesthetic that must remain consistent across every screen. When in doubt, **err toward the warm/soft/orange/rounded direction**, never toward the generic SaaS-dashboard direction. If a design choice would look at home in a generic admin template, it's wrong for Reztro.

---

## 🟢 REZTRO vs EHB QUICK COMPARISON (NEW · 2026-05-13)

| Aspect | Reztro (this skill) | EHB Technologies (use ehb-uiux-auto-designer) |
|--------|---------------------|----------------------------------------------|
| Product | Restaurant management dashboard | 38-industry super-app |
| Bg color | Cream `#FDF6F0` | MS Fluent `#FAFAFA` · Dark Glass `#0C0E1A` |
| Brand color | Orange `#F97316` | Red `#E53935` · Blue `#29ABE2` · Green `#22B14C` · Orange `#F59E0B` |
| Personality | Warm · food-friendly · airy | Premium · trust-first · accessibility-first |
| Themes | Single Reztro theme | 3 themes (MS Fluent · iOS Diamond · Dark Glass) |
| Typography | Inter | SF Pro Display + Inter + DM Sans |
| Component library | Reztro components | 13 universal EHB components |
| Card radius | 16px | 12px |
| Multilingual | English | Roman Urdu + English + regional (Phase 2) |

**Critical:** Don't mix these two design systems. Use the right skill for the right product.

---

## CHANGELOG

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| **v2.0** | 2026-05-13 | Nabeel (original) + Claude pair with Muhammad Rafi (polish) | Added scope clarification (Reztro-only · NOT EHB) · AI integration mentions · Reztro vs EHB comparison table · changelog. ALL original v1.0 Reztro design system content preserved. |
| v1.0 | (original) | Nabeel | Initial creation. Reztro restaurant dashboard design tokens · layout · components · personality rules · framework notes. |

---

*reztro-design-system skill · v2.0 · 2026-05-13*
*Use for: Reztro restaurant dashboard product*
*Do NOT use for: EHB Technologies (use ehb-uiux-auto-designer instead)*
