# EHB Compliance Checklist — SOC 2 + GDPR + PDPL + Country-specific

> **Status:** v1.0 · 2026-05-04 · Phase 5 deliverable
> **Owner:** Founder + Legal + Backend Lead
> **Frameworks:** SOC 2 Type II · GDPR (EU) · PDPL (Saudi) · DIFC DPL (UAE) · Pakistan PDPA

This is the **single living checklist** EHB tracks toward enterprise + multi-country compliance. Each row has owner + target date + evidence pointer.

---

## 🛡 SOC 2 Type II — Common Criteria

Target: **Audit start Q4 2026 · Type II report Q2 2027**

### Security (CC6)

| # | Control | Status | Evidence |
|---|---------|--------|----------|
| CC6.1 | Logical access — RBAC enforced everywhere | ✅ | `services/api/src/middleware/auth.js` · `requireFounder.js` · `requireL10` |
| CC6.2 | MFA for all admin/founder accounts | ⏳ | Phase 5 backend wiring |
| CC6.3 | Account provisioning audit log | ✅ | `Audit` Mongo model · all founder access logged |
| CC6.6 | Production access via VPN/bastion only | ⏳ | Fly.io WireGuard config pending |
| CC6.7 | Encryption in transit (TLS 1.3) | ✅ | Fly.io force_https · CloudFlare in front |
| CC6.8 | Encryption at rest | ✅ | Mongo Atlas KMS · Fly volumes encrypted |

### Availability (A1)

| # | Control | Status | Evidence |
|---|---------|--------|----------|
| A1.1 | 99.5% uptime SLA monitoring | ✅ | Prometheus + Grafana stack · `infra/prometheus/` |
| A1.2 | DR plan tested annually | ⏳ | Phase 5 — quarterly tabletop exercise |
| A1.3 | Multi-region failover | ✅ | Fly.io regional fallback (khi → dxb → ams) |
| A1.4 | Backup retention 90 days | ✅ | Mongo daily snapshot · S3 cold storage |

### Processing Integrity (PI1)

| # | Control | Status | Evidence |
|---|---------|--------|----------|
| PI1.1 | STL formula gold-master tests | ✅ | 58 regression tests · `services/api/src/services/stlService.js` |
| PI1.2 | Idempotent payment processing | ✅ | Stripe + JazzCash webhooks with replay guard |
| PI1.3 | Audit log for all financial transactions | ✅ | `WalletTransaction` + `Audit` collections |

### Confidentiality (C1)

| # | Control | Status | Evidence |
|---|---------|--------|----------|
| C1.1 | PII redaction in logs | ✅ | `loggerSafe.js` · email/phone hashed · 8-step blueprint rule #4 |
| C1.2 | Customer data isolation per country | ⏳ | Phase 5 — region-scoped Mongo shards |
| C1.3 | NDA on file for all employees + contractors | ⏳ | Founder kit signing flow |

### Privacy (P1-P8)

| # | Control | Status | Evidence |
|---|---------|--------|----------|
| P1 | Privacy notice on signup | ⏳ | `/concepts#privacy` page exists, needs versioning |
| P2 | Data subject access (DSAR) export | ✅ | `POST /api/power/export/profile` (L10) |
| P3 | Right to deletion | ⏳ | Phase 5 — `DELETE /api/users/me` with 30-day grace |
| P4 | Consent recorded for all data uses | ⏳ | Phase 5 — consent ledger |

---

## 🇪🇺 GDPR (EU users)

| # | Article | Status | Evidence |
|---|---------|--------|----------|
| Art. 5  | Lawful basis recorded per processing activity | ⏳ | RoPA (Records of Processing) — Phase 5 |
| Art. 6  | Consent OR contract OR legitimate interest tagged | ⏳ | Per-event flag in `user_events` |
| Art. 13 | Privacy notice at collection | ✅ | Signup form has link |
| Art. 15 | Subject access request (SAR) | ✅ | Power portal export |
| Art. 17 | Right to erasure | ⏳ | Phase 5 backend |
| Art. 20 | Data portability (JSON/CSV) | ✅ | Power portal `/export/profile` |
| Art. 25 | Privacy by design (memory off toggle) | ✅ | AI Memory toggle · 8-step blueprint rule #8 |
| Art. 30 | RoPA documented | ⏳ | Phase 5 |
| Art. 32 | Encryption + access controls | ✅ | TLS · KMS · RBAC |
| Art. 33 | 72-hour breach notification process | ⏳ | Runbook draft Phase 5 |
| Art. 35 | DPIA for high-risk processing (AI on health data) | ⏳ | DPIA template Phase 5 |

---

## 🇸🇦 Saudi PDPL

| # | Requirement | Status | Evidence |
|---|-------------|--------|----------|
| Data residency | All Saudi user data stored in KSA | ⏳ | Phase 5 — Saudi region (Mongo + Fly) |
| Nafath/Absher KYC | Required for KSA financial transactions | ⏳ | `services/ai-core/country-kb/SA.json` config exists |
| Arabic language privacy notice | Must be available in Arabic | ✅ | `apps/web/lib/i18n/locales/ar.json` |
| Cross-border transfer approval | SDAIA approval before transferring out | ⏳ | Phase 5 legal |
| Halal payment guarantee | No interest-bearing flows | ✅ | `country-kb/SA.json` `noInterest: true` |

---

## 🇦🇪 UAE DIFC DPL + ADGM

| # | Requirement | Status | Evidence |
|---|-------------|--------|----------|
| UAE Pass integration | Verified KYC | ⏳ | Phase 5 backend — `AE.json` config |
| Data localization | UAE residents data in UAE region | ⏳ | Phase 5 region split |
| Arabic + English UI | Both required for UAE-licensed services | ✅ | i18n locales ready |

---

## 🇵🇰 Pakistan PDPA

| # | Requirement | Status | Evidence |
|---|-------------|--------|----------|
| NADRA verification (PSS) | National ID verified at L3+ | ✅ | PSS flow live |
| SBP compliance for wallets | EHB Wallet adheres to SBP guidance | ✅ | `services/api/src/services/walletService.js` |
| Urdu language support | Native UI | ✅ | i18n `ur.json` |
| Local data storage option | Phase 5 — Pakistan region | ⏳ | Phase 5 |

---

## 🤖 AI-specific responsibilities

| Concern | Mitigation | Status |
|---------|-----------|--------|
| Hallucination on health/legal | Industry-risk routing → GPT-4 with citations | ✅ `industry-risk.ts` |
| Bias in CV review | Periodic fairness audit · diverse test set | ⏳ Quarterly Phase 5 |
| Memory off toggle respected | NO writes when user toggles off | ✅ Hard-locked in `AiMemory` model |
| Halal/age content filter | PK/SA default-on · age-gate sensitive | ✅ `country-kb/*.json` |
| Right to AI explanation | Multi-AI Box shows source/model/STL/type | ✅ Live |
| Children's data (under-13) | Refuse signup · per Pakistan PECA | ⏳ Phase 5 hard block |

---

## 📋 Quarterly review checklist

Every 3 months the founder + legal sign off on:

- [ ] All policies up to date (privacy · ToS · cookie · acceptable use)
- [ ] Pen-test report from external firm (annual minimum)
- [ ] DSAR queue cleared within 30 days
- [ ] Breach drill + tabletop exercise completed
- [ ] All employees have refreshed security training
- [ ] DPA (Data Processing Agreement) signed with new sub-processors
- [ ] Sub-processor list updated on `/concepts#privacy`
- [ ] Cookie banner consent rates reviewed
- [ ] AI fairness audit on 100 random WMS/OLS responses

---

## 🔗 Linked

- `1-vision/EHB-MASTER-PLAN.md` — overall vision
- `10-ai-system/PRODUCTION-BLUEPRINT.md` — all 5 phases
- `infra/clickhouse/init.sql` — data retention rules
- `services/api/src/services/polkadotMainnet.js` — on-chain audit anchor
- `services/api/src/middleware/security.js` — security headers
- `apps/web/lib/i18n/locales/` — language packs (en · ur · ar · tr)
- `services/ai-core/country-kb/` — country-specific KB configs

---

*EHB Compliance Checklist v1.0 · LOCKED 2026-05-04 · Owner: Founder + Legal*
