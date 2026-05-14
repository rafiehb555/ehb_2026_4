# EHB Priority Build Order · Canonical v1.0

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Round 27)
> **Authority:** Founder-confirmed 7-phase progressive build order
> **Pilot date:** June 5, 2026 · Phase 1+2+3 must complete before pilot

---

## 🎯 7-PHASE PROGRESSIVE BUILD ORDER

| Phase | Name | What gets built | Sprint mapping | Status |
|:-----:|------|-----------------|:--------------:|:------:|
| **1** | **Auth + Users + Roles** | Authentication · CNIC + phone OTP · sessions · 14-table schema · RBAC | W1 (May 7-13) | 🟢 Ready |
| **2** | **Appointments + Doctors + Hospitals** | Service browse · order placement · service provider profiles · CRB basic | W2 (May 14-20) | 🟢 Ready |
| **3** | **Payments + Notifications + STL** | JazzCash + escrow · settlement engine · 5-way splits · STL daily cron · in-app notifications | W3 (May 21-27) | 🟡 Pending Settlement zip |
| **4** | **AI + Telemedicine** | OpenAI integration · 4 hard-coded fraud rules · Phase 2: WebRTC + AI co-pilot | W4 partial · Phase 2 full | 🟡 Phase 1 minimal · Phase 2 full |
| **5** | **Emergency + Governance** | DMO 7-tier complaint queue · slashing · audit hash chain · escalation cron · F4 governance | W2 + W4 partial · Phase 2 full | 🟡 Phase 1 basic · Phase 2 advanced |
| **6** | **Analytics + Franchise** | Multi-tier dashboards · F4 operational scoring · franchise hierarchy depth · Master oversight · auto-promotion | W4 partial · Phase 2 expansion | 🟡 |
| **7** | **Scaling + Multi-country** | DigitalOcean Load Balancer · multi-region · F5 international · multi-currency · 38 industries | Phase 3+ (year 2-3) | 🔴 Phase 3 |

---

## 🔄 PHASE-TO-SPRINT MAPPING

### Phase 1 (PILOT · June 5)

```
W1 (May 7-13): Phase 1 of build order
   └─ Auth + Users + Roles + 14-table schema + RBAC + Audit + Security

W2 (May 14-20): Phase 2 + Phase 5 partial
   └─ Service catalog + provider profiles
   └─ STL daily cron · complaints · 4 fraud rules · 4h escalation
   └─ CRB basic (user verification only)

W3 (May 21-27): Phase 3 (CRITICAL)
   └─ Wallets + escrow + JazzCash + Settlement Engine + 5-way splits + Sub internal split + refunds + payout cron
   └─ ⚠ HIGHEST RISK · founder upload Settlement Engine zip mandatory before W3 start

W4 (May 28 - Jun 3): Phase 6 partial + stabilization
   └─ Dashboards (User · Sub · Master · Admin · 4 dashboards)
   └─ Monitoring (Prometheus + Grafana)
   └─ 5 pilot Subs onboarding
   └─ E2E smoke test · pentest · UAT
   └─ Founder demo · go/no-go gate

Jun 5: PILOT LAUNCHES (5 cities · 5 Subs · Education + Business)
```

### Phase 2 (POST-PILOT · 5/5 KPI Gate)

```
30 days post-launch monitoring → if 5/5 KPIs pass:
   ├─ LW1 Leaders Wallet build
   ├─ CRB 8 entity types (full ladder)
   ├─ F4 advanced compliance + DMO 7-role staffing
   ├─ Phase 4 full (AI orchestration · WebRTC telemedicine)
   ├─ Phase 5 full (DMO governance · slashing · appeals · region kill)
   ├─ Phase 6 full (analytics · 38 industries · franchise Phase 2)
   ├─ Health (HLT/WMS) industry activation (per Round 27 spec)
   └─ Mobile app (React Native)
```

### Phase 3 (Year 2-3 · International)

```
Phase 7 unlocks:
   ├─ Multi-country (UAE · KSA · UK)
   ├─ Multi-currency + FX
   ├─ Country-specific governance (per F5)
   ├─ 38 industries progressive rollout
   ├─ Blockchain validator network
   └─ EHBGC token activation (international)
```

---

## ⚠ CRITICAL DEPENDENCIES

| Phase | Depends on | Risk if blocked |
|:-----:|------------|-----------------|
| 1 | Devs hired · DO+GitHub provisioned · founder Master Plan understood | Pilot delays · everything cascades |
| 2 | Phase 1 done · Service Catalog finalized | W2 cannot start · STL formula needs categories |
| 3 | Settlement Engine v1 zip · JazzCash sandbox creds · SECP business account | W3 blocked · treasury cannot run · no payouts |
| 4 | OpenAI API key · existing AI infra (already built per task #183) | AI features delayed |
| 5 | DMO config tables · governance rules locked · officer roles staffed (Phase 2) | Compliance gaps |
| 6 | Phase 2 complete · 38 industries data · 5/5 KPI gate passed | International expansion blocked |
| 7 | Phase 6 complete · multi-country compliance done · regulator APIs integrated | Year 2-3 scaling delayed |

---

## 🚦 ANTI-CREEP RULES (per MES v1.2 lock)

For ANY new feature/industry/department request:

1. **Pilot critical?** If YES → fits Phase 1-3 sprint plan. If NO → Phase 2+ backlog.
2. **Schema impact?** Any new DB table/column requires founder approval.
3. **Endpoint impact?** Any new API endpoint beyond MES v1.2 (15) requires founder approval.
4. **Phase scope creep?** Block Phase 2 work in Phase 1 sprints. Block Phase 3 in Phase 2.
5. **Industry-specific?** Health uses Hybrid Track A/B revenue · Education + Business universal 50/20/10/10/10 · don't blur.

---

## 📊 SUCCESS METRICS PER PHASE

| Phase | Pass criteria |
|:-----:|---------------|
| 1 | All 14 tables + auth flow + dashboards work · founder demo |
| 2 | Score cron runs daily · complaints flow end-to-end · CRB user verify works |
| 3 | Money moves correctly · 58 STL gold-master tests pass · refunds reverse correctly · race conditions prevented |
| 4 | (Phase 1 minimal) · 4 fraud rules fire · 4h escalation cron runs |
| 5 | (Phase 1 basic) · audit hash chain valid · DMO complaint resolves T2-T3 |
| 6 | (Phase 1 polish) · 4 dashboards usable · monitoring catches issues · UAT signed |
| Pilot | 5/5 KPIs pass for 30 days |
| 7 | Phase 2-3 unlock based on data |

---

## 🔗 BINDING REFERENCES

- `EHB-FOUNDER-MASTER-PLAN-V1.md` §15 Development Phases
- `_planning/IMPLEMENTATION-ROADMAP.md` (W1-W4 detailed)
- `_planning/W1-FOUNDATION-TICKETS.md`
- `_planning/W2-TRUST-COMPLIANCE-TICKETS.md`
- `EHB-FRANCHISE-CANONICAL-V2.md` v2.1
- `PHASE-1-MES-ARCHITECTURE.md` v1.2

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Round 27)** — Created. 7-phase founder-confirmed build order · phase-to-sprint mapping (W1-W4 + Phase 2 post-pilot + Phase 3 year 2-3) · critical dependencies · anti-creep rules · success metrics per phase.

---

*EHB Priority Build Order v1.0 · LOCKED 2026-05-08 · "Right thing · right time · right phase."*
