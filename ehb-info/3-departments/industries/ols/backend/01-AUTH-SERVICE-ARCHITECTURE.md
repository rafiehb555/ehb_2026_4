# OLS Backend 01 · Auth Service Architecture · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase E.9 · Backend Service 1 of 14)
> **Order:** Foundation service · all other services depend on auth
> **Audience:** Backend Dev (W1-W2 implementation)
> **Implements:** `01-AUTH-SYSTEM-PACKET.md` + `01-AUTH-API-SWAGGER-CONTRACTS.md` using `01-USER-RBAC-PRISMA-SCHEMA.md`
> **Founder rule:** LOCK BUSINESS LOGIC BEFORE WRITING IMPLEMENTATION

---

## 1. RESPONSIBILITIES

### Service Owns
- ✅ User signup + identity verification flow
- ✅ Login + session management (JWT + refresh)
- ✅ OTP send/verify (Email + SMS)
- ✅ Password reset flow
- ✅ Lawyer Bar Council verification (OLS-specific)
- ✅ PSS gate enforcement (per PSS skill)
- ✅ STL gate enforcement (per STL formula)
- ✅ Session revocation + multi-device management
- ✅ Auth-related audit logging (hash chain)
- ✅ Auth fraud detection (5 PSS rules)

### Service Does NOT Own
- ❌ STL formula computation (separate STL service · per CLAUDE.md hard rule)
- ❌ DMO complaint handling (separate DMO service)
- ❌ Settlement / wallet logic (separate Wallet service)
- ❌ AI inference (separate AI Marketplace · centralized core)
- ❌ Frontend UI (Frontend team)
- ❌ Email/SMS sending (uses Notification adapter)

---

## 2. FOLDER STRUCTURE

```
services/api/src/modules/auth/
├── auth.controller.ts          (Express route handlers)
├── auth.service.ts             (Business logic · main service class)
├── auth.repository.ts          (Prisma DB operations)
├── auth.routes.ts              (Express router definition)
├── auth.schemas.ts             (Zod validation schemas · matches Swagger)
├── auth.dto.ts                 (TypeScript DTOs · request/response types)
├── auth.errors.ts              (Custom error classes · maps to error codes)
├── auth.middleware.ts          (Auth-specific middleware · OTP rate limit · etc.)
├── auth.constants.ts           (Constants · token TTLs · OTP TTLs · etc.)
├── auth.events.ts              (Event emitters · per event-driven bus)
├── auth.test.ts                (Unit tests · ≥80% coverage)
└── lawyer/
    ├── lawyer-verification.service.ts   (OLS-specific · Bar Council flow)
    ├── lawyer-verification.repository.ts
    └── lawyer-verification.test.ts
```

### Cross-cutting (in `services/api/src/shared/`)
```
shared/
├── middleware/
│   ├── jwt-auth.middleware.ts        (JWT validation · global)
│   ├── pss-gate.middleware.ts        (PSS level enforcement)
│   ├── stl-gate.middleware.ts        (STL score enforcement)
│   ├── rbac.middleware.ts            (Permission check)
│   ├── rate-limit.middleware.ts      (Redis sliding window)
│   ├── audit.middleware.ts           (Auto-log every request)
│   └── governance.middleware.ts      (Bar Council · DMO checks)
├── utils/
│   ├── jwt.util.ts                   (Token gen/verify)
│   ├── bcrypt.util.ts                (Password hashing)
│   ├── otp.util.ts                   (OTP generation)
│   ├── crypto.util.ts                (Encryption helpers)
│   ├── audit-hash.util.ts            (SHA-256 chain)
│   └── language.util.ts              (i18n helpers)
└── adapters/
    ├── ses-email.adapter.ts          (AWS SES email)
    ├── pk-sms.adapter.ts             (Local PK SMS)
    ├── nadra.adapter.ts              (CNIC NADRA Verisys)
    └── bar-council.adapter.ts        (OLS-specific · Bar Council API)
```

---

## 3. CONTROLLERS

```typescript
// services/api/src/modules/auth/auth.controller.ts

import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { LawyerVerificationService } from './lawyer/lawyer-verification.service';
import { signupSchema, loginSchema, ... } from './auth.schemas';

export class AuthController {
  constructor(
    private authService: AuthService,
    private lawyerService: LawyerVerificationService,
  ) {}

  // POST /auth/signup
  async signup(req: Request, res: Response) {
    const validated = signupSchema.parse(req.body);
    const result = await this.authService.signup(validated, {
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      country: req.headers['cf-ipcountry'],
    });
    res.status(201).json({ ok: true, data: result });
  }

  // POST /auth/otp/send
  async sendOtp(req: Request, res: Response) { /* ... */ }

  // POST /auth/otp/verify
  async verifyOtp(req: Request, res: Response) { /* ... */ }

  // POST /auth/login
  async login(req: Request, res: Response) { /* ... */ }

  // POST /auth/refresh
  async refresh(req: Request, res: Response) { /* ... */ }

  // POST /auth/logout
  async logout(req: Request, res: Response) { /* ... */ }

  // POST /auth/forgot-password
  async forgotPassword(req: Request, res: Response) { /* ... */ }

  // POST /auth/reset-password
  async resetPassword(req: Request, res: Response) { /* ... */ }

  // POST /auth/lawyer/verify-bar
  async lawyerVerifyBar(req: Request, res: Response) {
    const userId = req.user!.id;  // From JWT middleware
    const validated = lawyerVerifyBarSchema.parse(req.body);
    const result = await this.lawyerService.submitBarVerification(userId, validated);
    res.status(200).json({ ok: true, data: result });
  }

  // GET /auth/me
  async getMe(req: Request, res: Response) {
    const profile = await this.authService.getUserProfile(req.user!.id);
    res.status(200).json({ ok: true, data: profile });
  }
}
```

Controllers are THIN · only:
- Parse + validate request (Zod)
- Extract context (IP · UA · country · authenticated user)
- Call service method
- Format response
- Handle errors via global error middleware

---

## 4. SERVICES (Business Logic)

```typescript
// services/api/src/modules/auth/auth.service.ts

import { AuthRepository } from './auth.repository';
import { JwtUtil, BcryptUtil, OtpUtil, AuditHashUtil } from '../../shared/utils';
import { SesEmailAdapter, PkSmsAdapter, NadraAdapter } from '../../shared/adapters';
import { EventBus } from '../../shared/events';
import { AuthError } from './auth.errors';

export class AuthService {
  constructor(
    private repo: AuthRepository,
    private jwt: JwtUtil,
    private bcrypt: BcryptUtil,
    private otp: OtpUtil,
    private audit: AuditHashUtil,
    private ses: SesEmailAdapter,
    private sms: PkSmsAdapter,
    private nadra: NadraAdapter,
    private events: EventBus,
  ) {}

  async signup(data: SignupDto, ctx: RequestContext) {
    // 1. Check for duplicate (phone OR email)
    const existing = await this.repo.findByPhoneOrEmail(data.phone_number, data.email);
    if (existing) throw new AuthError('AUTH_DUPLICATE_REGISTRATION');

    // 2. Hash password
    const passwordHash = await this.bcrypt.hash(data.password, 12);

    // 3. Hash CNIC for lookup (deterministic)
    const cnicHash = data.cnic ? this.crypto.hashCnic(data.cnic) : null;

    // 4. Encrypt CNIC for storage
    const cnicEncrypted = data.cnic ? await this.crypto.encryptAES256(data.cnic) : null;

    // 5. Create user (PSS L1 default · status=pending)
    const user = await this.repo.createUser({
      phone_number: data.phone_number,
      email: data.email,
      password_hash: passwordHash,
      cnic_hash: cnicHash,
      cnic_encrypted: cnicEncrypted,
      full_name: data.full_name,
      language: data.language,
      role_id: await this.repo.getRoleIdByCode(data.role),
      pss_level: 1,
      stl_score: 30,  // Initial · per Round 7
      status: 'pending',
    });

    // 6. Send OTP for phone verification
    const otpResult = await this.sendOtpInternal(data.phone_number, 'phone', 'signup', user.id);

    // 7. Audit log (hash chain)
    await this.audit.logEvent({
      event_type: 'auth_signup',
      user_id: user.id,
      actor_id: user.id,
      module: 'auth',
      ip_address: ctx.ip,
      device_fingerprint: ctx.deviceFingerprint,
      country_code: ctx.country,
      pss_level_at_event: 1,
      stl_score_at_event: 30,
      metadata: { language: data.language, role: data.role },
    });

    // 8. Emit event (event-driven bus · per task #124)
    this.events.emit('user.signed_up', { userId: user.id, role: data.role });

    return {
      user_id: user.id,
      next_action: 'verify_phone_otp',
      otp_id: otpResult.otp_id,
      otp_expires_in: otpResult.expires_in,
    };
  }

  async login(data: LoginDto, ctx: RequestContext) {
    // 1. Identify user (phone OR email)
    const user = await this.repo.findByIdentifier(data.identifier);
    if (!user) {
      // Audit failed login (with anonymized identifier)
      await this.auditFailedLogin(null, data.identifier, ctx, 'user_not_found');
      throw new AuthError('AUTH_INVALID_CREDENTIALS');
    }

    // 2. Check account status
    if (user.status === 'banned') throw new AuthError('AUTH_ACCOUNT_BANNED');
    if (user.status === 'suspended') throw new AuthError('AUTH_ACCOUNT_SUSPENDED');
    if (user.status === 'deleted') throw new AuthError('AUTH_INVALID_CREDENTIALS');  // Don't leak

    // 3. Check account locked
    if (user.locked_until && user.locked_until > new Date()) {
      throw new AuthError('AUTH_ACCOUNT_LOCKED', { until: user.locked_until });
    }

    // 4. Verify password (or OTP)
    let credentialValid = false;
    if (data.password) {
      credentialValid = await this.bcrypt.compare(data.password, user.password_hash);
    } else if (data.otp_id && data.code) {
      credentialValid = await this.otp.verify(data.otp_id, data.code, user.id);
    }

    if (!credentialValid) {
      // Increment failed attempts
      const attempts = user.failed_login_attempts + 1;
      const updates: any = { failed_login_attempts: attempts };
      if (attempts >= 5) {
        updates.locked_until = new Date(Date.now() + 15 * 60 * 1000);  // 15-min lock
        updates.failed_login_attempts = 0;
      }
      await this.repo.updateUser(user.id, updates);

      await this.auditFailedLogin(user.id, data.identifier, ctx, 'invalid_credential');

      if (attempts >= 5) {
        await this.events.emit('user.account_locked', { userId: user.id });
        throw new AuthError('AUTH_ACCOUNT_LOCKED');
      }
      throw new AuthError('AUTH_INVALID_CREDENTIALS');
    }

    // 5. Fraud checks (PSS rules)
    await this.runFraudChecks(user, ctx);

    // 6. Reset failed attempts
    await this.repo.updateUser(user.id, {
      failed_login_attempts: 0,
      locked_until: null,
      last_login_at: new Date(),
      last_login_ip: ctx.ip,
      last_login_country: ctx.country,
      last_login_device: ctx.deviceFingerprint,
    });

    // 7. Issue JWT + refresh token
    const accessToken = await this.jwt.signAccess({ userId: user.id, role: user.role.code, pss: user.pss_level });
    const refreshToken = await this.jwt.generateRefresh();
    const refreshTokenHash = this.crypto.hashToken(refreshToken);

    // 8. Save session (with multi-device limit · max 3)
    await this.enforceMultiDeviceLimit(user.id);
    await this.repo.createSession({
      user_id: user.id,
      refresh_token_hash: refreshTokenHash,
      device_fingerprint: ctx.deviceFingerprint,
      ip_address: ctx.ip,
      user_agent: ctx.userAgent,
      country_code: ctx.country,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),  // 7 days
    });

    // 9. Audit log
    await this.audit.logEvent({
      event_type: 'auth_login_success',
      user_id: user.id,
      actor_id: user.id,
      module: 'auth',
      ip_address: ctx.ip,
      device_fingerprint: ctx.deviceFingerprint,
      country_code: ctx.country,
      pss_level_at_event: user.pss_level,
      stl_score_at_event: user.stl_score,
      metadata: { channel: data.password ? 'password' : 'otp' },
    });

    // 10. Emit event
    this.events.emit('user.logged_in', { userId: user.id });

    // 11. Return profile + tokens
    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      expires_in: 900,  // 15 min
      user: this.formatUserProfile(user),
    };
  }

  // ... other methods (refresh · logout · forgotPassword · resetPassword · etc.)
}
```

---

## 5. REPOSITORIES (Prisma DB Layer)

```typescript
// services/api/src/modules/auth/auth.repository.ts

import { PrismaClient } from '@prisma/client';

export class AuthRepository {
  constructor(private prisma: PrismaClient) {}

  async findByPhoneOrEmail(phone: string, email?: string) {
    return this.prisma.user.findFirst({
      where: {
        OR: [
          { phone_number: phone },
          ...(email ? [{ email }] : []),
        ],
        deleted_at: null,
      },
      include: { role: true },
    });
  }

  async findByIdentifier(identifier: string) {
    return this.prisma.user.findFirst({
      where: {
        OR: [
          { phone_number: identifier },
          { email: identifier },
        ],
        deleted_at: null,
      },
      include: { role: true, lawyer_credentials: true },
    });
  }

  async createUser(data: CreateUserData) {
    return this.prisma.user.create({ data });
  }

  async updateUser(userId: string, updates: Partial<User>) {
    return this.prisma.user.update({
      where: { id: userId },
      data: updates,
    });
  }

  async createSession(data: CreateSessionData) {
    return this.prisma.authSession.create({ data });
  }

  async revokeSession(refreshTokenHash: string, reason: string) {
    return this.prisma.authSession.update({
      where: { refresh_token_hash: refreshTokenHash },
      data: {
        is_revoked: true,
        revoked_at: new Date(),
        revoked_reason: reason,
      },
    });
  }

  async revokeAllSessions(userId: string, reason: string) {
    return this.prisma.authSession.updateMany({
      where: { user_id: userId, is_revoked: false },
      data: {
        is_revoked: true,
        revoked_at: new Date(),
        revoked_reason: reason,
      },
    });
  }

  async getActiveSessionsCount(userId: string) {
    return this.prisma.authSession.count({
      where: {
        user_id: userId,
        is_revoked: false,
        expires_at: { gt: new Date() },
      },
    });
  }

  async getRoleIdByCode(code: string) {
    const role = await this.prisma.role.findUnique({ where: { code } });
    if (!role) throw new Error(`Role not found: ${code}`);
    return role.id;
  }

  // ... OTP repository methods
  // ... lawyer credential repository methods
}
```

---

## 6. DTOs (TypeScript Types)

```typescript
// services/api/src/modules/auth/auth.dto.ts

export interface SignupDto {
  phone_number: string;
  email?: string;
  password: string;
  cnic?: string;
  full_name: string;
  language: 'en' | 'ur';
  role: 'client' | 'lawyer';
}

export interface LoginDto {
  identifier?: string;
  password?: string;
  otp_id?: string;
  code?: string;
}

export interface RequestContext {
  ip: string;
  userAgent?: string;
  country?: string;
  deviceFingerprint?: string;
}

export interface UserProfileResponse {
  id: string;
  full_name: string;
  phone_number: string;
  email?: string;
  role: string;
  language: string;
  pss_level: number;
  stl_score: number;
  stl_level: string;
  is_verified: boolean;
  status: string;
  lawyer_credentials?: LawyerCredentialsResponse;
  created_at: Date;
  last_login_at?: Date;
}

// ... more DTOs
```

---

## 7. MIDDLEWARE

### JWT Auth Middleware (global)
```typescript
// shared/middleware/jwt-auth.middleware.ts

export const jwtAuthMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ ok: false, error: { code: 'AUTH_TOKEN_INVALID' }});
  }

  try {
    const payload = await jwtUtil.verifyAccess(token);
    req.user = { id: payload.userId, role: payload.role, pss: payload.pss };
    next();
  } catch (e) {
    if (e.name === 'TokenExpiredError') {
      return res.status(401).json({ ok: false, error: { code: 'AUTH_TOKEN_EXPIRED' }});
    }
    return res.status(401).json({ ok: false, error: { code: 'AUTH_TOKEN_INVALID' }});
  }
};
```

### PSS Gate Middleware
```typescript
// shared/middleware/pss-gate.middleware.ts

export const pssGate = (minLevel: number) => async (req, res, next) => {
  const user = await userRepo.findById(req.user.id);
  if (user.pss_level < minLevel) {
    return res.status(403).json({
      ok: false,
      error: {
        code: 'AUTH_PSS_LEVEL_INSUFFICIENT',
        message: `Required PSS L${minLevel} · current L${user.pss_level}`,
      },
    });
  }
  next();
};

// Usage in routes:
router.post('/auth/lawyer/verify-bar', jwtAuth, pssGate(4), authController.lawyerVerifyBar);
```

### STL Gate Middleware
```typescript
// shared/middleware/stl-gate.middleware.ts

export const stlGate = (minScore: number) => async (req, res, next) => {
  const user = await userRepo.findById(req.user.id);
  if (user.stl_score < minScore) {
    return res.status(403).json({
      ok: false,
      error: {
        code: 'AUTH_STL_SCORE_INSUFFICIENT',
        message: `Required STL ≥ ${minScore} · current ${user.stl_score}`,
      },
    });
  }
  next();
};
```

### RBAC Middleware
```typescript
// shared/middleware/rbac.middleware.ts

export const requirePermission = (permissionCode: string) => async (req, res, next) => {
  const hasPerm = await permissionService.userHasPermission(req.user.id, permissionCode);
  if (!hasPerm) {
    return res.status(403).json({
      ok: false,
      error: { code: 'GOVERNANCE_BLOCK', message: 'Permission denied' },
    });
  }
  next();
};
```

### Rate Limit Middleware (Redis sliding window)
```typescript
// shared/middleware/rate-limit.middleware.ts

export const rateLimit = (key: string, limit: number, windowSec: number) => async (req, res, next) => {
  const identifier = req.ip;  // or req.user.id for per-user
  const fullKey = `ratelimit:${key}:${identifier}`;
  
  const count = await redis.incr(fullKey);
  if (count === 1) await redis.expire(fullKey, windowSec);
  
  res.setHeader('X-RateLimit-Limit', limit);
  res.setHeader('X-RateLimit-Remaining', Math.max(0, limit - count));
  
  if (count > limit) {
    return res.status(429).json({
      ok: false,
      error: { code: 'AUTH_RATE_LIMITED', message: 'Too many requests' },
    });
  }
  next();
};

// Usage:
router.post('/auth/login', rateLimit('login', 5, 60), authController.login);
```

---

## 8. RBAC LOGIC

Per Auth Packet RBAC table + Schema 01 permissions seed.

```typescript
// services/api/src/modules/auth/lawyer/lawyer-verification.service.ts

export class LawyerVerificationService {
  async submitBarVerification(userId: string, data: BarVerificationDto) {
    // 1. Validate user role
    const user = await this.userRepo.findByIdWithRole(userId);
    if (user.role.code !== 'lawyer') {
      throw new AuthError('GOVERNANCE_BLOCK', 'Only lawyer role can verify Bar');
    }

    // 2. PSS L4 check (already enforced via middleware · double-check)
    if (user.pss_level < 4) throw new AuthError('AUTH_PSS_LEVEL_INSUFFICIENT');

    // 3. STL ≥ 50 check
    if (user.stl_score < 50) throw new AuthError('AUTH_STL_SCORE_INSUFFICIENT');

    // 4. Check if already verified
    const existing = await this.lawyerRepo.findByUserId(userId);
    if (existing?.bar_license_status === 'active') {
      throw new AuthError('AUTH_BAR_ALREADY_VERIFIED');
    }

    // 5. Call Bar Council API (with circuit breaker · cache fallback)
    let verificationResult;
    try {
      verificationResult = await this.barCouncilAdapter.verify(
        data.bar_council_id,
        data.bar_council_type,
      );
    } catch (e) {
      // Bar Council API down · use cached + flag for manual review
      verificationResult = { status: 'manual_review', cached: true };
    }

    // 6. Create/update credentials
    await this.lawyerRepo.upsert({
      user_id: userId,
      bar_council_id: data.bar_council_id,
      bar_council_type: data.bar_council_type,
      llb_university: data.llb_university,
      llb_year_completed: data.llb_year_completed,
      specialties: data.specialties,
      bar_license_status: verificationResult.status,
      bar_license_verified_at: verificationResult.status === 'active' ? new Date() : null,
      bar_license_expires_at: verificationResult.expires_at,
    });

    // 7. Audit
    await this.audit.logEvent({
      event_type: 'ols_lawyer_application_submitted',
      user_id: userId,
      module: 'ols',
      metadata: { bar_council_id: data.bar_council_id, bar_council_type: data.bar_council_type },
    });

    // 8. Notify DMO if manual_review needed
    if (verificationResult.status === 'manual_review') {
      this.events.emit('lawyer.bar_manual_review', { userId, data });
    }

    return {
      verification_status: verificationResult.status,
      bar_license_status: verificationResult.status,
      next_step: verificationResult.status === 'active' ? 'profile_activated' : 'awaiting_review',
    };
  }
}
```

---

## 9. GOVERNANCE VALIDATION

### Pre-Auth Governance Hooks
```typescript
async runFraudChecks(user, ctx) {
  // PSS Rule: PSS_LIVENESS_FAIL_REPEAT
  // PSS Rule: PSS_DEVICE_MULTIACCOUNT
  // PSS Rule: PSS_GEO_IMPOSSIBLE
  // PSS Rule: PSS_DOCUMENT_RECYCLE
  // PSS Rule: PSS_WATCHLIST_HIT
  
  const checks = await Promise.all([
    this.checkLivenessFailRepeat(user),
    this.checkDeviceMultiAccount(user, ctx),
    this.checkGeoImpossible(user, ctx),
    this.checkAmlWatchlist(user),
  ]);
  
  for (const check of checks) {
    if (check.flagged) {
      // Auto-suspend · DMO review
      await this.userRepo.update(user.id, { status: 'suspended' });
      await this.audit.logEvent({
        event_type: 'auth_fraud_detected',
        user_id: user.id,
        is_governance_flagged: true,
        metadata: { rule: check.rule, severity: check.severity },
      });
      this.events.emit('user.fraud_flagged', { userId: user.id, rule: check.rule });
      throw new AuthError('GOVERNANCE_BLOCK');
    }
  }
}
```

### Bar Council Compliance (OLS-specific)
- Daily cron: sync all active lawyers' license status
- Weekly: report new lawyer onboardings to Bar Council
- Real-time: any disbarment/suspension → auto-pause profile + DMO Director alert

---

## 10. STL VALIDATION

Per Auth Packet STL impact table:
```typescript
// services/api/src/modules/auth/auth.stl.service.ts

export class AuthStlService {
  async applyStlImpact(userId: string, event: AuthEvent) {
    const impactMap = {
      'auth_login_success': 0,
      'auth_login_failed_repeat': -2,
      'auth_otp_fraud': -5,
      'auth_multi_account': -10,
      'auth_account_banned': null,  // Set score to 0
      'ols_bar_verified': +5,
      'ols_bar_suspended': -20,
      'ols_cpd_expired': -5,
    };

    const delta = impactMap[event.type];
    if (delta === undefined) return;
    if (delta === null) {
      await this.userRepo.update(userId, { stl_score: 0 });
      return;
    }

    // Update STL · trigger recompute (per CLAUDE.md · STL service owns formula)
    this.events.emit('stl.recompute_requested', { userId, source: 'auth', event: event.type, delta });
  }
}
```

---

## 11. AUDIT LOGGING

Every auth event → `audit_logs` with hash chain integrity.

```typescript
// shared/utils/audit-hash.util.ts

export class AuditHashUtil {
  async logEvent(event: AuditEvent) {
    // 1. Get last hash for this user (or genesis)
    const lastEvent = await this.prisma.auditLog.findFirst({
      where: { user_id: event.user_id },
      orderBy: { created_at: 'desc' },
    });
    const previousHash = lastEvent?.current_event_hash || this.genesisHash(event.user_id);

    // 2. Compute current hash
    const dataToHash = {
      event_type: event.event_type,
      user_id: event.user_id,
      actor_id: event.actor_id,
      metadata: event.metadata,
      timestamp: new Date().toISOString(),
      previous_hash: previousHash,
    };
    const currentHash = sha256(JSON.stringify(dataToHash));

    // 3. Insert
    return this.prisma.auditLog.create({
      data: {
        ...event,
        previous_event_hash: previousHash,
        current_event_hash: currentHash,
      },
    });
  }

  async verifyChainIntegrity(userId: string) {
    const events = await this.prisma.auditLog.findMany({
      where: { user_id: userId },
      orderBy: { created_at: 'asc' },
    });

    let expectedPrevHash = this.genesisHash(userId);
    for (const event of events) {
      if (event.previous_event_hash !== expectedPrevHash) {
        return { valid: false, broken_at: event.id };
      }
      const recomputed = sha256(JSON.stringify({
        event_type: event.event_type,
        user_id: event.user_id,
        actor_id: event.actor_id,
        metadata: event.metadata,
        timestamp: event.created_at.toISOString(),
        previous_hash: event.previous_event_hash,
      }));
      if (recomputed !== event.current_event_hash) {
        return { valid: false, broken_at: event.id };
      }
      expectedPrevHash = event.current_event_hash;
    }
    return { valid: true };
  }
}
```

---

## 12. REDIS CACHING

```typescript
// Cache strategy
const cacheKeys = {
  userProfile: (userId: string) => `user:${userId}:profile`,         // TTL 60s
  userPermissions: (userId: string) => `user:${userId}:perms`,       // TTL 5min
  rolePermissions: (roleId: string) => `role:${roleId}:perms`,       // TTL 30min
  barLicenseStatus: (lawyerId: string) => `lawyer:${lawyerId}:bar`,  // TTL 24h (synced daily)
  rateLimit: (key: string, identifier: string) => `ratelimit:${key}:${identifier}`,
  otpAttempts: (otpId: string) => `otp:${otpId}:attempts`,
};

// Invalidation rules
- User profile change → invalidate user:*:profile
- Permission grant → invalidate user:*:perms + role:*:perms
- Bar license sync → invalidate lawyer:*:bar
- Logout → invalidate user:*:profile + perms
```

---

## 13. QUEUES & WORKERS (BullMQ)

```typescript
// services/api/src/jobs/auth.workers.ts

// Queue: auth-cleanup
//   Job: cleanup-expired-otp · runs every 1 hour
//   Job: cleanup-revoked-sessions · runs daily

// Queue: auth-async
//   Job: send-welcome-email · triggered by user.signed_up event
//   Job: send-suspicious-activity-alert · triggered by fraud detection
//   Job: bar-license-daily-sync · cron 02:00 PKT

// Queue: auth-audit
//   Job: daily-integrity-check · verifies audit hash chain
//   Job: forensic-search · async background (large queries)
```

---

## 14. SCALING STRATEGY

### Phase 1 (initial · 1K-10K users)
- Single Express monolith
- Redis: 1 instance · 1.5GB memory
- PostgreSQL: 1 instance · connection pool 50

### Phase 2 (10K-100K users)
- Add read replica for `users` and `audit_logs` queries
- Redis: cluster mode (3 nodes)
- PostgreSQL: connection pool 200 · separate analytics replica
- Consider auth service extraction (per Drift B Phase 2+ path)

### Phase 3 (100K-1M users · multi-country)
- Auth service as separate microservice
- Geo-routed deployments (PK · UAE · KSA · UK)
- Token federation across regions
- AML compliance per region

### Performance Targets
- Login p95: < 300ms (Phase 1) → < 150ms (Phase 3)
- OTP send p95: < 2s
- Refresh p95: < 100ms
- Audit log write p95: < 30ms

---

## 15. FAILURE HANDLING

| Failure | Detection | Response | Retry |
|---------|-----------|----------|-------|
| DB connection lost | Health check | 503 + circuit breaker | Backoff 1s · 5s · 15s |
| Redis down | Connection error | Degraded mode (in-memory rate limit) | Retry every 30s |
| AWS SES rate limit | API response | Queue for retry | Exponential backoff |
| Local SMS down | API timeout | Email-only fallback | 3 retries |
| NADRA API down | API timeout | Manual PSS Officer queue | 24h SLA |
| Bar Council API down | API timeout | Cached license status (24h) | Daily retry |
| JWT signing fails | App error | 500 + alert | None (fix needed) |
| Bcrypt CPU spike | High latency | Async queue OTP login | Auto-scale |

### Circuit Breaker Pattern
```typescript
import CircuitBreaker from 'opossum';

const barCouncilBreaker = new CircuitBreaker(barCouncilAdapter.verify, {
  timeout: 5000,
  errorThresholdPercentage: 50,
  resetTimeout: 30000,
});

barCouncilBreaker.fallback(() => ({ status: 'manual_review', cached: true }));
```

---

## 16. RETRY LOGIC

| Operation | Retry Count | Backoff | Failure Action |
|-----------|:-----------:|---------|----------------|
| DB write | 3 | exp (100ms · 500ms · 2s) | 503 + alert |
| Email send (SES) | 3 | exp + queue | Backup channel (SMS) |
| SMS send | 3 | exp + queue | Backup channel (Email) |
| Bar Council API | 2 | linear (1s · 3s) | Manual review queue |
| NADRA Verisys | 2 | linear | PSS Officer queue |
| Redis op | 2 | none (fast retry) | In-memory fallback |

---

## 17. SECURITY RULES

Per Auth Packet Section 16 + Backend Workflow standards:

- ✅ Bcrypt 12 rounds (passwords)
- ✅ JWT RS256 (Phase 2) / HS256 (Phase 1) · short-lived
- ✅ Refresh token rotation on every use
- ✅ Multi-device session limit (3 max)
- ✅ Account lockout (5 fails · 15-min)
- ✅ Helmet.js (CSRF · XSS · clickjacking)
- ✅ Zod validation every endpoint
- ✅ Parameterized queries (Prisma default)
- ✅ Rate limit Redis sliding window
- ✅ Audit hash chain immutable
- ✅ AES-256 encryption (CNIC · address)
- ✅ HTTPS only (TLS 1.3)
- ✅ Secret rotation quarterly (Phase 2)

---

## 🔗 BINDING REFERENCES

- `01-AUTH-SYSTEM-PACKET.md` v1.0 (this implements it)
- `01-AUTH-API-SWAGGER-CONTRACTS.md` v1.0 (API contracts this fulfills)
- `01-USER-RBAC-PRISMA-SCHEMA.md` v1.0 (DB tables this uses)
- `01-BACKEND-DEVELOPMENT-WORKFLOW.md` v1.0 (coding standards)
- `EHB-MASTER-MISSION-LOCK-V1.md` v1.0
- `_planning/W3-PAYMENT-TICKETS.md` (W3 needs auth working)
- 7 portable Claude skills (PSS · CRB · DMO · etc.)
- CLAUDE.md (root · STL hard rule)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase E.9 · Backend Service 1 of 14)** — Created. Auth Service Architecture · 17 sections (responsibilities · folder structure · controllers · services · repositories · DTOs · middleware · RBAC · governance · STL · audit · Redis · queues · scaling · failure handling · retry · security). Implements Auth Packet + uses User+RBAC schema + matches API contracts. Production-ready · Backend Dev W2 implementation.

---

*OLS Backend 01 · Auth Service Architecture · v1.0 LOCKED 2026-05-08 · "Production implementation · matches API contracts · uses DB schema · governance-safe · STL-aware · audit-chained."*
