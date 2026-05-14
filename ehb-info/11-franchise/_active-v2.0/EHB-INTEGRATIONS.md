# EHB Third-Party Integrations · Canonical v1.0

> **Status:** 🔴 LOCKED v1.0 · 2026-05-06 (Round 16)
> **Authority:** Founder picked "Option B — defaults" · all 3 integration choices accepted
> **Build status:** 🟢 Active in Phase 1 pilot

---

## 🔌 LOCKED INTEGRATIONS (Phase 1)

### Email · AWS SES
- **Provider:** Amazon SES (Simple Email Service)
- **Why:** Cheap (~$0.10 / 1000 emails) · scalable · enterprise-reliable · Pakistan-friendly delivery
- **Use cases:**
  - OTP backup (when SMS fails)
  - Welcome email after signup
  - Complaint notifications
  - Payout alerts
  - Settlement confirmations
- **Config:** SMTP credentials in `.env` (rotate quarterly)
- **Sender domain:** `noreply@ehb.com.co` · `support@ehb.com.co`
- **DKIM/SPF/DMARC:** mandatory before production launch (W4 task)

### SMS / OTP · Local Pakistan Provider
- **Provider candidates:** Telenor SMS API · Jazz SMS · Brevo Pakistan
- **Recommended:** Telenor (best PK delivery rates · cheap PKR pricing)
- **Why:** Better delivery rate in Pakistan · cheaper than Twilio (PKR 0.5-1 per SMS vs $0.04 Twilio) · regulatory-friendly
- **Use cases:**
  - Phone OTP (registration · login)
  - Order confirmation
  - Delivery alerts
  - Master/Sub critical notifications
- **Fallback:** AWS SES if SMS provider down
- **W2 build:** stub OTP `123456` for testing · real provider in W3

### Maps · Google Maps Platform
- **Provider:** Google Maps Platform (Maps JavaScript API + Places API + Geocoding API)
- **Why:** Best Pakistan address coverage · stable APIs · familiar UX
- **Use cases:**
  - Sub franchise location display
  - Customer "find services near me"
  - Order delivery tracking
  - Master territory visualization
- **Free tier:** 28,500 Maps loads/month covers pilot scale
- **Cost cap:** Set monthly budget alarm at $200 in GCP console

---

## 📊 Phase 2 integrations (deferred)

| Integration | Use case | When |
|-------------|----------|------|
| WhatsApp Business API | Customer support · order updates | Phase 2 (after pilot validates need) |
| Stripe | International payments (when expanding beyond PK) | Phase 2 (post-GERSF) |
| Binance Pay | Crypto payments where regulatory permits | Phase 3 (post-blockchain layer) |
| Real NADRA Verisys API | Live CNIC verification | Phase 2 (W2 uses mock) |
| Twilio | International SMS when expanding | Phase 2 |
| Plaid / banking APIs | Direct bank verification | Phase 3 |

---

## 🛡 Security requirements per integration

| Integration | Secret rotation | Webhook security | Rate limit |
|-------------|------------------|-------------------|------------|
| AWS SES | Quarterly | N/A | 14/sec sender quota |
| SMS Provider | Quarterly | HMAC signature | 10/sec per sender |
| Google Maps | Quarterly + IP whitelist | N/A | 100 QPS |
| JazzCash (Phase 1) | Quarterly | HMAC-SHA256 webhook | provider-set |

---

## 💰 Cost projections (pilot scale · 5 Subs · ~500 users · ~2K orders/month)

| Service | Monthly cost | Annual |
|---------|-------------:|-------:|
| AWS SES | ~$5 | ~$60 |
| SMS (PK local) | ~PKR 5,000 (~$18) | ~PKR 60K |
| Google Maps | $0 (within free tier) | $0 |
| **Total** | **~$23 + PKR 5K** | **~$280 + PKR 60K** |

Acceptable for pilot. Budget reviewed monthly post-launch.

---

## 🔗 BINDING REFERENCES

- `PHASE-1-MES-ARCHITECTURE.md` v1.2 — system depends on these for OTP · notifications
- `EHB-FRANCHISE-CANONICAL-V2.md` — onboarding flows reference SMS/email
- `_planning/W2-TRUST-COMPLIANCE-TICKETS.md` — W2 build references SMS stub

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-06 (Round 16)** — LOCKED. Founder picked Option B defaults. AWS SES + Local PK SMS + Google Maps. Phase 2 integrations bucketed.

---

*EHB Integrations v1.0 · LOCKED 2026-05-06 · "Cheap · reliable · Pakistan-friendly · enterprise-grade"*


---

## EHB AI Integration (Inherited)

This document inherits AI integration from EHB's universal AI Ocean principle.
See `1-master/EHB-AI-OCEAN-MANIFESTO.md` for the full doctrine.

AI is integrated via parent canonical docs · relevant auto-architect skills (PSS · CRB · JPS · DMO · Wallet · Franchise · AI Marketplace · Admin · Home Dashboard · UIUX · Industry Onboarder · Content Simplifier · User Story Generator · Blockchain) · 11-tier AI subscription system · and 6 AI Flagship modules (Lawyer · Diagnosis · Tutor · Resume · Business Advisor · Fraud Detector).

Founder lock: **No EHB component operates without AI integration.**

