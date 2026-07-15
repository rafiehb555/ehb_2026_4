/**
 * Module Forwarder — forwards module execution to standalone microservices.
 *
 * Phase 4 split: each industry module can run as its own container on
 * ports 9101–9106. AI Core forwards intent-routed requests via HTTP.
 *
 * Activation: set env `AI_MODULES_REMOTE=1` (or `=wms,ols` for partial).
 *
 * Endpoints:
 *   POST {SERVICE_URL}/handle   { query, profile, mode, ctx } → { ok, data }
 *   GET  {SERVICE_URL}/info     → { module, label, requiredStl, ... }
 *   GET  {SERVICE_URL}/health   → { ok, service, uptimeSec }
 *
 * Default URL map (override via env `AI_MODULES_BASE_URL` or per-module env):
 *   WMS_URL, OLS_URL, HPS_URL, JPS_URL, GSM_URL, FRX_URL
 */

// Default in-cluster URLs (Fly.io / Docker network DNS)
const DEFAULT_URLS = {
  WMS: process.env.WMS_URL || 'http://wms-service:9101',
  OLS: process.env.OLS_URL || 'http://ols-service:9102',
  HPS: process.env.HPS_URL || 'http://hps-service:9103',
  JPS: process.env.JPS_URL || 'http://jps-service:9104',
  GSM: process.env.GSM_URL || 'http://gsm-service:9105',
  FRX: process.env.FRX_URL || 'http://frx-service:9106',
};

// Map of FRANCHISE → FRX for backwards compat (router uses FRANCHISE key)
const KEY_ALIAS = { FRANCHISE: 'FRX' };

/**
 * Returns true if remote-forward is enabled for this module.
 * AI_MODULES_REMOTE=1            → all modules remote
 * AI_MODULES_REMOTE=wms,ols      → only listed modules remote
 * unset / empty                  → in-process (legacy)
 */
function isRemoteEnabled(industry) {
  const flag = (process.env.AI_MODULES_REMOTE || '').trim().toLowerCase();
  if (!flag) return false;
  if (flag === '1' || flag === 'true' || flag === 'all') return true;
  const key = (KEY_ALIAS[industry] || industry).toLowerCase();
  return flag.split(',').map((s) => s.trim()).includes(key);
}

function urlFor(industry) {
  const key = KEY_ALIAS[industry] || industry;
  return DEFAULT_URLS[key];
}

/**
 * Forward a module execution to its microservice.
 * Returns null if disabled. Throws on network/HTTP error so caller can
 * decide whether to fall back to in-process.
 */
async function forwardToModule(industry, payload, { timeoutMs = 8000 } = {}) {
  if (!isRemoteEnabled(industry)) return null;
  const baseUrl = urlFor(industry);
  if (!baseUrl) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const r = await fetch(`${baseUrl}/handle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!r.ok) {
      const text = await r.text().catch(() => '');
      throw new Error(`module_${industry}_http_${r.status}: ${text.slice(0, 200)}`);
    }
    const json = await r.json();
    if (!json?.ok) throw new Error(`module_${industry}_error: ${json?.error || 'unknown'}`);
    return json.data;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { forwardToModule, isRemoteEnabled, urlFor, DEFAULT_URLS };
