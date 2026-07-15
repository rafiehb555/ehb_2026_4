/**
 * ClickHouse client wrapper — Phase 4 analytics warehouse
 *
 * Used by /api/analytics/* read endpoints.
 * Buffered insert for ai_calls (batches of 500 / flushed every 5s).
 *
 * Lazy-init: returns no-op stub when CLICKHOUSE_URL env not set.
 */

let client = null;
const buffer = [];
let flushTimer = null;
const BUFFER_MAX = 500;
const FLUSH_INTERVAL_MS = 5000;

async function getClient() {
  if (!process.env.CLICKHOUSE_URL) return null;
  if (client) return client;
  try {
    const mod = await import('@clickhouse/client');
    client = mod.createClient({
      url: process.env.CLICKHOUSE_URL,
      database: 'ehb',
      username: process.env.CLICKHOUSE_USER || 'default',
      password: process.env.CLICKHOUSE_PASSWORD || '',
      compression: { request: true, response: true },
    });
    return client;
  } catch (e) {
    // Package not installed → run without analytics
    return null;
  }
}

/* ----------------------- buffered insert ai_calls ----------------------- */

export function logAiCall(payload) {
  // payload: { userId, module, model, intent, stlLevel, aiLevel, country, tokensIn, tokensOut, latencyMs, costUsd, status, feedback }
  buffer.push({
    ts:         new Date().toISOString(),
    user_id:    String(payload.userId || ''),
    module:     payload.module || 'unknown',
    model:      payload.model || 'unknown',
    intent:     payload.intent || '',
    stl_level:  Number(payload.stlLevel || 0),
    ai_level:   Number(payload.aiLevel || 0),
    country:    payload.country || 'PK',
    tokens_in:  Number(payload.tokensIn || 0),
    tokens_out: Number(payload.tokensOut || 0),
    latency_ms: Number(payload.latencyMs || 0),
    cost_usd:   Number(payload.costUsd || 0).toFixed(6),
    status:     payload.status || 'ok',
    feedback:   payload.feedback === 1 ? 1 : payload.feedback === -1 ? -1 : 0,
  });
  if (buffer.length >= BUFFER_MAX) flushNow().catch(() => {});
  scheduleFlush();
}

function scheduleFlush() {
  if (flushTimer) return;
  flushTimer = setTimeout(() => {
    flushTimer = null;
    flushNow().catch(() => {});
  }, FLUSH_INTERVAL_MS);
}

async function flushNow() {
  if (buffer.length === 0) return;
  const ch = await getClient();
  if (!ch) {
    buffer.length = 0; // drop if CH not configured
    return;
  }
  const batch = buffer.splice(0, buffer.length);
  try {
    await ch.insert({ table: 'ai_calls', values: batch, format: 'JSONEachRow' });
  } catch (e) {
    // Re-buffer on failure (with cap to prevent memory blow)
    if (buffer.length < BUFFER_MAX * 2) buffer.unshift(...batch);
    console.warn('[clickhouse] flush failed:', e?.message);
  }
}

/* ------------------------- read queries --------------------------------- */

export async function query(sql, params = {}) {
  const ch = await getClient();
  if (!ch) return null;
  const res = await ch.query({ query: sql, query_params: params, format: 'JSONEachRow' });
  return res.json();
}

export async function topModules30d() {
  return query('SELECT * FROM v_top_modules_30d');
}

export async function dau30d() {
  return query('SELECT * FROM v_dau_30d');
}

export async function costByModelLastNDays(days = 30) {
  return query(
    `SELECT model, count() AS calls, sum(cost_usd) AS usd
     FROM ai_calls WHERE ts >= now() - INTERVAL {days:UInt32} DAY
     GROUP BY model ORDER BY usd DESC`,
    { days },
  );
}

export async function userActivityTimeline(userId, days = 30) {
  return query(
    `SELECT toDate(ts) AS date, count() AS calls
     FROM ai_calls
     WHERE user_id = {userId:String} AND ts >= now() - INTERVAL {days:UInt32} DAY
     GROUP BY date ORDER BY date`,
    { userId, days },
  );
}

/* ------------------------------ shutdown -------------------------------- */

export async function shutdownClickhouse() {
  await flushNow();
  if (client) await client.close();
}

process.on('beforeExit', shutdownClickhouse);
