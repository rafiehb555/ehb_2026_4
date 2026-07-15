/**
 * AI Core — Express router mount point
 *
 * Exposes Core endpoints. Mount in main API app:
 *   app.use('/api/ai-core', require('./services/ai-core'));
 *
 * Spec: ehb-info/10-ai-system/AI-ARCHITECTURE-PREMIUM.md
 */

const express = require('express');
const { route, suggestBoxes } = require('./router');
const { logEvent, recentEvents, topSuggestions } = require('./learning');
const { memoryStats } = require('./memory');

const router = express.Router();

/**
 * POST /api/ai-core/route — main entry
 * Body: { text, mode? }
 * Auth required. user info read from req.user.
 */
router.post('/route', async (req, res) => {
  const user = req.user || res.locals?.user;
  if (!user) return res.status(401).json({ error: 'auth_required' });

  const out = await route({
    text: req.body.text,
    userId: user.id || user._id,
    userType: user.role || user.userType || 'buyer',
    userStl: user.stl?.level || user.stlLevel || 1,
    currentPage: req.body.currentPage || req.headers.referer || '/',
    mode: req.body.mode || 'assistant',
  });

  if (out.error) return res.status(400).json(out);
  res.json(out);
});

/**
 * GET /api/ai-core/boxes — smart-box suggestions for current page
 */
router.get('/boxes', async (req, res) => {
  const user = req.user || res.locals?.user;
  if (!user) return res.json({ boxes: [] });

  const out = await suggestBoxes({
    userId: user.id || user._id,
    userType: user.role || user.userType || 'buyer',
    userStl: user.stl?.level || user.stlLevel || 1,
    currentPage: req.query.page || req.headers.referer || '/',
  });
  res.json(out);
});

/**
 * POST /api/ai-core/event — log a user action (for learning)
 * Body: { event, industry?, suggestionType?, ...meta }
 */
router.post('/event', (req, res) => {
  const user = req.user || res.locals?.user;
  logEvent({
    userId: user?.id || user?._id || 'anon',
    ...req.body,
  });
  res.json({ ok: true });
});

/**
 * Admin/debug endpoints — gated to founder/dmo_officer
 */
router.get('/_debug/events', (req, res) => {
  const user = req.user || res.locals?.user;
  if (!user || !['founder', 'dmo_officer'].includes(user.role)) {
    return res.status(403).json({ error: 'forbidden' });
  }
  res.json({
    events: recentEvents(50),
    topSuggestions: topSuggestions(10),
    memory: memoryStats(),
  });
});

module.exports = router;
