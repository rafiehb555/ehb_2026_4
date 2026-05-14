# EHB Governance Architecture — Integration Plan

> **Status:** WORKING DRAFT v0.1 · 2026-05-06
> **Source:** Founder uploaded 4 governance docs (EGCF + AAMPE + ERFIS + UATIG) · 5th coming (SITES)
> **Source location:** `_uploads-source/_governance/01-04-*.md`
> **Pivot canonical:** `ehb-info/0-index/EHB-MODEL-V2-PIVOT.md`
> **Franchise canonical:** `_active-v2.0/EHB-FRANCHISE-CANONICAL-V2.md`

---

## 🚨 CRITICAL DRIFT DETECTED · NEEDS FOUNDER DECISION

The 4 new governance docs use **STL L0-L10** terminology throughout. But on 2026-05-06 (yesterday's pivot lock), STL L0-L10 was **DEPRECATED** and replaced with **Performance Score 0-100**.

### Drift inventory

| Reference in NEW docs | What v2.0 canonical says |
|----------------------|--------------------------|
| "STL L0-L10" (EGCF §2 Authority Engine, §9 STL Evolution Engine) | DEPRECATED · use Performance Score 0-100 |
| "AI Action Control Table · STL L0/L1/L4/L5/L7/L8/L9" (EGCF §3) | DEPRECATED gates |
| "STL GATES L0-L2 / L3-L4 / L5-L6 / L7-L8 / L9-L10" (AAMPE §10) | DEPRECATED gates |
| "Franchise maximum L8 · L9-L10 reserved for PSS+CRB+DMO" (AAMPE §10 "IMPORTANT RULE") | PSS+CRB+DMO concepts also deprecated in v2.0 |
| "STL Integrity Engine · STL abuse patterns" (ERFIS §4) | Concept valid · but L0-L10 references need re-mapping |
| "Trust Lineage System · L2 → L4 upgrade → L3 downgrade" (UATIG §5) | Same conceptually · numbers should be Score-based |

### Three options · founder picks

**Option A: Re-introduce STL L0-L10 as canonical** (revert yesterday's pivot)
- Why: Founder's governance architecture is built around STL ladder · familiar mental model
- Cost: Yesterday's pivot doc + franchise canonical need rollback · Performance Score deprecated again
- Risk: Drift cycle

**Option B: Map governance docs to Performance Score 0-100** (preserve yesterday's pivot)
- Why: v2.0 is recent + clean · just need terminology refresh in new governance docs
- Cost: Re-author 4 governance docs with Score-based gates (e.g. "Score ≥75" instead of "STL L7+")
- Risk: Multiple docs to update · founder may prefer original wording

**Option C: Run BOTH in parallel — STL = "Trust Tier" name aliased to Score bands**
- Why: Founder thinks in "L1-L10" mental model · system stores 0-100 · UI displays both
- Cost: Mapping table needed (Score 0-9 = L1 · 10-19 = L2 · ... · 90-100 = L10)
- Benefit: Founder's docs work as-is · system stays granular · UI flexible

### My recommendation: **Option C**

A simple deterministic mapping makes both notations work:

```
Performance Score 0-100  ↔  STL Tier L1-L10
   0-9       L1
  10-19      L2
  20-29      L3
  30-39      L4
  40-49      L5
  50-59      L6
  60-69      L7
  70-79      L8
  80-89      L9
  90-100     L10

Phase 1 active rules (from EHB-FRANCHISE-CANONICAL-V2 §5):
  Score 90-100 (L10) = Excellent · +5 daily orders · promotion eligible
  Score 80-89  (L9)  = Strong
  Score 70-79  (L8)  = Acceptable
  Score 60-69  (L7)  = Warning
  Score <60    (L6-) = Critical
```

This way the new governance docs (EGCF/AAMPE/ERFIS/UATIG) reference STL gates · the system stores 0-100 · Settlement Engine + dashboards display both.

**Founder MUST choose A/B/C before I integrate the 4 docs into canonical.** Until then they sit in `_uploads-source/_governance/` as raw input only.

---

## 🟢 OTHER DRIFT POINTS (smaller · resolvable)

### "PSS + CRB + DMO" (AAMPE §10)

These are v1.x concepts (Pre-Screening · Credentialing · Dispute Management Office). v2.0 collapsed them into:
- **PSS** → was identity verification · now KYC/CNIC verification at signup
- **CRB** → was credentialing · now Performance Score (rating + speed + completion + complaints)
- **DMO** → was dispute mgmt · now Customer Disputes & Refund Policy section in Master Reference

**Resolution:** PSS+CRB+DMO references in AAMPE §10 should map to "verified KYC + sustained Performance Score 90+ + clean disputes".

### "Industry" terminology (multiple docs)

New docs say "Industry permission layer · industry restrictions" — but v2.0 canonical uses **3 pillars** (Education · Health · Business). "Industry" here = "pillar".

**Resolution:** Wherever new docs say "industry" · map to "pillar" or "vertical". Education+Business in Phase 1 · Health Phase 2.

### "EHB CORE" naming

New docs use "EHB CORE" for the top tier. v2.0 canonical uses "Head Office (HQ)". Same thing.

**Resolution:** "EHB CORE" = "Head Office" = "HQ". Add to glossary. No structural change needed.

---

## 📊 NEW CONCEPTS TO INTEGRATE (post drift resolution)

These are NEW capabilities not yet in v2.0 canonical · all should be added once STL drift resolved:

### From EGCF (Governance Stack)

1. **Policy Layer hierarchy** (L1 Global → L2 Country → L3 Industry → L4 Franchise → L5 User · higher overrides lower)
2. **Authority Engine formula** (Role + STL + AI Level + Verification + Industry + Risk all checked before action)
3. **AI Authority Levels A0-A6** (Phase 1 max = A4 · no autonomous financial)
4. **Universal Execution Protocol (UEEP)** — request → auth → STL → risk → policy → AI → execute → settle → audit → feedback → STL update
5. **Universal Audit Trail (UAT)** — 11-field audit entry per action
6. **Risk Levels R0-R5** with auto-actions (R2 review · R3 delay · R4 freeze · R5 escalate)
7. **Incident Severity S1-S5** with response targets (S5 immediate · S4 2h · S3 6h · S2 24h · S1 72h)
8. **Franchise Command Matrix** — per-tier permission grid
9. **STL Score Sources weights** — verified orders 20% · complaints 20% · verification 15% · refund 15% · audit 15% · AI feedback 10% · community 5%
10. **STL decay** — 90 days inactivity = gradual · fraud flags = accelerated · excellence = recovery boost

### From AAMPE (Permissions)

11. **Permission Engine 11-step master flow**
12. **Permission types** (View · Execute · Approve · Verify · Escalate · Freeze · Override · Audit)
13. **Per-role authority tables** (Agent · Sub · Master · Country · Core)
14. **AI-Human Co-sign rules** (refund · STL downgrade · verification · high-risk payout · fraud escalation)
15. **Emergency Override System** O1/O2/O3 (Master/Country/Core only · auto-logged · time-limited)
16. **Temporary Permissions** with scope + expiry + audit ID
17. **Verification Levels V0-V5** with delegation chain
18. **Dispute Escalation path** (User → Sub → Master → Country → Core → Legal)
19. **Permission Tokens** (JSON signed tokens · scope · expiry · max amount)

### From ERFIS (Risk/Fraud)

20. **8 Risk Engine modules** (Fraud Detection · STL Integrity · Behavioral · Device · Settlement Guard · Franchise Integrity · AI Abuse · Reserve Protection)
21. **Universal Risk Score 0-100** with 7-factor formula
22. **Fraud Classes F1-F5** with auto-actions
23. **STL protection rule** — no jump >1.0 level in 30 days without secondary validation
24. **Device Intelligence signals** (device hash · IP cluster · browser fingerprint · SIM · login velocity)
25. **Behavior Score formula** (Consistency + Diversity + Time Stability + Human-like - Coordinated anomalies)
26. **Settlement Guard** — duplicate IDs · payout loops · reserve drain · excessive refunds · wallet emptying
27. **Franchise Health Score** 0-100
28. **AI Abuse detection** (prompt manipulation · synthetic content · exploit probing)
29. **Reserve Protection rules** (min ratio · withdrawal alerts · multi-sig · emergency freeze)
30. **Regional Risk Adapters** (PK · GCC · EU · US)

### From UATIG (Audit/Intelligence)

31. **Universal Event Model** — 9 event types (User · AI · Financial · STL · Franchise · Verification · Risk · Governance · Audit)
32. **Immutable Audit Store** with hash chain
33. **Event Sourcing model** (store ALL state changes · not just final)
34. **EHB Intelligence Graph** (nodes: User · Franchise · Device · Wallet · AI Session · Order · Risk Event)
35. **Trust Lineage System** — every Score change has explanation
36. **AI Explainability Layer** — every AI action stores prompt context · model · confidence · factors · recommendation · human override · outcome
37. **Forensic Reconstruction Engine** — replay incidents
38. **Relationship Risk Analyzer** — detects shared wallets · linked devices · mutual ratings · circular referrals · franchise clusters
39. **Audit Access Governance** — never exceeds authority level
40. **Hash chain integrity** — tamper evidence
41. **Retention policy** by data type (financial permanent · STL permanent · AI 5yr · device 3yr · operational 2yr)
42. **Event Priority P1-P5** with storage rules

**Total: 42 new concepts to integrate once drift resolved.**

---

## 📋 INTEGRATION TARGETS (after STL drift resolution)

### New canonical files to create (`_active-v2.0/`)

- `GOVERNANCE-FRAMEWORK-V2.md` — EGCF concepts · policy layer · authority engine · execution protocol
- `PERMISSION-ENGINE-V2.md` — AAMPE concepts · per-role tables · AI authority · co-sign · overrides · tokens
- `RISK-ENGINE-V2.md` — ERFIS concepts · URS · fraud detection · STL integrity · settlement guard · reserve protection
- `AUDIT-INTELLIGENCE-V2.md` — UATIG concepts · event sourcing · graph · explainability · forensic

### Updates to existing canonical

- `EHB-FRANCHISE-CANONICAL-V2.md` §5 Performance Score → add STL tier mapping (Option C)
- `EHB-FRANCHISE-CANONICAL-V2.md` §11 → add Pilot Master/Sub/Agent permission tables (from AAMPE §4)
- `EHB-MODEL-V2-PIVOT.md` §6 Trust system → add Performance Score ↔ STL tier mapping
- `EHB-MODEL-V2-PIVOT.md` §15 Deprecated concepts → revise (PSS/CRB/DMO names may be re-introduced if Option C)

### Updates to execution plan

- New Section 17 (Governance Architecture) added to `FRANCHISE-EXECUTION-PLAN-V2.md`
- Reference all 42 new concepts as scope items
- Phase B build sequence may need to add governance modules

### Updates to skill v2.0

- Master orchestrator skill needs Section update: AI Authority Levels A0-A6 · Permission types · Risk levels · Audit standards · Co-sign rules

---

## 🎯 PHASE PROPOSAL (post drift resolution)

**Phase B.4 Governance Lock-in (1-2 days):**
1. Founder confirms STL drift resolution (Option A/B/C)
2. Apply mapping to 4 governance source docs (in-place edits)
3. Create 4 new canonical governance docs in `_active-v2.0/`
4. Update existing canonical with cross-references
5. Update CHANGE-LOG with full integration entry

**Phase C Code Implications (post Phase B.4):**
- Settlement Engine v1 already handles some governance (audit logs · risk checks)
- New code modules needed: Policy Engine · Permission Engine · Risk Engine v2 · Audit Graph
- Estimated +4 weeks dev time on top of base 4-6 weeks (now 8-10 weeks total to MVP)
- OR: phased rollout — Phase 1 launch with basic permissions · governance modules in Phase 2

---

## ⏳ AWAITING (founder action)

1. **Critical:** Pick STL drift resolution (Option A/B/C above)
2. **Pending:** Founder will share **SITES v1** (STL Intelligence & Trust Economy) as 5th doc · this defines dynamic STL computation
3. **Decision:** Phase 1 launch with full governance OR phased rollout (basic permissions Phase 1 · full governance Phase 2)?

---

## 📝 CHANGELOG

- **v0.1 · 2026-05-06** — Created. 4 governance docs preserved verbatim in `_uploads-source/_governance/`. Drift detected (STL L0-L10 vs Performance Score 0-100). 42 new concepts inventoried. Integration deferred until founder resolves drift.
- **v0.2 · 2026-05-06 (afternoon · Round 8)** — 11 ADDITIONAL docs received (SITES, UEETGS, GERSF, USEWOS, KGIMLS, CGPSCF, MOACES, DSIF-UAF, SIPGES, CLIP-SCA, IAEB). Founder issued **MES directive** — all 11 new docs flagged **Phase 2 reference only**. Phase 1 scope re-locked to 4 components per `PHASE-1-MES-ARCHITECTURE.md`.

---

## 🔴 ROUND 8 ADDENDUM · 11 NEW DOCS · ALL PHASE 2

### Inventory (Phase 2 only · NOT implemented in Phase 1 MES)

| File | Concept depth | Phase 1 implementation | Phase 2 unlock trigger |
|------|---------------|------------------------|------------------------|
| `05-SITES-v1` | STL trust economy · reputation markets · trust decay · trust monetization | ❌ Hard-coded 4-factor formula only (Score 0-100) | After 5/5 pilot KPIs · 30 days |
| `06-UEETGS-v1` | Universal economic engine · treasury · multi-currency · ESIN currency | ❌ Single PKR via JazzCash only | When expanding beyond Pakistan |
| `07-GERSF-v1` | Global expansion · regional sovereignty · country gates | ❌ Pakistan only · ISB/RWP+LHR+KHI+FSD+Multan locked Q11.3 | Year 2 expansion phase |
| `08-USEWOS-v1` | Universal service execution · workflow orchestration | ❌ Linear order workflow only | When >50 Subs onboarded |
| `09-KGIMLS-v1` | Knowledge graph · intelligence memory · learning system | ❌ No ML in MES | Phase 3+ |
| `10-CGPSCF-v1` | Constitutional governance · policy OS · sovereign control | ❌ T&C document only | Pre-IPO governance phase |
| `11-MOACES-v1` | Meta-orchestration · autonomous coordination · ecosystem sync | ❌ Manual operations only | When >5 microservices in prod |
| `12-DSIF-UAF-v1` | Digital sovereignty · identity federation · universal access | ❌ CNIC + phone OTP only | When entering 2nd country |
| `13-SIPGES-v1` | Strategic intelligence · predictive governance · simulation | ❌ No predictions | After 6 months production data |
| `14-CLIP-SCA-v1` | Civilization layer · inter-ecosystem protocol · long-term continuity | ❌ Year 3+ concern | Year 3+ |
| `15-IAEB-v1` | Implementation architecture · execution blueprints (advanced) | ❌ MES uses simpler blueprint | When MES proves model |

### What Phase 1 MES actually borrows from these docs

Even though full implementation is deferred, these MES choices are *informed by* the new docs:
- **From SITES:** the 4-factor weighting (Rating 30% · Speed 25% · Completion 25% · Complaints 20%) — borrowed conceptually, hard-coded.
- **From UATIG:** append-only audit log + hash chain — implemented at minimum level (single table · no graph).
- **From AAMPE:** RBAC scope (Agent/Sub/Master/Core) — implemented as 4-level role enum, no STL-gated permissions.
- **From ERFIS:** 4 fraud rules — selected as the simplest subset; rest deferred.

That's the entire Phase 2 → Phase 1 distillation.

### Re-confirmed Phase 1 Out-of-scope guard

```
If founder/dev/AI says "let's add governance feature X":
  IF X is in docs 05-15 → answer: "Phase 2 reference · not in MES"
  IF X is in docs 01-04 → check `PHASE-1-MES-ARCHITECTURE.md` Component 3 (basic governance only)
  IF X is new entirely → escalate to founder; default deny
```

This rule replaces the previous Phase 1 vs Phase 2 split table at the top of this doc — that table was Round 7 era (4 docs only) · this addendum supersedes it.

---

*Working draft v0.2 · 11 new docs filed as Phase 2 reference · Phase 1 MES locked separately at `_active-v2.0/PHASE-1-MES-ARCHITECTURE.md` · standby for founder Option 1/Option 2 pick.*
