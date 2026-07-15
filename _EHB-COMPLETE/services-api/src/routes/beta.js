/**
 * /api/beta/* — Beta Program portal
 *
 * Public endpoints:
 *   POST /api/beta/request    — submit beta access request
 *   GET  /api/beta/stats      — public counters (X spots filled, Y waitlist)
 *
 * Founder-only:
 *   GET  /api/beta/requests   — list pending requests
 *   POST /api/beta/approve/:id — approve + send invite
 *   POST /api/beta/reject/:id  — reject
 */
import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireFounder } from '../middleware/requireFounder.js';

const router = express.Router();

// In-memory store (Phase 3 backend: BetaRequest Mongo model)
const requests = [
  { id: 'BR-001', email: 'aamir@example.com', city: 'Karachi', useCase: 'Sugar diabetes management', status: 'pending', requestedAt: Date.now() - 3 * 24 * 60 * 60 * 1000 },
  { id: 'BR-002', email: 'fatima@example.com', city: 'Lahore', useCase: 'OLS legal tax help', status: 'pending', requestedAt: Date.now() - 2 * 24 * 60 * 60 * 1000 },
  { id: 'BR-003', email: 'omar@dubai.ae', city: 'Dubai', useCase: 'Franchise interest', status: 'approved', requestedAt: Date.now() - 5 * 24 * 60 * 60 * 1000 },
];

const STATS = {
  totalSpots: 100,
  filled: 47,
  waitlist: 12,
  approvedToday: 3,
};

/* ----------------------- public endpoints ------------------------------- */

router.post('/request', (req, res) => {
  const { email, city, useCase, name } = req.body || {};
  if (!email || !email.includes('@')) {
    return res.status(400).json({ ok: false, error: 'invalid_email' });
  }

  const exists = requests.find((r) => r.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(409).json({ ok: false, error: 'already_requested', existingStatus: exists.status });
  }

  const id = 'BR-' + String(requests.length + 1).padStart(3, '0');
  const newReq = {
    id,
    email: email.toLowerCase(),
    name: name || email.split('@')[0],
    city: city || 'unknown',
    useCase: useCase || '',
    status: 'pending',
    requestedAt: Date.now(),
  };
  requests.push(newReq);
  STATS.waitlist += 1;

  res.json({
    ok: true,
    data: {
      id,
      status: 'pending',
      message: 'Beta request received. You will hear from us within 48 hours.',
      position: STATS.waitlist,
    },
  });
});

router.get('/stats', (_req, res) => {
  res.json({
    ok: true,
    data: {
      ...STATS,
      pctFilled: Math.round((STATS.filled / STATS.totalSpots) * 100),
      remaining: STATS.totalSpots - STATS.filled,
    },
  });
});

/* ------------------------ founder-only endpoints ------------------------ */

router.get('/requests', requireAuth, requireFounder, (req, res) => {
  const status = req.query.status || 'pending';
  const list = requests.filter((r) => r.status === status);
  res.json({ ok: true, data: list, count: list.length });
});

router.post('/approve/:id', requireAuth, requireFounder, (req, res) => {
  const r = requests.find((x) => x.id === req.params.id);
  if (!r) return res.status(404).json({ ok: false, error: 'not_found' });
  r.status = 'approved';
  r.approvedAt = Date.now();
  r.approvedBy = req.user.email;
  STATS.filled += 1;
  STATS.approvedToday += 1;
  STATS.waitlist = Math.max(0, STATS.waitlist - 1);
  // Phase 3 backend: would send invite email + create user pre-account
  res.json({ ok: true, data: r, sentInviteTo: r.email });
});

router.post('/reject/:id', requireAuth, requireFounder, (req, res) => {
  const r = requests.find((x) => x.id === req.params.id);
  if (!r) return res.status(404).json({ ok: false, error: 'not_found' });
  r.status = 'rejected';
  r.rejectedAt = Date.now();
  r.rejectedBy = req.user.email;
  STATS.waitlist = Math.max(0, STATS.waitlist - 1);
  res.json({ ok: true, data: r });
});

export default router;
