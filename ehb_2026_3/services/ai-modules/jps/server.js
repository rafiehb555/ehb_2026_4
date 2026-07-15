/**
 * JPS (Career & Resume) — standalone microservice
 *
 * Phase 4 microservice split. AI Core forwards resume / career intents here.
 * Run: PORT=9104 node services/ai-modules/jps/server.js
 */
import http from 'http';

const PORT = Number(process.env.JPS_PORT || 9104);

async function handleCareer(payload) {
  const { query, profile } = payload;
  const role = profile?.targetRole || 'professional';
  return {
    module: 'jps',
    answer: `Career AI response to: "${query}". Target: ${role}. Demo · production will call GPT-4o-mini with ATS-optimized resume KB.`,
    sources: ['LinkedIn 2025 Skills Report', 'Rozee.pk job trends'],
    type: 'Low-risk · GPT-4o-mini · ATS-tuned',
    suggestedFollowUps: [
      { id: 'jps-role',       text: 'Konsi field target hai?' },
      { id: 'jps-experience', text: 'Kitne saal ka experience?' },
      { id: 'jps-location',   text: 'Konsi city me job chahiye?' },
    ],
  };
}

const server = http.createServer((req, res) => {
  const setJson = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };

  if (req.method === 'GET' && req.url === '/health') {
    return setJson(200, { ok: true, service: 'jps', uptimeSec: Math.floor(process.uptime()) });
  }

  if (req.method === 'GET' && req.url === '/info') {
    return setJson(200, {
      ok: true,
      module: 'jps',
      label: 'Career & Resume',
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
        const result = await handleCareer(payload);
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
  console.log(`[jps-service] listening on :${PORT}`);
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
process.on('SIGINT',  () => server.close(() => process.exit(0)));
