/**
 * requireFounder — gate for /api/founder/* routes
 *
 * Allows access only when:
 *   1. req.user exists (auth middleware ran), AND
 *   2. user.role === 'founder' OR user.email is in FOUNDER_EMAILS env allow-list
 *
 * Audit-logs every founder action for compliance.
 */
import { Audit } from '../models/Audit.js';

function getAllowedEmails() {
  const csv = process.env.FOUNDER_EMAILS || 'ehb.rafi.mr@gmail.com';
  return csv.split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);
}

export function requireFounder(req, res, next) {
  const user = req.user;
  if (!user) {
    return res.status(401).json({ ok: false, error: 'auth_required' });
  }

  const isRoleFounder = user.role === 'founder';
  const isAllowedEmail = user.email && getAllowedEmails().includes(user.email.toLowerCase());

  if (!isRoleFounder && !isAllowedEmail) {
    return res.status(403).json({
      ok: false,
      error: 'founder_only',
      message: 'This endpoint is restricted to founders.',
    });
  }

  // Audit-log the access (fire and forget)
  try {
    if (Audit && typeof Audit.create === 'function') {
      Audit.create({
        actor: user._id || user.id,
        actorEmail: user.email,
        kind: 'founder_access',
        path: req.path,
        method: req.method,
        ip: req.ip,
        ts: new Date(),
      }).catch(() => {});
    }
  } catch (_e) {
    // ignore — model may not exist yet
  }

  next();
}

export default requireFounder;
