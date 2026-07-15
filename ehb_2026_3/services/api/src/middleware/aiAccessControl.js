/**
 * AI Access Control + Quota Middleware
 *
 * Enforces (4 gates):
 *  1. Auth (logged-in)
 *  2. AI Level gate per AI-LEVEL-SYSTEM.md (subscription-based, L0-L10)
 *  3. STL + Role gate per AI-MARKETPLACE-USER-MATRIX.md (trust-based)
 *  4. Industry filter (Diagnosis/Lawyer/Tutor only for matching industry)
 *  5. Daily quota (varies by AI Level subscription, with daily reset)
 *
 * Per FOUNDER-DECISIONS-2026-05-03: STL ≠ AI Level — both checked independently.
 *
 * Spec: ehb-info/10-ai-system/AI-LEVEL-SYSTEM.md + ehb-info/15-ui-system/AI-MARKETPLACE-USER-MATRIX.md
 *
 * AUTO-SAVE: Any change here MUST update AI-LEVEL-SYSTEM.md.
 */

// AI Level required per service (mirrors AI-LEVEL-SYSTEM.md)
const AI_LEVEL_PER_SERVICE = {
  industry_matcher: 0,
  service_matcher: 0,
  stl_coach: 0,
  onboarding_coach: 0,
  listing_quality: 1,
  fraud_detector_lite: 1,
  plagiarism: 1,
  cover_art: 2,
  master_audio: 2,
  listing_copy: 2,
  resume_builder: 3,
  job_matcher: 3,
  diagnosis_wms: 4,
  lawyer_ols: 4,
  roi_calculator: 4,
  business_advisor: 5,
  market_trend: 5,
  course_tutor: 5,
  daily_brief_limited: 5,
  daily_brief_full: 6,
  fraud_detector_full: 6,
  fraud_admin: 7,
  dispute_summariser: 7,
  bulk_hiring: 7,
  founder_brief: 10,
};

// Per-user-type quota table — mirrors apps/web/lib/data/ai-access-matrix.ts QUOTA_BY_USER_TYPE
const QUOTA_BY_USER_TYPE = {
  buyer: 3,
  seller: 5,
  service_provider: 5,
  rider: 3,
  franchisee: 10,
  job_seeker: 3,
  employer: 5,
  inspector: -1, // unlimited
  dmo_officer: -1,
  founder: -1,
};

// Service → minStl + industry filter table — mirrors AccessRule[] in matrix file
const ACCESS_RULES = {
  buyer: {
    industry_matcher: { minStl: 1 },
    service_matcher: { minStl: 1 },
    listing_quality: { minStl: 1 },
    fraud_detector_lite: { minStl: 1 },
    plagiarism: { minStl: 3 },
    diagnosis_wms: { minStl: 4, industryFilter: 'WMS' },
    lawyer_ols: { minStl: 4, industryFilter: 'OLS' },
    onboarding_coach: { minStl: 1 },
    stl_coach: { minStl: 1 },
  },
  seller: {
    industry_matcher: { minStl: 1 },
    service_matcher: { minStl: 1 },
    listing_quality: { minStl: 1 },
    fraud_detector_lite: { minStl: 3 },
    plagiarism: { minStl: 3 },
    cover_art: { minStl: 3 },
    master_audio: { minStl: 4 },
    listing_copy: { minStl: 3 },
    business_advisor: { minStl: 3 },
    market_trend: { minStl: 3 },
    onboarding_coach: { minStl: 1 },
    stl_coach: { minStl: 1 },
  },
  service_provider: {
    industry_matcher: { minStl: 1 },
    service_matcher: { minStl: 1 },
    listing_quality: { minStl: 1 },
    fraud_detector_lite: { minStl: 5 },
    plagiarism: { minStl: 5 },
    diagnosis_wms: { minStl: 5, industryFilter: 'WMS' },
    lawyer_ols: { minStl: 5, industryFilter: 'OLS' },
    course_tutor: { minStl: 5, industryFilter: 'HPS' },
    resume_builder: { minStl: 5 },
    cover_art: { minStl: 5 },
    master_audio: { minStl: 5 },
    listing_copy: { minStl: 5 },
    business_advisor: { minStl: 5 },
    market_trend: { minStl: 5 },
    daily_brief_limited: { minStl: 5, dailyCap: 1 },
    onboarding_coach: { minStl: 1 },
    stl_coach: { minStl: 1 },
  },
  rider: {
    industry_matcher: { minStl: 1 },
    service_matcher: { minStl: 1 },
    fraud_detector_lite: { minStl: 2 },
    onboarding_coach: { minStl: 1 },
    stl_coach: { minStl: 1 },
  },
  franchisee: {
    industry_matcher: { minStl: 1 },
    service_matcher: { minStl: 1 },
    listing_quality: { minStl: 1 },
    fraud_detector_lite: { minStl: 5 },
    plagiarism: { minStl: 5 },
    business_advisor: { minStl: 5 },
    market_trend: { minStl: 5 },
    roi_calculator: { minStl: 5 },
    listing_copy: { minStl: 5 },
    resume_builder: { minStl: 5 },
    dispute_summariser: { minStl: 5 },
    fraud_admin: { minStl: 5 },
    onboarding_coach: { minStl: 1 },
    stl_coach: { minStl: 1 },
  },
  job_seeker: {
    industry_matcher: { minStl: 1 },
    service_matcher: { minStl: 1 },
    resume_builder: { minStl: 1, monthlyCap: 3 },
    job_matcher: { minStl: 1 },
    plagiarism: { minStl: 3 },
    course_tutor: { minStl: 3, paid: true },
    onboarding_coach: { minStl: 1 },
    stl_coach: { minStl: 1 },
  },
  employer: {
    industry_matcher: { minStl: 1 },
    service_matcher: { minStl: 1 },
    listing_quality: { minStl: 1 },
    fraud_detector_lite: { minStl: 3 },
    plagiarism: { minStl: 3 },
    resume_builder: { minStl: 3 },
    job_matcher: { minStl: 3 },
    listing_copy: { minStl: 3 },
    business_advisor: { minStl: 3 },
    market_trend: { minStl: 3 },
    roi_calculator: { minStl: 3 },
    bulk_hiring: { minStl: 3, paid: true },
    onboarding_coach: { minStl: 1 },
    stl_coach: { minStl: 1 },
  },
  inspector: {
    fraud_detector_full: { minStl: 7 },
    plagiarism: { minStl: 7 },
    market_trend: { minStl: 7 },
    daily_brief_full: { minStl: 7 },
    dispute_summariser: { minStl: 7 },
    industry_matcher: { minStl: 1 },
    service_matcher: { minStl: 1 },
    listing_quality: { minStl: 1 },
    onboarding_coach: { minStl: 1 },
    stl_coach: { minStl: 1 },
  },
  dmo_officer: {
    fraud_detector_full: { minStl: 8 },
    fraud_admin: { minStl: 8 },
    plagiarism: { minStl: 8 },
    market_trend: { minStl: 8 },
    daily_brief_full: { minStl: 8 },
    dispute_summariser: { minStl: 8 },
    industry_matcher: { minStl: 1 },
    service_matcher: { minStl: 1 },
    listing_quality: { minStl: 1 },
    onboarding_coach: { minStl: 1 },
    stl_coach: { minStl: 1 },
  },
  founder: {}, // wildcard — full access
};

/**
 * Check role + STL + industry rule + AI Level (4 gates).
 * Returns { allowed, reason, gate }.
 */
function checkAccess({ userType, service, userStl, userIndustry, userAiLevel = 0 }) {
  if (userType === 'founder') return { allowed: true };

  const rules = ACCESS_RULES[userType];
  if (!rules) return { allowed: false, reason: `Unknown user type: ${userType}`, gate: 'role' };

  const rule = rules[service];
  if (!rule) return { allowed: false, reason: `Service "${service}" not available for ${userType}`, gate: 'role' };

  // Gate 1: AI Level (subscription)
  const requiredAiLevel = AI_LEVEL_PER_SERVICE[service] ?? 0;
  if (userAiLevel < requiredAiLevel) {
    return {
      allowed: false,
      reason: `Service "${service}" requires AI Level L${requiredAiLevel}. Upgrade your plan.`,
      gate: 'ai_level',
      upgrade: '/ai-subscription',
    };
  }

  // Gate 2: STL (trust)
  if (userStl < rule.minStl) {
    return { allowed: false, reason: `Reach EHB STL L${rule.minStl} to unlock`, gate: 'stl', boost: '/dmo/stl' };
  }

  // Gate 3: Industry filter
  if (rule.industryFilter && userIndustry !== rule.industryFilter) {
    return {
      allowed: false,
      reason: `${service} requires industry ${rule.industryFilter}`,
      gate: 'industry',
    };
  }

  // Gate 4: Paid feature (legacy field; AI Level system replaces this)
  if (rule.paid && userAiLevel < 5) {
    return { allowed: false, reason: 'Premium feature — upgrade to Pro (L5) or higher', gate: 'paid', upgrade: '/ai-subscription' };
  }

  return { allowed: true, rule, gate: 'allowed' };
}

/**
 * Check + decrement daily quota.
 * Mongoose model `User` should have `aiQuota: { date: Date, usedToday: Number, monthly: { service: count } }`.
 */
async function checkAndDecrementQuota({ user, userType, service, rule }) {
  // Inspector/DMO/Founder = unlimited
  const dailyCap = QUOTA_BY_USER_TYPE[userType];
  if (dailyCap === -1) return { ok: true, remaining: -1 };

  // Daily reset
  const today = new Date().toISOString().slice(0, 10);
  if (!user.aiQuota || user.aiQuota.date !== today) {
    user.aiQuota = { date: today, usedToday: 0, monthly: {} };
  }

  // Service-specific cap (e.g. daily_brief_limited 1/day, resume_builder 3/mo for job_seeker)
  if (rule?.dailyCap) {
    const used = user.aiQuota.serviceDaily?.[service] || 0;
    if (used >= rule.dailyCap) {
      return { ok: false, remaining: 0, reason: `Daily limit ${rule.dailyCap} reached for ${service}` };
    }
    user.aiQuota.serviceDaily = user.aiQuota.serviceDaily || {};
    user.aiQuota.serviceDaily[service] = used + 1;
    if (typeof user.save === 'function') await user.save();
    return { ok: true, remaining: rule.dailyCap - used - 1 };
  }
  if (rule?.monthlyCap) {
    const month = today.slice(0, 7);
    const key = `${service}:${month}`;
    const used = user.aiQuota.monthly?.[key] || 0;
    if (used >= rule.monthlyCap) {
      return { ok: false, remaining: 0, reason: `Monthly limit ${rule.monthlyCap} reached for ${service}` };
    }
    user.aiQuota.monthly = user.aiQuota.monthly || {};
    user.aiQuota.monthly[key] = used + 1;
    if (typeof user.save === 'function') await user.save();
    return { ok: true, remaining: rule.monthlyCap - used - 1 };
  }

  // General daily quota
  if (user.aiQuota.usedToday >= dailyCap) {
    return {
      ok: false,
      remaining: 0,
      reason: `Daily quota exhausted (${dailyCap}/${dailyCap}) — upgrade or wait until tomorrow`,
    };
  }
  user.aiQuota.usedToday += 1;
  if (typeof user.save === 'function') await user.save();
  return { ok: true, remaining: dailyCap - user.aiQuota.usedToday };
}

/**
 * Express middleware factory.
 * Use: app.use('/api/ai/:service', aiAccessControl({ extractService: req => req.params.service }))
 */
function aiAccessControl(opts = {}) {
  return async (req, res, next) => {
    try {
      const user = req.user || res.locals?.user;
      if (!user) {
        return res.status(401).json({
          error: 'Authentication required',
          redirect: '/signin?next=' + encodeURIComponent(req.originalUrl),
        });
      }

      const userType = user.role || user.userType || 'buyer';
      const userStl = user.stl?.level || user.stlLevel || 1;
      const userIndustry = user.primaryIndustry || user.industry || null;
      const userAiLevel = user.aiLevel || user.aiSubscription?.aiLevel || 0;
      const service = (typeof opts.extractService === 'function'
        ? opts.extractService(req)
        : req.params.service) || req.body.service;

      if (!service) {
        return res.status(400).json({ error: 'Missing service parameter' });
      }

      // Steps 1-4: AI Level + role + STL + industry gate
      const access = checkAccess({ userType, service, userStl, userIndustry, userAiLevel });
      if (!access.allowed) {
        return res.status(403).json({ error: 'Access denied', reason: access.reason });
      }

      // Step 2: quota check + decrement
      const quota = await checkAndDecrementQuota({
        user,
        userType,
        service,
        rule: access.rule,
      });
      if (!quota.ok) {
        return res.status(429).json({
          error: 'Quota exceeded',
          reason: quota.reason,
          upgrade: '/wallet/upgrade',
        });
      }

      // Step 3: attach context for downstream handler
      res.locals.aiContext = { userType, service, userStl, userIndustry, quotaRemaining: quota.remaining };
      next();
    } catch (err) {
      console.error('[aiAccessControl] error:', err);
      res.status(500).json({ error: 'Internal access control error' });
    }
  };
}

module.exports = {
  aiAccessControl,
  checkAccess,
  checkAndDecrementQuota,
  QUOTA_BY_USER_TYPE,
  ACCESS_RULES,
  AI_LEVEL_PER_SERVICE,
};
