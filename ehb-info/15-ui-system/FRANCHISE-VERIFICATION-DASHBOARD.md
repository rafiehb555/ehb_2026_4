# Franchise Verification Dashboard — UI/UX Spec

> **Status:** LOCKED v1.0 · 2026-05-02
> **Owner:** Franchise (operator) + DMO (oversight)
> **Implementation:** `apps/web/app/franchise/dashboard/page.tsx` + `components/franchise/InspectionQueue.tsx`
> **Linked:** `4-flows/SERVICE-PROVIDER-ONBOARDING.md` Step 5

---

## 🎯 Purpose

The page that a **Sub-franchise / Master / Corporate operator** sees when reviewing a service-provider applicant for physical verification (Step 5 of onboarding flow). Every field, document, check, and decision required to issue CRB L5+.

---

## 🏗 Page Layout

```
┌──────────────────────────────────────────────────────────────────┐
│ FRANCHISE DASHBOARD · Sub L8 KARACHI         [12 pending] [98 ✓] │
│ Inspection Queue                                                  │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  [APPLICANT CARD — currently reviewing]                           │
│   ├ Profile + Industry + Location                                │
│   ├ STL panel (PSS · CRB · DMO risk · Fee)                       │
│   ├ Submitted evidence thumbnails                                 │
│   ├ Inspection checklist                                          │
│   └ [APPROVE] [CONDITIONAL] [REJECT] buttons                      │
│                                                                   │
│  [QUEUE — next 3 applicants]                                      │
│   ├ Adv. Saira · Legal · SLA 18h         [Review →]              │
│   ├ CA Imran · Finance · SLA 2d           [Review →]              │
│   └ QuickFix · Home repair · SLA 4h       [Review →]              │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Schema (per applicant)

```ts
interface VerificationApplicant {
  // Core
  applicantId: string;
  name: string;
  initials: string;       // 2-3 chars for avatar
  industryCode: 'WMS' | 'OLS' | 'HPS' | 'FIN' | string;
  industryName: string;
  specialization: string; // "Cardiology", "Family law", "Tax"
  location: { city: string; area: string; gps: [number, number] };
  applicantStlId: string; // ID #58392

  // STL panel (4 cards)
  pss: {
    level: number;           // 1-10
    featuresVerified: number; // 27 / 27
    badges: ('id' | 'phone' | 'face' | 'address')[];
  };
  crbExam: {
    score: number;           // 0-100
    passDate: string;
    decision: 'pass' | 'fail';
  };
  dmoRisk: {
    score: number;           // 0-100, lower = safer
    classification: 'low' | 'medium' | 'high';
    flags: string[];
  };
  fee: {
    amount: number;          // base $10 + premium
    currency: 'USD' | 'PKR';
    splitYou: number;        // 45% Sub
    splitMaster: number;     // 5%
    splitReserve: number;    // 50%
  };

  // Evidence (5 items mandatory)
  evidence: {
    type: 'photo' | 'video' | 'pdf' | 'reference';
    label: string;           // "Clinic photo", "PMC license", "Live consult"
    thumbnailUrl: string;
    fileUrl: string;
    gpsMeta?: [number, number];
    timestamp: string;
    deepfakeCheck?: 'pass' | 'fail';
  }[];

  // Checklist (industry-specific)
  checklist: {
    item: string;
    status: 'done' | 'partial' | 'pending';
    note?: string;
  }[];

  // SLA
  slaDeadline: string;       // "18h", "2d", "4h"
  slaStatus: 'safe' | 'warning' | 'critical';

  // Decisions
  decisions: ['approve', 'conditional', 'reject'];
}
```

---

## 📋 Industry-Specific Checklists

### Healthcare (WMS) — 6 items
1. Physical clinic location verified (GPS match)
2. PMC license authenticated (cross-check passed)
3. Live patient consultation recorded (deepfake check passed)
4. 5 case histories reviewed
5. Client references contacted (3 minimum)
6. 30-day practical completed (Day 30/30)

### Legal (OLS) — 6 items
1. Bar Council license authenticated
2. Office location verified
3. Live court hearing OR consultation recorded
4. 5 contract samples reviewed
5. Client references contacted (3 minimum)
6. 30-day practical completed

### Finance (FIN) — 7 items
1. ICAP / SECP license authenticated
2. Office location verified
3. Live tax filing OR audit recorded
4. 5 client return samples reviewed (anonymized)
5. AML training certificate
6. Client references contacted (3 minimum)
7. 30-day practical completed

### Skills/Tutoring (HPS) — 5 items
1. Education credentials verified
2. Teaching location verified (or remote setup)
3. Live class recording reviewed
4. Student feedback (5 references)
5. 14-day practical completed

### Home Services (LDS / Repair) — 5 items
1. Skill certificate (technical board)
2. Toolkit photo + work van GPS
3. 3 jobs witnessed by inspector
4. Customer references (3 minimum)
5. 7-day practical completed

> Per-industry checklist library lives in `apps/web/lib/data/verification-checklists.ts`.

---

## 🎨 Visual Tokens (premium dark theme)

| Element | Token | Hex |
|---------|-------|-----|
| Page bg | `homePremiumTokens.bg` | `#0C0E1A` |
| Card surface | `homePremiumTokens.surface` | `#13162A` |
| Border | `homePremiumTokens.borderSubtle` | `rgba(255,255,255,0.06)` |
| Gold accent (top line) | — | `rgba(240,185,11,0.4)` |
| PSS green | — | `rgba(77,171,126,0.1) bg, #9FE1CB text` |
| CRB blue | — | `rgba(133,183,235,0.1) bg, #85B7EB text` |
| DMO gold | — | `rgba(240,185,11,0.1) bg, #F0B90B text` |
| Fee pink | — | `rgba(196,77,139,0.1) bg, #F4C0D1 text` |
| Approve gradient | — | `linear-gradient(135deg, #4DAB7E, #1F5A3E)` |
| Conditional | — | `rgba(240,185,11,0.15) + #F0B90B` |
| Reject | — | `rgba(232,75,74,0.15) + #E84B4A` |

---

## 🔄 Decision Flow

```
APPROVE → CRB L5 (or L6 if score >85%) issued
         → DMO recalculates user's EHB STL
         → User receives email "✅ CRB-L5 PROFESSIONAL VERIFIED"
         → Go-live unlock notification
         → Franchise gets 45% of fee credited

CONDITIONAL → 7-day re-inspection scheduled
            → User notified: "Address [3 items] in checklist before next visit"
            → Inspector revisits

REJECT → Reason logged (mandatory dropdown + free text)
       → User notified with reason + reapplication eligibility
       → Cooldown: 30 days minimum before retry
       → Fee: 50% refunded
```

---

## 📦 Component API

```ts
interface InspectionQueueProps {
  applicants: VerificationApplicant[];
  currentInspector: { id: string; stl: number };
  onDecision: (applicantId: string, decision: 'approve' | 'conditional' | 'reject', reason?: string) => Promise<void>;
}

interface ApplicantCardProps {
  applicant: VerificationApplicant;
  expanded?: boolean;
}
```

---

## 🛡 RBAC (who sees what)

| Role | Can review | Can approve | Can reject | Notes |
|------|-----------|-------------|------------|-------|
| Sub L8+ | own region applicants | up to L5 | yes | primary inspector |
| Sub L9+ | own + sub-region | up to L6 | yes | senior |
| Master | all regional Subs | up to L7 | yes + override | escalation path |
| Corporate | all in territory | up to L8 | yes + audit | rare |
| Country | all in country | up to L10 | yes (founder approval needed) | sovereign |
| DMO Officer | any | override any | yes | governance |

---

## ✅ Acceptance Tests

- [ ] Inspector can see applicant card with all 4 STL panels (PSS, CRB, DMO risk, Fee)
- [ ] All 5 evidence thumbnails open in lightbox on click
- [ ] Industry-specific checklist renders per applicant's industry
- [ ] SLA badge color matches deadline urgency (green/amber/red)
- [ ] APPROVE button disabled until checklist 100% green
- [ ] CONDITIONAL requires note (min 20 chars)
- [ ] REJECT requires reason dropdown + 50-char note
- [ ] Decision triggers email + STL recalculation
- [ ] Queue shows next 3 applicants sorted by SLA urgency
- [ ] Mobile responsive (cards stack vertically)
- [ ] Theme switcher (iOS Classic / Diamond) re-styles via tokens

---

## 🔗 API Endpoints Required

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/franchise/inspections/pending` | queue list for current operator |
| GET | `/api/franchise/inspections/<id>` | full applicant detail |
| POST | `/api/franchise/inspections/<id>/decision` | submit approve/conditional/reject |
| GET | `/api/franchise/inspections/checklist/<industry>` | industry-specific checklist template |
| POST | `/api/franchise/inspections/<id>/note` | inspector notes |
| GET | `/api/franchise/sla/violations` | SLA breach alerts |

---

## Linked
- `4-flows/SERVICE-PROVIDER-ONBOARDING.md` — parent flow Step 5
- `11-franchise/FRANCHISE-VERIFICATION.md` — verification rules
- `3-departments/CRB.md §9` — physical verification cascade
- `apps/web/components/franchise/InspectionQueue.tsx` — UI implementation
- `apps/web/lib/data/verification-checklists.ts` — checklist library per industry
- `services/api/src/routes/franchise.js` — backend endpoints


---

## EHB AI Integration (Inherited)

This document inherits AI integration from EHB's universal AI Ocean principle.
See `1-master/EHB-AI-OCEAN-MANIFESTO.md` for the full doctrine.

AI is integrated via parent canonical docs · relevant auto-architect skills (PSS · CRB · JPS · DMO · Wallet · Franchise · AI Marketplace · Admin · Home Dashboard · UIUX · Industry Onboarder · Content Simplifier · User Story Generator · Blockchain) · 11-tier AI subscription system · and 6 AI Flagship modules (Lawyer · Diagnosis · Tutor · Resume · Business Advisor · Fraud Detector).

Founder lock: **No EHB component operates without AI integration.**

