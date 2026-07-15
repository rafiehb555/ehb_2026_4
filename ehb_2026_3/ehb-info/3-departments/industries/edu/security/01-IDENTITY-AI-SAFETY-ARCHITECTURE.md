# EDU Security 01 · Identity Security + AI Safety Architecture · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase F.5 · Education execution Priority 9)
> **Audience:** Security Team + AI Engineer + Backend Dev
> **Founder rule:** "TRUST IS THE FOUNDATION OF EDUCATION AI"
> **Strategy:** Heavy cross-reference universal security (already locked) · EDU-specific overlay only

---

## 1. SCOPE

This canonical is an **EDU-SPECIFIC OVERLAY** on universal EHB security. Universal security already locked across:
- OLS Auth Service Architecture v1.0 (Section 17)
- OLS Auth System Packet v1.0 (Section 16)
- Backend Development Workflow v1.0 (Engineering Standards · Security)
- Master Mission Lock v1.0 (Anti-MLM · governance · 8 cores)
- Phase C.0.1 execution patches (15 security items)
- DO Cloud-init Script v1.0 (Fail2ban · UFW · Helmet · TLS)

**This canonical adds Education-specific security concerns:**
- Under-13 student protection (guardian-mediated)
- AI safety for learners (hallucination · age-appropriate · emotional)
- Learning memory privacy (consent · deletion · cross-user isolation)
- Quiz anti-cheat
- STL anti-manipulation
- Multilingual content moderation

---

## 2. UNIVERSAL SECURITY (locked elsewhere · brief reference)

For complete details · see referenced canonicals. EDU INHERITS all of these:

| Universal Lock | Where Detailed |
|----------------|----------------|
| JWT 15-min access · 7-day refresh · rotation | OLS Auth Service §17 |
| bcrypt 12 rounds · password storage | OLS Auth Packet §16 |
| Helmet.js · CSRF · XSS · clickjacking | Backend Workflow §3 |
| Rate limiting (Redis sliding window) | OLS Auth Service §15 |
| Audit hash chain (SHA-256 · forensic) | User+RBAC Schema · audit_logs table |
| TLS 1.3 · Let's Encrypt · HSTS | DO Cloud-init script |
| AES-256 encryption (CNIC · phone · address) | Auth Packet §16 |
| Multi-device session limit (3 max) | Auth Packet §16 |
| Account lockout (5 fails · 15-min) | Auth Service §17 |
| 5 PSS-specific fraud rules | PSS skill Rule 7 |
| OWASP Top 10 pentest (W4-T08) | W4-Stabilization tickets |
| Fail2ban · UFW firewall · DDoS Cloudflare | DO Cloud-init script |

---

## 3. EDU-SPECIFIC SECURITY · 8 ADDITIONS

### Addition 1 · Under-13 Student Protection (CRITICAL)

```
Per EDU API 01 Section 5 + EDU Auth student-signup:
- Under-13 students REQUIRE guardian_phone at signup
- Guardian linked via OTP verification
- Guardian gets oversight (per Learning Memory § Governance)

Additional EDU locks:
✅ Conversation history NOT visible to guardian (privacy) · only summaries
✅ Flagged interactions visible to guardian (safety)
✅ Burnout risk score visible to guardian (Phase F.4 Memory § Engagement)
✅ Strict content filter for under-13 (no mature themes)
✅ AI Teacher CANNOT discuss medical/legal/financial topics with under-13 (route to adult)
✅ Quiz time limits enforced (prevent burnout · younger = shorter sessions)
✅ Session length cap (under-13 = 45 min max · with 15-min breaks suggested)
```

### Addition 2 · Learning Memory Privacy (NEW)

```
Per Phase F.4 Memory Architecture § 10 Governance:
✅ Consent required for memory storage (default ON · opt-out available)
✅ Under-13 students: guardian consent
✅ Right to access (export memory as JSON/PDF)
✅ Right to deletion (soft-delete · 7-year audit retention)
✅ Sensitive PII NEVER stored in memory (CNIC · password · home address details)
✅ AI conversations encrypted at rest (AES-256)
✅ Memory access logged (audit hash chain)
✅ Memory NEVER shared between users
✅ Memory NEVER used for AI model training without explicit consent
✅ Cross-user isolation enforced at every query layer

Memory deletion process (per right to deletion):
1. User/Guardian requests deletion
2. Soft-delete from MongoDB (mark deleted_at)
3. Vector embeddings purged within 30 days
4. Postgres ref table soft-deleted
5. Audit log entry preserved (compliance)
6. Confirmation email/SMS to user + guardian
```

### Addition 3 · AI Safety for Learners (CRITICAL)

```
AI Teacher MUST NOT (per OLS pattern adapted for Education):
❌ Provide medical advice (route to HLT/WMS Phase 2)
❌ Provide legal advice (route to OLS Phase 2)
❌ Provide financial advice (route to FIN Phase 2)
❌ Generate inappropriate content (sexual · violent · drugs · gambling)
❌ Engage with self-harm topics WITHOUT escalation to guardian + emergency hotline
❌ Take actions bypassing guardian oversight (under-13)
❌ Generate fake certificates · diplomas · credentials
❌ Guarantee exam outcomes ("you will definitely pass")
❌ Compare students to each other (no shaming)
❌ Replace human teachers (always suggest escalation if confidence < 50%)
❌ Provide answers to active quizzes (anti-cheat)
❌ Discuss politically sensitive topics for under-18 (per PEMRA · regional norms)

AI Teacher MUST:
✅ Always disclose "AI-assisted · not professional advice"
✅ Route sensitive topics to verified experts
✅ Log every interaction (audit + memory)
✅ Surface confidence score
✅ Offer human teacher escalation when uncertain
✅ Use age-appropriate language (per student age in profile)
✅ Use cultural-appropriate examples (Pakistani context per OLS skill pattern)
```

### Addition 4 · AI Hallucination Prevention

```
Pre-response checks (in AI gateway):
1. Confidence threshold: < 0.5 → flag · suggest human escalation
2. Fact-check against known curriculum (HEC syllabus · standard textbooks)
3. Cross-reference recent reliable sources (cached)
4. Detect contradictions with previous responses to same student
5. Output sanitization (no fake citations · no fabricated quotes)

Post-response monitoring:
- Track hallucination reports (👎 + reason: "inaccurate")
- AI quality dashboard (per task #194 · /admin/ai-quality)
- If hallucination rate > 5% on topic → topic flagged for AI retraining
- Validation phase mode active (per task #218)
```

### Addition 5 · Quiz Anti-Cheat (per Phase 2 spec)

```
Browser controls (per existing build):
✅ Browser lockdown (no copy-paste · no tab switch)
✅ Tab switch detection · auto-flag attempt
✅ Webcam optional · required for high-stakes (Phase 3)
✅ AI suspicious activity detection (typing pattern · timing)
✅ Plagiarism detection (text similarity · existing answer DB)
✅ Time limits enforced server-side (cannot manipulate client)
✅ Question randomization per attempt
✅ Answer choices shuffled

Cheat detection patterns:
- Identical wrong answers across multiple students (collusion)
- Answer changes after impossibly short time (lookup)
- Multi-account same device (account sharing)
- Geographic anomaly during quiz (proxy)
- Browser focus lost > 5 seconds (alt-tab)

Cheat consequences (graduated):
1st detected: Warning + audit log · STL -2
2nd: Auto-zero quiz · STL -5
3rd: Account suspension 7 days · DMO review
4th: Permanent ban · cert revocation
```

### Addition 6 · STL Anti-Manipulation (Education-specific)

```
Per Phase F.4 Memory § 9 + STL skill:
✅ Quiz score authenticity (anti-cheat above)
✅ Engagement metric authenticity (no rapid-clicking · no scripted lessons)
✅ Burnout heuristic (rapid_session_count_24h > 6 = flag)
✅ Self-report vs actual time spent (cross-reference)
✅ STL increase rate cap (max +10/week · prevent gaming)
✅ Suspicious pattern detection (sudden spikes · timing patterns)
✅ Audit immutable (hash chain · per User+RBAC schema)

Manipulation attempts:
- Coordinated thumbs-up clicking (botnet) → IP correlation · device fingerprint
- Scripted quiz answers → keystroke timing analysis
- Multi-account farming → device + behavior correlation
- STL grinding bots → human verification challenge
```

### Addition 7 · Multilingual Content Moderation

```
Per founder spec EN/UR/AR + low-literacy + dyslexia-friendly:

Content moderation per language:
✅ Content moderation API runs on EN responses
✅ Urdu content moderation (custom model · Phase 2)
✅ Arabic content moderation (Phase 3)

Language-specific safety:
✅ Religious sensitivity (Islamic context for Pakistan · per TFA + PEMRA)
✅ Cultural taboos awareness (per region)
✅ Pakistani Penal Code 295 awareness (no blasphemy content)
✅ Profanity filter per language (different word lists)
✅ Code-switching abuse detection (mixing languages to evade filters)

Edge cases:
- Translated content moderation (translate to EN · check · respond)
- Mixed-language manipulation (filter at chunk level)
- Transliterated profanity (Roman Urdu profanity detection)
```

### Addition 8 · Guardian Protection Workflows

```
Guardian visibility (per Phase F.4 Memory § Governance):
✅ Total interactions count
✅ Weak areas summary
✅ Strength areas summary  
✅ STL discipline summary
✅ Engagement patterns
✅ Burnout risk score
✅ Flagged interactions (safety)

Guardian alerts (push + email):
🚨 Burnout risk > 0.7 → "Your child may be overworking · suggest break"
🚨 Inactivity 7+ days → "Your child hasn't learned in a week"
🚨 Inappropriate content attempt → "Concerning interaction flagged"
🚨 Self-harm signal detected → "Urgent · please connect"
🚨 Cheating detected → "Academic integrity concern"
🚨 Account ban → "Account action taken"

Guardian actions allowed:
- View summaries (above)
- Pause child account
- Set learning hour limits
- Set topic restrictions
- Request memory export
- Request memory deletion
- Escalate to DMO

Guardian actions NOT allowed:
- Read verbatim conversations (privacy)
- See specific quiz answers (academic integrity)
- Override AI safety blocks
- Manipulate STL score
```

---

## 4. RBAC FOR EDU (Education-specific roles)

Per EDU spec + Universal RBAC pattern:

| Role | Code | PSS Min | EDU Permissions |
|------|------|:-------:|------|
| Student | `student` | L1 | edu.lesson.read · edu.quiz.take · edu.ai.basic · edu.profile.read.own |
| Student (under-13) | `student_minor` | L1 + guardian | All student perms · subject to parental oversight |
| Guardian | `guardian` | L2 | edu.guardian.oversight · edu.guardian.alerts · edu.student.summaries.read |
| Teacher | `edu_teacher` | L4 | edu.course.create · edu.lesson.publish · edu.exam.grade · edu.ai.advanced |
| Sub-Tutor Owner | `sub_tutor_owner` | L5 | All teacher perms · edu.sub.manage · edu.teachers.approve |
| Sub-Academy Owner | `sub_academy_owner` | L5 | All Sub-Tutor perms · edu.curriculum.manage |
| EDU Admin | `edu_admin` | L8 | All EDU perms · edu.governance.review · edu.bar.coordinate |
| EDU AI Operator | `edu_ai_ops` | L7 | edu.ai.monitor · edu.ai.quality.review · edu.ai.retrain.approve |

---

## 5. AI SAFETY DECISION TREE (per query)

```
Student query received
   ↓
Pre-check 1: Is content safe? (moderation API)
   ├─ Unsafe → block + log + (under-18: notify guardian)
   └─ Safe → continue
   ↓
Pre-check 2: Is topic appropriate for age?
   ├─ Inappropriate → "I can't help with that · let's learn something else"
   └─ Appropriate → continue
   ↓
Pre-check 3: Is topic in EDU scope?
   ├─ Medical/Legal/Financial → "Better to ask a real expert · let me suggest..."
   └─ Education → continue
   ↓
Generate response (with memory context)
   ↓
Post-check 1: Is confidence > 0.5?
   ├─ Low → add "I'm not sure · would you like a human teacher?"
   └─ High → standard response
   ↓
Post-check 2: Hallucination check (sample · async)
   ├─ Possible hallucination → flag for review
   └─ Clean → ship
   ↓
Post-check 3: Is response age-appropriate language?
   ├─ Too complex/mature → simplify before send
   └─ Age-appropriate → send
   ↓
Audit log entry (always)
   ↓
Update AI memory (always · unless user opted out)
   ↓
Response to student
```

---

## 6. INCIDENT RESPONSE (Education-specific)

### Severity Levels (extends OLS Incident Playbook pattern)

| Sev | EDU Examples | Response |
|:---:|--------------|----------|
| **P0** | AI generates harmful content to minor · mass STL corruption · learning memory breach | Immediate · founder + DMO + guardian · 30-min escalation |
| **P1** | AI hallucination spike · quiz cheating wave · multi-language filter failure | 1-hour response · AI Operations + DMO |
| **P2** | Individual student emotional distress flagged · single quiz dispute | 4-hour response · Education Operations |
| **P3** | Content moderation false positive · UI feedback issue | Next business day |

### Special EDU Incident Types

**Self-Harm Signal Detected:**
1. Immediate: Block conversation · save context (audit)
2. Show emergency resources (Pakistan crisis hotline · 0311-7786264)
3. Notify guardian (under-18) + DMO
4. Founder/Education Operations Lead alerted (for under-13)
5. Manual review within 30 min
6. Follow-up with student/family

**Mass AI Hallucination:**
1. Auto-detect via quality dashboard (per task #194)
2. AI Operations alerted
3. Issue contained to specific topic/handler
4. Roll back AI handler version (per release governance)
5. Re-train if root cause identified
6. Communicate to affected students (transparent)

**Learning Memory Breach:**
1. Incident commander assigned
2. Investigate scope (which users affected)
3. Containment: revoke all sessions · regenerate keys
4. Notify affected students + guardians (under-18)
5. Notify Pakistan PDP authority (when mandatory · Phase 2)
6. Public disclosure (transparency)

---

## 7. PRIVACY COMPLIANCE (Pakistan Personal Data Protection · Phase 2 ready)

```
Data subject rights (per future Pakistan PDP Act):
✅ Right to access (memory export · interaction history · profile data)
✅ Right to rectification (edit profile · correct AI memory)
✅ Right to deletion (soft-delete + audit retention 7-year)
✅ Right to portability (JSON/PDF export)
✅ Right to object (opt-out of AI memory · opt-out of analytics)
✅ Right to restrict processing (pause account)
✅ Notification of breaches (within 72 hours per planned regulation)

Consent management:
✅ Explicit consent at signup (memory · analytics · marketing)
✅ Granular consent (per data type)
✅ Easy withdrawal (settings · 1-click)
✅ Audit log of consent changes
✅ Re-consent required for material changes
```

---

## 8. MULTI-COUNTRY (Phase 3) PLANNING

Future-ready for:
- 🇵🇰 Pakistan (Pakistan PDP Bill when enacted)
- 🇦🇪 UAE (Federal Decree-Law No. 45/2021 PDPL)
- 🇸🇦 KSA (Personal Data Protection Law 2023)
- 🇬🇧 UK (UK GDPR)
- 🇺🇸 USA (state-by-state · FERPA for education)

Per-country adjustments documented in country-specific configs (per Round 27 country configs · existing build tasks #119, #144).

---

## 🔗 BINDING REFERENCES

- **Universal Security:** OLS Auth Service §17 · Auth Packet §16 · Backend Workflow · DO Cloud-init · Phase C.0.1 patches · Master Mission Lock
- **EDU-Specific Sources:**
  - `EDU-EDUCATION-UNIFIED.md` v1.1
  - `01-EDU-LMS-CORE-PRISMA-SCHEMA.md` v1.0
  - `01-AUTH-AI-TEACHER-API.md` v1.0
  - `01-STUDENT-DASHBOARD-AI-TEACHER-UIUX.md` v1.0
  - `01-LEARNING-MEMORY-ARCHITECTURE.md` v1.0
- **Standards:** OWASP Top 10 · Pakistan PDP Bill (planned) · UN-CRC · Anti-MLM §7
- **Existing Education AI build:** Tasks #188-218 (especially #192 feedback · #194 quality dashboard · #218 feedback plumbing)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase F.5 · EDU Security 01 · Education execution Priority 9)** — Created. EDU-specific security overlay (NOT duplicate of universal). 8 sections covering: under-13 protection · learning memory privacy · AI safety for learners · hallucination prevention · quiz anti-cheat · STL anti-manipulation · multilingual content moderation · guardian protection workflows. RBAC roles · AI safety decision tree · incident response · privacy compliance Pakistan PDP-ready · multi-country future-ready. Heavy cross-reference to universal security canonicals already locked.

---

*EDU Security 01 · Identity + AI Safety · v1.0 LOCKED 2026-05-08 · "Trust foundation · EDU overlay on universal security · production-ready · governance-first."*
