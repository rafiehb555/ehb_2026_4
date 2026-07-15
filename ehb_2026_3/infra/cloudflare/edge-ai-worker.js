/**
 * EHB Edge AI Worker — Phase 5
 *
 * Runs on CloudFlare Workers globally (270+ POPs).
 * Handles L0 free queries with sub-200ms latency using:
 *   - Cached responses for top 1000 queries (KV namespace)
 *   - Workers AI for cheap on-edge inference (Llama 3 8B)
 *   - Falls back to /api/ai/route on miss
 *
 * Deploy: wrangler deploy infra/cloudflare/edge-ai-worker.js --name ehb-edge-ai
 *
 * Bindings (set in wrangler.toml):
 *   KV  → EHB_QUERY_CACHE
 *   AI  → ai (Workers AI)
 *   ENV → API_BASE
 */

const RATE_LIMIT_PER_IP = 30;     // 30 requests / 60s / IP
const RATE_LIMIT_WINDOW = 60_000;
const CACHE_TTL_SEC = 60 * 60;    // 1 hour cache for top queries
const EDGE_MODEL = '@cf/meta/llama-3.1-8b-instruct';

// In-memory rate-limit (per-isolate; for global use Durable Objects)
const ipBuckets = new Map();

function rateLimitOk(ip) {
  const now = Date.now();
  const bucket = ipBuckets.get(ip) || { count: 0, resetAt: now + RATE_LIMIT_WINDOW };
  if (now > bucket.resetAt) { bucket.count = 0; bucket.resetAt = now + RATE_LIMIT_WINDOW; }
  bucket.count += 1;
  ipBuckets.set(ip, bucket);
  return bucket.count <= RATE_LIMIT_PER_IP;
}

async function hashQuery(query, country) {
  const data = new TextEncoder().encode(`${country}:${query.toLowerCase().trim()}`);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders() });
    }
    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 });
    }

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (!rateLimitOk(ip)) {
      return Response.json({ ok: false, error: 'rate_limit', retryAfter: 60 }, { status: 429, headers: corsHeaders() });
    }

    const country = request.cf?.country || 'PK';
    const url = new URL(request.url);
    const body = await request.json().catch(() => ({}));
    const query = (body.query || '').trim();
    if (!query) return Response.json({ ok: false, error: 'query_required' }, { status: 400, headers: corsHeaders() });

    // 1. Cache lookup (top 1000 queries)
    const cacheKey = await hashQuery(query, country);
    const cached = await env.EHB_QUERY_CACHE.get(cacheKey, { type: 'json' });
    if (cached) {
      return Response.json({
        ok: true,
        source: 'edge-cache',
        country,
        latencyMs: 0,
        ...cached,
      }, { headers: corsHeaders() });
    }

    // 2. Try Workers AI for L0 simple queries
    const isSimple = query.length < 200 && !query.toLowerCase().includes('legal') && !query.toLowerCase().includes('medical');
    if (isSimple && env.ai) {
      try {
        const t0 = Date.now();
        const aiRes = await env.ai.run(EDGE_MODEL, {
          messages: [
            { role: 'system', content: 'You are EHB Dev AI. Concise, helpful, answer in user\'s language. STL gate not yet applied — keep generic and refer to /dev-ai for industry-specific advice.' },
            { role: 'user', content: query },
          ],
          max_tokens: 200,
        });
        const reply = aiRes.response || aiRes.result?.response || 'Sorry, edge AI returned empty.';
        const out = {
          answer: reply,
          model: EDGE_MODEL,
          source: 'edge-ai',
          country,
          latencyMs: Date.now() - t0,
        };
        // Cache async (don't block response)
        ctx.waitUntil(env.EHB_QUERY_CACHE.put(cacheKey, JSON.stringify(out), { expirationTtl: CACHE_TTL_SEC }));
        return Response.json({ ok: true, ...out }, { headers: corsHeaders() });
      } catch (e) {
        // fall through to origin
      }
    }

    // 3. Fall back to origin /api/ai/route
    try {
      const origin = await fetch(`${env.API_BASE}/api/ai/route`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Forwarded-For': ip,
          'X-Country': country,
        },
        body: JSON.stringify({ query, edge: true }),
      });
      const data = await origin.json();
      return Response.json({ ...data, source: 'origin', country }, { headers: corsHeaders() });
    } catch (e) {
      return Response.json({ ok: false, error: 'origin_unavailable' }, { status: 502, headers: corsHeaders() });
    }
  },
};
