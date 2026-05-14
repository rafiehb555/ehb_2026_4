# STL ↔ Performance Score · Dual-Mode Mapping

> **Status:** 🔴 LOCKED v2.0 · 2026-05-06 · Q17.1 founder decision
> **Authority:** Founder picked Option C (dual-mode mapping)
> **Resolves:** STL drift between v2.0 pivot canonical (Score 0-100) and 4 governance docs (STL L1-L10)

---

## 🎯 THE LOCKED MAPPING

The system stores **Performance Score 0-100** in DB. UI and governance docs display **STL L1-L10** (or BOTH side-by-side).

| Score range | STL Tier | Band label | Consequence |
|:-----------:|:--------:|------------|-------------|
| 0-9 | **L1** | Critical (-) | Auto-suspended at <60 floor |
| 10-19 | **L2** | Critical | -50% routing · 30-day cure or termination |
| 20-29 | **L3** | Critical | Same as above |
| 30-39 | **L4** | Critical | Same as above |
| 40-49 | **L5** | Critical | Same as above |
| 50-59 | **L6** | Critical | Same as above (still <60) |
| 60-69 | **L7** | Warning | Mandatory coaching · 30-day improvement plan |
| 70-79 | **L8** | Acceptable | Standard routing · coaching recommended |
| 80-89 | **L9** | Strong | Standard routing · no penalties |
| 90-100 | **L10** | Excellent | +5 daily orders · priority routing · promotion eligible |

---

## 📋 IMPLEMENTATION RULES

### DB layer (Settlement Engine · Performance Service)
- Store integer 0-100 (`performance_score` column)
- Compute via locked formula: `Score = Rating × 30% + Speed × 25% + Completion × 25% + ComplaintInverse × 20%`
- Update daily at midnight Pakistan time

### API layer
- Return BOTH in JSON responses:
```json
{
  "performance_score": 87,
  "stl_tier": "L9",
  "stl_band": "Strong"
}
```

### UI layer
- Dashboards: show "L9" badge prominently · "(Score 87)" smaller below
- Founder reports: use L1-L10 (familiar mental model)
- Investor decks: use Score 0-100 (more international · numerical)
- Internal logs: use Score 0-100

### Governance docs alignment
- 4 governance docs (EGCF · AAMPE · ERFIS · UATIG) now work AS-IS
- Their "STL L7+" references = Score 60+
- Their "L9-L10 reserved" rules = Score 80+
- Their "L8 cap" rules = Score 70-79 max for franchise alone

---

## 🔧 GOVERNANCE DOC GATE TRANSLATIONS

### From AAMPE §10 STL gates

| Original (governance doc) | Equivalent (Performance Score) |
|--------------------------|-------------------------------|
| STL L0-L2 basic usage | Score 0-29 |
| STL L3-L4 verified operations | Score 20-39 |
| STL L5-L6 moderate approvals | Score 40-59 |
| STL L7-L8 high-trust governance | Score 60-79 |
| STL L9-L10 core/governance only | Score 80-100 |

### From EGCF §3 AI Action Control

| Original | Score equivalent |
|----------|-----------------|
| Refund suggestion · STL L4 | Score 30-39+ |
| Verification recommendation · STL L5 | Score 40-49+ |
| STL downgrade · STL L7 | Score 60-69+ |
| Wallet release · STL L8 | Score 70-79+ |
| Legal escalation · STL L9 | Score 80-89+ |

### From AAMPE §10 IMPORTANT RULE

> **Original:** "Franchise maximum L8 · L9-L10 reserved for PSS+CRB+DMO verified governance entities only"
>
> **v2.0 mapping:** Franchise alone caps at Score 79 (L8) · Score 80+ (L9-L10) requires combined verified KYC + sustained 90+ for 6 months + clean disputes (replaces deprecated PSS+CRB+DMO concept).

---

## 🔁 PHASE 1 ACTIVE BANDS (per franchise canonical §5)

The 5 score bands locked yesterday remain canonical · now with STL tier names:

| Score | STL Tier | Band | Action |
|:-----:|:--------:|------|--------|
| 90-100 | **L10** | Excellent | +5 daily orders · priority routing · promotion eligible |
| 80-89 | **L9** | Strong | Standard routing |
| 70-79 | **L8** | Acceptable | Standard · coaching recommended |
| 60-69 | **L7** | Warning | Mandatory coaching · 30-day improvement plan |
| <60 | L1-L6 | Critical | -50% routing · 30 days to recover or termination |

---

## 📌 FOR FUTURE AI AGENTS / DEVELOPERS

**Always remember:**
1. DB column = `performance_score` integer 0-100
2. STL tier is DERIVED via this mapping table · never stored separately
3. When founder/governance doc says "L7+" → check `score >= 60`
4. When founder/governance doc says "L8 cap" → check `score < 80`
5. When governance doc says "L9-L10 governance only" → check `score >= 80 AND verified_kyc AND clean_disputes_6mo`

---

## 🔗 RELATED CANONICAL FILES

- `EHB-FRANCHISE-CANONICAL-V2.md` §5 Performance Score (locked formula)
- `_uploads-source/_governance/01-EGCF-v1-*.md` (governance docs · L0-L10 references work via this mapping)
- `_uploads-source/_governance/02-AAMPE-v2-*.md` (permission engine · STL gates resolved via this mapping)
- `_planning/GOVERNANCE-INTEGRATION-PLAN.md` (full integration plan)
- `ehb-info/0-index/EHB-MODEL-V2-PIVOT.md` §6 Trust System (will be updated to reference this mapping)

---

## 📝 CHANGELOG

- **v2.0 · 2026-05-06** — LOCKED. Founder picked Option C (dual-mode mapping) to resolve STL drift between v2.0 Performance Score canonical and 4 new governance docs (which use L0-L10 terminology). System stores 0-100 · UI displays both · governance docs work as-is via this translation table.

---

*STL ↔ Score Mapping v2.0 · LOCKED 2026-05-06 · Owner: Founder + Claude · Re-read fresh per Skill v2.0 Rule 1*
