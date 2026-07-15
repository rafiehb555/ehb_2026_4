/**
 * OLS (Legal & Lawyer) — standalone microservice
 *
 * Phase 4 microservice split. AI Core forwards legal intents here.
 * Run: PORT=9102 node services/ai-modules/ols/server.js
 */
import http from 'http';

const PORT = Number(process.env.OLS_PORT || 9102);

async function handleLegal(payload) {
  const { query, profile, country = 'PK' } = payload;
  const jurisdiction = profile?.country || country;
  return {
    module: 'ols',
    answer: `Legal AI response to: "${query}". Jurisdiction: ${jurisdiction}. Demo · production will call GPT-4 with verified ${jurisdiction} legal KB.`,
    sources: ['Pakistan Penal Code', 'Bar Council Rulings 2024'],
    type: 'High-risk · GPT-4 · Verified',
    suggestedFollowUps: [
      { id: 'ols-jurisdiction', text: 'Konsa shehar ka case hai?' },
      { id: 'ols-case-type',    text: 'Civil ya criminal?' },
      { id: 'ols-evidence',     text: 'Koi document available hai?' },
    ],
    disclaimer: 'AI advice — verify with a licensed lawyer before action.',
  };
}

const server = http.createServer((req, res) => {
  const setJson = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };

  if (req.method === 'GET' && req.url === '/health') {
    return setJson(200, { ok: true, service: 'ols', uptimeSec: Math.floor(process.uptime()) });
  }

  if (req.method === 'GET' && req.url === '/info') {
    return setJson(200, {
      ok: true,
      module: 'ols',
      label: 'Legal & Lawyer',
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
        const result = await handleLegal(payload);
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
  console.log(`[ols-service] listening on :${PORT}`);
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
process.on('SIGINT',  () => server.close(() => process.exit(0)));
