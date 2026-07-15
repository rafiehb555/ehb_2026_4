/**
 * /api/white-label/* — White-label SDK
 *
 * Phase 5 final. Lets franchisees + enterprise wrap EHB AI under their brand:
 *   - Custom subdomain (acme.ehb.ai → tenant_id=acme)
 *   - Custom logo / colors / fonts
 *   - Per-tenant API keys + usage quota
 *   - Custom prompt overrides per module
 *   - Independent billing
 *
 * Endpoints:
 *   Public (with X-Tenant header):
 *     GET  /branding              — fetch branding config (logo, colors, fonts)
 *
 *   Tenant admin (X-Tenant + X-Tenant-API-Key):
 *     GET  /me                    — tenant info + usage
 *     PUT  /branding              — update branding
 *     POST /api-keys              — generate API key
 *     GET  /usage                 — call counts + cost
 *
 *   Founder/EHB admin:
 *     GET  /tenants               — list all tenants
 *     POST /tenants               — onboard new tenant
 *     GET  /tenants/:id           — single tenant detail
 *     PUT  /tenants/:id/status    — activate / suspend / pause
 */
import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireFounder } from '../middleware/requireFounder.js';

const router = express.Router();

/* ---------------------------- in-memory store --------------------------- */

const tenants = [
  {
    id: 'tenant_acme',
    name: 'Acme Healthcare',
    subdomain: 'acme',
    customDomain: 'ai.acmehealth.com',
    apiKeyHash: 'hash_demo_acme',
    apiKeyPrefix: 'wl_acme_xK7p…',
    status: 'active',
    plan: 'enterprise',
    branding: {
      logoUrl: 'https://acme.example.com/logo.png',
      primaryColor: '#0066CC',
      accentColor: '#F0B90B',
      fontFamily: 'Inter',
      darkMode: true,
      hideEhbLogo: false,
    },
    modules: ['wms', 'ols', 'jps'],
    quota: { dailyAiCalls: 5000, monthlyUsd: 1000 },
    usage: { todayCalls: 412, monthCallsUsd: 124.50 },
    createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
    contractValueUsd: 50000,
  },
  {
    id: 'tenant_lahorebar',
    name: 'Lahore Bar Council',
    subdomain: 'lahorebar',
    customDomain: null,
    apiKeyHash: 'hash_demo_lhrbar',
    apiKeyPrefix: 'wl_lhrbar_qR9w…',
    status: 'active',
    plan: 'professional',
    branding: {
      logoUrl: 'https://lahorebar.example.com/logo.png',
      primaryColor: '#1A4D2E',
      accentColor: '#F0B90B',
      fontFamily: 'DM Sans',
      darkMode: false,
      hideEhbLogo: false,
    },
    modules: ['ols'],
    quota: { dailyAiCalls: 1000, monthlyUsd: 200 },
    usage: { todayCalls: 89, monthCallsUsd: 41.20 },
    createdAt: Date.now() - 14 * 24 * 60 * 60 * 1000,
    contractValueUsd: 12000,
  },
];

/* ----------------------- tenant resolver middleware --------------------- */

function resolveTenant(req, res, next) {
  const id = req.headers['x-tenant'] || req.query.tenant;
  if (!id) return res.status(400).json({ ok: false, error: 'tenant_required', message: 'Set X-Tenant header.' });
  const tenant = tenants.find((t) => t.id === id || t.subdomain === id);
  if (!tenant) return res.status(404).json({ ok: false, error: 'tenant_not_found' });
  if (tenant.status !== 'active') return res.status(403).json({ ok: false, error: 'tenant_suspended' });
  req.tenant = tenant;
  next();
}

function requireTenantApiKey(req, res, next) {
  const key = req.headers['x-tenant-api-key'];
  if (!key) return res.status(401).json({ ok: false, error: 'api_key_required' });
  // Phase 5 backend: hash-compare against tenant.apiKeyHash with crypto.timingSafeEqual
  if (!key.startsWith('wl_' + req.tenant.subdomain + '_')) {
    return res.status(403).json({ ok: false, error: 'api_key_mismatch' });
  }
  next();
}

/* --------------------------- public endpoints --------------------------- */

router.get('/branding', resolveTenant, (req, res) => {
  res.json({
    ok: true,
    data: {
      tenantId: req.tenant.id,
      tenantName: req.tenant.name,
      branding: req.tenant.branding,
      enabledModules: req.tenant.modules,
    },
  });
});

/* ----------------------- tenant admin endpoints ------------------------- */

router.get('/me', resolveTenant, requireTenantApiKey, (req, res) => {
  const t = req.tenant;
  res.json({
    ok: true,
    data: {
      id: t.id,
      name: t.name,
      subdomain: t.subdomain,
      customDomain: t.customDomain,
      plan: t.plan,
      modules: t.modules,
      quota: t.quota,
      usage: t.usage,
      contractValueUsd: t.contractValueUsd,
      apiKeyPrefix: t.apiKeyPrefix,
    },
  });
});

router.put('/branding', resolveTenant, requireTenantApiKey, (req, res) => {
  const allowed = ['logoUrl', 'primaryColor', 'accentColor', 'fontFamily', 'darkMode', 'hideEhbLogo'];
  for (const k of allowed) {
    if (req.body[k] !== undefined) req.tenant.branding[k] = req.body[k];
  }
  res.json({ ok: true, data: req.tenant.branding });
});

router.post('/api-keys', resolveTenant, requireTenantApiKey, (req, res) => {
  const { label } = req.body || {};
  const rand = Math.random().toString(36).slice(2, 18);
  const fullKey = `wl_${req.tenant.subdomain}_${rand}_PROD`;
  // Phase 5 backend: hash + store · associate with tenant + label
  res.json({
    ok: true,
    data: {
      label: label || 'unnamed',
      prefix: `wl_${req.tenant.subdomain}_${rand.slice(0, 4)}…`,
      fullKey,
      warning: 'Store this key safely · it will not be shown again',
    },
  });
});

router.get('/usage', resolveTenant, requireTenantApiKey, (req, res) => {
  // Phase 5 backend: aggregate from ai_calls scoped to tenant
  res.json({
    ok: true,
    data: {
      tenantId: req.tenant.id,
      today: { calls: req.tenant.usage.todayCalls, costUsd: req.tenant.usage.monthCallsUsd / 30 },
      thisMonth: { calls: req.tenant.usage.todayCalls * 30, costUsd: req.tenant.usage.monthCallsUsd },
      quotaRemaining: {
        dailyCalls: Math.max(0, req.tenant.quota.dailyAiCalls - req.tenant.usage.todayCalls),
        monthlyUsd: Math.max(0, req.tenant.quota.monthlyUsd - req.tenant.usage.monthCallsUsd),
      },
      byModule: req.tenant.modules.map((m) => ({ module: m, calls: Math.floor(req.tenant.usage.todayCalls / req.tenant.modules.length) })),
    },
  });
});

/* ---------------------- founder/EHB admin endpoints --------------------- */

router.get('/tenants', requireAuth, requireFounder, (_req, res) => {
  res.json({
    ok: true,
    data: tenants.map((t) => ({
      id: t.id,
      name: t.name,
      subdomain: t.subdomain,
      status: t.status,
      plan: t.plan,
      contractValueUsd: t.contractValueUsd,
      todayCalls: t.usage.todayCalls,
      createdAt: new Date(t.createdAt).toISOString(),
    })),
    totalContractValueUsd: tenants.reduce((s, t) => s + t.contractValueUsd, 0),
  });
});

router.post('/tenants', requireAuth, requireFounder, (req, res) => {
  const { name, subdomain, plan, modules, customDomain, contractValueUsd } = req.body || {};
  if (!name || !subdomain) return res.status(400).json({ ok: false, error: 'name_and_subdomain_required' });
  if (tenants.find((t) => t.subdomain === subdomain)) {
    return res.status(409).json({ ok: false, error: 'subdomain_taken' });
  }
  const id = 'tenant_' + subdomain;
  const rand = Math.random().toString(36).slice(2, 18);
  const apiKey = `wl_${subdomain}_${rand}_PROD`;
  const t = {
    id, name, subdomain,
    customDomain: customDomain || null,
    apiKeyHash: 'hash_' + rand,
    apiKeyPrefix: `wl_${subdomain}_${rand.slice(0, 4)}…`,
    status: 'active',
    plan: plan || 'professional',
    branding: { logoUrl: '', primaryColor: '#7B6EF6', accentColor: '#F0B90B', fontFamily: 'DM Sans', darkMode: true, hideEhbLogo: false },
    modules: modules || ['wms', 'ols', 'hps', 'jps', 'gsm', 'frx'],
    quota: plan === 'enterprise' ? { dailyAiCalls: 10000, monthlyUsd: 5000 } : { dailyAiCalls: 1000, monthlyUsd: 200 },
    usage: { todayCalls: 0, monthCallsUsd: 0 },
    createdAt: Date.now(),
    contractValueUsd: Number(contractValueUsd || 0),
  };
  tenants.push(t);
  res.json({
    ok: true,
    data: { ...t, apiKeyHash: undefined },
    onboardingApiKey: apiKey,
    warning: 'Share this key with the tenant · it will not be shown again',
  });
});

router.get('/tenants/:id', requireAuth, requireFounder, (req, res) => {
  const t = tenants.find((x) => x.id === req.params.id);
  if (!t) return res.status(404).json({ ok: false, error: 'not_found' });
  res.json({ ok: true, data: { ...t, apiKeyHash: undefined } });
});

router.put('/tenants/:id/status', requireAuth, requireFounder, (req, res) => {
  const t = tenants.find((x) => x.id === req.params.id);
  if (!t) return res.status(404).json({ ok: false, error: 'not_found' });
  const next = req.body?.status;
  if (!['active', 'suspended', 'paused'].includes(next)) {
    return res.status(400).json({ ok: false, error: 'invalid_status' });
  }
  t.status = next;
  res.json({ ok: true, data: { id: t.id, status: t.status } });
});

export default router;
