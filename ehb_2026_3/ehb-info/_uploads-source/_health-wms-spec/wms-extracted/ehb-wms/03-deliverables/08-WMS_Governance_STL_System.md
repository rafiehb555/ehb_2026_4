# 🛡️ WMS_Governance_STL_System

> **Document Type:** Phase 8 Deliverable — Governance & Trust Master Specification
> **Module:** WMS — EHB 9101
> **Status:** v1.0 — LOCKED 2026-05-07
> **Audience:** Governance · Compliance · Backend devs · Security

---

## 🧠 GOLDEN RULE

WMS governance: **rule-based, AI-monitored, audit-immutable, dispute-resolvable**.

---

## 📋 5 GOVERNANCE SUBSYSTEMS

| System | Full Name | Role |
|---|---|---|
| **EGCF** | EHB Governance & Compliance Framework | Master rules engine |
| **AAMPE** | AI Action & Moderation Permission Engine | AI governance |
| **ERFIS** | EHB Risk & Fraud Intelligence System | Fraud detection |
| **UATIG** | Universal Audit Trail & Integrity Guard | Audit logs |
| **SITES** | Service Integrity & Trust Economy Score | Trust economics |

---

## 1. EGCF — Master Rules Engine

### 1.1 Purpose
Central decision engine for "is this action allowed?"

### 1.2 Inputs
- Actor (user_id + role + STL)
- Action (e.g., `prescription.issue`)
- Resource (type + id + owner)
- Context (location, time, device)

### 1.3 Logic
```
allowed = role_check(actor, action)
       AND stl_check(actor, action_min_stl)
       AND ownership_check(actor, resource)
       AND context_check(jurisdiction, time_of_day)
       AND not_in_freeze(actor)
       AND ai_risk_check(scope) < threshold
```

### 1.4 Output
```json
{
  "allowed": true/false,
  "reasons": ["role:doctor", "stl:8>=5", "..."],
  "audit_logged": true
}
```

### 1.5 Performance
- p95 latency: < 50ms
- Cached for 60 sec per (actor, action) pair
- Cache invalidated on STL/role/freeze change

---

## 2. AAMPE — AI Permission Engine

### 2.1 Purpose
Govern what AI can and cannot do.

### 2.2 Per-AI Action Whitelist
| AI | Allowed | Forbidden |
|---|---|---|
| Symptom AI | Suggest conditions, recommend specialty | Diagnose, prescribe |
| Emergency AI | Auto-trigger SOS | Cancel emergencies |
| Routing AI | Suggest doctors | Force selection |
| Report AI | Summarize reports | Interpret medical action |
| Fraud AI | Flag, freeze temp | Permanent ban (humans only) |

### 2.3 Confidence Gates
| Confidence | Action |
|---|---|
| ≥ threshold | Proceed normally |
| < threshold | Flag "human review recommended" |
| < 0.5 | Defer to human entirely |

### 2.4 Moderation Layer
- Filter harmful outputs
- Filter biased outputs
- Filter copyrighted content
- Filter unsafe medical advice

### 2.5 AI Action Audit
Every AI action logged with: model, version, input hash, output, confidence, moderation status, timestamp.

---

## 3. ERFIS — Fraud Intelligence

### 3.1 Detected Fraud Types
| Type | Detection Method |
|---|---|
| Fake doctor | License board cross-check + behavioral patterns |
| Identity mismatch | PSS verification + biometric anomalies |
| Duplicate prescription | Hash matching + velocity check |
| Upcoded insurance claim | Diagnosis-treatment cost mismatch |
| Fake emergency | Pattern of false SOS triggers |
| Pharmacy abuse | Out-of-pattern dispensing |
| Bot signups | Velocity, device fingerprinting |
| Self-claim insurance | Conflict-of-interest checks |

### 3.2 Detection Pipeline
```
Activity Event → Real-time Scoring → Threshold Check
                                          ↓
                          (high) → Auto-freeze + Alert
                          (medium) → Flag for human review
                          (low) → Allow + monitor
```

### 3.3 Response Workflows
- **Temp freeze:** Auto, lasts up to 24h, auto-released if cleared
- **Permanent freeze:** Requires DMO + Super Admin approval
- **Refund + restitution:** Triggered for verified fraud against patients
- **Legal escalation:** Cross-border or organized fraud → external authorities

### 3.4 Bias Monitoring
Quarterly audit to ensure ERFIS doesn't disproportionately flag any demographic.

---

## 4. UATIG — Universal Audit Trail

### 4.1 What Gets Audited
- Every authentication attempt
- Every permission check (pass + fail)
- Every read of PHI
- Every write to medical records
- Every Super Admin action
- Every AI override
- Every emergency action
- Every cross-border action
- Every governance rule change

### 4.2 Audit Entry Schema
```json
{
  "audit_id": "uuid",
  "timestamp": "ISO 8601",
  "actor": {
    "user_id": "uuid",
    "role": "string",
    "stl": "int",
    "session_id": "string"
  },
  "action": "string (dot.notation)",
  "resource": {
    "type": "string",
    "id": "uuid",
    "owner": "uuid"
  },
  "result": "allowed | denied | overridden",
  "reason_codes": ["string"],
  "request_id": "string",
  "ip_address": "string",
  "device": "string",
  "context": {}
}
```

### 4.3 Storage
- Append-only data store
- Hash-chained for tamper evidence
- Anchored to CRB blockchain for cryptographic proof
- Partitioned by month for query speed
- 7-year minimum retention

### 4.4 Access Control
- Read: Super Admin + DMO request only
- Write: System only (no human writes)
- No deletes ever (regulatory)

---

## 5. SITES — Trust Economy Score

### 5.1 Purpose
Translate "good behavior" into actionable trust signal that affects platform privileges.

### 5.2 STL Formula (Canonical, Founder-locked)
```
Raw Score = (PSS × 0.4) + (CRB × 0.3) + (DMO × 0.3)

STL Level = MIN-chain( level_band(Raw Score), level_cap(weakest_component) )
```

### 5.3 Components

#### PSS (Personal Security System) — 40%
- Identity verified (NIC + biometric)
- License verified (for providers)
- Phone + email verified
- 2FA enabled
- No known security breaches

#### CRB (Central Record Blockchain) — 30%
- Verified work history
- Verified consultations completed
- Patient outcome tracking
- Time-on-platform with clean record

#### DMO (Decentralized Management Office) — 30%
- Community ratings (weighted)
- Complaints resolution
- Peer reviews (for providers)
- Dispute outcomes

### 5.4 MIN-chain Anti-fraud Rule
The weakest component caps the maximum STL.
**Example:** A doctor with PSS 95, CRB 90, DMO 30 cannot exceed STL implied by DMO 30 — preventing fraud farms from gaming any single score.

### 5.5 STL Bands
| Band | Score Range | Color | Tier |
|---|---|---|---|
| L1 | 10-20 | Gray | Beginner |
| L2 | 21-30 | Light purple | Basic |
| L3 | 31-40 | Light blue | Verified user |
| L4 | 41-50 | Light green | Verified provider |
| L5 | 51-60 | Yellow | Trusted provider |
| L6 | 61-70 | Orange | Senior provider |
| L7 | 71-80 | Emerald | Expert |
| L8 | 81-87 | Blue | Cross-border eligible |
| L9 | 88-94 | Purple | AI-Agent eligible |
| L10 | 95-100 | Pink | AI-Robot / Founder tier |

### 5.6 Recalculation Triggers
- Scheduled: every 24h
- On-demand: after major events (verification, complaint, milestone)
- Forced: by Super Admin (with reason logged)

### 5.7 STL Effects (per role, examples)
- Doctor L4 → can be booked
- Doctor L5 → can prescribe
- Doctor L6 → controlled substances
- Doctor L7 → surgery scheduling
- Doctor L8 → cross-border
- Patient L3 → priority routing
- Patient L5 → cross-border telemedicine
- Hospital L6 → standard operations
- Hospital L8 → emergency tier

---

## 🔄 GOVERNANCE FLOW DIAGRAM

```
                    ┌─────────────────┐
                    │  User Action    │
                    └────────┬────────┘
                             ▼
                    ┌─────────────────┐
                    │  EGCF Check     │
                    │  (role + STL)   │
                    └────────┬────────┘
                             ▼
              ┌──────────────┴──────────────┐
              │                             │
        AI involved?                  Human only
              │                             │
              ▼                             ▼
        ┌──────────┐                 ┌──────────┐
        │  AAMPE   │                 │ Standard │
        │  Check   │                 │   Path   │
        └─────┬────┘                 └─────┬────┘
              │                             │
              └──────────────┬──────────────┘
                             ▼
                    ┌─────────────────┐
                    │  ERFIS Risk     │
                    │  Score          │
                    └────────┬────────┘
                             ▼
                  ┌──────────┴──────────┐
                  │                     │
              Risk High?            Risk OK
                  │                     │
                  ▼                     ▼
            Freeze + Alert         Execute Action
                  │                     │
                  └──────────┬──────────┘
                             ▼
                    ┌─────────────────┐
                    │  UATIG Audit    │
                    │  (always)       │
                    └────────┬────────┘
                             ▼
                    ┌─────────────────┐
                    │  SITES STL      │
                    │  (post-event    │
                    │  recalc)        │
                    └─────────────────┘
```

---

## 🚨 DISPUTE RESOLUTION (DMO)

### 4-Step Process
1. **Complaint filed** by patient/provider
2. **Auto-triage** by Routing AI to specialist DMO panel
3. **Evidence gathering** (records, audit logs, AI analysis)
4. **Decision + remediation** (refund, suspension, training, dismissal)

### Appeal
Once per dispute, escalates to Super Admin + founder review.

---

## 📊 KEY GOVERNANCE METRICS

| Metric | Target |
|---|---|
| EGCF p95 latency | < 50ms |
| AAMPE moderation false-positive | < 5% |
| ERFIS fraud detection precision | ≥ 95% |
| UATIG log integrity (chain verify) | 100% |
| SITES STL recalculation freshness | < 24h |
| Dispute resolution time (avg) | < 7 days |

---

## 📂 FILE METADATA

```yaml
filename: WMS_Governance_STL_System
phase: 8
version: 1.0
status: LOCKED
date_locked: 2026-05-07
subsystems: 5 (EGCF, AAMPE, ERFIS, UATIG, SITES)
stl_bands: 10
formula_locked: true
note: STL formula PSS×0.4 + CRB×0.3 + DMO×0.3 with MIN-chain — founder-locked.
```

---

*WMS_Governance_STL_System v1.0 · LOCKED 2026-05-07*
