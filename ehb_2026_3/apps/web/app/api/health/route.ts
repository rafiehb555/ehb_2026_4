/**
 * Web app health endpoint — required by:
 *   - fly.web.toml http_service.checks.path=/api/health
 *   - scripts/smoke-test.mjs
 *   - CloudFlare uptime monitor
 *
 * Returns {ok:true} for liveness · proxies API health for full check.
 */
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5100';

export async function GET() {
  let apiOk = false;
  let apiStatus = 'unknown';
  try {
    const r = await fetch(`${API_BASE}/api/health/live`, {
      signal: AbortSignal.timeout(2000),
      cache: 'no-store',
    });
    apiOk = r.ok;
    apiStatus = r.ok ? 'connected' : `http_${r.status}`;
  } catch {
    apiStatus = 'unreachable';
  }
  return NextResponse.json({
    ok: true,
    service: 'EHB Web',
    time: new Date().toISOString(),
    uptimeSec: Math.round(process.uptime()),
    apiBase: API_BASE,
    api: { ok: apiOk, status: apiStatus },
  });
}
