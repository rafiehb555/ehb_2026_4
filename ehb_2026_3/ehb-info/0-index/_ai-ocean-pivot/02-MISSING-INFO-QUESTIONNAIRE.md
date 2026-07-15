# 📝 EHB AI · Missing Info Questionnaire

> **Purpose:** Founder-fillable · captures the 18 missing details to fully lock the AI-Ocean topology pivot
> **Use:** founder answers each Q · I integrate into all canonicals
> **Format:** Roman Urdu hint where useful · main jawab parse karunga
> **Total questions:** 18 (organized into 5 sections + execution trade-off choice)

---

## 🧠 SECTION 1 · AI MODES & ARCHITECTURE (5 Qs)

### Q1 · Robot Mode definition
Master file lists 3 AI Modes: Assistant · Agent · Robot.

| Mode | Existing meaning | Founder · clarify |
|---|---|---|
| Assistant | User asks · AI replies (current default) | ✅ Already locked |
| Agent | AI takes actions across tools (existing task #177) | ✅ Already locked |
| **Robot** | **NEW — what is it?** | **[ FILL: Always-on autonomous? Scheduled tasks? Mobile/voice-first? Or something else? ]** |

### Q2 · In-Memory vs Vector store (memory tier 3)
Master §8 lists 3 layers: Redis · MongoDB · In-Memory.
Existing F.4 lock: Redis · Mongo · Vector store.

**Q:** "In-Memory" se aap ka matlab kya hai?
- **[ FILL: Vector store hi hai (typo)? OR alag concept (RAM cache)? ]**

### Q3 · Edge AI scope
Master §23 lists "Edge AI" under Infrastructure.

**Q:** Edge AI ka scope kya hai?
- **[ FILL: Mobile device-side inference? OR CDN-edge model serving? OR both? OR offline pack inference (per F.19)? ]**

### Q4 · 9 agent registry (F.21 lock) vs 6 industry AI modules
F.21 locks 9 agents: TUTOR · QUIZ · RECO · TRANSLATE · MOD · ANALYTICS · GOV_ASSIST · SUPPORT · INTEGRITY (cross-industry roles).
Master §11 lists 6 industry AI modules: Education · Medical · Legal · Business · Job · Franchise.

**Q:** Yeh 2 layers ko kaise relate karein?
- **[ FILL: Option A (9 agents are HOW each industry AI works internally · 6 modules are vertical product brands) · OR Option B (9 agents replaced by 6 industry modules) · OR Option C (both coexist · 9 agents are technical · 6 modules are user-visible brands) ]**

### Q5 · Authority Tiers + safety locks survive?
Existing locks:
- A0-A4 tier matrix · A4 BLOCKED for AI indefinitely (F.13 · F.24)
- Termination guarantees (depth 5 · wall-clock 30s · cost cap $0.10/$1.00)
- Sensitive subjects auto-route to human (medical/legal/billing · F.21)
- Humans final authority forever (F.24)

**Q:** Yeh sab carry forward unchanged?
- **[ FILL: YES preserve all · OR list any to relax ]**
- **My strong recommendation: PRESERVE ALL.** These are safety-critical.

---

## 🏭 SECTION 2 · INDUSTRY MODULES (4 Qs)

### Q6 · 6 industry AI modules vs 38 industries
EHB has 38 canonical industries. Master file lists 6 AI modules.

**Q:** 6 modules · 38 industries — kaise organize karein?
- **[ FILL: Option A (6 modules are buckets · 38 industries map to them) · Option B (only 6 industries get AI · others manual) · Option C (more modules added later as industries activate) ]**

### Q7 · Industry · AI naming
Existing names: HPS (Education) · WMS (Health) · OLS (Law) · GoSellr (Business) · JPS (Jobs) · Franchise.
Master uses: Education AI · Medical AI · Legal AI · Business AI · Job AI · Franchise AI.

**Q:** Branding kya rakhein?
- **[ FILL: A · keep HPS/WMS/OLS internal codes · use "Education AI/Medical AI/Legal AI" as user-facing brands ]**
- **[ FILL: B · rename internal codes too ]**
- **[ FILL: C · keep as-is · master is just description ]**

### Q8 · Pilot V1 industry choice (already locked Education) — reconfirm under AI-Ocean
Founder locked 2026-05-08 morning: Education ONLY V1.

**Q:** AI-Ocean pivot ke baad bhi Education only V1?
- **[ FILL: YES Education only V1 · OR pivot opens additional V1 candidates ]**

### Q9 · Industry "ships on AI Ocean" — does each get own dashboard?
Master §17: "One dashboard → multiple industries."

**Q:** User experience kya ho?
- **[ FILL: A · ONE main dashboard · industry tabs/cards inside (current design) ]**
- **[ FILL: B · Each industry gets dedicated entry · AI Core orchestrates behind ]**
- **[ FILL: C · AI Widget is THE entry point · industry surfaces are sub-views ]**

---

## 🌊 SECTION 3 · TOPOLOGY · USER FLOW UNDER AI-OCEAN (3 Qs)

### Q10 · Forced AI entry point?
Master flow: USER → DASHBOARD → AI WIDGET → AI CORE → AI MODULES → INDUSTRIES.

**Q:** User AI Widget ko bypass kar sakta hai?
- **[ FILL: A · YES · traditional UI still works directly (AI is optional accelerator) ]**
- **[ FILL: B · NO · AI Widget is mandatory entry (AI-first UX) ]**
- **[ FILL: C · for V1 yes-bypass · V2 onwards no-bypass ]**

### Q11 · Codebase folder promotion
Currently `services/ai-core/` is one of 6+ services.

**Q:** Code folder structure mein AI Core ko central banaein?
- **[ FILL: A · keep current (services/ai-core alongside services/api) ]**
- **[ FILL: B · promote AI Core to top-level (services/api becomes a child of ai-core orchestrator) ]**
- **[ FILL: C · just rename to indicate primacy (e.g., services/ai-os/) ]**
- **My recommendation: A for V1.** Don't refactor working code mid-pilot. Topology framing changes UI/UX · code can stay.

### Q12 · UI/UX hero shift
`apps/web/app/page.tsx` is current home with industries grid + sections.

**Q:** AI Widget ko hero banaein V1 mein?
- **[ FILL: A · YES · home page hero becomes AI Widget · industries cards demoted ]**
- **[ FILL: B · NO · keep current home design · AI Widget remains floating (current) ]**
- **[ FILL: C · V1 keep current · V2 redesign ]**

---

## 🚀 SECTION 4 · BRAND & VISION (3 Qs)

### Q13 · Product name
Master file's title: **"EHB AI — Complete Master System"**.

**Q:** Product user ke saamne kya call hota hai?
- **[ FILL: A · "EHB AI" (master file title) ]**
- **[ FILL: B · "EHB" (current branding) ]**
- **[ FILL: C · "EHB · powered by AI" or similar combo ]**
- **[ FILL: D · keep tagline · brand stays "EHB Technologies" with "EHB AI" as flagship product ]**

### Q14 · "Trust-verified digital civilization" tagline
Master §2 Core Vision lists this.

**Q:** Yeh tagline use karein?
- **[ FILL: YES use prominently · NO temper for now · MAYBE Phase 3+ ]**

### Q15 · "AI-Native Operating System" framing
Master Architecture Type label.

**Q:** Public framing me yeh use karein?
- **[ FILL: A · YES · home page tagline ]**
- **[ FILL: B · NO · keep "Super-app" framing ]**
- **[ FILL: C · BOTH · "AI-Native Operating System for X · Y · Z industries" ]**

---

## 💰 SECTION 5 · PILOT + EXECUTION IMPACT (3 Qs)

### Q16 · 6-month MVP timeline still holds?
Founder locked: 6-month MVP · GA Nov 2026.

**Q:** AI-Ocean replan se timeline change?
- **[ FILL: A · NO · 6-month timeline holds · AI-Ocean is positioning · not new code ]**
- **[ FILL: B · YES extend by 1-2 months for AI-first UX work ]**
- **[ FILL: C · YES extend by 3+ months for full re-architecture ]**

### Q17 · Burn rate ₨3-7L/mo still valid?
Founder locked yesterday.

**Q:** AI-Ocean pivot ke baad burn change?
- **[ FILL: A · same ₨3-7L/mo · same 3 junior + 1 senior advisor team ]**
- **[ FILL: B · increase by ₨X · need additional AI engineer ]**
- **[ FILL: C · TBD after Section 4 brand decisions ]**

### Q18 · Replan scope choice (CRITICAL)
**Q:** All 55 canonicals ka kya karna hai?

| Option | Detail | Time impact |
|---|---|---|
| **A · Light update (RECOMMEND)** | Update 5-7 critical canonicals (Mission · CORE-ENGINE · Home · Master Dashboard · Industries · 1-2 priority) to reflect AI-Ocean. Other 48 stay valid as-is. | ~4-6 hours · execution unblocked |
| **B · Full re-paint** | Update every reference in all 55 canonicals to "EHB platform" → "EHB AI". Re-shoot all flow diagrams. | ~30-50 hours · execution delayed 2-4 weeks |
| **C · Forward-only** | Existing 55 stay as historical record. Only NEW canonicals + execution docs use AI-Ocean lens. | ~0 retro work · maximum velocity |

**[ FILL: A · B · or C ]**

---

## 📌 PRIORITY ORDER FOR YOUR ANSWERS

If aap ke pas time kam hai · yeh order me jawab dijiye:

1. **Q18 (replan scope)** — most leverage · unblocks everything else
2. **Q5 (safety locks preserve)** — confirm safety carry-forward
3. **Q4 (9 agents vs 6 modules)** — defines AI Core hierarchy
4. **Q9 + Q10 (UX entry point)** — defines V1 user experience
5. **Q1 + Q3 (Robot Mode + Edge AI)** — clarifies new concepts
6. **Q13-Q15 (brand)** — public face
7. **Q16-Q17 (timeline + budget impact)** — execution alignment
8. **Q2 (memory typo)** — minor confirm
9. **Q6-Q8 (industry naming)** — branding details
10. **Q11-Q12 (codebase + UI hero)** — V1 vs V2 question

---

## 🎯 ONCE YOU FILL THIS · CLAUDE WILL DELIVER

Per founder directive: **"all current data jo data ha · files man · all file ko replan kia jay ga ehb ai k sath."**

Once Q1-Q18 answered:

| Deliverable | What |
|---|---|
| **D1 · AI-Ocean Topology Lock v1.0** | Single canonical that defines new topology · supersedes any conflicting language in older canonicals |
| **D2 · 5-7 Critical Canonicals updated** | Mission Lock · CORE-ENGINE · Home Page · Master Dashboard · Industries · plus founder-prioritized files |
| **D3 · Replan diff log** | What changed · what didn't · with hash chain to prior versions |
| **D4 · Updated AGENT-CONTEXT-BUNDLE** | Tier-1 readers see AI-Ocean lock first |
| **D5 · Codebase rename plan (if Q11=B)** | Folder rename · refactor migration steps |
| **D6 · UI/UX hero redesign brief (if Q12=A)** | Design spec for AI-first home page |

---

*Founder · please fill above. Roman Urdu · English · voice notes · table format — koi bhi format me jawab OK. Main parse kar lunga · sab integrate kar dunga.*

*Date: 2026-05-08 · Author: Claude*
