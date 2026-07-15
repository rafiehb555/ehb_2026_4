/**
 * Learn route — minimal feedback plumbing for AI quality validation.
 *
 *   POST /api/learn/feedback        — record one 👍 / 👎
 *   GET  /api/learn/feedback/stats  — aggregate by handlerId (acceptance rate)
 *
 * Spec: validation phase · no analytics system · raw thumbs only.
 *
 * Stability rules:
 *  - POST always returns 200 (even on Mongo failure) so the frontend never breaks.
 *  - Mongo failures are logged, not propagated.
 *  - Console snapshot every 10 votes for at-a-glance progress (Step 1.2 metric).
 */
import { Router } from 'express';
import AiFeedback from '../models/AiFeedbackModel.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

// In-memory running counters (cheap · resets on restart · Mongo is the source of truth).
const _liveCounters = {
  total: 0,
  byHandler: /** @type {Record<string, { up: number, down: number }>} */ ({}),
};

function bump(handlerId, helpful) {
  _liveCounters.total += 1;
  const h = _liveCounters.byHandler[handlerId] || { up: 0, down: 0 };
  if (helpful) h.up += 1; else h.down += 1;
  _liveCounters.byHandler[handlerId] = h;
}

function snapshot() {
  const lines = Object.entries(_liveCounters.byHandler)
    .sort(([, a], [, b]) => (b.up + b.down) - (a.up + a.down))
    .map(([id, c]) => {
      const t = c.up + c.down;
      const rate = t > 0 ? Math.round((c.up / t) * 100) : 0;
      return `  ${id.padEnd(28)} ${c.up}👍 / ${c.down}👎 (${rate}%)`;
    });
  return `[learn/feedback] running total=${_liveCounters.total}\n${lines.join('\n')}`;
}

// =============================================================================
// POST /api/learn/feedback
// Body: { handlerId: 'tutor.summary' | 'tutor.explain' | ... , helpful: true|false,
//         query?: string, note?: string }
// Response: { ok: true, id }
// =============================================================================
router.post('/feedback', optionalAuth, async (req, res) => {
  // Validate input · 400 only on bad shape (these never reach the user from our UI).
  const { handlerId, helpful, query, note } = req.body || {};

  if (typeof handlerId !== 'string' || handlerId.length < 2 || handlerId.length > 80) {
    return res.status(400).json({ ok: false, error: 'invalid_handlerId' });
  }
  if (typeof helpful !== 'boolean') {
    return res.status(400).json({ ok: false, error: 'invalid_helpful' });
  }

  const cleanHandlerId = handlerId.trim();
  const cleanQuery = typeof query === 'string' ? query.slice(0, 500) : undefined;
  const cleanNote  = typeof note  === 'string' ? note.slice(0, 500)  : undefined;

  // Step 1.3 — minimal console log (handlerId + helpful · per-vote line).
  const truncQ = cleanQuery ? `· "${cleanQuery.slice(0, 60)}${cleanQuery.length > 60 ? '…' : ''}"` : '';
  console.log(`[learn/feedback] ${helpful ? '👍' : '👎'} ${cleanHandlerId} ${truncQ}`);

  // Step 1.2 — bump in-memory counters. Always succeeds.
  bump(cleanHandlerId, helpful);

  // Periodic snapshot every 10 votes for at-a-glance progress.
  if (_liveCounters.total % 10 === 0) {
    console.log(snapshot());
  }

  // Best-effort Mongo write. Never propagate failure to user.
  let id = null;
  try {
    const doc = await AiFeedback.create({
      userId:    req.user?.sub || null,
      handlerId: cleanHandlerId,
      helpful,
      query:     cleanQuery,
      note:      cleanNote,
    });
    id = doc._id;
  } catch (e) {
    // Log + swallow · DB outage must not break feedback collection.
    console.warn(`[learn/feedback] mongo write failed (counted in-memory only): ${e?.message || e}`);
  }

  res.json({ ok: true, id, runningTotal: _liveCounters.total });
});

// =============================================================================
// GET /api/learn/feedback/stats
// Query: ?days=30 (default 30) — limit aggregation window
// Response: { ok: true, total, byHandler: [{ handlerId, up, down, total, acceptRate }] }
// =============================================================================
router.get('/feedback/stats', async (req, res) => {
  const days = Math.min(365, Math.max(1, Number(req.query.days) || 30));
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  // Try Mongo first (source of truth across days). Fall back to in-memory on failure.
  try {
    const rows = await AiFeedback.aggregate([
      { $match: { createdAt: { $gte: since } } },
      {
        $group: {
          _id: '$handlerId',
          up:    { $sum: { $cond: ['$helpful', 1, 0] } },
          down:  { $sum: { $cond: ['$helpful', 0, 1] } },
          total: { $sum: 1 },
        },
      },
      { $sort: { total: -1 } },
    ]);

    const byHandler = rows.map((r) => ({
      handlerId: r._id,
      up: r.up,
      down: r.down,
      total: r.total,
      acceptRate: r.total > 0 ? Math.round((r.up / r.total) * 1000) / 10 : 0,
    }));

    const total = byHandler.reduce((s, r) => s + r.total, 0);

    // Step 1.2 — readiness flags for "≥30 total · ≥5 per handler · ≥2 handlers".
    const handlersWith5Plus = byHandler.filter((h) => h.total >= 5).length;
    const ready = total >= 30 && handlersWith5Plus >= 2;

    res.json({
      ok: true,
      source: 'mongo',
      days,
      total,
      byHandler,
      readiness: {
        ready,
        thresholds: { totalNeeded: 30, perHandlerNeeded: 5, handlersNeeded: 2 },
        progress: { total, handlersWith5Plus },
      },
    });
  } catch (e) {
    // Mongo down — serve in-memory snapshot so dashboard never blanks out.
    console.warn(`[learn/feedback/stats] mongo read failed, serving in-memory: ${e?.message || e}`);

    const byHandler = Object.entries(_liveCounters.byHandler).map(([id, c]) => {
      const total = c.up + c.down;
      return {
        handlerId: id,
        up: c.up,
        down: c.down,
        total,
        acceptRate: total > 0 ? Math.round((c.up / total) * 1000) / 10 : 0,
      };
    }).sort((a, b) => b.total - a.total);

    const handlersWith5Plus = byHandler.filter((h) => h.total >= 5).length;
    const ready = _liveCounters.total >= 30 && handlersWith5Plus >= 2;

    res.json({
      ok: true,
      source: 'memory_fallback',
      days,
      total: _liveCounters.total,
      byHandler,
      readiness: {
        ready,
        thresholds: { totalNeeded: 30, perHandlerNeeded: 5, handlersNeeded: 2 },
        progress: { total: _liveCounters.total, handlersWith5Plus },
      },
    });
  }
});

export default router;
