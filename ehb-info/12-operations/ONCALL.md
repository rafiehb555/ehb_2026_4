# On-Call — EHB Platform

> **Owner:** Engineering Lead
> **Tooling:** PagerDuty (or equivalent)

## Rotation
- Primary on-call: 1 week shift
- Secondary on-call: 1 week shift, escalation backup
- Hand-off: Monday 09:00 local
- Compensation: per-hour stipend + comp time

## Severity Levels

| Severity | Definition | Response | Escalation |
|----------|------------|----------|------------|
| SEV-1 | Customer-facing total outage | 5 min | Page primary + secondary + Eng Lead |
| SEV-2 | Major feature broken | 15 min | Page primary |
| SEV-3 | Degraded but workable | 1 hour | Slack + ticket |
| SEV-4 | Cosmetic / non-urgent | Next business day | Ticket |

## Pageable Alerts
- API 5xx rate > 1% for 5 min
- Health check fail (3 consecutive)
- Database connection pool exhausted
- Payment provider down
- Auth service down
- Disk > 90% full
- Anchor failure rate > 5%

## Non-Pageable (Slack only)
- API p95 latency degraded
- Disk > 75%
- SSL cert expiring < 30 days
- Backup job failed
- Test suite red on main

## Runbook Access
Every alert links to a runbook in `RUNBOOKS.md`. If no runbook exists, on-call writes one as part of incident closure.

## Hand-Off Checklist
- [ ] Open incidents documented
- [ ] Active alerts acknowledged
- [ ] Recent changes flagged
- [ ] Known risks listed

## Linked
- `INCIDENT-RESPONSE.md`
- `RUNBOOKS.md`
- `MONITORING.md`


---

## EHB AI Integration (Inherited)

This document inherits AI integration from EHB's universal AI Ocean principle.
See `1-master/EHB-AI-OCEAN-MANIFESTO.md` for the full doctrine.

AI is integrated via parent canonical docs · relevant auto-architect skills (PSS · CRB · JPS · DMO · Wallet · Franchise · AI Marketplace · Admin · Home Dashboard · UIUX · Industry Onboarder · Content Simplifier · User Story Generator · Blockchain) · 11-tier AI subscription system · and 6 AI Flagship modules (Lawyer · Diagnosis · Tutor · Resume · Business Advisor · Fraud Detector).

Founder lock: **No EHB component operates without AI integration.**

