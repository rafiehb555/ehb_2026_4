/**
 * /api/power/* — Power-User Portal (L10 only)
 *
 * Phase 3 deliverable. Premium features for L10 subscribers ($1000/mo · L9 ELITE):
 *   - Bulk export of own data (CSV/JSON)
 *   - Custom KB upload (Phase 4 will plug into RAG)
 *   - API key management
 *   - Custom prompt templates
 *   - White-label preview
 *
 * Endpoints (L10 gated by requireAiLevel(10)):
 *   GET  /status                   — confirm L10 access + entitlements
 *   POST /export/conversations     — CSV/JSON bulk export of AI history
 *   POST /export/feedback          — bulk export of 👍/👎 feedback
 *   POST /export/profile           — full profile dump
 *
 *   GET  /kb                       — list custom KB documents
 *   POST /kb/upload                — upload doc/PDF/MD into custom KB
 *   DELETE /kb/:id                 — remove from KB
 *
 *   GET  /api-keys                 — list active keys
 *   POST /api-keys                 — generate new key
 *   DELETE /api-keys/:id           — revoke
 *
 *   GET  /prompts                  — list custom prompt templates
 *   POST /prompts                  — save new template
 */
import express from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
router.use(requireAuth);

/* -------------------------- L10 access middleware ----------------------- */

function requireL10(req, res, next) {
  // Allow if AI subscription tier is L10 OR user.role==='founder'
  const sub = req.user?.aiSubscription;
  const tier = sub?.tier || 0;
  if (tier >= 10 || req.user?.role === 'founder') {
    return next();
  }
  return res.status(403).json({
    ok: false,
    error: 'l10_required',
    currentTier: tier,
    upgradeUrl: '/ai-subscription',
    message: 'Power-user portal requires L10 ($1000/mo) subscription.',
  });
}

router.use(requireL10);

/* ------------------------------- demo data ------------------------------ */

const customKb = [
  { id: 'kb-001', name: 'Internal product catalog 2026.pdf', size: 4_200_000, uploadedAt: Date.now() - 14 * 24 * 3600 * 1000, chunks: 124, status: 'indexed' },
  { id: 'kb-002', name: 'Customer service playbook.docx',     size: 380_000,   uploadedAt: Date.now() - 7  * 24 * 3600 * 1000, chunks:  42, status: 'indexed' },
  { id: 'kb-003', name: 'FBR tax updates 2026 Q1.pdf',         size: 1_800_000, uploadedAt: Date.now() - 2  * 24 * 3600 * 1000, chunks:  68, status: 'indexed' },
];

const apiKeys = [
  { id: 'key-001', label: 'Production CRM',  createdAt: Date.now() - 30 * 24 * 3600 * 1000, lastUsedAt: Date.now() - 3 * 60 * 60 * 1000, callsThisMonth: 12_840, prefix: 'ehb_live_xK7p…' },
  { id: 'key-002', label: 'Mobile app v1',   createdAt: Date.now() - 10 * 24 * 3600 * 1000, lastUsedAt: Date.now() - 5 * 60 * 1000,        callsThisMonth: 3_412,  prefix: 'ehb_live_qR9w…' },
];

const customPrompts = [
  { id: 'pr-001', name: 'Lawyer · property dispute',  module: 'OLS', createdAt: Date.now() - 5 * 24 * 3600 * 1000, uses: 24 },
  { id: 'pr-002', name: 'Diabetes daily check-in',    module: 'WMS', createdAt: Date.now() - 12 * 24 * 3600 * 1000, uses: 89 },
];

/* ------------------------------- routes --------------------------------- */

router.get('/status', (req, res) => {
  res.json({
    ok: true,
    data: {
      tier: 'L10',
      label: 'God Mode',
      pricePerMonth: 1000,
      entitlements: {
        bulkExport: true,
        customKb: { allowed: true, currentDocs: customKb.length, maxDocs: 100, currentMb: customKb.reduce((s, k) => s + k.size, 0) / 1_000_000, maxMb: 5_000 },
        apiKeys:   { allowed: true, current: apiKeys.length, max: 10 },
        customPrompts: { allowed: true, current: customPrompts.length, max: 50 },
        whiteLabel: { allowed: true, status: 'preview' },
        prioritySupport: true,
        dedicatedAccountManager: true,
      },
    },
  });
});

/* ----- bulk export ----- */

router.post('/export/conversations', (req, res) => {
  const fmt = (req.body && req.body.format) || 'json';
  // Phase 4 backend: stream from AiMemory collection, format CSV/JSON, return signed S3 URL
  res.json({
    ok: true,
    data: {
      format: fmt,
      exportId: 'exp-' + Date.now(),
      estimatedRows: 4_812,
      estimatedSizeMb: 12,
      status: 'queued',
      downloadUrl: null,
      eta: '2 minutes',
    },
  });
});

router.post('/export/feedback', (_req, res) => {
  res.json({ ok: true, data: { exportId: 'exp-' + Date.now(), estimatedRows: 240, status: 'queued', eta: '30 seconds' } });
});

router.post('/export/profile', (_req, res) => {
  res.json({ ok: true, data: { exportId: 'exp-' + Date.now(), kind: 'full-profile', status: 'queued', eta: '10 seconds' } });
});

/* ----- custom KB ----- */

router.get('/kb', (_req, res) => {
  res.json({ ok: true, data: customKb });
});

router.post('/kb/upload', (req, res) => {
  const { name, sizeBytes } = req.body || {};
  if (!name) return res.status(400).json({ ok: false, error: 'name_required' });
  const id = 'kb-' + String(customKb.length + 1).padStart(3, '0');
  const doc = {
    id, name,
    size: sizeBytes || 0,
    uploadedAt: Date.now(),
    chunks: 0,
    status: 'indexing',
  };
  customKb.push(doc);
  // Phase 4 backend: stream upload to S3 → text-extract → embed → store in pgvector
  setTimeout(() => {
    doc.status = 'indexed';
    doc.chunks = Math.floor(doc.size / 30_000) || 1;
  }, 100);
  res.json({ ok: true, data: doc, message: 'Indexing started · usable in queries within 5 minutes' });
});

router.delete('/kb/:id', (req, res) => {
  const idx = customKb.findIndex((k) => k.id === req.params.id);
  if (idx < 0) return res.status(404).json({ ok: false, error: 'not_found' });
  const removed = customKb.splice(idx, 1)[0];
  res.json({ ok: true, data: removed, message: 'Removed from KB · re-indexed within 1 minute' });
});

/* ----- API keys ----- */

router.get('/api-keys', (_req, res) => {
  res.json({ ok: true, data: apiKeys });
});

router.post('/api-keys', (req, res) => {
  const { label } = req.body || {};
  if (!label) return res.status(400).json({ ok: false, error: 'label_required' });
  if (apiKeys.length >= 10) return res.status(400).json({ ok: false, error: 'max_keys_reached' });
  // Generate a fake demo key (Phase 4: real signed keys)
  const rand = Math.random().toString(36).slice(2, 18);
  const key = {
    id: 'key-' + String(apiKeys.length + 1).padStart(3, '0'),
    label,
    createdAt: Date.now(),
    lastUsedAt: null,
    callsThisMonth: 0,
    prefix: `ehb_live_${rand.slice(0, 4)}…`,
    fullKey: `ehb_live_${rand}_THIS_IS_SHOWN_ONCE`,
  };
  apiKeys.push({ ...key, fullKey: undefined });
  res.json({ ok: true, data: key, warning: 'Store this key safely · it will not be shown again' });
});

router.delete('/api-keys/:id', (req, res) => {
  const idx = apiKeys.findIndex((k) => k.id === req.params.id);
  if (idx < 0) return res.status(404).json({ ok: false, error: 'not_found' });
  const k = apiKeys.splice(idx, 1)[0];
  res.json({ ok: true, data: { id: k.id, revoked: true } });
});

/* ----- custom prompts ----- */

router.get('/prompts', (_req, res) => {
  res.json({ ok: true, data: customPrompts });
});

router.post('/prompts', (req, res) => {
  const { name, module, template } = req.body || {};
  if (!name || !module) return res.status(400).json({ ok: false, error: 'name_and_module_required' });
  const id = 'pr-' + String(customPrompts.length + 1).padStart(3, '0');
  const p = { id, name, module, template: template || '', createdAt: Date.now(), uses: 0 };
  customPrompts.push(p);
  res.json({ ok: true, data: p });
});

export default router;
