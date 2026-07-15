# W3 Sprint Tickets · Payments + Settlement Engine · LOCKED v1.0

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase F.1 · execution mode)
> **Sprint:** W3 (May 21-27) · Phase 1 · most critical
> **Owner:** Backend Dev (primary) + Founder (Settlement zip · sandbox creds)
> **Dependencies:** ⚠ W1 + W2 complete · Settlement Engine v1 zip uploaded · JazzCash + Easypaisa sandbox creds
> **Risk:** 🔴 HIGHEST · founder critical actions block this sprint

---

## 🎯 SPRINT GOAL

```
By W3 end (May 27):
  ✅ Customer can pay via JazzCash/Easypaisa
  ✅ Money flows: Customer → Escrow → Provider + 5-way split
  ✅ Refunds reverse the entire split atomically
  ✅ All 58 STL gold-master tests pass
  ✅ Race conditions prevented · idempotency enforced
  ✅ Audit hash chain immutable
```

---

## 📋 W3 TICKET PACK · 12 tickets · ~85 SP total

---

### 🎫 W3-T01 · Wallet Tables Schema + Migration · 5 SP

**Title:** Implement wallet · wallet_transactions · settlements tables

**Description:**
Create 3 wallet-related tables in PostgreSQL via Prisma migration. Per `EHB-EXECUTION-DETAIL-PATCHES-V1.md` Section A.

**Acceptance Criteria:**
- [ ] `wallets` table with: wallet_id (UUID PK) · user_id (FK) · wallet_type (ENUM 8 values) · currency (CHAR(3) default PKR) · available_balance · locked_balance · status · timestamps
- [ ] `wallet_transactions` table with: transaction_id (UUID PK) · wallet_id (FK) · transaction_type (ENUM) · amount · currency · reference_id · status · fraud_score · created_at
- [ ] `settlements` table with: settlement_id (UUID PK) · order_id (FK) · gross_amount · platform_fee · franchise_fee · provider_fee · tax_amount · net_amount · status · processed_at · created_at
- [ ] All FKs have ON DELETE RESTRICT (no cascade for financial)
- [ ] Indexes on user_id · wallet_id · order_id · status · created_at
- [ ] Migration runs cleanly · rollback tested
- [ ] Prisma schema validation passes
- [ ] Audit columns on all 3 tables

**Dependencies:** W1-T01 (repo bootstrap)
**QA Gate:** Migration up → seed → migration down → no orphans

---

### 🎫 W3-T02 · Settlement Engine Core · 8 SP

**Title:** Implement Settlement Engine v1 (5-way split)

**Description:**
Build atomic settlement service per locked Round 3 split. Founder uploads zip · dev integrates.

**Acceptance Criteria:**
- [ ] `settlementService.calculateSplit(grossAmount)` returns: `{ hq: 50%, sub: 20%, master: 10%, agent: 10%, reserve: 10% }` per universal rule
- [ ] Sub internal split: `{ owner: 40%, sales: 25%, support: 15%, office: 10%, tax: 10% }` of Sub's 20%
- [ ] Health Track A: `{ provider: 85%, hq: 10%, reserve: 5% }` (industry exception)
- [ ] Health Track B: `{ provider: 70%, hq: 10%, sub: 10%, reserve: 10% }` (industry exception)
- [ ] All splits use BigInt arithmetic (no floating point money bugs)
- [ ] Decimal precision: 2 (PKR · paisa-level accuracy)
- [ ] Idempotency key on every settlement (no duplicate processing)
- [ ] DB transaction (BEGIN/COMMIT/ROLLBACK) for atomicity

**Dependencies:** W3-T01 · founder Settlement Engine zip uploaded
**QA Gate:** PKR 100,000 order → exact split verified · race condition test passes

---

### 🎫 W3-T03 · Escrow Lock/Release Logic · 5 SP

**Title:** Implement escrow flow (lock on payment · release on confirmation)

**Description:**
Money locks in escrow wallet on customer payment · releases to provider + franchise wallets only on service confirmation OR auto-release after 30-day cooling period.

**Acceptance Criteria:**
- [ ] `escrowService.lock(orderId, amount)` moves customer money → escrow wallet
- [ ] `escrowService.release(orderId, confirmation)` triggers settlement split + distributes
- [ ] `escrowService.refund(orderId, reason)` reverses split + refunds customer
- [ ] Dispute pause: `escrowService.freeze(orderId)` · holds escrow until DMO resolves
- [ ] Auto-release cron after 30 days (per refund window · per Round 12)
- [ ] All operations audit-logged with hash chain link

**Dependencies:** W3-T02
**QA Gate:** Lock → confirmation → release · split reaches 5 wallets · auto-release cron works

---

### 🎫 W3-T04 · JazzCash Integration · 8 SP

**Title:** JazzCash payment + webhook integration

**Description:**
Integrate JazzCash sandbox for payment initiation · webhook for confirmation · per `EHB-INTEGRATIONS.md` lock.

**Acceptance Criteria:**
- [ ] `POST /api/v1/payments/init` accepts: `{ orderId, amount, gateway: "jazzcash" }` · returns redirect URL
- [ ] JazzCash sandbox creds in `.env` (NEVER committed)
- [ ] `POST /api/v1/payments/webhook/jazzcash` receives confirmation · validates signature · updates order status
- [ ] Idempotency: webhook called twice → no double-credit
- [ ] Adapter pattern (per CLAUDE.md hard rule · never call JazzCash directly · always via adapter)
- [ ] Failure handling: payment timeout · invalid signature · network error → retry queue (BullMQ)
- [ ] Payment audit log entry per attempt

**Dependencies:** Founder JazzCash sandbox creds · W3-T03
**QA Gate:** End-to-end payment in sandbox · webhook signature validation passes

---

### 🎫 W3-T05 · Easypaisa Integration · 5 SP

**Title:** Easypaisa payment + webhook integration

**Description:**
Same as W3-T04 but for Easypaisa.

**Acceptance Criteria:**
- [ ] Same pattern as W3-T04 · `gateway: "easypaisa"`
- [ ] Adapter shares interface with JazzCash adapter
- [ ] Both gateways selectable per order
- [ ] Webhook signature validation per Easypaisa docs

**Dependencies:** Founder Easypaisa sandbox creds · W3-T04 (pattern)
**QA Gate:** End-to-end payment in sandbox

---

### 🎫 W3-T06 · 5-Way Revenue Split Distribution · 8 SP

**Title:** Distribute split to 5 wallets atomically

**Description:**
On settlement release · simultaneously credit 5 wallets (HQ · Sub · Master · Agent · Reserve) within single DB transaction.

**Acceptance Criteria:**
- [ ] Single DB transaction for all 5 wallet credits
- [ ] If any wallet credit fails → rollback all 5
- [ ] Wallet `available_balance` updated · `wallet_transactions` row inserted per wallet
- [ ] Audit hash chain entry covers all 5 transactions
- [ ] Race condition: 2 simultaneous settlements for same order → one succeeds · other rejects (idempotency key)
- [ ] Performance: 5-wallet update < 200ms

**Dependencies:** W3-T01 · W3-T02 · W3-T03
**QA Gate:** Concurrent test (10 settlements parallel · no duplicates · no lost money)

---

### 🎫 W3-T07 · Sub Internal Split (40/25/15/10/10) · 5 SP

**Title:** Implement Sub franchise internal disbursement (7-day window)

**Description:**
After Sub receives 20% · within 7 days disburse internally per Round 3 lock.

**Acceptance Criteria:**
- [ ] Cron job runs daily at 02:00 PKT · checks Subs with pending internal split
- [ ] If Sub doesn't disburse within 7 days → -50% routing penalty (next orders)
- [ ] `subDisbursementService.disburse(subId, settlementId)` splits Sub's 20%:
  - Owner 40% · Sales 25% · Support 15% · Office 10% · Tax 10%
- [ ] Each disbursement = wallet_transactions row · audit logged
- [ ] Sub admin UI shows pending disbursements (Phase 1 basic)

**Dependencies:** W3-T06
**QA Gate:** 7-day cron test (mock dates) · penalty applied correctly

---

### 🎫 W3-T08 · Refund Reversal Logic · 8 SP

**Title:** Refund reverses entire 5-way split atomically

**Description:**
Customer refund → reverse all 5 wallet credits → return to customer wallet · per `4-flows/REFUND-FLOW.md`.

**Acceptance Criteria:**
- [ ] `refundService.processRefund(orderId, reason)` reverses settlement
- [ ] All 5 wallet debits in single DB transaction
- [ ] If Sub already disbursed internally → debit from Sub Owner wallet (Sub takes hit)
- [ ] Customer wallet credited with full refund amount
- [ ] Original payment reversed via gateway (JazzCash/Easypaisa refund API)
- [ ] Audit log entry · hash chain unbroken
- [ ] Race condition: refund + simultaneous disbursement → one wins · no double-spend

**Dependencies:** W3-T06 · W3-T07
**QA Gate:** Full refund test · all 5 wallets debited · customer credited · audit chain valid

---

### 🎫 W3-T09 · Payout Cron Job · 3 SP

**Title:** Daily payout cron for accumulated wallet balances

**Description:**
Subs · Masters · providers can request payout via wallet → bank transfer cron.

**Acceptance Criteria:**
- [ ] Cron at 04:00 PKT · processes pending payout requests
- [ ] Withdrawal threshold per role (per locked PSS rules)
- [ ] PSS L4+ required for withdrawal (per PSS skill Rule 4)
- [ ] STL band caps per `5-economy/TOKENOMICS.md`
- [ ] Bank transfer adapter (placeholder for HBL/JazzCash mass payment)
- [ ] Failed payouts retry 3x · then manual review queue

**Dependencies:** W3-T06
**QA Gate:** 10 mock payouts · cron processes · STL caps enforced

---

### 🎫 W3-T10 · 58 STL Gold-Master Tests · 13 SP

**Title:** Write/migrate all 58 STL regression tests

**Description:**
Per `EHB-EXECUTION-DETAIL-PATCHES-V1.md` Section B · 10 test groups · 58 total tests.

**Acceptance Criteria:**
- [ ] All 58 tests written in Jest/Vitest
- [ ] Test groups: Access (8) · Upgrades (7) · Penalties (6) · Visibility (5) · Automation (8) · Governance (7) · Fraud Impact (5) · Emergency Logic (4) · Audit Trails (4) · Revenue Logic (4)
- [ ] All tests pass on CI
- [ ] Locked: any STL formula change re-runs ALL 58 (per CLAUDE.md hard rule)
- [ ] Test fixtures use seed data
- [ ] Snapshot stability over 100 runs

**Dependencies:** Existing `stlService.js` (per task #15)
**QA Gate:** `pnpm test:stl` → 58/58 pass · zero flakes · CI green

---

### 🎫 W3-T11 · Audit Hash Chain (immutable) · 5 SP

**Title:** Implement SHA-256 hash chain for all financial events

**Description:**
Every wallet_transaction · settlement · refund event → hash chained to previous entry · tampering detectable.

**Acceptance Criteria:**
- [ ] `audit_log` table extended with `previous_hash` column
- [ ] Hash = SHA-256(event_data + previous_hash)
- [ ] Genesis entry per Sub/wallet
- [ ] Verification function detects ANY tampering (changed amount · order · timestamp)
- [ ] Daily integrity check cron
- [ ] Forensic search: query by user_id · order_id · date range

**Dependencies:** W3-T01 · existing audit_log table
**QA Gate:** Manual tampering test → integrity check fails as expected

---

### 🎫 W3-T12 · Race Condition Test Suite · 8 SP

**Title:** Concurrent transaction test harness (k6 + Jest)

**Description:**
Stress test settlement system · prevent double-credit · lost-money · split-mismatch bugs.

**Acceptance Criteria:**
- [ ] k6 script: 100 concurrent settlements for same order → exactly 1 succeeds
- [ ] k6 script: 1000 settlements/min → all process correctly
- [ ] Refund + settlement concurrent → exactly 1 wins
- [ ] Wallet balance never negative · never double-credited
- [ ] Idempotency keys prevent duplicates
- [ ] Test report: pass/fail · timing · success rate
- [ ] Fix any leak found before W3 close

**Dependencies:** W3-T06 · W3-T08
**QA Gate:** 0 lost transactions · 0 duplicates · 0 negative balances over 10K test runs

---

## 📊 W3 SPRINT METRICS

| Metric | Target |
|--------|:------:|
| Total Story Points | 81 SP |
| Tickets | 12 |
| Backend Dev capacity (W3) | 80 SP (1 dev × 1 week × 8 hr/day × 2 SP/hr) |
| Buffer | -1 SP (tight · founder helps with creds) |
| Velocity | High-risk · highest-priority sprint |

---

## 🚨 W3 BLOCKERS (founder critical actions)

| Action | Owner | Deadline |
|--------|-------|----------|
| Settlement Engine v1 zip upload | Founder | Before W3 start (May 21) |
| JazzCash sandbox creds | Founder | Before W3-T04 (May 22-23) |
| Easypaisa sandbox creds | Founder | Before W3-T05 (May 24) |
| SECP business account (production payments) | Founder | Phase 2 (post-pilot) |

---

## ✅ W3 EXIT CRITERIA (go/no-go to W4)

- [ ] All 12 tickets closed
- [ ] 58 STL gold-master tests pass
- [ ] Race condition test suite green
- [ ] End-to-end payment flow works in sandbox
- [ ] Refund flow works (lock → release → refund → reverse)
- [ ] Audit hash chain immutable
- [ ] Backend dev demo to founder · go/no-go vote

If any criterion fails · W3 extends 2-3 days into W4 buffer · pilot date risk assessed.

---

## 🔗 BINDING REFERENCES

- `EHB-EXECUTION-DETAIL-PATCHES-V1.md` Section A (Settlement flow + 3 wallet tables)
- `EHB-EXECUTION-DETAIL-PATCHES-V1.md` Section B (58 STL test groups)
- `EHB-FRANCHISE-CANONICAL-V2.md` v2.1 (5-way split lock)
- `EHB-PRIORITY-BUILD-ORDER.md` v1.0 (W3 = Phase 3 Payments)
- `_planning/W1-FOUNDATION-TICKETS.md` (foundation prerequisite)
- `_planning/W2-TRUST-COMPLIANCE-TICKETS.md` (trust prerequisite)
- `_settings/EHB-CORE-ENGINE.md` (anti-duplication patterns)
- `4-flows/ESCROW-FLOW.md`
- `4-flows/REFUND-FLOW.md`
- `5-economy/TOKENOMICS.md`

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase F.1 · Execution Batch 1 item #1)** — Created. 12 W3 tickets · 81 SP · Settlement Engine + Wallet + JC/EP + 58 STL tests + audit hash chain + race conditions.

---

*W3 Payment Sprint · LOCKED 2026-05-08 · "Money moves correctly · or pilot doesn't launch."*
