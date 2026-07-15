import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

// Serves the living EHB AI Marketplace prototype (single-file HTML) that lives
// OUTSIDE the app at D:\ehb_2026_4\EHB-AI-MARKETPLACE.html. Read server-side at
// request time so it always reflects the latest source (no stale copy in public/).
export const dynamic = 'force-dynamic';

const CANDIDATES = [
  'D:\\ehb_2026_4\\EHB-AI-MARKETPLACE.html',
  path.join(process.cwd(), '..', 'EHB-AI-MARKETPLACE.html'),
  path.join(process.cwd(), '..', '..', 'EHB-AI-MARKETPLACE.html'),
  path.join(process.cwd(), '..', '..', '..', 'EHB-AI-MARKETPLACE.html'),
];

export async function GET() {
  for (const p of CANDIDATES) {
    try {
      let html = await fs.readFile(p, 'utf8');
      // Ensure relative asset URLs (assets/logos/*) resolve under /ai-marketplace/
      if (!html.includes('<base ')) {
        html = html.replace('<head>', '<head>\n<base href="/ai-marketplace/">');
      }
      return new NextResponse(html, {
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'no-store',
        },
      });
    } catch {
      // try next candidate
    }
  }
  return new NextResponse(
    '<!doctype html><meta charset="utf-8"><body style="font-family:sans-serif;padding:40px;color:#334155">AI Marketplace source file not found. Expected D:\\ehb_2026_4\\EHB-AI-MARKETPLACE.html</body>',
    { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } },
  );
}
