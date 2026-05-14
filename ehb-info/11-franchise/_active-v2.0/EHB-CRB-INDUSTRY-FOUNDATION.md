# EHB CRB + Industry Intelligence Foundation · Canonical v1.0

> **Status:** 🔴 LOCKED v1.0 · 2026-05-06 (Round 12)
> **Authority:** Founder picked V-Q1=C (hybrid) · V-Q2=A (extended serial) · V-Q3=E (hybrid pricing)
> **Build status:** ⏳ Foundation locked · code DEFERRED to Phase 2 (post-pilot)
> **Pilot impact:** ✅ June 5 unaffected (manual CRB + static pricing + existing serial in Phase 1)

---

## 🎯 V-Q1 · INDUSTRY DIFFERENTIATION — Hybrid Interconnected Architecture (LOCKED)

Every industry has its own franchise workflow / operational logic / services / products **AND** all industries connect through shared EHB Core systems.

### 8 Shared Core systems (all 38 industries connect here)

| Core System | Connection | Scope |
|-------------|:----------:|-------|
| **STL** (Performance Score 0-100 ↔ L1-L10) | ✅ | Universal scoring across industries |
| **CRB** (verification authority) | ✅ | Universal verification across industries |
| **DMO** (compliance office + dashboard) | ✅ | Universal complaint/operations |
| **PSS** (security + emergency override) | ✅ | Universal security override |
| **JPS** (job placement) | ✅ | Universal jobs marketplace |
| **AI Marketplace** | ✅ | Universal premium AI tools |
| **Affiliate system** | ✅ | Universal referral commission |
| **Treasury** (wallets · escrow · settlement) | ✅ | Universal financial backbone |

### What stays per-industry (independent)

- Application workflow (e.g. Healthcare requires PMDC license · Education requires HEC alignment · Tech doesn't)
- Service catalog · pricing tiers · SLA windows
- Training curriculum · assessment criteria · certification body
- Verification methods (e.g. Healthcare = doctor credential check · Food = PSQCA verify · Telecom = PTA license)
- Per-industry phase configuration (see V-Q2)

### What stays universal (shared)

- 4-tier hierarchy (HQ/Master/Sub/Agent) [pending Q20.1 confirmation]
- Revenue split 50/20/10/10/10 + Sub internal 40/25/15/10/10
- STL formula + dual-mode L1-L10 mapping
- Anti-MLM rules §7
- Termination causes + cure periods
- Audit + hash chain pattern

---

## 🎯 V-Q2 · SERIAL STRUCTURE — Extended (LOCKED)

### Old format (deprecated for new franchises)

```
EHB-PK-R{region}-P{phase}-L{tier}-{seq}
```

### New format (LOCKED)

```
EHB-{COUNTRY}-{INDUSTRY}-{REGION}-{PHASE}-{TIER}-{SEQ}
```

### Encoding spec

| Segment | Format | Example | Source |
|---------|--------|---------|--------|
| `COUNTRY` | ISO 3166-1 alpha-2 | `PK` · `AE` · `US` | ISO standard |
| `INDUSTRY` | 3-char industry code from INDUSTRY-SERVICES-CATALOG | `EDU` (Education) · `HLT` (Health) · `BUS` (Business) · `FOD` (Food) · `TEL` (Telecom) | EHB internal master |
| `REGION` | Region code within country | `R1` (Punjab) · `R2` (Sindh) · `R3` (KPK) | EHB internal master |
| `PHASE` | Industry phase number (1, 2, 3...) | `P1` · `P2` | Per-industry phase counter |
| `TIER` | Franchise tier | `L8` (Master) · `L6` (Sub) · `L4` (Agent) | STL band cap |
| `SEQ` | Unique sequence within above context | `0001` · `0042` | Atomic counter |

### Example serials

```
EHB-PK-EDU-R1-P1-L8-0001    → Master franchise · Education · Punjab Pakistan · Phase 1 · 1st
EHB-PK-HLT-R2-P2-L6-0142    → Sub franchise · Healthcare · Sindh Pakistan · Phase 2 · 142nd
EHB-AE-BUS-R1-P1-L8-0007    → Master franchise · Business · UAE Region 1 · Phase 1 · 7th
EHB-PK-FOD-R1-P1-L4-0888    → Agent · Food · Punjab Pakistan · Phase 1 · 888th
```

### Locked branding rules

| Item | Rule |
|------|------|
| Custom franchise display name | ✅ Allowed (e.g. "Karachi Health Hub") |
| Display name editable | ✅ ONCE only · then locked |
| Display name approval | Master/Corporate review before activation |
| Linked to official EHB serial | ✅ Always · serial is canonical ID |
| Board signage / area branding | ✅ Allowed (must follow brand guidelines) |
| **Official serial identity** | 🔴 **IMMUTABLE** — never changes regardless of display name |

### Migration of existing serials

- Existing `EHB-PK-R*-P*-L*-*` format (pre-pivot v1.x) remains valid for legacy records
- All NEW franchise creations use new extended format
- No back-migration required (legacy field maps to new fields with `INDUSTRY=GEN` default)

---

## 🎯 V-Q3 · DYNAMIC PRICING ENGINE — Hybrid (LOCKED)

### 4 pricing factors (all enabled · admin-configurable)

| Factor | Enabled | Description |
|--------|:-------:|-------------|
| **Demand-based** | ✅ | More inquiries in area+industry → price multiplier up |
| **Phase/time-based** | ✅ | Earlier phases priced lower (incentive for early adopters) · later phases higher |
| **Admin controls** | ✅ | Founder/Core can set base price · multiplier caps · disable any factor |
| **Industry-specific logic** | ✅ | Each industry has own multiplier curve (e.g. Healthcare = lower volatility · Tech = higher) |

### Pricing engine principles (LOCKED)

1. **Lock-on-inquiry** — price quoted at inquiry is held for **24 hours** (prevents bait-and-switch)
2. **Transparency** — pricing breakdown visible in UI (base + multiplier × factor + final)
3. **Cap protection** — max multiplier 3× base (no surge gouging)
4. **Floor protection** — min multiplier 0.7× base (no dumping)
5. **Admin override** — Core can manually set price for strategic deals (logged in audit_events)

### Pricing UI display (LOCKED)

```
Master Franchise · Karachi · Healthcare
─────────────────────────────────────────
Base price             PKR 200,000
Phase 1 discount       -15%   (early adopter)
Demand multiplier      +12%   (Healthcare in Karachi: 47 inquiries/30d)
Industry adjustment    +5%    (Healthcare regulatory complexity)
─────────────────────────────────────────
Your price             PKR 204,000  (locked for 24h)
```

### Phase 1 (pilot June 5) status

- **Static pricing** continues for pilot (Master 200K · Sub 50K/100K/200K · Agent 2K)
- Dynamic engine **DEFERRED to Phase 2** (needs 90+ days demand data)

---

## 🎯 CRB EXPANDED SCOPE (LOCKED)

CRB is no longer just "user verification" — it is the **ecosystem-wide trust authority**.

### 8 verification entity types (LOCKED)

| Entity | Verification scope | Output |
|--------|---------------------|--------|
| **Users** | CNIC NADRA Verisys + phone + address + bank | Verified status + Score boost |
| **Products** | Product authenticity + supplier chain | Product Verified badge |
| **Brands** | Trademark + ownership + IP rights | Brand Verified badge |
| **Profiles** | Public profile content + claims | Profile Verified badge |
| **Companies** | Business registration + tax · SECP filing | Company Verified status |
| **Teachers** | Education credentials + HEC equivalence | Teaching Verified cert |
| **Doctors** | PMDC license + specialty + practice address | Medical Verified cert |
| **Service Providers** | Skills + portfolio + work samples | Provider Verified cert |

### CRB operational layers

- Physical verification (in-person visit by Sub/Master)
- AI-assisted fraud detection (cross-reference databases · pattern detection)
- Hierarchical escalation (Master 4h → Corporate 4h → Country 4h → HQ)
- STL integration (verified status feeds Score)
- Multiple re-verifications allowed (default 6-month cycle)
- Verification certificates with QR + blockchain hash (Phase 2)

### Phase 1 (pilot) CRB scope

- Manual user verification only (CNIC NADRA Verisys · phone OTP)
- Existing 4 hard-coded fraud rules (DUP_DEVICE · HIGH_REFUND · COMPLAINT_CLUSTER · VELOCITY)
- 4h escalation pattern reused from complaints workflow

### Phase 2 CRB scope (post-pilot)

- All 8 entity types
- AI verification routing
- Blockchain certificate notarization
- Industry-specific verification methods
- 6-month re-verification cron

---

## 📊 DATABASE IMPACT

### Phase 1 MES v1.1 (unchanged)
- Existing 14 tables continue to work
- `franchises.serial` field accepts both old and new format
- Verification workflow uses existing `audit_events` + new `fraud_flags` rule codes (already locked)

### Phase 2 additions (post-pilot)
- `industries` table (38 rows · per-industry config)
- `industry_phases` table (per-industry phase counter)
- `verifications` table (per-verification record · all 8 entity types)
- `verification_events` table (escalation/re-verify audit)
- `franchise_pricing_history` table (price-change log)
- `brands` · `products` · `companies` · `professionals` registries

---

## 🔗 BINDING REFERENCES

- `EHB-FRANCHISE-CANONICAL-V2.md` §1 — 4-tier hierarchy (pending Q20.1) · §7 anti-MLM
- `STL-SCORE-MAPPING-V2.md` — Score formula (CRB feeds component)
- `PHASE-1-MES-ARCHITECTURE.md` v1.1 — current pilot scope
- `EHB-LEADERS-WALLET-V1.md` — Leader gate uses CRB-verified status
- `INDUSTRY-SERVICES-CATALOG` (existing task #105) — 38 industries master list
- `_uploads-source/_governance-phases/2026-05-06-F1-F5-roadmap-text.md` — F1-F5 source

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-06 (Round 12)** — LOCKED. Founder picked V-Q1=C (hybrid industry · independent workflow + connected core) · V-Q2=A (extended serial `EHB-{COUNTRY}-{INDUSTRY}-{REGION}-{PHASE}-{TIER}-{SEQ}`) · V-Q3=E (hybrid pricing engine: demand + phase + admin + industry-specific). CRB scope expanded to 8 entity types (users · products · brands · profiles · companies · teachers · doctors · service providers). Branding rules locked (custom display name editable once · serial immutable). Phase 1 pilot scope unchanged · build deferred to Phase 2.

---

*CRB + Industry Intelligence Foundation v1.0 · LOCKED 2026-05-06 · "Independent industries · centralized governance · global scalability"*
