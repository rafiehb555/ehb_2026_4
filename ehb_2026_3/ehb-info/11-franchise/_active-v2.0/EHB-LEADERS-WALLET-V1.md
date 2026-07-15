# EHB Leaders Wallet · LW1 Governance Canonical

> **Status:** 🔴 LOCKED v1.0 · 2026-05-06 (evening · Round 11)
> **Authority:** Founder picked Option D (lock policy now · build post-pilot) + Version A rules (safest scalable)
> **Build status:** ⏳ POLICY LOCKED · CODE DEFERRED to post-pilot (preserves June 5 pilot date)
> **Anti-MLM compliance:** ✅ Bound to Franchise Canonical §7 (no recruitment income · service-only commissions · no required purchases · no passive income)

---

## 🎯 PURPOSE

Reward high-performance trusted ecosystem participants ("Leaders") with a structured incentive wallet funded **only** from real service revenue — without introducing MLM mechanics, recruitment income, or passive-ROI structures.

---

## 🔒 BINDING RULES (anti-MLM compliance · cannot be relaxed)

1. **Funding source:** Leaders Wallet credits originate **ONLY** from real service revenue tied to actual customer purchases. No recruitment-derived credits. Ever.
2. **No upline distribution:** Credits flow flat from platform to qualifying leader. No multi-level cascade. No binary structure.
3. **No passive income framing:** Marketing copy must use approved phrases ("Earn affiliate commission on real product sales") · forbidden phrases banned ("Investment opportunity / ROI / Passive income with no work").
4. **No required purchases:** Leader status is earned by performance · never by buying a package.
5. **Wallet is non-transferable** between leaders (no informal currency or peer-to-peer trading of balance).

These 5 rules are **immutable** — any future amendment requires founder + legal review.

---

## ✅ THE 5 FINAL LOCKS (Round 11)

### LW1-D1 · Wallet Type — **Hybrid 50/50** (Option C)
- **50% ecosystem-locked portion** — auto-spendable on EHB packages · service upgrades · DMO subscription · premium AI tools
- **50% withdrawable portion** — released to bank after **90-day rolling lock** from credit date
- Withdrawable portion subject to F2 STL-tied withdrawal caps (50K low STL → 20M STL10 daily)
- Ecosystem portion has no daily cap but cannot exceed wallet balance

### LW1-D2 · Wallet Caps — **YES both** (Option C-style)
- **Per-leader rolling balance cap:** PKR 1,000,000 (1M)
- **Platform-wide aggregate liability cap:** ≤ 5% of trailing 30-day platform revenue
- **Spillover behavior** when caps hit:
  - Per-leader cap hit → new credits deferred to next billing month (queue)
  - Platform cap hit → ALL new credits paused · alert to Core · review within 24h
- **Aggregate cap audit:** weekly cron checks `SUM(leader_wallet.balance) ≤ 0.05 × monthly_revenue`

### LW1-D3 · Leader Tiers — **Score-direct** (Option A)
- No separate Bronze/Silver/Gold/Elite naming
- Leader status = boolean (qualified or not)
- Within Leaders, benefits scale **continuously with Score** (no cliff thresholds)
- Reuses existing Score 0-100 ↔ STL L1-L10 dual-mode mapping
- Display label in UI = "Leader · Score 87" (shows the number, not a tier name)

### LW1-D4 · Inactivity — **Pause rewards** (Option A)
- **30-day inactivity** → soft warning notification (no impact)
- **60-day inactivity** → **PAUSE** new reward credits (existing balance stays · no clawback)
- **180-day continuous inactivity** → **status review** by Core · may be reset to non-leader for re-qualification (prevents leader-roll bloat)
- Reactivation: any qualifying activity resumes credits within 24h of next daily cron
- "Activity" = at least 1 referred customer order completed in the period

### LW1-D5 · Governance Voting — **No voting in LW1** (Option A)
- **Explicitly excluded from LW1 v1.**
- Reason: voting tied to wallet balance/leader-status risks securities-law interpretation in Pakistan (SECP) and globally
- Future re-evaluation: post-pilot · post-legal-review only · separate canonical doc required
- Until then: leaders have **input voice** via standard support channels · no formal vote weight

---

## 🚪 LEADER QUALIFICATION GATE (hybrid · LOCKED)

A user becomes a Leader when **ALL** of the following are simultaneously true:

| Criterion | Threshold |
|-----------|-----------|
| Performance Score | **≥ 85** sustained for **90 consecutive days** |
| KYC | CNIC NADRA Verisys complete + phone OTP active |
| Open fraud flags (last 60 days) | **0** |
| Refund rate (last 90 days) | **≤ 5%** |
| SLA compliance (last 90 days) | **≥ 90%** |
| Account age | **≥ 180 days** |

Daily cron at 00:00 PKT evaluates the gate · qualified users get `is_leader=true` flag · status auto-revoked if any criterion drops (with grace per LW1-D4 inactivity rule).

---

## 🎁 LEADER BENEFITS (LOCKED)

| Benefit | Mechanism | Source precedent |
|---------|-----------|------------------|
| **Higher daily order limit** | +5 daily orders (existing Score 90+ benefit · extended to all leaders Score 85+) | Franchise Canonical §3 |
| **Priority routing** | AI router prefers leader Subs/franchises | Franchise Canonical §3 |
| **Higher withdrawal cap** | F2 STL-tied caps apply (50K → 20M STL10) | F2 governance doc |
| **Lower platform fees** | DMO subscription discounted 25% for leaders | DMO subscription locked Round 10 |
| **Premium AI tools** | Auto-unlock Tier 7 of 11-tier AI subscription | AI Subscription canonical |
| **Faster support** | Leader queue · 4h SLA vs 24h standard | Op cadence policy |
| **Reward wallet credits** | This LW1 canonical | New |

❌ Explicitly **excluded** from leader benefits in v1: governance voting · token issuance · equity claims · any benefit that could be construed as security.

---

## 🔄 REWARD CREDIT FLOW

```
Customer order completed (status='delivered')
    ↓
Settlement Engine settles order (existing MES pattern)
    ↓
Daily cron @ 00:00 PKT — leader-credit pass:
    ├─ Find sponsor leader for this order via entity_links (referred_by relation)
    ├─ Verify sponsor still has is_leader=true
    ├─ Verify caps not breached (per-leader · platform aggregate)
    ├─ Verify abuse rules pass (LEADER_SELF_PURCHASE, etc. — see below)
    ├─ Compute credit amount (% of order net of refunds · funded from HQ 50% allocation)
    ├─ Insert wallet_txns row (txn_type='leader_credit') split:
    │     50% → ecosystem-locked sub-balance
    │     50% → withdrawable sub-balance (with 90-day unlock_at)
    └─ Insert audit_events row (action='leader_credit_posted')
```

**Idempotency:** every credit attempt keyed by `(order_id, leader_id)` — duplicate calls no-op.

---

## 🔁 REFUND HANDLING (LOCKED · auto-reverse)

When an order is refunded **after** leader credit was posted:
1. Daily cron finds matching `(order_id, leader_id)` credit
2. Inserts compensating `wallet_txns` row (negative amount · `txn_type='leader_credit_reversal'`)
3. If wallet balance goes negative → flag `LEADER_NEGATIVE_BALANCE` · auto-recover from next credit
4. After 90 days continuous negative → write off · audit log · review

**Exception:** if refund cause is "proven leader-not-at-fault" (e.g. Sub fraud) → credit retained · cost falls to Sub per existing refund matrix.

---

## 🛡 ABUSE PROTECTION RULES (LOCKED)

### Existing 4 MES rules (already locked) cover most vectors

| Rule | LW1 vector blocked |
|------|---------------------|
| `DUP_DEVICE` | Multi-account farming from same device |
| `HIGH_REFUND` | Buy-and-refund for credit retention |
| `COMPLAINT_CLUSTER` | Coordinated fake-customer rings |
| `VELOCITY` | Self-purchase loops to hit 4× turnover |

### 3 NEW LW1-specific rules (added to fraud_flags)

| Rule code | Trigger | Action |
|-----------|---------|--------|
| `LEADER_SELF_PURCHASE` | order.customer_id == sponsor_leader.user_id (CNIC match) | Block reward credit · audit |
| `LEADER_REFUND_AFTER_CREDIT` | Order refunded after leader credit posted | Auto-reverse via compensating txn |
| `LEADER_CIRCULAR_REFERRAL` | A→B→C→A pattern detected in entity_links | Suspend leader rewards · investigate |

These slot into existing `fraud_flags` table (no new table needed at policy layer).

---

## 📉 STL DROP / SCORE DROP EFFECTS

| Score band | LW1 effect |
|-----------|-----------|
| **80-100** | Active leader · full reward eligibility |
| **70-79** | Active leader · **pause new credits** for 30-day cure window |
| **60-69** | Leader status under review · pause new credits · existing balance frozen (no withdrawal) |
| **<60** | **Hard freeze** balance · `is_leader=false` flagged · 30-day cure or forfeit |

Effect applied at next daily cron (no real-time clawback). Existing already-credited amounts respect normal ecosystem-locked / withdrawable rules even during pause — only NEW credits halt.

---

## 🕐 REWARD TIMING (LOCKED)

- **Daily batch at 00:00 PKT** aligned with Score recomputation cron
- Single transactional unit per leader (atomic)
- Idempotent re-runs safe (date-keyed)
- **NO real-time per-order credit** in v1 (race conditions · accounting drift risk)

---

## 🏗 PHASE 1 BUILD STATUS — DEFERRED

> **CRITICAL:** This canonical is **policy lock only**. No code changes to MES v1.1 in this round.

### Why deferred
- MES v1.1 ships clean on **June 5** with locked 4 components (Core Franchise Flow · STL/Score · Basic Governance · Minimal Dashboard)
- LW1 = 5th component · would push pilot to June 19+ if built now
- Founder Round 8 directive: *"Tum system bana chuke ho · Ab tumhe usay chalana hai"*

### Build window · post-pilot (Phase 2)
- **Trigger:** 5/5 pilot KPIs achieved for 30 consecutive days (Q11.1 lock)
- **Effort estimate:** ~2 weeks dev (1 new table possibly · existing wallet/wallet_txns/fraud_flags reused · daily cron extension · idempotency keys)
- **Pre-flight:** legal review of marketing copy · finalize % allocation rate from HQ 50% pool

### MES schema impact (when built)
- **No new tables required** if we reuse existing: `wallets` (add `wallet_subtype` column), `wallet_txns` (add 2 new `txn_type` enum values), `fraud_flags` (add 3 new `rule_code` values), `entity_links` (already provisioned for sponsor lookup)
- 1 small migration · zero breaking changes to v1.1 schema

### Anti-creep guard
Per MES anti-creep rule #1: "no new tables beyond the 14 listed without founder approval." Adding `leader_wallets` as separate table = founder-decision territory. Reusing existing `wallets` with subtype column = clean extension within existing schema discipline.

---

## 🔗 BINDING REFERENCES

- `EHB-FRANCHISE-CANONICAL-V2.md` §7 — Anti-MLM hardcoding (LW1 must remain compliant)
- `STL-SCORE-MAPPING-V2.md` — Score 0-100 ↔ STL bands (LW1 leverages directly)
- `PHASE-1-MES-ARCHITECTURE.md` v1.1 — current pilot scope (LW1 builds post-pilot)
- `_uploads-source/_governance-phases/2026-05-06-F1-F5-roadmap.docx` F2 — wallet system precedents (Trustee Wallet · withdrawal caps)

---

## 📊 POST-LW1 STATUS

| Phase | Status |
|-------|--------|
| F1 Franchise Legal Governance | ✅ LOCKED (Round 10 doc · Round 11 LW1 anti-MLM binding) |
| F2 Treasury & Financial Governance | ✅ LOCKED (Round 10 doc) |
| F3 Technical Permissions Infrastructure | ✅ LOCKED (Round 10 doc) |
| **LW1 Leaders Wallet Governance** | **✅ LOCKED v1.0 (Round 11 · this doc)** |
| F4 Operations & Compliance Enforcement | 🟡 PENDING — 10 questions queued |
| F5 International Franchise Governance | 🔴 NOT STARTED |

**Remaining phases before full franchise governance complete:** 2 (F4 · F5)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-06 (evening · Round 11)** — LOCKED. Founder picked Option D (lock now · build post-pilot) + Version A (safest scalable). 5 final decisions resolved: hybrid 50/50 wallet · per-leader 1M + platform 5%-of-revenue caps · Score-direct tiers · pause-first inactivity · no voting in v1. Build deferred to Phase 2 (post-pilot) · MES v1.1 schema unchanged · pilot June 5 unaffected.

---

*LW1 Leaders Wallet Governance v1.0 · LOCKED 2026-05-06 · Owner: Founder + Claude · "Earned trust · earned reward · zero MLM"*
