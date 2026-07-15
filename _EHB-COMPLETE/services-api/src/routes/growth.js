/**
 * /api/growth/* — Growth Engine
 *
 * Phase 3 deliverable. Campaign builder + A/B test framework for founder/marketing.
 *
 * Endpoints (all founder-gated):
 *   GET  /campaigns               — list campaigns
 *   POST /campaigns               — create campaign
 *   GET  /campaigns/:id           — single campaign with variant stats
 *   POST /campaigns/:id/launch    — launch (set status=running)
 *   POST /campaigns/:id/pause     — pause
 *   POST /campaigns/:id/promote   — promote winning variant to 100%
 *
 *   GET  /experiments             — list active A/B tests
 *   POST /experiments             — start new A/B test
 *   GET  /experiments/:id/results — variant performance + significance
 *
 *   GET  /funnel                  — full conversion funnel snapshot
 *   GET  /viral-loops             — referral/share metrics
 */
import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireFounder } from '../middleware/requireFounder.js';

const router = express.Router();
router.use(requireAuth);
router.use(requireFounder);

/* ----------------------------- demo data -------------------------------- */

const campaigns = [
  {
    id: 'CAMP-001',
    name: 'Eid signup boost · PK',
    channel: 'whatsapp',
    audience: { country: 'PK', stl: { min: 1, max: 4 } },
    status: 'running',
    startedAt: Date.now() - 5 * 24 * 3600 * 1000,
    sent: 1840, opened: 1102, clicked: 412, converted: 89,
    variants: [
      { key: 'A', subject: 'Eid Mubarak — 50% off premium AI', sent: 920, opened: 558, clicked: 218, converted: 51 },
      { key: 'B', subject: 'Eid special: free L3 AI for a month', sent: 920, opened: 544, clicked: 194, converted: 38 },
    ],
    winner: 'A',
    significance: 0.92,
  },
  {
    id: 'CAMP-002',
    name: 'Doctor onboarding · WMS',
    channel: 'email',
    audience: { role: 'doctor', country: 'PK' },
    status: 'paused',
    startedAt: Date.now() - 12 * 24 * 3600 * 1000,
    sent: 240, opened: 156, clicked: 84, converted: 22,
    variants: [
      { key: 'A', subject: 'Lahore mein 1.2L+ patients · join EHB', sent: 120, opened: 82, clicked: 48, converted: 14 },
      { key: 'B', subject: '90 days free trial for verified doctors', sent: 120, opened: 74, clicked: 36, converted: 8 },
    ],
    winner: 'A',
    significance: 0.88,
  },
];

const experiments = [
  {
    id: 'EXP-001',
    name: 'OLS prompt v3.2 vs v3.1',
    status: 'running',
    startedAt: Date.now() - 2 * 24 * 3600 * 1000,
    metric: '👍 rate',
    variants: [
      { key: 'control', label: 'v3.1 (current)', sample: 412, conversionPct: 71.2 },
      { key: 'treatment', label: 'v3.2 (new)',   sample: 408, conversionPct: 77.4 },
    ],
    pValue: 0.041,
    significant: true,
    recommendation: 'Promote v3.2 to 100% — +6.2% lift, p=0.041',
  },
  {
    id: 'EXP-002',
    name: 'Hero CTA: "Try free" vs "Get started"',
    status: 'running',
    startedAt: Date.now() - 7 * 24 * 3600 * 1000,
    metric: 'Signup rate',
    variants: [
      { key: 'control', label: '"Get started"', sample: 2840, conversionPct: 4.2 },
      { key: 'treatment', label: '"Try AI free"', sample: 2812, conversionPct: 5.8 },
    ],
    pValue: 0.018,
    significant: true,
    recommendation: 'Promote "Try AI free" — +38% relative lift',
  },
];

const FUNNEL = [
  { stage: 'Visitors',          count: 12480, pct: 100, dropOffPct: 0 },
  { stage: 'Signed up',         count:  2847, pct: 22.8, dropOffPct: 77.2 },
  { stage: 'PSS verified (L3)', count:  1924, pct: 15.4, dropOffPct: 32.4 },
  { stage: 'First AI call',     count:  1502, pct: 12.0, dropOffPct: 21.9 },
  { stage: 'Day-7 retained',    count:   612, pct:  4.9, dropOffPct: 59.3 },
  { stage: 'Paid (any tier)',   count:   142, pct:  1.1, dropOffPct: 76.8 },
];

const VIRAL_LOOPS = {
  referralCoefficient: 1.24,
  invitesSent7d: 412,
  conversions7d: 89,
  topInviters: [
    { name: 'Asma K.',  invites: 38, converts: 14 },
    { name: 'Bilal T.', invites: 24, converts: 9  },
    { name: 'Rana M.',  invites: 19, converts: 7  },
  ],
  triggers: [
    { name: 'Quiz score ≥ 80', sent: 142, converted: 38, rate: 26.8 },
    { name: 'Successful CV',   sent: 89,  converted: 21, rate: 23.6 },
    { name: '7-day streak',    sent: 64,  converted: 14, rate: 21.9 },
    { name: '👍 click',        sent: 117, converted: 16, rate: 13.7 },
  ],
};

/* ------------------------------- routes --------------------------------- */

router.get('/campaigns', (req, res) => {
  const filtered = req.query.status ? campaigns.filter((c) => c.status === req.query.status) : campaigns;
  res.json({ ok: true, data: filtered });
});

router.post('/campaigns', (req, res) => {
  const { name, channel, audience, variants } = req.body || {};
  if (!name || !channel) return res.status(400).json({ ok: false, error: 'name_and_channel_required' });
  const id = 'CAMP-' + String(campaigns.length + 1).padStart(3, '0');
  const c = {
    id, name, channel,
    audience: audience || {},
    status: 'draft',
    startedAt: null,
    sent: 0, opened: 0, clicked: 0, converted: 0,
    variants: variants || [],
    winner: null, significance: 0,
  };
  campaigns.push(c);
  res.json({ ok: true, data: c });
});

router.get('/campaigns/:id', (req, res) => {
  const c = campaigns.find((x) => x.id === req.params.id);
  if (!c) return res.status(404).json({ ok: false, error: 'not_found' });
  res.json({ ok: true, data: c });
});

router.post('/campaigns/:id/launch', (req, res) => {
  const c = campaigns.find((x) => x.id === req.params.id);
  if (!c) return res.status(404).json({ ok: false, error: 'not_found' });
  c.status = 'running';
  c.startedAt = Date.now();
  res.json({ ok: true, data: c });
});

router.post('/campaigns/:id/pause', (req, res) => {
  const c = campaigns.find((x) => x.id === req.params.id);
  if (!c) return res.status(404).json({ ok: false, error: 'not_found' });
  c.status = 'paused';
  res.json({ ok: true, data: c });
});

router.post('/campaigns/:id/promote', (req, res) => {
  const c = campaigns.find((x) => x.id === req.params.id);
  if (!c) return res.status(404).json({ ok: false, error: 'not_found' });
  const winner = (req.body && req.body.variant) || c.winner;
  if (!winner) return res.status(400).json({ ok: false, error: 'no_winner' });
  c.status = 'promoted';
  c.promotedVariant = winner;
  res.json({ ok: true, data: c, message: `Variant ${winner} promoted to 100%` });
});

router.get('/experiments', (_req, res) => {
  res.json({ ok: true, data: experiments });
});

router.post('/experiments', (req, res) => {
  const { name, metric, variants } = req.body || {};
  if (!name || !metric) return res.status(400).json({ ok: false, error: 'name_and_metric_required' });
  const id = 'EXP-' + String(experiments.length + 1).padStart(3, '0');
  experiments.push({ id, name, metric, status: 'running', startedAt: Date.now(), variants: variants || [], pValue: null, significant: false, recommendation: null });
  res.json({ ok: true, data: experiments[experiments.length - 1] });
});

router.get('/experiments/:id/results', (req, res) => {
  const e = experiments.find((x) => x.id === req.params.id);
  if (!e) return res.status(404).json({ ok: false, error: 'not_found' });
  res.json({ ok: true, data: e });
});

router.get('/funnel', (_req, res) => {
  res.json({ ok: true, data: FUNNEL });
});

router.get('/viral-loops', (_req, res) => {
  res.json({ ok: true, data: VIRAL_LOOPS });
});

export default router;
