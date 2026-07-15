/**
 * EHB Worker — main entry
 *
 * Runs 4 BullMQ workers (one per queue) with bounded concurrency.
 * Plus a daily-brief scheduler that enqueues at 9am Asia/Karachi.
 *
 * Run: node index.js
 * Dev: pnpm --filter @ehb/worker dev
 */
import { Worker } from 'bullmq';
import { connection, QUEUE_NAMES, queues, shutdownQueues } from './src/queues/index.js';
import processAgentRun  from './src/processors/agentRun.js';
import processKbIndex   from './src/processors/kbIndex.js';
import processDailyBrief from './src/processors/dailyBrief.js';
import processRefund    from './src/processors/refund.js';
import processMigrateAiLogs from './src/processors/migrateAiLogs.js';

const log = (q, msg, extra = {}) => {
  // eslint-disable-next-line no-console
  console.log(`[worker:${q}]`, msg, JSON.stringify(extra));
};

/* --------------------------- workers ------------------------------------ */

const agentRunsWorker = new Worker(QUEUE_NAMES.AGENT_RUNS, processAgentRun, {
  connection, concurrency: 4,
});
agentRunsWorker.on('completed', (job) => log('agent-runs', 'completed', { id: job.id, durationMs: Date.now() - job.timestamp }));
agentRunsWorker.on('failed',    (job, err) => log('agent-runs', 'failed', { id: job?.id, error: err?.message }));

const kbIndexWorker = new Worker(QUEUE_NAMES.KB_INDEX, processKbIndex, {
  connection, concurrency: 2,
});
kbIndexWorker.on('completed', (job) => log('kb-index', 'completed', { id: job.id }));
kbIndexWorker.on('failed',    (job, err) => log('kb-index', 'failed', { id: job?.id, error: err?.message }));

const dailyBriefWorker = new Worker(QUEUE_NAMES.DAILY_BRIEF, processDailyBrief, {
  connection, concurrency: 1,
});
dailyBriefWorker.on('completed', (job) => log('daily-brief', 'completed', { id: job.id }));
dailyBriefWorker.on('failed',    (job, err) => log('daily-brief', 'failed', { id: job?.id, error: err?.message }));

const refundsWorker = new Worker(QUEUE_NAMES.REFUNDS, processRefund, {
  connection, concurrency: 3,
});
refundsWorker.on('completed', (job) => log('refunds', 'completed', { id: job.id }));
refundsWorker.on('failed',    (job, err) => log('refunds', 'failed', { id: job?.id, error: err?.message }));

// Phase 4 last 5% — Mongo → ClickHouse migration (runs once at 02:00 PKT daily)
const migrateAiLogsWorker = new Worker(QUEUE_NAMES.MIGRATE_AI_LOGS, processMigrateAiLogs, {
  connection, concurrency: 1,  // Heavy I/O — single concurrency
});
migrateAiLogsWorker.on('completed', (job, result) =>
  log('migrate-ai-logs', 'completed', { id: job.id, inserted: result?.totalInserted, deleted: result?.totalDeleted, durationMs: result?.durationMs }));
migrateAiLogsWorker.on('failed',    (job, err) => log('migrate-ai-logs', 'failed', { id: job?.id, error: err?.message }));

/* ---------------------- daily-brief 9am scheduler ----------------------- */

function nextNineAmPkt() {
  const d = new Date();
  d.setUTCHours(4, 0, 0, 0); // 9am PKT
  if (d <= new Date()) d.setUTCDate(d.getUTCDate() + 1);
  return d;
}

async function scheduleDailyBrief() {
  const target = nextNineAmPkt();
  const dateKey = target.toISOString().slice(0, 10);
  await queues.dailyBrief.add(
    'generate',
    { date: dateKey },
    { delay: target.getTime() - Date.now(), jobId: `brief-${dateKey}` },
  );
  log('scheduler', 'daily-brief scheduled', { jobId: `brief-${dateKey}`, runAt: target.toISOString() });
}

// 02:00 PKT (21:00 UTC prev day) daily — migrate Mongo ai_logs > 30 days to ClickHouse
function nextTwoAmPkt() {
  const d = new Date();
  d.setUTCHours(21, 0, 0, 0);
  if (d <= new Date()) d.setUTCDate(d.getUTCDate() + 1);
  return d;
}

async function scheduleMigrateAiLogs() {
  const target = nextTwoAmPkt();
  const dateKey = target.toISOString().slice(0, 10);
  await queues.migrateAiLogs.add(
    'migrate',
    { olderThanDays: 30, batchSize: 5000 },
    { delay: target.getTime() - Date.now(), jobId: `migrate-${dateKey}` },
  );
  log('scheduler', 'migrate-ai-logs scheduled', { jobId: `migrate-${dateKey}`, runAt: target.toISOString() });
}

scheduleDailyBrief().catch((e) => log('scheduler', 'failed', { err: e?.message }));
scheduleMigrateAiLogs().catch((e) => log('scheduler', 'migrate failed', { err: e?.message }));
// Re-arm every hour so a missed window is caught
setInterval(() => {
  scheduleDailyBrief().catch(() => {});
  scheduleMigrateAiLogs().catch(() => {});
}, 60 * 60 * 1000);

/* ----------------------------- shutdown --------------------------------- */

async function gracefulShutdown(signal) {
  log('main', `shutdown:${signal} · closing workers...`);
  await Promise.allSettled([
    agentRunsWorker.close(),
    kbIndexWorker.close(),
    dailyBriefWorker.close(),
    refundsWorker.close(),
  ]);
  await shutdownQueues();
  process.exit(0);
}
process.on('SIGINT',  () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

log('main', 'EHB Worker started · 4 queues · daily-brief auto-scheduled');
