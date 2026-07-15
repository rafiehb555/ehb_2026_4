# 🤖 WMS_AI_System_Specifications

> **Document Type:** Phase 7 Deliverable — AI System Master Specification
> **Module:** WMS — EHB 9101
> **Status:** v1.0 — LOCKED 2026-05-07
> **Audience:** AI engineers · ML ops · Governance · Backend devs

---

## 🧠 GOLDEN RULE

WMS AI: **assists, never replaces**. Every output: logged · confidence-scored · governance-checked · human-overridable.

---

## 📋 5 AI MODULES OVERVIEW

| # | AI | Purpose | Confidence Threshold | Auto-action |
|---|---|---|---|---|
| 1 | Symptom AI | First-line triage | ≥ 0.70 | None — suggest only |
| 2 | Emergency AI | Critical signal detection | ≥ 0.85 | Auto-trigger SOS |
| 3 | Routing AI | Match patient → specialist | ≥ 0.65 | None — suggest only |
| 4 | Report AI | Plain-language summaries | ≥ 0.75 | None — info only |
| 5 | Fraud AI | Detect fake claims/Rx | ≥ 0.80 | Freeze + alert |

---

## 1. Symptom AI

### 1.1 Inputs
- Symptoms (text, max 2000 chars)
- Symptom duration (days)
- Patient age, gender (from profile)
- Patient history (allergies, chronic conditions)
- Severity hints (pain scale, etc.)
- Optional voice input (STT transcribed)

### 1.2 Outputs
```json
{
  "possible_conditions": [
    { "name": "string", "icd10": "string", "probability": 0.0-1.0 }
  ],
  "recommended_action": "self_care | book_consult | urgent_care | emergency",
  "red_flags": ["string"],
  "specialty_match": "string",
  "questions_to_ask_doctor": ["string"]
}
```

### 1.3 Confidence Scoring
- Per-condition probability (sums ≤ 1.0)
- Overall confidence: weighted average of top 3 conditions
- Below 0.70 → response includes "Recommend human review"

### 1.4 Escalation Rules
- If any "emergency" red flag → defer to Emergency AI immediately
- If confidence < 0.70 → display "Talk to doctor" CTA prominently
- If patient indicates self-harm → crisis resources + governance alert

### 1.5 Governance Limits
- ❌ Cannot diagnose (only "possible conditions")
- ❌ Cannot prescribe medications
- ❌ Cannot recommend dosages
- ❌ Cannot dismiss serious symptoms (must always offer doctor option)
- ✅ Can suggest specialty matching
- ✅ Can flag urgency tier

### 1.6 Logging
- Every input + output stored in `ai_logs` (PHI-redacted version)
- Model version captured
- Latency captured
- User satisfaction signal (post-interaction)

---

## 2. Emergency AI

### 2.1 Inputs
- Symptom text + optional voice
- Vital signs (if from wearable)
- Location context (cardiac center nearby?)
- Patient history (especially heart, diabetes, allergies)
- Recent activity (sudden vs gradual onset)

### 2.2 Outputs
```json
{
  "severity_score": 0.0-1.0,
  "category": "cardiac | respiratory | trauma | neuro | metabolic | other",
  "recommended_response": "ambulance_immediate | urgent_care | self_monitor",
  "first_aid_instructions": ["string"],
  "specialist_needed": "string"
}
```

### 2.3 Confidence Scoring
- Severity ≥ 0.85 → AUTO-TRIGGER SOS without user confirmation
- 0.65–0.85 → suggest emergency strongly + ask user to confirm
- < 0.65 → defer to Symptom AI

### 2.4 Escalation Rules
- Auto-trigger has highest authority — bypasses normal rate limits
- Notifies emergency contacts even before user confirms
- Triggers ambulance dispatch + hospital pre-alert in parallel
- Audit triple-logged (this AI is most powerful, most regulated)

### 2.5 Governance Limits
- Must always log decision rationale
- Must always offer "Cancel emergency" option (with anti-tamper confirmation)
- 3 false triggers in 24h → DMO review of patient (not AI)
- AI false negative tracking → model retraining priority

### 2.6 Logging
- ALL inputs + outputs + decisions in `ai_logs` AND `emergency_audit_logs`
- Real-time monitoring dashboard for AI Moderator
- Mandatory post-event human review for every auto-trigger

---

## 3. Routing AI

### 3.1 Inputs
- Symptom text or specialty preference
- Patient location
- Patient insurance (if applicable)
- Available appointment slots
- Doctor pool (filtered by region + active status)

### 3.2 Outputs
```json
{
  "ranked_doctors": [
    {
      "doctor_id": "uuid",
      "match_score": 0.0-1.0,
      "reasons": ["specialty_match", "high_stl", "nearby", "availability"],
      "estimated_wait": "minutes",
      "fee_range": "PKR"
    }
  ],
  "recommended_mode": "in_person | telemedicine"
}
```

### 3.3 Scoring Weights
| Factor | Weight |
|---|---|
| Specialty match | 40% |
| Doctor STL | 30% |
| Proximity | 15% |
| Availability | 10% |
| Past patient rating | 5% |

### 3.4 Confidence Scoring
- Match score = weighted sum
- Below 0.65 → broaden filters and retry
- Returns top 5 unless user requests more

### 3.5 Governance Limits
- Only doctors with STL ≥ L4 considered
- Suspended doctors filtered out
- Cannot recommend doctors with active complaints
- Equal-opportunity ranking (no doctor purchasing rank)

### 3.6 Logging
- Search query + result list + user choice
- A/B test friendly (different ranking algorithms)

---

## 4. Report AI

### 4.1 Inputs
- Lab report (PDF/image — OCR'd)
- Patient context (age, gender, history)
- Reference ranges (lab-provided)

### 4.2 Outputs
```json
{
  "summary": "Plain-language paragraph",
  "key_findings": [
    {
      "metric": "Hemoglobin",
      "value": "11.2 g/dL",
      "reference_range": "13-17",
      "interpretation": "low",
      "concern_level": "mild | moderate | severe"
    }
  ],
  "recommended_actions": ["Discuss with doctor", "..."],
  "language": "en | ur | ar"
}
```

### 4.3 Confidence Scoring
- OCR confidence captured separately
- Interpretation confidence per metric
- Overall ≥ 0.75 → display normally
- < 0.75 → flag "Review with doctor before acting"

### 4.4 Governance Limits
- Always include disclaimer: "This summary is informational, not medical advice"
- Cannot recommend stopping/starting medications
- Cannot diagnose conditions
- Severe abnormal values → strong "consult doctor" message

### 4.5 Logging
- Summary generation logged
- User feedback ("Was this helpful?") tracked
- Doctor review override of summary → fed back to model

---

## 5. Fraud AI

### 5.1 Inputs
- Transaction context (Rx, claim, payment, signup)
- User history
- Pattern matching (similar fraud cases)
- Cross-references (chain records, license boards)

### 5.2 Outputs
```json
{
  "fraud_score": 0.0-1.0,
  "fraud_type": "fake_doctor | duplicate_rx | upcoded_claim | identity_mismatch | other",
  "evidence": ["string"],
  "recommended_action": "allow | flag_review | freeze_temp | freeze_permanent"
}
```

### 5.3 Confidence Scoring
- ≥ 0.80 → freeze + escalate to ERFIS
- 0.50–0.80 → flag for human review (don't block)
- < 0.50 → allow

### 5.4 Escalation Rules
- High-confidence fraud → immediate freeze + Super Admin alert
- Fraud against patients (vs by patients) → priority handling
- Patterns across multiple cases → automatic model retraining priority

### 5.5 Governance Limits
- Cannot permanently ban without DMO + Super Admin approval
- False-positive tracking (and user appeals) mandatory
- Bias monitoring — cannot disproportionately flag specific demographics

### 5.6 Logging
- All decisions in `ai_logs` AND `fraud_cases`
- Quarterly bias audit
- Appeal outcomes feed back into training

---

## 🛡️ COMMON AI GOVERNANCE FRAMEWORK (AAMPE)

### Per-Request Checklist
1. ✅ Input validation (size, content type)
2. ✅ Rate limiting per user + per AI
3. ✅ PHI redaction in logs
4. ✅ Confidence score required in every output
5. ✅ Moderation check (no harmful, biased, illegal content)
6. ✅ Audit log entry
7. ✅ User-facing disclaimer when applicable

### Per-Model Quarterly Review
1. Accuracy benchmark on test set
2. Bias audit (demographic parity)
3. Hallucination rate
4. False-positive / false-negative rates
5. User satisfaction scores
6. Override frequency by humans
7. Retraining decision

---

## 🔄 AI INFERENCE PIPELINE

```
User Action
    ↓
API Request → API Gateway
    ↓
AI Router (which AI?)
    ↓
PHI Redaction Layer (logs only)
    ↓
Inference (model)
    ↓
Confidence Scoring
    ↓
Moderation Check
    ↓
Governance Validation
    ↓
Response (with metadata: model, version, confidence, log_id)
    ↓
Audit Log (async, non-blocking)
```

---

## 📊 AI HEALTH METRICS (Tracked Daily)

| Metric | Target |
|---|---|
| Symptom AI accuracy | ≥ 85% |
| Emergency AI false-negative rate | < 1% (most critical) |
| Routing AI patient satisfaction | ≥ 4.0/5 |
| Report AI doctor agreement | ≥ 90% |
| Fraud AI precision | ≥ 95% (low false positives) |
| AI inference p95 latency | < 3s |
| AI API uptime | ≥ 99.9% |

---

## 🚨 EMERGENCY OVERRIDE (Human-in-Loop)

- Any AI decision can be overridden by:
  - User (decline AI suggestion)
  - Doctor (clinical override)
  - AI Moderator (system override)
  - Super Admin (god override)
- Every override logged + fed back to training pipeline

---

## 📂 FILE METADATA

```yaml
filename: WMS_AI_System_Specifications
phase: 7
version: 1.0
status: LOCKED
date_locked: 2026-05-07
ai_modules: 5
governance_framework: AAMPE
confidence_thresholds_locked: true
note: Model architectures (transformer/specific weights) chosen by ML team.
```

---

*WMS_AI_System_Specifications v1.0 · LOCKED 2026-05-07*
