import { Router } from 'express';
import * as svc from '../services/aiSubscriptionService.js';

/**
 * AI Subscription routes
 *
 * Spec: ehb-info/10-ai-system/AI-LEVEL-SYSTEM.md
 *
 * Endpoints:
 *  GET  /api/ai-subscription/me        — current plan + quota + trial status
 *  GET  /api/ai-subscription/plans     — full catalog of 11 plans
 *  POST /api/ai-subscription/upgrade   — upgrade/downgrade
 *  POST /api/ai-subscription/cancel    — cancel auto-renew
 *  POST /api/ai-subscription/trial-start — manually start 15-day trial
 *  GET  /api/ai-subscription/check     — check access for a specific service
 */

const router = Router();

// Auth helper — adapts to whatever auth middleware is in place
function getUserId(req) {
  return req.user?.id || req.user?._id || req.session?.userId || res?.locals?.user?.id;
}

router.get('/me', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: 'auth_required' });
    const summary = await svc.getSummary(userId);
    res.json({ ok: true, ...summary });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/plans', (req, res) => {
  res.json({ ok: true, plans: svc.PLANS, trialDays: svc.TRIAL_DAYS_CONST });
});

router.post('/upgrade', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: 'auth_required' });
    const { targetLevel, paymentMethod = 'wallet', months = 1 } = req.body || {};
    if (typeof targetLevel !== 'number' || targetLevel < 0 || targetLevel > 10) {
      return res.status(400).json({ error: 'invalid_target_level' });
    }
    const out = await svc.upgrade(userId, targetLevel, paymentMethod, months);
    res.json(out);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/cancel', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: 'auth_required' });
    const out = await svc.cancel(userId);
    res.json(out);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/trial-start', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: 'auth_required' });
    const sub = await svc.getOrCreate(userId, { startTrial: true });
    if (sub.trialUsed) {
      return res.status(400).json({ error: 'trial_already_used' });
    }
    res.json({ ok: true, sub });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/check', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: 'auth_required' });
    const { service, requiredAiLevel = 0, requiredStl = 1, industryFilter, userStl, userIndustry } = req.query;
    const out = await svc.checkAccess({
      userId,
      userStl: Number(userStl) || 1,
      service,
      requiredAiLevel: Number(requiredAiLevel),
      requiredStl: Number(requiredStl),
      industryFilter,
      userIndustry,
    });
    res.json(out);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
