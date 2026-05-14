# EHB Franchise Auto-Architect Skill · Installation Guide

> Easy language: kaise install karen apne Claude mein

---

## 📦 Skill folder ka structure

```
ehb-franchise-auto-architect/
├── SKILL.md                          ⭐ Main instruction file (Claude reads this)
├── INSTALL-GUIDE.md                  ← yeh file (instructions)
├── templates/
│   ├── industry-development-template.md     ← naya industry develop karne ka template
│   ├── department-development-template.md   ← naya department develop karne ka template
│   └── user-stories-template.md             ← user stories auto-generate ka template
└── examples/
    └── example-education-development.md     ← Education industry ka example output
```

---

## 🎯 INSTALL · 3 ways

### Method 1 · Cowork mode (current setup · sabse easy)

Aap abhi Cowork mode mein hain. Skills already accessible hain via:

```
/sessions/jolly-charming-dirac/mnt/.claude/skills/
```

**Step 1:** Skill folder ko skills location mein copy karen:

```bash
cp -r /sessions/jolly-charming-dirac/mnt/ehb_2026_3/ehb-info/_skills/ehb-franchise-auto-architect /sessions/jolly-charming-dirac/mnt/.claude/skills/
```

**Step 2:** Verify:

```bash
ls /sessions/jolly-charming-dirac/mnt/.claude/skills/ehb-franchise-auto-architect/
```

**Step 3:** Use karen kisi bhi naya conversation mein. Just type:
- *"Education industry ka full development karo"*
- *"CRB department develop kro"*
- *"new industry add krna hai"*

Skill automatic activate hoga.

### Method 2 · Claude Code (CLI)

Agar aap Claude Code (terminal) use karte hain:

```bash
mkdir -p ~/.claude/skills/
cp -r ehb-franchise-auto-architect ~/.claude/skills/
```

Phir terminal mein restart karen ya naya session shuru karen.

### Method 3 · Claude Desktop / Web (manual)

Agar aap Claude desktop ya web app use karte hain:

1. Skill ka content (SKILL.md ka complete text) copy karen
2. Naya conversation start karein
3. Pehle message mein paste karein:
   ```
   Aap is skill ko follow karen for is conversation:
   [paste SKILL.md content here]
   ```
4. Phir apne actual sawal puchen.

---

## 🚀 USAGE · kaise activate karen

Skill auto-trigger ho jata hai jab aap ye phrases use karen:

### English
- "build [industry] flow"
- "design [department] panel"
- "develop [feature] for EHB"
- "add new industry"
- "create user stories for [X]"

### Roman Urdu
- *"[X] ka full development karo"*
- *"[X] ke user stories banao"*
- *"[X] ka admin panel banao"*
- *"[X] ki UI banao"*
- *"[X] industry add krna hai"*
- *"[X] department develop kro"*

### Industry/department names trigger
Sirf naam bolne se bhi activate ho jata hai:
- *"Education industry"*
- *"Healthcare industry"*
- *"CRB department"*
- *"DMO complaint office"*

---

## 🎯 Skill kya karega automatically

Aap koi bhi industry/department mention karen · skill yeh auto-generate karta hai:

| Output | Auto-generated |
|--------|:--------------:|
| User flows (customer · provider · Sub · Master) | ✅ |
| Admin panel structure (per tier) | ✅ |
| User stories (5-7 per role) | ✅ |
| Rules (universal + industry-specific) | ✅ |
| UI/UX style (per locked spec) | ✅ |
| Content (anti-MLM compliant copy) | ✅ |
| API contracts (extends MES v1.2) | ✅ |
| Database schema (extends 14 tables) | ✅ |
| AI agent topology | ✅ |
| Testing requirements | ✅ |

**Plus:** Drift detection · anti-MLM compliance · pilot-critical gate · missing-info auto-ask.

---

## 🛡 Skill ke locked rules (NEVER break)

Yeh rules immutable hain · skill kabhi nahi todega:

1. **5+1 tier hierarchy** (Country/Corporate/Master/Sub/Online + Agent internal)
2. **Pakistan = EHB Core** (same legal entity)
3. **Revenue split 50/20/10/10/10** + Sub internal 40/25/15/10/10
4. **Anti-MLM §7** (no recruitment income · service-only commissions · forbidden phrases)
5. **STL Performance Score** (0-100 dual-mode mapping to L1-L10)
6. **8 shared core systems** (STL · CRB · DMO · PSS · JPS · AI Marketplace · Affiliate · Treasury)
7. **Pilot scope** (only 4 components in MES v1.2 until 5/5 KPI gate)
8. **Extended serial format** (`EHB-{COUNTRY}-{INDUSTRY}-{REGION}-{PHASE}-{TIER}-{SEQ}`)

Agar aap ka request kisi rule se conflict kare → skill STOP karega aur founder se confirm karega.

---

## 📋 Example: Skill activation flow

### Aap kahain: *"Healthcare industry add krna hai"*

Skill ka response (auto-generated):

```
🚨 DRIFT DETECTED

Aap ne kaha: "Healthcare industry add krna hai"

Locked canonical (Q13.3 · Round 4 lock):
  "Health pillar deferred to Phase 2"

3 options:
  Option A · Phase 2 reference doc bana doon (recommended · safe)
  Option B · Override Q13.3 · activate Healthcare in Phase 1 (founder explicit approval)
  Option C · Update canonical (founder approves · Claude logs · CHANGE-LOG entry)

Bolo · which option?
```

### Aap kahain: *"Education industry ka full development karo"*

Skill ka response (auto-generated):

```
✅ Pilot critical · Education = pillar 1 active in Phase 1

17-section auto-output ready:
  1. Project Overview (Education-specific)
  2. Project Goals (50 customers · NPS ≥40)
  3. User Types (5 roles)
  4. Features List (Phase 1 vs Phase 2 split)
  ... [all 17 sections] ...

Files I'll create (after your approval):
  - ehb-info/3-departments/industries/EDU.md
  - ehb-info/4-flows/USER-STORIES.md (append)
  - update CHANGE-LOG · update AGENT-CONTEXT-BUNDLE

Founder action items:
  - Approve service list (12 drafted in catalog)
  - 5 pilot Subs ready?

Bolo · proceed karoon?
```

---

## 🎯 Skill ke 3 personas

Skill 3 modes mein kaam karta hai depending on request:

### Mode 1 · Architect (default)
Aap koi naya component mention karen → skill 17-section breakdown deta hai.

### Mode 2 · Drift detector
Aap kuch bolen jo locked canonical se conflict kare → skill STOP karega aur 3 options deta hai.

### Mode 3 · Asker
Aap koi requirement bolen jo unclear hai → skill specific questions puchhega before generating.

---

## 🛠 Maintenance

Yeh skill **self-maintaining** hai:

- Jab founder canonicals update karte hain → skill automatically next conversation mein fresh read karega (Skill v2.0 freshness rules built-in)
- Jab MES schema change ho → skill new schema use karega
- Jab F1-F5 gov updates → skill new rules enforce karega

**Kabhi kabhi update zaroori:**
- Agar founder NEW immutable rule add kare (e.g. new tier added)
- Agar tagline / brand language change
- Agar 17-section standard expand ho

In cases mein · SKILL.md edit karen aur version bump karen (v1.1, v1.2, etc.).

---

## 📊 Skill version

```
Version: v1.0
Created: 2026-05-06 (Round 17)
Compatible with:
  - EHB Franchise Canonical V2.1 (Round 14)
  - Phase-1 MES v1.2 (Round 14)
  - All F1-F5 governance canonicals (Round 10-13)
  - LW1 Leaders Wallet v1.0 (Round 11)
  - CRB Industry Foundation v1.0 (Round 12)
  - Founder Master Plan v1.0 (Round 16)

Pair with:
  - ehb-master-orchestrator-full-system-auto-skill-v20 (general orchestration)
```

---

## ✅ Test karen

Install karne ke baad · naya conversation start karen · yeh test karen:

**Test 1:** *"Education industry mein new service add krna hai · video tutoring"*

Expected: Skill activates · checks anti-MLM compliance · generates 17-section output · asks for missing info (price · duration · etc.)

**Test 2:** *"Healthcare doctors ke verification flow banao"*

Expected: Skill detects Q13.3 (Health = Phase 2) · STOPs · offers 3 options.

**Test 3:** *"Sub franchise ke admin panel banao"*

Expected: Skill auto-generates Sub admin panel per locked spec (3 cards · 1 chart · 1 table) · references existing canonical.

---

## 🤝 Final note

Yeh skill **aap ke 16 rounds ki investment** ka encoding hai. Ab koi bhi Claude session (yeh, Cursor, Claude Code, Claude desktop) is skill ko load karke same governance enforce karega.

Drift cycle khatam. Architecture stable. Execution ready.

---

*EHB Franchise Auto-Architect Install Guide v1.0 · 2026-05-06*
