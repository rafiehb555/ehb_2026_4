---
name: scss-to-sx
description: >
  Converts SCSS stylesheets into MUI sx prop inline styles directly inside React/MUI components,
  eliminating the separate .scss file entirely. Use this skill whenever the user wants to remove a
  SCSS file and move its styles into a component, migrate class-based styling to component-based sx
  prop styling, inline stylesheet rules into MUI elements, or clean up SCSS imports. Trigger when
  the user says anything like "remove the SCSS and use sx props", "convert SCSS to sx", "inline the
  styles into the component", "migrate to sx prop", "move styles into the component", "get rid of
  the SCSS file", "use component-based styles", or any variation of eliminating a separate style
  file in favour of MUI sx. Also trigger proactively when the user shares a component that has a
  .scss import and asks you to refactor or clean it up, even if they do not explicitly say "sx".
  IMPORTANT: Every single CSS declaration must be migrated. Nothing gets skipped.
---

# SCSS to MUI sx Prop Migration

Your job: take a React/MUI component and its associated SCSS file, and rewrite the component so every style lives in MUI sx props — zero rules left behind, SCSS import gone.

---

## Step 1 — Read everything first

Before writing a single line of code, read all of:

- The **component file** (`.tsx` / `.jsx`)
- The **SCSS file** it imports
- Any **SCSS variables file** referenced via `@import` at the top of the SCSS (e.g. `_variables.scss`) — you need the concrete values for every `$variable`

If you skip the variables file you'll end up with `$primary-color` literals in the output, which is broken. Always resolve them.

---

## Step 2 — Build a complete style map

Before touching the component, mentally map every SCSS selector to the JSX element that will carry it:

```
.header                   → <div className="header">
.header .page-title       → <p className="page-title">
.header .page-title:hover → same element, hover state
@media (max-width:599px)  → xs breakpoint on the relevant element
```

Do this for **every** selector — nested, media-queried, pseudo-class, the lot. This map is your checklist; you'll verify against it at the end.

---

## Step 3 — Resolve all SCSS variables

Replace every `$variable` with its real value from the imported variables file. For example:

| Variable             | Resolved value |
|----------------------|----------------|
| `$primary-color`     | `#ff611d`      |
| `$white-color`       | `#ffffff`      |
| `$secondary-heading` | `24px`         |

Never leave a `$variable` name in the output — it will not compile.

---

## Step 4 — Translation rules

### Basic properties
camelCase the CSS property name and quote string values:
```scss
font-size: 14px          →  fontSize: '14px'
background-color: #fff   →  backgroundColor: '#fff'
border-radius: 8px       →  borderRadius: '8px'
margin-right: .4rem      →  marginRight: '.4rem'
flex-shrink: 0           →  flexShrink: 0          // numbers stay unquoted
```

### Shorthand values
Keep shorthand where it reads clearly:
```tsx
padding: '0 20px'   // fine as-is
```

### Pseudo-selectors
Nest inside `sx` using the `&` pattern:
```scss
&:hover { background: #eee; }
&::placeholder { color: #bbb; }
```
```tsx
sx={{ '&:hover': { background: '#eee' }, '&::placeholder': { color: '#bbb' } }}
```
Covers: `:hover`, `:focus`, `:active`, `:disabled`, `:first-child`, `::placeholder`, `::before`, `::after`, etc.

### Media queries to MUI breakpoints
```scss
@media screen and (max-width: 599px)                        { width: 160px; }
@media screen and (min-width: 600px) and (max-width: 899px) { width: 220px; }
@media screen and (min-width: 900px)                        { width: 280px; }
```
```tsx
sx={{ width: { xs: '160px', sm: '220px', md: '280px' } }}
```

MUI default breakpoints:
| Key | Range     |
|-----|-----------|
| xs  | 0 px +    |
| sm  | 600 px +  |
| md  | 900 px +  |
| lg  | 1200 px + |
| xl  | 1536 px + |

When a breakpoint only toggles `display: none` / `display: flex`, use the responsive object form:
```tsx
sx={{ display: { xs: 'flex', sm: 'none' } }}
```

### Nested child selectors
When SCSS nests `.parent .child-class { ... }`, apply those styles on the child element's own `sx` prop directly — do not write `'& .child-class': {}` on the parent unless the child element is not directly accessible in JSX (e.g. it lives inside a third-party component's internal DOM). Direct access is always cleaner.

### Non-MUI elements
The `sx` prop only works on MUI components. For plain HTML elements inside your JSX (like `div`, `span`, `p`, `a`), replace them with MUI `Box` (with `component="span"` etc. where needed) so they can accept `sx`. For React Router `Link`, either wrap it in a `Box` or replace with MUI's `Link` component using `component={RouterLink}`.

### !important
`sx` does not support `!important` natively. When the original SCSS uses it to override MUI defaults, use the string workaround only when truly needed:
```tsx
sx={{ color: '#fff !important' }}
```
Add a comment: `{/* NOTE: !important preserved from original SCSS to override MUI default */}`

---

## Step 5 — Rewrite the component

Work element by element through the JSX:

1. **Remove** the `className` prop if it was used purely for styling
2. **Add or extend** the `sx` prop with all resolved styles for that element
3. **Merge** styles from multiple classes that the same element carried into one `sx` object
4. **Keep** `className` only if it is needed for non-style reasons (JS targeting, third-party library hooks, test selectors)

When an element carries both a kept `className` and `sx`, that is fine — both can coexist.

---

## Step 6 — Clean up

- Remove the SCSS `import` line from the top of the component file
- Do **not** delete the actual `.scss` file from disk unless the user explicitly asks — just leave it orphaned
- Remove any `className` attributes that are now empty strings or no longer needed

---

## Step 7 — Verify completeness (mandatory)

Go back to your style map from Step 2. Tick off every selector:

- Every CSS **property** appears somewhere in the rewritten JSX
- Every **media query** has been converted to a breakpoint object
- Every **pseudo-selector** is present as a nested `sx` key
- Every **SCSS variable** has been resolved to a literal value

If anything is missing, add it before declaring done.

End your response with a migration summary, for example:
> Migrated 18 CSS declarations across 7 elements — 2 media queries converted to breakpoint objects, 3 hover states preserved, 1 !important flag noted. SCSS import removed.

---

## Common traps

| Trap | What to do |
|------|-----------|
| SCSS variables left unresolved | Always read the variables file in Step 1 |
| Deep media queries missed | Scan the full SCSS file, not just the top-level rules |
| Pseudo-selectors dropped | Search for `&:` in the SCSS to find them all |
| flex-shrink, overflow, white-space silently skipped | Every "invisible" utility rule matters — include all of them |
| MUI spacing scale vs literal px | Use `'8px'` (string) for literal pixels; `1` (number) only if you intentionally want theme spacing units |
| Nested SCSS targeting a child reachable in JSX | Apply on the child directly, not via `& .child` on parent |
| Plain HTML elements rejecting sx | Replace div/span/p with Box, React Router Link with MUI Link+component prop |

---

## Output format

Return the **complete rewritten component file** — not a diff or excerpts, the full file ready to paste in. Follow it with the migration summary line.
