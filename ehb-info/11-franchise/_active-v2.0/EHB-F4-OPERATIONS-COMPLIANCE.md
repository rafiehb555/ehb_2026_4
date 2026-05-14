# EHB F4 · Operations & Compliance Enforcement Canonical v1.0

> **Status:** 🔴 LOCKED v1.0 · 2026-05-06 (Round 12)
> **Authority:** Founder full-batch lock (10 main F4 questions + 5 final F4 sub-decisions)
> **Build status:** ⏳ Policy locked · code DEFERRED to Phase 2 (post-pilot)
> **Pilot impact:** ✅ June 5 unaffected · pilot uses simplified compliance (existing 48h SLA + Master review)

---

## 🎯 EVOLUTION

F4 is no longer "just compliance". It evolved into:

> **AI-assisted distributed operational governance + rehabilitation ecosystem**

with portable reputation, public trust profiles, distributed anti-fraud intelligence, multi-tier complaint priority, and remote compliance workforce.

---

## 🔍 1. AUDIT ENGINE (LOCKED)

All 4 audit types enabled:

| Audit Type | Trigger | Frequency |
|------------|---------|-----------|
| **Scheduled audits** | Calendar-based | Quarterly per franchise · annually per Master |
| **Random audits** | RNG-driven sampling | ~5% of active franchises monthly |
| **AI-triggered audits** | Score drop · pattern anomaly · flag spike | On-demand within 24h |
| **User-requested audits** | Customer complaint or franchise self-request | Within 7 days of request |

### QA Model (LOCKED)
**Manual franchise verification + AI monitoring + escalation governance** = hybrid approach.

---

## ⚖️ 2. PENALTY MATRIX (LOCKED)

### 6 penalty types enabled

| Penalty | Authority | Reversibility |
|---------|-----------|----------------|
| **Warnings** | Sub/Master/AI | Recorded · no impact on payouts |
| **Fines** | Master/Corporate (caps per tier) | Auto-deducted from wallet |
| **STL downgrade** | Auto-system + manual override (PSS/Core) | Reversible via cure period |
| **Temporary suspension** | Master/Corporate/Country/HQ | Time-bound · auto-reactivate |
| **Payout freeze** | Any upper tier (4h escalation per F1) | Reversible on resolution |
| **Permanent ban** | 🔒 **Company/Core ONLY** | Final · only via appeal |

### Permanent ban governance
- **Only EHB Core** can issue permanent ban (matches F1 termination flow)
- Repeated unresolved compliance trends → auto-trigger ban review (not auto-ban)
- Forced suspension → review queue → Core decision
- All bans logged on blockchain (Phase 2)

---

## 🎓 3. TRAINING SYSTEM (LOCKED)

Training = **ecosystem-wide operational education layer**.

### Training scope (5 user groups)

| Group | Training | Exam | Renewal |
|-------|:--------:|:----:|:-------:|
| Franchises (Master/Sub/Agent) | ✅ | ✅ | Annual |
| Service Providers | ✅ | ✅ | Annual |
| Verifiers (CRB ops) | ✅ | ✅ | Annual |
| Compliance Operators | ✅ | ✅ | Annual |
| Remote Workers | ✅ | ✅ | Annual |

### EHB Education integration (LOCKED)
- Education system (existing) provides training content
- Exams powered by EHB Education exam engine
- Auto-graded · pass threshold per certification type
- Certifications stored in user profile + blockchain (Phase 2)

---

## 🏆 4. CERTIFICATION ENGINE (LOCKED)

System auto-generates certificates linked to:

| Linked to | Purpose |
|-----------|---------|
| GPS profile | Physical location proof |
| STL | Trust score binding |
| Achievements | Performance milestones |
| Ratings | Customer feedback |
| Complaints | Compliance history |
| Education | Skill credentials |
| Skills | Capability proof |

### Auto-generated certificate types

| Cert | Trigger | Validity |
|------|---------|----------|
| Skill certificates | Pass training + exam | 1 year · renewable |
| Compliance certificates | Pass compliance audit | 1 year · renewable |
| STL trust certificates | Reach Score band | Always-current · derives from STL |
| AI verified badges | AI verification pass | 6 months · auto-renew |

---

## 🌐 5. PUBLIC TRUST PROFILE (LOCKED · NEW)

**Portable reputation economy** — users can share their profile externally.

### Sharable items
- Certifications · Ratings · Achievements
- Verification status · Operational history · Score band
- Complaint resolution rate
- Years on platform

### Privacy controls
- User opts in to public visibility
- Hide specific items (e.g. complaint count) via UI toggle
- Blockchain-backed proof for shared profile (Phase 2)
- Profile shareable via QR · public URL · embed widget

### PDPB 2023 compliance
- Explicit user consent required for each data category shared
- Users can revoke at any time
- Audit log of who accessed shared profile

---

## 📊 6. OPERATIONAL SCORING (LOCKED)

**SEPARATE from STL** · NEW score dimensions added.

| Score type | Formula | Purpose |
|------------|---------|---------|
| **STL / Performance Score** (existing) | Rating 30 + Speed 25 + Completion 25 + ComplaintInverse 20 | Overall trust |
| **Operational Score** (NEW) | SLA compliance + audit pass rate + training renewals | Ops discipline |
| **Complaint Score** (NEW) | Complaint count + resolution rate + repeat-complaint flag | Customer satisfaction |
| **Delivery Score** (NEW) | On-time % + delivery quality + delivery dispute rate | Logistics quality |

### How they relate
- STL = umbrella score (still primary)
- Operational/Complaint/Delivery scores = sub-dimensions feeding STL components
- Display: STL prominently · sub-scores in detail view
- Both used for: routing decisions · payout eligibility · termination triggers

> **Note:** This adds 3 NEW scoring dimensions beyond Round 7's locked STL formula. Implementation = post-pilot (current MES v1.1 has only `performance_score` column · sub-scores added in Phase 2 schema).

---

## 🤖 7. AI MONITORING (LOCKED · 6 areas)

| Monitoring area | Enabled |
|-----------------|:-------:|
| Chats (customer-Sub-Master) | ✅ |
| Disputes (escalation patterns) | ✅ |
| Delivery speed | ✅ |
| Fake traffic (bot detection) | ✅ |
| Suspicious payouts | ✅ |
| Refund abuse | ✅ |

All AI monitoring outputs feed `fraud_flags` + `audit_events` tables.

---

## ⚡ 8. AI AUTO-ENFORCEMENT (LOCKED · with limits)

### What AI CAN do automatically

| Action | Authority | Trigger |
|--------|-----------|---------|
| Auto-freeze payouts | ✅ AI | Suspicious payout pattern detected |
| Auto-suspend temporarily | ✅ AI (≤7 days) | Fraud flag + Score drop |
| Risk escalation | ✅ AI | Anomaly above threshold |
| Generate compliance reports | ✅ AI | Daily/weekly cron |
| Recommend penalties | ✅ AI | Pattern match |

### What AI CANNOT do

| Action | Reason |
|--------|--------|
| Permanent ban | 🔒 Company/Core authority only |
| Final termination | 🔒 Master+Corporate+Country+Core review chain |
| Override appeal decisions | 🔒 Human authority only |
| Issue STL above L8 unilaterally | 🔒 PSS/Core verification required |

### Explainability requirement
Every AI auto-enforcement action MUST log: model version · confidence score · trigger factors · recommendation → `audit_events.payload_json` (preparing for UATIG Phase 2).

---

## ⚖️ 9. DISPUTE ENGINE (LOCKED · Hybrid)

### Dispute resolution priority

**Hybrid logic** combining:
- Evidence weight (timestamps · proofs · transcripts)
- STL of parties (higher STL = higher prima facie credibility)
- Customer protection (customer 1st in tie)
- Operational quality (Sub's track record)

### Dispute escalation
Existing F1 chain: Sub 24h → Master 24h → HQ Operations 48h → binding (canonical §6) — extended to:
**Sub 4h → Master 4h → Corporate 4h → Country 4h → Head Office** (matches F1 4h escalation).

---

## 🔄 10. RECOVERY / REHABILITATION SYSTEM (LOCKED · NEW)

### Philosophy
> **System focuses on problem resolution before permanent exclusion. Rehabilitation should be FAST, not bureaucratically slow.**

### Recovery flow

```
Complaint
   ↓
Physical/manual resolution attempt
   ↓
Training/re-education (if knowledge gap)
   ↓
Re-testing (proof of competence)
   ↓
CRB re-verification
   ↓
Recovery / Reactivation
```

### Recovery options per offense severity

| Severity | Recovery path |
|----------|---------------|
| Minor (warning) | Acknowledgment + commitment letter |
| Moderate (fine + STL drop) | 7-day cure + retraining |
| Major (suspension) | 30-day cure + re-audit + CRB re-verification |
| Severe (ban review) | Appeal process + comprehensive re-verification |

---

## 🏅 11. COMPLIANCE LEVELS (LOCKED · STL-based)

NO separate Bronze/Silver/Gold tier. Use STL/Score directly.

| Score band | Compliance tier | Support quality |
|-----------|-----------------|-----------------|
| <60 | Restricted | Basic complaint queue · slow |
| 60-79 | Standard | Standard complaint queue |
| 80-89 | Strong | Faster complaint queue |
| 90-100 | Premium | Priority complaint queue · 4h SLA |

### Premium compliance economy (LOCKED · NEW)

Users can:
- Use **free public complaint system** (slow · standard queue) OR
- Pay for **faster/escalated handling** (premium tier)

| Plan | Price | Benefit |
|------|-------|---------|
| Free | PKR 0 | Standard queue · 48h SLA |
| One-time premium complaint | PKR 500 | Same-day routing |
| Monthly compliance plan | PKR 1,000-5,000 | Priority handling · 4h SLA · dedicated officer |

> **Legal review needed:** "Pay-for-faster-justice" raises consumer-protection concerns in some jurisdictions. PDPB 2023 + Competition Act 2010 review before activation.

---

## ⏱ 12. COMPLIANCE RESPONSE SLA (LOCKED)

**Response priority depends on 3 factors (combined):**

| Factor | Effect |
|--------|--------|
| STL level | Higher STL → faster routing |
| Complaint tier (Free/Sub/Master/Premium VIP) | Higher tier → priority queue |
| Paid priority level | Premium plan → 4h SLA |

### Multi-tier complaint queue (LOCKED)

| Level | Type | SLA |
|-------|------|-----|
| Free | Basic public | 48h |
| Sub Franchise | Operational/local | 24h |
| Master/Corporate | Escalated | 4h |
| Premium / VIP | Priority fast-track | 1h |

---

## 🏢 13. DMO COMPLIANCE OFFICE (LOCKED · NEW)

DMO becomes officially:
> **Online operational complaint office system**

### Functions
- Complaints become managed service workflows (not just tickets)
- DMO officers/operators receive routed tickets
- Each complaint has assigned operator + escalation chain
- Systematic tracking · audit trail · resolution metrics

### Direct routing rule
If complaint relates to a service provider already in franchise ecosystem:
> Complaint routes **directly** to relevant operational franchise/compliance team (no Sub→Master roundtrip).

This improves operational speed.

---

## 👁 14. PUBLIC COMPLAINT VISIBILITY (LOCKED)

### What public users can see (visible by default)

| Item | Visible to public | Controllable by user |
|------|:-----------------:|:--------------------:|
| Complaint counts (per franchise) | ✅ | ❌ no |
| Complaint resolution rate | ✅ | ❌ no |
| Dispute ratios | ✅ | ❌ no |
| Active complaints (count only · no PII) | ✅ | ❌ no |
| Ban history (date + reason category) | ✅ | ❌ no |

### Privacy guards
- No customer PII exposed in public view
- No specific complaint content (only counts/categories)
- Ban categories visible (e.g. "fraud") but not ban-narrative
- PDPB 2023 compliance: data subject can request anonymization after 90 days

---

## 📣 15. APPEAL SYSTEM (LOCKED)

Suspended/banned users can formally appeal.

### Appeal flow

```
Penalty imposed (suspension/ban)
   ↓
User files appeal (within 30 days · paid PKR 1,000 fee · refundable on win)
   ↓
Appeal committee (Country tier or above) reviews within 14 days
   ↓
Decision: uphold · reduce · overturn
   ↓
If overturned: status restored · fee refunded · audit logged
If upheld: penalty stands · second appeal possible only with new evidence
```

### Appeal authority by penalty severity

| Penalty | Appeal authority |
|---------|------------------|
| Warning · Fine | Master |
| STL downgrade · Temp suspension | Corporate |
| Payout freeze | Country |
| Permanent ban | Core (final · only-1-appeal) |

---

## 🚨 16. BLACKLIST SHARING (LOCKED · NEW)

### Cross-industry/cross-department fraud intelligence

> Fraud/ban intelligence shared **ecosystem-wide** across departments and industries.

### Sharing scope

| Item | Shared across | Purpose |
|------|----------------|---------|
| CNIC banlist | All industries | Prevent re-registration |
| Device hash banlist | All industries | Prevent device-shared fraud |
| Bank account banlist | All industries | Prevent payment fraud |
| Brand counterfeit list | Cross-industry alerts | Brand protection |
| Pattern fingerprints (AI-detected) | All Subs/Masters | Early-warning intelligence |

### Result: **Distributed anti-fraud intelligence network**

### PDPB 2023 compliance
- Banlist entries require explicit reason + audit
- Subject can request deletion if rehabilitated (post-recovery)
- Sharing logged in `audit_events`

---

## 🌍 17. REMOTE COMPLIANCE WORKFORCE (LOCKED · NEW)

> Trained remote compliance operators can work through franchise ecosystem.

### Benefits
- Massive scalability (no geo-bound to Sub locations)
- 24/7 coverage potential (multi-timezone operators)
- Cost optimization (lower-tier-2-city operators)
- Standardized training/cert (CRB-approved)

### Onboarding
- Pass compliance training + exam
- CRB-verified
- STL ≥70 to start
- Bound to specific franchise(s) via assignment

---

## 📊 PHASE 1 (Pilot June 5) vs Phase 2

### Phase 1 active in pilot
- 4 hard-coded fraud rules (DUP_DEVICE/HIGH_REFUND/COMPLAINT_CLUSTER/VELOCITY)
- Existing complaints workflow with 48h SLA
- Manual Sub/Master review escalation
- Existing audit_events with hash chain
- No new tables · no new endpoints

### Phase 2 build (post-pilot)
- All 4 audit types automated
- Operational/Complaint/Delivery sub-scores added to schema
- AI auto-enforcement (with explainability)
- Public Trust Profile (sharable URLs · QR codes)
- Premium compliance plan billing
- DMO compliance office full workflow
- Appeal system + paid appeal billing
- Blacklist propagation system
- Remote workforce onboarding pipeline
- Recovery flow tracking
- Auto-certification engine

---

## 🔗 BINDING REFERENCES

- `EHB-FRANCHISE-CANONICAL-V2.md` §6 dispute holdback · §7 anti-MLM · §8 termination
- `STL-SCORE-MAPPING-V2.md` — Score formula (sub-scores feed components)
- `PHASE-1-MES-ARCHITECTURE.md` v1.1 — pilot scope
- `EHB-CRB-INDUSTRY-FOUNDATION.md` — CRB scope (ties into recovery flow)
- `EHB-LEADERS-WALLET-V1.md` — leader benefits include faster compliance
- `_uploads-source/_governance-phases/2026-05-06-F1-F5-roadmap-text.md` — F4 source

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-06 (Round 12)** — LOCKED. Founder full-batch lock: all 4 audit types · 6 penalties (perm ban = Core only) · training all 5 groups · auto-certification · Public Trust Profile · 3 NEW operational sub-scores · 6 AI monitoring areas · AI auto-enforcement (with limits) · hybrid dispute · recovery flow · STL-based compliance levels · premium compliance economy · multi-tier complaint queue · DMO compliance office · public visibility · appeal system · blacklist sharing · remote workforce.

---

*F4 Operations & Compliance v1.0 · LOCKED 2026-05-06 · "Resolve before exclude · trust before punishment · scale through rehabilitation"*
