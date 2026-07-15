'use client';

/**
 * Industry Selector pill — top-nav drop-down (38 industries grid + search + pillar tabs).
 *
 * Spec: ehb-info/15-ui-system/INDUSTRIES-PORTAL.md
 *
 * Persistence: localStorage 'ehb.industry' (slug). Production: also sync to user account.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { INDUSTRIES, type IndustryDef } from '@/lib/industries';

const STORAGE_KEY = 'ehb.industry';
type Pillar = 'all' | 'Education' | 'Health' | 'Business';

// Flagship industry → custom dashboard route
const FLAGSHIPS: { slug: string; href: string; label: string; icon: string; gradient: { from: string; to: string }; tagline: string }[] = [
  { slug: 'education', href: '/education',           label: 'Education AI',  icon: '🎓', gradient: { from: '#7B6EF6', to: '#2BBFA0' }, tagline: 'Books · AI tutor · exams · STL credit' },
  { slug: 'wms',       href: '/industries/wms',      label: 'Health',        icon: '🩺', gradient: { from: '#F05858', to: '#C03030' }, tagline: 'Doctors · pharmacy · diagnosis' },
  { slug: 'ols',       href: '/industries/ols',      label: 'Legal',         icon: '⚖️', gradient: { from: '#7B6EF6', to: '#5B4EE6' }, tagline: 'Lawyers · contracts · case triage' },
  { slug: 'jps',       href: '/industries/jps',      label: 'Career',        icon: '📄', gradient: { from: '#ec4899', to: '#db2777' }, tagline: 'Resume · interview · job match' },
  { slug: 'gosellr',   href: '/gosellr',             label: 'Business',      icon: '🛒', gradient: { from: '#2BBFA0', to: '#38C878' }, tagline: 'Marketplace · sales · pricing' },
  { slug: 'franchise', href: '/franchise',           label: 'Franchise',     icon: '🌐', gradient: { from: '#C44D8B', to: '#7A1F50' }, tagline: 'ROI · 5-tier · region picker' },
];

function routeForIndustry(slug: string): string {
  // education-pillar industries route to flagship Education dashboard
  if (slug === 'hps' || slug === 'obs' || slug === 'jps' || slug === 'education') return '/education';
  if (slug === 'wms') return '/industries/wms';
  if (slug === 'ols') return '/industries/ols';
  if (slug === 'gosellr') return '/gosellr';
  if (slug === 'franchise' || slug === 'frx') return '/franchise';
  return `/industries/${slug}`;
}

export function IndustrySelector() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [pillar, setPillar] = useState<Pillar>('all');
  const ref = useRef<HTMLDivElement>(null);

  // hydrate
  useEffect(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (saved) setChosen(saved);
  }, []);

  // close on outside click
  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  const chosenDef = useMemo(() => INDUSTRIES.find((i) => i.slug === chosen) || null, [chosen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INDUSTRIES.filter((ind) => {
      if (pillar !== 'all' && ind.pillar !== pillar) return false;
      if (q && !ind.name.toLowerCase().includes(q) && !ind.code.toLowerCase().includes(q) && !ind.tagline.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, pillar]);

  function pick(ind: IndustryDef) {
    setChosen(ind.slug);
    if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, ind.slug);
    setOpen(false);
    router.push(routeForIndustry(ind.slug));
  }

  function pickFlagship(slug: string, href: string) {
    setChosen(slug);
    if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, slug);
    setOpen(false);
    router.push(href);
  }

  function clearChoice(e: React.MouseEvent) {
    e.stopPropagation();
    setChosen(null);
    if (typeof window !== 'undefined') window.localStorage.removeItem(STORAGE_KEY);
  }

  // Pill style: tinted by chosen industry's gradient, neutral otherwise
  const pillStyle: React.CSSProperties = chosenDef
    ? {
        background: `linear-gradient(135deg, ${chosenDef.gradient.from}33, ${chosenDef.gradient.to}22)`,
        border: `1px solid ${chosenDef.gradient.from}66`,
        color: '#fff',
      }
    : {
        background: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.1)',
        color: 'rgba(255,255,255,0.85)',
      };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="hidden lg:inline-flex items-center gap-1.5 rounded-chip px-3 py-1.5 text-xs font-medium transition hover:-translate-y-0.5"
        style={pillStyle}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span>🌐</span>
        <span>{chosenDef ? chosenDef.name.split(' ')[0] : 'Industries'}</span>
        {chosenDef ? (
          <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full" style={{ background: '#A98DFF' }} title="Saved to your account" />
        ) : null}
        <span className="text-[9px] opacity-75">▾</span>
      </button>

      {open ? (
        <div
          className="absolute right-0 top-[calc(100%+8px)] z-50 w-[360px] max-w-[92vw] rounded-2xl border border-glass bg-[#0F1325]/95 p-3 shadow-2xl backdrop-blur-md"
          style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)' }}
        >
          {/* Header label */}
          <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-[#F0B90B]">
            <span>⭐ Flagship dashboards</span>
            <span className="text-white/35 font-normal normal-case tracking-normal">tailored UX</span>
          </div>

          {/* Flagship strip */}
          <div className="mb-3 grid grid-cols-3 gap-1.5">
            {FLAGSHIPS.map((f) => {
              const active = f.slug === chosen;
              return (
                <button
                  key={f.slug}
                  onClick={() => pickFlagship(f.slug, f.href)}
                  className={`group relative flex flex-col items-start gap-0.5 rounded-card border p-2 text-left transition hover:-translate-y-0.5 ${
                    active ? 'ring-2 ring-[#F0B90B]' : ''
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${f.gradient.from}26, ${f.gradient.to}10)`,
                    borderColor: active ? '#F0B90B' : `${f.gradient.from}55`,
                  }}
                  title={f.tagline}
                >
                  <span className="text-base">{f.icon}</span>
                  <span className="text-[11px] font-bold text-white">{f.label}</span>
                  <span className="line-clamp-1 text-[9px] text-white/55">{f.tagline}</span>
                </button>
              );
            })}
          </div>

          <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-white/55">
            <span>All 38 industries</span>
            <span className="font-normal normal-case tracking-normal">type to search</span>
          </div>

          {/* Search */}
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 38 industries… (e.g. Education, Health)"
            className="w-full rounded-chip border border-glass bg-card/60 px-3 py-2 text-xs text-white outline-none placeholder:text-white/40 focus:border-purple-light"
          />

          {/* Pillar tabs */}
          <div className="mt-2 flex gap-1">
            {(['all', 'Education', 'Health', 'Business'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPillar(p)}
                className={`flex-1 rounded-chip px-2 py-1 text-[10px] font-medium transition ${
                  pillar === p
                    ? 'bg-gradient-to-r from-[#7B6EF6]/30 to-[#7B6EF6]/10 text-white'
                    : 'text-white/55 hover:bg-white/5'
                }`}
              >
                {p === 'all' ? 'All' : p}
              </button>
            ))}
          </div>

          {/* Currently selected */}
          {chosenDef ? (
            <div
              className="mt-3 flex items-center gap-2 rounded-card border px-2.5 py-2 text-[11px]"
              style={{
                background: `linear-gradient(135deg, ${chosenDef.gradient.from}22, transparent)`,
                borderColor: `${chosenDef.gradient.from}55`,
              }}
            >
              <span className="text-base">{chosenDef.icon}</span>
              <div className="flex-1">
                <div className="font-semibold text-white">{chosenDef.name}</div>
                <div className="text-white/50">Currently saved</div>
              </div>
              <button
                onClick={clearChoice}
                className="rounded-chip border border-glass px-2 py-1 text-[10px] text-white/60 hover:bg-white/5"
              >
                Clear
              </button>
            </div>
          ) : null}

          {/* Industry grid */}
          <div className="mt-3 grid max-h-[320px] grid-cols-2 gap-2 overflow-y-auto pr-1">
            {filtered.map((ind) => {
              const active = ind.slug === chosen;
              return (
                <button
                  key={ind.slug}
                  onClick={() => pick(ind)}
                  className={`group flex items-center gap-2 rounded-card border px-2.5 py-2 text-left transition hover:-translate-y-0.5 ${
                    active
                      ? 'ring-2 ring-[#F0B90B]'
                      : ''
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${ind.gradient.from}1a, ${ind.gradient.to}10)`,
                    borderColor: active ? '#F0B90B' : `${ind.gradient.from}44`,
                  }}
                >
                  <span className="text-base">{ind.icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] font-bold opacity-80" style={{ color: ind.gradient.from }}>{ind.code}</span>
                      <span
                        className={`ml-auto text-[8px] uppercase tracking-wide ${
                          ind.status === 'live' ? 'text-emerald-400' : ind.status === 'beta' ? 'text-amber-400' : 'text-white/40'
                        }`}
                      >
                        {ind.status}
                      </span>
                    </div>
                    <div className="truncate text-[11px] font-medium text-white">{ind.name}</div>
                    <div className="truncate text-[9px] text-white/45">{ind.tagline}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <div className="py-6 text-center text-[11px] text-white/50">No industry matches "{query}"</div>
          ) : null}

          {/* Footer */}
          <div className="mt-3 flex items-center justify-between rounded-card border border-glass bg-card/40 px-2.5 py-2 text-[10px]">
            <span className="text-white/55">{filtered.length} of {INDUSTRIES.length} industries</span>
            <Link
              href="/industries"
              onClick={() => setOpen(false)}
              className="font-semibold text-[#F0B90B] hover:underline"
            >
              Browse all →
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
