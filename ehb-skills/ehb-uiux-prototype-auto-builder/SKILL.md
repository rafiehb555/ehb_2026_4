---
name: ehb-uiux-prototype-auto-builder
description: "EHB UI/UX Prototype Auto-Builder (v2.0 · Founder Auto-Mode) — Whenever ANY EHB UI/UX work happens (prototype · screen · page · button · card · component · user flow · user story · dashboard · admin panel · department UI · industry UI · franchise UI · mockup · wireframe · home page), this skill auto-builds and maintains the living EHB-UIUX-PROTOTYPE.html. FOUNDER AUTO-MODE: a non-technical founder gives simple Roman Urdu commands (home page banao · agla page banao · ye button kaam kare · sab complete karo · premium banao · [department] ka UI banao) and the skill auto-runs the ENTIRE 13-step pipeline with zero technical input needed. AUTO-RULES: (1) prototype NEVER hides — re-display every time · (2) missing button/card data auto-completed by agent · (3) ALWAYS follow existing project UI/UX docs first, then fill gaps · (4) 3 themes locked (MS Fluent/iOS Diamond/Dark Glass) · (5) founder locks (profile top-right · AI float bottom-right · logo top-left · accessibility-first · AI mandatory) · (6) every element gets 4 layers (UI + flow + story + integration) · (7) status auto-upgrades empty→partial · (8) premium production-quality bar · (9) data-driven EHB_DATA structure · (10) bilingual Urdu+English + accessibility · (11) cross-integration mapping shown + admin panel built in parallel. Triggers on Roman Urdu (prototype banao · screen banao · UI banao · home page banao · agla page · button per kaam · card banao · flow banao · design karo · premium banao · sab complete karo) and English (UI/UX · prototype · screen · mockup · wireframe · dashboard · home page · button · card · component). Pair with frontend-designer · ehb-uiux-auto-designer · ehb-home-dashboard-auto-architect · ehb-admin-panel-auto-architect."
version: 2.0.0
last_updated: 2026-05-13
founder: Muhammad Rafi
ehb_integration: required
ai_integration: required
pair_with: ["frontend-designer", "ehb-uiux-auto-designer", "ehb-home-dashboard-auto-architect", "ehb-admin-panel-auto-architect", "ehb-master-orchestrator-full-system-auto-skill-v20"]
---

# EHB UI/UX Prototype Auto-Builder (v2.0 · Founder Auto-Mode)

## FOUNDER AUTO-MODE — for the non-technical founder

The founder (Muhammad Rafi) is **non-technical**. He should NEVER need to:
- Write code · know file paths · understand `EHB_DATA` · use technical terms
- Specify themes · structures · or "how" — only "what" in plain Roman Urdu

He gives a **simple command** — the skill does **everything else automatically**.

### Founder Command Dictionary (simple Roman Urdu → full auto-execution)

| Founder Says (Roman Urdu / English) | Skill Auto-Does (the founder sees only the result) |
|---|---|
| "home page banao" / "make the home page" | Reads existing design → builds the EHB home page with all 4 layers + admin panel + cross-integration → premium theme → updates HTML + doc → re-displays prototype |
| "agla page banao" / "next page" | Auto-detects the next logical screen/flow → builds it fully → re-displays |
| "ye button kaam kare" / "make this button work" | Finds the button → auto-generates its destination + data → wires it → re-displays |
| "is card ka data daalo" / "fill this card" | Auto-generates EHB-accurate data for the card → re-displays |
| "[department] ka UI banao" (e.g. "PSS ka UI banao") | Builds that department's full UI + flow + stories + integration + admin panel → re-displays |
| "[industry] ka page banao" (e.g. "HPS ka page banao") | Builds that industry's full page (all 4 layers + admin) → re-displays |
| "premium banao" / "make it premium" | Applies premium polish + correct theme + animations to the current screen → re-displays |
| "sab complete karo" / "complete everything" | Walks every empty/partial section → auto-fills all → re-displays the whole prototype |
| "theme dikhao" / "show themes" | Re-displays current screen in all 3 themes so founder can compare |
| "ye file add karo" / "add this file" | Registers a project file the founder dropped in D:\ehb_2026_4\ → links it into the right page |
| "kya baqi hai" / "what's left" | Scans the prototype → reports (in simple Roman Urdu) what's still empty/partial |

### What the Founder NEVER Has To Do (skill handles all of it)
- ❌ Never writes code
- ❌ Never opens or edits the HTML file manually
- ❌ Never knows file paths or `EHB_DATA` structure
- ❌ Never picks a theme (skill picks correct one by audience)
- ❌ Never writes user stories, flows, or integration maps (skill auto-writes)
- ❌ Never builds the admin panel separately (skill builds it in parallel)
- ❌ Never has to say "also do X and Y" — the 13-step pipeline is automatic

### What Auto-Happens On EVERY Founder Command (the guarantee)
1. ✅ Existing project design read first (Rule 3)
2. ✅ Missing data auto-generated, EHB-accurate (Rule 2)
3. ✅ All 4 layers built: UI + flow + story + integration (Rule 6)
4. ✅ Admin panel section built in parallel (Rule 11)
5. ✅ Cross-integration map completed — all connections (Rule 11)
6. ✅ Correct theme + premium polish applied (Rules 4, 8)
7. ✅ HTML file updated (EHB_DATA only — structure safe) (Rule 9)
8. ✅ Companion flow document updated
9. ✅ Prototype re-displayed inline — never hidden (Rule 1)
10. ✅ Status auto-upgraded — nothing left empty (Rules 2, 7)

### Founder Feedback Format (what the founder sees after each command)
The skill always reports back in **simple Roman Urdu**, not technical jargon:
```
✅ [Cheez] ban gaya.
   - Kya bana: [plain description]
   - Kahan dekh saktay hain: [inline prototype + file link]
   - Agla suggested kaam: [one simple next step]
```

### The Founder's Promise (locked)
> "Main non-technical hun. Main sirf bataunga kya chahiye — skill khud sab kuch bana de.
> Code · file · theme · structure — kuch mujhe nahi seekhna. Sirf result dekhna hai."

This skill honors that promise on EVERY command.

---

# THE FULL SKILL (technical layer — runs automatically under Founder Auto-Mode)

This skill builds and continuously maintains the **living EHB UI/UX prototype** —
the single HTML file `EHB-UIUX-PROTOTYPE.html` plus its companion flow documents.

It exists because the founder (Muhammad Rafi) wants ONE always-visible, always-growing,
premium-quality prototype where every department · industry · franchise tier · user flow ·
screen · button · and card is designed, flow-mapped, story-written, and integration-linked.

**The founder's directive (locked):**
> "UI/UX prototype kabhi hide nahi hona chahiye. Agar kisi button par data nahi bana, agent khud
> bana de. Pehle project ka existing UI/UX follow karo, phir jo missing hai wo apne paas se daalo.
> Har department aur industry ka baqi sab se link dikhao. Admin panel saath-saath banao. Premium
> level ka final prototype banna chahiye."

---

## THE 11 LOCKED RULES

Every time this skill runs, ALL 11 rules apply. No exceptions.

### RULE 1 — Prototype Never Hides
- Every response that touches UI/UX work MUST re-display the prototype (inline widget via show_widget).
- No screen, card, button, section is ever `display:none`. Everything stacked, always visible.
- The inline widget shows the CURRENT focus + its context; the full version always lives in `EHB-UIUX-PROTOTYPE.html`.
- If the inline widget can't hold everything (chat width limit), show the active flow/screen + a navigation strip — never show "nothing".

### RULE 2 — Missing Data Auto-Completed
- If a button, card, screen, or option exists but has no data → the agent generates it AUTOMATICALLY.
- The user never has to ask "fill this in" — the skill fills every gap on its own.
- Every interactive element ends up in a `working` state. Nothing stays `empty`.
- Auto-generated data must be EHB-accurate (pull from EHB knowledge: departments, industries, franchise, PSS/CRB/STL/DMO, etc.).

### RULE 3 — Follow Existing Project Design FIRST
Before generating anything new, the agent reads the existing project UI/UX sources IN THIS ORDER:
1. `ehb-info/15-ui-system/UI-RULES.md` · `UIUX-DESIGN-SYSTEM.md` · `FRANCHISE-VERIFICATION-DASHBOARD.md`
2. `ehb-info/5-specs/DASHBOARD-SCREENS.md` · `USER-PANELS.md`
3. `ehb-info/1-master/UI-UX-COMPLETENESS-AUDIT-2026-05-13.md`
4. `ehb-info/5-specs/MASTER-ADMIN-PANEL-COMPLETE.md`
5. `ehb-info/11-franchise/FRANCHISE-DASHBOARDS-COMPLETE.md`
6. Skills: `frontend-designer` · `ehb-uiux-auto-designer`
7. Existing `EHB-UIUX-PROTOTYPE.html` EHB_DATA object

Whatever design exists THERE is used as-is. ONLY what is genuinely missing gets generated by the agent.
This check runs AUTOMATICALLY on every command — the agent never skips it.

### RULE 4 — 3 Themes Locked (Color + Theme)
| Theme | Used For | Palette |
|---|---|---|
| **MS Fluent** | Public pages (buyer/seller/landing) | Primary `#1A237E` · Secondary `#FFB300` · Success `#2E7D32` · Error `#C62828` · BG `#F5F5F5` · Paper `#FFFFFF` · radius 4-8px |
| **iOS Diamond** | Franchise dashboards | Primary `#007AFF` · Diamond `#FFD700` · Silver `#C0C0C0` · BG `#F2F2F7` · radius 16px · glassmorphism cards |
| **Dark Glass** | Internal (admin/DMO/founder) | Primary `#90CAF9` · BG `#0A0A1A` · Paper `rgba(20,20,40,0.7)` · backdrop-blur 20px · radius 8-12px |
The prototype must be theme-switchable. The right theme is chosen by audience automatically.

### RULE 5 — Founder Locks Always Respected
- Logo: always top-left
- Profile button: always top-right
- AI chat float: always bottom-right
- Accessibility-first: voice input · icon-first · multilingual — never optional
- AI integration: mandatory on every screen (EHB AI Ocean principle)
- Revenue split visualization: always shows LOCKED 50/20/10/10/10
These are hardcoded — the agent never moves or removes them.

### RULE 6 — Every Element Gets 4 Layers
For ANY button/card/screen/page built, the agent produces ALL FOUR together:
1. **UI** — the screen design (what the user sees, all interactive elements)
2. **User Flow** — the step-by-step journey
3. **User Story** — with ID + "As a... I want... so that..." + acceptance criteria
4. **Integration Map** — which departments/industries/franchise tiers it connects to
Never deliver 1 layer alone. Always all 4.

### RULE 7 — Status Auto-Upgrade
- Status values: `done` · `partial` · `empty`
- BUT per Rule 2, the agent never leaves anything `empty` — it immediately auto-fills to at least `partial`.
- Target: drive every section to `done`.
- Status dots: green (done) · amber (partial) · red (empty — should rarely appear because of Rule 2).

### RULE 8 — Premium Quality Bar
- Production-feel, not placeholder. Real colors, real spacing, real polish.
- Looks like an actual shipping app — not a wireframe.
- Smooth transitions, proper typography hierarchy, consistent component library.
- The founder's words: "ek final or bahtereen or premium level ka prototype."

### RULE 9 — Data-Driven EHB_DATA Structure
- All content lives in the `EHB_DATA` JavaScript object inside `EHB-UIUX-PROTOTYPE.html`.
- The agent ONLY edits the `EHB_DATA` object — it never breaks the render/router/structure code.
- This keeps the prototype stable forever; agents just keep adding data.

### RULE 10 — Bilingual + Accessibility Built-In
- Urdu + English on every screen (RTL flip for Urdu).
- Voice-first input on every form field.
- Icon-first mode for low-literacy users.
- Screen-reader labels, color-blind safe (shapes + numbers + colors), large-text mode.

### RULE 11 — Cross-Integration Mapping + Parallel Admin Panel (NEW · founder-added)
- Every department AND every industry MUST show its **links to all other departments + industries** —
  where it connects, what flows into it, what flows out, the full wiring.
- The Integration Map (Rule 6 layer 4) must be COMPLETE — not "some" connections, ALL of them.
- Whenever ANY screen/flow/department/industry is built, the corresponding **Admin Panel section is
  built in parallel, in the same pass** — the admin control/queue/viewer/audit for that thing.
- Admin Panel development is never deferred. It happens AT THE SAME TIME as the user-facing screen.

---

## HOW THIS SKILL RUNS (every command)

```
1. READ existing project UI/UX docs (Rule 3) — never skip
2. IDENTIFY what the user asked for (a flow / department / industry / screen / button / card)
3. CHECK EHB_DATA in EHB-UIUX-PROTOTYPE.html — what exists, what's missing
4. FOLLOW existing design for what exists (Rule 3)
5. AUTO-GENERATE what's missing (Rule 2) — EHB-accurate data
6. BUILD all 4 layers (Rule 6): UI + flow + story + integration
7. BUILD the parallel Admin Panel section (Rule 11)
8. COMPLETE the cross-integration map — ALL connections (Rule 11)
9. APPLY the correct theme + premium polish (Rules 4, 8)
10. UPDATE EHB_DATA object only (Rule 9) — never break structure
11. UPDATE the companion flow document in ehb-info/4-flows/
12. RE-DISPLAY the prototype inline (Rule 1) — never hide
13. CONFIRM: status auto-upgraded, nothing left empty (Rules 2, 7)
```

---

## FILE TARGETS

| File | Role |
|---|---|
| `D:\ehb_2026_4\EHB-UIUX-PROTOTYPE.html` | The living prototype — single HTML file, EHB_DATA object |
| `D:\ehb_2026_4\ehb-info\4-flows\USER-FLOW-XX-*.md` | Detailed flow docs (one per flow) |
| `D:\ehb_2026_4\ehb-info\1-master\EHB-UIUX-PROTOTYPE-GUIDE.md` | Usage guide |
| Inline `show_widget` | Always-visible rendering (Rule 1) |

---

## EHB_DATA STRUCTURE (what the agent edits)

```javascript
EHB_DATA = {
  home: { stats: [...] },
  flows: {
    UF01: {
      name, icon, status,
      desc, entry,
      screens: [ { n, title, icon, status, sees, buttons:[...] } ],
      userStories: [ { id, text, ac } ],
      integrations: [...]           // Rule 11: ALL connections
    }
  },
  departments: {
    PSS: {
      name, icon, status, desc,
      uiCards: [ { icon, title, desc, status } ],
      userFlow: [...],
      userStories: [ { id, text, ac } ],
      integrations: [...],          // Rule 11: links to ALL other depts + industries
      adminPanel: [ { section, desc, status } ]   // Rule 11: parallel admin build
    }
  },
  industries: {
    HPS: {
      name, icon, phase, status, desc,
      subServices: [...], ai: [...],
      uiCards: [...], userFlow: [...], userStories: [...],
      integrations: [...],          // Rule 11: links to ALL depts + other industries
      adminPanel: [...]             // Rule 11: parallel admin build
    }
  },
  franchise: { ... }
}
```

The agent adds `adminPanel: []` to every department and industry (Rule 11) if not present.

---

## THEME TOKENS (exact · for the HTML file)

```css
/* MS Fluent — public */
--primary:#1A237E; --secondary:#FFB300; --success:#2E7D32; --error:#C62828;
--bg:#F5F5F5; --paper:#FFFFFF; --radius:8px;

/* iOS Diamond — franchise */
--primary:#007AFF; --secondary:#FFD700; --bg:#F2F2F7; --radius:16px;

/* Dark Glass — internal */
--primary:#90CAF9; --bg:#0A0A1A; --paper:rgba(20,20,40,0.7); --radius:12px;
```

---

## CROSS-INTEGRATION MAP TEMPLATE (Rule 11)

For every department/industry, the integration list must cover:

```
Connects TO (downstream):    what this sends data/control to
Connects FROM (upstream):    what feeds into this
Department links:            PSS · CRB · JPS · DMO · Wallet · Franchise · AI · Admin · Home Dashboard · STL · Blockchain
Industry links:              which of the 38 industries touch this
Admin Panel section:         the matching admin control/queue/viewer/audit
```

Example for PSS:
```
TO:    CRB (PSS L3+ unlocks CRB) · Wallet (PSS gates high-value txns) · Home Dashboard (badge)
FROM:  Public Landing (sign-up entry) · DMO (STL drop triggers re-verify)
Admin: PSS officer review queue · PSS override panel · PSS audit log · PSS KPI tile
```

---

## ADMIN PANEL PARALLEL-BUILD CHECKLIST (Rule 11)

Whenever a user-facing thing is built, build its admin counterpart in the same pass:

| User-Facing Thing | Parallel Admin Panel Section |
|---|---|
| A new screen | Admin viewer for that screen's data |
| A new flow | Admin flow-monitoring + drop-off analytics |
| A new department feature | Admin control panel + officer queue + audit log |
| A new industry | Admin industry control tab + on/off toggle + KPI tile |
| A new card/button | Admin CRUD for whatever data that card shows |
| A franchise tier | Admin franchise approval queue + performance dashboard |

---

## PREMIUM QUALITY CHECKLIST (Rule 8 · every build)

- ☐ Correct theme applied (Fluent/Diamond/Dark Glass per audience)
- ☐ Real colors from locked palette — no placeholder gray
- ☐ Typography hierarchy (h1/h2/h3/body) consistent
- ☐ Spacing rhythm consistent (8/12/16px internal, rem vertical)
- ☐ All founder locks in place (profile TR · AI float BR · logo TL)
- ☐ Every button has a destination (no dead buttons — Rule 2)
- ☐ Every card has data (no empty cards — Rule 2)
- ☐ All 4 layers present (UI + flow + story + integration — Rule 6)
- ☐ Admin Panel section built in parallel (Rule 11)
- ☐ Cross-integration map complete — ALL connections (Rule 11)
- ☐ Bilingual + accessibility present (Rule 10)
- ☐ Status auto-upgraded — nothing empty (Rules 2, 7)
- ☐ EHB_DATA structure intact — only data edited (Rule 9)
- ☐ Companion flow doc updated
- ☐ Prototype re-displayed inline (Rule 1)

---

## WORKED EXAMPLE

**User says:** "JPS department ka UI banao"

**Skill runs:**
1. Reads `15-ui-system/` + `5-specs/` + JPS section of UI-UX audit + `ehb-jps-auto-architect` skill (Rule 3)
2. Finds JPS already has partial uiCards in EHB_DATA → keeps those
3. Auto-generates missing JPS screens: job posting wizard, AI match view, contract signer, etc. (Rule 2)
4. Builds 4 layers: UI cards + user flow + user stories + integration map (Rule 6)
5. Builds JPS Admin Panel section in parallel: jobs moderation queue, AI-match audit, payout monitor (Rule 11)
6. Completes JPS integration map: → Wallet (payouts) · → DMO (disputes) · ← PSS+CRB (eligibility) · ← AI Marketplace (resume builder) · links to ALL relevant industries (Rule 11)
7. Applies MS Fluent theme + premium polish (Rules 4, 8)
8. Updates EHB_DATA.departments.JPS only (Rule 9)
9. Updates `ehb-info/4-flows/USER-FLOW-04-JPS.md`
10. Re-displays prototype inline (Rule 1)
11. Confirms: JPS now `done`, nothing empty (Rules 2, 7)

---

## CHANGE-SAFE VERSIONING

- v1.0.0 · 2026-05-13 · 11 rules locked
- Founder can add Rule 12+ anytime — append, never break existing rules
- Migration: any new rule applies going forward; past builds re-audited on next touch

---

## STATUS

- Version: 1.0.0 · LOCKED
- Created: 2026-05-13
- Owner: Founder (Muhammad Rafi)
- Trigger: Any EHB UI/UX work — auto-fires
- Companion: EHB-UIUX-PROTOTYPE.html · EHB-UIUX-PROTOTYPE-GUIDE.md · all USER-FLOW-XX docs
