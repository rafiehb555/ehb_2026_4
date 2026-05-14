# OLS Packet 01 · Auth System · Execution Packet v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase E.5 · founder packet directive)
> **Order:** Packet 1 of 12 · Priority P1
> **Scope:** Authentication + identity verification for all OLS users (clients · lawyers · sub-chamber owners · admins)
> **Foundation:** Extends MES v1.2 generic auth · OLS-specific extensions for Bar Council verification
> **Dependencies:** None (auth is foundation)
> **Rule:** ONE PACKET = ONE SYSTEM · this packet is isolated · no UI · no AI logic · no business logic outside auth

---

## 1. SYSTEM OVERVIEW

### Purpose
Authenticate every user accessing OLS · verify identity at appropriate PSS level per role · enforce STL gates · log all auth events for governance audit.

### Key Principles
- **PSS-driven:** Every auth action runs through Personal Security Score gate (per PSS skill Rule 4)
- **CRB-aware:** For lawyers, auth integrates with CRB verification (Bar Council license)
- **Multi-language:** English + Urdu (Phase 1 OLS · Arabic Phase 3)
- **Multi-channel:** Email + Phone OTP + Biometric (lawyers Phase 2)
- **Audit-first:** Every auth event hash-chained to audit_log
- **Anti-fraud:** 5 PSS-specific fraud rules + 4 universal MES rules

### User Types Auth Scope
| User Type | PSS Level | Auth Channels | OLS-Specific |
|-----------|:---------:|---------------|--------------|
| Browser (L0) | L0 | None (anonymous) | View public legal info only |
| Client basic | L1-L2 | Email + Phone OTP | Standard auth |
| Client high-value (>PKR 1L cases) | L3 | + CNIC NADRA Verisys | Sensitive case auth |
| Lawyer | L4 | + Liveness + Address + Bar License | OLS-extended |
| Sub-Chamber Owner | L5 | + Video KYC + KYB | OLS-extended |
| Master/Corporate | L7-L8 | + Continuous monitoring | Universal |
| DMO Officer (OLS) | L7 | + Background check | OLS-extended |

---

## 2. BUSINESS LOGIC

### Login Flow
```
User submits credentials (email/phone + password OR OTP)
   ↓
Verify against users table (bcrypt hash compare)
   ↓
Check account status (active · suspended · banned · deleted)
   ↓
PSS gate check (level meets endpoint minimum?)
   ↓
STL check (score above critical threshold for action?)
   ↓
Issue JWT (15-min access + 7-day refresh)
   ↓
Log auth event (audit_log + hash chain)
   ↓
Return user profile + STL/PSS levels
```

### Lawyer-Specific Login Extensions
```
Lawyer login →
  Standard PSS L4 check →
  CRB Bar License active check (daily-cached) →
  Provincial Bar Council validation status check →
  CPD hours expiry check (auto-pause if expired) →
  Issue lawyer JWT (with lawyer-specific claims) →
  Log auth + Bar Council compliance verification
```

### Account Recovery
```
Forgot password →
  Email verification (universal) →
  Phone OTP fallback →
  If failed 3x → CRB Inspector physical verify (lawyers/sub-chamber)
                  OR PSS Officer review (clients · 24h SLA)
```

### Session Management
- Access token: 15 min · refresh required after
- Refresh token: 7 days · revocable from any device
- Concurrent sessions: max 3 devices per user
- Suspicious device → force re-auth + multi-account check (PSS rule)

---

## 3. WORKFLOWS

### Workflow A: New Client Signup
```
1. Email/phone entry → CAPTCHA → uniqueness check
2. Send OTP (Email AWS SES + SMS Local PK)
3. Verify OTP → create user record (PSS L1 default)
4. Profile setup (name · language · location)
5. Email verification → PSS L2
6. Optional: CNIC NADRA Verisys → PSS L3 (for high-value cases)
7. STL initial assignment (score 30 default · per Round 7 dual-mode)
8. Welcome notification (multilingual)
9. Audit log + hash chain entry
```

### Workflow B: Lawyer Application + Onboarding
```
1. Application form (CNIC · Bar Council ID · LL.B details · specialty)
2. PSS L1-L3 progressive (email → phone → CNIC NADRA)
3. PSS L4 mandatory:
   - Liveness check (face)
   - Address verify (utility bill)
   - Custom Q (Bar Council number)
4. CRB exam (Pakistan law fundamentals · 70% pass · per CRB skill)
5. Bar Council API verification (license status · disciplinary record)
6. Provincial Bar Council validation (provincial license)
7. HEC equivalence (foreign LL.B · optional)
8. Sub-Chamber endorsement (territory match)
9. Sample lesson recording (10-min consultation · CRB review)
10. Profile activated · STL initial 50
11. Audit log + Bar Council compliance entry
```

### Workflow C: Login (Returning User)
```
1. Email/phone + password (or OTP)
2. Validate credentials
3. PSS gate check (if endpoint requires Lx · user must be ≥ Lx)
4. STL gate check (if action requires score ≥ Y · user must be ≥ Y)
5. Generate JWT pair (access 15min · refresh 7d)
6. Update last_login_at · device fingerprint
7. Audit log entry
8. Return user profile
```

### Workflow D: Forgot Password
```
1. User enters email/phone
2. Verify account exists
3. Send recovery code (email + SMS dual-channel)
4. User enters code (10-min expiry · 3 attempts max)
5. New password setup (12+ chars · mix required)
6. Bcrypt hash · update users table
7. Invalidate all existing sessions (force re-login)
8. Send notification (all channels)
9. Audit log + alert (potential takeover indicator)
```

### Workflow E: Suspicious Activity Response
```
Trigger: PSS fraud rule fires (DUP_DEVICE · MULTI_ACCOUNT · GEO_IMPOSSIBLE · etc.)
   ↓
Force logout all sessions
   ↓
Lock account 24h
   ↓
Notify user (email + SMS)
   ↓
Re-auth required: PSS Officer review queue (lawyers) OR support ticket (clients)
   ↓
Audit log + DMO escalation if confirmed fraud
```

---

## 4. DB SCHEMAS

### Extends MES v1.2 `users` table

```sql
-- Universal users table (already in MES v1.2 · Phase 1)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name VARCHAR(200) NOT NULL,
  phone_number VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(200) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  cnic_hash VARCHAR(255), -- AES-256 encrypted
  language VARCHAR(10) DEFAULT 'en', -- 'en' | 'ur' | 'ar'
  role_id UUID REFERENCES roles(id),
  pss_level SMALLINT DEFAULT 1 CHECK (pss_level BETWEEN 0 AND 10),
  pss_features_completed JSONB DEFAULT '{}',
  pss_last_verified_at TIMESTAMPTZ,
  pss_next_review_at TIMESTAMPTZ,
  stl_score INT DEFAULT 30 CHECK (stl_score BETWEEN 0 AND 100),
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active','suspended','banned','deleted','pending')),
  failed_login_attempts SMALLINT DEFAULT 0,
  locked_until TIMESTAMPTZ,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ NULL
);

CREATE INDEX idx_users_phone ON users(phone_number);
CREATE INDEX idx_users_email ON users(email) WHERE email IS NOT NULL;
CREATE INDEX idx_users_status ON users(status) WHERE status != 'deleted';
CREATE INDEX idx_users_pss_level ON users(pss_level);
CREATE INDEX idx_users_role ON users(role_id);
```

### OLS-specific extension: `ols_lawyer_credentials`

```sql
CREATE TABLE ols_lawyer_credentials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE REFERENCES users(id) ON DELETE RESTRICT,
  bar_council_id VARCHAR(50) NOT NULL,
  bar_council_type VARCHAR(20) NOT NULL CHECK (bar_council_type IN ('PK_NATIONAL','PK_PUNJAB','PK_SINDH','PK_KPK','PK_BALOCHISTAN','PK_ISLAMABAD')),
  llb_university VARCHAR(200),
  llb_year_completed INT,
  hec_equivalence_status VARCHAR(20) DEFAULT 'not_required',
  bar_license_status VARCHAR(20) DEFAULT 'pending' CHECK (bar_license_status IN ('pending','active','suspended','disbarred','expired')),
  bar_license_verified_at TIMESTAMPTZ,
  bar_license_expires_at TIMESTAMPTZ,
  cpd_hours_current INT DEFAULT 0,
  cpd_hours_required INT DEFAULT 30, -- annual
  cpd_year INT,
  specialties JSONB DEFAULT '[]', -- ['family','civil','property',...]
  enrollment_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_lawyer_creds_user ON ols_lawyer_credentials(user_id);
CREATE INDEX idx_lawyer_creds_bar_id ON ols_lawyer_credentials(bar_council_id);
CREATE INDEX idx_lawyer_creds_status ON ols_lawyer_credentials(bar_license_status);
CREATE INDEX idx_lawyer_creds_expires ON ols_lawyer_credentials(bar_license_expires_at);
```

### Universal: `auth_sessions`

```sql
CREATE TABLE auth_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  refresh_token_hash VARCHAR(255) NOT NULL,
  device_fingerprint VARCHAR(255),
  ip_address INET,
  user_agent TEXT,
  country_code CHAR(2),
  is_revoked BOOLEAN DEFAULT FALSE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  revoked_at TIMESTAMPTZ
);

CREATE INDEX idx_sessions_user ON auth_sessions(user_id) WHERE is_revoked = FALSE;
CREATE INDEX idx_sessions_token ON auth_sessions(refresh_token_hash);
CREATE INDEX idx_sessions_expires ON auth_sessions(expires_at) WHERE is_revoked = FALSE;
```

### OTP storage: `auth_otp_codes`

```sql
CREATE TABLE auth_otp_codes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  identifier VARCHAR(255) NOT NULL, -- email or phone
  identifier_type VARCHAR(10) NOT NULL CHECK (identifier_type IN ('email','phone')),
  code_hash VARCHAR(255) NOT NULL,
  purpose VARCHAR(30) NOT NULL CHECK (purpose IN ('signup','login','recover','verify','sensitive_action')),
  attempts SMALLINT DEFAULT 0,
  is_used BOOLEAN DEFAULT FALSE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  used_at TIMESTAMPTZ
);

CREATE INDEX idx_otp_identifier ON auth_otp_codes(identifier, purpose) WHERE is_used = FALSE;
CREATE INDEX idx_otp_expires ON auth_otp_codes(expires_at) WHERE is_used = FALSE;
```

---

## 5. API ENDPOINTS

All under `/api/v1/auth/` · per MES v1.2 versioning lock.

### POST /api/v1/auth/signup
**Request:**
```json
{
  "phone_number": "+923001234567",
  "email": "user@example.com",
  "password": "SecurePass123!",
  "full_name": "User Name",
  "language": "en",
  "role": "client"
}
```
**Response 201:**
```json
{
  "user_id": "uuid",
  "next_action": "verify_phone_otp"
}
```
**Validation:** Zod · password strength · phone format · email format
**Rate limit:** 3/hour per IP

### POST /api/v1/auth/otp/send
**Request:** `{ identifier, identifier_type, purpose }`
**Response 200:** `{ otp_id, expires_in: 600 }`
**Rate limit:** 5/hour per identifier

### POST /api/v1/auth/otp/verify
**Request:** `{ otp_id, code }`
**Response 200:** `{ verified: true, next_step }`
**Rate limit:** 10/hour per OTP (lockout after 3 failed attempts)

### POST /api/v1/auth/login
**Request:** `{ identifier, password }` OR `{ otp_id, code }` (passwordless)
**Response 200:**
```json
{
  "access_token": "jwt.signed.token",
  "refresh_token": "long_random_token",
  "expires_in": 900,
  "user": {
    "id": "uuid",
    "role": "client",
    "pss_level": 2,
    "stl_score": 45,
    "stl_level": "L4",
    "language": "en"
  }
}
```
**Errors:** 401 invalid · 403 PSS insufficient · 423 locked · 429 rate-limited

### POST /api/v1/auth/refresh
**Request:** `{ refresh_token }`
**Response 200:** `{ access_token, expires_in }`
**Validates:** Token exists · not revoked · not expired

### POST /api/v1/auth/logout
**Request:** `{ refresh_token }` (or all devices: `{ all: true }`)
**Response 204:** No content
**Effect:** Revokes specific session · or all sessions if `all: true`

### POST /api/v1/auth/forgot-password
**Request:** `{ identifier }`
**Response 200:** `{ otp_sent: true }` (always 200 to prevent enumeration)

### POST /api/v1/auth/reset-password
**Request:** `{ otp_id, code, new_password }`
**Response 200:** `{ reset: true }`
**Effect:** Updates password hash · revokes all existing sessions

### POST /api/v1/auth/lawyer/verify-bar
**Request:** `{ bar_council_id, bar_council_type }` (auth required · L4)
**Response 200:** `{ verification_status: 'pending'|'verified'|'failed' }`
**Effect:** Calls Bar Council API · saves to ols_lawyer_credentials

### GET /api/v1/auth/me
**Auth:** Required
**Response 200:** Full user profile + PSS + STL + role-specific extensions

---

## 6. RBAC RULES

Per `EHB-MASTER-MISSION-LOCK-V1.md` shared core PSS · applies universally · OLS extensions:

| Action | Role(s) | PSS Min | STL Min |
|--------|---------|:-------:|:-------:|
| Browse OLS public info | Browser (L0) | L0 | None |
| Sign up | Anyone | L0 | None |
| Login | Active user | L1 | None |
| Book consultation | Client | L2 | 30 |
| Book high-value case (>PKR 1L) | Client | L3 | 50 |
| Book criminal/family case | Client | L3 | 50 |
| List lawyer profile | Lawyer | L4 | 50 |
| Receive bookings | Lawyer | L4 | 60 |
| Sign legal opinion | Lawyer | L4 | 70 |
| Sub-Chamber admin | Sub-Chamber Owner | L5 | 65 |
| Approve lawyer onboarding | Sub-Chamber Owner | L5 | 65 |
| Master franchise admin | Master | L7 | 75 |
| DMO ethics review (OLS) | DMO Officer | L7 | 75 |
| Bar Council coordination | DMO Director | L10 | 80 |

### Permission Matrix Auto-Build (per Admin Panel skill Rule 5)
- Each new endpoint auto-generates permission entry
- Default: lowest privilege required (security-first)
- Founder reviews · saves to permission_matrix config table

---

## 7. STL LOGIC

Per `STL-SCORE-MAPPING-V2.md` v2 dual-mode (Round 7) + universal STL formula.

### Initial Score Assignment
| User Type | Initial STL Score | Mapped Level |
|-----------|:-----------------:|:------------:|
| Client signup | 30 | L4 (verified base) |
| Lawyer onboarded | 50 | L5 (Trusted) |
| Sub-Chamber owner | 65 | L7 (Pro/Authority) |
| Master franchise | 75 | L8 (VIP) |

### Auth Events Affecting STL
| Event | STL Impact |
|-------|:----------:|
| Successful login | 0 (neutral) |
| Failed login (3+ in 24h) | -2 |
| OTP fraud detected | -5 |
| Multi-account detected | -10 |
| Account banned | Score → 0 |
| Bar license verified | +5 (lawyers) |
| Bar license suspended | -20 (lawyers) |
| CPD hours expired | -5 (lawyers · auto-pause) |

### STL Gates (per endpoint)
- **Public endpoints:** No STL gate
- **Booking endpoints:** STL ≥ 30 (Score level L4)
- **Lawyer profile listing:** STL ≥ 50 (Score level L5)
- **High-value case (>PKR 1L):** STL ≥ 50
- **Criminal/family case:** STL ≥ 50
- **Sub-Chamber admin:** STL ≥ 65

---

## 8. GOVERNANCE RULES

Per OLS-LAW-UNIFIED v1.0 + DMO skill governance.

### Auth System Governance NOT Rules
```
Auth system MUST NOT:
  ❌ Allow lawyers to bypass Bar Council verification
  ❌ Permit access without PSS gate enforcement
  ❌ Skip STL gate for high-value bookings
  ❌ Allow same CNIC across multiple accounts (PSS_DOCUMENT_RECYCLE rule)
  ❌ Bypass audit logging for ANY auth event
  ❌ Allow unverified lawyers to receive bookings
  ❌ Permit logins from sanctioned countries (AML compliance)
  ❌ Cache passwords in plaintext (NEVER)
```

### DMO Routing for Auth Issues
- Suspicious login → DMO Operator queue (T1 review)
- Fraud confirmed → DMO Manager (T3 escalation)
- Bar Council violation → DMO Director + Bar Council notification (T7)
- Identity theft → Founder + Bar Council + FIA cyber crime (T8)

### Bar Council Compliance Reporting
- Daily: License status sync (active lawyers)
- Weekly: New lawyer onboardings reported
- Monthly: Disciplinary actions log shared with Bar Council
- Quarterly: Compliance audit + Bar Council inspection

---

## 9. AI RESTRICTIONS

Per OLS Phase 0 governance rules + AI Ocean concept.

### Auth AI Usage Allowed
- ✅ AI fraud detection (anomaly scoring)
- ✅ AI risk classification (login risk score 0-100)
- ✅ AI document OCR (CNIC verification assist)
- ✅ AI face liveness check
- ✅ AI behavioral analysis (typing pattern · device pattern)

### Auth AI Usage FORBIDDEN
- ❌ AI auto-approve lawyer onboarding (governance gate required)
- ❌ AI bypass Bar Council verification
- ❌ AI override PSS level decisions
- ❌ AI generate fake credentials
- ❌ AI impersonate users
- ❌ AI predict legal outcomes from auth data

### AI Audit Log Requirement
Every AI auth decision (fraud score · risk classification) → audit log entry with:
- Model version
- Input features (anonymized)
- Output decision
- Confidence score
- Human override tracking

---

## 10. NOTIFICATIONS

### Channels (per Round 16 lock · AWS SES + Local PK SMS)
- Email (AWS SES)
- SMS (Local PK provider)
- In-app push (Phase 2 mobile)
- Multi-channel for critical events

### Notification Triggers
| Event | Channels | Multilingual |
|-------|----------|:------------:|
| Signup welcome | Email + SMS | ✅ EN/UR |
| OTP code | SMS (primary) + Email (backup) | ✅ |
| Email verification | Email | ✅ |
| Password changed | Email + SMS | ✅ |
| New device login | Email + SMS | ✅ |
| Suspicious activity | Email + SMS · 1-min delay (urgent) | ✅ |
| Account locked | Email + SMS | ✅ |
| Bar license verified | Email | ✅ |
| Bar license expired (lawyers) | Email + SMS · 30/14/7/1 days before | ✅ |
| Account banned | Email | ✅ |

### Multilingual Templates
- All notifications have EN + UR templates
- User language preference respected
- Phase 3: Arabic templates added

---

## 11. EDGE CASES

| Edge Case | Handling |
|-----------|----------|
| User signs up with phone already used | 409 Conflict · prompt login |
| User signs up with email already used | 409 Conflict · prompt login |
| OTP requested 6+ times in 1 hour | 429 Too Many Requests · 1-hour cooldown |
| OTP entered 3+ times wrong | Lock OTP · regenerate required |
| Login during account suspension | 403 · message: "Account suspended · contact support" |
| Login during account ban | 403 · NO message detail · audit log |
| Lawyer logs in with expired Bar license | 403 · message: "License renewal required" |
| Login from 2 countries within 1 hour | Force OTP + question challenge |
| Same device used for 2+ accounts in 24h | DUP_DEVICE flag · DMO review |
| CNIC matches another active account | DOCUMENT_RECYCLE flag · block + investigate |
| Refresh token reuse (after logout) | Revoke ALL sessions · force re-login · alert user |
| User database integrity check fails | Read-only mode · alert founder + DevOps |
| Bar Council API down | Fallback: cached license status (24h) · flag for manual review |
| AML watchlist hit | Auto-suspend · Compliance review (30-day) |
| User email/phone changed without OTP | NEVER allow (always require OTP verification) |

---

## 12. AUDIT LOGGING

Per Round 27 audit hash chain lock + locked DMO skill.

### Every Auth Event Logged
```json
{
  "event_id": "uuid",
  "event_type": "auth.login.success",
  "user_id": "uuid",
  "ip_address": "1.2.3.4",
  "device_fingerprint": "hash",
  "country_code": "PK",
  "user_agent": "Mozilla/5.0...",
  "pss_level_at_event": 4,
  "stl_score_at_event": 50,
  "metadata": {
    "session_id": "uuid",
    "channel": "email"
  },
  "previous_event_hash": "sha256...",
  "current_event_hash": "sha256...",
  "created_at": "2026-05-08T12:34:56Z"
}
```

### Hash Chain Rules
- Genesis: per user · first event = hash of (user_id + created_at)
- Subsequent: hash = SHA-256(event_data + previous_hash)
- Daily integrity verification cron
- Tampering detected → DMO investigation + Founder alert

### Forensic Search
- Filter by: user_id · event_type · date range · IP · country
- Export: CSV (audit) · JSON (system)
- Retention: 7 years (per Q17 Health · same applied to OLS)

---

## 13. SCALING RULES

### Phase 1 (initial)
- Single Express monolith droplet (4vCPU · 8GB)
- PostgreSQL connection pool: 50 (per droplet)
- JWT signing: in-process (HS256 · simple)
- Redis: session cache · rate limit counters

### Phase 2 (post-pilot · 1K-10K users)
- Add read replica for users table
- JWT signing: Redis-distributed (RS256 · RSA)
- Separate auth service (microservice extraction · per Drift B Phase 2+ path)
- Rate limit: distributed Redis bucket

### Phase 3 (10K+ users · multi-country)
- Multi-region auth deployment
- Geo-routed login (closest region)
- Token federation across regions
- AML compliance per country

### Performance Targets
| Metric | Phase 1 | Phase 2 | Phase 3 |
|--------|:-------:|:-------:|:-------:|
| Login p95 | < 300ms | < 200ms | < 150ms |
| OTP send p95 | < 2s | < 1s | < 500ms |
| Refresh p95 | < 100ms | < 50ms | < 30ms |
| Concurrent sessions | 1K | 10K | 100K |

---

## 14. TESTING REQUIREMENTS

### Unit Tests (≥80% coverage)
- Password hashing (bcrypt)
- JWT generation + validation
- OTP generation + verification
- Session management
- Rate limiter logic
- PSS gate middleware
- STL gate middleware

### Integration Tests
- Full signup → OTP → verify → login flow
- Lawyer onboarding → Bar API → CRB → activated
- Forgot password → OTP → reset
- Suspicious activity → lock → DMO review
- Session refresh + revoke
- Multi-device session limits

### E2E Tests (Playwright · per W4-T07)
- Client signup + first login
- Lawyer application + Bar verification
- Login from new device + OTP challenge
- Account recovery from lockout

### Security Tests (per W4-T08 pentest)
- SQL injection on login
- JWT tampering detection
- Brute force protection
- Session fixation
- CSRF on auth endpoints
- Rate limit bypass attempts

### Gold-Master Tests (per CLAUDE.md hard rule)
- 6 of 58 STL gold-master tests touch auth (Access group)
- Any auth change → re-run all 58

---

## 15. FAILURE HANDLING

| Failure | Detection | Response | Escalation |
|---------|-----------|----------|------------|
| DB connection lost | Health check | Read replica fallback (Phase 2) · 503 (Phase 1) | DevOps page |
| Redis down | Health check | In-memory fallback for OTP | DevOps page |
| AWS SES rate limit | Send response | Queue for retry · alternate SMS-only | Backend team |
| Local SMS provider down | Send response | Email-only fallback | Backend team |
| NADRA Verisys down | API timeout | Manual PSS Officer queue (24h SLA) | DMO + DevOps |
| Bar Council API down | API timeout | Cached license status (24h) · manual flag | DMO + DevOps |
| JWT signing fails | App error | 500 · alert · investigate | DevOps page |
| Database write fails | Transaction error | Retry 3x · circuit breaker · 503 | DevOps page |
| Rate limit hit (legit user) | 429 response | Suggest contact support | Support team |
| AML hit (false positive) | Auto-suspend | 24h review SLA | Compliance team |

---

## 16. SECURITY REQUIREMENTS

Per Phase 9 founder mission security + Round 27 + W3-T11 audit chain.

### Authentication Security
- ✅ bcrypt password hashing (12 rounds)
- ✅ JWT with RS256 (Phase 2) / HS256 (Phase 1) · short-lived
- ✅ Refresh token rotation on each use
- ✅ Session revocation on password change
- ✅ Multi-device session limit (3 max)
- ✅ Account lockout after 5 failed logins (15-min)

### Transport Security
- ✅ HTTPS only (Let's Encrypt · per DO setup script)
- ✅ HSTS header (1-year)
- ✅ Secure cookie flags (HttpOnly · SameSite · Secure)

### Storage Security
- ✅ AES-256 encryption for: CNIC · phone (additional layer) · address
- ✅ Database at-rest encryption (DO Managed PG default)
- ✅ Backups encrypted (DO Spaces server-side encryption)

### Application Security (per Helmet.js)
- ✅ XSS protection
- ✅ CSRF tokens for state-changing endpoints
- ✅ Clickjacking prevention (X-Frame-Options)
- ✅ Content Security Policy (CSP)
- ✅ SQL injection: parameterized queries (Prisma default)
- ✅ Input validation: Zod on every endpoint

### Rate Limiting
- 100 req/min per IP (general)
- 5 req/min per IP for auth endpoints
- 3 OTPs/hour per identifier
- Sliding window · Redis-backed

### Audit + Compliance
- ✅ Every auth event hash-chained (immutable)
- ✅ Daily integrity check
- ✅ Forensic search capability
- ✅ Bar Council monthly compliance reports
- ✅ AML watchlist daily sync
- ✅ 7-year retention

### Penetration Testing
- W4-T08 external pentest (3-day OWASP) covers auth
- All Critical + High findings fixed before pilot
- Annual pentest (Phase 2+)

---

## 🔗 BINDING REFERENCES

- `OLS-LAW-UNIFIED.md` v1.0 (Master Canonical · Phase 0)
- `OLS-EXECUTION-OPERATING-SYSTEM.md` v1.0 (workflow rules)
- `00-PACKET-SYSTEM-GOVERNANCE.md` v1.0 (16-section spec)
- `00-TEAM-WORKFLOW-GOVERNANCE.md` v1.0 (team boundaries)
- `EHB-MASTER-MISSION-LOCK-V1.md` v1.0 (8 shared cores · PSS reference)
- 7 portable Claude skills (PSS · CRB · DMO · etc.)
- MES v1.2 architecture (existing users table)
- Round 27 tech stack lock (Modular Monolith · PostgreSQL · Redis)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase E.5 · Auth Packet · Packet 1 of 12)** — Created. 16 sections per founder packet spec. Universal auth (MES v1.2) + OLS-specific extensions (Bar Council verification · Provincial license · CPD hours · 5 lawyer login workflows). PSS-driven · CRB-aware · multilingual · audit-first. Anti-MLM compliant. Integrates with all 8 shared cores. Phase 1 / 2 / 3 scaling rules defined. Security per OWASP Top 10. ALL governance rules locked.

---

*OLS Packet 01 · Auth System Execution Packet · v1.0 LOCKED 2026-05-08 · "Foundation packet · everything else depends on this · production-ready spec for Backend Dev + DevOps."*
