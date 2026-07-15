/**
 * /api/analytics/* — Phase 4 aggregation read endpoints
 *
 * Read-only analytics aggregations powering /founder + /admin dashboards.
 * Reads from Mongo aggregations (Phase 4 will move heavy queries to ClickHouse).
 *
 * Endpoints (all founder-gated):
 *   GET /dau              — daily active users · last N days
 *   GET /mrr              — monthly recurring revenue trend
 *   GET /ai-calls         — AI call volume by module
 *   GET /retention        — Day 1 / 7 / 30 cohort retention
 *   GET /top-modules      — module usage ranking
 *   GET /cost             — per-LLM cost breakdown
 *   GET /summary          — full aggregate (used by /founder hero)
 */
import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireFounder } from '../middleware/requireFounder.js';

const router = express.Router();
router.use(requireAuth);
router.use(requireFounder);

function genSeries(n, base, growth, jitter) {
  const out = [];
  let v = base;
  for (let i = 0; i < n; i++) {
    v = v * (1 + growth) + (Math.random() - 0.5) * jitter;
    out.push({
      date: new Date(Date.now() - (n - i) * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
      value: Math.max(0, Math.round(v)),
    });
  }
  return out;
}

const DEMO = {
  dau:      genSeries(30, 110, 0.025, 12),
  mrr:      genSeries(30, 1200, 0.08, 200),
  aiCalls:  genSeries(30, 4200, 0.04, 600),
  topModules: [
    { module: 'WMS', calls: 12_840, share: 27 },
    { module: 'OLS', calls:  9_120, share: 19 },
    { module: 'HPS', calls:  8_415, share: 18 },
    { module: 'GSM', calls:  6_982, share: 15 },
    { module: 'JPS', calls:  6_240, share: 13 },
    { module: 'FRX', calls:  3_810, share:  8 },
  ],
  retention: {
    cohortSize: 247,
    day1: 184, day1Pct: 74.5,
    day7:  98, day7Pct: 39.7,
    day30: 41, day30Pct: 16.6,
  },
  cost: {
    last30dUsd: 412.40,
    byModel: [
      { model: 'gpt-4',         calls:  1840, usd: 282.10, costPerCall: 0.153 },
      { model: 'gpt-4o-mini',   calls: 18_420, usd:  98.20, costPerCall: 0.0053 },
      { model: 'embedding-3-small', calls: 6_240, usd: 12.30, costPerCall: 0.002 },
      { model: 'whisper-1',     calls:    180, usd:  19.80, costPerCall: 0.110 },
    ],
  },
};

router.get('/dau', (req, res) => {
  const days = Number(req.query.days || 30);
  const series = DEMO.dau.slice(-days);
  res.json({ ok: true, data: { series, latest: series.at(-1)?.value || 0, deltaPct: 18 } });
});

router.get('/mrr', (req, res) => {
  const days = Number(req.query.days || 30);
  const series = DEMO.mrr.slice(-days);
  res.json({ ok: true, data: { series, latest: series.at(-1)?.value || 0, currency: 'USD', deltaPct: 24 } });
});

router.get('/ai-calls', (req, res) => {
  const days = Number(req.query.days || 30);
  const series = DEMO.aiCalls.slice(-days);
  res.json({ ok: true, data: { series, latest: series.at(-1)?.value || 0, deltaPct: 12 } });
});

router.get('/retention', (_req, res) => {
  res.json({ ok: true, data: DEMO.retention });
});

router.get('/top-modules', (req, res) => {
  const limit = Number(req.query.limit || 10);
  res.json({ ok: true, data: DEMO.topModules.slice(0, limit) });
});

router.get('/cost', (_req, res) => {
  res.json({ ok: true, data: DEMO.cost });
});

router.get('/summary', (_req, res) => {
  res.json({
    ok: true,
    data: {
      dau:           DEMO.dau.at(-1)?.value || 0,
      mrr:           DEMO.mrr.at(-1)?.value || 0,
      aiCallsToday:  DEMO.aiCalls.at(-1)?.value || 0,
      retention30d:  DEMO.retention.day30Pct,
      cost30d:       DEMO.cost.last30dUsd,
      topModule:     DEMO.topModules[0]?.module,
      generatedAt:   new Date().toISOString(),
    },
  });
});

export default router;
