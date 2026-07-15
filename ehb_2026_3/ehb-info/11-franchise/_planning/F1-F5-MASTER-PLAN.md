# EHB FRANCHISE GOVERNANCE — F1-F5 MASTER PLAN

> **Status:** 🟡 WORKING DRAFT v0.1 · 2026-05-06 (evening · Round 10)
> **Source:** `_uploads-source/_governance-phases/2026-05-06-F1-F5-roadmap.docx` (1645 paragraphs · 27K chars)
> **Authority:** Founder verbatim paste · multi-round conversation imported
> **🚨 CRITICAL DRIFT FLAGGED · founder decision required before integrating into MES**

---

## 📌 EXECUTIVE SUMMARY

Founder uploaded a comprehensive governance roadmap covering **5 phases** (F1 through F5). Per the doc:
- **F1 — Franchise Legal Governance** → marked ✅ COMPLETE in doc
- **F2 — Treasury & Financial Governance** → marked ✅ COMPLETE in doc
- **F3 — Technical Permissions Infrastructure** → marked ✅ COMPLETE in doc
- **F4 — Operations & Compliance Enforcement** → 🟡 PENDING · 10 questions queued
- **F5 — International Franchise Governance** → 🔴 NOT STARTED

The doc represents an **enterprise-grade governance vision** — significantly larger than the Phase 1 MES (which covers 4 components only). Many F1-F3 locks are **NEW concepts** not yet in any v2.0 canonical (Trustee Wallet · PSS emergency · Country/Corporate tiers · DMO subscription fees · etc.).

---

## 🚨 CRITICAL DRIFT — STOP & ASK before any MES change

### Drift #1 · Hierarchy: 4-tier vs 5-tier

| What's in the doc (F1 §"NEW HIERARCHY LOCKED") | What's in current canonicals |
|------------------------------------------------|------------------------------|
| EHB Core → **Country** → **Corporate** → Master → Sub | EHB Core (HQ) → Master → Sub → Agent |
| 5 tiers (excluding Core) | 4 tiers |
| 1 Country / 1 Corporate=25 Masters / 1 Master=25 Subs | "Multiple Subs per city" · no formal caps |

**Direct contradictions:**
- **Round 1 lock** (4-tier · Q1.x) — 4 tiers explicit
- **Round 9 Q19.1 lock** (Option C hybrid · founder picked **4-tier wins** · explicitly rejected PDF's `country` 5th tier)
- **MES v1.1** schema · `franchises.tier` ENUM has 4 values (`head_office, master, sub, agent`) — no `country` or `corporate`

**Per Skill v2.0 Rule 4:** when locked decisions disagree across sources, STOP & ASK. **I have NOT modified any canonical or MES code yet.**

### Drift #2 · Agent tier missing

The doc's 5-tier hierarchy lists Country/Corporate/Master/Sub but **omits Agent tier entirely**. Current canonical has Agent (PKR 2K · 10% commission · 3 levels) as the 4th tier with referrals.

**Question:** is Agent tier eliminated · OR moved under Sub · OR still exists silently?

### Drift #3 · EHBGC token status

| Doc says | Round 9 Q19.7 said |
|----------|----------------------|
| EHBGC = "international optional layer · Phase 2+ for foreign country franchises" | EHBGC + USD-tier + lock-ROI = "fully retired" (one of two options · Option A) |

These are reconcilable (Option B in Round 9 was "international optional layer") but founder needs to confirm which one is now canonical.

---

## 📊 F1 — FRANCHISE LEGAL GOVERNANCE · WHAT THE DOC LOCKS

### Hierarchy + capacity (NEW · pending drift resolution)

```
EHB Core / Head Office
    ↓
Country Franchise         (1 per country · manages whole country)
    ↓
Corporate Franchise        (manages 25 Masters per corporate)
    ↓
Master Franchise           (manages 25 Subs per master)
    ↓
Sub Franchise              (operational layer)
    ↓
Agent?                     (DRIFT · doc omits · current canonical has it)
```

### Suspension authority (LOCKED in doc · NEW)
> Any upper governance layer can temporarily suspend a lower layer.

### Payout freeze authority (LOCKED in doc · NEW)
| Level | Time window |
|-------|-------------|
| Master | first 4h |
| Corporate | next 4h |
| Country | next 4h |
| Head Office | final |

### System access blocking (LOCKED in doc · NEW)
- Master / Corporate / Country / Core can each block lower layers
- **PSS Department = emergency override at any level**

### Final termination flow (LOCKED in doc · NEW)
```
Master/Corporate recommend → Country investigate → HQ + PSS review → Core final approval → Permanent termination
```
**Only EHB Core can permanently terminate franchise rights.**

### PSS governance (NEW · big new concept)
PSS = internal enforcement/security authority operating directly under Head Office. Functions: fraud monitoring · emergency blocks · system abuse · risk control.

### Territory model (LOCKED · matches my F1-Q4 = Option C hybrid)
1 Master full city initially → split into zones when large enough

### Transfer + inheritance (LOCKED in doc · matches my F1-Q6)
Selling allowed · company verification mandatory · family signatures required · new owner verification mandatory · transfer review period.

### Manual STL override (LOCKED in doc · NEW)
- Auto-system handles 90%+ of STL changes
- Human/PSS/Core can override in extreme cases (fraud · misuse · audit · bug · governance issues)
- Auto + manual hybrid governance

### Shareholder governance (LOCKED in doc · NEW)
Mentioned as "important new lock" — details thin in doc · need clarification.

### DMO monthly subscription fee (LOCKED in doc · matches my F1-Q1 partially)
DMO dashboard monthly subscription for franchise operators/service providers → SaaS revenue layer.

### Fraud permanent removal (LOCKED in doc)
Fraud = no recovery path · permanent termination only.

### Global model (LOCKED in doc)
EHBGC remains as international layer · NOT used in Pakistan Phase 1.

---

## 📊 F2 — TREASURY & FINANCIAL GOVERNANCE · WHAT THE DOC LOCKS

### Wallet system (NEW · much larger than MES v1.1)

| Wallet | Purpose | Lock cap |
|--------|---------|----------|
| Main user wallet | spendable balance | — |
| **Locked Reserve Wallet** | reserved · cannot withdraw | tier-based |
| **Trustee Wallet** | 🆕 STL-linked credibility deposit | 1,000 PKR default · 30,000 PKR for STL 10 |
| Order escrow wallet | held until delivery | per-order |
| Refund holding wallet | dispute reserve | per-dispute |

**STL ↔ Trustee relation locked:** higher STL = higher trustee deposit required = higher trust ceiling.

### Withdrawal governance (LOCKED in doc · NEW · STL-tied)
| STL | Daily withdrawal cap |
|-----|---------------------:|
| Low STL | 50,000 PKR |
| ... | ... |
| STL 10 | 20,000,000 PKR |

### Dispute escalation flow (LOCKED · matches existing canonical)

### Dynamic treasury routing (LOCKED · NEW)
Auto-routes orders to franchise level with capacity. Order too large for Sub → routed to Master → Corporate → Country → HQ.

### Auto capacity detection (LOCKED · NEW)
System automatically detects franchise capacity for incoming order.

### Large order governance (LOCKED · NEW)
Enterprise-scale orders auto-route to HQ or appropriate higher tier.

### Crypto support (LOCKED · framework exists · not active in Phase 1)

### Taxation (LOCKED · framework exists)

### Global payments (LOCKED · multi-currency framework)

### EHBGC token economy (LOCKED · international/optional layer)

---

## 📊 F3 — TECHNICAL PERMISSIONS INFRASTRUCTURE · WHAT THE DOC LOCKS

### Dashboard architecture (NEW · 5+ dashboard types)
Country dashboard · Corporate · Master · Sub · Agent · Service Provider · DMO · PSS · Founder/Core.

### Multi-layer sub-dashboards (LOCKED · NEW)
Each tier sees scoped data + actions for its level + below.

### Role-based permission system (LOCKED)
RBAC with hierarchical visibility — see down · not up.

### Action logging system (LOCKED · 8 categories ✅)
Every action logged · audit trail · timestamps · actor · target.

### Blockchain infrastructure (LOCKED · framework exists · not active in Phase 1)

### Emergency alert system (LOCKED · NEW · advanced)
Real-time alert escalation · multi-channel · severity-based.

### PSS emergency control (LOCKED · NEW)
PSS can override any tier in emergencies.

### AI authority system (LOCKED · NEW)
AI has scoped authority levels — what AI can decide vs must escalate.

### Auto escalation (LOCKED · NEW)
Time-based auto-escalation when SLA missed.

### API governance (LOCKED)
Versioned · rate-limited · scope-controlled.

### White-label policy (LOCKED · NEW)
EHB owns brand · franchises operate under EHB brand · white-label NOT permitted at lower tiers.

### Centralized brand governance (LOCKED · NEW)

---

## 🟡 F4 — OPERATIONS & COMPLIANCE ENFORCEMENT · 10 QUESTIONS PENDING

These are the questions the doc explicitly asks for answers on before F4 can be defined:

### F4-Q1 · Audit system types (yes/no each)
- Scheduled audits?
- Random audits?
- AI-triggered audits?
- User-requested audits?

### F4-Q2 · Violation types (list)
Examples shown: late delivery · fake reviews · fraud · STL manipulation · non-response · refund abuse · bad quality. Founder to confirm + add.

### F4-Q3 · Penalty types (yes/no each)
- Warnings · Fines · STL downgrade · Temporary suspension · Permanent ban · Payout freeze

### F4-Q4 · Training requirements
Should franchises/providers pass training? Tests? Renew certifications?

### F4-Q5 · Certification system (yes/no each)
Skill certificates · Compliance certificates · STL certifications · AI verification badges

### F4-Q6 · Operational Score (separate from STL?)
A separate operational discipline / complaint / audit score · OR roll into Performance Score?

### F4-Q7 · AI monitoring scope (yes/no each)
Chats · Disputes · Delivery speed · Fraud patterns · Suspicious payouts · Fake traffic

### F4-Q8 · Dispute resolution priority
- (a) Customer first
- (b) Evidence first
- (c) STL-weighted trust system
- (d) Hybrid

### F4-Q9 · Recovery system
Can suspended franchises recover? If yes — probation? retraining? re-audit?

### F4-Q10 · Compliance levels (yes/no)
Bronze / Silver / Gold / Enterprise compliance tiers?

---

## 🔴 F5 — INTERNATIONAL FRANCHISE GOVERNANCE · NOT YET DEFINED

Doc references it but no questions issued yet. Will likely cover:
- Country franchise rev-share % at each layer
- Cross-border settlement
- Multi-currency wallet behavior
- EHBGC token integration for international Masters
- Regulatory mapping per country
- Local language / localization rules

---

## 🔁 INTEGRATION PLAN (when drift resolved)

### Phase A · Founder confirms drift (5 minutes · narrative)

Three drift questions to resolve:
1. **Q20.1 · Hierarchy:** 5-tier (Country + Corporate added) OR 4-tier (current MES lock) — which one stands?
2. **Q20.2 · Agent tier:** keep · merge into Sub · or eliminate?
3. **Q20.3 · EHBGC:** "fully retired" (Round 9 Option A) OR "international optional layer" (this doc) — which?

### Phase B · Update locked canonicals (1-2 hours · post-confirmation)

If 5-tier wins:
- Update `EHB-MODEL-V2-PIVOT.md` §3 hierarchy (add Country + Corporate tiers)
- Update `EHB-FRANCHISE-CANONICAL-V2.md` §1 hierarchy table (add Country + Corporate rows)
- Update `STL-SCORE-MAPPING-V2.md` (any cap changes for new tiers)
- **Decide revenue split for new tiers:** does 50/20/10/10/10 stay (with Country + Corporate getting 0 share · governance-only) OR is split recomposed (e.g. HQ 40 / Country 5 / Corporate 5 / Master 10 / Sub 20 / Agent 10 / Reserve 10)?

If 4-tier stays:
- Acknowledge Country/Corporate as **conceptual layers in F1 doc only · NOT physical tiers in DB**
- Keep MES v1.1 schema unchanged
- Document Country/Corporate as Phase 2 GERSF concepts

### Phase C · Build new F1-F5 canonical files (when scoped)

Proposed file structure:
```
ehb-info/11-franchise/_active-v2.0/
├── PHASE-1-MES-ARCHITECTURE.md             ← LOCKED v1.1 · execution scope
├── EHB-FRANCHISE-CANONICAL-V2.md           ← LOCKED · franchise model
├── STL-SCORE-MAPPING-V2.md                 ← LOCKED · scoring
├── F1-FRANCHISE-LEGAL-GOVERNANCE.md        ← NEW · governance authority matrix
├── F2-TREASURY-FINANCIAL-GOVERNANCE.md     ← NEW · wallets · trustee · withdrawal
├── F3-TECHNICAL-PERMISSIONS-INFRA.md       ← NEW · dashboards · RBAC · API gov
├── F4-OPERATIONS-COMPLIANCE.md             ← NEW · audits · violations · penalties (after Q4.x answers)
└── F5-INTERNATIONAL-GOVERNANCE.md          ← NEW · country layer (Phase 2+)
```

### Phase D · MES v1.1 → v1.2 amendments (only after F1 Phase B locked)

If 5-tier wins, MES v1.1 schema changes:
- `franchises.tier` ENUM: add `country`, `corporate`
- New tables possibly: `trustee_wallets` · `dashboards` · `pss_overrides`
- New endpoints possibly: payout-freeze · suspension · termination-recommend

This will push pilot date from **June 5** to **June 12-19** (1-2 week slip). Acceptable trade-off if 5-tier is final.

If 4-tier stays, no MES schema change · F1-F5 canonicals are **policy-only** · no code impact for Phase 1.

---

## 🛡 SCOPE DISCIPLINE NOTES

1. **30-day pilot at risk** — F1-F3 locks combined with Phase 1 MES = significantly larger scope. Can't ship all of F1-F3 by June 5 even if drift resolves today. Recommend: ship MES v1.1 (4-component pilot) on June 5 · then incrementally add F1-F3 features post-pilot.

2. **Anti-MLM re-check needed** — F2 Trustee Wallet · multi-tier withdrawal caps · DMO monthly fee · these touch revenue/compensation. Must verify each against `EHB-FRANCHISE-CANONICAL-V2 §7` (no recruitment income · service-only commissions · forbidden phrases).

3. **F4 Q-set is large** — 10 substantive questions. Recommend splitting into 2 batches: critical (Q1, Q2, Q3, Q8) first · then secondary (Q4, Q5, Q6, Q7, Q9, Q10).

4. **15 governance docs (Round 7-8) + 294-page PDF (Round 9) + this F1-F5 doc (Round 10) = saturation risk.** Founder said in Round 8: *"Tum system bana chuke ho · Ab tumhe usay chalana hai."* This new round adds more architecture before the previous architecture has even been built. Worth a check-in: should we **freeze new architecture inputs** until pilot ships?

---

## 📁 FILES STATUS

### Created (this round)
- `_uploads-source/_governance-phases/2026-05-06-F1-F5-roadmap.docx` — verbatim source
- `_uploads-source/_governance-phases/2026-05-06-F1-F5-roadmap-text.md` — extracted text
- `_planning/F1-F5-MASTER-PLAN.md` (this file) — integration plan + drift catalog

### Pending (awaiting founder decisions)
- F1 canonical · F2 canonical · F3 canonical (after Q20.1-3 answered)
- F4 canonical (after F4-Q1-10 answered)
- F5 canonical (questions not yet drafted)
- MES v1.2 (only if 5-tier wins · only if pilot date can slip)

---

## 📝 CHANGELOG

- **v0.1 · 2026-05-06 (evening · Round 10)** — Created. Founder uploaded F1-F5 master roadmap docx. F1+F2+F3 marked complete in doc · F4 has 10 questions queued · F5 not yet defined. Critical hierarchy drift detected (5-tier doc vs 4-tier locked canonical · Round 9 Q19.1 explicitly resolved this previously). 3 drift questions Q20.1-Q20.3 queued for founder. No canonical or MES code modified — STOP & ASK protocol observed.

---

*F1-F5 Master Plan v0.1 · STOP & ASK on hierarchy drift · awaiting Q20.1-Q20.3 + F4-Q1-Q10 answers before integration.*
