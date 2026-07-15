/**
 * GSM (Business & Sales) — standalone microservice
 *
 * Phase 4 microservice split. AI Core forwards business / sales intents here.
 * Run: PORT=9105 node services/ai-modules/gsm/server.js
 */
import http from 'http';

const PORT = Number(process.env.GSM_PORT || 9105);

async function handleBusiness(payload) {
  const { query, profile } = payload;
  const businessType = profile?.businessType || 'general';
  return {
    module: 'gsm',
    answer: `Business AI response to: "${query}". Type: ${businessType}. Demo · production will call GPT-4o-mini with sales-playbook KB.`,
    sources: ['SBP SME Guide 2024', 'HBS Sales Playbook'],
    type: 'Low-risk · GPT-4o-mini · Verified',
    suggestedFollowUps: [
      { id: 'gsm-stage',    text: 'Apka business kis stage par hai?' },
      { id: 'gsm-revenue',  text: 'Monthly revenue?' },
      { id: 'gsm-channel',  text: 'Online ya offline sales?' },
    ],
  };
}

const server = http.createServer((req, res) => {
  const setJson = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };

  if (req.method === 'GET' && req.url === '/health') {
    return setJson(200, { ok: true, service: 'gsm', uptimeSec: Math.floor(process.uptime()) });
  }

  if (req.method === 'GET' && req.url === '/info') {
    return setJson(200, {
      ok: true,
      module: 'gsm',
      label: 'Business & Sales',
      requiredStl: 1,
      requiredAiLevel: 0,
      industryRisk: 'low',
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
        const result = await handleBusiness(payload);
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
  console.log(`[gsm-service] listening on :${PORT}`);
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
process.on('SIGINT',  () => server.close(() => process.exit(0)));
