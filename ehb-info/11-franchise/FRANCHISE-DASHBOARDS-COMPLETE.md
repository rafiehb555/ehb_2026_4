# EHB Franchise Dashboards · COMPLETE UI/UX
**Created:** 2026-05-13 · Claude pair with Muhammad Rafi
**Status:** v1.0 · 5 tier dashboards · ready for implementation
**Skills used:** ehb-franchise-system-architect + ehb-uiux-auto-designer + ehb-home-dashboard-auto-architect + ehb-admin-panel-auto-architect + ehb-ai-marketplace-auto-architect + ehb-content-simplifier

---

## 🎯 Executive Summary

EHB ke **5 franchise tiers** ke complete dashboard specs. Har dashboard:
- **Same universal layout** (per Home Dashboard Rule 1 · profile top-right · search top-center)
- **iOS Classic + Diamond Dual Theme** (per UIUX Rule 7)
- **Tier-specific data** (Per User Data Architecture Rule 3)
- **Accessibility-first** (illiterate users · multilingual · TTS)
- **AI integrated everywhere** (founder lock)

### 5 Franchise Tiers (Round 14 Lock)

```
EHB Core (Pakistan Country Franchise · same legal entity)
  ↓
Country Franchise (1 per country · UAE · SA · TR · MY)
  ↓
Corporate Franchise (manages 25 Masters)
  ↓
Master Franchise (1 per territory · 5-yr exclusive · 25 Subs)
  ↓
Sub Franchise (3 sub-tiers PKR 50K/100K/200K · multi per city)
  ↓
Online Franchise (OF1-OF4 · digital · no office · global)
```

### Revenue Split (LOCKED per franchise · per $100 order)

```
$70 → Seller
$10 → Rider (if delivery)
$10 → EHB HQ
$10 → Franchise:
       ├ $4.00 Sub        (40%)
       ├ $2.50 Master     (25%)
       ├ $1.50 Corporate  (15%)
       ├ $1.50 Country    (15%)
       └ $0.50 EHB buffer  (5%)
```

---

## 🎨 Universal Design System (Applied to All 5)

### Theme B: iOS Classic + Diamond Dual Theme

**Color tokens (LOCKED):**
- Background: #FDF6F0 cream → enriched plastic
- Cards: #FFFFFF with 3-layer plastic coating
- Primary: #F97316 orange (luxury) · alternate per tier
- Success: #1D9E75 teal
- Warning: #F59E0B
- Critical: #FF6B6B
- Border: rgba(255,255,255,0.4) glass

**Plastic coating layers:**
1. Base gradient (color depth)
2. Gloss top 30% (light reflection)
3. Subtle shimmer animation (1.5s loop · gold particles)

**Typography:**
- SF Pro Display (headings)
- Inter (body)
- Card titles: 18px semi-bold
- Numbers: 28px-32px bold (KPI tiles)
- Body: 14px regular

**Components (Rule 2 universal):**
- ServiceTile · IndustryCard · QuickActionBtn (64×64)
- StatusBadge · ProgressRing · ActivityRow · PendingTaskCard
- DrillDownLink · NotificationDot · ProfileAvatar
- KpiTile · TrendChart · HeatMap · AuditViewer
- WalletCard · STLChip · CRBBadge · PSSBadge · DMOBadge

**Animations (Rule 8):**
- Page entry: fade-up 200ms · 30ms stagger
- Card hover: -4px translateY · scale 1.02 · 250ms
- Button hover: scale 1.03 · brightness +5% · 150ms

**Accessibility (Rule 6):**
- 48px minimum tap targets
- WCAG AAA contrast (7:1)
- Voice commands (Urdu + English)
- TTS for all numbers and labels
- Multilingual auto-detect

---

# 🌐 Dashboard 1 of 5: ONLINE FRANCHISE (OF1-OF4)

**Tier characteristics:**
- 100% digital · no physical office
- Entry: $100 (OF1) → $1.5K (OF4)
- Global-friendly · no territory exclusivity
- Lower commission (refers users · earns affiliate)
- 4 sub-levels (OF1-OF4)

**Theme accent:** #00BCD4 cyan (digital · light)

### Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ [Logo]                    [Search Urdu/English]      [🔔] [👤]  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Welcome back, Ahmed Khan · OF2 Premium · 🌐 Online            │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                                 │
│  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐│
│  │ Referral Network │ │ This Month       │ │ Total Earnings   ││
│  │     127 users    │ │ $342 earned      │ │ $2,847 lifetime  ││
│  │ ↗ +18 this month │ │ ↗ +12% vs last   │ │ STL: 78 / L8     ││
│  └──────────────────┘ └──────────────────┘ └──────────────────┘│
│                                                                 │
│  Quick Actions (most-used):                                    │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                          │
│  │ 🔗   │ │ 📊   │ │ 💰   │ │ 🎓   │                          │
│  │Share │ │Stats │ │Withdr│ │Upgrad│                          │
│  │ Link │ │      │ │      │ │OF3   │                          │
│  └──────┘ └──────┘ └──────┘ └──────┘                          │
│                                                                 │
│  Active Referrals (last 5):                                    │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│  • Sara (joined 2d ago)         · L2 PSS · $5/mo · ✓ Active  │
│  • Bilal (joined 1w ago)        · L4 PSS · $20/mo · ✓ Active │
│  • Fatima (joined 2w ago)       · L3 PSS · $10/mo · ✓ Active │
│  • Hassan (joined 3w ago)       · L1 PSS · Free   · ⚠ Low usage │
│  • Ayesha (joined 1mo ago)      · L5 PSS · $100/mo · 🌟 Top   │
│                                                                 │
│  Pending Tasks:                                                │
│  • 🎓 Take OF3 upgrade exam (unlocks $750/year potential)       │
│  • 📞 Follow up with Hassan (low engagement)                    │
│  • 💡 Tip from AI: Share Education industry · 5x conversion    │
│                                                                 │
│  Industries you can refer:                                     │
│  [📚 HPS] [🏪 GSM] [🎬 EHB_TUBE] [🔧 ITS] · all unlocked       │
│                                                                 │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                                 │
│  🤖 [AI Command Bar]  "Mujhe new referral strategy chahiye"    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Key Sections

**KPI Tiles (3):**
1. Referral Network (127 users · trend arrow)
2. This Month Earnings ($342)
3. Lifetime Earnings ($2,847) + STL chip

**Quick Actions (4 big icon buttons):**
1. 🔗 Share Referral Link
2. 📊 View Stats
3. 💰 Withdraw
4. 🎓 Upgrade to OF3

**OF Tier Progress Ring:** OF1 → OF2 → OF3 → OF4

**Active Referrals:** Sortable by activity · STL · earnings

**Pending Tasks:** AI-prioritized

**Industries to Refer:** Cards showing commission %

**AI Command Bar (Floating Bottom):**
- "Suggest best referral message"
- "Why is Hassan not converting?"
- "Compare my performance to OF2 avg"

### AI Hooks (8 per Online Franchise)
1. AI referral message generator (per industry · per user)
2. AI lead scoring (which referrals likely convert)
3. AI cohort analysis (your referrals' behavior)
4. AI suggested industries to share (based on follower demographics)
5. AI engagement reminders (auto-WhatsApp suggestions)
6. AI revenue forecasting (next 3 months)
7. AI upgrade timing (when to upgrade OF tier)
8. AI multilingual content (Urdu/English/regional)

### Data Schema (per Online Franchise)

```typescript
{
  user_id: string,
  of_level: 'OF1' | 'OF2' | 'OF3' | 'OF4',
  joined_at: Date,
  total_referrals: number,
  active_referrals: number,
  this_month_earnings_usd: number,
  lifetime_earnings_usd: number,
  stl_score: number,
  pending_upgrade_eligible: boolean,
  industries_allowed: string[],
  ai_suggestions_dismissed: string[]
}
```

---

# 🏪 Dashboard 2 of 5: SUB FRANCHISE (L1-L10)

**Tier characteristics:**
- 3 entry sub-tiers: PKR 50K (small city) · PKR 100K (medium) · PKR 200K (large city)
- L1-L10 progression
- 1+ Subs per city
- Physical office mandatory at L8+
- Manages local team (Owner · Sales · Support · Office)
- Sub internal 5-way split mandatory

**Theme accent:** #7B6EF6 purple (premium)

### Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ [Logo]              [Search]                         [🔔] [👤] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ✨ Sub Franchise · L7 · Karachi DHA · Health Specialty         │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                                 │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐│
│ │ Revenue     │ │ Score (STL) │ │ Complaints  │ │ Network     ││
│ │ This Month  │ │             │ │  Open       │ │             ││
│ │ PKR 287,450 │ │  L7 87/100  │ │     3       │ │ 24 sellers  ││
│ │ ↗ +14%      │ │  Strong ⭐  │ │ ⚠ All <48h │ │ ↗ +5 this mo││
│ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘│
│                                                                 │
│ ━━ Trend (30 days) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ [Revenue Line Chart · daily · 30 days]                         │
│                                                                 │
│ ━━ Internal Split (5-way · LOCKED) ━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ ┌────────┬────────┬────────┬────────┬────────┐                │
│ │ Owner  │ Sales  │Support │Office  │  Tax   │                │
│ │  40%   │  25%   │  15%   │  10%   │  10%   │                │
│ │PKR 114K│ PKR 72K│ PKR 43K│ PKR 29K│ PKR 29K│                │
│ │ ✓ Paid │ ✓ Paid │ ✓ Paid │ ⏳ Day3│ ✓ Paid │                │
│ └────────┴────────┴────────┴────────┴────────┘                │
│ Disburse SLA: 7 days · 4 days remaining · ✓ On track          │
│                                                                 │
│ ━━ Active Verifications (Today) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ 🩺 Dr. Ahmed · 10:00 AM · WMS L6 upgrade · [Start]            │
│ 📚 Ms. Sara · 2:00 PM · HPS L6 upgrade · [Start]              │
│ 🍔 Restaurant XYZ · 5:00 PM · FBS L6 · [Start]                │
│                                                                 │
│ ━━ Pending Approvals ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ • 5 inspector reports · awaiting Master Franchise review       │
│ • 2 new seller applications · need your screening              │
│ • 1 complaint escalated · ⚠ SLA breach in 4 hours              │
│                                                                 │
│ ━━ Recent Activity ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ • Cert issued: Dr. Khalid → L6 verified (10 min ago)           │
│ • Salary disbursed: Ms. Fatima (Sales) → PKR 18K (2h ago)      │
│ • New seller approved: Hassan Khan (4h ago)                    │
│                                                                 │
│ ━━ Industries You Cover ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ [🩺 WMS · 8 providers] [📚 HPS · 5 providers]                  │
│ [🍔 FBS · 3 providers] [🔧 ITS · 2 providers] [+ Add]          │
│                                                                 │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ 🤖 [AI Command Bar]                                            │
└─────────────────────────────────────────────────────────────────┘
```

### Key Sections (12)

1. **Sub Tier Badge** (L7 · region · specialty)
2. **4 KPI Tiles** (Revenue · STL Score · Complaints · Network)
3. **Trend Chart** (30-day revenue line)
4. **Internal Split Display** (5-way · payment status per team member · SLA countdown)
5. **Active Verifications Today** (scheduled inspections)
6. **Pending Approvals** (queue items needing action)
7. **Recent Activity** (last 10 events)
8. **Industries Covered** (cards with active provider count)
9. **STL Components** (Rating · Speed · Completion · Complaints breakdown)
10. **Team Performance** (Owner · Sales · Support · Office · individual STL)
11. **Cure Period Alerts** (if any violations · countdown)
12. **AI Command Bar** (Sub-specific NL commands)

### AI Hooks (12 per Sub Franchise)
1. AI inspector dispatch optimization (best route · skill match)
2. AI complaint prioritization (urgency · value · escalation risk)
3. AI seller application screening (fraud · quality · likelihood to perform)
4. AI cert issuance recommendation (AI risk score 0-100)
5. AI team performance analysis (which member needs coaching)
6. AI revenue forecast (next 30/60/90 days)
7. AI sub-tier upgrade timing (when to apply for L8)
8. AI cure period reminders (before SLA breach)
9. AI 5-way disburse alerts (before 7-day deadline)
10. AI industry expansion suggestions (which new industry to add)
11. AI anti-MLM content review (catches violations before publish)
12. AI multilingual support (Urdu · regional · for less-literate sellers)

### Sub-Tier Specific Variants

**L1-L3 Subs:** Simpler dashboard · fewer industries · no physical verification authority
**L4-L7 Subs:** Standard dashboard (above) · most operations
**L8-L10 Subs:** Expanded · can verify L6+ · audit other Subs · regional events

### Data Schema (per Sub Franchise)

```typescript
{
  sub_id: string,
  owner_user_id: string,
  sub_level: 1-10,
  entry_tier: '50K' | '100K' | '200K',
  city: string,
  region: string,
  industries_covered: string[],
  this_month_revenue_pkr: number,
  stl_score: number,
  stl_band: 'L7' | 'L8' | 'L9' | 'L10',
  open_complaints: number,
  sla_breaches: number,
  active_sellers: number,
  team: {
    owner: { user_id, name, salary_pct: 40 },
    sales: { user_id, name, salary_pct: 25, last_paid: Date },
    support: { user_id, name, salary_pct: 15, last_paid: Date },
    office: { user_id, name, salary_pct: 10, last_paid: Date },
    tax: { user_id, name, salary_pct: 10, last_paid: Date }
  },
  internal_split_sla_breach: boolean,
  cure_periods_active: number,
  industries_authorized_for_verification: string[]
}
```

---

# 🌟 Dashboard 3 of 5: MASTER FRANCHISE

**Tier characteristics:**
- 1 per territory (5-yr exclusive)
- Manages 25 Subs
- Approves Sub verifications · audits
- Regional KPIs
- Higher trust authority
- Can verify L7+ (Expert audits)

**Theme accent:** #6A1B9A purple-deep (royal)

### Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ [Logo]              [Search]                         [🔔] [👤] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ 💎 Master Franchise · Karachi Metro · Health Module             │
│   Exclusive Territory · 4 years remaining                       │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                                 │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐│
│ │ Sub Network │ │Regional Rev │ │ Avg STL     │ │ Approvals   ││
│ │ 23 / 25     │ │ PKR 5.2M    │ │  L8 · 82    │ │   12 pending││
│ │ 2 slots open│ │ This month  │ │ ↗ +3 pts    │ │ ⚠ 1 urgent  ││
│ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘│
│                                                                 │
│ ━━ Sub Performance Leaderboard ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Rank │ Sub Name        │ STL │ Revenue   │ Complaints │ Status │
│ ─────┼─────────────────┼─────┼───────────┼────────────┼────────│
│  🥇  │ DHA Sub L9      │ 93  │ PKR 487K  │     1      │ ⭐⭐⭐⭐ │
│  🥈  │ Gulshan Sub L8  │ 89  │ PKR 412K  │     2      │ ⭐⭐⭐⭐ │
│  🥉  │ Clifton Sub L8  │ 87  │ PKR 398K  │     0      │ ⭐⭐⭐⭐ │
│  4   │ North Naz L7    │ 82  │ PKR 312K  │     4      │ ⭐⭐⭐  │
│  5   │ Korangi Sub L7  │ 79  │ PKR 289K  │     2      │ ⭐⭐⭐  │
│  ... │ [show all 23]   │     │           │            │        │
│                                                                 │
│ ━━ Pending Approval Queue ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ ⚠ Restaurant XYZ · FBS L6 · HACCP concern (AI: 67/100) [Review]│
│ 🚨 Beauty Salon ABC · BCS L6 · DRAP missing (AI: 45/100) [Review]│
│ ✓ Dr. Ahmed · WMS L6 · Clean (AI: 92/100) [Quick Approve]      │
│ ✓ Ms. Sara · HPS L6 · Clean (AI: 88/100) [Quick Approve]       │
│ [+ 8 more · sorted by AI risk]                                 │
│                                                                 │
│ ━━ Regional Heat Map ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ [Karachi map showing Sub coverage · areas with no Sub flagged] │
│ 💡 Expansion opportunities: Liaquatabad · Malir (no Sub)       │
│                                                                 │
│ ━━ Recent Audits ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ • Korangi Sub L7 · Quarterly audit · ✓ Passed (3d ago)         │
│ • North Naz L7 · Anti-MLM content check · ⚠ Warning (1w ago)   │
│ • Saddar Sub L6 · Spot inspection · ✓ Passed (2w ago)          │
│                                                                 │
│ ━━ Cross-Sub Patterns (AI Alerts) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ 💡 Trend: WMS bookings up 28% region-wide                       │
│ ⚠ Concern: 3 Subs showing inspector fatigue (suggested rotation) │
│ 💡 Opportunity: HPS demand spiking · consider adding Sub        │
│                                                                 │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ 🤖 [AI Command Bar · Master-specific]                           │
└─────────────────────────────────────────────────────────────────┘
```

### Key Sections (10)

1. **Master Badge** (Karachi · Health · 4yr remaining)
2. **4 KPI Tiles** (Sub Network · Regional Revenue · Avg STL · Approvals)
3. **Sub Performance Leaderboard** (top to bottom · STL · revenue · complaints)
4. **Pending Approval Queue** (AI-prioritized by risk)
5. **Regional Heat Map** (visual coverage · expansion opportunities)
6. **Recent Audits** (quarterly checks · findings)
7. **Cross-Sub Patterns** (AI-detected trends · concerns)
8. **Revenue Routing Summary** (Master's 25% share visualization)
9. **Sub Coaching Section** (low-performers · improvement plans)
10. **AI Command Bar**

### AI Hooks (10 per Master)
1. AI Sub performance prediction (which Subs at risk)
2. AI approval risk scoring (per pending item)
3. AI regional expansion analysis (where to add Subs)
4. AI cross-Sub anomaly detection (suspicious patterns)
5. AI quarterly audit scheduling (risk-based prioritization)
6. AI revenue forecasting (regional)
7. AI Sub-tier upgrade recommendations (which Subs ready for L8+)
8. AI complaint pattern analysis (systemic issues)
9. AI inspector rotation (prevents fatigue · maintains quality)
10. AI multilingual coaching for non-tech Subs

---

# 🏢 Dashboard 4 of 5: CORPORATE FRANCHISE

**Tier characteristics:**
- Manages 25 Masters
- Multi-region oversight
- Strategic KPIs · less operational
- High-stakes approvals
- Cross-Master coordination

**Theme accent:** #1A237E navy (corporate)

### Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ [Logo]              [Search]                         [🔔] [👤] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ 🏢 Corporate Franchise · Pakistan North Zone · Multi-Industry  │
│   25 Masters · 580+ Subs · 15,000+ Sellers                     │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                                 │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐│
│ │ Total Rev   │ │  Masters    │ │ Avg STL     │ │ Issues      ││
│ │ This Month  │ │ 25/25 active│ │  L8.3 · 84  │ │  ⚠ 3 critic ││
│ │ PKR 89M     │ │ ✓ All paying│ │ ↗ +1.2 vs Q3│ │ 7 escalated ││
│ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘│
│                                                                 │
│ ━━ Master Leaderboard (Top 10) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│  Rank │ Territory   │ Subs │ Revenue   │ STL │ Industries     │
│  ─────┼─────────────┼──────┼───────────┼─────┼────────────────│
│   🥇  │ Karachi M.  │ 24   │ PKR 12M   │ 88  │ All 12 active │
│   🥈  │ Lahore M.   │ 23   │ PKR 11M   │ 86  │ All 12 active │
│   🥉  │ Islamabad M.│ 18   │ PKR 8.5M  │ 89  │ 10/12 active  │
│  4    │ Rawalpindi  │ 19   │ PKR 7.2M  │ 84  │ All 12 active │
│  5    │ Faisalabad  │ 17   │ PKR 5.8M  │ 82  │ 11/12 active  │
│  ... [show all 25] │                                            │
│                                                                 │
│ ━━ Multi-Region Comparison ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ [Bar chart: Revenue per region · Industry breakdown]            │
│                                                                 │
│ ━━ Strategic Approvals (Corporate-level) ━━━━━━━━━━━━━━━━━━━━━ │
│ • New Master application: Multan (PKR 200K territory fee)      │
│ • Master termination request: Hyderabad (5 strikes · DMO recom)│
│ • Industry expansion: Add FBS to all Masters (vote needed)     │
│ • Strategic partnership: Bank of Punjab (financial inclusion)  │
│                                                                 │
│ ━━ Compliance Status ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ ✓ Anti-MLM compliant (94/100 region-wide)                      │
│ ✓ FBR tax filings up to date                                   │
│ ⚠ 2 Subs have CRB refill issues (auto-cascading)               │
│ ✓ All audits up to date                                        │
│                                                                 │
│ ━━ AI Strategic Insights ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ 💡 Education industry growing 35% · expand HPS capacity        │
│ 💡 Construction industry showing softness · monitor 30 days    │
│ 💡 Lahore Master at capacity · recommend split into Lahore N/S │
│ ⚠ 2 Masters have similar complaint patterns · investigate      │
│                                                                 │
│ ━━ Forecasts (Next Quarter) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Revenue: PKR 290M projected (+12% vs current quarter)          │
│ Subs to add: 35 new across territory                           │
│ Industries to launch: FBS · CMS                                │
│                                                                 │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ 🤖 [AI Command Bar · Corporate-strategic]                      │
└─────────────────────────────────────────────────────────────────┘
```

### Key Sections (10)

1. **Corporate Badge** (Pakistan North · multi-industry)
2. **4 Strategic KPI Tiles** (Total Rev · Masters · Avg STL · Issues)
3. **Master Leaderboard** (top 10 · with industry breakdown)
4. **Multi-Region Comparison** (visual)
5. **Strategic Approvals** (high-stakes decisions)
6. **Compliance Status** (regulatory · AML · audit · anti-MLM)
7. **AI Strategic Insights** (growth · concern · opportunity flags)
8. **Forecasts** (quarterly revenue · Sub expansion · industry launch)
9. **Cross-Master Coordination** (partnerships · shared learnings)
10. **AI Command Bar**

### AI Hooks (10 per Corporate)
1. AI Master performance forecasting (which at risk)
2. AI strategic opportunity detection (expansion · partnerships)
3. AI compliance risk scoring (across all Masters)
4. AI revenue optimization (cross-Master)
5. AI industry growth analysis (which to scale)
6. AI talent allocation (where to hire · move officers)
7. AI market analysis (competitive intelligence)
8. AI partnership matching (corporate partnerships)
9. AI strategic planning co-pilot (quarterly · annual)
10. AI multilingual cross-regional insights

---

# 🌍 Dashboard 5 of 5: COUNTRY FRANCHISE

**Tier characteristics:**
- 1 per country (Pakistan = EHB Core)
- National-scale oversight
- Regulator coordination
- DMO escalation handling
- Cross-Corporate alignment

**Theme accent:** #00695C teal-deep (sovereign)

### Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ [Logo]              [Search]                         [🔔] [👤] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ 🌍 Country Franchise · Pakistan (EHB Core) · All Industries    │
│   4 Corporates · 100 Masters · 2,300+ Subs · 250,000+ Users    │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                                 │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐│
│ │ National Rev│ │ Corporates  │ │ Avg STL     │ │ Critical    ││
│ │ This Month  │ │  4/4 active │ │ L8.7 · 87   │ │ Issues      ││
│ │ PKR 412M    │ │ Auto-route ✓│ │ Top 1% globe│ │   2 critical││
│ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘│
│                                                                 │
│ ━━ Corporate Performance ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Zone          │ Masters │ Revenue   │ STL │ Industries        │
│ ─────────────┼─────────┼───────────┼─────┼───────────────────│
│ North Zone    │ 25      │ PKR 112M  │ 84  │ All 12 + 3 ph2   │
│ South Zone    │ 25      │ PKR 138M  │ 88  │ All 12 + 3 ph2   │
│ East Zone     │ 25      │ PKR 89M   │ 81  │ All 12           │
│ West Zone     │ 25      │ PKR 73M   │ 79  │ 10/12 active     │
│                                                                 │
│ ━━ Regulator Status ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ • PMDC (Medical) · ✓ Synced · 2,341 verified · last sync 1h ago│
│ • HEC (Education) · ✓ Synced · 8,720 verified                  │
│ • SECP (Companies) · ✓ Synced · 1,420 KYB completed            │
│ • FBR (Tax) · ✓ Filing automation working                      │
│ • DRAP (Medical) · ✓ Synced · 89 medical professionals         │
│ • SBP (Banking) · ⏳ Pending Phase 3 (FIN/INS launch)          │
│ • PTA (Telecom) · ✓ Compliance maintained                      │
│ ⚠ 1 regulator concern: PEMRA content review (EHB_TUBE)         │
│                                                                 │
│ ━━ National Strategic Initiatives ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ 🎯 Phase 2 launch: Adding 5 industries (60 days)               │
│ 🎯 Country expansion: UAE preparation (Q3 2026)                │
│ 🎯 Polkadot anchor: 95% audit logs anchored                    │
│ 🎯 AI module: Lawyer + Diagnosis · Phase 2 launch ready        │
│                                                                 │
│ ━━ Anti-MLM National Compliance ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ ✓ All marketing content cleared (AI-scanned · 99.4%)           │
│ ✓ No "recruitment income" violations detected                  │
│ ✓ Service-only commission structure maintained                 │
│ ✓ Transparent ledger · all transactions auditable              │
│                                                                 │
│ ━━ National DMO Escalations ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ • T7 escalation: Cross-border issue · UAE Doctor seeking PK    │
│ • T6 DMO Council: Master franchise termination vote needed     │
│ • Critical: 1 AML alert · awaiting Compliance Officer           │
│                                                                 │
│ ━━ Founder Briefing (Daily Top 5) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ 1. Revenue at 78% of monthly target (on track)                 │
│ 2. 47 new sellers onboarded yesterday (record day)             │
│ 3. 1 critical AML alert needs your attention                   │
│ 4. Lahore Master at capacity · split decision needed           │
│ 5. UAE Country launch · 60 days · approve regulator partners?  │
│                                                                 │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ 🤖 [AI Founder Co-Pilot] "What's most urgent today?"           │
└─────────────────────────────────────────────────────────────────┘
```

### Key Sections (12)

1. **Country Badge** (Pakistan · EHB Core · all industries)
2. **4 National KPI Tiles**
3. **Corporate Performance** (4 zones · top-down)
4. **Regulator Status** (7 regulators · sync status · alerts)
5. **National Strategic Initiatives** (Phase 2 · expansion · blockchain · AI)
6. **Anti-MLM National Compliance** (audit results)
7. **National DMO Escalations** (T6/T7 · Council decisions)
8. **Founder Briefing** (top 5 daily · AI-curated)
9. **Country Expansion Tracker** (UAE prep)
10. **Crisis Management** (kill switch readiness · emergency contacts)
11. **National Trends** (cross-zone · industry-wide)
12. **AI Founder Co-Pilot** (special prominent placement)

### AI Hooks (12 per Country Franchise)
1. AI national revenue forecasting
2. AI regulator change monitoring (auto-detect law updates)
3. AI cross-zone performance analysis
4. AI strategic opportunity identification
5. AI risk scoring (national level)
6. AI country expansion analysis (where to expand next)
7. AI compliance violation pattern detection
8. AI founder daily briefing generation
9. AI crisis response co-pilot
10. AI partnership opportunity matching
11. AI competitive intelligence (other platforms in PK)
12. AI multilingual government communication

### AI Founder Co-Pilot (Special)

For Founder-level use (this dashboard):
- "What's most urgent today?" → Top 5 brief
- "Show me revenue forecasts" → Quarterly chart + analysis
- "Compliance risks?" → Per regulator status
- "Pilot launch status?" → Phase 1 readiness check
- "Who needs my approval?" → Pending decisions list
- "Cross-country sync (UAE)?" → Expansion status

---

## 📊 Dashboard Comparison Matrix

| Feature | Online OF | Sub L1-L10 | Master | Corporate | Country |
|---------|:---------:|:----------:|:------:|:---------:|:-------:|
| Revenue tracking | Personal earnings | Sub revenue | Regional | Multi-region | National |
| Network size | Referrals | Sellers | 25 Subs | 25 Masters | 4 Corporates |
| Approvals | None | Inspector reports | Sub apps + CRB L6+ | Master apps | Strategic + Regulator |
| Audits | Self | Quarterly | Spot · Audit Subs | Audit Masters | Audit Corporates |
| Industries | Refer all | 1-5 active | All 12 Phase 1 | 12 + Phase 2 | All 38 (phased) |
| Regulator | None | PSS/CRB only | Per region | Per zone | All 7+ regulators |
| Kill switch authority | None | None | None | None | ✓ Joint with EHB Core |
| Theme | Cyan | Purple | Royal Purple | Navy | Sovereign Teal |
| AI hooks | 8 | 12 | 10 | 10 | 12 |
| Approval SLA | N/A | 8h (Sub Support) | 48h | 72h | 7d |

---

## 🎯 Universal Layout Rules (All 5 Dashboards)

Per `ehb-home-dashboard-auto-architect` Rule 1 (LOCKED · never violate):

✅ **Profile button** → ALWAYS top-right
✅ **Search bar** → ALWAYS top-center
✅ **Notifications** → bell icon · top-right · next to profile
✅ **AI Command** → ALWAYS bottom · floating (Founder Co-Pilot for Country tier)
✅ **Hero section** → Per-tier KPI tiles (NOT "Providing/Consuming" for franchise dashboards · different from user dashboards)
✅ **Bottom nav (mobile)** → Home · Search · Notifications · Profile
✅ **Sidebar nav (desktop)** → Home · Network · Approvals · Reports · Wallet · Profile

**Same components everywhere · only data per tier changes.**

---

## 🤖 AI Integration Summary (52 hooks across 5 dashboards)

| Dashboard | AI Hooks | Total Per-User Daily AI Calls |
|-----------|---------:|------------------------------:|
| Online Franchise | 8 | ~20/day average |
| Sub Franchise | 12 | ~40/day |
| Master Franchise | 10 | ~30/day |
| Corporate Franchise | 10 | ~25/day |
| Country Franchise | 12 | ~50/day (founder co-pilot heavy) |
| **TOTAL** | **52** | **~165/day per franchise user** |

Per founder lock: AI integrated everywhere · cost optimized · safety guardrails active.

---

## 🎯 Founder Action Items

| # | Decision | Default | Approve |
|---|----------|---------|:-------:|
| 1 | iOS Diamond Dual Theme for all franchise dashboards | ✅ Yes | [ ] |
| 2 | Universal layout locks (per Rule 1) maintained across tiers | ✅ Yes | [ ] |
| 3 | Tier-specific accent colors (cyan/purple/royal/navy/teal) | ✅ Yes | [ ] |
| 4 | AI hooks per tier (52 total) | ✅ Yes | [ ] |
| 5 | Founder Co-Pilot prominent on Country dashboard | ✅ Yes | [ ] |
| 6 | Multilingual TTS on all dashboards (Phase 2) | ✅ Yes | [ ] |
| 7 | Mobile parity on all 5 dashboards | ✅ Yes | [ ] |
| 8 | Internal 5-way split visualization on Sub dashboard | ✅ Yes | [ ] |
| 9 | Heat maps on Master · Corporate dashboards | ✅ Yes | [ ] |
| 10 | AI Strategic Insights on Country dashboard | ✅ Yes | [ ] |

---

## 🚀 Implementation Roadmap

### Phase 1 (Pilot · June 5 2026)
- Sub Franchise dashboard (basic) · 4 industries
- Master Franchise dashboard (basic)
- Country/EHB Core dashboard (founder view)
- Online + Corporate dashboards · Phase 2

### Phase 2 (Post 5/5 KPI)
- All 5 dashboards fully featured
- AI hooks all live
- Multilingual support
- Mobile native app (iOS + Android)

### Phase 3 (2027+)
- Country-specific dashboards (UAE · SA · TR · MY)
- DAO governance integration
- AI personalization mature
- Voice-first navigation

---

## 🎯 Bottom Line

**Aap ke paas ab complete 5-tier franchise dashboard system hai:**

✅ All 5 tiers covered (Online · Sub · Master · Corporate · Country)
✅ Universal layout (per Home Dashboard Rule 1) preserved
✅ iOS Diamond Dual Theme (premium plastic coating)
✅ Tier-specific colors + data + AI hooks
✅ 52 AI hooks total · founder co-pilot for Country
✅ Internal 5-way split visualization (Sub)
✅ Heat maps for Master + Corporate
✅ Regulator status for Country
✅ Founder daily briefing (Country dashboard)
✅ Multilingual + accessibility-first
✅ Mobile parity on all 5
✅ Phase 1/2/3 implementation roadmap

**Yeh aap ke franchise network ka command center hai. Single non-tech founder · 5 tiers · 30,000+ franchise users · 38 industries · all manageable from these 5 dashboards.**

---

## Sources

- ehb-franchise-system-architect (v2.0)
- ehb-uiux-auto-designer (v1.0 · Theme B specs)
- ehb-home-dashboard-auto-architect (v2.0 · Rule 1 universal layout)
- ehb-admin-panel-auto-architect (v2.0 · officer queue patterns)
- ehb-ai-marketplace-auto-architect (v1.0 · AI hook patterns)
- ehb-content-simplifier (v1.0 · multilingual + accessibility)
- ehb-user-story-generator (v1.0 · stories embedded)

## Changelog

| Date | Update |
|------|--------|
| 2026-05-13 | v1.0 · 5 franchise dashboards · 52 AI hooks · founder co-pilot · multilingual · accessibility · mobile parity · Phase 1/2/3 roadmap |

---

*EHB Franchise Dashboards · v1.0 · 2026-05-13*
*Owner: Muhammad Rafi · Maintained: Claude pair*
*"5 tiers · 1 universal layout · single founder · global scale"*
