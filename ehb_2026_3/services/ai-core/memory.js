/**
 * AI Core — Memory System (Phase 2 Production)
 *
 * Storage layers:
 *  - Redis (primary): last 20 turns per user · fast read · TTL 30 days
 *  - MongoDB (fallback + persistence): full history · capped at 500 turns
 *  - In-memory Map (final fallback): when both unavailable, degrade gracefully
 *
 * Spec: ehb-info/10-ai-system/AI-MEMORY-SYSTEM.md
 *
 * AUTO-SAVE: Any change here MUST update AI-MEMORY-SYSTEM.md.
 */

const REDIS_LIMIT = 20;
const REDIS_TTL_SECONDS = 30 * 24 * 60 * 60; // 30 days
const REDIS_KEY = (userId) => `ai:memory:${userId}`;

// Lazy adapters — degrade gracefully when deps missing.
let redisClient = null;
let AiMemoryModel = null;
const _inMemoryStore = new Map(); // final fallback

function getRedis() {
  if (redisClient !== null) return redisClient;
  try {
    // eslint-disable-next-line global-require
    const { default: Redis } = require('ioredis');
    if (process.env.REDIS_URL) {
      redisClient = new Redis(process.env.REDIS_URL, {
        maxRetriesPerRequest: 1,
        connectTimeout: 2000,
        lazyConnect: true,
      });
      redisClient.connect().catch(() => {
        console.warn('[ai-core/memory] Redis connect failed; using Mongo+memory fallback');
        redisClient = false;
      });
    } else {
      redisClient = false;
    }
  } catch {
    redisClient = false;
  }
  return redisClient;
}

async function getMongoModel() {
  if (AiMemoryModel !== null) return AiMemoryModel;
  try {
    // ESM dynamic import — Mongo model lives in the API service
    // eslint-disable-next-line node/no-missing-require, global-require
    const mod = require('../api/src/models/AiMemory.js');
    AiMemoryModel = mod.default || mod;
  } catch {
    AiMemoryModel = false;
  }
  return AiMemoryModel;
}

/**
 * Save a turn — writes to Redis (last 20) + Mongo (full history).
 */
async function saveMemory(userId, turn) {
  if (!userId) return;
  const key = String(userId);
  const enriched = { ...turn, timestamp: turn.timestamp || Date.now() };

  // 1. In-memory mirror (always update for graceful fallback)
  const arr = _inMemoryStore.get(key) || [];
  arr.unshift(enriched);
  if (arr.length > REDIS_LIMIT) arr.length = REDIS_LIMIT;
  _inMemoryStore.set(key, arr);

  // 2. Redis (last 20, TTL 30d)
  const redis = getRedis();
  if (redis && typeof redis === 'object') {
    try {
      await redis.lpush(REDIS_KEY(userId), JSON.stringify(enriched));
      await redis.ltrim(REDIS_KEY(userId), 0, REDIS_LIMIT - 1);
      await redis.expire(REDIS_KEY(userId), REDIS_TTL_SECONDS);
    } catch (err) {
      console.warn('[ai-core/memory] Redis save failed:', err.message);
    }
  }

  // 3. Mongo (persistent full history)
  const Model = await getMongoModel();
  if (Model && typeof Model.findOneAndUpdate === 'function') {
    try {
      const doc = await Model.findOne({ userId });
      if (doc) {
        if (!doc.privacy?.memoryEnabled) return; // user opted out
        doc.appendTurn(enriched);
        if (doc.totalTurns % 10 === 0) doc.recomputePreferences();
        await doc.save();
      } else {
        await Model.create({ userId, turns: [enriched], totalTurns: 1 });
      }
    } catch (err) {
      console.warn('[ai-core/memory] Mongo save failed:', err.message);
    }
  }
}

/**
 * Load recent memory — Redis first, fallback to Mongo, fallback to in-memory.
 */
async function loadMemory(userId, opts = {}) {
  if (!userId) return [];
  const key = String(userId);
  const limit = opts.limit ?? 10;

  // 1. Try Redis
  const redis = getRedis();
  if (redis && typeof redis === 'object') {
    try {
      const items = await redis.lrange(REDIS_KEY(userId), 0, limit - 1);
      if (items && items.length > 0) {
        return items.map((s) => JSON.parse(s));
      }
    } catch (err) {
      // fall through
    }
  }

  // 2. Try Mongo
  const Model = await getMongoModel();
  if (Model && typeof Model.findOne === 'function') {
    try {
      const doc = await Model.findOne({ userId });
      if (doc && doc.privacy?.memoryEnabled !== false) {
        const turns = (doc.turns || []).slice(-limit).reverse();
        // re-hydrate Redis cache for next call
        if (redis && typeof redis === 'object' && turns.length > 0) {
          try {
            const pipeline = redis.pipeline();
            pipeline.del(REDIS_KEY(userId));
            for (const t of [...turns].reverse()) {
              pipeline.lpush(REDIS_KEY(userId), JSON.stringify(t));
            }
            pipeline.expire(REDIS_KEY(userId), REDIS_TTL_SECONDS);
            await pipeline.exec();
          } catch {
            /* ignore */
          }
        }
        return turns;
      }
    } catch (err) {
      // fall through
    }
  }

  // 3. In-memory fallback
  const arr = _inMemoryStore.get(key) || [];
  return arr.slice(0, limit);
}

/** Get user's preferred industries (top-3 by recent frequency). */
async function preferredIndustries(userId) {
  if (!userId) return [];
  const Model = await getMongoModel();
  if (Model) {
    try {
      const doc = await Model.findOne({ userId });
      if (doc?.preferredIndustries?.length) return doc.preferredIndustries;
    } catch {
      /* fall through */
    }
  }
  // Fallback: compute from in-memory
  const arr = _inMemoryStore.get(String(userId)) || [];
  const counts = {};
  for (const t of arr) {
    if (t.industry) counts[t.industry] = (counts[t.industry] || 0) + 1;
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([ind]) => ind);
}

/** Clear user memory (privacy / logout / GDPR). */
async function clearMemory(userId) {
  if (!userId) return;
  _inMemoryStore.delete(String(userId));

  const redis = getRedis();
  if (redis && typeof redis === 'object') {
    try {
      await redis.del(REDIS_KEY(userId));
    } catch {
      /* ignore */
    }
  }

  const Model = await getMongoModel();
  if (Model) {
    try {
      const doc = await Model.findOne({ userId });
      if (doc) {
        doc.turns = [];
        doc.preferredIndustries = [];
        doc.privacy.lastClearedAt = new Date();
        await doc.save();
      }
    } catch {
      /* ignore */
    }
  }
}

/** Toggle memory ON/OFF for user (privacy). */
async function setPrivacy(userId, enabled) {
  const Model = await getMongoModel();
  if (!Model) return null;
  const doc = await Model.findOneAndUpdate(
    { userId },
    { $set: { 'privacy.memoryEnabled': !!enabled } },
    { new: true, upsert: true }
  );
  return doc;
}

/** Health/debug. */
function memoryStats() {
  return {
    redisAvailable: !!(redisClient && typeof redisClient === 'object'),
    mongoAvailable: !!(AiMemoryModel && typeof AiMemoryModel.findOne === 'function'),
    inMemoryUsers: _inMemoryStore.size,
    inMemoryTurns: Array.from(_inMemoryStore.values()).reduce((s, a) => s + a.length, 0),
  };
}

module.exports = {
  saveMemory,
  loadMemory,
  preferredIndustries,
  clearMemory,
  setPrivacy,
  memoryStats,
};
