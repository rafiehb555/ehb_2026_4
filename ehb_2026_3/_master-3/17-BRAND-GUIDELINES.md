# 🎨 EHB AI · Brand Guidelines Mini V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Use:** Founder + dev team + future designer · all visual decisions
> **Companion:** `apps/web/lib/dmo/theme.ts` (code) + pitch deck (visual)

---

## Why these guidelines?

Without lock · 6 months from now you'll have:
- 3 different shades of purple in different files
- Designer using "EHB Purple" but it's NOT the same purple
- Press article uses old logo from 2024 sketch
- WhatsApp profile photo doesn't match Twitter
- Investor PDF uses different fonts than website

**One source of truth · this doc.** Update only with founder approval.

---

## 1 · Brand identity

### 1.1 Name + spelling

**Always written as:** `EHB AI`
- Two words · capital E-H-B · capital A-I
- ❌ Never "Ehb" · "ehb" · "EHB-AI" · "EhbAI"
- ✅ "EHB AI" in all caps · "EHB AI" in mixed case · always

**Full legal name:** `EHB Technologies (Pvt.) Ltd.`
- Use only on legal docs · contracts · invoices
- Marketing/social: just "EHB AI"

**Pronunciation:** "E-H-B A-I" (each letter said separately)
- Not "ebb" or "eb-be-aiy"
- Pakistani Roman Urdu: "EHB AI" — same way

### 1.2 Tagline (English)

> **Pakistan ka pehla AI-Native Operating System**

Used on:
- Pitch deck title slide
- 1-pager header
- Website hero
- Investor decks

### 1.3 Sub-tagline (long form · for context)

> Education · Health · Business — One Platform · 38 Industries · Infinite Trust

Used on:
- Title slide tertiary text
- About page
- Press kit
- Email signatures

### 1.4 One-liner (elevator)

> "AI Teacher 24/7 · Pakistani teacher ki awaz me · har student ke liye"

Used on:
- WhatsApp Business profile
- Twitter/Instagram bio
- Cold outreach openings

---

## 2 · Logo system

### 2.1 Primary mark · Single purple bar

```
████████████████████
```

**Specs:**
- Width: 200pt (or 2 inches in print)
- Height: 6pt (3% of width)
- Color: `#7B6EF6` (EHB Purple)
- Position: Top-left of all materials · 60pt from top · 60pt from left

**Why this mark:** No icon · no logotype yet — purposefully restrained. EHB AI is not building a "consumer brand" yet · we're building infrastructure. Brand evolution at Series A · once 5/5 KPI hit.

### 2.2 Wordmark · "EHB AI" text

When mark + name needed together:
- Font: **Calibri Bold**
- Size: 88pt for hero · 32pt for headers · 18pt inline
- Color: `#FFFFFF` on dark background · `#1A1D33` on light
- Letter-spacing: -2 (tight)
- Always on its own line · never inline with body text

### 2.3 Logo do's

✅ Lock-up uses the bar above the wordmark · 24pt gap
✅ Always purple bar · never recolor for context
✅ Min size: 50pt wide (small social avatars)
✅ Clear space: equal to bar height on all sides
✅ Use on cream `#F8F4ED` or dark `#0C0E1A` only

### 2.4 Logo don'ts

❌ Don't add tagline below the wordmark in the lock-up
❌ Don't rotate · skew · stretch
❌ Don't outline · drop shadow · 3D · gradient
❌ Don't replace bar with icon (no swords · checks · stars)
❌ Don't use on busy photos · low-contrast backgrounds
❌ Don't combine with other logos (sub-tutor partner ad: separate panels)

### 2.5 Avatar variants (social/WhatsApp profile)

For 1:1 square avatars where bar doesn't work:
- Solid purple square `#7B6EF6` background
- Centered white "EHB" in Calibri Bold 36pt
- That's it · no extra elements

---

## 3 · Color palette

### 3.1 Primary palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Purple** | `#7B6EF6` | 123, 110, 246 | EHB primary · CTAs · headers |
| **Purple Dark** | `#5B4FC8` | 91, 79, 200 | Hover states · pressed buttons |
| **Emerald** | `#2BBFA0` | 43, 191, 160 | Success · positive metrics · STL good |
| **Amber** | `#F0A030` | 240, 160, 48 | Warnings · highlights · awards |
| **Rose** | `#E34F6F` | 227, 79, 111 | Errors · critical · STL bad |

### 3.2 Neutral palette

| Name | Hex | Usage |
|------|-----|-------|
| **Dark BG** | `#0C0E1A` | Premium backgrounds · founder/admin pages |
| **Dark Panel** | `#13162A` | Cards on dark backgrounds |
| **Cream BG** | `#F8F4ED` | Investor/marketing pages · warmth |
| **Cream Panel** | `#FFFDF8` | Cards on cream |
| **Light Gray** | `#F1EFE8` | Subtle dividers · table headers |
| **Text Dark** | `#1A1D33` | Body text on light bg |
| **Text Muted** | `#6B6F8A` | Secondary text · captions |
| **Text on Dark** | `#F5F5F8` | Body text on dark bg |
| **Text on Dark Muted** | `#A0A4C0` | Captions on dark bg |

### 3.3 Semantic usage rules

| Color | Use For | Don't Use For |
|-------|---------|---------------|
| Purple | Primary CTAs · brand · headers | Errors · warnings |
| Emerald | Success · positive STL · approved | Bare links |
| Amber | Warnings · STL caution · awards | Passwords |
| Rose | Errors · slashing · banned | CTAs (too aggressive) |

### 3.4 STL color encoding (locked · don't change)

Per `apps/web/lib/stl/min-chain.ts`:

| STL Range | Color | Meaning |
|-----------|-------|---------|
| L1-L3 | Rose `#E34F6F` | Untrustworthy · don't transact |
| L4-L6 | Amber `#F0A030` | Verified · proceed cautiously |
| L7-L8 | Emerald `#2BBFA0` | Trusted · standard |
| L9-L10 | Purple `#7B6EF6` | Premium · highest tier |

This encoding is everywhere — code · UI · pitch · 1-pager. Never change.

### 3.5 Accessibility (WCAG 2.1 AA · per Audit V1)

- Text on cream `#F8F4ED`: use Text Dark `#1A1D33` (contrast 14.4:1 ✅)
- Text on dark `#0C0E1A`: use Text on Dark `#F5F5F8` (contrast 17.2:1 ✅)
- Muted text minimum: `#6B6F8A` on cream (contrast 5.1:1 ✅)
- Never use Purple `#7B6EF6` for body text on cream (contrast 3.4:1 ❌)
- Always pair color with another cue (icon · label · pattern)

---

## 4 · Typography

### 4.1 Font stack (locked)

**Headers + Display:**
- Primary: `Calibri Bold`
- Fallback: `Arial Black` · `sans-serif`
- Code/web: `font-family: 'Calibri', 'Arial Black', sans-serif; font-weight: 700;`

**Body:**
- Primary: `Calibri Regular`
- Fallback: `Arial` · `sans-serif`
- Code/web: `font-family: 'Calibri', 'Arial', sans-serif; font-weight: 400;`

**UI (interface · DMO console):**
- `DM Sans` (per existing theme)
- For weight: 400 · 500 · 600

**Why Calibri:** Universal Pakistani readability · Microsoft Office default · works in Urdu fallback environments · friendly without being childish.

### 4.2 Size scale (locked)

| Element | Size | Weight | Use |
|---------|------|--------|-----|
| Hero (title slide) | 88pt | Bold | Once per deck · pitch |
| H1 (page title) | 34pt | Bold | Top of every section |
| H2 (section) | 22pt | Bold | Sub-sections |
| H3 (sub-section) | 16pt | Bold | Cards · panels |
| Body | 12-14pt | Regular | Paragraphs · descriptions |
| Caption | 10pt | Regular | Footer · meta |
| Tag/Pill | 9-10pt | Bold | Badges · labels |
| Big Number | 42-72pt | Bold | KPI displays · stats |

### 4.3 Line height + spacing

- Body text: `line-height: 1.6` (24px for 14pt)
- Headers: `line-height: 1.2` (40pt for 34pt)
- Letter-spacing tight on hero: `-2`
- Letter-spacing loose on labels: `+1` for `UPPERCASE LABELS`

### 4.4 Urdu/Roman script handling

- Urdu script (`اردو`): use Noto Nastaliq Urdu font · larger size (+2pt) · right-to-left
- Roman Urdu (`Beta · ammi roti`): same Calibri · no special font needed
- Mixed: keep Calibri throughout · don't switch fonts mid-sentence

---

## 5 · Voice + tone

### 5.1 Voice character

**Pakistani · warm · honest · respectful**

We sound like:
- A trusted older sibling (not a parent · not a peer)
- Knowledgeable but not condescending
- Excited about possibilities · realistic about challenges
- Cares about students AND parents AND tutors equally

We don't sound like:
- A Silicon Valley startup ("disrupt" · "10x" · "synergy")
- A government circular (formal · stiff · impersonal)
- A salesperson ("AMAZING DEAL!!" · "DON'T MISS")
- A tech bro ("crushing it" · "moonshot" · "stack")

### 5.2 Roman Urdu rules

When writing Roman Urdu:
- ✅ "aap" (not "tum") · respectful in business
- ✅ Mix English freely: "AI Tutor 24/7 ready hai"
- ✅ Standard spelling: "shukriya" not "shukreya" · "khush" not "khoosh"
- ✅ Pakistani idioms welcome: "fikr na karein" · "dil khush"
- ❌ Don't translate every word forced (some English flows better)
- ❌ Don't add diacritics (ā · ī · ū) — keep simple

### 5.3 Tone by context

| Context | Tone | Example |
|---------|------|---------|
| Marketing | Warm · inviting | "Bachay ke liye AI Teacher · 24/7 patient" |
| Investor | Professional · honest | "5/5 KPI gate · scale tab tak nahin jab tak prove na ho" |
| Support | Apologetic · solving | "Yeh sun kar afsos hua · 30 sec me theek karte hain" |
| Onboarding | Encouraging · clear | "Pehlay 3 din me paas ho jayegi · pressure nahin" |
| Crisis (DMO) | Calm · authoritative | "Aap ki safety pehli priority hai · turant action liya" |
| Press | Quotable · clear | "Pakistan me AI Teacher · Pakistani teacher ki awaz me" |

### 5.4 Phrases we love

- "Bachay ke liye" (for the child)
- "Saath chalein" (let's go together)
- "Bharosa" (trust)
- "Shukriya" (thank you)
- "Phir baat hogi" (we'll talk again)
- "Yaqeen hai" (we believe)
- "Honest" (we use English word in Roman context · works)

### 5.5 Phrases we avoid

- "Best · #1 · greatest" (boastful)
- "Revolutionary · disruptive" (Silicon Valley clichés)
- "Guaranteed return" (dishonest)
- "Easy · simple" (trivializing)
- "Revolutionary AI" (overpromising)
- "We crushed it" (tone mismatch)

---

## 6 · Visual style

### 6.1 Card design (locked)

```css
.ehb-card {
  background: #FFFDF8;        /* cream panel · or dark panel */
  border-radius: 12px;
  padding: 16-24px;
  /* No drop shadows */
  /* No gradients */
}

.ehb-card-with-accent {
  /* Top stripe · 12pt height · brand color */
  /* Sharp corners · NOT rounded · accent bar fills cleanly */
}
```

**Per pitch deck QA learnings:**
- Sharp rectangles for cards with top accent strips
- Rounded rectangles only for full-color cards (no stripe)
- Accent bar 14pt height (not 12pt) to mask anti-alias gap

### 6.2 Spacing scale

```
4pt   ·  small inline gap (between badge + text)
8pt   ·  list item spacing
12pt  ·  inter-card gap
16pt  ·  card internal padding
24pt  ·  section spacing (within a page)
40pt  ·  major section break
60pt  ·  page margins (print)
```

Rule: use only these · don't invent 7pt or 23pt gaps.

### 6.3 Iconography

**V1: NO custom icons.** We use Tabler outline icons exclusively.
- `<i class="ti ti-user"></i>` style in HTML
- Single weight · outline only · no filled variants
- Size 16-20pt inline · 24pt decorative max
- Inherit color from text · don't hardcode

**Why no icons yet:** Custom icons require designer · we don't have one. Tabler is free · 5800+ icons · Pakistani readers don't care about brand-specific icons at this stage.

### 6.4 Photography (when we have it)

**Style:**
- Real Pakistani students/teachers (not stock photos)
- Natural light · warm tones
- Showing: laptop + book together · phone with EHB AI · multi-generation (siblings/parents)
- Avoid: too-perfect studio shots · models obviously posing · overly diverse "global" photos that don't read Pakistani

**Composition:**
- Subject in left third · text overlay right two-thirds
- Or full-bleed image with bottom-third text strip
- Always preserve 60% empty space for breathability

### 6.5 Diagrams (per `data_viz` rules)

For technical diagrams:
- Use 2-3 colors max · same ramp from palette
- Boxes with 4-12pt rounded corners
- Arrows in muted gray `#888780`
- Labels in 11-13pt bold
- No drop shadows · no gradients · flat aesthetic

---

## 7 · Application examples

### 7.1 WhatsApp Business profile

```
Profile name: EHB AI · Education
Category: Education
Photo: Purple square avatar with white "EHB" text
Description: "Pakistani K-12 students ke liye AI Teacher · 24/7 · ₨499/mo"
Hours: 9 AM - 9 PM PKT · Mon-Sat
```

### 7.2 Email signature

```
Muhammad Rafi
Founder & CEO · EHB AI

ehb.rafi.mr@gmail.com · +92-XXX-XXXXXXX
EHB Technologies (Pvt.) Ltd. · Islamabad · Pakistan

Pakistan ka pehla AI-Native Operating System
ehb.ai
```

### 7.3 Document footer

Every PDF · doc · slide:

```
EHB AI · [Doc title] · [date YYYY-MM-DD]
EHB Technologies (Pvt.) Ltd. · CONFIDENTIAL
```

### 7.4 Social profile (LinkedIn / Twitter)

**Bio (160 char):**
> Founder · EHB AI · Pakistani K-12 students ke liye AI Teacher 24/7 · Pre-launch · ₨50L F&F round

**Cover image:** Cream background `#F8F4ED` · centered "EHB AI" wordmark in dark with purple bar above

### 7.5 Press release header

```
For Immediate Release
[Date]

EHB AI Launches Pakistan's First AI-Native Operating System for Education

Islamabad, Pakistan — [Lead paragraph]
```

Footer:
```
About EHB AI
EHB AI (EHB Technologies (Pvt.) Ltd.) is building Pakistan's first
AI-Native Operating System. Founded by Muhammad Rafi · the company's
first product is Education AI · an AI Teacher available 24/7 for
Pakistani K-12 students. ehb.ai
```

---

## 8 · Asset checklist (build over time)

When founder hires designer · these should exist:

### Logo files
- [ ] Primary mark · purple bar · SVG · 200pt × 6pt
- [ ] Wordmark · "EHB AI" Calibri Bold · SVG · 600pt × 200pt
- [ ] Lock-up · bar + wordmark · SVG · 600pt × 220pt
- [ ] Avatar (square) · purple BG + white "EHB" · PNG · 1024×1024
- [ ] Light variant · for cream backgrounds
- [ ] Dark variant · for dark backgrounds

### Photography
- [ ] Pakistani student × 5 (different ages · genders · contexts)
- [ ] Pakistani tutor × 3 (with student)
- [ ] Pakistani family × 2 (multi-generation)
- [ ] Founder Muhammad Rafi · headshot + working
- [ ] Office / workspace × 3
- [ ] Phone-in-hand showing app × 5

### Templates
- [ ] Email template · HTML signature
- [ ] WhatsApp template thumbnails
- [ ] Twitter/LinkedIn cover images
- [ ] Investor PDF template
- [ ] Press release template
- [ ] Pitch deck variations (5-min · 30-min)

### Marketing
- [ ] Instagram story templates (10)
- [ ] WhatsApp status updates (10)
- [ ] LinkedIn carousel templates
- [ ] Pakistani parent FAQ infographic

---

## 9 · Color hex quick reference card

For rapid copy-paste · keep at desk:

```
PURPLE      #7B6EF6   primary brand
PURPLE DK   #5B4FC8   hover
EMERALD     #2BBFA0   success / good STL
AMBER       #F0A030   warning / award
ROSE        #E34F6F   error / bad STL

DARK BG     #0C0E1A   premium dark backgrounds
DARK PANEL  #13162A   dark cards
CREAM BG    #F8F4ED   marketing/investor light
CREAM PANEL #FFFDF8   light cards
TEXT DARK   #1A1D33   body on light
TEXT MUTED  #6B6F8A   captions
TEXT LIGHT  #F5F5F8   body on dark
```

---

## 10 · Update protocol

This document is **locked V1**. Changes require:

1. Founder approval (always)
2. Update CHANGE-LOG with rationale
3. Bump version (1.0 → 1.1 → 2.0)
4. Communicate to dev team in standup
5. Update theme.ts code if color/typography change
6. Re-render existing materials affected (deck · 1-pager)

**Quarterly review:** Founder + senior advisor revisit · 30 min · "Is this still us?"

---

## Version log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-09 | Initial lock · all V1 materials aligned |

---

*EHB AI · Brand Guidelines Mini v1.0 · 2026-05-09 · author: Claude*
