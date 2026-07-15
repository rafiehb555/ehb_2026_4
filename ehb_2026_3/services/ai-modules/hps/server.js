/**
 * HPS (Education & Tutor) — standalone microservice
 *
 * Phase 4 microservice split. AI Core forwards tutor / study-help intents here.
 * Run: PORT=9103 node services/ai-modules/hps/server.js
 */
import http from 'http';

const PORT = Number(process.env.HPS_PORT || 9103);

async function handleTutor(payload) {
  const { query, profile } = payload;
  const grade = profile?.grade || 'general';
  return {
    module: 'hps',
    answer: `Tutor AI response to: "${query}". Level: ${grade}. Demo · production will call GPT-4o-mini with curriculum-mapped KB.`,
    sources: ['Punjab Textbook Board', 'Khan Academy', 'OpenStax'],
    type: 'Low-risk · GPT-4o-mini · Curriculum-mapped',
    suggestedFollowUps: [
      { id: 'hps-grade',   text: 'Apki class konsi hai?' },
      { id: 'hps-board',   text: 'Punjab / Sindh / Federal board?' },
      { id: 'hps-subject', text: 'Konsa subject?' },
    ],
  };
}

const server = http.createServer((req, res) => {
  const setJson = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };

  if (req.method === 'GET' && req.url === '/health') {
    return setJson(200, { ok: true, service: 'hps', uptimeSec: Math.floor(process.uptime()) });
  }

  if (req.method === 'GET' && req.url === '/info') {
    return setJson(200, {
      ok: true,
      module: 'hps',
      label: 'Education & Tutor',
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
        const result = await handleTutor(payload);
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
  console.log(`[hps-service] listening on :${PORT}`);
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
process.on('SIGINT',  () => server.close(() => process.exit(0)));
