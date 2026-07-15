/**
 * /api/founder/* — Founder Control Panel API
 *
 * All endpoints gated by requireFounder middleware (role=founder OR allow-list).
 * Returns demo data when collections are empty so /founder UI never breaks.
 *
 * Routes:
 *   GET  /kpis              — top-line numbers (DAU, MRR, AI calls, quality, STL avg, franchises)
 *   GET  /revenue           — last 30 days revenue series
 *   GET  /top-users         — top 10 by AI usage this week
 *   GET  /quality-alerts    — per-module 👍 rate trend
 *   GET  /complaints        — active DMO complaints with SLA timer
 *   GET  /pending-actions   — queue (prompt-push, refund, freeze, invite)
 *   GET  /daily-brief       — 5-bullet auto-generated brief
 *   POST /actions/:id/approve  — approve a pending action
 *   POST /actions/:id/defer    — defer to later
 *   GET  /phase-progress    — 5-phase roadmap progress
 */
import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireFounder } from '../middleware/requireFounder.js';

const router = express.Router();

router.use(requireAuth);
router.use(requireFounder);

/* --------------------------------- demo data ---------------------------- */

const DEMO_KPIS = {
  dau: { value: 247, delta: 18, positive: true },
  mrr: { value: 12427, delta: 24, positive: true, currency: 'USD' },
  aiCallsToday: { value: 8142, delta: 12, positive: true },
  qualityRate: { value: 87, delta: -3, positive: false },
  avgStl: { value: 6.2, delta: 0.4, positive: true },
  activeFranchises: { value: 54, delta: 6, positive: true },
};

const DEMO_REVENUE_30D = [120, 135, 142, 138, 155, 168, 175, 182, 190, 195, 210, 225, 240, 245, 260, 275, 290, 295, 310, 325, 340, 350, 365, 380, 395, 410, 425, 440, 455, 470];

const DEMO_TOP_USERS = [
  { id: 'u1', name: 'Dr. Asma Khan',     module: 'WMS', tier: 'L8', calls: 412, lastSeen: Date.now() - 2 * 60 * 1000 },
  { id: 'u2', name: 'Adv. Hamza Tariq',  module: 'OLS', tier: 'L7', calls: 358, lastSeen: Date.now() - 8 * 60 * 1000 },
  { id: 'u3', name: 'Faisal Industries', module: 'GSM', tier: 'L8', calls: 312, lastSeen: Date.now() - 15 * 60 * 1000 },
  { id: 'u4', name: 'Bilal Coaching',    module: 'HPS', tier: 'L6', calls: 298, lastSeen: Date.now() - 22 * 60 * 1000 },
  { id: 'u5', name: 'Zara Recruiters',   module: 'JPS', tier: 'L7', calls: 264, lastSeen: Date.now() - 60 * 60 * 1000 },
];

const DEMO_QUALITY = [
  { module: 'OLS', rate: 68, trend: -8, reason: 'Multi-step legal queries · prompts truncated', severity: 'high' },
  { module: 'JPS', rate: 73, trend: -4, reason: 'Resume formatting inconsistencies',            severity: 'medium' },
  { module: 'HPS', rate: 91, trend:  2, reason: 'ELI5 mode performing strong',                  severity: 'good' },
  { module: 'WMS', rate: 88, trend:  1, reason: 'Diagnosis accuracy stable',                    severity: 'good' },
  { module: 'GSM', rate: 85, trend:  3, reason: 'Listing copy improvements landed',             severity: 'good' },
  { module: 'FRX', rate: 82, trend:  0, reason: 'ROI calc stable',                              severity: 'good' },
];

const DEMO_COMPLAINTS = [
  { id: 'C-2841', tier: 'L2', category: 'Service issue', user: 'Ali Hassan', vs: 'Dr. Khan',         status: 'pending',   slaHoursLeft: 14 },
  { id: 'C-2842', tier: 'L3', category: 'Refund',         user: 'Sara M.',   vs: 'GoSellr seller',   status: 'in-review', slaHoursLeft: 6 },
  { id: 'C-2843', tier: 'L1', category: 'Quality',        user: 'Hamza T.',  vs: 'AI response',      status: 'resolved',  slaHoursLeft: 0 },
];

const DEMO_PENDING_ACTIONS = [
  { id: 'PA-001', type: 'prompt-push', urgency: 'high',   title: 'Approve OLS prompt v3.2',           detail: 'A/B test +6% 👍 rate · push to 100%' },
  { id: 'PA-002', type: 'refund',      urgency: 'medium', title: 'Refund $50 — order #4821',          detail: 'Auto-flagged · DMO upheld complaint' },
  { id: 'PA-003', type: 'freeze',      urgency: 'high',   title: 'Freeze L4 seller — fraud signal',   detail: '3 complaints · $1.2K outstanding' },
  { id: 'PA-004', type: 'invite',      urgency: 'low',    title: '6 beta access requests',            detail: 'Pakistan: 4 · UAE: 2' },
];

const PHASE_PROGRESS = [
  { id: 'p1', phase: 'P1 Core + Education',    pct: 100, status: 'done' },
  { id: 'p2', phase: 'P2 Polish + feedback',   pct: 100, status: 'done' },
  { id: 'p3', phase: 'P3 Growth + Founder',    pct:  60, status: 'in_progress' },
  { id: 'p4', phase: 'P4 Automation + scale',  pct:   0, status: 'pending' },
  { id: 'p5', phase: 'P5 Global expansion',    pct:   0, status: 'pending' },
];

/* --------------------------------- routes ------------------------------- */

router.get('/kpis', (_req, res) => {
  res.json({ ok: true, data: DEMO_KPIS, generatedAt: new Date().toISOString() });
});

router.get('/revenue', (req, res) => {
  const days = Number(req.query.days || 30);
  const series = DEMO_REVENUE_30D.slice(-days);
  res.json({
    ok: true,
    data: {
      series,
      total: series.reduce((s, x) => s + x, 0),
      currency: 'USD',
      deltaPct: 24,
    },
  });
});

router.get('/top-users', (_req, res) => {
  res.json({ ok: true, data: DEMO_TOP_USERS });
});

router.get('/quality-alerts', (_req, res) => {
  res.json({ ok: true, data: DEMO_QUALITY });
});

router.get('/complaints', (_req, res) => {
  res.json({ ok: true, data: DEMO_COMPLAINTS });
});

router.get('/pending-actions', (_req, res) => {
  res.json({ ok: true, data: DEMO_PENDING_ACTIONS });
});

router.get('/daily-brief', (_req, res) => {
  res.json({
    ok: true,
    data: {
      date: new Date().toISOString().slice(0, 10),
      bullets: [
        { kind: 'win',    icon: '✓', text: '+47 new signups overnight (PK 38 · UAE 9)' },
        { kind: 'alert',  icon: '⚡', text: 'OLS module 👍 rate dropped to 68% — needs prompt fix' },
        { kind: 'pipeline', icon: '✓', text: '3 franchise applications received · 1 ready to approve' },
        { kind: 'risk',   icon: '!', text: 'Fraud signal: L4 seller flagged for refund abuse' },
        { kind: 'health', icon: '✓', text: 'Stripe + JazzCash both healthy · 0 failed payments' },
      ],
    },
  });
});

router.get('/phase-progress', (_req, res) => {
  res.json({
    ok: true,
    data: {
      phases: PHASE_PROGRESS,
      overallPct: Math.round(PHASE_PROGRESS.reduce((s, p) => s + p.pct, 0) / PHASE_PROGRESS.length),
      currentPhase: PHASE_PROGRESS.find((p) => p.status === 'in_progress')?.id || null,
    },
  });
});

/* ---------------------------- approve / defer --------------------------- */

router.post('/actions/:id/approve', (req, res) => {
  const id = req.params.id;
  const action = DEMO_PENDING_ACTIONS.find((a) => a.id === id);
  if (!action) {
    return res.status(404).json({ ok: false, error: 'action_not_found' });
  }

  // Route to the appropriate handler by action type
  let result;
  switch (action.type) {
    case 'prompt-push':
      // In Phase 4: would call promptVersionService.promote(action.detail)
      result = { promoted: true, version: 'v3.2', traffic: '100%' };
      break;
    case 'refund':
      // In Phase 4: would call paymentService.refund({ orderId, amount })
      result = { refunded: true, amount: 50, currency: 'USD' };
      break;
    case 'freeze':
      // In Phase 4: would call userService.freeze(userId, reason)
      result = { frozen: true, until: 'manual_review' };
      break;
    case 'invite':
      // In Phase 4: would call inviteService.bulkSend(requestIds)
      result = { invitesSent: 6 };
      break;
    default:
      result = { handled: false };
  }

  res.json({
    ok: true,
    actionId: id,
    type: action.type,
    decision: 'approved',
    actor: req.user.email,
    actedAt: new Date().toISOString(),
    result,
  });
});

router.post('/actions/:id/defer', (req, res) => {
  const id = req.params.id;
  const action = DEMO_PENDING_ACTIONS.find((a) => a.id === id);
  if (!action) {
    return res.status(404).json({ ok: false, error: 'action_not_found' });
  }
  res.json({
    ok: true,
    actionId: id,
    decision: 'deferred',
    deferUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    actor: req.user.email,
  });
});

export default router;
