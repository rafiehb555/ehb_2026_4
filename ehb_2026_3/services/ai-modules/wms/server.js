/**
 * WMS (Health & Diagnosis) — standalone microservice
 *
 * Phase 4 microservice split sample. Each industry module can run as its own
 * container, scaled independently. AI Core forwards to industry-specific
 * service via service mesh (or direct HTTP at first).
 *
 * Flow:
 *   ai-core /api/ai/route → detects WMS intent → POST http://wms-service:9101/handle
 *
 * This pattern repeats for OLS (port 9102), HPS (9103), JPS (9104), GSM (9105), FRX (9106).
 *
 * Run: PORT=9101 node services/ai-modules/wms/server.js
 */
import http from 'http';

const PORT = Number(process.env.WMS_PORT || 9101);

// Phase 4: import the actual diagnosis logic
//   import diagnosis from '../diagnosis.js';
// For now, demo handler:
async function handleDiagnosis(payload) {
  const { query, profile } = payload;
  const profileNote = profile?.conditions?.length
    ? ` Considering your ${profile.conditions.join(', ')}.`
    : '';
  return {
    module: 'wms',
    answer: `Health AI response to: "${query}".${profileNote} Demo · production will call GPT-4 with WHO-verified medical KB.`,
    sources: ['WHO 2024', 'Mayo Clinic'],
    type: 'High-risk · GPT-4 · Verified',
    suggestedFollowUps: [
      { id: 'wms-area',     text: 'Kahan dard hai?' },
      { id: 'wms-severity', text: 'Severity 1-10?' },
      { id: 'wms-extra',    text: 'Koi aur symptom?' },
    ],
  };
}

const server = http.createServer((req, res) => {
  const setJson = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };

  if (req.method === 'GET' && req.url === '/health') {
    return setJson(200, { ok: true, service: 'wms', uptimeSec: Math.floor(process.uptime()) });
  }

  if (req.method === 'GET' && req.url === '/info') {
    return setJson(200, {
      ok: true,
      module: 'wms',
      label: 'Health & Diagnosis',
      requiredStl: 5,
      requiredAiLevel: 0,
      industryRisk: 'high',
      llm: 'gpt-4',
      version: '1.0.0',
    });
  }

  if (req.method === 'POST' && req.url === '/handle') {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', async () => {
      try {
        const payload = body ? JSON.parse(body) : {};
        const result = await handleDiagnosis(payload);
        setJson(200, { ok: true, data: result });
      } catch (e) {
        setJson(400, { ok: false, error: e?.message || 'bad_request' });
      }
    });
    return;
  }

  setJson(404, { ok: false, error: 'not_found' });
});

server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`[wms-service] listening on :${PORT}`);
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
process.on('SIGINT',  () => server.close(() => process.exit(0)));
