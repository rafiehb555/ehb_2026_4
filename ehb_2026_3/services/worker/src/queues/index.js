/**
 * EHB Worker — Queue definitions
 *
 * 4 queues backed by BullMQ + Redis:
 *   - agent-runs   · multi-step AI agent executions (L7+)
 *   - kb-index     · custom KB document ingestion (extract + chunk + embed)
 *   - daily-brief  · 9am founder brief generation
 *   - refunds      · payment refund processing
 *
 * Each queue: bounded concurrency, exponential retry, dead-letter on N failures.
 *
 * Phase 4 deliverable. Replaces Phase 3 in-process schedulers.
 */
import { Queue, QueueEvents } from 'bullmq';
import IORedis from 'ioredis';

const redisUrl = process.env.REDIS_URL || 'redis://127.0.0.1:6379';

// Single shared connection for queue producers
export const connection = new IORedis(redisUrl, {
  maxRetriesPerRequest: null,
  enableReadyCheck: true,
});

connection.on('error', (err) => {
  console.warn('[worker:redis] connection error', err?.message);
});

const defaultJobOpts = {
  attempts: 3,
  backoff: { type: 'exponential', delay: 5_000 },
  removeOnComplete: { age: 24 * 60 * 60, count: 1000 }, // keep 24h or last 1000
  removeOnFail: { age: 7 * 24 * 60 * 60 },              // keep failures 7 days
};

export const QUEUE_NAMES = {
  AGENT_RUNS:       'agent-runs',
  KB_INDEX:         'kb-index',
  DAILY_BRIEF:      'daily-brief',
  REFUNDS:          'refunds',
  MIGRATE_AI_LOGS:  'migrate-ai-logs',  // Phase 4 last 5% — Mongo → ClickHouse
};

export const queues = {
  agentRuns:       new Queue(QUEUE_NAMES.AGENT_RUNS,       { connection, defaultJobOptions: defaultJobOpts }),
  kbIndex:         new Queue(QUEUE_NAMES.KB_INDEX,         { connection, defaultJobOptions: defaultJobOpts }),
  dailyBrief:      new Queue(QUEUE_NAMES.DAILY_BRIEF,      { connection, defaultJobOptions: defaultJobOpts }),
  refunds:         new Queue(QUEUE_NAMES.REFUNDS,          { connection, defaultJobOptions: defaultJobOpts }),
  migrateAiLogs:   new Queue(QUEUE_NAMES.MIGRATE_AI_LOGS,  { connection, defaultJobOptions: defaultJobOpts }),
};

export const queueEvents = {
  agentRuns:     new QueueEvents(QUEUE_NAMES.AGENT_RUNS,      { connection }),
  kbIndex:       new QueueEvents(QUEUE_NAMES.KB_INDEX,        { connection }),
  dailyBrief:    new QueueEvents(QUEUE_NAMES.DAILY_BRIEF,     { connection }),
  refunds:       new QueueEvents(QUEUE_NAMES.REFUNDS,         { connection }),
  migrateAiLogs: new QueueEvents(QUEUE_NAMES.MIGRATE_AI_LOGS, { connection }),
};

/* ---- producer helpers (used by api service) ---- */

export async function enqueueAgentRun(payload) {
  return queues.agentRuns.add('run', payload);
}
export async function enqueueKbIndex(payload) {
  return queues.kbIndex.add('index', payload);
}
export async function enqueueDailyBrief(date) {
  return queues.dailyBrief.add('generate', { date }, { jobId: `brief-${date}` });
}
export async function enqueueRefund(payload) {
  return queues.refunds.add('process', payload);
}
export async function enqueueMigrateAiLogs(payload = {}) {
  const dateKey = new Date().toISOString().slice(0, 10);
  return queues.migrateAiLogs.add('migrate', payload, { jobId: `migrate-${dateKey}` });
}

export async function shutdownQueues() {
  await Promise.all([
    queues.agentRuns.close(),
    queues.kbIndex.close(),
    queues.dailyBrief.close(),
    queues.refunds.close(),
    connection.quit(),
  ]);
}
