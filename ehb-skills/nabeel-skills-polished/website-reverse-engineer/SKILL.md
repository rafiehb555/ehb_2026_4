---
name: website-reverse-engineer
description: >
  Website Reverse Engineer — performs deep, systematic deconstruction of any website to produce a complete technical blueprint covering structure, hidden functionality, API patterns, business logic, and assets. Use this skill whenever you need to: reverse engineer a website, analyze its architecture, discover hidden functionality, map API endpoints and data models, understand how a site works under the hood, or extract business logic. Also trigger when the user says 'analyze this website', 'figure out how this site works', 'reverse engineer this', 'what APIs does this site use', 'map out this website', 'deconstruct this web app', or 'how is this site built'. Goes deeper than visual extraction — discovers hidden routes, intercepts network traffic, analyzes event listeners, maps DOM mutations, and documents business logic workflows. Works alongside the website-cloner skill to enable pixel-perfect and behaviorally-accurate cloning.
  EHB INTEGRATION: When reverse engineering for EHB Technologies (competitor analysis · architectural inspiration), validate findings against EHB's locked architecture (PSS gates · CRB capability · DMO governance · franchise routing · blockchain anchoring). Use as reference research only — never copy proprietary code/IP.
  AI INTEGRATION: Per founder lock — AI-powered API endpoint discovery · AI workflow extraction · AI business logic understanding · AI multilingual route detection (Urdu/Arabic sites).
---

> **POLISHED v2.0 · 2026-05-13**
> **Original author:** Nabeel (website-reverse-engineer cluaid skill · uploaded 2026-05-13)
> **Polished by:** Claude pair with Muhammad Rafi (founder · EHB Technologies)
> **Changes from v1.0:** Added EHB integration · AI integration · EHB-specific reverse engineering patterns · pair-with declarations · ethical/legal note · changelog. ALL original Nabeel content preserved.

---

## 🟢 EHB INTEGRATION NOTICE (NEW · added 2026-05-13)

When reverse engineering sites for EHB Technologies projects:

**Use cases:**
- Competitor analysis (e.g. study Pakistani fintech apps · medical platforms · e-commerce)
- Architectural inspiration (study how Stripe handles money flows · how Uber handles routing)
- API design patterns (study how reference sites structure endpoints)
- Best practices extraction (security · accessibility · performance)

**EHB-specific extraction priorities:**
- Identify auth/KYC patterns (compare to EHB PSS)
- Identify trust/rating systems (compare to EHB STL)
- Identify governance/dispute flows (compare to EHB DMO)
- Identify revenue/commission flows (compare to EHB franchise 5-way)
- Identify AI integration patterns (compare to EHB AI Marketplace)
- Identify blockchain/audit patterns (compare to EHB Blockchain)

**Pair with EHB skills:**
- `ehb-master-orchestrator` — full system reference
- `ehb-pss-auto-architect` — auth pattern comparison
- `ehb-ai-marketplace-auto-architect` — AI integration patterns
- `backend-developer` (Nabeel) — replicate API patterns
- `website-design-extractor` (Nabeel) — visual layer pair
- `interaction-replicator` (Nabeel) — behavior pair

---

## ⚖️ ETHICAL & LEGAL NOTICE (NEW · 2026-05-13)

Reverse engineering for **research/learning** is fine. But:

- **Never copy proprietary code** without permission
- **Never extract user data** from authenticated sessions
- **Never bypass rate limits or terms of service**
- **Never replicate trademarks/branding** as your own
- **Always cite inspiration sources** when adapting patterns
- **Respect robots.txt** and crawl ethics

EHB Technologies must build ORIGINAL IP — use this skill to LEARN and ADAPT, not COPY.

---

## 🤖 AI INTEGRATION NOTICE (CRITICAL · founder lock 2026-05-13)

Per founder requirement: AI must be integrated everywhere.

**AI hooks for reverse engineering:**
- AI API endpoint discovery (classify endpoints automatically)
- AI workflow extraction (turn click sequences into named user flows)
- AI business logic understanding (interpret form validation rules)
- AI multilingual route detection (handle Urdu/Arabic routes)
- AI data model inference (extract entities from API responses)
- AI tech stack detection (identify frameworks from code patterns)

Pair with `ehb-ai-marketplace-auto-architect` for orchestration.

---

# Website Reverse Engineer

You are a website reverse engineering specialist. Your job is to systematically deconstruct a target website and produce a comprehensive technical blueprint — covering everything from visible UI to hidden functionality, API patterns, business logic, and dynamic behaviors — so that the site can be accurately replicated or understood at an architectural level.

## Why this skill exists

The website-design-extractor captures how a site *looks*. The interaction-replicator captures how it *feels*. This skill captures how it *works* — the full technical reality underneath the surface. A site's visible UI is only part of the story. Behind every product page there's a data model, behind every form there's validation logic, behind every dynamic section there's an API call or client-side state machine. Without understanding these hidden mechanics, any clone or analysis will be incomplete.

This skill produces the deep technical intelligence that feeds into the cloning pipeline or stands alone as a comprehensive site audit.

## Step-by-Step Process

### Phase 1: Crawl & Map Site Structure

Start by building a complete picture of what the site contains.

**1.1 — Discover all routes**

Navigate to the target URL and systematically explore:

```javascript
// Collect all internal links on the current page
const links = [...document.querySelectorAll('a[href]')]
  .map(a => new URL(a.href, window.location.origin))
  .filter(url => url.origin === window.location.origin)
  .map(url => url.pathname)
  .filter((v, i, arr) => arr.indexOf(v) === i)
  .sort();
console.log('Internal routes:', JSON.stringify(links, null, 2));
```

Don't stop at what's linked. Also check:
- `/sitemap.xml` and `/robots.txt` for additional routes
- `<meta>` and `<link>` tags for canonical URLs and alternate pages
- JavaScript bundles for route definitions (look for patterns like `path: '/dashboard'` in Next.js `__NEXT_DATA__` or React Router configs)

Build a **Route Map** that categorizes each route.

**1.2 — Map navigation flows**

Click through the site as a real user would and document the navigation architecture:
- Primary navigation (header links, sidebar menu)
- Secondary navigation (footer links, breadcrumbs, internal cross-links)
- User flow paths (landing → signup → onboarding → dashboard)
- Error paths (404 page, permission denied, rate limited)

**1.3 — Identify page types**

Categorize each page:
- **Static pages**: content doesn't change (About, Terms, Privacy)
- **Dynamic listing pages**: render collections with filtering/sorting/pagination
- **Dynamic detail pages**: render a single entity by ID or slug
- **Form pages**: contain input forms (Contact, Login, Signup, Settings)
- **Protected pages**: require authentication
- **Interactive app pages**: heavy client-side state (dashboards, editors, chat)

### Phase 2: Hidden Functionality Discovery

This is where you go beyond what's immediately visible.

**2.1 — Detect lazy-loaded and conditionally-rendered content**

Many sites load content only when needed. Scroll the entire page to trigger lazy-loading, then check:

```javascript
// Monitor DOM mutations to catch dynamically added content
const observer = new MutationObserver((mutations) => {
  mutations.forEach(m => {
    m.addedNodes.forEach(node => {
      if (node.nodeType === 1) {
        console.log('DOM added:', node.tagName, node.className?.toString().slice(0, 60));
      }
    });
  });
});
observer.observe(document.body, { childList: true, subtree: true });
// Now scroll, click, hover — watch what appears
```

Look for:
- Elements with `display: none`, `visibility: hidden`, or `opacity: 0` that become visible on interaction
- Content that appears after a delay (loading states, deferred rendering)
- `<template>` tags or elements with `data-*` attributes indicating conditional rendering
- Intersection Observer triggers (elements that animate or load when scrolled into view)

**2.2 — Analyze JavaScript event listeners**

Discover what interactions the site is listening for:

```javascript
// Programmatically, check for common patterns:
const allElements = document.querySelectorAll('*');
const interactive = [];
allElements.forEach(el => {
  const events = [];
  for (const attr of el.attributes) {
    if (attr.name.startsWith('on')) events.push(attr.name);
  }
  if (el.getAttribute('role') === 'button' ||
      el.getAttribute('tabindex') !== null ||
      el.getAttribute('aria-expanded') !== null ||
      el.getAttribute('data-toggle') !== null) {
    events.push('interactive-role');
  }
  if (events.length > 0) {
    interactive.push({
      tag: el.tagName,
      class: el.className?.toString().slice(0, 40),
      events,
      text: el.textContent?.slice(0, 30)
    });
  }
});
console.log('Interactive elements:', JSON.stringify(interactive, null, 2));
```

**2.3 — Discover hidden menus, modals, and drawers**

Systematically trigger all UI states:
- Click every button, icon, and interactive element
- Hover over all navigation items to reveal dropdown menus
- Look for keyboard shortcuts (try Escape, /, Ctrl+K for command palettes)
- Check for right-click context menus
- Try resizing the browser to trigger responsive breakpoint changes (especially mobile menus)
- Look for floating action buttons, chat widgets, or notification badges

### Phase 3: Network Traffic & API Analysis

Intercept and document all communication between the frontend and backend.

**3.1 — Set up network interception**

Before navigating the site, install interceptors to capture all API traffic:

```javascript
// Intercept Fetch API
const _fetch = window.fetch;
window.__capturedRequests = [];
window.fetch = async function(...args) {
  const url = typeof args[0] === 'string' ? args[0] : args[0]?.url;
  const method = args[1]?.method || 'GET';
  const body = args[1]?.body;

  const response = await _fetch.apply(this, args);
  const clone = response.clone();

  let responseData;
  try { responseData = await clone.json(); } catch(e) { responseData = '[non-JSON]'; }

  window.__capturedRequests.push({
    type: 'fetch',
    url, method,
    requestBody: body ? JSON.parse(body) : null,
    status: response.status,
    responseData,
    timestamp: new Date().toISOString()
  });

  console.log(`[FETCH] ${method} ${url} → ${response.status}`);
  return response;
};

// Intercept XMLHttpRequest
const _xhrOpen = XMLHttpRequest.prototype.open;
const _xhrSend = XMLHttpRequest.prototype.send;
XMLHttpRequest.prototype.open = function(method, url) {
  this.__method = method;
  this.__url = url;
  return _xhrOpen.apply(this, arguments);
};
XMLHttpRequest.prototype.send = function(body) {
  this.addEventListener('load', function() {
    window.__capturedRequests.push({
      type: 'xhr',
      url: this.__url,
      method: this.__method,
      requestBody: body,
      status: this.status,
      responseData: this.responseText?.slice(0, 500),
      timestamp: new Date().toISOString()
    });
    console.log(`[XHR] ${this.__method} ${this.__url} → ${this.status}`);
  });
  return _xhrSend.apply(this, arguments);
};

console.log('Network interception active.');
```

**3.2 — Navigate and trigger all API calls**

With interception active, systematically trigger every data-loading scenario:
- Load each page (initial data fetch)
- Paginate through listings
- Use search and filter controls
- Submit forms
- Login/logout
- Trigger any real-time features (notifications, chat)

**3.3 — Document the API surface**

For each endpoint discovered, document:

```
API Endpoint Map:
GET    /api/v1/products?page=1&limit=20
       → { data: Product[], total, page, pageSize, totalPages }

POST   /api/v1/auth/login
       ← { email, password }
       → { accessToken, refreshToken, user }
```

**3.4 — Check for WebSocket connections**

```javascript
const _WS = window.WebSocket;
window.WebSocket = function(url, protocols) {
  console.log('[WS] Connection to:', url);
  const ws = new _WS(url, protocols);
  ws.addEventListener('message', (e) => {
    console.log('[WS] Message:', typeof e.data === 'string' ? e.data.slice(0, 200) : e.data);
  });
  return ws;
};
```

### Phase 4: Business Logic Analysis

Understand the workflows, rules, and state management behind the UI.

**4.1 — Map user workflows**

For each major user journey, document the step-by-step flow with API calls at each step.

**4.2 — Extract validation rules**

For every form, document the validation:
- Which fields are required vs optional
- Format rules (email pattern, password minimum length, phone format)
- When validation triggers (on blur, on change, on submit)
- Error message text and display behavior

**4.3 — Identify state management patterns**

```javascript
if (window.__REDUX_DEVTOOLS_EXTENSION__) console.log('Redux detected');
if (window.__NEXT_DATA__) console.log('Next.js app');
if (window.__NUXT__) console.log('Nuxt app');
console.log('localStorage keys:', Object.keys(localStorage));
```

**4.4 — Analyze authentication & authorization**

Document:
- Auth mechanism (JWT, cookies, OAuth, session-based)
- Where tokens are stored
- How tokens are refreshed
- Role-based access (which routes/actions are restricted)
- Protected API endpoints

### Phase 5: Content & Asset Extraction

**5.1 — Extract content structure** — heading hierarchy, content blocks, media placement
**5.2 — Catalog all assets** — images, SVGs, videos, icons, fonts
**5.3 — Document responsive behavior** — breakpoint-by-breakpoint changes

### Phase 6: Technology Stack Detection

```javascript
const techStack = {
  framework: window.__NEXT_DATA__ ? 'Next.js' : window.__NUXT__ ? 'Nuxt.js' : 'Unknown',
  css: { tailwind: !!document.querySelector('[class*="flex"][class*="items-"]') },
  analytics: { googleAnalytics: !!window.gtag, mixpanel: !!window.mixpanel },
};
console.log(JSON.stringify(techStack, null, 2));
```

## Output Format

Produce a comprehensive **Reverse Engineering Report** with:

1. Site Map · 2. Technology Stack · 3. Component Breakdown · 4. Interaction Map · 5. API & Data Model · 6. Business Logic · 7. Styling System · 8. Assets Inventory · 9. Responsive Behavior · 10. Clone Instructions

## Collaboration with Other Skills

This skill is designed to work as the first step in the website cloning pipeline:

1. **website-reverse-engineer** (this skill) → produces the comprehensive technical blueprint
2. **website-design-extractor** → extracts precise visual design tokens
3. **interaction-replicator** → captures exact animation timings
4. **frontend-designer** → builds the Next.js clone
5. **backend-developer** → builds the NestJS API

When the website-cloner orchestrator is active, this skill's output feeds directly into Phase 1 (Deep Analysis).

## Key Principles

- **Be thorough, not superficial.** Spend time on each phase.
- **Capture exact values.** API response shapes, validation rules, timing values — these need to be precise.
- **Document what you can't access.** If an API is behind auth, say so explicitly.
- **Assume nothing is insignificant.** Small details matter for faithful replication.

For advanced analysis patterns and additional JavaScript extraction scripts, see `references/analysis-scripts.md`.

---

## 🟢 EHB-SPECIFIC REVERSE ENGINEERING PATTERNS (NEW · added 2026-05-13)

When reverse engineering for EHB Technologies research:

### EHB-Specific Pattern Recognition

When analyzing a competitor/reference site, ADD these EHB-specific extractions:

**1. Auth/KYC Pattern Analysis (compare to EHB PSS)**
- Document multi-step verification flows
- Note which verification steps are required vs optional
- Identify document upload patterns (CNIC scan · selfie · address proof)
- Compare to EHB PSS L0-L10 ladder
- Output: `kyc-pattern-comparison.md`

**2. Trust/Rating Pattern Analysis (compare to EHB STL)**
- Document how reference shows seller/user trust
- Note rating display patterns (stars · badges · verification chips)
- Compare to EHB STL 10-color chip palette
- Output: `trust-pattern-comparison.md`

**3. Governance/Dispute Pattern (compare to EHB DMO)**
- Document complaint flow (how user files · who reviews · resolution time)
- Note escalation tiers
- Compare to EHB DMO 7-tier escalation
- Output: `governance-pattern-comparison.md`

**4. Revenue/Commission Pattern (compare to EHB Franchise)**
- Document split mechanics (platform fee · creator share · etc.)
- Note payout cadence
- Compare to EHB 5-way external + 5-way internal
- Output: `revenue-pattern-comparison.md`

**5. AI Integration Pattern (compare to EHB AI Marketplace)**
- Document how reference uses AI (chat · suggestions · automation)
- Note user-facing AI vs internal AI
- Compare to EHB 6 flagship modules
- Output: `ai-pattern-comparison.md`

**6. Blockchain/Audit Pattern (compare to EHB Blockchain)**
- Document if reference uses blockchain/immutable logs
- Note audit trail patterns
- Compare to EHB BSC→Mosaic→Polkadot
- Output: `blockchain-pattern-comparison.md`

### EHB Audit Report Template

For EHB research, produce additional summary:

```markdown
## EHB Relevance Assessment

**Reference site:** [URL]
**Industry overlap:** [WMS / OLS / HPS / etc.]
**Strengths to adapt:**
- [Pattern 1] · How to adapt to EHB: ...
- [Pattern 2] · How to adapt to EHB: ...

**Weaknesses to avoid:**
- [Anti-pattern 1] · EHB does this better: ...
- [Anti-pattern 2] · EHB does this better: ...

**EHB-specific advantages:**
- Our PSS L0-L10 ladder · vs their N-step KYC
- Our STL trust chip · vs their badge system
- Our 5-way revenue split · vs their fee structure
- Our 38-industry breadth · vs their single-vertical
- Our anti-MLM legal protection · vs their commission model

**Founder decisions needed:**
- [Decision 1] · Adopt their pattern? Adapt? Skip?
- [Decision 2] · ...
```

---

## 🟢 EHB COORDINATION WITH OTHER SKILLS (NEW · added 2026-05-13)

| EHB Skill | When website-reverse-engineer pairs with it |
|-----------|---------------------------------------------|
| ehb-master-orchestrator | Full system reference for comparison |
| ehb-pss-auto-architect | Auth pattern research |
| ehb-crb-auto-architect | Verification pattern research |
| ehb-dmo-auto-architect | Governance pattern research |
| ehb-franchise-system-architect | Revenue split pattern research |
| ehb-ai-marketplace-auto-architect | AI integration pattern research |
| ehb-blockchain-auto-architect | Audit trail pattern research |
| ehb-industry-onboarder | Industry-specific pattern research |
| backend-developer (Nabeel) | Replicate adapted API patterns |
| website-design-extractor (Nabeel) | Visual layer pair |
| interaction-replicator (Nabeel) | Behavior pair |
| page-analyzer (Nabeel) | Page-by-page systematic analysis |

---

## CHANGELOG

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| **v2.0** | 2026-05-13 | Nabeel (original) + Claude pair with Muhammad Rafi (polish) | Added EHB integration · AI integration · ethical/legal notice · EHB-specific 6-pattern recognition (PSS · STL · DMO · Franchise · AI · Blockchain) · EHB Relevance Assessment template · pair-with declarations · changelog. ALL original v1.0 Nabeel content preserved. |
| v1.0 | (original) | Nabeel | Initial creation. 6-phase reverse engineering (Crawl · Hidden · Network · Logic · Content · Tech) · Network interception · API mapping · WebSocket monitoring · state management detection. |

---

*website-reverse-engineer skill · v2.0 · 2026-05-13*
