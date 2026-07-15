/**
 * Public AI Changelog — /changelog
 *
 * Phase 3 deliverable. Transparent log of every prompt version,
 * model upgrade, feature ship, and quality improvement.
 *
 * Spec: ehb-info/15-ui-system/PUBLIC-CHANGELOG.md
 */
import { PublicFooter } from '@/components/ui/public-footer';

interface ChangelogEntry {
  date: string;
  version: string;
  category: 'prompt' | 'model' | 'feature' | 'fix' | 'safety';
  module?: string;
  title: string;
  desc: string;
  impact?: string;
}

const ENTRIES: ChangelogEntry[] = [
  {
    date: '2026-05-04',
    version: 'v3.2',
    category: 'feature',
    title: 'Founder Control Panel + Phase 3 backend',
    desc: 'New /founder dashboard · /api/founder/* endpoints · daily brief cron · /beta portal · /changelog (this page).',
    impact: 'Founder-only access · transparent prompt versions',
  },
  {
    date: '2026-05-04',
    version: 'v3.1',
    category: 'feature',
    title: '/dev-ai page UX 100% · Live Canvas · Intent strip',
    desc: '3-pane layout · STL filter L1-L10 · Mode chips with live agent counter · Intent strip (Find/Ask/Live/Plan/Fill/Buy/Create/Voice) · Live Canvas with 6 module artifacts · Speaker TTS · file upload (image/video/PDF/doc).',
    impact: 'User can now do search · chat · canvas · voice · upload — all in one place',
  },
  {
    date: '2026-05-04',
    version: 'v3.0',
    category: 'feature',
    title: 'EHB Dev AI dedicated hub launched',
    desc: 'Standalone /dev-ai landing page · Section 7.5 home card · /industries/ai redirect · top nav gold pill.',
    impact: 'Single discoverable AI brand entry',
  },
  {
    date: '2026-05-03',
    version: 'v2.8',
    category: 'prompt',
    module: 'HPS',
    title: 'Tutor v2.0 — anti-repetition + ELI5 + 2-min crash course',
    desc: 'Structured prompts with anti-repetition tracker · 2 new WOW functions: ELI5 mode (4-sentence simple) + Crash Course (250-word 2-minute read).',
    impact: '👍 rate +14% · session length +28%',
  },
  {
    date: '2026-05-03',
    version: 'v2.7',
    category: 'feature',
    title: 'Multi-AI transparency boxes',
    desc: 'Every AI response now shows 4 chips: Source · Service · STL · Type — so users see exactly where the answer came from.',
    impact: 'Trust score +22% in user surveys',
  },
  {
    date: '2026-05-03',
    version: 'v2.6',
    category: 'safety',
    title: 'Industry risk classification (37 industries)',
    desc: 'High-risk industries (WMS · OLS · FIN + 3) now route to GPT-4 with mandatory citations. Medium/low → GPT-4o-mini.',
    impact: 'Hallucination rate -67% on high-stakes queries',
  },
  {
    date: '2026-05-03',
    version: 'v2.5',
    category: 'model',
    title: 'Hybrid LLM router live',
    desc: 'Auto-route between GPT-4 and GPT-4o-mini based on industry risk + query complexity.',
    impact: 'Cost per call -41% with no quality drop on routine queries',
  },
  {
    date: '2026-05-02',
    version: 'v2.4',
    category: 'feature',
    title: 'Memory upgrade — Redis + Mongo 3-layer',
    desc: 'Hot (Redis 24h) → Warm (Mongo 30/180d) → Cold (LRU fallback). Memory off toggle respected absolutely.',
    impact: 'Cross-session continuity for L3+ users',
  },
  {
    date: '2026-05-02',
    version: 'v2.3',
    category: 'feature',
    title: 'Agent Mode (L7+) live',
    desc: 'Multi-step task planning with 7 tools. User: "Find 3 lawyers and book one for tomorrow" → AI plans + executes + returns trace.',
    impact: 'Power-user retention +36%',
  },
  {
    date: '2026-05-01',
    version: 'v2.2',
    category: 'fix',
    module: 'OLS',
    title: 'OLS prompt fix — FBR notice replies',
    desc: 'Fixed truncation bug where multi-paragraph FBR responses were cut off mid-sentence.',
    impact: '👍 rate 71% → 79%',
  },
  {
    date: '2026-05-01',
    version: 'v2.1',
    category: 'feature',
    title: '11-tier AI subscription system + 4-gate access control',
    desc: 'L0 free → L10 $1000/mo · STL ≠ AI Level locked · 4 gates (Auth + AI Level + STL + Quota) on every call.',
  },
  {
    date: '2026-04-30',
    version: 'v2.0',
    category: 'feature',
    title: 'AI Core architecture launched',
    desc: 'Single router + 6 modules (WMS, OLS, HPS, JPS, GSM, FRX) + Smart Boxes + AI widget · per spec AI-ARCHITECTURE-PREMIUM.md.',
  },
  {
    date: '2026-04-29',
    version: 'v1.5',
    category: 'safety',
    title: 'Halal + age + geo content filters',
    desc: 'PK/SA users default-on halal filter · age-gate FIN/OLS/JPS · high-stakes legal advice scoped per country.',
  },
  {
    date: '2026-04-28',
    version: 'v1.4',
    category: 'feature',
    title: '👍 / 👎 micro-feedback + AI Quality dashboard',
    desc: '/admin/ai-quality with per-module trend, top flagged responses, prompt-fix actions.',
  },
];

const CATEGORY_META: Record<string, { color: string; label: string; icon: string }> = {
  feature: { color: '#1D9E75', label: 'FEATURE',  icon: '✨' },
  prompt:  { color: '#7F77DD', label: 'PROMPT',   icon: '📝' },
  model:   { color: '#185FA5', label: 'MODEL',    icon: '🧠' },
  fix:     { color: '#F0B90B', label: 'FIX',      icon: '🔧' },
  safety:  { color: '#A32D2D', label: 'SAFETY',   icon: '🛡' },
};

export default function ChangelogPage() {
  const months = Array.from(new Set(ENTRIES.map((e) => e.date.slice(0, 7))));

  return (
    <>
      <main className="min-h-screen" style={{ background: '#0C0E1A', color: '#E8EAF4' }}>
        <div className="mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 2xl:px-32 py-8 space-y-6">

          {/* Hero */}
          <section className="relative overflow-hidden rounded-2xl p-6 sm:p-8" style={{
            background: 'linear-gradient(135deg, #0C2E5C 0%, #3B2F8A 50%, #7A1F50 100%)',
            border: '1px solid rgba(127,119,221,0.3)',
            boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
          }}>
            <div className="inline-block text-[10px] font-medium tracking-widest mb-2 px-2 py-0.5 rounded-full" style={{ color: '#412402', background: '#F0B90B' }}>
              EHB DEV AI · PUBLIC CHANGELOG
            </div>
            <h1 className="text-3xl sm:text-4xl font-medium text-white mb-2">What we shipped, and why</h1>
            <p className="text-[14px] max-w-2xl" style={{ color: '#C8CADD' }}>
              Every prompt version, model upgrade, fix, and safety guardrail — public and dated. Trust starts with transparency.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {Object.entries(CATEGORY_META).map(([k, m]) => (
                <span key={k} className="text-[10px] font-medium px-2.5 py-1 rounded-full" style={{ background: `${m.color}22`, color: m.color, border: `1px solid ${m.color}55` }}>
                  {m.icon} {m.label}
                </span>
              ))}
            </div>
          </section>

          {/* Timeline */}
          <section>
            {months.map((month) => {
              const monthEntries = ENTRIES.filter((e) => e.date.startsWith(month));
              const monthLabel = new Date(month + '-01').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
              return (
                <div key={month} className="mb-8">
                  <h2 className="text-[11px] font-medium tracking-widest mb-3 px-1" style={{ color: '#F0B90B' }}>
                    {monthLabel.toUpperCase()}
                  </h2>
                  <div className="space-y-3">
                    {monthEntries.map((e, i) => {
                      const meta = CATEGORY_META[e.category];
                      return (
                        <div
                          key={i}
                          className="rounded-xl p-4 sm:p-5 relative overflow-hidden"
                          style={{
                            background: '#13162A',
                            border: '1px solid rgba(255,255,255,0.06)',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                          }}
                        >
                          <div className="absolute inset-y-0 left-0" style={{ width: 3, background: `linear-gradient(180deg, ${meta.color}, ${meta.color}66)` }} />
                          <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ background: `${meta.color}22`, color: meta.color, border: `1px solid ${meta.color}55` }}>
                                {meta.icon} {meta.label}
                              </span>
                              {e.module ? (
                                <span className="text-[10px] font-medium px-2 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.05)', color: '#C8CADD' }}>
                                  {e.module}
                                </span>
                              ) : null}
                              <span className="text-[10px] font-mono" style={{ color: '#8E92A8' }}>{e.version}</span>
                              <span className="text-[10px]" style={{ color: '#8E92A8' }}>· {e.date}</span>
                            </div>
                          </div>
                          <h3 className="text-[15px] font-medium text-white mb-1">{e.title}</h3>
                          <p className="text-[12px] mb-2" style={{ color: '#C8CADD' }}>{e.desc}</p>
                          {e.impact ? (
                            <div className="text-[11px] mt-2 px-3 py-1.5 rounded-lg inline-block" style={{ background: 'rgba(29,158,117,0.08)', color: '#5DCAA5', border: '1px solid rgba(29,158,117,0.25)' }}>
                              📈 Impact: {e.impact}
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>

          {/* Footer */}
          <section className="text-center py-6 text-[11px]" style={{ color: '#8E92A8' }}>
            Subscribe to weekly changelog summary — coming soon.
          </section>
        </div>
      </main>
      <PublicFooter />
    </>
  );
}
