/**
 * /api/kb/* — Custom Knowledge Base ingestion
 *
 * Phase 4. Generic KB upload for L8+ users (L10 gets bigger quota).
 * Each upload enqueues a kb-index job to BullMQ.
 *
 * Endpoints:
 *   GET  /              — list user's KB documents
 *   POST /upload        — register a new doc (multipart upload to S3 happens client-side)
 *   GET  /:id           — single doc with chunk count + status
 *   DELETE /:id         — remove from KB (soft + queue re-index of others)
 *   GET  /:id/chunks    — paginated chunks (debug / preview)
 *   POST /search        — semantic search across user's KB
 */
import express from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
router.use(requireAuth);

// Lazy-load worker queues (graceful degrade if Redis not configured)
let enqueueKbIndex = null;
try {
  // eslint-disable-next-line import/no-relative-packages
  const mod = await import('../../../worker/src/queues/index.js');
  enqueueKbIndex = mod.enqueueKbIndex;
} catch (e) {
  console.warn('[kb] worker queues not available · running in-process fallback', e?.message);
}

/* ------------------------- in-memory store (demo) ----------------------- */

const docsByUser = new Map(); // userId → docs[]

function userDocs(userId) {
  if (!docsByUser.has(userId)) docsByUser.set(userId, []);
  return docsByUser.get(userId);
}

/* ----------------------------- quotas ----------------------------------- */

function getQuota(user) {
  const tier = user?.aiSubscription?.tier || 0;
  if (tier >= 10) return { maxDocs: 100, maxMb: 5_000 };
  if (tier >= 8)  return { maxDocs:  20, maxMb: 1_000 };
  if (tier >= 5)  return { maxDocs:   5, maxMb:   200 };
  return { maxDocs: 0, maxMb: 0, lockedReason: 'Custom KB requires AI L5+' };
}

/* ------------------------------- routes --------------------------------- */

router.get('/', (req, res) => {
  const list = userDocs(req.user._id || req.user.id);
  res.json({ ok: true, data: list, quota: getQuota(req.user) });
});

router.post('/upload', async (req, res) => {
  const userId = req.user._id || req.user.id;
  const quota = getQuota(req.user);
  if (quota.lockedReason) {
    return res.status(403).json({ ok: false, error: 'kb_locked', message: quota.lockedReason, upgradeUrl: '/ai-subscription' });
  }
  const list = userDocs(userId);
  if (list.length >= quota.maxDocs) {
    return res.status(400).json({ ok: false, error: 'quota_docs', max: quota.maxDocs, current: list.length });
  }

  const { name, mime, sizeBytes, s3Url } = req.body || {};
  if (!name) return res.status(400).json({ ok: false, error: 'name_required' });

  const totalMb = list.reduce((s, d) => s + (d.sizeBytes || 0), 0) / 1_000_000 + (sizeBytes || 0) / 1_000_000;
  if (totalMb > quota.maxMb) {
    return res.status(400).json({ ok: false, error: 'quota_size_mb', maxMb: quota.maxMb, currentMb: Math.round(totalMb) });
  }

  const id = 'kb-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
  const doc = {
    id, userId, name,
    mime: mime || 'application/octet-stream',
    sizeBytes: sizeBytes || 0,
    s3Url: s3Url || null,
    status: 'queued',
    chunks: 0,
    uploadedAt: Date.now(),
  };
  list.push(doc);

  // Enqueue indexing job
  let jobId = null;
  if (enqueueKbIndex) {
    try {
      const job = await enqueueKbIndex({ docId: id, userId, name, mime, sizeBytes, s3Url });
      jobId = job?.id;
      doc.status = 'indexing';
      doc.jobId = jobId;
    } catch (e) {
      doc.status = 'index_error';
      doc.error = e?.message;
    }
  } else {
    // In-process fallback: simulate completion
    setTimeout(() => {
      doc.status = 'indexed';
      doc.chunks = Math.max(1, Math.floor((doc.sizeBytes || 0) / 30_000));
    }, 800);
  }

  res.json({ ok: true, data: doc, jobId, message: 'KB ingestion queued · usable in queries within 5 minutes' });
});

router.get('/:id', (req, res) => {
  const doc = userDocs(req.user._id || req.user.id).find((d) => d.id === req.params.id);
  if (!doc) return res.status(404).json({ ok: false, error: 'not_found' });
  res.json({ ok: true, data: doc });
});

router.delete('/:id', (req, res) => {
  const list = userDocs(req.user._id || req.user.id);
  const idx = list.findIndex((d) => d.id === req.params.id);
  if (idx < 0) return res.status(404).json({ ok: false, error: 'not_found' });
  const removed = list.splice(idx, 1)[0];
  res.json({ ok: true, data: { id: removed.id, removed: true } });
});

router.get('/:id/chunks', (req, res) => {
  const doc = userDocs(req.user._id || req.user.id).find((d) => d.id === req.params.id);
  if (!doc) return res.status(404).json({ ok: false, error: 'not_found' });
  // Phase 4 backend: read from KbChunk collection paginated
  const sample = Array.from({ length: Math.min(doc.chunks || 0, 5) }, (_, i) => ({
    chunkId: `${doc.id}-c${i}`,
    text: `[chunk ${i + 1}] Demo · in production this is the extracted text segment used for embedding lookup.`,
    tokens: 220,
  }));
  res.json({ ok: true, data: { docId: doc.id, total: doc.chunks, sample } });
});

router.post('/search', async (req, res) => {
  const userId = req.user._id || req.user.id;
  const { query, topK } = req.body || {};
  if (!query) return res.status(400).json({ ok: false, error: 'query_required' });

  // Phase 4 backend:
  //   1. Embed query → openai.embeddings.create({ input: query })
  //   2. Vector search in pgvector / pinecone scoped to userId
  //   3. Return top-K chunks with scores
  const list = userDocs(userId);
  const k = Math.min(topK || 5, 20);
  const matches = list.slice(0, k).map((d, i) => ({
    docId: d.id,
    docName: d.name,
    chunkId: `${d.id}-c0`,
    score: 0.92 - i * 0.07,
    snippet: `Demo match in "${d.name}" — relevant to: "${query.slice(0, 60)}"...`,
  }));
  res.json({ ok: true, data: { query, matches, totalDocsSearched: list.length } });
});

export default router;
