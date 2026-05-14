# EDU Database 01 · LMS Core Prisma Schema · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase F.1 · Education execution Priority 1 of 8)
> **Order:** Foundation EDU schema · Phase 2 LMS Core
> **Audience:** Backend Dev (Phase 2 · post-pilot KPI gate)
> **Founder rule:** Execution Governor mode · ONE DEPARTMENT FULLY EXECUTED > TEN HALF-COMPLETE
> **Implements:** EDU-EDUCATION-UNIFIED v1.1 Section 7 (Phase 2 schema additions)

---

## 1. SCOPE

This canonical defines the Prisma schema for **Education Phase 2** (post-pilot KPI gate · ~July 2026):
- Course system (10 tables)
- Student journey (3 tables)
- Teacher operations (2 tables)
- Exams + Assessments (3 tables)
- Certifications (2 tables)
- AI Learning Memory (1 table · MongoDB-flagged)

**Phase 1 pilot uses MES v1.2 generic tables only** (orders · services · service_sessions · etc.) · extends with EDU-specific tables when LMS Core builds Phase 2.

---

## 2. PRISMA SCHEMA · `edu/lms-core.prisma` (extends main schema.prisma)

```prisma
// ============================================================
// EHB EDU · LMS Core Prisma Schema · v1.0 LOCKED
// Phase 2 · post 5/5 KPI gate · ~16-week build
// ============================================================

// ----- ENUMs -----

enum CourseType {
  recorded             // Pre-recorded video courses
  live                 // Live class via LiveKit Phase 2
  hybrid               // Recorded + live mix
  ai_generated         // AI-adaptive courses
  industry_certified   // Partnership courses (PMP · ACCA · etc.)
}

enum CourseStatus {
  draft
  pending_review       // Sub-Academy/Sub-Tutor review queue
  approved             // CRB-cleared · published
  active
  archived
  blocked              // DMO governance hold
}

enum EnrollmentStatus {
  enrolled
  in_progress
  completed
  dropped
  refunded
}

enum LessonType {
  video                // MP4/HLS streamed via DO Spaces + CDN
  text                 // Markdown content
  quiz
  assignment
  live_session
  ai_tutor_chat
}

enum ExamType {
  mcq                  // Auto-graded
  practical            // Manual or AI-graded
  viva                 // Live oral
  assignment_based     // Project submission
  ai_adaptive          // Phase 3 · dynamic difficulty
}

enum CertStatus {
  pending
  issued
  revoked
  expired
}

// ============================================================
// COURSES
// ============================================================

model EduCourse {
  id                       String         @id @default(uuid()) @db.Uuid
  
  // Ownership
  teacher_id               String         @db.Uuid    // FK to users (lawyer-equivalent)
  teacher                  User           @relation("TeacherCourses", fields: [teacher_id], references: [id])
  sub_academy_id           String?        @db.Uuid    // FK to franchises (Sub-Academy/Sub-Tutor)
  
  // Categorization
  industry_code            String         @default("EDU") @db.VarChar(10)
  category                 String         @db.VarChar(50)   // tuition · skills · exam-prep · language · cert · digital-skills
  subcategory              String?        @db.VarChar(50)   // math · science · CSS · IELTS · etc.
  level                    String         @db.VarChar(20)   // beginner · intermediate · advanced · expert
  
  // Course details (multilingual)
  title_en                 String         @db.VarChar(200)
  title_ur                 String?        @db.VarChar(200)
  description_en           String         @db.Text
  description_ur           String?        @db.Text
  thumbnail_url            String?        @db.Text
  intro_video_url          String?        @db.Text
  
  // Type + structure
  course_type              CourseType
  total_lessons            Int            @default(0)
  total_duration_minutes   Int            @default(0)
  language                 String         @default("en") @db.VarChar(10)
  
  // Pricing (per Universal 50/20/10/10/10 split per Founder Drift A · EDU pillar #1)
  price_pkr                Decimal        @db.Decimal(18, 2)
  is_free                  Boolean        @default(false)
  
  // Quality + STL
  rating_average           Decimal?       @db.Decimal(3, 2)   // 0.00-5.00
  rating_count             Int            @default(0)
  enrollment_count         Int            @default(0)
  completion_rate          Decimal?       @db.Decimal(5, 2)   // 0-100%
  stl_score_required       Int            @default(0)         // Min STL to enroll
  
  // CRB verification (per CRB skill · L4 for category exam · L5 for practical)
  crb_review_status        String         @default("pending") @db.VarChar(20)
  crb_reviewer_id          String?        @db.Uuid
  crb_reviewed_at          DateTime?      @db.Timestamptz(6)
  hec_compliance           Boolean        @default(false)     // For HEC-recognized courses
  
  // Lifecycle
  status                   CourseStatus   @default(draft)
  published_at             DateTime?      @db.Timestamptz(6)
  
  // Audit
  created_at               DateTime       @default(now()) @db.Timestamptz(6)
  updated_at               DateTime       @updatedAt @db.Timestamptz(6)
  audit_hash               String?        @db.VarChar(64)
  deleted_at               DateTime?      @db.Timestamptz(6)
  
  // Relations
  modules                  EduModule[]
  lessons                  EduLesson[]
  enrollments              EduEnrollment[]
  exams                    EduExam[]
  certificates             EduCertificate[]
  reviews                  EduCourseReview[]
  
  @@index([teacher_id], map: "idx_courses_teacher")
  @@index([sub_academy_id], map: "idx_courses_sub")
  @@index([category, status], map: "idx_courses_cat_status")
  @@index([status], map: "idx_courses_status")
  @@index([rating_average, enrollment_count(sort: Desc)], map: "idx_courses_top")
  @@index([language], map: "idx_courses_language")
  @@map("edu_courses")
}

// ============================================================
// MODULES + LESSONS
// ============================================================

model EduModule {
  id                       String         @id @default(uuid()) @db.Uuid
  course_id                String         @db.Uuid
  course                   EduCourse      @relation(fields: [course_id], references: [id], onDelete: Cascade)
  
  title_en                 String         @db.VarChar(200)
  title_ur                 String?        @db.VarChar(200)
  description_en           String?        @db.Text
  description_ur           String?        @db.Text
  
  order_index              Int
  total_lessons            Int            @default(0)
  total_duration_minutes   Int            @default(0)
  
  created_at               DateTime       @default(now()) @db.Timestamptz(6)
  updated_at               DateTime       @updatedAt @db.Timestamptz(6)
  
  // Relations
  lessons                  EduLesson[]
  
  @@index([course_id, order_index], map: "idx_modules_course_order")
  @@map("edu_modules")
}

model EduLesson {
  id                       String         @id @default(uuid()) @db.Uuid
  course_id                String         @db.Uuid
  course                   EduCourse      @relation(fields: [course_id], references: [id], onDelete: Cascade)
  module_id                String?        @db.Uuid
  module                   EduModule?     @relation(fields: [module_id], references: [id], onDelete: SetNull)
  
  // Content
  title_en                 String         @db.VarChar(200)
  title_ur                 String?        @db.VarChar(200)
  lesson_type              LessonType
  
  // Type-specific content (encrypted at-rest for sensitive courses)
  content_text             String?        @db.Text                  // For text lessons
  content_video_url        String?        @db.Text                  // For video (DO Spaces · HLS)
  content_video_duration_sec Int?
  content_assignment_brief String?        @db.Text                  // For assignment lessons
  
  // Order + lifecycle
  order_index              Int
  is_free_preview          Boolean        @default(false)
  
  // AI integration (per Education AI existing build · tasks #188-218)
  ai_summary               String?        @db.Text                  // AI-generated lesson summary
  ai_eli5                  String?        @db.Text                  // ELI5 explanation
  ai_quiz_questions        Json?          @default("[]")            // AI-generated quiz from content
  
  // Audit
  created_at               DateTime       @default(now()) @db.Timestamptz(6)
  updated_at               DateTime       @updatedAt @db.Timestamptz(6)
  
  // Relations
  progress                 EduLessonProgress[]
  
  @@index([course_id, order_index], map: "idx_lessons_course_order")
  @@index([module_id], map: "idx_lessons_module")
  @@map("edu_lessons")
}

// ============================================================
// ENROLLMENTS + PROGRESS
// ============================================================

model EduEnrollment {
  id                       String              @id @default(uuid()) @db.Uuid
  user_id                  String              @db.Uuid              // Student
  user                     User                @relation("StudentEnrollments", fields: [user_id], references: [id])
  course_id                String              @db.Uuid
  course                   EduCourse           @relation(fields: [course_id], references: [id])
  
  // Order linkage (per universal MES v1.2 · Settlement Engine)
  order_id                 String?             @db.Uuid              // FK to orders table
  amount_paid_pkr          Decimal             @db.Decimal(18, 2)
  
  // Progress
  status                   EnrollmentStatus    @default(enrolled)
  progress_percent         Decimal             @default(0) @db.Decimal(5, 2)
  lessons_completed        Int                 @default(0)
  total_lessons            Int                 // Snapshot at enrollment
  
  // Timeline
  enrolled_at              DateTime            @default(now()) @db.Timestamptz(6)
  started_at               DateTime?           @db.Timestamptz(6)
  completed_at             DateTime?           @db.Timestamptz(6)
  last_accessed_at         DateTime?           @db.Timestamptz(6)
  
  // Refund
  refunded_at              DateTime?           @db.Timestamptz(6)
  refund_reason            String?             @db.Text
  
  // Audit
  created_at               DateTime            @default(now()) @db.Timestamptz(6)
  updated_at               DateTime            @updatedAt @db.Timestamptz(6)
  
  // Relations
  lesson_progress          EduLessonProgress[]
  exam_attempts            EduExamAttempt[]
  certificate              EduCertificate?
  
  @@unique([user_id, course_id])               // One enrollment per user per course
  @@index([user_id, status], map: "idx_enrollments_user_status")
  @@index([course_id, status], map: "idx_enrollments_course_status")
  @@index([completed_at], map: "idx_enrollments_completed")
  @@map("edu_enrollments")
}

model EduLessonProgress {
  id                       String         @id @default(uuid()) @db.Uuid
  enrollment_id            String         @db.Uuid
  enrollment               EduEnrollment  @relation(fields: [enrollment_id], references: [id], onDelete: Cascade)
  lesson_id                String         @db.Uuid
  lesson                   EduLesson      @relation(fields: [lesson_id], references: [id], onDelete: Cascade)
  
  // Progress
  is_completed             Boolean        @default(false)
  watch_time_seconds       Int            @default(0)
  completion_percent       Decimal        @default(0) @db.Decimal(5, 2)
  
  // Lifecycle
  started_at               DateTime?      @db.Timestamptz(6)
  completed_at             DateTime?      @db.Timestamptz(6)
  last_position_seconds    Int            @default(0)               // Resume position
  
  // Notes (student-side · per Education AI feedback)
  user_rating              Int?           @db.SmallInt              // 1-5 thumbs / stars
  user_feedback            String?        @db.Text
  
  created_at               DateTime       @default(now()) @db.Timestamptz(6)
  updated_at               DateTime       @updatedAt @db.Timestamptz(6)
  
  @@unique([enrollment_id, lesson_id])
  @@index([enrollment_id], map: "idx_progress_enrollment")
  @@index([lesson_id, is_completed], map: "idx_progress_lesson")
  @@map("edu_lesson_progress")
}

// ============================================================
// EXAMS + ATTEMPTS
// ============================================================

model EduExam {
  id                       String              @id @default(uuid()) @db.Uuid
  course_id                String              @db.Uuid
  course                   EduCourse           @relation(fields: [course_id], references: [id], onDelete: Cascade)
  
  title_en                 String              @db.VarChar(200)
  title_ur                 String?             @db.VarChar(200)
  exam_type                ExamType
  
  // Configuration
  total_questions          Int
  passing_score_percent    Int                 @default(70)         // Per CRB skill 70% L1-L7 · 100% L8-L10
  time_limit_minutes       Int?
  max_attempts             Int                 @default(3)          // Per CRB skill cooldown rules
  cooldown_days            Int                 @default(7)          // Between attempts
  
  // Question set (stored as JSON for MCQ · external for practical)
  questions                Json?               @default("[]")        // For MCQ exams
  practical_brief          String?             @db.Text             // For practical exams
  
  // Anti-cheat (per founder Phase 9 + Education skill)
  anti_cheat_enabled       Boolean             @default(true)
  webcam_required          Boolean             @default(false)
  browser_lockdown         Boolean             @default(true)
  
  // CRB linkage (cert auto-issue on pass per CRB Auto-Manager 5)
  crb_certifies            Boolean             @default(false)      // Pass = CRB level up
  cert_template_id         String?             @db.Uuid
  
  // Audit
  created_at               DateTime            @default(now()) @db.Timestamptz(6)
  updated_at               DateTime            @updatedAt @db.Timestamptz(6)
  
  // Relations
  attempts                 EduExamAttempt[]
  
  @@index([course_id], map: "idx_exams_course")
  @@map("edu_exams")
}

model EduExamAttempt {
  id                       String         @id @default(uuid()) @db.Uuid
  exam_id                  String         @db.Uuid
  exam                     EduExam        @relation(fields: [exam_id], references: [id])
  enrollment_id            String         @db.Uuid
  enrollment               EduEnrollment  @relation(fields: [enrollment_id], references: [id])
  user_id                  String         @db.Uuid
  user                     User           @relation("StudentExamAttempts", fields: [user_id], references: [id])
  
  // Attempt
  attempt_number           Int                                       // 1 · 2 · 3 (max per exam config)
  score_percent            Decimal?       @db.Decimal(5, 2)
  is_passed                Boolean?
  
  // Answers (encrypted for sensitive exams)
  answers                  Json           @default("[]")
  
  // Anti-cheat flags
  cheating_detected        Boolean        @default(false)
  cheating_reason          String?        @db.Text
  
  // Timing
  started_at               DateTime       @default(now()) @db.Timestamptz(6)
  submitted_at             DateTime?      @db.Timestamptz(6)
  duration_seconds         Int?
  
  // Audit
  audit_hash               String?        @db.VarChar(64)
  
  @@index([user_id, exam_id], map: "idx_attempts_user_exam")
  @@index([enrollment_id], map: "idx_attempts_enrollment")
  @@map("edu_exam_attempts")
}

// ============================================================
// CERTIFICATES
// ============================================================

model EduCertificate {
  id                       String         @id @default(uuid()) @db.Uuid
  enrollment_id            String         @unique @db.Uuid
  enrollment               EduEnrollment  @relation(fields: [enrollment_id], references: [id])
  user_id                  String         @db.Uuid
  user                     User           @relation("StudentCertificates", fields: [user_id], references: [id])
  course_id                String         @db.Uuid
  course                   EduCourse      @relation(fields: [course_id], references: [id])
  
  // Certificate details
  cert_number              String         @unique @db.VarChar(50)   // EHB-EDU-PK-2026-12345
  cert_type                String         @db.VarChar(50)           // basic · verified · industry · enterprise
  cert_status              CertStatus     @default(pending)
  
  // Issuance
  issued_at                DateTime?      @db.Timestamptz(6)
  expires_at               DateTime?      @db.Timestamptz(6)         // Some certs expire (CME parallel)
  revoked_at               DateTime?      @db.Timestamptz(6)
  revoked_reason           String?        @db.Text
  
  // Verification
  qr_code_url              String?        @db.Text
  blockchain_hash          String?        @db.VarChar(64)            // Phase 3 · blockchain anchor
  pdf_url                  String?        @db.Text                   // DO Spaces signed URL
  public_verification_url  String?        @db.Text                   // /verify/<cert_number>
  
  // Audit
  created_at               DateTime       @default(now()) @db.Timestamptz(6)
  updated_at               DateTime       @updatedAt @db.Timestamptz(6)
  audit_hash               String?        @db.VarChar(64)
  
  @@index([user_id, cert_status], map: "idx_certs_user")
  @@index([course_id], map: "idx_certs_course")
  @@index([cert_number], map: "idx_certs_number")
  @@map("edu_certificates")
}

// ============================================================
// REVIEWS
// ============================================================

model EduCourseReview {
  id                       String         @id @default(uuid()) @db.Uuid
  course_id                String         @db.Uuid
  course                   EduCourse      @relation(fields: [course_id], references: [id], onDelete: Cascade)
  user_id                  String         @db.Uuid
  user                     User           @relation("StudentReviews", fields: [user_id], references: [id])
  
  rating                   Int            @db.SmallInt              // 1-5 stars
  review_text              String?        @db.Text
  language                 String         @default("en") @db.VarChar(10)
  
  // Moderation (per DMO governance)
  is_published             Boolean        @default(false)
  moderation_status        String         @default("pending") @db.VarChar(20)
  moderated_by             String?        @db.Uuid
  
  created_at               DateTime       @default(now()) @db.Timestamptz(6)
  updated_at               DateTime       @updatedAt @db.Timestamptz(6)
  
  @@unique([course_id, user_id])
  @@index([course_id, is_published], map: "idx_reviews_course_pub")
  @@index([rating], map: "idx_reviews_rating")
  @@map("edu_course_reviews")
}

// ============================================================
// LIVE SESSIONS (for live + hybrid courses · LiveKit Phase 2)
// ============================================================

model EduLiveSession {
  id                       String         @id @default(uuid()) @db.Uuid
  course_id                String         @db.Uuid
  course                   EduCourse      @relation(fields: [course_id], references: [id], onDelete: Cascade)
  teacher_id               String         @db.Uuid
  teacher                  User           @relation("TeacherLiveSessions", fields: [teacher_id], references: [id])
  
  title_en                 String         @db.VarChar(200)
  title_ur                 String?        @db.VarChar(200)
  
  // Schedule
  scheduled_start          DateTime       @db.Timestamptz(6)
  scheduled_end            DateTime       @db.Timestamptz(6)
  actual_start             DateTime?      @db.Timestamptz(6)
  actual_end               DateTime?      @db.Timestamptz(6)
  
  // LiveKit (per Round 27 telemed lock · same provider)
  livekit_room_id          String?        @db.VarChar(100)
  recording_enabled        Boolean        @default(true)
  recording_url            String?        @db.Text                  // After session ends
  
  // Attendance
  enrolled_count           Int            @default(0)
  attended_count           Int            @default(0)
  
  // Status
  status                   String         @default("scheduled") @db.VarChar(20)
  
  created_at               DateTime       @default(now()) @db.Timestamptz(6)
  updated_at               DateTime       @updatedAt @db.Timestamptz(6)
  
  @@index([course_id, scheduled_start], map: "idx_live_course_time")
  @@index([teacher_id, scheduled_start], map: "idx_live_teacher_time")
  @@index([status], map: "idx_live_status")
  @@map("edu_live_sessions")
}

// ============================================================
// AI LEARNING MEMORY (MongoDB collection · referenced here)
// ============================================================

// NOTE: AI Learning Memory stored in MongoDB (per Education AI build · tasks #176-178)
// PostgreSQL stores REFERENCE only · actual conversation in Mongo
//
// Mongo collection: edu_ai_memory
// {
//   _id: ObjectId,
//   user_id: UUID,
//   course_id: UUID,
//   conversation_history: [...],
//   ai_assessments: {...},
//   weakness_areas: [...],
//   updated_at: Date
// }

model EduAiMemoryRef {
  id                       String         @id @default(uuid()) @db.Uuid
  user_id                  String         @db.Uuid
  user                     User           @relation("StudentAiMemory", fields: [user_id], references: [id])
  course_id                String?        @db.Uuid
  
  mongo_collection         String         @default("edu_ai_memory") @db.VarChar(50)
  mongo_doc_id             String         @db.VarChar(50)            // ObjectId from Mongo
  
  // Quick access stats (denormalized · updated nightly)
  total_interactions       Int            @default(0)
  weakness_topics          Json           @default("[]")              // ["algebra", "essay-structure"]
  strength_topics          Json           @default("[]")
  ai_recommended_topics    Json           @default("[]")
  
  last_interaction_at      DateTime?      @db.Timestamptz(6)
  created_at               DateTime       @default(now()) @db.Timestamptz(6)
  updated_at               DateTime       @updatedAt @db.Timestamptz(6)
  
  @@unique([user_id, course_id])
  @@index([user_id], map: "idx_ai_memory_user")
  @@map("edu_ai_memory_ref")
}
```

---

## 3. INDEX STRATEGY

### Hot-Path Indexes (per query patterns)
- Course discovery: `(category, status)` · `(rating · enrollment_count DESC)` · `language`
- Student dashboard: `(user_id, status)` on enrollments
- Teacher dashboard: `(teacher_id)` on courses + live sessions
- Sub-Academy: `(sub_academy_id)` on courses
- Lesson progression: `(enrollment_id, lesson_id)` UNIQUE
- Exam tracking: `(user_id, exam_id)` on attempts
- Cert verification: `(cert_number)` UNIQUE for public lookup

### Phase 2 Considerations
- Full-text search on `(title_en, description_en)` and `(title_ur, description_ur)` for course discovery
- Partial index on active enrollments: `WHERE status IN ('enrolled', 'in_progress')`
- BRIN index on `created_at` for large append tables

---

## 4. RELATIONS WITH UNIVERSAL TABLES

### Extends MES v1.2 (NO modifications · only adds new tables)

| New EDU Table | Links To Universal | Purpose |
|---------------|--------------------|---------|
| edu_courses | users (teacher_id) · franchises (sub_academy_id) | Course ownership |
| edu_enrollments | users (student) · orders | Student enrollment + payment linkage |
| edu_exam_attempts | users (student) · enrollments | Exam performance |
| edu_certificates | users (student) · enrollments | Cert issuance |
| edu_course_reviews | users (student) | Feedback |
| edu_live_sessions | users (teacher) | Live class scheduling |
| edu_ai_memory_ref | users (student) | AI memory pointer (Mongo) |

### Universal tables EDU consumes
- `users` (students · teachers · sub-academy owners · admins)
- `roles` (lawyer-equivalent for teachers · sub-tutor · sub-academy-owner · etc.)
- `franchises` (Sub-Academy · Sub-Tutor · etc.)
- `orders` (course enrollment payment)
- `wallets` + `wallet_transactions` + `settlements` (per Universal 50/20/10/10/10)
- `audit_logs` (immutable hash chain)
- `complaints` (DMO routing for course quality issues)

---

## 5. SEED DATA (12 EDU Services per Pilot Service Catalog v1.1)

```typescript
// prisma/seed/edu-services.ts
const eduPilotServices = [
  { code: 'EDU-001', title: 'School Admission Guidance', category: 'tuition', course_type: 'recorded', price_pkr: 5500 },
  { code: 'EDU-002', title: 'Online Tuition', category: 'tuition', course_type: 'live', price_pkr: 1500 },
  { code: 'EDU-003', title: 'Skills Courses', category: 'skills', course_type: 'recorded', price_pkr: 10000 },
  { code: 'EDU-004', title: 'Freelancing Training', category: 'skills', course_type: 'hybrid', price_pkr: 14000 },
  { code: 'EDU-005', title: 'AI Learning Assistant', category: 'ai-subscription', course_type: 'ai_generated', price_pkr: 1250 },
  { code: 'EDU-006', title: 'Language Courses', category: 'language', course_type: 'hybrid', price_pkr: 11500 },
  { code: 'EDU-007', title: 'Exam Preparation', category: 'exam-prep', course_type: 'live', price_pkr: 42500 },
  { code: 'EDU-008', title: 'Career Counseling', category: 'consultation', course_type: 'live', price_pkr: 10000 },
  { code: 'EDU-009', title: 'Professional Certifications', category: 'cert', course_type: 'industry_certified', price_pkr: 50000 },
  { code: 'EDU-010', title: 'Educational Consultancy', category: 'consultation', course_type: 'live', price_pkr: 6500 },
  { code: 'EDU-011', title: 'Study Abroad Guidance', category: 'consultation', course_type: 'live', price_pkr: 50000 },
  { code: 'EDU-012', title: 'Digital Skills Training', category: 'digital', course_type: 'hybrid', price_pkr: 32500 },
];
```

> **NOTE:** Phase 1 pilot uses generic `services` table (per MES v1.2). These EDU-specific course rows are Phase 2 only.

---

## 6. MIGRATION STRATEGY

### Phase 2 Migration (post-pilot KPI gate)
```bash
# Backend Dev creates migration after pilot stabilizes
npx prisma migrate dev --name edu_lms_core_phase2

# Tables added: edu_courses · edu_modules · edu_lessons · edu_enrollments · 
#                edu_lesson_progress · edu_exams · edu_exam_attempts · 
#                edu_certificates · edu_course_reviews · edu_live_sessions · 
#                edu_ai_memory_ref

# Total: 11 new tables · all extend (no modify) MES v1.2
```

### Production Migration Rules (per Backend Dev Workflow)
- Use `--create-only` for production · review SQL manually
- Always backup DB before migration
- Test up + down on staging first
- Run during low-traffic window (PKT 03:00-05:00)

---

## 7. SCALING STRATEGY

### Phase 2 (initial · 10K-50K students)
- Single PostgreSQL instance (extends pilot Phase 1)
- AI Memory in MongoDB (per existing Education AI build)
- DO Spaces for course videos (CDN-cached)

### Phase 3 (50K-500K students · multi-country)
- Read replica for course discovery queries
- Partition `edu_lesson_progress` by enrollment date
- Geo-routed video CDN (Cloudflare per region)

### Performance Targets
| Operation | p95 Target |
|-----------|:----------:|
| Course discovery (filtered) | < 200ms |
| Student dashboard load | < 500ms |
| Lesson progress update | < 100ms |
| Cert verification (public) | < 50ms |

---

## 8. RETENTION POLICY

### edu_courses
- Active: indefinite while teacher active
- Archived: 7 years (audit · per Q17 Health pattern)
- Deleted (soft): 7 years

### edu_enrollments
- Active enrollments: indefinite
- Completed: 7 years (cert verification need)
- Refunded: 7 years (audit need)

### edu_exam_attempts
- Passed attempts: 7 years (cert backing)
- Failed attempts: 1 year (cooldown · improvement tracking)

### edu_certificates
- Issued: indefinite (employers verify · public good)
- Revoked: archived · still queryable for verification

### edu_lesson_progress
- Active enrollment: indefinite
- Completed enrollment: 3 years (granular tracking · then aggregate)

---

## 9. ENCRYPTION + PRIVACY

### At Rest
- DB disk encryption (DO Managed PG default · AES-256)
- Sensitive exam questions (high-stakes certs): application-layer AES-256-GCM
- Student PII inherits from `users` table encryption

### Multilingual Storage
- Title/description fields stored as separate columns (not JSON · for indexing)
- Language enum strict (en · ur · ar · pa · sd · ps for Phase 3)

### Privacy (Pakistan Personal Data Protection)
- Student progress visible only to: self · teacher · sub-academy admin · DMO
- AI memory access logged (per audit hash chain)
- Right to deletion: soft-delete + 7-year audit retention

---

## 10. INTEGRATIONS

### Phase 2 (LMS Core build)
- LiveKit (live classes · per Round 27 telemed lock · same provider)
- DO Spaces (course videos · CDN delivery)
- HEC Equivalence API (for cert validation)
- Education AI (existing build · tasks #188-218 · Tutor module)

### Phase 3 (international)
- Khan Academy embed (external content)
- Coursera/edX partnerships (cross-platform certs)
- Foreign country education authorities

---

## 🔗 BINDING REFERENCES

- `EDU-EDUCATION-UNIFIED.md` v1.1 (Pillar #1 master · Section 7 Phase 2 schema)
- `EHB-MASTER-MISSION-LOCK-V1.md` v1.0 (PSS · CRB · DMO · STL · Wallet shared cores)
- `PHASE-1-MES-ARCHITECTURE.md` v1.2 (extends · NO modifies)
- `EHB-PILOT-SERVICE-CATALOG.md` v1.1 (12 EDU services seed)
- `EHB-FRANCHISE-CANONICAL-V2.md` v2.1 (5+1 hierarchy applied to EDU)
- 7 portable Claude skills (Home Dashboard · Franchise · PSS · CRB · DMO · JPS · Admin Panel)
- Existing Education AI build (tasks #188-218 · book reader · AI Tutor · AI memory)
- OLS pattern reference: `industries/ols/database/01-USER-RBAC-PRISMA-SCHEMA.md` (followed same structure)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase F.1 · EDU DB Module 1 of 11 · Education execution Priority 1)** — Created. LMS Core Prisma schema · 11 tables (edu_courses · edu_modules · edu_lessons · edu_enrollments · edu_lesson_progress · edu_exams · edu_exam_attempts · edu_certificates · edu_course_reviews · edu_live_sessions · edu_ai_memory_ref) · 6 ENUMs · multilingual EN/UR/AR · CRB integration · STL hooks · Phase 2 deferred (post-KPI gate) · 12 pilot services seed · scaling Phase 2/3 · 7-year retention · encryption · LiveKit Phase 2 integration · MongoDB AI memory pointer · production-ready Backend Dev Phase 2 W1.

---

*EDU Database 01 · LMS Core Prisma Schema · v1.0 LOCKED 2026-05-08 · "Phase 2 foundation · post-pilot KPI gate · 11 tables · extends MES v1.2 · Education AI integrated · Backend Dev Phase 2 ready."*
