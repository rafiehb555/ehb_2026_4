# Department Development Template

> Use this template when founder asks to develop a new EHB department or extend existing.
> Departments = horizontal capabilities (CRB · DMO · PSS · JPS · AI Marketplace · Treasury · Affiliate · Settlement · Audit)

---

## SECTION 1 · Department Identity

```
Department name:         [e.g. CRB · DMO · PSS]
Full name:               [e.g. Compliance + Reputation + Branding]
Reports to:              [Usually EHB Core / Pakistan]
Operates across:         [Universal · all industries / specific]
STL cap:                 [PSS=L5 · Franchise=L8 · CRB=L9 · DMO=L10]
Phase 1 active?          [Basic / Full / Deferred]
```

## SECTION 2 · Department Functions

```
Primary function:         [e.g. CRB = ecosystem-wide trust verification authority]
Secondary functions:      [list]
Cross-department deps:    [e.g. CRB depends on PSS for emergency override]
External integrations:    [e.g. CRB integrates with NADRA Verisys]
```

## SECTION 3 · Authority & Permissions Matrix

```
Action                  | Sub | Master | Corporate | Country | Core | This Dept
-----------------------|-----|--------|-----------|---------|------|----------
[Action 1]              | ?   | ?      | ?         | ?       | ?    | ?
[Action 2]              | ?   | ?      | ?         | ?       | ?    | ?
```

Universal pattern:
- Department staff act WITHIN scope
- Master+ has oversight on department actions in their territory
- Core has final authority on permanent decisions
- PSS has emergency override across all departments

## SECTION 4 · 4h Escalation Chain

```
Level 0 (initial):       [Department operator handles]
Level 1 (4h unresolved): [Master notified · involved]
Level 2 (4h more):       [Corporate · cross-Master view]
Level 3 (4h more):       [Country · national perspective]
Level 4 (final):         [Core HQ + PSS review · final decision]
```

## SECTION 5 · Per-Industry Customization

```
Universal: [What this department does the same across all 38 industries]
Industry-specific: [What changes per industry · e.g. CRB methods differ for Health vs Education]
```

## SECTION 6 · Database Tables (extend MES v1.2)

Check existing first:
- Most departments use existing tables
- Audit_events covers audit needs
- Fraud_flags covers detection needs

NEW tables (Phase 2 likely):
```
[department_specific_table] (when builds)
```

## SECTION 7 · APIs (extend MES v1.2 · 15 baseline)

```
GET /api/v1/[department]/[resource]      [e.g. GET /api/v1/crb/verifications/queue]
POST /api/v1/[department]/[action]
PATCH /api/v1/[department]/[id]/status
```

## SECTION 8 · Dashboards

```
Department operator view:    [pending queue · stats · actions]
Department supervisor view:  [team performance · escalations · metrics]
External stakeholder view:   [transparency · audit trail · reports]
```

## SECTION 9 · AI Agents (Phase 2 · per-department)

```
[Department] AI Agent role:  [e.g. CRB AI = verification scoring · doc analysis · anomaly detection]
Authority level:             [advisory · auto-action ≤7d · escalate to human]
Explainability requirement:  Mandatory in audit_events
```

## SECTION 10 · Phase 1 vs Phase 2 Split

| Capability | Phase 1 (pilot) | Phase 2 (post-pilot) |
|------------|:---------------:|:--------------------:|
| Basic functions | ✅ | ✅ |
| Manual workflows | ✅ | ✅ |
| AI automation | ❌ | ✅ |
| Cross-industry | Limited | ✅ |
| Advanced analytics | ❌ | ✅ |

---

## EXISTING DEPARTMENTS (already designed)

| Dept | Status | Canonical |
|------|--------|-----------|
| **CRB** | Foundation locked Round 12 | `_active-v2.0/EHB-CRB-INDUSTRY-FOUNDATION.md` |
| **DMO** | Locked across F4 + complaint office | `_active-v2.0/EHB-F4-OPERATIONS-COMPLIANCE.md` |
| **PSS** | Emergency override role locked | `_active-v2.0/EHB-FRANCHISE-CANONICAL-V2.md` (in Round 14) |
| **JPS** | Job placement marketplace · existing | `ehb-info/3-departments/` (Phase 2 expansion) |
| **AI Marketplace** | 11-tier subscription · existing | Existing build (tasks #173-#175) |
| **Treasury** | F2 + Settlement Engine | `_active-v2.0/PHASE-1-MES-ARCHITECTURE.md` |
| **Affiliate** | Existing system | Backend + frontend (tasks #49-#50) |
| **Audit** | audit_events + hash chain | MES v1.2 |

---

## OUTPUT FILE STRUCTURE

When founder approves new department:
```
ehb-info/3-departments/[DEPT_NAME].md (department canonical)
```

If department touches franchise governance:
```
ehb-info/11-franchise/_active-v2.0/EHB-[DEPT]-V[X].md (franchise integration spec)
```

---

## EXAMPLE: When founder says "develop CRB further"

1. Re-read `EHB-CRB-INDUSTRY-FOUNDATION.md` (current canonical)
2. Identify what's locked vs gaps
3. Ask founder for industry-specific verification workflows (V-Q4-Q14 from prior round)
4. Generate output per 17-section standard
5. Save updates · update CHANGE-LOG · update AGENT-CONTEXT-BUNDLE
