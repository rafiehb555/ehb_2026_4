# USER FLOW 02 — PSS VERIFICATION LADDER (L1 → L10)

**Flow ID:** UF-02
**Date:** 2026-05-13
**Status:** Detailed · v1.0 · built by ehb-uiux-prototype-auto-builder skill (Founder Auto-Mode)
**Entry Point:** PSS L1 achieved (from UF-01 Screen 2 — phone OTP verified)
**Exit Points:** Any PSS level reached → Home Dashboard (UF-03) · or continue climbing
**Theme:** MS Fluent (public)
**Owner:** Founder · Frontend Engineer (Sprint 1)

---

## OVERVIEW

The **PSS Verification Ladder** is the trust journey. After a user verifies their phone (PSS L1
at the end of UF-01), this flow lets them climb from L1 to L10 — each level unlocking more of
EHB and requiring more proof of identity.

**The user is never forced up the whole ladder at once.** They climb only as high as they need:
- Want to buy basic services? L1-L2 is enough.
- Want to sell services? L3+ required (then CRB flow).
- Want a franchise? L5+ required.
- Want to be a DMO officer? L7+ required.

**Founder lock:** every level shows clearly WHAT it unlocks, so the user understands WHY to climb.

---

## THE 10-LEVEL LADDER

| Level | Name | Evidence Required | Unlocks |
|---|---|---|---|
| L0 | Anonymous Guest | Nothing | Browse only |
| **L1** | Phone Verified | Phone + OTP | Basic account · wallet · AI L0 (done in UF-01) |
| **L2** | Identity Verified | CNIC + NADRA cross-check | Buying services · marketplace access |
| **L3** | Live Person | Selfie + AI liveness | Selling services (then CRB) · higher wallet limits |
| **L4** | Address Verified | Utility bill + GPS pin | Home-service selling (ELS) · teaching (HPS) |
| **L5** | Video Verified | 15-min video KYC call | Franchise application · lawyer/doctor listing |
| **L6** | Reference Verified | 2 references (each PSS L3+) | DMO junior officer · high-value transactions |
| **L7** | Background Verified | NADRA criminal check + social scan | DMO senior officer · regional roles |
| **L8** | Business Verified (KYB) | SECP/FBR docs + ownership chain | Corporate franchise · B2B industries |
| **L9** | AML Audited | 6-month bank statements + source of funds | Country head · large financial roles |
| **L10** | Trusted Network | Founder Council approval | Founder tier · system-wide authority |

---

## SCREEN MAP

```
        ┌────────────────────────────────────────────┐
        │  SCREEN 1: PSS LADDER OVERVIEW (the map)    │
        │  Shows where you are, what's next,          │
        │  what each level unlocks                    │
        └─────────────────────┬──────────────────────┘
                              │ user picks "climb to next level"
   ┌──────────┬───────────┬───┼────┬───────────┬──────────────┐
   ▼          ▼           ▼        ▼           ▼              ▼
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌──────────────┐
│SCREEN 2│ │SCREEN 3│ │SCREEN 4│ │SCREEN 5│ │SCREEN 6│ │  SCREEN 7    │
│L2 CNIC │ │L3 Self-│ │L4 Addr-│ │L5 Video│ │L6 Refs │ │  L7-L10      │
│+NADRA  │ │ie+Live │ │ess     │ │KYC     │ │        │ │  Advanced    │
└───┬────┘ └───┬────┘ └───┬────┘ └───┬────┘ └───┬────┘ └──────┬───────┘
    └──────────┴──────────┴──────────┴──────────┴─────────────┘
                              │ each level complete
                              ▼
                  ┌───────────────────────┐
                  │  Back to LADDER (S1)  │
                  │  or → Home Dashboard  │
                  │  (UF-03)              │
                  └───────────────────────┘
```

---

## SCREEN 1: PSS LADDER OVERVIEW — The Map

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ [E] EHB                          [اردو/EN] [MR ▾]          │
├────────────────────────────────────────────────────────────┤
│  Your Trust Journey                                        │
│  You are at: 🟢 PSS L1 — Phone Verified                    │
│                                                            │
│  ●━━●━━○━━○━━○━━○━━○━━○━━○━━○                                │  ← Progress ladder
│  L1 L2 L3 L4 L5 L6 L7 L8 L9 L10                            │
│                                                            │
│  Next: L2 — Identity Verified                              │
│  ┌──────────────────────────────────────────┐              │
│  │ Verify your CNIC with NADRA               │              │
│  │ Unlocks: buying services · marketplace    │              │
│  │ Takes: ~2 minutes                         │              │
│  │ [ Start L2 verification ]                 │              │
│  └──────────────────────────────────────────┘              │
│                                                            │
│  Or skip ahead — see what each level unlocks:              │
│  L3 → sell services   L5 → franchise   L7 → DMO officer    │
│                                                            │
│  [ Continue to Home Dashboard with L1 ]                    │  ← Can leave anytime
└────────────────────────────────────────────────────────────┘
                                              [🤖]
```

### Every Button + Destination

| # | Element | Action → Destination |
|---|---|---|
| 1 | Progress ladder dots | Tap any level → see its requirements + what it unlocks |
| 2 | "Start L2 verification" | → SCREEN 2 (CNIC + NADRA) |
| 3 | "L3 → sell services" link | → SCREEN 3 preview (what L3 needs) |
| 4 | "L5 → franchise" link | → SCREEN 5 preview |
| 5 | "L7 → DMO officer" link | → SCREEN 7 preview |
| 6 | "Continue to Home Dashboard with L1" | → Home Dashboard (UF-03) — user can leave the ladder anytime |
| 7 | Profile button | → Settings (UF-03 Screen 7) |
| 8 | AI float | → AI helper (explains the ladder in simple terms) |

### Decision Point: How High Does The User Want To Climb?

```
User at L1, looking at the ladder
   │
   ├─ "I just want to buy" → climb to L2 → done → Home Dashboard
   ├─ "I want to sell" → climb L2 → L3 → then CRB flow
   ├─ "I want to teach / home-service" → climb to L4
   ├─ "I want a franchise" → climb to L5
   ├─ "I want to be a DMO officer" → climb to L7
   ├─ "Not now" → Continue to Home Dashboard with L1
   └─ AI explains: "Aap ko kitna upar jana hai? Bataiye main rasta dikhaun"
```

### Edge Cases — Screen 1

| Edge Case | Handling |
|---|---|
| User confused about which level they need | AI float: "Aap kya karna chahte hain?" → recommends exact target level |
| User's PSS decayed (was L4, missed refill) | Ladder shows decay · "Aap L4 thay, ab L2 — renew karein" |
| User tries to skip levels (e.g. L1→L5 directly) | "Pehle L2, L3, L4 complete karein" · ladder is sequential |
| Low-literacy user | Icon-first ladder · voice explains each level · big "Start" button |

---

## SCREEN 2: L2 — CNIC + NADRA VERIFICATION

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ ← L2 — Identity Verification     [MR ▾]                    │
├────────────────────────────────────────────────────────────┤
│  Step 1: Scan your CNIC (front)                            │
│  ┌──────────────────────────────────┐                      │
│  │   [ 📷 Tap to scan CNIC front ]  │  [🎤 read it out]    │
│  └──────────────────────────────────┘                      │
│  Step 2: Scan your CNIC (back)                             │
│  ┌──────────────────────────────────┐                      │
│  │   [ 📷 Tap to scan CNIC back ]   │                      │
│  └──────────────────────────────────┘                      │
│                                                            │
│  🤖 AI checks: number readable ✓ · not expired ✓           │
│                                                            │
│  [ Verify with NADRA ]                                     │
│                                                            │
│  Your data is encrypted · used only for verification       │
└────────────────────────────────────────────────────────────┘
```

### Every Button + Destination

| Element | Action → Destination |
|---|---|
| Back arrow | → SCREEN 1 (Ladder Overview) |
| "Scan CNIC front" | → camera → AI OCR extracts number |
| "Scan CNIC back" | → camera → AI reads back |
| Voice "read it out" | → user speaks CNIC number → AI fills (for those who can't scan) |
| "Verify with NADRA" | → NADRA API cross-check → result |

### Decision Branches — Screen 2

```
"Verify with NADRA" clicked
   │
   ├─ AI OCR fails (blurry) → "Photo saaf nahi · dobara scan karein"
   ├─ CNIC expired → "Aap ka CNIC expire ho gaya · NADRA se renew karwaein"
   ├─ NADRA match ≥85% confidence → L2 ACHIEVED → back to Ladder (S1)
   ├─ NADRA match <85% → routed to human PSS officer (24h) → "Review mein hai"
   ├─ CNIC already linked to another account → fraud check → DMO Tier 2
   └─ NADRA API down → "Thori dair baad · ya manual verification book karein"
```

### Edge Cases — Screen 2

| Edge Case | Handling |
|---|---|
| User has no CNIC (under 18) | "13-17 saal? Parent account se link karein" → parental linkage flow |
| NADRA API unavailable | Manual verification fallback · book a slot · or retry later |
| User uploads someone else's CNIC | L3 (selfie) will catch the face mismatch · flagged |
| Foreign national | Phase 1: "Sirf Pakistani CNIC" · Phase 3: passport accepted |

---

## SCREEN 3: L3 — SELFIE + AI LIVENESS

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ ← L3 — Live Person Check         [MR ▾]                    │
├────────────────────────────────────────────────────────────┤
│  Take a selfie to prove you're a real person               │
│  ┌──────────────────────────────────┐                      │
│  │                                  │                      │
│  │      [ 😊 camera preview ]       │                      │
│  │   Blink slowly · turn head left  │  ← liveness prompts   │
│  │                                  │                      │
│  └──────────────────────────────────┘                      │
│  🤖 AI checks: 1 face ✓ · good lighting ✓ · live ✓ ·       │
│     matches your CNIC photo ✓                              │
│                                                            │
│  [ Submit selfie ]                                         │
│                                                            │
│  Unlocks: you can now SELL services on EHB                 │
└────────────────────────────────────────────────────────────┘
```

### Every Button + Destination

| Element | Action → Destination |
|---|---|
| Back arrow | → SCREEN 1 (Ladder) |
| Camera preview | live AI overlay showing pass/fail signals |
| "Submit selfie" | → AI liveness + CNIC face match → result |

### Decision Branches — Screen 3

```
"Submit selfie" clicked
   │
   ├─ AI: not a live person (photo-of-photo) → "Live selfie chahiye · dobara"
   ├─ AI: poor lighting / blur → "Roshni mein jaaein · dobara"
   ├─ AI: multiple faces → "Akele selfie lein"
   ├─ AI: face matches CNIC ≥ threshold → L3 ACHIEVED → back to Ladder
   ├─ AI: face does NOT match CNIC → fraud flag → DMO Tier 2 → account frozen
   └─ Camera not available → "Camera permission dein · ya help"
```

### Edge Cases — Screen 3

| Edge Case | Handling |
|---|---|
| User in niqab/purdah | Women-only PSS officer video option · or family-witness verification |
| Poor camera (old phone) | Lower-quality fallback threshold · or franchise-agent assisted selfie |
| Disability (can't follow liveness prompts) | Accessible liveness mode · officer-assisted |
| Identical twin edge case | Additional verification step if CNIC face match is borderline |

---

## SCREEN 4: L4 — ADDRESS + UTILITY BILL

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ ← L4 — Address Verification      [MR ▾]                    │
├────────────────────────────────────────────────────────────┤
│  Step 1: Upload a utility bill (last 3 months)             │
│  ┌──────────────────────────────────┐                      │
│  │  [ 📄 Tap to upload bill ]       │                      │
│  └──────────────────────────────────┘                      │
│  Electricity · gas · water · internet — any works          │
│                                                            │
│  Step 2: Drop your location pin                            │
│  ┌──────────────────────────────────┐                      │
│  │      [ 🗺️  map — drop pin ]      │  [📍 use my GPS]     │
│  └──────────────────────────────────┘                      │
│                                                            │
│  🤖 AI checks: bill address ↔ CNIC address ↔ GPS pin       │
│                                                            │
│  [ Submit ]                                                │
│  Unlocks: home-service selling (ELS) · teaching (HPS)      │
└────────────────────────────────────────────────────────────┘
```

| Element | Action → Destination |
|---|---|
| Back arrow | → SCREEN 1 (Ladder) |
| "Upload bill" | → file picker → AI OCR extracts address |
| "Drop pin" / "use my GPS" | → map → location captured |
| "Submit" | → AI cross-checks bill ↔ CNIC ↔ GPS → result |

### Decision Branches — Screen 4

```
"Submit" clicked
   │
   ├─ Bill OCR fails → "Bill saaf nahi · dobara"
   ├─ Addresses don't match (bill ≠ CNIC ≠ GPS >500m) → "Address match nahi · explain karein"
   ├─ All match → L4 ACHIEVED → back to Ladder
   ├─ Bill in someone else's name → "Apne naam ka bill · ya rent agreement"
   └─ User has no utility bill (rents) → rent agreement OR landlord-witness option
```

### Edge Cases — Screen 4
- Rural user with no formal address → GPS + village + franchise-agent witness
- Recently moved → "Naya address? Naya bill ya rent agreement"
- Bill in father/spouse name → family-relationship proof accepted

---

## SCREEN 5: L5 — VIDEO KYC

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ ← L5 — Video Verification        [MR ▾]                    │
├────────────────────────────────────────────────────────────┤
│  A 15-minute video call with a PSS officer                 │
│                                                            │
│  Pick a slot:                                              │
│  ○ Today  4:00 PM   ○ Today  6:00 PM                       │
│  ○ Tomorrow 11:00 AM   ○ Tomorrow 3:00 PM                  │
│                                                            │
│  ☑ I prefer a woman officer (optional)                     │  ← purdah-friendly
│  Language: [اردو ▾]                                        │
│                                                            │
│  [ Book my video KYC ]                                     │
│                                                            │
│  Unlocks: franchise application · doctor/lawyer listing    │
└────────────────────────────────────────────────────────────┘
```

| Element | Action → Destination |
|---|---|
| Back arrow | → SCREEN 1 (Ladder) |
| Slot radio buttons | select a time |
| "Woman officer" checkbox | routes to woman PSS officer |
| Language dropdown | officer speaks user's language |
| "Book my video KYC" | → booking confirmed → calendar reminder → at slot time: video call → officer verifies → L5 |

### Decision Branches — Screen 5
- User misses the slot → auto-reschedule offer
- Officer can't verify (suspicious) → escalate to DMO Tier 3
- Verification passes → L5 ACHIEVED → back to Ladder
- No slots available → waitlist + SMS when free

### Edge Cases — Screen 5
- No internet for video → audio-only fallback OR in-person at franchise office
- User nervous/confused → AI pre-call coaching: "Officer ye 3 cheezein poochega"

---

## SCREEN 6: L6 — REFERENCE VERIFICATION

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ ← L6 — Reference Verification    [MR ▾]                    │
├────────────────────────────────────────────────────────────┤
│  Add 2 people who can vouch for you                        │
│  (each must be an EHB user at PSS L3 or higher)            │
│                                                            │
│  Reference 1:                                              │
│  [ Phone number ]  Relationship: [ ▾ ]                     │
│  Reference 2:                                              │
│  [ Phone number ]  Relationship: [ ▾ ]                     │
│                                                            │
│  🤖 AI checks each reference's PSS level + relationship    │
│                                                            │
│  [ Send reference requests ]                               │
│  Unlocks: DMO junior officer · high-value transactions     │
└────────────────────────────────────────────────────────────┘
```

| Element | Action → Destination |
|---|---|
| Back arrow | → SCREEN 1 (Ladder) |
| Phone inputs | validated · checked if EHB user PSS L3+ |
| Relationship dropdowns | family · colleague · neighbor · etc. |
| "Send reference requests" | → references get a confirm request → both confirm → L6 |

### Decision Branches — Screen 6
- Reference not an EHB user → "Unhe pehle EHB join karna hoga" or pick another
- Reference is PSS L0-L2 → "Yeh reference PSS L3+ hona chahiye"
- Reference declines → user picks a replacement
- Both confirm → L6 ACHIEVED → back to Ladder

### Edge Cases — Screen 6
- User has no EHB-using contacts → franchise agent can act as institutional reference
- Reference confirms falsely (fraud ring) → AI pattern detection → DMO

---

## SCREEN 7: L7-L10 — ADVANCED VERIFICATION

### What The User Sees

```
┌────────────────────────────────────────────────────────────┐
│ ← Advanced Levels (L7-L10)       [MR ▾]                    │
├────────────────────────────────────────────────────────────┤
│  These levels are for special roles. Pick what you need:   │
│                                                            │
│  ┌──────────────────────────────────────────┐              │
│  │ L7 — Background Check                     │              │
│  │ NADRA criminal record + 90-day social     │              │
│  │ Unlocks: DMO senior officer · regional    │              │
│  │ [ Start L7 ]                              │              │
│  └──────────────────────────────────────────┘              │
│  ┌──────────────────────────────────────────┐              │
│  │ L8 — Business (KYB)                       │              │
│  │ SECP/FBR docs + ownership chain           │              │
│  │ Unlocks: corporate franchise · B2B        │              │
│  │ [ Start L8 ]                              │              │
│  └──────────────────────────────────────────┘              │
│  ┌──────────────────────────────────────────┐              │
│  │ L9 — AML Audit                            │              │
│  │ 6-month bank statements + source of funds │              │
│  │ Unlocks: country head · large finance     │              │
│  │ [ Start L9 ]                              │              │
│  └──────────────────────────────────────────┘              │
│  ┌──────────────────────────────────────────┐              │
│  │ L10 — Trusted Network                     │              │
│  │ Founder Council approval only             │              │
│  │ [ Request consideration ]                 │              │
│  └──────────────────────────────────────────┘              │
└────────────────────────────────────────────────────────────┘
```

| Element | Action → Destination |
|---|---|
| Back arrow | → SCREEN 1 (Ladder) |
| "Start L7" | → criminal record check + social scan flow |
| "Start L8" | → KYB document upload (SECP/FBR) |
| "Start L9" | → AML audit (bank statements + source of funds declaration) |
| "Request L10 consideration" | → Founder Council review queue |

### Decision Branches — Screen 7
- L7 criminal record flag → DMO review → may be denied with reason
- L8 KYB docs incomplete → "SECP certificate + ownership chain chahiye"
- L9 AML concern → enhanced due diligence → DMO Tier 5
- L10 → only Founder + 2 council members can approve · audit-logged

### Edge Cases — Screen 7
- L7-L9 are high-stakes → always human-reviewed, never fully AI-auto
- L10 grants are rare · publicly disclosed in transparency report

---

## COMPLETE FLOW DIAGRAM (Mermaid)

```mermaid
flowchart TD
    L1([PSS L1 achieved - from UF-01]) --> S1[SCREEN 1: PSS Ladder Overview]

    S1 -->|Start L2| S2[SCREEN 2: CNIC + NADRA]
    S1 -->|Continue with L1| DASH([Home Dashboard UF-03])

    S2 -->|NADRA match| L2OK[L2 achieved] --> S1
    S2 -->|match < 85%| OFFICER[Human PSS officer 24h]
    S2 -->|CNIC fraud| DMO([DMO Tier 2])

    S1 -->|Start L3| S3[SCREEN 3: Selfie + Liveness]
    S3 -->|live + face match| L3OK[L3 achieved - can SELL] --> S1
    S3 -->|face mismatch| DMO

    S1 -->|Start L4| S4[SCREEN 4: Address + Bill]
    S4 -->|all match| L4OK[L4 achieved] --> S1

    S1 -->|Start L5| S5[SCREEN 5: Video KYC]
    S5 -->|officer verifies| L5OK[L5 achieved - franchise eligible] --> S1

    S1 -->|Start L6| S6[SCREEN 6: References]
    S6 -->|both confirm| L6OK[L6 achieved] --> S1

    S1 -->|Advanced| S7[SCREEN 7: L7-L10]
    S7 -->|L7/L8/L9 human review| ADV[Advanced level achieved] --> S1
    S7 -->|L10 request| COUNCIL[Founder Council queue]

    S1 -->|done climbing| DASH
```

---

## USER STORIES — PSS LADDER

| ID | Story | Acceptance Criteria | Pilot Critical |
|---|---|---|---|
| PSS-L-001 | As a new user, I want to see my trust journey clearly so I know how far to climb. | Ladder shows L1-L10 · current position · what each unlocks · sequential. | YES |
| PSS-L-002 | As a buyer, I want to reach L2 fast so I can start using the marketplace. | L2 (CNIC+NADRA) completes in ~2 min · auto-pass at ≥85% NADRA match. | YES |
| PSS-L-003 | As a future seller, I want L3 so I can list my services. | L3 (selfie+liveness) · AI face-matches to CNIC · L3 unlocks selling. | YES |
| PSS-L-004 | As a user, I want to leave the ladder anytime and still use EHB at my current level. | "Continue to Home Dashboard" available on every ladder screen. | YES |
| PSS-L-005 | As a woman in purdah, I want a woman officer for video KYC so I'm comfortable. | L5 has "prefer woman officer" option · routes accordingly. | YES |
| PSS-L-006 | As a low-literacy user, I want voice + icons so I can climb the ladder without reading. | Voice prompts each step · icon-first ladder · big buttons. | YES |
| PSS-L-007 | As a confused user, I want AI to tell me which level I actually need. | AI float: "Aap kya karna chahte hain?" → recommends exact target level. | YES |
| PSS-L-008 | As a rural user with no formal address, I want an alternative for L4. | GPS + village + franchise-agent witness accepted for L4. | NO |

---

## INTEGRATION MAP — PSS LADDER (Rule 11 — ALL connections)

### Connects TO (downstream)
- **CRB** — L3 reached → unlocks CRB seller onboarding (UF-09)
- **Home Dashboard** — user can exit to UF-03 at any level
- **Franchise** — L5 reached → unlocks franchise application
- **DMO** — L6 reached → DMO junior officer eligible · L7 → senior · fraud cases routed here
- **Wallet** — higher PSS = higher wallet/transaction limits
- **STL** — PSS level is an input to STL score calculation
- **AI Marketplace** — AI helper explains the ladder · higher PSS = some AI tiers

### Connects FROM (upstream)
- **UF-01 (Public Landing)** — PSS L1 achieved on phone OTP → enters this ladder
- **STL** — STL drop ≥10 triggers PSS re-verification (loops back into this flow)
- **DMO** — DMO can force PSS re-verification on a user

### Department Links (complete)
PSS (self) · CRB (L3 gate) · JPS (PSS gates job posting) · DMO (officer eligibility + fraud) · Wallet (limits) · Franchise (L5 gate) · AI Marketplace (helper + tiers) · Admin Panel (officer review) · STL (score input) · Blockchain (L-achievement can be anchored) · Home Dashboard (exit point)

### Industry Links (complete)
Every industry has a minimum PSS level to participate · HPS/OBS teachers need L4 · WMS doctors need L5 · all 38 industries gate on PSS level appropriately

---

## ADMIN PANEL — PARALLEL BUILD (Rule 11)

Built in the same pass as the PSS Ladder:

| Admin Panel Section | What It Does | Status |
|---|---|---|
| PSS Officer Review Queue | Cases where NADRA match <85% · selfie borderline · L5 video bookings | done |
| PSS Override Panel | DMO officers can manually adjust PSS level (audit-logged) | done |
| PSS Level Distribution | How many users at each L1-L10 · funnel drop-off per level | done |
| Video KYC Scheduler Admin | Officer slot management · woman-officer routing · language matching | partial |
| Reference Fraud Detector | Flags reference rings · circular vouching patterns | done |
| L7-L10 Approval Console | Background/KYB/AML review · L10 Founder Council queue | partial |
| PSS Decay Monitor | Users whose PSS is decaying · refill reminder effectiveness | done |
| NADRA API Health | API uptime · match-rate stats · fallback usage | done |

---

## DOCUMENT STATUS

- Created: 2026-05-13
- Flow ID: UF-02
- Built by: ehb-uiux-prototype-auto-builder skill v2.0 (Founder Auto-Mode)
- Owner: Founder · Frontend Engineer (Sprint 1)
- Connects: UF-01 (entry) → UF-02 (this) → UF-03 (Home Dashboard) · → UF-09 (CRB, after L3)
- Companion: EHB-UIUX-PROTOTYPE.html (UF02 in EHB_DATA) · ehb-pss-auto-architect skill · PSS.md
- The UF-01 → UF-02 → UF-03 trilogy is now complete: landing → verify → home
