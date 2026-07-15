# 🎨 EHB AI · STL Display Components · Dev Team Guide

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Per founder priority:** *"AI marketplace par or kahin par jo bhi cards lagte hain · STL level show hone chahiye"*
> **Reference:** File 3 §6 (Integration Master Plan) for design rules

---

## 📦 What's New in This Drop

### Code files (drop into existing `apps/web/`):
1. **`apps/web/lib/stl/min-chain.ts`** — utility functions + types
   - `computeMinChain()` — the founder formula (MIN of all components)
   - `getRefillStatus()` — CRB cert expiry check
   - `isCardLocked()` — current user STL gate check
   - `suggestImprovementPath()` — AI Coach upgrade steps
   - `STL_GRADIENTS` — 10-level color tokens

2. **`apps/web/components/stl/StlCards.tsx`** — 10 components in one file
   - `StlBadge` (enhanced) · current user · locked · refill states
   - `StlTrustBreakdown` (MIN-chain math display)
   - `StlRefillPill` (warning + expired)
   - `ProductCard` · GoSellr items
   - `ServiceProviderCard` · doctor / lawyer / tutor / rider
   - `CourseCard` · Education lessons
   - `JobCard` · JPS postings
   - `AIToolCard` · AI Marketplace tools
   - `FranchiseCard` · Sub / Master / Country
   - `UserProfileCard` · self view

### Existing files (keep as-is):
- ✅ `apps/web/lib/stl/levels.ts` — STL canonical data (unchanged)
- ✅ `apps/web/components/ui/stl-badge.tsx` — original badge (kept · new one extends it)
- ✅ `services/api/src/services/stlService.js` — formula source (58 tests)

---

## 🎯 Founder Display Rules (LOCKED · DO NOT change)

| Rule | Detail |
|---|---|
| Every card has STL badge | Default position: top-right corner |
| Color gradient | Per 10-level ladder (L1 gray → L10 royal) |
| MIN-chain math | Final EHB-STL = MIN(all components) |
| Locked levels | L9/L10 padlock if user STL < tier · click → upgrade path |
| Refill warning | <7 days = 🟡 amber pill · expired = 🔴 red border |
| Current user | "★ YOU" badge if represents current user |
| AI tag | Show on AI-related cards |
| Drill-in | Click badge → modal with full breakdown |
| Tooltip | "STL = System Trust Level (PSS+CRB+DMO)" |
| WCAG 2.1 AA | All gradients tested for accessibility contrast |

---

## 🚀 Usage Examples

### 1. Product Card (GoSellr)

```tsx
import { ProductCard } from '@/components/stl/StlCards';

<ProductCard
  id="prod-123"
  title="Wireless Headphones · Sony WH-CH520"
  imageUrl="/images/headphones.jpg"
  price={8500}
  currency="₨"
  rating={4.5}
  reviewCount={124}
  productStl={4}
  sellerName="ElectroMart Karachi"
  sellerStl={6}
  currentUserStl={5}
  onAddToCart={() => addToCart('prod-123')}
/>
```

**What displays:**
- Image with `[Product STL: L4]` badge top-right
- Price · rating
- Trust breakdown box: Product L4 · Seller L6 · Final EHB-STL: L4 (MIN-chain)
- Add to Cart button (or "Reach L4 to unlock" if locked)

### 2. Service Provider Card (Doctor)

```tsx
<ServiceProviderCard
  id="dr-ali-khan"
  name="Dr. Ali Khan"
  specialty="Cardiologist"
  location="DHA Lahore"
  rating={4.9}
  reviewCount={87}
  providerStl={7}
  pssLevel={8}
  crbCert="Cardiology · 2026"
  crbExpiry="2027-01-15"
  currentUserStl={5}
  onBook={() => bookConsultation('dr-ali-khan')}
/>
```

**What displays:**
- Avatar + name + specialty
- `[STL: L7 PRO]` badge prominent
- Trust box: STL L7 · CRB ✓ Cardiology 2026 · PSS L8 · Refill in 60d
- Book consultation CTA

### 3. Course Card (Education V1 priority)

```tsx
<CourseCard
  id="math-class5-ch4"
  title="Fractions Explained"
  subject="Math"
  classGrade="Class 5"
  chapter="Chapter 4"
  coverEmoji="🧮"
  tutorName="Salman Ahmad"
  tutorStl={6}
  institutionName="ABC Academy"
  institutionStl={7}
  courseStl={5}
  progressPct={60}
  currentUserStl={3}
  onResume={() => navigate('/education/learn/math-class5-ch4')}
/>
```

**What displays:**
- 🧮 emoji top-left + STL badge top-right
- Subject · Class · Last chapter
- Trust box: Course L5 · Tutor L6 · Inst L7 · Final EHB-STL L5
- Progress bar (60%)
- Resume button

### 4. Job Card (JPS)

```tsx
<JobCard
  id="job-456"
  title="Software Engineer"
  companyName="TechCo Pakistan"
  employerStl={6}
  location="Karachi"
  jobType="full-time"
  salaryRange={{ min: 150000, max: 250000, currency: '₨' }}
  requiredStl={4}
  requiredCrb={3}
  requiredPss={3}
  currentUserStl={5}
  onApply={() => applyJob('job-456')}
/>
```

**What displays:**
- Title + company + Employer STL badge
- Location · job type · salary range
- Requirements box: Min STL · Min CRB · Min PSS
- Apply button (enabled if user STL ≥ required)

### 5. AI Tool Card (AI Marketplace)

```tsx
<AIToolCard
  id="listing-checker"
  name="Listing Quality Checker"
  emoji="🎯"
  description="AI scores your listing 0-100 + 3 suggestions to improve."
  minStl={1}
  freeQuotaPerDay={3}
  paidTier="Pro+"
  sourceStl={7}
  currentUserStl={2}
  onTry={() => router.push('/ai-marketplace/listing-checker')}
/>
```

**What displays:**
- 🎯 emoji + Min STL gate badge
- Tool name + description
- Access box: Min STL · Free quota · Paid tier · Source STL
- Try now button

### 6. Franchise Card

```tsx
<FranchiseCard
  id="abc-academy-isb"
  name="ABC Academy"
  type="Sub-Academy"
  industry="Education"
  location="Islamabad"
  ownerStl={8}
  facultyAvgStl={6}
  complianceScore={95}
  operationsScore={90}
  membersCount={12}
  studentsCount={145}
  revenueMtd={840000}
  currency="₨"
  onView={() => navigate('/franchise/abc-academy-isb')}
/>
```

**What displays:**
- Type + Industry + Location
- Final Sub STL badge (computed via MIN-chain)
- Breakdown: Owner L8 · Faculty L6 · Compliance 95 · Operations 90 → Final L6
- Stats: 12 members · 145 students · ₨ 840,000 MTD
- View dashboard CTA

### 7. User Profile Card (self view)

```tsx
<UserProfileCard
  userId="user-salman"
  name="Salman Ahmad"
  handle="salman_a"
  pss={4}
  pssDetails="CNIC ✓ · address ✓"
  crb={2}
  crbCertCount={1}
  dmo={8}
  dmoStatus="clean"
  memberSince="Apr 2026"
  streak={7}
  badgesEarned={5}
  badgesTotal={10}
  onImprove={() => askAiCoach('how to grow my STL')}
/>
```

**What displays:**
- Avatar + name + member since
- Final STL big badge (with "★ YOU" marker)
- Breakdown: PSS L4 (CNIC ✓) · CRB L2 (1 cert) · DMO L8 (✓ clean)
- Streak 🔥 7 · Badges 5/10
- "How to grow my STL?" → AI Coach modal

---

## 📐 Layout Recommendations

### On `/education` (subject grid)
Use `<CourseCard>` per subject. Show 3-column grid desktop · 1-column mobile.

### On `/gosellr` (product listings)
Use `<ProductCard>` per product. 4-column grid desktop · 2-column mobile.

### On `/ai-marketplace` (5 use-case rows)
Use `<AIToolCard>` per tool. Horizontal scroll rows per category.

### On `/jobs` (job board)
Use `<JobCard>` in vertical list. Filters at top.

### On `/franchise` (apply / view)
Use `<FranchiseCard>` for both lists and detail view.

### On `/profile` (user self)
Use `<UserProfileCard>` as hero · 2-3 columns of widgets below.

### On `/seller/[id]` (provider profile)
Use `<ServiceProviderCard>` as hero · then services grid.

---

## 🛡️ Safety Rules (carry forward · DO NOT bypass)

Per File 3 §6 + AI-Ocean Lock + F.13/F.21/F.24:

1. **STL formula sacred** · use only `computeMinChain()` · don't write custom math
2. **Locked tiers** · respect `isCardLocked()` · don't bypass even for admins
3. **Refill warnings** · always shown · never suppressed
4. **Sensitive subjects** · NEVER on these cards · route to human (per F.21 §4.5)
5. **MIN-chain rule** · displayed on every card · never hidden
6. **Color contrast** · WCAG 2.1 AA · don't change gradients without accessibility re-test

---

## 🎨 Theme Integration

Components use existing theme tokens from `apps/web/lib/dmo/theme.ts`:
- `--bg-card: #13162A`
- `--accent-primary: #7B6EF6`
- `--accent-teal: #2BBFA0`
- `--accent-amber: #F0A030`

For franchise pages → automatic switch to **iOS Classic + Diamond** style (plastic-coated · gloss).

---

## 🧪 Testing

### Unit tests (suggested · per dev team Sprint S1)
```ts
// __tests__/min-chain.test.ts
import { computeMinChain, computeStlScore, scoreToLevel } from '@/lib/stl/min-chain';

test('MIN-chain returns lowest', () => {
  expect(computeMinChain({ productStl: 4, sellerStl: 6 })).toBe(4);
});

test('STL formula matches gold-master', () => {
  // Mirrors services/api/src/services/stlService.test.js
  expect(computeStlScore({ pss: 8, crb: 8, dmo: 8 })).toBe(80);
  expect(scoreToLevel(80)).toBe(9); // L9 ELITE
});
```

### Visual regression (Sprint S6)
- Storybook stories for each card type
- Light/dark mode screenshots
- Mobile breakpoint screenshots

---

## 📦 Deliverable Locations

```
apps/web/
├── lib/
│   └── stl/
│       ├── levels.ts          ← existing (canonical data)
│       └── min-chain.ts       ← NEW (utilities + types)
└── components/
    ├── ui/
    │   └── stl-badge.tsx      ← existing (kept)
    └── stl/
        └── StlCards.tsx       ← NEW (all 10 components)

_master-3/
└── 04-STL-DISPLAY-COMPONENTS-GUIDE.md   ← THIS FILE
```

---

## 🔁 Sprint S1 Action Items (dev team)

When dev team boots codebase:

1. ✅ Components already in place (this drop)
2. Run `pnpm install` (rebuilds node_modules)
3. Run `pnpm test` (verify nothing broke)
4. Open `/education` · replace existing subject cards with `<CourseCard>`
5. Open `/gosellr` · replace existing product cards with `<ProductCard>`
6. Open `/seller/[id]` · use `<ServiceProviderCard>`
7. Open `/profile` · use `<UserProfileCard>`
8. Open `/ai-marketplace` · use `<AIToolCard>`
9. Visual QA · screenshot every page
10. Founder demo

---

## 🟡 Founder Note

Aap ka explicit priority tha:
> *"AI marketplace par or kahin par jo bhi cards lagte hain · STL level show hone chahiye"*

✅ **Done.** 7 card types · 10 components · 1 utility file. Sab cards me STL display universal hai · MIN-chain math automatic hai · refill warnings · locked tiers · current user marker · sab built-in.

Dev team ko bas **drop in + import** karna hai. Architecture · color codes · safety locks · sab pre-set.

---

*EHB AI · STL Display Components Guide · v1.0 · 2026-05-08 · author: Claude*
