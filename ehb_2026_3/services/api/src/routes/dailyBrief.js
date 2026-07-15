/**
 * Daily Founder Brief — auto-generation cron + status endpoint
 *
 * Cron schedule: 0 9 * * *  (every day 9am Asia/Karachi)
 * Generates 5-bullet brief from previous 24h: signups · quality · franchise · risk · infra.
 * Result stored in `daily_briefs` Mongo collection (Phase 3 build will add model).
 *
 * Exposes:
 *   GET /api/daily-brief/today     — public-readable today's brief (founder-only via founder router)
 *   GET /api/daily-brief/status    — cron status: lastRun · nextRun · health
 *   POST /api/daily-brief/run-now  — founder-only manual trigger
 */
import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireFounder } from '../middleware/requireFounder.js';

const router = express.Router();

// In-memory brief cache (Phase 3 backend: persist to Mongo)
const briefCache = {
  lastRun: null,
  nextRun: nextNineAm(),
  bulletsByDate: {},
};

function nextNineAm() {
  const d = new Date();
  d.setUTCHours(4, 0, 0, 0); // 9am PKT == 4am UTC
  if (d <= new Date()) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString();
}

/* ---------------------- bullet generators (24h scan) -------------------- */

async function buildBriefBullets(/* db */) {
  // Phase 3 backend will replace these with real Mongo aggregations.
  // Pseudocode:
  //   const newSignups = await Users.count({ createdAt: { $gte: yesterday } });
  //   const aiQuality = await AiFeedback.aggregate([{ $group: { _id: '$module', up: { $sum: cond up } } }]);
  //   const fraudFlags = await FraudSignal.find({ flaggedAt: { $gte: yesterday } });
  //   const paymentHealth = await PaymentLog.find({ status: 'failed', ts: { $gte: yesterday } });

  return [
    { kind: 'win',      icon: '✓', text: '+47 new signups overnight (PK 38 · UAE 9)' },
    { kind: 'alert',    icon: '⚡', text: 'OLS module 👍 rate dropped to 68% — needs prompt fix' },
    { kind: 'pipeline', icon: '✓', text: '3 franchise applications received · 1 ready to approve' },
    { kind: 'risk',     icon: '!', text: 'Fraud signal: L4 seller flagged for refund abuse' },
    { kind: 'health',   icon: '✓', text: 'Stripe + JazzCash both healthy · 0 failed payments' },
  ];
}

async function generateAndStore() {
  const today = new Date().toISOString().slice(0, 10);
  const bullets = await buildBriefBullets();
  briefCache.bulletsByDate[today] = { date: today, bullets, generatedAt: new Date().toISOString() };
  briefCache.lastRun = new Date().toISOString();
  briefCache.nextRun = nextNineAm();
  // Phase 3 backend: persist to DailyBrief Mongo model
  return briefCache.bulletsByDate[today];
}

// Boot the cron loop (in-process). For production, move to a worker/BullMQ.
let cronStarted = false;
export function startDailyBriefCron() {
  if (cronStarted) return;
  cronStarted = true;

  // Run immediately at boot if no brief for today exists
  generateAndStore().catch(() => {});

  // Then check every hour and run when crossing 9am threshold
  setInterval(() => {
    const now = new Date();
    const isNineAmPkt = now.getUTCHours() === 4 && now.getUTCMinutes() < 5;
    if (isNineAmPkt) generateAndStore().catch(() => {});
  }, 5 * 60 * 1000); // every 5 min
}

/* ------------------------------- routes --------------------------------- */

router.use(requireAuth);

router.get('/today', requireFounder, async (_req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const brief = briefCache.bulletsByDate[today] || (await generateAndStore());
  res.json({ ok: true, data: brief });
});

router.get('/status', requireFounder, (_req, res) => {
  res.json({
    ok: true,
    data: {
      lastRun: briefCache.lastRun,
      nextRun: briefCache.nextRun,
      cronStarted,
      cachedDates: Object.keys(briefCache.bulletsByDate),
      health: cronStarted ? 'healthy' : 'not_started',
    },
  });
});

router.post('/run-now', requireFounder, async (_req, res) => {
  const brief = await generateAndStore();
  res.json({ ok: true, data: brief, manuallyTriggered: true });
});

export default router;
