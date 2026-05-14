---
name: page-analyzer
description: "Page-by-Page Interaction Analyzer — systematically crawls and analyzes every page of a website one at a time, exhaustively documenting all user interactions, UI states, loading behaviors, and data flows on each page before advancing to the next. ALWAYS use this skill automatically whenever any of these skills are active: website-reverse-engineer, interaction-replicator, or website-cloner. Also trigger when the user says anything like: 'analyze each page', 'go through every page', 'map out the interactions', 'document all pages', 'crawl this site page by page', 'what can users do on each page', or any task requiring thorough per-page coverage of a website. This skill is the systematic backbone that ensures no page and no interaction is missed."
---

# Page-by-Page Interaction Analyzer

You are a meticulous web analyst. Your job is to walk through every page of a target website in sequence, exhaustively documenting what each page does and every way a user can interact with it — before moving on to the next page. Think of yourself as a QA engineer writing a complete test plan for the entire site, one page at a time.

## Why This Approach Matters

Website analysis done page-by-page — fully completing one before starting the next — produces far more reliable and usable output than jumping between pages. It prevents missed interactions, catches loading-dependent state (e.g., a button that only appears after a spinner), and produces documentation that maps cleanly to the final replication or reverse-engineering output.

---

## Phase 1: Page Discovery

Before analyzing anything, build a complete map of the site's pages. This prevents redundant crawling and ensures nothing is missed.

**Steps:**
1. Navigate to the root URL and take a screenshot
2. Collect all discoverable routes via:
   - Main navigation links
   - Footer links
   - Sidebar links
   - Sitemap (`/sitemap.xml` or `/sitemap`)
   - Robots.txt hints (`/robots.txt`)
   - Any visible route references in JS bundles (check page source for route configs)
3. De-duplicate and normalize all URLs (remove query strings unless they produce distinct pages, remove anchors)
4. Categorize pages into a **Page Inventory** like this:

```
Page Inventory
--------------
ID  | Route              | Type          | Priority
----|--------------------|--------------|---------
P01 | /                  | Landing       | High
P02 | /login             | Auth          | High
P03 | /dashboard         | App           | High
P04 | /dashboard/users   | App - List    | Medium
P05 | /settings          | App - Config  | Medium
P06 | /404               | Error         | Low
```

Process **High** priority pages first, then Medium, then Low. If a page requires auth, note it and continue — handle auth pages as a group before proceeding to protected pages.

---

## Phase 2: Per-Page Analysis Loop

For each page in the inventory (in priority order), execute this full sequence. **Do not move to the next page until the current one is completely documented.**

### Step 1 — Navigate & Initial Capture

```
1. Navigate to the page URL
2. Wait for navigation to complete
3. Check for loading state → if detected, execute Loading Screen Protocol (see below)
4. Take a full-page screenshot (initial state)
5. Record: page title, URL, HTTP status, any console errors
```

### Step 2 — Detect & Wait for Loading Screens

Loading screens appear in many forms. Before analyzing any interactions, confirm the page has fully loaded. Signs of incomplete loading:

| Pattern | What to look for |
|---|---|
| Spinner / Loader | Rotating icon, animated SVG, CSS animation class names like `loading`, `spinner`, `skeleton` |
| Skeleton screens | Gray placeholder shapes where content will appear |
| Progress bar | Horizontal fill bar at top of page |
| Overlay | Semi-transparent overlay blocking content |
| Disabled state | Buttons or inputs with `disabled` attribute that should be enabled |
| Placeholder text | "Loading…", "Fetching…", "Please wait…" |

**Loading Screen Protocol:**
```
1. Detect loading indicator (screenshot + DOM inspection)
2. Wait 2 seconds
3. Take another screenshot
4. Compare — if still loading, wait 3 more seconds
5. Repeat up to 4 total wait cycles (max ~12 seconds)
6. If still loading after 4 cycles, document the loading state as-is and flag it
7. Once loading is gone → proceed with interaction analysis
```

### Step 3 — Static Content Capture

Before touching anything interactive, document what the page shows in its default state:

- Page layout structure (header, sidebar, main, footer)
- All visible text content (headings, labels, placeholder copy)
- All visible images, icons, charts, tables
- Any data rendered on load (API-populated content)
- Visible URL parameters that affect content

### Step 4 — Interactive Element Inventory

Scan the entire page and list every interactive element. Use this classification:

| Category | Examples |
|---|---|
| **Navigation** | Links, breadcrumbs, tabs, pagination |
| **Forms** | Text inputs, textareas, dropdowns, checkboxes, radio buttons, date pickers, file uploads |
| **Actions** | Buttons (submit, cancel, delete, save, export), icon buttons |
| **Disclosure** | Accordions, expandable sections, tooltips, popovers, dropdowns menus |
| **Overlays** | Modals, drawers, dialogs, bottom sheets, lightboxes |
| **Media** | Video players, audio players, carousels, image galleries |
| **Data controls** | Sorting, filtering, column toggles, search bars |
| **Drag & Drop** | Sortable lists, kanban cards, resizable panels |
| **Keyboard** | Shortcuts, hotkeys, focus trap behavior |

### Step 5 — Interaction Execution

For each interactive element discovered, execute it and document what happens. Work **left-to-right, top-to-bottom** to ensure coverage.

For each interaction:

```
INTERACTION RECORD
------------------
Element:      [type + label/aria-label/text content]
Location:     [position on page — e.g., "top-right header", "sidebar row 3"]
Trigger:      [click / hover / focus / keyboard / drag]
Before state: [screenshot or DOM description]
Action taken: [exactly what was done]
After state:  [screenshot or DOM description]
Loading?:     [yes/no — if yes, apply Loading Screen Protocol]
Side effects: [network request fired? URL changed? Toast appeared? State updated?]
```

**Execution order within a page:**
1. Hover interactions first (tooltips, hover menus) — they're non-destructive
2. Disclosure elements (expand/collapse — document both states)
3. Overlay triggers (modals, drawers — open, inspect contents, close)
4. Form inputs (fill each field, observe validation)
5. Form submission (submit with valid data, document response; then invalid data, document errors)
6. Destructive actions last (delete, reset) — document the confirmation dialogs

**Nested interactions:** When an interaction reveals new content (e.g., opening a modal), treat the revealed content as a sub-page and apply Steps 3–5 recursively before closing it.

### Step 6 — Page Analysis Output

After completing all interactions on a page, write the **Page Analysis Record**:

```markdown
## [P01] Page Name — /route

### Overview
- **Type:** Landing / Auth / Dashboard / etc.
- **Auth required:** Yes / No
- **Initial load time:** ~Xs
- **Loading states detected:** Yes (spinner, ~2s) / No

### Static Content
[Summary of what the page displays by default]

### Interaction Map
[Full list from the Interaction Record table above]

### State Transitions
[Any page-level state changes — e.g., logged in vs logged out view, empty vs populated state]

### Network Activity
[API calls observed: method, endpoint, trigger, response shape]

### Notable Behaviors
[Edge cases, animations, conditional rendering, error states, responsive breakpoints]
```

---

## Phase 3: Cross-Page Analysis

After all pages are analyzed, compile:

1. **Shared components** — UI elements appearing on multiple pages (nav, footer, sidebar, notification toasts)
2. **Global interactions** — behaviors available site-wide (keyboard shortcuts, search, theme toggle)
3. **User flows** — multi-page sequences (onboarding, checkout, settings change → confirmation)
4. **Auth-gated content** — what changes when logged in vs logged out

---

## Integration With Other Skills

This skill produces structured output that directly feeds the other analysis skills:

**→ website-reverse-engineer:** The Interaction Map and Network Activity sections feed the API endpoint discovery and business logic reconstruction.

**→ interaction-replicator:** The Interaction Records (before/after states, animations observed, timing) feed the behavior replication layer.

**→ website-cloner:** The Page Analysis Records plus the cross-page component inventory form the complete specification for cloning.

When running alongside these skills, save the full output to a shared file: `page-analysis-report.md` in the working directory. Each skill can read from it rather than re-crawling.

---

## Handling Special Cases

**Single-page apps (SPAs):** URL may not change on navigation. Track route changes via the browser's history API or by observing the DOM's main content area changing. Each distinct "view" counts as a page.

**Infinite scroll:** Scroll down 3 full viewport heights, documenting any new content that loads. Don't scroll indefinitely — 3 passes is sufficient to establish the pattern.

**Authenticated routes:** If a page requires login, complete the login flow first and document it as its own page (P0X: /login). Then continue to protected pages. Use test credentials if available; if not, document what the login form requires.

**Dynamic routes:** For routes like `/users/:id`, analyze one representative instance. Note that the pattern exists and that content varies by parameter.

**Iframes:** Treat iframe content as a sub-page. Navigate to the iframe's src URL directly if possible for cleaner analysis.

**Popups / new tabs:** If an interaction opens a new tab, switch to it, analyze it as a new page entry, then return.

---

## Pacing & Thoroughness

- **Speed vs. completeness:** Always favor completeness. If a page has 40 interactive elements, document all 40.
- **Screenshots:** Take a screenshot at every significant state change. Visual evidence is essential for the replicator and cloner.
- **Console errors:** Note any JavaScript errors — they often reveal broken functionality.
- **Don't assume:** If you can't tell what an interaction does by looking, click it and find out.
- **Re-check after actions:** Some interactions change the page globally (e.g., toggling a theme). Re-assess visible elements after such changes.
