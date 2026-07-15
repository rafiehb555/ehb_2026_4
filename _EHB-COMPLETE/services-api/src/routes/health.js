import { Router } from 'express';
import { isConnected } from '../config/db.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({
    ok: true,
    status: 'ok',
    service: 'EHB API',
    time: new Date().toISOString(),
    uptimeSec: Math.round(process.uptime()),
    db: isConnected() ? 'connected' : 'disconnected',
  });
});

// Liveness probe (no DB check) — for k8s + Fly machine health
router.get('/live', (_req, res) => {
  res.json({ ok: true, alive: true, ts: new Date().toISOString() });
});

// Readiness probe (DB + ready to serve)
router.get('/ready', (_req, res) => {
  const ready = isConnected();
  res.status(ready ? 200 : 503).json({ ok: ready, ready, db: ready ? 'connected' : 'disconnected' });
});

export default router;
