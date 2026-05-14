# OLS API 01 · Auth API Swagger Contracts · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase E.8 · API Module 1 of 14)
> **Order:** Foundation API · all endpoints other modules call
> **Format:** OpenAPI 3.0 · production-ready
> **Audience:** Backend Dev (implementation) + Frontend Dev (consumption)
> **Founder rule:** LOCK CONTRACTS BEFORE WRITING CODE

---

## 1. SCOPE

10 Auth API endpoints under `/api/v1/auth/`:
1. POST /signup
2. POST /otp/send
3. POST /otp/verify
4. POST /login
5. POST /refresh
6. POST /logout
7. POST /forgot-password
8. POST /reset-password
9. POST /lawyer/verify-bar  (OLS-specific)
10. GET  /me

Implements `01-AUTH-SYSTEM-PACKET.md` Section 5 · uses `01-USER-RBAC-PRISMA-SCHEMA.md` v1.0.

---

## 2. OPENAPI 3.0 SPECIFICATION

```yaml
openapi: 3.0.3

info:
  title: EHB OLS · Auth API
  version: 1.0.0
  description: |
    OLS authentication API · extends EHB MES v1.2 generic auth with
    OLS-specific lawyer verification (Bar Council) · multilingual (EN/UR) ·
    PSS-driven · STL-aware · audit-logged.
  contact:
    name: EHB Technologies
    email: ehb.rafi.mr@gmail.com

servers:
  - url: https://api.ehb-tech.com/api/v1
    description: Production
  - url: https://staging-api.ehb-tech.com/api/v1
    description: Staging
  - url: http://localhost:5000/api/v1
    description: Local dev

# ============================================================
# SECURITY SCHEMES
# ============================================================
components:
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
      description: |
        JWT access token (15-min expiry) issued via /auth/login or /auth/refresh.
        Include in Authorization header: `Bearer <token>`

  # ============================================================
  # SHARED SCHEMAS
  # ============================================================
  schemas:
    # ----- Standard Envelopes -----
    SuccessEnvelope:
      type: object
      required: [ok, data]
      properties:
        ok:
          type: boolean
          enum: [true]
        data:
          type: object
        meta:
          $ref: '#/components/schemas/ResponseMeta'

    ErrorEnvelope:
      type: object
      required: [ok, error]
      properties:
        ok:
          type: boolean
          enum: [false]
        error:
          $ref: '#/components/schemas/ApiError'

    ApiError:
      type: object
      required: [code, message]
      properties:
        code:
          type: string
          enum:
            - AUTH_INVALID_CREDENTIALS
            - AUTH_OTP_INVALID
            - AUTH_OTP_EXPIRED
            - AUTH_OTP_RATE_LIMIT
            - AUTH_ACCOUNT_LOCKED
            - AUTH_ACCOUNT_SUSPENDED
            - AUTH_ACCOUNT_BANNED
            - AUTH_PSS_LEVEL_INSUFFICIENT
            - AUTH_STL_SCORE_INSUFFICIENT
            - AUTH_DUPLICATE_REGISTRATION
            - AUTH_BAR_VERIFY_FAILED
            - AUTH_TOKEN_EXPIRED
            - AUTH_TOKEN_INVALID
            - AUTH_REFRESH_TOKEN_REVOKED
            - AUTH_RATE_LIMITED
            - VALIDATION_ERROR
            - GOVERNANCE_BLOCK
            - SERVER_ERROR
        message:
          type: string
          description: Human-readable error message (English)
        message_ur:
          type: string
          description: Urdu translation of error message
        details:
          type: object
          description: Validation errors per field (if applicable)
        request_id:
          type: string
          format: uuid
          description: Trace ID for support · matches audit log

    ResponseMeta:
      type: object
      properties:
        request_id:
          type: string
          format: uuid
        timestamp:
          type: string
          format: date-time
        rate_limit_remaining:
          type: integer

    # ----- Auth Schemas -----
    SignupRequest:
      type: object
      required: [phone_number, password, full_name, language, role]
      properties:
        phone_number:
          type: string
          pattern: '^\+92\d{10}$'
          example: '+923001234567'
          description: Pakistan format only Phase 1
        email:
          type: string
          format: email
          example: 'user@example.com'
        password:
          type: string
          minLength: 12
          pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{12,}$'
          description: 12+ chars · 1 lower · 1 upper · 1 digit · 1 special
        full_name:
          type: string
          minLength: 2
          maxLength: 200
        language:
          type: string
          enum: [en, ur]
          default: en
        role:
          type: string
          enum: [client, lawyer]
          description: Sub-Chamber/Master/etc roles created via admin only

    SignupResponse:
      allOf:
        - $ref: '#/components/schemas/SuccessEnvelope'
        - type: object
          properties:
            data:
              type: object
              properties:
                user_id:
                  type: string
                  format: uuid
                next_action:
                  type: string
                  enum: [verify_phone_otp, verify_email_otp]
                otp_id:
                  type: string
                  format: uuid
                otp_expires_in:
                  type: integer
                  example: 600

    OtpSendRequest:
      type: object
      required: [identifier, identifier_type, purpose]
      properties:
        identifier:
          type: string
          description: Email or phone (E.164 format)
        identifier_type:
          type: string
          enum: [email, phone]
        purpose:
          type: string
          enum: [signup, login, recover, verify, sensitive_action]

    OtpSendResponse:
      allOf:
        - $ref: '#/components/schemas/SuccessEnvelope'
        - type: object
          properties:
            data:
              type: object
              properties:
                otp_id:
                  type: string
                  format: uuid
                expires_in:
                  type: integer
                  example: 600
                  description: Seconds until expiry

    OtpVerifyRequest:
      type: object
      required: [otp_id, code]
      properties:
        otp_id:
          type: string
          format: uuid
        code:
          type: string
          minLength: 6
          maxLength: 6
          pattern: '^\d{6}$'

    OtpVerifyResponse:
      allOf:
        - $ref: '#/components/schemas/SuccessEnvelope'
        - type: object
          properties:
            data:
              type: object
              properties:
                verified:
                  type: boolean
                next_step:
                  type: string

    LoginRequest:
      oneOf:
        - type: object
          required: [identifier, password]
          properties:
            identifier:
              type: string
              description: Email or phone
            password:
              type: string
        - type: object
          required: [otp_id, code]
          properties:
            otp_id:
              type: string
              format: uuid
            code:
              type: string

    LoginResponse:
      allOf:
        - $ref: '#/components/schemas/SuccessEnvelope'
        - type: object
          properties:
            data:
              type: object
              properties:
                access_token:
                  type: string
                  description: JWT · 15-min expiry
                refresh_token:
                  type: string
                  description: Long random · 7-day expiry · single-use rotation
                expires_in:
                  type: integer
                  example: 900
                user:
                  $ref: '#/components/schemas/UserProfile'

    RefreshRequest:
      type: object
      required: [refresh_token]
      properties:
        refresh_token:
          type: string

    RefreshResponse:
      allOf:
        - $ref: '#/components/schemas/SuccessEnvelope'
        - type: object
          properties:
            data:
              type: object
              properties:
                access_token:
                  type: string
                refresh_token:
                  type: string
                  description: NEW refresh token (rotation · old invalidated)
                expires_in:
                  type: integer

    LogoutRequest:
      type: object
      properties:
        refresh_token:
          type: string
          description: Specific session to logout
        all_devices:
          type: boolean
          default: false
          description: Revoke ALL sessions for this user

    ForgotPasswordRequest:
      type: object
      required: [identifier]
      properties:
        identifier:
          type: string
          description: Email or phone

    ResetPasswordRequest:
      type: object
      required: [otp_id, code, new_password]
      properties:
        otp_id:
          type: string
          format: uuid
        code:
          type: string
        new_password:
          type: string
          minLength: 12

    LawyerVerifyBarRequest:
      type: object
      required: [bar_council_id, bar_council_type, llb_university, llb_year_completed]
      properties:
        bar_council_id:
          type: string
          example: 'PB-2018-12345'
        bar_council_type:
          type: string
          enum: [PK_NATIONAL, PK_PUNJAB, PK_SINDH, PK_KPK, PK_BALOCHISTAN, PK_ISLAMABAD]
        llb_university:
          type: string
        llb_year_completed:
          type: integer
          minimum: 1980
          maximum: 2030
        specialties:
          type: array
          items:
            type: string
            enum: [family, civil, property, corporate, tax, employment, consumer-protection, cyber-crime]
          minItems: 1
          maxItems: 5

    LawyerVerifyBarResponse:
      allOf:
        - $ref: '#/components/schemas/SuccessEnvelope'
        - type: object
          properties:
            data:
              type: object
              properties:
                verification_status:
                  type: string
                  enum: [pending, verified, failed, manual_review]
                bar_license_status:
                  type: string
                  enum: [pending, active, suspended, disbarred, expired]
                next_step:
                  type: string

    UserProfile:
      type: object
      properties:
        id:
          type: string
          format: uuid
        full_name:
          type: string
        phone_number:
          type: string
        email:
          type: string
          nullable: true
        role:
          type: string
        language:
          type: string
          enum: [en, ur, ar]
        pss_level:
          type: integer
          minimum: 0
          maximum: 10
        stl_score:
          type: integer
          minimum: 0
          maximum: 100
        stl_level:
          type: string
          enum: [L0, L1, L2, L3, L4, L5, L6, L7, L8, L9, L10]
          description: Derived from stl_score per Round 7 dual-mode
        is_verified:
          type: boolean
        status:
          type: string
          enum: [active, suspended, banned, pending]
        lawyer_credentials:
          $ref: '#/components/schemas/LawyerCredentials'
          nullable: true
          description: Only present if role=lawyer
        created_at:
          type: string
          format: date-time
        last_login_at:
          type: string
          format: date-time
          nullable: true

    LawyerCredentials:
      type: object
      properties:
        bar_council_id:
          type: string
        bar_council_type:
          type: string
        bar_license_status:
          type: string
        bar_license_expires_at:
          type: string
          format: date-time
          nullable: true
        cpd_hours_current:
          type: integer
        cpd_hours_required:
          type: integer
        specialties:
          type: array
          items:
            type: string

# ============================================================
# PATHS (10 endpoints)
# ============================================================
paths:

  # ----- 1. SIGNUP -----
  /auth/signup:
    post:
      tags: [Auth]
      summary: Create new user account
      description: |
        Creates user with PSS L1 default. Triggers OTP verification.
        Rate limit: 3/hour per IP.
        Audit: auth_signup event logged.
      operationId: signup
      security: []  # Public endpoint
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/SignupRequest'
      responses:
        '201':
          description: User created · OTP sent
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/SignupResponse'
        '400':
          description: Validation error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorEnvelope'
        '409':
          description: Phone or email already registered
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorEnvelope'
        '429':
          description: Rate limit exceeded
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorEnvelope'

  # ----- 2. OTP SEND -----
  /auth/otp/send:
    post:
      tags: [Auth]
      summary: Send OTP code
      description: |
        Sends OTP to email (AWS SES) or phone (Local PK SMS).
        Rate limit: 5/hour per identifier.
      operationId: sendOtp
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/OtpSendRequest'
      responses:
        '200':
          description: OTP sent
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/OtpSendResponse'
        '429':
          description: Rate limit exceeded

  # ----- 3. OTP VERIFY -----
  /auth/otp/verify:
    post:
      tags: [Auth]
      summary: Verify OTP code
      description: |
        Verifies OTP. 3 wrong attempts = OTP locked, regenerate required.
        Audit: auth_otp_verified event logged.
      operationId: verifyOtp
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/OtpVerifyRequest'
      responses:
        '200':
          description: OTP verified
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/OtpVerifyResponse'
        '400':
          description: Invalid or expired OTP
        '429':
          description: Too many failed attempts

  # ----- 4. LOGIN -----
  /auth/login:
    post:
      tags: [Auth]
      summary: Login (password OR OTP-based)
      description: |
        Authenticates user. Issues JWT (15-min) + refresh token (7-day).
        PSS gate enforced. STL gate enforced for sensitive ops.
        Rate limit: 5/min per IP. Account locks after 5 failed attempts (15-min).
        Audit: auth_login_success OR auth_login_failed.
      operationId: login
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/LoginRequest'
      responses:
        '200':
          description: Login successful
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/LoginResponse'
        '401':
          description: Invalid credentials
        '403':
          description: Account suspended/banned · or PSS level insufficient
        '423':
          description: Account locked (too many failed attempts)
        '429':
          description: Rate limit exceeded

  # ----- 5. REFRESH -----
  /auth/refresh:
    post:
      tags: [Auth]
      summary: Refresh access token
      description: |
        Exchanges refresh token for new JWT. Refresh token ROTATES (old invalidated).
        Suspicious detection: token reuse after revoke = revoke ALL sessions.
      operationId: refresh
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/RefreshRequest'
      responses:
        '200':
          description: New tokens issued
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/RefreshResponse'
        '401':
          description: Refresh token invalid/expired/revoked

  # ----- 6. LOGOUT -----
  /auth/logout:
    post:
      tags: [Auth]
      summary: Logout (current OR all devices)
      description: |
        Revokes refresh token(s).
        all_devices=true logs out from ALL devices.
        Audit: auth_logout event logged.
      operationId: logout
      security:
        - BearerAuth: []
      requestBody:
        required: false
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/LogoutRequest'
      responses:
        '204':
          description: Logout successful
        '401':
          description: Unauthorized

  # ----- 7. FORGOT PASSWORD -----
  /auth/forgot-password:
    post:
      tags: [Auth]
      summary: Initiate password recovery
      description: |
        Sends OTP for password reset. Always returns 200 (prevents enumeration).
        Rate limit: 3/hour per identifier.
      operationId: forgotPassword
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ForgotPasswordRequest'
      responses:
        '200':
          description: OTP sent (always · prevents enumeration)
        '429':
          description: Rate limit exceeded

  # ----- 8. RESET PASSWORD -----
  /auth/reset-password:
    post:
      tags: [Auth]
      summary: Reset password with OTP
      description: |
        Resets password. Invalidates ALL existing sessions (force re-login).
        Audit: auth_password_reset event logged.
      operationId: resetPassword
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ResetPasswordRequest'
      responses:
        '200':
          description: Password reset successful
        '400':
          description: Invalid OTP or weak password
        '429':
          description: Rate limit exceeded

  # ----- 9. LAWYER VERIFY BAR (OLS-specific) -----
  /auth/lawyer/verify-bar:
    post:
      tags: [Auth, OLS]
      summary: Submit Bar Council credentials (lawyers)
      description: |
        Lawyer-only endpoint. Submits Bar Council ID for verification.
        Triggers Bar Council API check. Auto-pause if license suspended/disbarred.
        PSS L4 minimum. STL ≥ 50 minimum.
        Audit: ols_lawyer_application_submitted event.
      operationId: verifyBar
      security:
        - BearerAuth: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/LawyerVerifyBarRequest'
      responses:
        '200':
          description: Verification initiated
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/LawyerVerifyBarResponse'
        '403':
          description: PSS level insufficient (must be L4+)
        '404':
          description: Bar Council ID not found in registry
        '409':
          description: Already verified

  # ----- 10. GET ME -----
  /auth/me:
    get:
      tags: [Auth]
      summary: Get current user profile
      description: |
        Returns full user profile including PSS · STL · role · lawyer credentials (if applicable).
        Cached: 60s.
      operationId: getMe
      security:
        - BearerAuth: []
      responses:
        '200':
          description: User profile
          content:
            application/json:
              schema:
                allOf:
                  - $ref: '#/components/schemas/SuccessEnvelope'
                  - type: object
                    properties:
                      data:
                        $ref: '#/components/schemas/UserProfile'
        '401':
          description: Unauthorized
```

---

## 3. RBAC PERMISSIONS PER ENDPOINT

| Endpoint | Permission Required | PSS Min | STL Min | Risk |
|----------|---------------------|:-------:|:-------:|:----:|
| POST /auth/signup | `auth.signup` (public) | 0 | 0 | Low |
| POST /auth/otp/send | `auth.otp.send` (public) | 0 | 0 | Low |
| POST /auth/otp/verify | `auth.otp.verify` (public) | 0 | 0 | Low |
| POST /auth/login | `auth.login` | 1 | 0 | Low |
| POST /auth/refresh | `auth.refresh` (token-based) | — | — | Low |
| POST /auth/logout | `auth.logout` | 1 | 0 | Low |
| POST /auth/forgot-password | `auth.recovery` (public) | 0 | 0 | Medium |
| POST /auth/reset-password | `auth.password.reset` | — | — | Medium |
| POST /auth/lawyer/verify-bar | `ols.lawyer.profile.create` | 4 | 50 | High · governance review |
| GET /auth/me | `auth.profile.read` | 1 | 0 | Low |

---

## 4. STL VALIDATION RULES

| Endpoint | STL Check | Action if Fail |
|----------|-----------|----------------|
| POST /auth/signup | None | — |
| POST /auth/login | None | — |
| POST /auth/lawyer/verify-bar | STL ≥ 50 | 403 AUTH_STL_SCORE_INSUFFICIENT |
| All authenticated | Account not banned · STL > 0 | 403 AUTH_ACCOUNT_BANNED |

STL impact on auth events:
- Successful login: 0 (neutral)
- Failed login (3+ in 24h): -2
- OTP fraud detected: -5
- Multi-account detected: -10
- Bar license verified: +5 (lawyers)
- Bar license suspended: -20 (lawyers)

---

## 5. GOVERNANCE VALIDATION

### Pre-Auth Governance Checks
- AML watchlist sync (daily) · hit → auto-suspend
- Country sanctions check (real-time) · sanctioned country → 403
- Multi-account fraud check (PSS rule)
- Geo-impossibility check (PK + USA login within 1h → OTP challenge)

### Post-Auth Governance Triggers
- Lawyer auth without Bar verification → DMO review queue
- 3+ failed logins → audit log + alert
- Refresh token reuse → revoke ALL sessions + alert
- Bar license expired → auto-pause profile + Bar Council notification

### Bar Council Compliance (OLS-specific)
- Daily license sync via Bar Council API
- Quarterly disciplinary report
- Real-time violation alerts → DMO Director + Bar Council notification

---

## 6. RATE LIMITS

| Endpoint | Per IP | Per Identifier | Per User |
|----------|:------:|:--------------:|:--------:|
| POST /auth/signup | 3/hour | — | — |
| POST /auth/otp/send | 10/hour | 5/hour | — |
| POST /auth/otp/verify | 30/hour | — | 10/hour |
| POST /auth/login | 5/min · 30/hour | — | 5/15min |
| POST /auth/refresh | 60/hour | — | 60/hour |
| POST /auth/logout | unlimited | — | unlimited |
| POST /auth/forgot-password | 3/hour | 3/hour | — |
| POST /auth/reset-password | 5/hour | — | 5/hour |
| POST /auth/lawyer/verify-bar | 5/day | — | 5/day |
| GET /auth/me | 100/min | — | 100/min |

Implemented via Redis sliding window. Rate limit response headers:
- `X-RateLimit-Limit`
- `X-RateLimit-Remaining`
- `X-RateLimit-Reset`
- HTTP 429 when exceeded

---

## 7. AUDIT LOGGING

Every auth event → `audit_logs` table with hash chain (per Schema 01).

### Logged Events
| Endpoint | Audit Event Type |
|----------|-------------------|
| POST /auth/signup (success) | `auth_signup` |
| POST /auth/login (success) | `auth_login_success` |
| POST /auth/login (failed) | `auth_login_failed` |
| POST /auth/logout | `auth_logout` |
| POST /auth/reset-password | `auth_password_reset` |
| POST /auth/otp/send | `auth_otp_sent` |
| POST /auth/otp/verify | `auth_otp_verified` |
| POST /auth/refresh (revoked token) | `auth_session_revoked` |
| Account locks (5 failed) | `auth_account_locked` |
| Account unlock | `auth_account_unlocked` |
| Fraud rule fires | `auth_fraud_detected` |
| POST /auth/lawyer/verify-bar | `ols_lawyer_application_submitted` |
| Bar verified | `ols_lawyer_bar_verified` |
| Bar rejected | `ols_lawyer_bar_rejected` |

### Audit Log Fields
- event_type
- user_id (subject)
- actor_id (who performed)
- ip_address
- device_fingerprint
- country_code
- pss_level_at_event
- stl_score_at_event
- metadata (sanitized)
- previous_event_hash
- current_event_hash
- created_at

---

## 8. ERROR RESPONSES

### Standard Error Codes
```
400 BAD_REQUEST · validation failed
401 UNAUTHORIZED · invalid credentials/token
403 FORBIDDEN · insufficient PSS/STL/permissions
404 NOT_FOUND · user/resource missing
409 CONFLICT · duplicate registration
423 LOCKED · account locked (failed login attempts)
429 TOO_MANY_REQUESTS · rate limit
500 INTERNAL_SERVER_ERROR
```

### Standard Error Codes (per ApiError schema · Section 2)
```
AUTH_INVALID_CREDENTIALS
AUTH_OTP_INVALID
AUTH_OTP_EXPIRED
AUTH_OTP_RATE_LIMIT
AUTH_ACCOUNT_LOCKED
AUTH_ACCOUNT_SUSPENDED
AUTH_ACCOUNT_BANNED
AUTH_PSS_LEVEL_INSUFFICIENT
AUTH_STL_SCORE_INSUFFICIENT
AUTH_DUPLICATE_REGISTRATION
AUTH_BAR_VERIFY_FAILED
AUTH_TOKEN_EXPIRED
AUTH_TOKEN_INVALID
AUTH_REFRESH_TOKEN_REVOKED
AUTH_RATE_LIMITED
VALIDATION_ERROR
GOVERNANCE_BLOCK
SERVER_ERROR
```

### Bilingual Error Messages
Every error response includes:
- `message` (English)
- `message_ur` (Urdu translation)
- `request_id` (trace · matches audit log)

Example:
```json
{
  "ok": false,
  "error": {
    "code": "AUTH_INVALID_CREDENTIALS",
    "message": "Invalid email/phone or password",
    "message_ur": "غلط ای میل/فون یا پاس ورڈ",
    "request_id": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

---

## 9. NOTIFICATIONS

| Event | Email (AWS SES) | SMS (Local PK) | In-App |
|-------|:---------------:|:--------------:|:------:|
| Signup welcome | ✅ | ✅ | — |
| OTP code | ✅ (backup) | ✅ (primary) | — |
| Email verification | ✅ | — | — |
| Password changed | ✅ | ✅ | ✅ (Phase 2) |
| New device login | ✅ | ✅ | ✅ (Phase 2) |
| Suspicious activity (urgent) | ✅ (1-min delay) | ✅ | ✅ (Phase 2) |
| Account locked | ✅ | ✅ | — |
| Bar license verified | ✅ | — | ✅ |
| Bar license expiring (30/14/7/1 days) | ✅ | ✅ | ✅ |
| Account banned | ✅ | — | — |

All notifications bilingual (EN/UR · Phase 1) · Arabic Phase 3.

---

## 10. EDGE CASES (per Auth Packet Section 11)

| Edge Case | API Response | Detail |
|-----------|--------------|--------|
| Phone already registered | 409 AUTH_DUPLICATE_REGISTRATION | Prompt login |
| Email already registered | 409 AUTH_DUPLICATE_REGISTRATION | Prompt login |
| OTP requested 6+/hour | 429 AUTH_OTP_RATE_LIMIT | 1-hour cooldown |
| OTP wrong 3+ times | 429 (locked OTP) | Regenerate required |
| Login during suspension | 403 AUTH_ACCOUNT_SUSPENDED | Contact support |
| Login during ban | 403 AUTH_ACCOUNT_BANNED | NO detail message |
| Lawyer login · expired Bar | 403 AUTH_BAR_VERIFY_FAILED | Renewal required |
| Login from 2 countries within 1h | 200 + force OTP | Geo anomaly |
| Same device · 2+ accounts in 24h | 200 + flag | DUP_DEVICE flag · DMO review |
| CNIC matches another active account | 403 GOVERNANCE_BLOCK | DOCUMENT_RECYCLE flag |
| Refresh token reuse after logout | 401 + revoke all sessions | Alert user |
| Bar Council API down | 200 + `manual_review` status | Cached license check |
| AML watchlist hit | 403 + auto-suspend | 30-day Compliance review |

---

## 11. SECURITY HEADERS (per Helmet.js · Backend Workflow)

All responses include:
```
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Content-Security-Policy: default-src 'self'
Referrer-Policy: no-referrer
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

Token endpoints additionally:
```
Cache-Control: no-store, no-cache
Pragma: no-cache
```

---

## 12. AI RESTRICTIONS

Per Auth Packet Section 9 + AI Ocean concept:

### AI ALLOWED in auth flow
- ✅ Fraud detection (anomaly scoring)
- ✅ Risk classification (login risk score 0-100)
- ✅ Document OCR (CNIC verification assist)
- ✅ Face liveness check
- ✅ Behavioral analysis

### AI FORBIDDEN in auth flow
- ❌ Auto-approve lawyer onboarding (governance gate required)
- ❌ Bypass Bar Council verification
- ❌ Override PSS level decisions
- ❌ Generate fake credentials
- ❌ Impersonate users
- ❌ Predict legal outcomes from auth data

Every AI auth decision → audit log entry with model version · features · output · confidence · human override tracking.

---

## 13. FRONTEND INTEGRATION GUIDE

### Token Storage
- **Access token:** Memory only (NOT localStorage · per CLAUDE.md hard rule)
- **Refresh token:** httpOnly · Secure · SameSite=Strict cookie

### Token Refresh Flow
```javascript
// Pseudo-code · refresh on 401
async function fetchWithAuth(url, options) {
  let response = await fetch(url, { ...options, headers: { Authorization: `Bearer ${accessToken}` }});
  if (response.status === 401) {
    accessToken = await refreshAccessToken();
    response = await fetch(url, { ...options, headers: { Authorization: `Bearer ${accessToken}` }});
  }
  return response;
}
```

### Locale Header
Frontend sends user language preference:
```
Accept-Language: en-US,en;q=0.9,ur;q=0.8
```
Backend uses for `message_ur` toggle.

### CSRF Protection
- POST/PUT/DELETE require `X-CSRF-Token` header
- Token rotated per session

---

## 14. TESTING REQUIREMENTS (per Backend Dev Workflow Section 8)

### Unit Tests (≥80% coverage)
- Password hashing (bcrypt round-trip)
- JWT generation + validation
- OTP generation + verification
- Rate limiter logic
- PSS gate middleware
- STL gate middleware

### Integration Tests
- Full signup → OTP → verify → login flow
- Lawyer apply → Bar API → verified → activated
- Forgot password → OTP → reset
- Suspicious activity → lock → DMO review
- Session refresh + revoke

### E2E (Playwright · per W4-T07)
- Client signup + first login
- Lawyer application + Bar verification
- Login from new device + OTP challenge
- Account recovery from lockout

### Security (per W4-T08 pentest)
- SQL injection on login
- JWT tampering detection
- Brute force protection (account lock)
- Session fixation
- CSRF on auth endpoints
- Rate limit bypass attempts

### Contract Tests (Swagger validation)
- All 10 endpoints match this OpenAPI spec
- Response schemas validated against schema definitions
- Error codes from defined list only

---

## 🔗 BINDING REFERENCES

- `OLS-LAW-UNIFIED.md` v1.0 (Master Canonical · Phase 0)
- `01-AUTH-SYSTEM-PACKET.md` v1.0 (this implements packet Section 5)
- `01-USER-RBAC-PRISMA-SCHEMA.md` v1.0 (DB tables this references)
- `01-BACKEND-DEVELOPMENT-WORKFLOW.md` v1.0 (API standards · validation)
- `EHB-MASTER-MISSION-LOCK-V1.md` v1.0
- `STL-SCORE-MAPPING-V2.md` (STL dual-mode)
- `EHB-INTEGRATIONS.md` (AWS SES + Local PK SMS · Round 16)
- `_planning/W3-PAYMENT-TICKETS.md` (W3 uses these auth APIs)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase E.8 · API Module 1 of 14)** — Created. 10 Auth API endpoints in OpenAPI 3.0 format · production-ready · frontend/backend sync-ready · 15 sample error codes · bilingual messages (EN/UR) · RBAC permissions matrix · STL validation rules · governance validation · rate limits · audit logging · 12 edge cases · security headers · AI restrictions · frontend integration guide · testing requirements.

---

*OLS API 01 · Auth API Swagger Contracts · v1.0 LOCKED 2026-05-08 · "Production OpenAPI 3.0 · 10 endpoints · Backend implements + Frontend consumes from same contract."*
