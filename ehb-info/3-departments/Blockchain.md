# Blockchain — EHB Trust & Transparency Layer

**Status:** Canonical spec (v1.0) · Merged from `uploads/ehb_blockchain.md` (Batch-2, 2026-04-11)
**Related:** `Wallet.md §7` · `STL.md §9` · `DMO.md §22.13`

---

## 1. Purpose

The Blockchain layer is EHB's **trust + transparency ledger**. It stores immutable records of anything that must survive tampering: transactions, coin locks, STL changes, verification proofs, and franchise validations. Where the core platform (Mongo + Redis) is fast, blockchain is *final*.

## 2. Three-phase roadmap

| Phase | Chain                                  | Why                                              |
|-------|-----------------------------------------|---------------------------------------------------|
| 1     | **Binance Smart Chain (BSC)**           | Fastest + cheapest to ship. EHBGC as BEP-20.     |
| 2     | **Mosaic Blockchain** (EHB's own)       | Permissioned or hybrid, custom gas economics.    |
| 3     | **Polkadot Parachain**                  | Full decentralisation + cross-chain bridges.     |

> ⚠️ **Legacy contradiction** — early legacy docs listed Polkadot as Phase-1 primary. Batch-2 re-sequences it to Phase-3 after the Mosaic chain is battle-tested. Adopted here. Flagged in `DMO.md §24 row 7`.

## 3. What lives on chain

- **Transactions** — every wallet mutation (deposit, withdrawal, transfer, stake)
- **Coin locks** — lock/unlock events as auditable proofs
- **STL changes** — every STL delta anchored as a hash
- **Verification proofs** (optional) — CRB certificate hashes (not the documents themselves)
- **Franchise validations** — franchise approvals/denials hashed for dispute resolution

## 4. Data flow

```
User Action
    ↓
DMO Validation (PSS + Up-Guard + business rules)
    ↓
Wallet / STL / CRB state update (Mongo)
    ↓
Blockchain Record (batched, async, hashed)
```

The platform is **never blocked** on chain confirmation. Mongo is authoritative for live reads; chain is authoritative for disputes and audits.

## 5. Security model

- **Smart contracts** for EHBGC, staking, and marketplace escrow
- **Cryptographic validation** — every on-chain event is signed by the platform authority key
- **Fraud detection integration** — DMO Up-Guard can halt on-chain writes for a user under investigation
- **Merkle batching** — STL and verification events are batched hourly as Merkle roots to keep gas costs down (suggestion from my §23 analysis — proposed, awaiting user sign-off)

## 6. Benefits

- Tamper-proof history for disputes and regulators
- Transparency that can be independently verified
- Decentralised trust — users don't have to take EHB's word for anything
- Regulator-friendly audit trail

## 7. Open questions — ANSWERED (2026-05-13)

### Which events go on-chain per phase?

**Phase 1 (BSC):** Only the highest-trust events to keep gas low.
- ✅ CRB Certificate issuance (each cert = 1 chain write · ~$0.10)
- ✅ Catastrophic slashing decisions (network blacklist · permanent record)
- ✅ Founder Council Tier-7 decisions (immutable governance record)
- ❌ Routine transactions (stay in MongoDB · summarized weekly)
- ❌ STL changes (Mongo only · audit-logged)
- ❌ DMO complaints (Mongo only · re-anchor to chain only if catastrophic)

**Phase 2 (EHB Mosaic):** Cheap chain · anchor more.
- Add: PSS upgrades · CRB refill confirmations · franchise revenue distributions
- Add: All DMO Tier 5+ decisions

**Phase 3 (Polkadot):** Full transparency on-demand.
- Add: Optional opt-in for users to anchor any of their transactions

### Bridge strategy: BSC → Mosaic migration

- **BSC certs immutable forever** — promise to users
- **New Phase 2 certs anchor to Mosaic** — fresh chain · cheap gas
- **Optional re-anchor:** users can pay $0.50 to also anchor old BSC cert to Mosaic
- **Verification UI** shows both chains side-by-side · either one is sufficient for trust

### Custody: 2-of-3 Multi-sig

- **Key 1:** Founder (Muhammad Rafi) · personal hardware wallet (Trezor)
- **Key 2:** CTO (when hired) · separate hardware wallet
- **Key 3:** Cold storage hardware wallet · stored in K2 Tower office safe
- **Daily ops hot wallet:** Auto-refilled to $1,000 max from cold · 1-of-1 signing OK for small txns
- **Large operations** (>$500 single txn or >$5,000 daily): require 2-of-3 signatures

### Mongo ↔ Chain mismatch resolution

- **Default rule:** Chain wins for cert validity · Mongo wins for everything else
- **Reason:** Chain is slower to write but tamper-proof · Mongo is fast but mutable
- **Reconciliation cron:** Every 6 hours · compares chain anchors against Mongo records · flags discrepancies to DMO Tier 4

## 8. Gas Fee Budget (2026-05-13)

| Phase | Volume Estimate | Cost per Cert (gas) | Monthly Cost | Annual |
|---|---|---|---|---|
| Phase 1 Months 1-3 | 5K certs/mo | $0.10 | $500 | $6,000 |
| Phase 1 Months 4-12 | 20K certs/mo | $0.10 | $2,000 | $24,000 |
| Phase 2 (Mosaic) | 100K certs/mo | $0.01 (cheap) | $1,000 | $12,000 |
| Phase 3 (Polkadot) | TBD | TBD | TBD | TBD |

**Revenue offset:** Cert issuance fee PKR 100 (~$0.35) charged to user covers gas + margin.

**Reserve mechanism:** 5% of cert revenue auto-allocated to "Blockchain Operations Fund" to handle gas price spikes.

## 9. Disaster Recovery

| Scenario | Response |
|---|---|
| BSC chain outage <24h | Queue cert issuance · batch-write when restored · user sees "blockchain confirmation pending" |
| BSC outage >24h | Issue cert with off-chain signed timestamp (founder key) · re-anchor when restored |
| BSC chain split/fork | Founder Council emergency meeting · pick canonical chain · document publicly |
| Gas price spike >5× normal | Pause cert issuance temporarily · users notified · auto-resume when normal |
| Hot wallet drained (hack) | Cold storage backup · 2-of-3 multi-sig required to recover · max loss = hot wallet cap ($1K) |
| All 3 hardware wallets lost | Founder Council emergency · transition to new wallet · old chain certs remain valid forever |

## 10. Testnet → Mainnet Rollout Plan

| Sprint | Phase | Network |
|---|---|---|
| Sprint 1-2 (Days 1-28) | Foundation build | BSC Testnet · no real gas |
| Sprint 3-4 (Days 29-56) | Cert flow build | BSC Testnet · test with mock data |
| Sprint 5 (Days 57-70) | Hardening | BSC Testnet · pen-test smart contract |
| Sprint 6 Day 71 | Mainnet launch | BSC Mainnet · with first real cert |

## Changelog

| Date       | Ver | Change |
|------------|-----|--------|
| 2026-04-11 | 1.0 | Created from Batch-2 `uploads/ehb_blockchain.md`; BSC→Mosaic→Polkadot phasing confirmed |
| 2026-05-13 | 1.1 | Answered 4 open questions: events per phase · BSC→Mosaic bridge · 2-of-3 multi-sig custody · Mongo↔chain mismatch rule. Added gas fee budget · disaster recovery · testnet→mainnet plan. |


---

## EHB AI Integration (Inherited)

This document inherits AI integration from EHB's universal AI Ocean principle.
See `1-master/EHB-AI-OCEAN-MANIFESTO.md` for the full doctrine.

AI is integrated via parent canonical docs · relevant auto-architect skills (PSS · CRB · JPS · DMO · Wallet · Franchise · AI Marketplace · Admin · Home Dashboard · UIUX · Industry Onboarder · Content Simplifier · User Story Generator · Blockchain) · 11-tier AI subscription system · and 6 AI Flagship modules (Lawyer · Diagnosis · Tutor · Resume · Business Advisor · Fraud Detector).

Founder lock: **No EHB component operates without AI integration.**

