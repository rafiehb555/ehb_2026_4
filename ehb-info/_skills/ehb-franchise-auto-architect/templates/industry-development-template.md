# Industry Development Template

> Use this template when founder asks to develop a new EHB industry.
> Fill in industry-specific details · everything else inherits from locked architecture.

---

## SECTION 1 · Industry Identity

```
Industry name:           [e.g. Healthcare]
Industry code (3-char):  [e.g. HLT]
Pillar:                  [Education / Health / Business]
Phase 1 active?          [Yes / No · default No unless pilot pillar]
Pilot priority:          [Critical · Standard · Phase 2]
```

## SECTION 2 · Service Catalog (5-15 services)

For each service:
```
Service name:           [e.g. Doctor consultation]
Service type:           [One-off / Recurring / Course / Subscription]
Avg price (PKR):        [e.g. 2,000]
Duration:               [e.g. 30 min]
Provider type:          [e.g. Doctor (PMDC verified)]
CRB verification:       [doc scan · physical visit · video call · doc scan]
Quality metric:         [e.g. Patient rating · diagnosis accuracy]
Refund SLA:             [e.g. Per-consultation · same-day]
```

## SECTION 3 · Sub-Tier Specialization

```
Standard Sub focus:      [Industry generalist? Or specialist?]
Sub minimum capital:     [PKR 50K-200K depending on tier]
Sub training:            [Industry-specific training requirements]
Sub team:                [Sales · Support · Office · industry roles]
```

## SECTION 4 · Verification Requirements (CRB)

```
User KYC:               CNIC NADRA Verisys (universal)
Provider KYC:           [e.g. PMDC for doctors · HEC for teachers · ICAP for CAs]
Product/Service:        [What needs CRB verification before going live]
Brand:                  [If brand registry needed in this industry]
Re-verification:        Default 6-month (per CRB Foundation)
```

## SECTION 5 · Industry Phase Configuration

```
Phase 1 launch cities:   [Subset of 5 pilot: ISB/RWP · LHR · KHI · FSD · MUL]
Phase 2 expansion:       [Year 2-3 cities]
Round/Phase definition:  [Default: 1 round = 3 phases × 100 franchises]
Industry-specific cap?:  [Default: 25 Subs per Master · per industry override?]
```

## SECTION 6 · Refund Policy (industry-specific overrides)

Default refund matrix from EHB-FRANCHISE-CANONICAL-V2 §2:
```
Non-delivery 100%      → 50/50 HQ + Sub
Quality issue 30-50%    → 100% Sub
SLA breach 10-20%       → 100% Sub
Customer cancel         → escrow minus PKR 500 admin
```

Industry-specific overrides (if any):
```
[e.g. Healthcare: full refund if doctor doesn't show · partial if patient cancels]
```

## SECTION 7 · Per-Tier AI Agents (Phase 2)

```
Sub AI:        [Industry-specific complaint sorting · auto-categorization]
Master AI:     [Industry-specific Sub performance benchmarks]
CRB AI:        [Industry-specific verification scoring]
```

## SECTION 8 · Compliance & Legal (industry-specific)

```
Regulator:              [e.g. PMDC (Health) · HEC (Edu) · PSQCA (Food) · PTA (Telecom)]
Required licenses:      [e.g. Doctor practice license · teacher cert]
Insurance required:     [e.g. Medical malpractice for healthcare]
Local laws:             [Industry-specific laws beyond §7 anti-MLM]
```

## SECTION 9 · Industry Pricing Rules (Phase 2)

Hybrid pricing engine (per V-Q3 lock) factors:
```
Demand-based:           [Industry-specific demand patterns]
Phase/time-based:       [Seasonal · time-of-day · day-of-week]
Industry multiplier:    [Healthcare = lower volatility · Tech = higher]
```

## SECTION 10 · User Stories (5-7 per role · industry-specific)

Customer (industry-specific):
- As a [target customer], I want to [industry-specific action], so that [outcome]

Provider (industry-specific):
- As a [provider type], I want to [provider action], so that [outcome]

Sub (industry-specific):
- As a Sub specializing in [industry], I want to [Sub action], so that [outcome]

---

## OUTPUT FILE STRUCTURE

When founder approves · save to:
```
ehb-info/3-departments/industries/[INDUSTRY_CODE].md
```

Linked from:
```
ehb-info/3-departments/Industries.md (master industry index)
ehb-info/0-index/AGENT-CONTEXT-BUNDLE.md (add to Industries section)
```

---

## EXAMPLE FILLED-IN INDUSTRIES (already drafted in canonical)

- **EDU (Education)** · 12 services · Math tuition · English course · Quran · FSC prep · etc. · See `EHB-PILOT-SERVICE-CATALOG.md`
- **BUS (Business)** · 12 services · NTN · Tax filing · Company registration · etc. · See `EHB-PILOT-SERVICE-CATALOG.md`

Use these as reference structure for new industries.
