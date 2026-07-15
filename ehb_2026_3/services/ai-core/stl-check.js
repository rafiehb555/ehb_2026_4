/**
 * AI Core — STL + Role Gate Wrapper
 *
 * Wraps the access control middleware so internal calls (router.js)
 * can check access without HTTP layer. Source of truth:
 *   services/api/src/middleware/aiAccessControl.js → ACCESS_RULES
 *
 * Spec: ehb-info/15-ui-system/AI-MARKETPLACE-USER-MATRIX.md
 */

let externalCheck;
try {
  // Reuse same matrix as HTTP middleware
  const middleware = require('../api/src/middleware/aiAccessControl');
  externalCheck = middleware.checkAccess;
} catch {
  externalCheck = null;
}

/**
 * Check whether userType + STL + industry combo is allowed for a service.
 * Returns: { allowed: boolean, reason?, upgradeHint? }
 */
function canAccess({ userType, service, userStl, userIndustry }) {
  if (externalCheck) {
    const r = externalCheck({ userType, service, userStl, userIndustry });
    return {
      allowed: r.allowed,
      reason: r.reason,
      upgradeHint: r.allowed ? null : `/wallet/upgrade?reason=${encodeURIComponent(r.reason || '')}`,
    };
  }

  // Fallback: minimal check (founder unlimited, others L5+)
  if (userType === 'founder') return { allowed: true };
  if (userStl >= 5) return { allowed: true };
  return {
    allowed: false,
    reason: `Reach EHB STL L5 to unlock ${service}`,
    upgradeHint: '/dmo/stl',
  };
}

module.exports = { canAccess };
