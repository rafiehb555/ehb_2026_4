/**
 * FRX (Franchise & ROI) — standalone microservice
 *
 * Phase 4 microservice split. AI Core forwards franchise / ROI intents here.
 * Run: PORT=9106 node services/ai-modules/frx/server.js
 */
import http from 'http';

const PORT = Number(process.env.FRX_PORT || 9106);

async function handleFranchise(payload) {
  const { query, profile } = payload;
  const budget = profile?.budget || 'PKR 1-5M';
  return {
    module: 'frx',
    answer: `Franchise AI response to: "${query}". Budget: ${budget}. Demo · production will call GPT-4o-mini with EHB tier-ROI calculator.`,
    sources: ['EHB 5-tier model', 'Pakistan SME ROI 2024'],
    type: 'Medium-risk · GPT-4o-mini · ROI-verified',
    suggestedFollowUps: [
      { id: 'frx-tier',     text: 'Konsa tier — Sub / Master / Corporate?' },
      { id: 'frx-region',   text: 'Konsi city / region?' },
      { id: 'frx-industry', text: 'Konsi industry me invest karna hai?' },
    ],
  };
}

const server = http.createServer((req, res) => {
  const setJson = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };

  if (req.method === 'GET' && req.url === '/health') {
    return setJson(200, { ok: true, service: 'frx', uptimeSec: Math.floor(process.uptime()) });
  }

  if (req.method === 'GET' && req.url === '/info') {
    return setJson(200, {
      ok: true,
      module: 'frx',
      label: 'Franchise & ROI',
      requiredStl: 3,
      requiredAiLevel: 0,
      industryRisk: 'medium',
      llm: 'gpt-4o-mini',
      version: '1.0.0',
    });
  }

  if (req.method === 'POST' && req.url === '/handle') {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', async () => {
      try {
        const payload = body ? JSON.parse(body) : {};
        const result = await handleFranchise(payload);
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
  console.log(`[frx-service] listening on :${PORT}`);
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
process.on('SIGINT',  () => server.close(() => process.exit(0)));
