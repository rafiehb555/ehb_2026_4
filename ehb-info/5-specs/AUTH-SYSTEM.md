# EHB · Auth System

> **Status:** Canonical v1.0 · 2026-04-30

## Auth tiers

| Tier | Method | Use case |
|---|---|---|
| Public | None | Browse, search (L0) |
| Email + OTP | Standard | L1 user actions |
| Phone + OTP | + email | L2-L3 transactions |
| Hardware key | FIDO2 | L7+ DMO actions |
| Multi-sig | 2-3 keys | Treasury operations |
| Biometric | Face/voice | L8+ critical actions |

## Auth flow

```
Login → Identity check (email/phone) → 2FA → STL gate → action
```

## Session management

- JWT-based · 24h default · refresh on activity
- DMO actions: re-auth required every 1h
- Critical actions (slash, mint): re-auth + biometric

## OAuth integrations

- Google (consumer flow)
- Apple (iOS native)
- LinkedIn (professional / JPS)
- WhatsApp Business (PK / regional)

## API auth

- API keys for partners (per integration)
- Rate-limited (see `RATE-LIMITS.md` TODO)
- Scoped permissions

## Cross-references

- PSS: `3-departments/PSS.md`
- API: `5-specs/EHB-API-SPEC.md`

## Changelog

| Date | Version | Change |
|---|---|---|
| 2026-04-30 | 1.0 | Initial auth tiers |


---

## EHB AI Integration (Inherited)

This document inherits AI integration from EHB's universal AI Ocean principle.
See `1-master/EHB-AI-OCEAN-MANIFESTO.md` for the full doctrine.

AI is integrated via parent canonical docs · relevant auto-architect skills (PSS · CRB · JPS · DMO · Wallet · Franchise · AI Marketplace · Admin · Home Dashboard · UIUX · Industry Onboarder · Content Simplifier · User Story Generator · Blockchain) · 11-tier AI subscription system · and 6 AI Flagship modules (Lawyer · Diagnosis · Tutor · Resume · Business Advisor · Fraud Detector).

Founder lock: **No EHB component operates without AI integration.**

