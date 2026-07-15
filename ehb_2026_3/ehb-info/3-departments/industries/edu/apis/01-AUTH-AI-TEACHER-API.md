# EDU API 01 · Auth + AI Teacher API Contracts · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase F.2 · Education execution Priority 2 · API Module 1 of 24)
> **Order:** Foundation API · auth + core AI Teacher (heart of platform)
> **Format:** OpenAPI 3.0 · production-ready
> **Audience:** Backend Dev (Phase 2 · post-pilot KPI gate)
> **Founder rule:** "THE AI TEACHER API IS THE HEART OF THE PLATFORM"

---

## 1. SCOPE

This canonical defines Phase 2 Education APIs · 2 modules · ~14 endpoints:

### Module 1.A · Auth APIs (4 endpoints)
Education-specific extensions on top of universal Auth (OLS pattern). Reuses MES v1.2 generic auth + adds:
1. POST /api/v1/edu/auth/student-signup (extends signup with student-specific)
2. POST /api/v1/edu/auth/teacher-apply (similar to lawyer Bar verify pattern)
3. POST /api/v1/edu/auth/guardian-link (parent-child linkage · NEW for EDU)
4. GET /api/v1/edu/auth/student-profile (extended profile · learning preferences)

### Module 1.B · AI Teacher APIs (10 endpoints) · CORE DIFFERENTIATOR
1. POST /api/v1/edu/ai/ask (general Q&A)
2. POST /api/v1/edu/ai/explain (topic deep-dive)
3. POST /api/v1/edu/ai/summarize (lesson summary)
4. POST /api/v1/edu/ai/eli5 (Explain Like I'm 5)
5. POST /api/v1/edu/ai/crash-course (2-min compressed)
6. POST /api/v1/edu/ai/quiz-generate (auto-quiz from content)
7. POST /api/v1/edu/ai/evaluate (grade descriptive answer)
8. POST /api/v1/edu/ai/weak-areas (analyze student weaknesses)
9. POST /api/v1/edu/ai/recommend (personalized next lessons)
10. POST /api/v1/edu/ai/feedback (👍/👎 micro-feedback · per existing build)

---

## 2. OPENAPI 3.0 SPECIFICATION

```yaml
openapi: 3.0.3

info:
  title: EHB EDU · Auth + AI Teacher API
  version: 1.0.0
  description: |
    Education API · Phase 2 · extends EHB MES v1.2 generic auth with
    student/teacher/guardian-specific flows · AI Teacher core APIs
    (heart of platform) · multilingual EN/UR/AR · STL-aware · governance-safe.
  contact:
    name: EHB Technologies
    email: ehb.rafi.mr@gmail.com

servers:
  - url: https://api.ehb-tech.com/api/v1
    description: Production
  - url: https://staging-api.ehb-tech.com/api/v1
    description: Staging

components:
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT

  schemas:
    # ========================================================
    # SHARED ENVELOPES (per Backend Dev Workflow standards)
    # ========================================================
    SuccessEnvelope:
      type: object
      required: [ok, data]
      properties:
        ok: { type: boolean, enum: [true] }
        data: { type: object }
        meta: { $ref: '#/components/schemas/ResponseMeta' }

    ErrorEnvelope:
      type: object
      required: [ok, error]
      properties:
        ok: { type: boolean, enum: [false] }
        error: { $ref: '#/components/schemas/ApiError' }

    ApiError:
      type: object
      required: [code, message]
      properties:
        code:
          type: string
          enum:
            # Auth errors (extend OLS Auth · same set + EDU-specific)
            - AUTH_INVALID_CREDENTIALS
            - AUTH_OTP_INVALID
            - AUTH_PSS_LEVEL_INSUFFICIENT
            - AUTH_RATE_LIMITED
            # EDU-specific
            - EDU_GUARDIAN_LINK_INVALID
            - EDU_STUDENT_AGE_RESTRICTED   # Under-13 needs guardian
            - EDU_TEACHER_VERIFY_FAILED
            - EDU_HEC_EQUIVALENCE_PENDING
            # AI errors
            - AI_QUOTA_EXCEEDED              # Free tier 3/day limit
            - AI_GOVERNANCE_BLOCK            # AI refused unsafe content
            - AI_HALLUCINATION_DETECTED
            - AI_LANGUAGE_UNSUPPORTED
            - AI_CONFIDENCE_TOO_LOW
            - AI_ESCALATION_REQUIRED
            - VALIDATION_ERROR
            - GOVERNANCE_BLOCK
            - SERVER_ERROR
        message: { type: string }
        message_ur: { type: string }
        request_id: { type: string, format: uuid }

    ResponseMeta:
      type: object
      properties:
        request_id: { type: string, format: uuid }
        timestamp: { type: string, format: date-time }
        ai_quota_remaining: { type: integer, description: "Daily AI requests left (L0=3·L1+=unlimited)" }

    # ========================================================
    # AUTH SCHEMAS (EDU-specific extensions)
    # ========================================================
    StudentSignupRequest:
      type: object
      required: [phone_number, password, full_name, language, age, grade_level]
      properties:
        phone_number:
          type: string
          pattern: '^\+92\d{10}$'
        email: { type: string, format: email }
        password: { type: string, minLength: 12 }
        full_name: { type: string }
        language: { type: string, enum: [en, ur] }
        age: { type: integer, minimum: 5, maximum: 99 }
        grade_level:
          type: string
          enum: [primary, middle, secondary, intermediate, undergrad, postgrad, professional]
        guardian_phone:
          type: string
          description: REQUIRED if age < 13 (per EDU governance)
        learning_preferences:
          type: object
          properties:
            preferred_subjects:
              type: array
              items: { type: string }
            learning_style:
              type: string
              enum: [visual, auditory, reading, kinesthetic, mixed]
            availability_hours:
              type: array
              items: { type: integer, minimum: 0, maximum: 23 }

    TeacherApplyRequest:
      type: object
      required: [user_id, qualification, subjects, hec_status]
      properties:
        qualification:
          type: object
          properties:
            highest_degree:
              type: string
              enum: [matric, intermediate, bachelor, master, mphil, phd]
            university: { type: string }
            year_completed: { type: integer }
            specialization: { type: string }
        hec_status:
          type: string
          enum: [pakistan_recognized, hec_equivalent, hec_pending, none]
        subjects:
          type: array
          items: { type: string }
          minItems: 1
          maxItems: 10
        teaching_experience_years: { type: integer, minimum: 0 }
        sample_video_url:
          type: string
          description: 10-min teaching sample (per CRB skill)
        sub_academy_id:
          type: string
          format: uuid
          description: Optional · for Sub-Academy employed teachers

    GuardianLinkRequest:
      type: object
      required: [student_user_id, guardian_phone, relationship]
      properties:
        student_user_id: { type: string, format: uuid }
        guardian_phone: { type: string }
        guardian_email: { type: string, format: email }
        guardian_full_name: { type: string }
        relationship:
          type: string
          enum: [parent, legal_guardian, sibling, other_family]

    StudentProfileResponse:
      type: object
      properties:
        user_id: { type: string, format: uuid }
        full_name: { type: string }
        age: { type: integer }
        grade_level: { type: string }
        guardian_id: { type: string, format: uuid, nullable: true }
        learning_preferences: { type: object }
        # Education-specific stats
        active_enrollments: { type: integer }
        completed_courses: { type: integer }
        certificates_earned: { type: integer }
        weak_topics:
          type: array
          items: { type: string }
        strength_topics:
          type: array
          items: { type: string }
        ai_recommended_topics:
          type: array
          items: { type: string }
        # STL
        stl_score: { type: integer, minimum: 0, maximum: 100 }
        stl_level: { type: string }
        # AI memory summary
        total_ai_interactions: { type: integer }
        last_interaction_at: { type: string, format: date-time, nullable: true }

    # ========================================================
    # AI TEACHER SCHEMAS (CORE)
    # ========================================================
    AiAskRequest:
      type: object
      required: [query, language]
      properties:
        query:
          type: string
          minLength: 1
          maxLength: 2000
          example: "What is photosynthesis?"
        language:
          type: string
          enum: [en, ur, ar]
        course_id:
          type: string
          format: uuid
          description: Optional · context AI to specific course
        lesson_id:
          type: string
          format: uuid
          description: Optional · context AI to specific lesson
        include_memory:
          type: boolean
          default: true
          description: Include student's past learning context
        response_format:
          type: string
          enum: [text, structured, voice]
          default: structured

    AiExplainRequest:
      type: object
      required: [topic, language]
      properties:
        topic: { type: string, maxLength: 500 }
        language: { type: string, enum: [en, ur, ar] }
        depth:
          type: string
          enum: [brief, standard, detailed]
          default: standard
        prerequisites_check:
          type: boolean
          default: true
          description: AI checks if student has prerequisite knowledge first
        include_examples:
          type: boolean
          default: true
        include_diagrams:
          type: boolean
          default: false
          description: Phase 3 · ASCII/SVG diagrams

    AiSummarizeRequest:
      type: object
      required: [content_type]
      properties:
        content_type:
          type: string
          enum: [lesson, course, document, conversation]
        content_id:
          type: string
          format: uuid
        custom_text:
          type: string
          maxLength: 10000
          description: Required if content_type=document AND no content_id
        summary_length:
          type: string
          enum: [short, medium, long]
          default: medium
        language:
          type: string
          enum: [en, ur, ar]

    AiEli5Request:
      type: object
      required: [topic]
      properties:
        topic: { type: string }
        target_age:
          type: integer
          minimum: 5
          maximum: 18
          default: 5
        language: { type: string, enum: [en, ur, ar] }
        use_analogies:
          type: boolean
          default: true

    AiCrashCourseRequest:
      type: object
      required: [topic]
      properties:
        topic: { type: string }
        target_minutes:
          type: integer
          enum: [2, 5, 10]
          default: 2
          description: Per existing Education AI build (2-min crash · ELI5)
        language: { type: string, enum: [en, ur, ar] }

    AiQuizGenerateRequest:
      type: object
      required: [topic, num_questions]
      properties:
        topic: { type: string }
        num_questions:
          type: integer
          minimum: 5
          maximum: 50
          default: 10
        difficulty:
          type: string
          enum: [easy, medium, hard, adaptive]
          default: adaptive
          description: adaptive = AI uses student's history
        question_types:
          type: array
          items:
            type: string
            enum: [mcq, true_false, short_answer, descriptive]
          default: [mcq]
        language: { type: string, enum: [en, ur, ar] }

    AiEvaluateRequest:
      type: object
      required: [question, student_answer, expected_concepts]
      properties:
        question: { type: string }
        student_answer:
          type: string
          minLength: 1
          maxLength: 5000
        expected_concepts:
          type: array
          items: { type: string }
          description: Key concepts expected in answer
        rubric:
          type: object
          description: Optional · marking rubric
        max_score: { type: integer, default: 10 }
        language: { type: string }

    AiWeakAreasRequest:
      type: object
      properties:
        course_id: { type: string, format: uuid, description: Optional }
        time_window_days:
          type: integer
          default: 30
          description: Analyze last N days of activity

    AiRecommendRequest:
      type: object
      properties:
        course_id: { type: string, format: uuid }
        recommendation_count:
          type: integer
          minimum: 3
          maximum: 20
          default: 5
        recommendation_types:
          type: array
          items:
            type: string
            enum: [next_lesson, weak_area_practice, related_topic, skill_progression]
          default: [next_lesson, weak_area_practice]

    AiFeedbackRequest:
      type: object
      required: [interaction_id, rating]
      properties:
        interaction_id: { type: string, format: uuid }
        rating:
          type: string
          enum: [thumbs_up, thumbs_down]
        feedback_text: { type: string, maxLength: 1000 }
        feedback_categories:
          type: array
          items:
            type: string
            enum: [too_complex, too_simple, inaccurate, off_topic, helpful, very_helpful]

    # ========================================================
    # AI RESPONSE SCHEMAS
    # ========================================================
    AiTeacherResponse:
      type: object
      properties:
        interaction_id:
          type: string
          format: uuid
          description: Save this for feedback API
        response_text: { type: string }
        response_text_ur: { type: string, nullable: true }
        confidence_score:
          type: number
          minimum: 0
          maximum: 1
          description: AI confidence (per existing Education AI build)
        suggested_next_actions:
          type: array
          items:
            type: object
            properties:
              action_type: { type: string, enum: [ask_followup, take_quiz, view_lesson, eli5_simpler] }
              label: { type: string }
              data: { type: object }
        memory_updated: { type: boolean }
        weak_topics_detected:
          type: array
          items: { type: string }
        time_to_respond_ms: { type: integer }
        ai_model_used: { type: string, example: "gpt-4o-mini" }

    AiQuizResponse:
      type: object
      properties:
        quiz_id: { type: string, format: uuid }
        questions:
          type: array
          items:
            type: object
            properties:
              question_id: { type: string, format: uuid }
              question_text: { type: string }
              question_type: { type: string }
              options:
                type: array
                items: { type: string }
              difficulty: { type: string }

    AiEvaluationResponse:
      type: object
      properties:
        score: { type: integer, minimum: 0 }
        max_score: { type: integer }
        score_percent: { type: number }
        strengths:
          type: array
          items: { type: string }
        improvements:
          type: array
          items: { type: string }
        missed_concepts:
          type: array
          items: { type: string }
        feedback_text: { type: string }
        rubric_breakdown:
          type: object

# ============================================================
# PATHS · 14 endpoints
# ============================================================
paths:

  # ========== AUTH MODULE (4 endpoints) ==========

  /edu/auth/student-signup:
    post:
      tags: [EDU Auth]
      summary: Student-specific signup with learning preferences
      description: |
        Extends universal /auth/signup with EDU-specific data.
        Under-13 students MUST have guardian_phone.
        Auto-creates AI memory baseline.
        Audit: edu_student_signup logged.
      operationId: studentSignup
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/StudentSignupRequest' }
      responses:
        '201':
          description: Student created · OTP sent
        '400':
          description: Validation error (e.g. age <13 without guardian)
        '409':
          description: Duplicate phone

  /edu/auth/teacher-apply:
    post:
      tags: [EDU Auth, EDU Teacher]
      summary: Submit teacher application with HEC equivalence check
      description: |
        Lawyer-equivalent flow · adapted for teachers.
        Triggers CRB exam (pedagogy) + HEC equivalence verification.
        PSS L4 + STL ≥ 50 required.
        Audit: edu_teacher_application_submitted logged.
      operationId: teacherApply
      security: [{ BearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/TeacherApplyRequest' }
      responses:
        '200':
          description: Application initiated
        '403':
          description: PSS L4+ required
        '409':
          description: Already applied

  /edu/auth/guardian-link:
    post:
      tags: [EDU Auth]
      summary: Link guardian to under-13 student
      description: |
        EDU-specific · required for students under 13.
        Sends OTP to guardian phone for confirmation.
        Guardian gets oversight access (per Education governance).
      operationId: guardianLink
      security: [{ BearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/GuardianLinkRequest' }
      responses:
        '200':
          description: Guardian OTP sent
        '400':
          description: Invalid relationship · age mismatch

  /edu/auth/student-profile:
    get:
      tags: [EDU Auth]
      summary: Extended student profile with learning analytics
      description: Cached 60s · includes weak topics · STL · AI memory summary
      operationId: getStudentProfile
      security: [{ BearerAuth: [] }]
      responses:
        '200':
          description: Student profile
          content:
            application/json:
              schema:
                allOf:
                  - $ref: '#/components/schemas/SuccessEnvelope'
                  - type: object
                    properties:
                      data: { $ref: '#/components/schemas/StudentProfileResponse' }

  # ========== AI TEACHER MODULE (10 endpoints · CORE) ==========

  /edu/ai/ask:
    post:
      tags: [EDU AI Teacher]
      summary: Ask AI Teacher (general Q&A)
      description: |
        CORE endpoint · used most heavily.
        Quotas: L0 free=3/day · L1+=unlimited.
        Always uses centralized AI Core (per AI Ocean concept).
        Streams response via SSE for chat-like UX.
        Audit: ai_session_started + ai_session_ended logged.
      operationId: aiAsk
      security: [{ BearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AiAskRequest' }
      responses:
        '200':
          description: AI response
          content:
            application/json:
              schema:
                allOf:
                  - $ref: '#/components/schemas/SuccessEnvelope'
                  - type: object
                    properties:
                      data: { $ref: '#/components/schemas/AiTeacherResponse' }
            text/event-stream:
              description: SSE for streaming response
        '402':
          description: AI_QUOTA_EXCEEDED · upgrade to L1+
        '403':
          description: AI_GOVERNANCE_BLOCK · query unsafe

  /edu/ai/explain:
    post:
      tags: [EDU AI Teacher]
      summary: Explain topic in depth
      operationId: aiExplain
      security: [{ BearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AiExplainRequest' }
      responses:
        '200':
          description: Explanation
          content:
            application/json:
              schema:
                allOf:
                  - $ref: '#/components/schemas/SuccessEnvelope'
                  - type: object
                    properties:
                      data: { $ref: '#/components/schemas/AiTeacherResponse' }

  /edu/ai/summarize:
    post:
      tags: [EDU AI Teacher]
      summary: Summarize lesson · course · document · or past conversation
      description: |
        Per existing Education AI build (task #190).
        Uses 7-mode summarization (book/chapter/topic/lesson/conversation/document/note).
      operationId: aiSummarize
      security: [{ BearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AiSummarizeRequest' }
      responses:
        '200':
          description: Summary
          content:
            application/json:
              schema:
                allOf:
                  - $ref: '#/components/schemas/SuccessEnvelope'
                  - type: object
                    properties:
                      data: { $ref: '#/components/schemas/AiTeacherResponse' }

  /edu/ai/eli5:
    post:
      tags: [EDU AI Teacher]
      summary: Explain Like I'm 5 (per existing build · task #191)
      description: |
        Simplified explanation with analogies.
        Adjusts depth based on target_age (5-18).
        Uses bilingual analogies (Pakistani context).
      operationId: aiEli5
      security: [{ BearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AiEli5Request' }
      responses:
        '200':
          description: ELI5 response
          content:
            application/json:
              schema:
                allOf:
                  - $ref: '#/components/schemas/SuccessEnvelope'
                  - type: object
                    properties:
                      data: { $ref: '#/components/schemas/AiTeacherResponse' }

  /edu/ai/crash-course:
    post:
      tags: [EDU AI Teacher]
      summary: 2-min crash course (per existing build · task #191)
      description: Compressed topic in 2/5/10 min · structured for quick learning
      operationId: aiCrashCourse
      security: [{ BearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AiCrashCourseRequest' }
      responses:
        '200':
          description: Crash course
          content:
            application/json:
              schema:
                allOf:
                  - $ref: '#/components/schemas/SuccessEnvelope'
                  - type: object
                    properties:
                      data: { $ref: '#/components/schemas/AiTeacherResponse' }

  /edu/ai/quiz-generate:
    post:
      tags: [EDU AI Teacher, EDU Quiz]
      summary: AI generates quiz from topic
      description: |
        Adaptive difficulty uses student's learning history (AI memory).
        Generates MCQ · true/false · short answer · descriptive types.
        Each question linked to source content for explanation.
      operationId: aiQuizGenerate
      security: [{ BearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AiQuizGenerateRequest' }
      responses:
        '200':
          description: Generated quiz
          content:
            application/json:
              schema:
                allOf:
                  - $ref: '#/components/schemas/SuccessEnvelope'
                  - type: object
                    properties:
                      data: { $ref: '#/components/schemas/AiQuizResponse' }

  /edu/ai/evaluate:
    post:
      tags: [EDU AI Teacher, EDU Quiz]
      summary: AI evaluates descriptive answer
      description: |
        Compares student answer against expected concepts + rubric.
        Returns score · strengths · improvements · missed concepts.
        Confidence score · if low → human teacher review queue.
      operationId: aiEvaluate
      security: [{ BearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AiEvaluateRequest' }
      responses:
        '200':
          description: Evaluation
          content:
            application/json:
              schema:
                allOf:
                  - $ref: '#/components/schemas/SuccessEnvelope'
                  - type: object
                    properties:
                      data: { $ref: '#/components/schemas/AiEvaluationResponse' }

  /edu/ai/weak-areas:
    post:
      tags: [EDU AI Teacher]
      summary: Analyze student weak areas from AI memory
      description: Returns top 5 weakness topics + improvement plan
      operationId: aiWeakAreas
      security: [{ BearerAuth: [] }]
      requestBody:
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AiWeakAreasRequest' }
      responses:
        '200':
          description: Weak areas analysis

  /edu/ai/recommend:
    post:
      tags: [EDU AI Teacher]
      summary: AI personalized recommendations
      description: Next lesson · weak area practice · related topic · skill progression
      operationId: aiRecommend
      security: [{ BearerAuth: [] }]
      requestBody:
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AiRecommendRequest' }
      responses:
        '200':
          description: Recommendations

  /edu/ai/feedback:
    post:
      tags: [EDU AI Teacher]
      summary: Submit micro-feedback on AI interaction (per existing build · task #218)
      description: |
        Validation phase mode active (≥30 votes · ≥5/handler · ≥2 handlers).
        Audit: ai_feedback_submitted.
        Updates AI quality dashboard (per /admin/ai-quality).
      operationId: aiFeedback
      security: [{ BearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AiFeedbackRequest' }
      responses:
        '200':
          description: Feedback recorded
```

---

## 3. RBAC PERMISSIONS PER ENDPOINT

| Endpoint | Permission | PSS Min | STL Min | Quota |
|----------|-----------|:-------:|:-------:|:-----:|
| POST /edu/auth/student-signup | (public) | 0 | 0 | 5/day per IP |
| POST /edu/auth/teacher-apply | edu.teacher.apply | 4 | 50 | 1/day per user |
| POST /edu/auth/guardian-link | edu.guardian.link | 1 | 0 | 3/hour per user |
| GET /edu/auth/student-profile | edu.student.read.own | 1 | 0 | 100/min |
| POST /edu/ai/ask | edu.ai.basic | 0 | 0 | L0=3/day · L1+=unlimited |
| POST /edu/ai/explain | edu.ai.basic | 0 | 0 | Same as ask |
| POST /edu/ai/summarize | edu.ai.basic | 0 | 0 | Same as ask |
| POST /edu/ai/eli5 | edu.ai.basic | 0 | 0 | Same as ask |
| POST /edu/ai/crash-course | edu.ai.basic | 0 | 0 | Same as ask |
| POST /edu/ai/quiz-generate | edu.ai.advanced | 1 | 0 | L1+=10/day · L4+=unlimited |
| POST /edu/ai/evaluate | edu.ai.advanced | 1 | 0 | L1+=20/day · L4+=unlimited |
| POST /edu/ai/weak-areas | edu.ai.analytics | 1 | 0 | L1+=5/day · L4+=unlimited |
| POST /edu/ai/recommend | edu.ai.basic | 0 | 0 | Same as ask |
| POST /edu/ai/feedback | edu.ai.feedback | 1 | 0 | unlimited |

---

## 4. STL VALIDATION + IMPACT

### STL Impact on AI Interactions

| Event | STL Impact |
|-------|:----------:|
| AI interaction success | 0 (neutral) |
| AI feedback 👍 | +0.5 (over time builds STL) |
| AI feedback 👎 (legitimate · not abuse) | 0 |
| AI quiz pass (adaptive) | +1 to +5 per quiz |
| AI quiz fail | 0 |
| Course completion | +5 |
| Cert earned | +3 |
| Inappropriate content reported | -10 + DMO review |
| AI abuse (prompt injection · etc.) | -20 + suspension |

### Quota by STL Level
- **L0:** 3 AI interactions/day (free tier · per CLAUDE.md hard rule)
- **L1-L3:** Unlimited basic AI · 10/day advanced
- **L4-L6:** Unlimited basic + advanced
- **L7+:** Premium AI features (deep tutoring · 1-on-1 AI mentor mode)

---

## 5. GOVERNANCE VALIDATION

### Pre-AI-Call Governance Checks
- ✅ Quota check (Redis sliding window · daily reset 00:00 PKT)
- ✅ Content safety scan (prompt injection detection · per OLS skill governance NOT rules adapted)
- ✅ Age-appropriate filter (under-13 → stricter content · guardian-visible)
- ✅ Language detection (refuse if request in unsupported language)
- ✅ STL gate (suspended/banned users blocked)
- ✅ Subject scope (student can't ask AI for medical/legal advice from EDU AI · routes elsewhere)

### Post-AI-Call Governance
- ✅ Confidence score < 0.5 → flag · suggest human teacher
- ✅ Hallucination detector (cross-reference with sources)
- ✅ Audit log entry (interaction_id · model · prompt hash · response hash · confidence)
- ✅ AI memory updated (Mongo · per existing build)
- ✅ Quality dashboard updated (per /admin/ai-quality)

### AI Governance NOT Rules (per OLS pattern adapted)
```
AI Teacher MUST NOT:
  ❌ Provide medical advice (route to HLT/WMS Phase 2)
  ❌ Provide legal advice (route to OLS Phase 2)
  ❌ Take actions that bypass guardian oversight (under-13)
  ❌ Generate inappropriate content (per content policy)
  ❌ Skip content safety review
  ❌ Generate fake certificates
  ❌ Guarantee exam outcomes
  ❌ Replace human teachers (always suggest human escalation if low confidence)
```

---

## 6. RATE LIMITS (per user · Redis sliding window)

| Endpoint | Per IP | Per User (L0) | Per User (L1+) |
|----------|:------:|:-------------:|:--------------:|
| /edu/auth/student-signup | 5/hour | — | — |
| /edu/auth/teacher-apply | 3/day | 1/day | 1/day |
| /edu/auth/guardian-link | 10/hour | 3/hour | 3/hour |
| /edu/ai/ask | 100/min | 3/day | unlimited |
| /edu/ai/explain | 100/min | 3/day | unlimited |
| /edu/ai/summarize | 100/min | 3/day | unlimited |
| /edu/ai/eli5 | 100/min | 3/day | unlimited |
| /edu/ai/crash-course | 100/min | 3/day | unlimited |
| /edu/ai/quiz-generate | 30/min | 1/day | 10/day (L1-L3) · unlimited (L4+) |
| /edu/ai/evaluate | 30/min | 1/day | 20/day (L1-L3) · unlimited |
| /edu/ai/weak-areas | 10/min | 0 | 5/day · unlimited (L4+) |
| /edu/ai/feedback | 60/min | unlimited | unlimited |

Standard rate limit headers: `X-RateLimit-Limit · X-RateLimit-Remaining · X-RateLimit-Reset`

---

## 7. AUDIT LOGGING

Every endpoint → `audit_logs` (per User+RBAC schema · same hash chain pattern as OLS)

Education-specific audit events:
- `edu_student_signup`
- `edu_teacher_application_submitted`
- `edu_teacher_hec_verified`
- `edu_teacher_hec_rejected`
- `edu_guardian_linked`
- `ai_session_started`
- `ai_session_ended`
- `ai_quota_exceeded`
- `ai_governance_blocked`
- `ai_hallucination_detected`
- `ai_feedback_submitted`
- `ai_low_confidence_escalated`

---

## 8. AI MEMORY INTEGRATION (per existing Education AI build)

### MongoDB collection: `edu_ai_memory`
```javascript
{
  _id: ObjectId,
  user_id: UUID,                           // Student
  course_id: UUID | null,
  
  conversation_history: [
    {
      interaction_id: UUID,
      timestamp: Date,
      api_endpoint: '/edu/ai/ask',
      query: '...',
      query_hash: 'sha256...',
      response: '...',
      confidence: 0.87,
      language: 'en',
      memory_used: true,
      feedback: 'thumbs_up' | null
    }
  ],
  
  ai_assessments: {
    learning_style_detected: 'visual',
    pace: 'medium',
    engagement_score: 78
  },
  
  weakness_areas: [
    { topic: 'algebra', confidence_drop: 0.3, last_failed_at: Date }
  ],
  
  strength_areas: [
    { topic: 'biology', mastery: 0.92, last_success_at: Date }
  ],
  
  ai_recommended_topics: [...],
  
  total_interactions: 247,
  last_interaction_at: Date,
  updated_at: Date
}
```

### Postgres reference table updated nightly
- `edu_ai_memory_ref` (per Phase F.1 schema)
- Denormalized stats (total interactions · weakness/strength topics)
- Used for fast queries on student dashboard

---

## 9. NOTIFICATIONS (per Round 16 lock · AWS SES + Local PK SMS)

| Event | Channels | Multilingual |
|-------|----------|:------------:|
| Student signup welcome | Email + SMS | EN/UR |
| Teacher application received | Email | EN/UR |
| Teacher HEC equivalence approved | Email + SMS | EN/UR |
| Teacher HEC equivalence rejected | Email | EN/UR |
| Guardian link OTP | SMS | EN/UR |
| Guardian linked successfully | Email | EN/UR |
| AI quota approaching limit (L0 user · 1 left) | In-app | EN/UR |
| AI quota exceeded · upgrade prompt | In-app + Email | EN/UR |
| Weekly learning summary | Email | EN/UR |
| AI recommendation digest | Email weekly | EN/UR |
| Quiz available · AI generated | In-app + Email | EN/UR |
| Course completion + cert ready | Email | EN/UR |

---

## 10. EDGE CASES

| Case | Handling |
|------|----------|
| Under-13 signup without guardian | 400 EDU_STUDENT_AGE_RESTRICTED · prompt guardian flow |
| Teacher with non-HEC degree | EDU_HEC_EQUIVALENCE_PENDING · manual review · 5-7 days |
| AI quota hit by L0 user | 402 + upgrade prompt + 1 free retry next day |
| AI confidence < 0.5 | 200 + suggested_next_actions includes "ask_human_teacher" |
| Language not supported | AI_LANGUAGE_UNSUPPORTED + suggest English fallback |
| Prompt injection detected | 403 AI_GOVERNANCE_BLOCK + audit log + STL -5 if repeat |
| Rate limit hit (legitimate user) | 429 + countdown to reset + suggest L1 upgrade |
| Mongo AI memory unavailable | Continue without memory · log warning · fallback to stateless |
| AI Core API down | 503 + queue request · retry · alert DevOps |
| Subject out of scope (medical/legal) | 200 + suggest "this is medical · please consult HLT/OLS Phase 2" |

---

## 11. SECURITY

### Authentication
- JWT (15-min access · 7-day refresh) · same as OLS Auth
- Token bound to user_id + device fingerprint

### Content Safety
- Prompt injection detector (regex + ML classifier)
- Output content moderator (no inappropriate content for under-18)
- Age-aware filtering

### Privacy
- Student PII encrypted at rest (CNIC · phone · address · DoB)
- Guardian relationships immutable once verified
- AI conversation history user-deletable (right to deletion · Phase 2)
- Under-13 conversations subject to additional governance

### Anti-Abuse
- Multi-account detection (PSS rule)
- Quota gaming prevention (device fingerprint + IP heuristics)
- Inappropriate content reports → DMO review

---

## 12. TESTING REQUIREMENTS

### Unit Tests
- Quota enforcement logic
- AI governance blocker
- Confidence threshold handling
- Memory integration

### Integration Tests
- Full signup → guardian link → first AI interaction flow
- Teacher apply → HEC verify → activated
- AI ask → memory update → followup retrieval

### E2E Tests (Playwright)
- Student signup + first AI Teacher session
- Quiz generation + take + AI evaluation flow
- Weak areas analysis + recommendation flow

### AI Quality Tests
- Hallucination test set (100 known-correct facts)
- Multilingual accuracy (50 EN + 50 UR test cases)
- ELI5 quality benchmark (age-appropriate analogies)

### Load Tests
- 1K concurrent students (k6)
- 100 AI requests/sec sustained
- AI Core latency p95 < 3s

---

## 13. PERFORMANCE TARGETS

| Operation | p95 |
|-----------|:---:|
| Student signup | < 500ms |
| Teacher apply | < 1s |
| AI ask (cached memory) | < 2s |
| AI ask (fresh) | < 3s |
| AI quiz generate (10 Q) | < 5s |
| AI evaluate (descriptive) | < 4s |
| AI weak areas analysis | < 3s |
| Student profile (cached) | < 100ms |

---

## 14. FRONTEND INTEGRATION GUIDE

### Token Management
- Same as OLS Auth (memory access · httpOnly refresh)

### AI Streaming
- Use SSE (Server-Sent Events) for real-time AI responses
- Frontend shows "AI thinking..." with typing indicator
- Per existing build (task #185 · voice AI + memory retention)

### Offline Mode (Phase 2)
- Cache last 5 AI conversations
- Queue ask requests when offline
- Sync when online

### Quota Display
- Show remaining AI requests (from `meta.ai_quota_remaining`)
- L0 user: persistent badge "X/3 today · upgrade?"
- L1+ user: hidden (unlimited)

### Multilingual UI
- User language preference from `users.language`
- AI response language matches user preference
- Fallback to English if AI doesn't support requested language

---

## 🔗 BINDING REFERENCES

- `EDU-EDUCATION-UNIFIED.md` v1.1 (Pillar #1 master)
- `01-EDU-LMS-CORE-PRISMA-SCHEMA.md` v1.0 (DB tables this references)
- `EHB-MASTER-MISSION-LOCK-V1.md` v1.0 (centralized AI Core · governance)
- `EHB-DEV-AI-MASTER-PLAN.md` (AI architecture)
- `EDUCATION-AI-QUALITY.md` (existing canonical · validation phase mode)
- `01-AUTH-API-SWAGGER-CONTRACTS.md` (OLS pattern reference)
- `01-BACKEND-DEVELOPMENT-WORKFLOW.md` (OLS workflow standards)
- 7 portable Claude skills

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase F.2 · EDU API Module 1 of 24 · Education execution Priority 2)** — Created. Auth (4 endpoints · student signup · teacher apply · guardian link · profile) + AI Teacher (10 endpoints · ask · explain · summarize · ELI5 · crash course · quiz generate · evaluate · weak areas · recommend · feedback) · ALL with: RBAC · STL · governance · rate limits · audit · multilingual EN/UR/AR · 14 error codes · AI memory MongoDB integration · validation phase mode · production-ready Backend Dev Phase 2 W1-W2.

---

*EDU API 01 · Auth + AI Teacher API Contracts · v1.0 LOCKED 2026-05-08 · "Heart of platform · 14 endpoints · production OpenAPI 3.0 · Backend implements + Frontend consumes."*
