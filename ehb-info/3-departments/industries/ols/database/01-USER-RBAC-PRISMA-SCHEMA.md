# OLS Database 01 · User + RBAC Prisma Schema · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase E.7 · Database Module 1 of 24)
> **Order:** Foundation schema · everything else depends on this
> **Audience:** Backend Dev (W1 day-1 implementation)
> **Founder rule:** LOCK DATA STRUCTURES BEFORE WRITING SERVICES

---

## 1. SCOPE

This canonical defines the Prisma schema for:
- `users` (universal · extends MES v1.2 · OLS-aware)
- `roles` + `permissions` + RBAC join tables
- `auth_sessions` (JWT refresh tokens · per Auth Packet)
- `auth_otp_codes` (OTP storage · per Auth Packet)
- `audit_logs` (immutable hash chain)
- `ols_lawyer_credentials` (OLS-specific extension · per Auth Packet)

**Foundation principle:** 14 MES tables remain · OLS adds extension tables only · NO duplicate user systems.

---

## 2. PRISMA SCHEMA · `schema.prisma`

```prisma
// ============================================================
// EHB OLS · User + RBAC Prisma Schema · v1.0 LOCKED
// ============================================================
// Generator + Datasource
// ============================================================

generator client {
  provider = "prisma-client-js"
  previewFeatures = ["fullTextSearch", "fullTextIndex"]
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================================
// ENUMS
// ============================================================

enum UserStatus {
  pending          // Awaiting verification
  active           // Verified · can use system
  suspended        // Temporary block (DMO investigation)
  banned           // Permanent block
  deleted          // Soft-deleted
}

enum Language {
  en               // English (Phase 1)
  ur               // Urdu (Phase 1)
  ar               // Arabic (Phase 3 · UAE/KSA)
}

enum AuditEventType {
  // Auth events
  auth_signup
  auth_login_success
  auth_login_failed
  auth_logout
  auth_password_reset
  auth_otp_sent
  auth_otp_verified
  auth_session_revoked
  auth_account_locked
  auth_account_unlocked
  auth_fraud_detected
  // OLS-specific
  ols_lawyer_application_submitted
  ols_lawyer_bar_verified
  ols_lawyer_bar_rejected
  ols_lawyer_cpd_warning
  ols_lawyer_cpd_expired
  ols_consultation_started
  ols_consultation_ended
  ols_case_created
  ols_complaint_filed
  // Universal
  permission_granted
  permission_revoked
  role_changed
  pss_level_changed
  stl_score_recomputed
  governance_alert
}

enum WalletType {
  user
  sub
  master
  corporate
  country
  hq
  reserve
  escrow
}

// ============================================================
// USERS TABLE (universal · extends MES v1.2)
// ============================================================

model User {
  id                       String      @id @default(uuid()) @db.Uuid
  full_name                String      @db.VarChar(200)
  phone_number             String      @unique @db.VarChar(20)
  email                    String?     @unique @db.VarChar(200)
  password_hash            String      @db.VarChar(255)
  
  // PII (encrypted at rest · AES-256)
  cnic_hash                String?     @db.VarChar(255)  // Hashed for lookup
  cnic_encrypted           String?     @db.Text          // Encrypted full value
  address_encrypted        String?     @db.Text
  
  // Multilingual
  language                 Language    @default(en)
  
  // Role + permissions
  role_id                  String      @db.Uuid
  role                     Role        @relation(fields: [role_id], references: [id])
  
  // PSS (per locked PSS skill · 10-level ladder)
  pss_level                Int         @default(1) @db.SmallInt
  pss_features_completed   Json        @default("{}")
  pss_last_verified_at     DateTime?   @db.Timestamptz(6)
  pss_next_review_at       DateTime?   @db.Timestamptz(6)
  
  // STL (per locked dual-mode · Round 7)
  stl_score                Int         @default(30)  // 0-100 · derived level in API
  stl_last_recomputed_at   DateTime?   @db.Timestamptz(6)
  
  // Status
  status                   UserStatus  @default(pending)
  is_verified              Boolean     @default(false)
  
  // Auth security
  failed_login_attempts    Int         @default(0) @db.SmallInt
  locked_until             DateTime?   @db.Timestamptz(6)
  last_login_at            DateTime?   @db.Timestamptz(6)
  last_login_ip            String?     @db.VarChar(45)  // IPv6-safe
  last_login_country       String?     @db.Char(2)
  last_login_device        String?     @db.VarChar(255)
  
  // Audit
  created_at               DateTime    @default(now()) @db.Timestamptz(6)
  updated_at               DateTime    @updatedAt @db.Timestamptz(6)
  created_by               String?     @db.Uuid           // null = self-registered · uuid = admin-created
  audit_hash               String?     @db.VarChar(64)    // SHA-256 hash of last state
  
  // Soft delete
  deleted_at               DateTime?   @db.Timestamptz(6)
  deleted_by               String?     @db.Uuid
  delete_reason            String?     @db.Text
  
  // Relations
  sessions                 AuthSession[]
  otp_codes                AuthOtpCode[]
  audit_events             AuditLog[]              @relation("UserEvents")
  audited_actions          AuditLog[]              @relation("ActorEvents")
  lawyer_credentials       OlsLawyerCredentials?
  permissions              UserPermission[]
  // Future relations (Phase 2 · added when respective packets land):
  // wallets               Wallet[]
  // orders                Order[]
  // complaints            Complaint[]
  // consultations         Consultation[]
  
  // Indexes (hot paths)
  @@index([phone_number], map: "idx_users_phone")
  @@index([email], map: "idx_users_email")
  @@index([status], map: "idx_users_status")
  @@index([role_id], map: "idx_users_role")
  @@index([pss_level], map: "idx_users_pss_level")
  @@index([stl_score], map: "idx_users_stl_score")
  @@index([created_at], map: "idx_users_created_at")
  @@index([deleted_at], map: "idx_users_deleted_at")
  @@index([locked_until], map: "idx_users_locked_until")
  
  // Composite indexes
  @@index([status, role_id], map: "idx_users_status_role")
  @@index([role_id, stl_score], map: "idx_users_role_stl")
  
  @@map("users")
}

// ============================================================
// ROLES + PERMISSIONS (RBAC)
// ============================================================

model Role {
  id                       String        @id @default(uuid()) @db.Uuid
  code                     String        @unique @db.VarChar(50)  // browser · client · lawyer · sub-chamber-owner · etc.
  name_en                  String        @db.VarChar(100)
  name_ur                  String?       @db.VarChar(100)
  description              String?       @db.Text
  
  // RBAC properties
  is_internal              Boolean       @default(false)        // Internal Agent · DMO · Admin
  is_system                Boolean       @default(false)        // Cannot be deleted
  pss_min_level            Int           @default(0) @db.SmallInt
  crb_min_level            Int           @default(0) @db.SmallInt
  
  // Hierarchy
  hierarchy_tier           Int?          @db.SmallInt  // 1=Country · 2=Corporate · 3=Master · 4=Sub · 5=Online · 6=Agent
  parent_role_id           String?       @db.Uuid
  parent_role              Role?         @relation("RoleHierarchy", fields: [parent_role_id], references: [id])
  child_roles              Role[]        @relation("RoleHierarchy")
  
  // Audit
  created_at               DateTime      @default(now()) @db.Timestamptz(6)
  updated_at               DateTime      @updatedAt @db.Timestamptz(6)
  audit_hash               String?       @db.VarChar(64)
  
  // Relations
  users                    User[]
  permissions              RolePermission[]
  
  @@index([code], map: "idx_roles_code")
  @@index([is_internal], map: "idx_roles_internal")
  @@index([hierarchy_tier], map: "idx_roles_tier")
  @@map("roles")
}

model Permission {
  id                       String              @id @default(uuid()) @db.Uuid
  code                     String              @unique @db.VarChar(100)  // e.g. ols.lawyer.book.consultation
  name_en                  String              @db.VarChar(150)
  name_ur                  String?             @db.VarChar(150)
  description              String?             @db.Text
  
  // Categorization
  module                   String              @db.VarChar(50)   // auth · users · ols · wallet · etc.
  resource                 String              @db.VarChar(50)   // lawyer · case · payment · etc.
  action                   String              @db.VarChar(50)   // create · read · update · delete · approve · etc.
  
  // Gates
  pss_min_level            Int                 @default(0) @db.SmallInt
  stl_min_score            Int                 @default(0)       // 0-100
  
  // Risk classification (per Master Orchestrator)
  risk_level               String              @default("low") @db.VarChar(20)  // low · medium · high · critical
  governance_review_required Boolean           @default(false)
  
  // Audit
  created_at               DateTime            @default(now()) @db.Timestamptz(6)
  updated_at               DateTime            @updatedAt @db.Timestamptz(6)
  
  // Relations
  roles                    RolePermission[]
  user_overrides           UserPermission[]
  
  @@index([code], map: "idx_permissions_code")
  @@index([module], map: "idx_permissions_module")
  @@index([risk_level], map: "idx_permissions_risk")
  @@map("permissions")
}

model RolePermission {
  id                       String        @id @default(uuid()) @db.Uuid
  role_id                  String        @db.Uuid
  permission_id            String        @db.Uuid
  
  // Conditional grants
  conditions               Json?         @default("{}")  // e.g. { "max_amount_pkr": 50000, "industry": "OLS" }
  
  // Audit
  granted_at               DateTime      @default(now()) @db.Timestamptz(6)
  granted_by               String?       @db.Uuid
  
  // Relations
  role                     Role          @relation(fields: [role_id], references: [id], onDelete: Cascade)
  permission               Permission    @relation(fields: [permission_id], references: [id], onDelete: Cascade)
  
  @@unique([role_id, permission_id])
  @@index([role_id], map: "idx_role_perms_role")
  @@index([permission_id], map: "idx_role_perms_permission")
  @@map("role_permissions")
}

// User-specific permission overrides (rare · for VIP cases or revocations)
model UserPermission {
  id                       String        @id @default(uuid()) @db.Uuid
  user_id                  String        @db.Uuid
  permission_id            String        @db.Uuid
  
  is_granted               Boolean       @default(true)   // false = explicit revocation overriding role
  reason                   String?       @db.Text
  expires_at               DateTime?     @db.Timestamptz(6)
  
  // Audit
  granted_at               DateTime      @default(now()) @db.Timestamptz(6)
  granted_by               String        @db.Uuid
  
  // Relations
  user                     User          @relation(fields: [user_id], references: [id], onDelete: Cascade)
  permission               Permission    @relation(fields: [permission_id], references: [id], onDelete: Cascade)
  
  @@unique([user_id, permission_id])
  @@index([user_id], map: "idx_user_perms_user")
  @@index([expires_at], map: "idx_user_perms_expires")
  @@map("user_permissions")
}

// ============================================================
// AUTH SESSIONS (JWT refresh tokens)
// ============================================================

model AuthSession {
  id                       String        @id @default(uuid()) @db.Uuid
  user_id                  String        @db.Uuid
  refresh_token_hash       String        @db.VarChar(255)
  
  // Device tracking
  device_fingerprint       String?       @db.VarChar(255)
  ip_address               String?       @db.VarChar(45)
  user_agent               String?       @db.Text
  country_code             String?       @db.Char(2)
  
  // Session lifecycle
  is_revoked               Boolean       @default(false)
  expires_at               DateTime      @db.Timestamptz(6)
  
  created_at               DateTime      @default(now()) @db.Timestamptz(6)
  revoked_at               DateTime?     @db.Timestamptz(6)
  revoked_reason           String?       @db.VarChar(100)
  
  // Relations
  user                     User          @relation(fields: [user_id], references: [id], onDelete: Cascade)
  
  @@index([user_id, is_revoked], map: "idx_sessions_user_active")
  @@index([refresh_token_hash], map: "idx_sessions_token")
  @@index([expires_at], map: "idx_sessions_expires")
  @@map("auth_sessions")
}

// ============================================================
// AUTH OTP CODES
// ============================================================

model AuthOtpCode {
  id                       String        @id @default(uuid()) @db.Uuid
  user_id                  String?       @db.Uuid             // null for signup OTPs
  identifier               String        @db.VarChar(255)     // email or phone
  identifier_type          String        @db.VarChar(10)      // email · phone
  code_hash                String        @db.VarChar(255)
  purpose                  String        @db.VarChar(30)      // signup · login · recover · verify · sensitive_action
  
  attempts                 Int           @default(0) @db.SmallInt
  is_used                  Boolean       @default(false)
  expires_at               DateTime      @db.Timestamptz(6)
  
  created_at               DateTime      @default(now()) @db.Timestamptz(6)
  used_at                  DateTime?     @db.Timestamptz(6)
  
  // Relations
  user                     User?         @relation(fields: [user_id], references: [id], onDelete: SetNull)
  
  @@index([identifier, purpose], map: "idx_otp_identifier_purpose")
  @@index([expires_at, is_used], map: "idx_otp_expires_active")
  @@index([user_id], map: "idx_otp_user")
  @@map("auth_otp_codes")
}

// ============================================================
// AUDIT LOG (immutable hash chain)
// ============================================================

model AuditLog {
  id                       String          @id @default(uuid()) @db.Uuid
  
  // Event classification
  event_type               AuditEventType
  module                   String          @db.VarChar(50)   // auth · ols · wallet · etc.
  resource_type            String?         @db.VarChar(50)
  resource_id              String?         @db.Uuid
  
  // Actor + Subject
  user_id                  String?         @db.Uuid          // Subject: who event is about
  user                     User?           @relation("UserEvents", fields: [user_id], references: [id], onDelete: SetNull)
  
  actor_id                 String?         @db.Uuid          // Actor: who performed the action
  actor                    User?           @relation("ActorEvents", fields: [actor_id], references: [id], onDelete: SetNull)
  actor_role_at_event      String?         @db.VarChar(50)
  
  // Context
  ip_address               String?         @db.VarChar(45)
  device_fingerprint       String?         @db.VarChar(255)
  country_code             String?         @db.Char(2)
  user_agent               String?         @db.Text
  
  // PSS / STL state at event time
  pss_level_at_event       Int?            @db.SmallInt
  stl_score_at_event       Int?
  
  // Event payload (sanitized · NO PII unless encrypted)
  metadata                 Json            @default("{}")
  
  // Hash chain (immutability)
  previous_event_hash      String?         @db.VarChar(64)
  current_event_hash       String          @db.VarChar(64)
  
  // Status
  is_governance_flagged    Boolean         @default(false)
  governance_review_status String?         @db.VarChar(30)   // pending · reviewed · escalated · closed
  
  // Time
  created_at               DateTime        @default(now()) @db.Timestamptz(6)
  
  @@index([user_id, created_at], map: "idx_audit_user_time")
  @@index([actor_id, created_at], map: "idx_audit_actor_time")
  @@index([event_type, created_at], map: "idx_audit_type_time")
  @@index([module, resource_type, resource_id], map: "idx_audit_resource")
  @@index([is_governance_flagged, created_at], map: "idx_audit_flagged")
  @@index([previous_event_hash], map: "idx_audit_chain_prev")
  @@index([current_event_hash], map: "idx_audit_chain_curr")
  @@map("audit_logs")
}

// ============================================================
// OLS LAWYER CREDENTIALS (industry extension · per Auth Packet)
// ============================================================

model OlsLawyerCredentials {
  id                       String        @id @default(uuid()) @db.Uuid
  user_id                  String        @unique @db.Uuid
  
  // Bar Council (Pakistan)
  bar_council_id           String        @db.VarChar(50)
  bar_council_type         String        @db.VarChar(20)  // PK_NATIONAL · PK_PUNJAB · PK_SINDH · etc.
  
  // Education
  llb_university           String?       @db.VarChar(200)
  llb_year_completed       Int?
  hec_equivalence_status   String        @default("not_required") @db.VarChar(20)
  
  // License status
  bar_license_status       String        @default("pending") @db.VarChar(20)  // pending · active · suspended · disbarred · expired
  bar_license_verified_at  DateTime?     @db.Timestamptz(6)
  bar_license_expires_at   DateTime?     @db.Timestamptz(6)
  
  // CPD (Continuing Professional Development)
  cpd_hours_current        Int           @default(0)
  cpd_hours_required       Int           @default(30)  // annual
  cpd_year                 Int?
  
  // Specialties (per OLS Phase 0 · 8 categories)
  specialties              Json          @default("[]")
  // Example: ["family", "civil", "property", "tax"]
  
  // Enrollment
  enrollment_date          DateTime?     @db.Date
  
  // Audit
  created_at               DateTime      @default(now()) @db.Timestamptz(6)
  updated_at               DateTime      @updatedAt @db.Timestamptz(6)
  
  // Relations
  user                     User          @relation(fields: [user_id], references: [id], onDelete: Cascade)
  
  @@index([user_id], map: "idx_lawyer_creds_user")
  @@index([bar_council_id], map: "idx_lawyer_creds_bar_id")
  @@index([bar_license_status], map: "idx_lawyer_creds_status")
  @@index([bar_license_expires_at], map: "idx_lawyer_creds_expires")
  @@map("ols_lawyer_credentials")
}
```

---

## 3. SEED DATA · Default Roles + Permissions

```typescript
// prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // ============================================================
  // ROLES (per Round 14 · 5+1 hierarchy + universal)
  // ============================================================
  
  const roles = [
    // Public roles
    { code: 'browser', name_en: 'Browser', is_internal: false, pss_min_level: 0, hierarchy_tier: null },
    { code: 'client', name_en: 'Client', name_ur: 'موکل', is_internal: false, pss_min_level: 1, hierarchy_tier: null },
    
    // Service providers
    { code: 'lawyer', name_en: 'Lawyer', name_ur: 'وکیل', is_internal: false, pss_min_level: 4, crb_min_level: 5, hierarchy_tier: null },
    
    // Franchise hierarchy (per Round 14)
    { code: 'sub-chamber-owner', name_en: 'Sub-Chamber Owner', is_internal: false, pss_min_level: 5, crb_min_level: 6, hierarchy_tier: 4 },
    { code: 'sub-solo-owner', name_en: 'Sub-Solo Owner', is_internal: false, pss_min_level: 5, crb_min_level: 6, hierarchy_tier: 4 },
    { code: 'sub-online-owner', name_en: 'Sub-Online Owner', is_internal: false, pss_min_level: 5, crb_min_level: 6, hierarchy_tier: 5 },
    { code: 'sub-firm-owner', name_en: 'Sub-Firm Owner', is_internal: false, pss_min_level: 5, crb_min_level: 6, hierarchy_tier: 4 },
    { code: 'master-franchise', name_en: 'Master Franchise', is_internal: false, pss_min_level: 7, crb_min_level: 7, hierarchy_tier: 3 },
    { code: 'corporate-franchise', name_en: 'Corporate Franchise', is_internal: false, pss_min_level: 8, crb_min_level: 8, hierarchy_tier: 2 },
    { code: 'country-franchise', name_en: 'Country Franchise', is_internal: false, pss_min_level: 9, crb_min_level: 9, hierarchy_tier: 1 },
    
    // Internal (NOT public)
    { code: 'internal-agent', name_en: 'Internal Agent', is_internal: true, pss_min_level: 4, hierarchy_tier: 6 },
    { code: 'crb-inspector', name_en: 'CRB Inspector', is_internal: true, pss_min_level: 5, crb_min_level: 8 },
    { code: 'dmo-support', name_en: 'DMO Support', is_internal: true, pss_min_level: 7 },
    { code: 'dmo-analyst', name_en: 'DMO Analyst', is_internal: true, pss_min_level: 7 },
    { code: 'dmo-manager', name_en: 'DMO Manager', is_internal: true, pss_min_level: 8 },
    { code: 'dmo-inspector', name_en: 'DMO Inspector', is_internal: true, pss_min_level: 8 },
    { code: 'dmo-director', name_en: 'DMO Director', is_internal: true, pss_min_level: 10 },
    { code: 'super-admin', name_en: 'Super Admin', is_internal: true, is_system: true, pss_min_level: 10 },
  ];
  
  for (const role of roles) {
    await prisma.role.upsert({
      where: { code: role.code },
      update: {},
      create: role,
    });
  }
  
  // ============================================================
  // PERMISSIONS (sample · expand per packet)
  // ============================================================
  
  const permissions = [
    // Auth permissions (universal)
    { code: 'auth.signup', module: 'auth', resource: 'user', action: 'create', risk_level: 'low' },
    { code: 'auth.login', module: 'auth', resource: 'session', action: 'create', risk_level: 'low' },
    { code: 'auth.logout', module: 'auth', resource: 'session', action: 'delete', risk_level: 'low' },
    
    // OLS-specific (per Phase 0 + Auth Packet)
    { code: 'ols.lawyer.profile.create', module: 'ols', resource: 'lawyer', action: 'create', pss_min_level: 4, crb_min_level: 5, risk_level: 'high', governance_review_required: true },
    { code: 'ols.lawyer.profile.list', module: 'ols', resource: 'lawyer', action: 'read', risk_level: 'low' },
    { code: 'ols.lawyer.bookings.receive', module: 'ols', resource: 'booking', action: 'read', pss_min_level: 4, stl_min_score: 60, risk_level: 'medium' },
    { code: 'ols.client.book.consultation', module: 'ols', resource: 'consultation', action: 'create', pss_min_level: 2, stl_min_score: 30, risk_level: 'medium' },
    { code: 'ols.client.book.high-value', module: 'ols', resource: 'case', action: 'create', pss_min_level: 3, stl_min_score: 50, risk_level: 'high' },
    { code: 'ols.client.book.criminal', module: 'ols', resource: 'case', action: 'create', pss_min_level: 3, stl_min_score: 50, risk_level: 'critical', governance_review_required: true },
    
    // Sub-Chamber
    { code: 'ols.sub-chamber.lawyer.approve', module: 'ols', resource: 'lawyer', action: 'approve', pss_min_level: 5, stl_min_score: 65, risk_level: 'high' },
    { code: 'ols.sub-chamber.territory.manage', module: 'ols', resource: 'territory', action: 'manage', pss_min_level: 5, risk_level: 'medium' },
    
    // DMO
    { code: 'dmo.complaint.review', module: 'dmo', resource: 'complaint', action: 'review', pss_min_level: 7, stl_min_score: 75, risk_level: 'medium' },
    { code: 'dmo.complaint.escalate', module: 'dmo', resource: 'complaint', action: 'escalate', pss_min_level: 7, risk_level: 'high' },
    { code: 'dmo.bar-council.coordinate', module: 'dmo', resource: 'bar-council', action: 'coordinate', pss_min_level: 10, risk_level: 'critical' },
    
    // Audit
    { code: 'audit.log.read', module: 'audit', resource: 'log', action: 'read', pss_min_level: 7, risk_level: 'high' },
    { code: 'audit.log.export', module: 'audit', resource: 'log', action: 'export', pss_min_level: 8, risk_level: 'critical', governance_review_required: true },
  ];
  
  for (const perm of permissions) {
    await prisma.permission.upsert({
      where: { code: perm.code },
      update: {},
      create: { ...perm, name_en: perm.code },
    });
  }
  
  // ============================================================
  // ROLE-PERMISSION GRANTS (sample · expand per role)
  // ============================================================
  
  const grantMatrix = {
    'browser': ['auth.signup', 'auth.login', 'auth.logout'],
    'client': ['auth.signup', 'auth.login', 'auth.logout', 'ols.lawyer.profile.list', 'ols.client.book.consultation'],
    'lawyer': ['auth.login', 'auth.logout', 'ols.lawyer.profile.create', 'ols.lawyer.bookings.receive'],
    'sub-chamber-owner': ['auth.login', 'auth.logout', 'ols.sub-chamber.lawyer.approve', 'ols.sub-chamber.territory.manage', 'ols.lawyer.profile.list'],
    'dmo-support': ['auth.login', 'audit.log.read', 'dmo.complaint.review'],
    'dmo-manager': ['auth.login', 'audit.log.read', 'dmo.complaint.review', 'dmo.complaint.escalate'],
    'dmo-director': ['auth.login', 'audit.log.read', 'dmo.complaint.review', 'dmo.complaint.escalate', 'dmo.bar-council.coordinate', 'audit.log.export'],
    'super-admin': '*', // All permissions
  };
  
  // ... grant logic (loop through grantMatrix and create RolePermission entries)
  
  console.log('Seed complete');
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
```

---

## 4. MIGRATION STRATEGY

### Initial Migration (Phase 1 · W1 day-1)
```bash
# Backend Dev W1-T01 day-1 commands:
npx prisma migrate dev --name initial_user_rbac
npx prisma generate
npx tsx prisma/seed.ts
```

### Post-Initial Changes
```bash
# Schema changes go through migration:
npx prisma migrate dev --name add_X_field
# Test locally · staging · then production with --create-only flag for safety
```

### Production Migration Rules (LOCKED)
- ✅ Always use `--create-only` for production · review SQL manually
- ✅ Always test migration up + down on staging first
- ✅ Always backup DB before migration (DO snapshot)
- ✅ Always run during low-traffic window (PKT 03:00-05:00)
- ❌ NEVER run `db push` on production
- ❌ NEVER drop columns without 2-deploy migration (deprecate first · drop later)

---

## 5. INDEX STRATEGY

### Primary Indexes (per schema)
- All UUID PKs auto-indexed
- Unique constraints auto-indexed (phone_number · email · code · etc.)

### Hot-Path Indexes (manual · per `@@index`)
- Users: phone · email · status · role · pss_level · stl_score · created_at · deleted_at · locked_until
- Composite: (status, role_id) · (role_id, stl_score)
- Roles: code · is_internal · hierarchy_tier
- Permissions: code · module · risk_level
- Sessions: (user_id, is_revoked) · refresh_token_hash · expires_at
- OTP: (identifier, purpose) · (expires_at, is_used)
- Audit: (user_id, created_at) · (actor_id, created_at) · (event_type, created_at) · (module, resource_type, resource_id) · hash chain

### Phase 2 Considerations
- Partial index on `users` for active accounts only: `WHERE deleted_at IS NULL AND status = 'active'`
- Full-text index on `users.full_name` for search (Phase 2 lawyer discovery)
- BRIN index on `audit_logs.created_at` (large append-only table)

---

## 6. SCALING STRATEGY

### Phase 1 (initial pilot · 1K users)
- Single PostgreSQL instance (per DO Cloud-init script)
- Connection pool: 50
- All tables on primary

### Phase 2 (post-pilot · 1K-10K users)
- Add read replica (PostgreSQL streaming replication)
- Read queries: lawyer search · audit log queries → replica
- Write queries: all → primary
- Connection pool: 100 per instance

### Phase 3 (10K+ users · multi-country)
- Partition `audit_logs` by month (table partitioning)
- Move old partitions to archive (DO Spaces)
- Geo-routed read replicas (UAE · KSA · UK regions)
- Consider Citus / TimescaleDB for time-series audit data

### Performance Targets
| Operation | p50 | p95 | p99 |
|-----------|:---:|:---:|:---:|
| User lookup by phone | < 5ms | < 20ms | < 50ms |
| Permission check | < 5ms | < 20ms | < 50ms |
| Audit log write | < 10ms | < 30ms | < 100ms |
| Audit log query | < 50ms | < 200ms | < 500ms |

---

## 7. BACKUP STRATEGY

### Daily Automated (per DO Cloud-init)
- `pg_dump` at 03:00 PKT
- Compressed + encrypted
- Upload to DO Spaces (`backups/db/YYYYMMDD_HHMMSS.sql.gz`)
- Retention: 30 days local · 7 years in Spaces

### Point-in-Time Recovery (Phase 2)
- DO Managed PostgreSQL supports PITR (last 7 days)
- WAL archiving for longer retention

### Disaster Recovery
- Multi-region backup (Phase 3)
- Tested restore drill quarterly (Phase 2+)
- RTO: 4 hours · RPO: 24 hours (Phase 1) → 1 hour · 1 hour (Phase 3)

---

## 8. RETENTION POLICY

### users table
- Active accounts: indefinite
- Deleted accounts (soft): 7 years (per Q17 Health · same applied)
- Hard delete: never (compliance requires audit trail)

### auth_sessions
- Active: until expiry OR explicit revoke
- Revoked: 90 days (for forensic) · then purged

### auth_otp_codes
- Used: 7 days · then purged
- Expired unused: 7 days · then purged

### audit_logs
- All events: 7 years (per Q17 + Bar Council compliance)
- Hash chain integrity: NEVER deleted (immutable forever)
- Old partitions archived to DO Spaces (cost optimization)

### ols_lawyer_credentials
- Active lawyers: indefinite while active
- Disbarred lawyers: 7 years post-disbarment
- Bar Council reporting: shared per quarterly cycle

---

## 9. ENCRYPTION STRATEGY

### At Rest
- Database disk encryption: DO Managed PostgreSQL default (AES-256)
- Application-layer encryption (additional protection):
  - `cnic_encrypted` (full CNIC value · AES-256-GCM with rotated keys)
  - `address_encrypted` (full address)
  - `cnic_hash` (deterministic hash for lookup · SHA-256 with pepper)

### In Transit
- TLS 1.3 minimum (PostgreSQL connection · per DO setup)
- Certificate pinning (Phase 2)

### Encryption Keys
- Master key: stored in DO Secrets / 1Password (NOT in DB · NOT in code)
- Data keys: derived per record (envelope encryption Phase 2)
- Key rotation: quarterly (Phase 2)

---

## 10. COMPLIANCE NOTES

### Bar Council Reporting (OLS-specific)
- Daily: license status sync (active lawyers)
- Quarterly: disciplinary actions log
- Real-time: Bar Council violations → DMO Director + Bar Council notification

### AML / Sanctions
- Daily: AML watchlist sync
- Per-signup: AML check via PSS (Phase 2 · per PSS skill Rule 3)
- Hit handling: auto-suspend → 30-day investigation

### Data Subject Rights (GDPR-style · per Phase 2 legal docs)
- Right to access: API endpoint exports user data (Phase 2)
- Right to deletion: soft-delete + 7-year audit retention
- Right to portability: JSON export (Phase 2)

### Pakistan Personal Data Protection Bill (when enacted)
- Compliance review · adapt schema if needed (Phase 2)

---

## 🔗 BINDING REFERENCES

- `OLS-LAW-UNIFIED.md` v1.0 (Master Canonical · Phase 0)
- `01-AUTH-SYSTEM-PACKET.md` v1.0 (this schema implements Auth Packet section 4)
- `01-BACKEND-DEVELOPMENT-WORKFLOW.md` v1.0 (DB standards)
- `EHB-MASTER-MISSION-LOCK-V1.md` v1.0 (PSS · CRB · DMO universal)
- `STL-SCORE-MAPPING-V2.md` (STL dual-mode · Score 0-100)
- `EHB-FRANCHISE-CANONICAL-V2.md` v2.1 (5+1 hierarchy)
- `PHASE-1-MES-ARCHITECTURE.md` v1.2 (14 tables baseline)
- `_planning/W1-FOUNDATION-TICKETS.md` (W1-T01 uses this)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase E.7 · DB Module 1 of 24)** — Created. Foundation Prisma schema covering: users (universal · OLS-aware · multilingual · PSS+STL fields · audit hash) · roles (RBAC · 18 default roles per Round 14) · permissions (15 sample · expandable) · role_permissions · user_permissions · auth_sessions · auth_otp_codes · audit_logs (immutable hash chain · 21 event types) · ols_lawyer_credentials (Bar Council extension). Plus seed data · migration strategy · index strategy · scaling Phase 1/2/3 · backup · retention · encryption · compliance.

---

*OLS Database 01 · User + RBAC Prisma Schema · v1.0 LOCKED 2026-05-08 · "Foundation · everything else builds on this · Backend Dev W1 day-1 ready."*


---

## EHB AI Integration (Inherited)

This document inherits AI integration from EHB's universal AI Ocean principle.
See `1-master/EHB-AI-OCEAN-MANIFESTO.md` for the full doctrine.

AI is integrated via parent canonical docs · relevant auto-architect skills (PSS · CRB · JPS · DMO · Wallet · Franchise · AI Marketplace · Admin · Home Dashboard · UIUX · Industry Onboarder · Content Simplifier · User Story Generator · Blockchain) · 11-tier AI subscription system · and 6 AI Flagship modules (Lawyer · Diagnosis · Tutor · Resume · Business Advisor · Fraud Detector).

Founder lock: **No EHB component operates without AI integration.**

