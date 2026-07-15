# 🔐 WMS_Security_Compliance

> **Document Type:** Phase 10 Deliverable — Security & Compliance Master Specification
> **Module:** WMS — EHB 9101
> **Status:** v1.0 — LOCKED 2026-05-07
> **Audience:** Security architects · Compliance · DevOps · Backend devs

---

## 🧠 GOLDEN RULE

Healthcare security is **mandatory, not optional**. Five pillars: secure · encrypted · auditable · permission-controlled · compliance-ready.

---

## 📋 TABLE OF CONTENTS

1. [Security Principles](#1-principles)
2. [Authentication Security](#2-authentication)
3. [Authorization & Permissions](#3-authorization)
4. [Data Protection](#4-data-protection)
5. [Encryption Standards](#5-encryption)
6. [AI Security](#6-ai-security)
7. [API Security](#7-api-security)
8. [Infrastructure Security](#8-infrastructure)
9. [Compliance Framework](#9-compliance)
10. [Audit Security](#10-audit)
11. [Emergency Security](#11-emergency)
12. [Fraud Prevention](#12-fraud)
13. [Backup & Recovery](#13-backup)
14. [Monitoring & Alerts](#14-monitoring)
15. [Security Analytics](#15-analytics)

---

## 1. Principles

| Principle | Application |
|---|---|
| **Least Privilege** | Every role has minimum permissions needed |
| **Zero Trust** | No implicit trust — verify every request |
| **Encryption First** | Default encrypt for all PHI/PII |
| **Auditability** | Every sensitive action logged immutably |
| **Defense in Depth** | Multiple layers — network + app + data |
| **Fail Secure** | On error, deny by default |

---

## 2. Authentication Security

### 2.1 Methods
| Method | When |
|---|---|
| Password | Always (Argon2id hashed) |
| OTP | Login + sensitive actions |
| 2FA (TOTP) | Mandatory for Doctor / Hospital Admin / Super Admin |
| Biometric | Mobile app (FaceID / fingerprint) |
| Device fingerprint | Every login |
| Magic link | Password reset only |

### 2.2 Login Flow
```
Login Request
    ↓
Rate Limit Check (5/15min/IP)
    ↓
Password Validation (Argon2id)
    ↓
OTP / 2FA (if enabled)
    ↓
Device Validation (new → email alert)
    ↓
STL Validation (not frozen)
    ↓
JWT Issued (1hr access + 30d refresh)
    ↓
Dashboard Access
```

### 2.3 Session Rules
- Auto logout after 30 min inactivity
- Suspicious login (impossible travel, new country) → re-authenticate
- Max 5 active sessions per user
- All sessions revocable from settings

### 2.4 Failed Login Handling
- 5 failed attempts → 15-min lockout
- 20 failures in 24h → account freeze + email alert
- Brute force pattern → IP block + ERFIS alert

---

## 3. Authorization & Permissions

### 3.1 Access Types
| Type | Permission |
|---|---|
| Read | View data |
| Write | Create/update |
| Approve | Authorize others' actions |
| Audit | Inspect logs |
| Emergency Override | Crisis-level access (heavily logged) |

### 3.2 Role-STL Matrix
See `WMS_Roles_And_Permissions.md` (Phase 2) for full matrix.

### 3.3 Permission Resolution
```
Request → EGCF Check → AAMPE (if AI) → SITES STL → Decision
```

### 3.4 Privilege Escalation Controls
- Cannot self-elevate
- Promotion requires approval from STL ≥ requestor + 2
- Emergency override expires in 60 min auto

---

## 4. Data Protection

### 4.1 Protected Data Categories

| Category | Examples | Protection |
|---|---|---|
| PHI | Medical history, prescriptions, reports | Highest — encrypt + audit every access |
| PII | Name, phone, email, address | High — encrypt + restrict |
| Financial | Card data, bank accounts | PCI-DSS compliant |
| Authentication | Passwords, OTPs, tokens | Hashed/encrypted, never logged |
| Behavioral | Login patterns, AI usage | Aggregated only, anonymized |

### 4.2 Data Rules
- Encrypted storage (AES-256, column-level for PHI)
- Access tracking (every read logged)
- Immutable medical records (append-only)
- Consent-based sharing (granular per-doctor)
- Right-to-deletion (per GDPR-style, with legal retention exceptions)

### 4.3 Data Minimization
- Collect only what's needed for the operation
- AI inputs PHI-redacted before logging
- Notifications use IDs, not content (e.g., "You have a new report")
- Backups encrypted separately from primary

---

## 5. Encryption Standards

### 5.1 At Rest
| Data | Method |
|---|---|
| Database PHI columns | AES-256 (per-column) |
| File storage | AES-256 (server-side) |
| Backups | AES-256 (separate keys) |
| Recordings (telemedicine) | AES-256 in HSM |
| Tokens | Argon2id hashing |

### 5.2 In Transit
- TLS 1.3 only (TLS 1.2 in transition for legacy clients)
- Certificate pinning for mobile apps
- WebSocket: WSS only
- Internal service-to-service: mTLS

### 5.3 Key Management
- HashiCorp Vault / cloud KMS
- Per-tenant keys for multi-region isolation
- Key rotation: every 90 days
- HSM-backed for highest-sensitivity keys

### 5.4 Encryption Flow
```
Sensitive Data
    ↓
Encryption Engine (KMS-managed key)
    ↓
Secure Storage (with key reference, not key)
    ↓
Controlled Access (decrypt at app layer with audit)
```

---

## 6. AI Security

### 6.1 Threats Addressed
| Threat | Mitigation |
|---|---|
| Prompt injection | Input sanitization + output validation |
| Hallucination | Confidence scoring + human-in-loop |
| Bias | Quarterly bias audits + diverse training data |
| Data leakage | PHI redaction in inputs + outputs |
| Model theft | Inference-only API, no model weights exposed |
| Adversarial inputs | Input validation + anomaly detection |

### 6.2 AI Allowed/Forbidden (per AAMPE)
**Allowed:**
- ✅ Suggest
- ✅ Summarize
- ✅ Match
- ✅ Detect
- ✅ Score

**Forbidden:**
- ❌ Diagnose unilaterally
- ❌ Prescribe
- ❌ Bypass governance
- ❌ Access unauthorized data
- ❌ Make permanent decisions

### 6.3 AI Output Moderation
Every output passes through moderation layer checking:
- Harmful medical advice
- Self-harm content
- Bias / discriminatory language
- Copyright violations
- Privacy leaks

---

## 7. API Security

### 7.1 Required Controls
- Rate limiting (token bucket per user/IP)
- Token validation (JWT signature + expiry + revocation list)
- Input validation (JSON schema per endpoint)
- Output filtering (no leak in errors)
- Firewall (WAF for OWASP Top 10)
- DDoS protection (Cloudflare/AWS Shield)

### 7.2 Standard Security Flow
```
API Request
   ↓
1. Rate limit check     → 429 if exceeded
   ↓
2. WAF inspection       → 403 if malicious
   ↓
3. Token validation     → 401 if invalid
   ↓
4. Role validation      → 403 if role mismatch
   ↓
5. STL validation       → 403 if STL too low
   ↓
6. Governance check     → 403 if EGCF/AAMPE deny
   ↓
7. Input validation     → 422 if schema fails
   ↓
8. Execution            → 200 / 4xx / 5xx
   ↓
9. Audit logging        → async UATIG
```

### 7.3 Secrets Management
- No secrets in code or env vars
- HashiCorp Vault for all secrets
- Auto-rotation of API keys
- Per-environment isolation (dev/staging/prod)

---

## 8. Infrastructure Security

### 8.1 Network
- Private VPCs per environment
- VPN for admin access
- Network segmentation (DB cluster isolated)
- Intrusion detection (IDS) + prevention (IPS)
- DDoS protection at edge

### 8.2 Servers
- Hardened OS (CIS benchmarks)
- Container isolation (Kubernetes)
- Read-only root filesystems
- Auto-patching for security CVEs
- No SSH (use bastion + audit-logged session manager)

### 8.3 Cloud Security
- IAM least privilege
- CloudTrail/equivalent enabled
- Encryption-at-rest for all storage
- Logging to immutable bucket

### 8.4 Secure DevOps
- Code signing
- Container image scanning
- Dependency vulnerability scanning
- Pre-deployment security gates
- Post-deployment monitoring

---

## 9. Compliance Framework

### 9.1 Target Compliance
| Standard | Status |
|---|---|
| HIPAA-style (US healthcare) | Phase 2 target |
| GDPR-style (EU privacy) | Phase 2 target |
| ISO 27001 (info security) | Phase 3 target |
| Local healthcare laws (per country) | Per-country before launch |
| AI governance (regional) | Per-country before launch |
| PCI-DSS (payment cards) | Phase 1 |

### 9.2 Compliance Rules
- **Patient consent** required for sharing PHI
- **Audit retention** 7+ years
- **Privacy protection** (GDPR-style: right-to-access, right-to-delete with legal exceptions)
- **Data minimization** (collect only what's needed)
- **Emergency compliance** (override allowed with audit)
- **Data residency** per country (PHI stays in country)
- **Breach notification** within 72 hours per regulation

### 9.3 Compliance Audits
- Internal: quarterly
- External: annually
- Penetration testing: bi-annually
- Bug bounty: continuous

---

## 10. Audit Security

(See full UATIG spec in Phase 8 / `WMS_Governance_STL_System.md`)

### Quick Reference
- **What:** Every action that affects security/compliance
- **Schema:** `audit_id`, `timestamp`, `actor`, `action`, `resource`, `result`, `reason_codes`, `request_id`, `ip_address`, `device`
- **Storage:** Append-only, hash-chained, CRB-anchored
- **Retention:** 7 years minimum
- **Access:** Super Admin + DMO request only

---

## 11. Emergency Security

### 11.1 Special Rules
- Emergency systems have **highest priority** (bypass rate limits)
- Real-time monitoring 24/7
- Dedicated emergency audit log channel
- Anti-tamper (cannot fake emergency without consequences)

### 11.2 Emergency Flow Security
```
Emergency Trigger
    ↓
Risk Validation (real or fake?)
    ↓
Hospital Routing (verified hospital only)
    ↓
Ambulance Dispatch (verified service only)
    ↓
Governance Logging (triple-audited)
```

### 11.3 Anti-Abuse
- 3 false SOS in 24h → DMO review
- 5 false in 7 days → STL freeze
- Repeat offenders → permanent restriction (with appeal)

---

## 12. Fraud Prevention

(See full ERFIS spec in Phase 8)

### Detection Categories
- Fake doctors (license cross-check)
- Fake prescriptions (hash matching)
- Payment fraud (anomaly + velocity)
- Fake emergencies (pattern matching)
- Insurance abuse (claim pattern analysis)

### ERFIS Flow
```
Suspicious Activity
    ↓
ERFIS AI Detection
    ↓
Risk Analysis (score)
    ↓
Governance Alert (if ≥ threshold)
    ↓
Temporary Restriction (auto)
    ↓
Audit Investigation (DMO + Super Admin)
    ↓
Decision (allow / permanent / refund / legal)
```

---

## 13. Backup & Recovery

### 13.1 Backup Strategy
| Data | Frequency | Retention |
|---|---|---|
| OLTP DB | Continuous (WAL) + daily snapshot | 90 days |
| Object storage | Versioning enabled | Forever (audit) |
| Audit logs | Real-time replication | 7 years |
| AI logs | Daily | 1 year |
| Configuration | On-change | 90 days |

### 13.2 Backup Properties
- Encrypted with separate keys
- Geo-redundant (multi-region)
- Tested monthly (restore drills)
- Immutable (cannot be modified by operations team)

### 13.3 Disaster Recovery
| Metric | Target |
|---|---|
| RTO (Recovery Time Objective) | < 1 hour for emergencies, < 4 hours general |
| RPO (Recovery Point Objective) | < 5 min for emergencies, < 1 hour general |
| Failover tested | Quarterly |

### 13.4 Backup Flow
```
Live Database
    ↓
Encrypted Backup (per-snapshot key)
    ↓
Cloud Replication (multi-region)
    ↓
Recovery Validation (automated test restore)
```

---

## 14. Monitoring & Alerts

### 14.1 Monitoring Coverage
- Server health (CPU, memory, disk, network)
- Application metrics (request rate, error rate, latency)
- Database (slow queries, connection pool, replication lag)
- API security (rate-limit hits, 4xx/5xx spikes)
- AI behavior (confidence trends, error rates)
- Emergency systems (response times)
- Fraud signals (ERFIS alerts)

### 14.2 Alert Tiers
| Alert | Channels | SLA |
|---|---|---|
| Security threat | PagerDuty + SMS + email | 5 min ack |
| Emergency system failure | PagerDuty + SMS + phone | 1 min ack |
| AI abuse detected | PagerDuty + email | 15 min ack |
| Fraud spike | Email + Slack | 1 hour ack |
| API degradation | Slack | 4 hour ack |

### 14.3 SOC Operations
- 24/7 SOC monitoring (Phase 2 onwards)
- Runbooks for top 50 alert types
- Incident response process (NIST-aligned)

---

## 15. Security Analytics

### 15.1 Metrics Tracked
- Failed login rate (anomaly detection)
- Fraud attempts (ERFIS signal)
- AI moderation interventions
- Suspicious patterns (impossible travel, etc.)
- Emergency misuse rate
- Audit log integrity (continuous chain verification)

### 15.2 Dashboards
| Dashboard | Audience |
|---|---|
| Security Overview | Super Admin |
| AI Security | AI Moderator |
| Fraud (ERFIS) | Governance |
| Compliance | Compliance team |
| Threat Intel | SOC |

### 15.3 KPIs
| KPI | Target |
|---|---|
| Mean time to detect breach | < 5 min |
| Mean time to contain | < 30 min |
| False-positive rate (security alerts) | < 10% |
| Audit log integrity | 100% (no chain breaks) |
| Encryption coverage | 100% of PHI/PII |

---

## 📂 FILE METADATA

```yaml
filename: WMS_Security_Compliance
phase: 10
version: 1.0
status: LOCKED
date_locked: 2026-05-07
sections: 15
compliance_targets: HIPAA-style, GDPR-style, ISO 27001, PCI-DSS, regional
encryption: AES-256 at rest, TLS 1.3 in transit
audit_retention: 7 years minimum
note: Implementation choices (e.g., specific WAF vendor) up to security team.
```

---

*WMS_Security_Compliance v1.0 · LOCKED 2026-05-07*
