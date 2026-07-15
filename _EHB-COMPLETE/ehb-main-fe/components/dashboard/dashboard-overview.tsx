'use client';

import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  RefreshCw,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  Wallet,
  Plus,
  SlidersHorizontal,
  Link2,
  Share2,
  Sparkles,
} from 'lucide-react';
import { colors } from '@/lib/theme';

/* ──────────────────────────────────────────────────────────────
   Reference-inspired (Stakent) dashboard overview, adapted to the
   EHB identity portal. Renders:
     1. Section header + filter pills
     2. Top service metric cards (glowing sparklines) + promo card
     3. "Your active service" detail panel with metric tiles + slider
   Pure presentation — engagement figures are illustrative and keyed
   off the user's real `registered_platforms`.
   ────────────────────────────────────────────────────────────── */

type Service = {
  id: string;
  name: string;
  cat: string;
  color: string;
  bg: string;
  engagement: number;
  change: number;
  delta: string;
  spark: number[];
};

const SERVICES: Service[] = [
  {
    id: 'gosellr', name: 'GoSellr', cat: 'E-Commerce', color: '#F59E0B', bg: '#2A1F00',
    engagement: 92.4, change: 6.25, delta: '+1,204 orders',
    spark: [32, 38, 30, 44, 40, 52, 48, 60, 66, 62, 74, 80],
  },
  {
    id: 'jps', name: 'JPS', cat: 'Workforce', color: '#A78BFA', bg: '#1A0A2A',
    engagement: 88.1, change: 5.67, delta: '+842 hires',
    spark: [40, 36, 46, 42, 50, 47, 58, 54, 63, 60, 70, 75],
  },
  {
    id: 'hps', name: 'HPS', cat: 'Healthcare', color: '#F87171', bg: '#2A0808',
    engagement: 71.5, change: -1.89, delta: '-318 visits',
    spark: [70, 66, 72, 60, 64, 55, 58, 50, 53, 44, 47, 40],
  },
];

const ALL_SERVICES: Record<string, { name: string; cat: string; color: string; bg: string }> = {
  gosellr: { name: 'GoSellr', cat: 'E-Commerce Platform', color: '#F59E0B', bg: '#2A1F00' },
  ols:     { name: 'OLS',     cat: 'Legal Marketplace',   color: '#60A5FA', bg: '#001A2A' },
  hps:     { name: 'HPS',     cat: 'Healthcare Services',  color: '#F87171', bg: '#2A0808' },
  jps:     { name: 'JPS',     cat: 'Workforce Management', color: '#A78BFA', bg: '#1A0A2A' },
  wms:     { name: 'WMS',     cat: 'Hospital Management',  color: '#34D399', bg: '#002A18' },
  obs:     { name: 'OBS',     cat: 'Book Retail',          color: '#4CAF50', bg: '#002A0A' },
};

export default function DashboardOverview({
  user,
  firstName,
}: {
  user: { full_name?: string; email?: string; registered_platforms?: string[] } | null;
  firstName: string;
}) {
  const [filter, setFilter] = useState<'all' | 'active' | 'trending'>('all');

  // Pick a featured service: the user's first registered platform, else GoSellr.
  const featuredId = useMemo(() => {
    const reg = user?.registered_platforms ?? [];
    return reg.find((p) => ALL_SERVICES[p]) ?? 'gosellr';
  }, [user?.registered_platforms]);

  return (
    <div>
      {/* ── Section header ───────────────────────────────────────── */}
      <div className="flex flex-wrap items-end justify-between gap-3 mb-4 sm:mb-5">
        <div>
          <p className="flex items-center gap-1.5" style={{ fontSize: 12, color: colors.text.muted, marginBottom: 6 }}>
            <Clock className="h-3.5 w-3.5" style={{ color: colors.accent.purple }} />
            Recommended for you · next 24 hours
            <span className="rounded-full font-semibold" style={{ fontSize: 10, padding: '2px 8px', background: colors.accent.muted, color: colors.accent.DEFAULT, marginLeft: 6 }}>
              {SERVICES.length} services
            </span>
          </p>
          <h1 className="font-bold" style={{ fontSize: 24, color: colors.text.primary, letterSpacing: '-0.01em' }}>
            Welcome back, {firstName}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {([['all', 'All'], ['active', 'Active'], ['trending', 'Trending']] as const).map(([key, label]) => {
            const on = filter === key;
            return (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className="rounded-lg font-semibold transition"
                style={{
                  fontSize: 12, padding: '6px 14px', cursor: 'pointer',
                  background: on ? colors.bg.active : 'transparent',
                  color: on ? colors.text.primary : colors.text.muted,
                  border: `1px solid ${on ? colors.border.medium : colors.border.subtle}`,
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Top row: 3 metric cards + promo ──────────────────────── */}
      <div className="grid gap-4 mb-4 sm:mb-5 grid-cols-1 sm:grid-cols-2 xl:[grid-template-columns:repeat(3,minmax(0,1fr))_1.05fr]">
        {SERVICES.map((s) => (
          <ServiceCard key={s.id} s={s} />
        ))}
        <PromoCard />
      </div>

      {/* ── Active service detail panel ──────────────────────────── */}
      <ActivePanel featuredId={featuredId} />
    </div>
  );
}

/* ─── Glowing sparkline ──────────────────────────────────────── */
function Sparkline({ data, color, id }: { data: number[]; color: string; id: string }) {
  const w = 240, h = 60;
  const max = Math.max(...data), min = Math.min(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / span) * (h - 12) - 6;
    return [x, y] as const;
  });
  const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `0,${h} ${line} ${w},${h}`;
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} preserveAspectRatio="none" style={{ display: 'block' }}>
      <defs>
        <linearGradient id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.30" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <filter id={`glow-${id}`} x="-20%" y="-80%" width="140%" height="260%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <polygon points={area} fill={`url(#fill-${id})`} />
      <polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#glow-${id})`}
      />
      <circle cx={last[0]} cy={last[1]} r="3.2" fill="#fff" stroke={color} strokeWidth="2" />
    </svg>
  );
}

/* ─── Service metric card ────────────────────────────────────── */
function ServiceCard({ s }: { s: Service }) {
  const up = s.change >= 0;
  return (
    <div
      className="rounded-2xl flex flex-col relative overflow-hidden group transition"
      style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}`, padding: 16, minHeight: 196 }}
    >
      {/* head */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="h-9 w-9 rounded-xl flex items-center justify-center font-bold flex-shrink-0"
            style={{ background: s.bg, border: `1px solid ${s.color}33`, color: s.color, fontSize: 12 }}
          >
            {s.name.slice(0, 2)}
          </div>
          <div className="min-w-0">
            <p style={{ fontSize: 10, color: colors.text.muted }}>EHB Service</p>
            <p className="font-semibold truncate" style={{ fontSize: 13, color: colors.text.primary }}>{s.name}</p>
          </div>
        </div>
        <button
          className="h-7 w-7 rounded-lg flex items-center justify-center flex-shrink-0 transition"
          style={{ background: colors.bg.input, border: `1px solid ${colors.border.subtle}`, color: colors.text.secondary, cursor: 'pointer' }}
          aria-label={`Open ${s.name}`}
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* metric */}
      <div className="mt-3">
        <p style={{ fontSize: 11, color: colors.text.muted, marginBottom: 2 }}>Engagement</p>
        <div className="flex items-baseline gap-1">
          <span className="font-bold" style={{ fontSize: 26, color: colors.text.primary, letterSpacing: '-0.02em' }}>
            {s.engagement.toFixed(2)}
          </span>
          <span style={{ fontSize: 14, color: colors.text.secondary }}>%</span>
        </div>
        <div
          className="inline-flex items-center gap-1 rounded-full mt-1.5"
          style={{
            fontSize: 11, fontWeight: 600, padding: '2px 8px',
            background: up ? 'rgba(76,175,80,0.12)' : 'rgba(239,68,68,0.12)',
            color: up ? colors.semantic.success : colors.semantic.danger,
          }}
        >
          {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {Math.abs(s.change)}%
        </div>
      </div>

      {/* sparkline */}
      <div className="mt-auto relative" style={{ marginLeft: -16, marginRight: -16, marginBottom: -16 }}>
        <span
          className="absolute z-10 font-semibold"
          style={{ right: 14, top: -2, fontSize: 11, color: up ? colors.semantic.success : colors.semantic.danger }}
        >
          {s.delta}
        </span>
        <Sparkline data={s.spark} color={s.color} id={s.id} />
      </div>
    </div>
  );
}

/* ─── Promo card (Liquid Staking Portfolio → EHB Pro) ────────── */
function PromoCard() {
  return (
    <div
      className="rounded-2xl relative overflow-hidden flex flex-col"
      style={{ background: '#160F2E', border: '1px solid rgba(124,110,255,0.20)', padding: 18 }}
    >
      <div
        className="absolute pointer-events-none"
        style={{ bottom: -50, left: '50%', transform: 'translateX(-50%)', width: 320, height: 220, background: 'radial-gradient(ellipse at center, rgba(124,110,255,0.55) 0%, rgba(80,40,180,0.20) 45%, transparent 75%)', borderRadius: '50%' }}
      />
      <div className="flex items-center justify-between relative mb-4">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg flex items-center justify-center font-black" style={{ background: 'linear-gradient(135deg,#7C6EFF,#B59BF5)', color: '#fff', fontSize: 12 }}>E</div>
          <span className="font-bold" style={{ fontSize: 13, color: '#EEEEF8' }}>EHB Pro</span>
        </div>
        <span className="rounded-full font-semibold" style={{ fontSize: 10, padding: '3px 10px', background: 'rgba(196,181,253,0.15)', color: colors.accent.DEFAULT, border: '1px solid rgba(196,181,253,0.25)' }}>New</span>
      </div>
      <div className="relative flex-1">
        <h3 className="font-bold leading-tight" style={{ fontSize: 19, color: '#F2F3F8', marginBottom: 8 }}>
          Unified Identity Suite
        </h3>
        <p style={{ fontSize: 11.5, color: '#9EA3C0', lineHeight: 1.6 }}>
          One identity across every EHB platform — single sign-on, verified trust score and smarter access.
        </p>
      </div>
      <div className="relative flex flex-col gap-2 mt-4">
        <button
          className="w-full font-semibold flex items-center justify-center gap-2 transition"
          style={{ padding: '11px 0', borderRadius: 12, fontSize: 12.5, background: colors.accent.DEFAULT, color: colors.accent.text, border: 'none', cursor: 'pointer' }}
        >
          <Wallet className="h-4 w-4" /> Connect a Service
        </button>
        <button
          className="w-full font-semibold flex items-center justify-center gap-2 transition"
          style={{ padding: '11px 0', borderRadius: 12, fontSize: 12.5, background: 'rgba(255,255,255,0.05)', color: colors.accent.DEFAULT, border: '1px solid rgba(196,181,253,0.2)', cursor: 'pointer' }}
        >
          Explore Platforms <Sparkles className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

/* ─── Active service detail panel ────────────────────────────── */
function ActivePanel({ featuredId }: { featuredId: string }) {
  const svc = ALL_SERVICES[featuredId] ?? ALL_SERVICES.gosellr;
  const [months, setMonths] = useState(4);

  const metrics = [
    { label: 'Active Users', sub: 'Reach', value: '12,480', delta: '+3.1%', up: true },
    { label: 'Service Uptime', sub: 'Reliability', value: '99.6%', delta: '+0.2%', up: true },
    { label: 'Verification Ratio', sub: 'Trust', value: '78.2%', delta: '-0.4%', up: false },
    { label: 'Engagement Rate', sub: 'Activity', value: '2.23%', delta: '1.46% 48H', up: true },
  ];

  return (
    <div className="rounded-2xl" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
      {/* panel header */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-3.5" style={{ borderBottom: `1px solid ${colors.border.subtle}` }}>
        <span className="font-semibold" style={{ fontSize: 13, color: colors.text.primary }}>Your active service</span>
        <div className="flex items-center gap-1.5">
          {[RefreshCw, Plus, SlidersHorizontal].map((Ic, i) => (
            <button key={i} className="h-7 w-7 rounded-lg flex items-center justify-center transition" style={{ background: colors.bg.input, border: `1px solid ${colors.border.subtle}`, color: colors.text.secondary, cursor: 'pointer' }} aria-label="panel action">
              <Ic className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 sm:p-5">
        <div className="grid gap-5 grid-cols-1 lg:[grid-template-columns:1.5fr_1fr]">
          {/* left: featured */}
          <div>
            <p className="flex items-center gap-1.5" style={{ fontSize: 11, color: colors.text.muted, marginBottom: 10 }}>
              <Clock className="h-3 w-3" /> Last update · 12 minutes ago
            </p>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-xl flex items-center justify-center font-bold flex-shrink-0" style={{ background: svc.bg, border: `1px solid ${svc.color}33`, color: svc.color, fontSize: 13 }}>
                {svc.name.slice(0, 2)}
              </div>
              <div>
                <h3 className="font-bold" style={{ fontSize: 19, color: colors.text.primary }}>{svc.name}</h3>
                <p style={{ fontSize: 11, color: colors.text.muted }}>{svc.cat}</p>
              </div>
              <div className="flex items-center gap-1.5 ml-1">
                {[Link2, Share2].map((Ic, i) => (
                  <button key={i} className="h-7 w-7 rounded-lg flex items-center justify-center transition" style={{ background: colors.bg.input, border: `1px solid ${colors.border.subtle}`, color: colors.text.secondary, cursor: 'pointer' }} aria-label="action">
                    <Ic className="h-3.5 w-3.5" />
                  </button>
                ))}
              </div>
            </div>

            <p style={{ fontSize: 11, color: colors.text.muted, marginBottom: 2 }}>Current activity score</p>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-bold" style={{ fontSize: 38, color: colors.text.primary, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }}>
                31,396<span style={{ color: colors.text.muted }}>.86</span>
              </span>
              <button className="rounded-xl font-semibold transition" style={{ fontSize: 13, padding: '9px 20px', background: colors.accent.DEFAULT, color: colors.accent.text, border: 'none', cursor: 'pointer' }}>
                Open
              </button>
              <button className="rounded-xl font-semibold transition" style={{ fontSize: 13, padding: '9px 20px', background: 'transparent', color: colors.text.secondary, border: `1px solid ${colors.border.medium}`, cursor: 'pointer' }}>
                Manage
              </button>
            </div>
          </div>

          {/* right: plan period */}
          <div className="rounded-2xl p-3 sm:p-4" style={{ background: colors.bg.page, border: `1px solid ${colors.border.subtle}` }}>
            <div className="flex items-center justify-between mb-1">
              <p className="font-semibold" style={{ fontSize: 13, color: colors.text.primary }}>Plan Period</p>
              <span className="rounded-lg" style={{ fontSize: 11, padding: '3px 9px', background: colors.bg.input, color: colors.text.secondary, border: `1px solid ${colors.border.subtle}` }}>{months} Month</span>
            </div>
            <p style={{ fontSize: 11, color: colors.text.muted, marginBottom: 14 }}>Membership period (months)</p>

            {/* faux waveform track */}
            <div className="relative" style={{ height: 44 }}>
              <div className="absolute inset-x-0 flex items-end justify-between" style={{ bottom: 14, gap: 2 }}>
                {Array.from({ length: 36 }).map((_, i) => {
                  const active = i / 36 <= months / 12;
                  return (
                    <span key={i} style={{ flex: 1, height: 6 + ((i * 7) % 22), borderRadius: 2, background: active ? colors.accent.purple : colors.border.medium, opacity: active ? 0.9 : 0.5 }} />
                  );
                })}
              </div>
              <div
                className="absolute h-6 w-6 rounded-full flex items-center justify-center"
                style={{ bottom: 6, left: `calc(${(months / 12) * 100}% - 12px)`, background: '#fff', border: `2px solid ${colors.accent.purple}`, boxShadow: '0 0 0 4px rgba(124,110,255,0.18)' }}
              >
                <span style={{ width: 6, height: 6, borderRadius: 9, background: colors.accent.purple }} />
              </div>
            </div>

            <div className="flex items-center gap-1.5 mt-3">
              {[3, 4, 6, 12].map((m) => {
                const on = months === m;
                return (
                  <button
                    key={m}
                    onClick={() => setMonths(m)}
                    className="flex-1 rounded-lg font-semibold transition"
                    style={{ fontSize: 11, padding: '6px 0', cursor: 'pointer', background: on ? colors.accent.muted : 'transparent', color: on ? colors.accent.DEFAULT : colors.text.muted, border: `1px solid ${on ? colors.border.accent : colors.border.subtle}` }}
                  >
                    {m}M
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5 pt-4" style={{ borderTop: `1px solid ${colors.border.subtle}` }}>
          {[
            { t: 'Usage', s: 'Growth dynamics' },
            { t: 'Overview', s: 'General' },
            { t: 'Security', s: 'Risk assessment' },
            { t: 'Engagement', s: 'Expected reach' },
          ].map((x) => (
            <div key={x.t} className="flex items-center justify-between">
              <div>
                <p className="font-semibold" style={{ fontSize: 12.5, color: colors.text.primary }}>{x.t}</p>
                <p style={{ fontSize: 10.5, color: colors.text.muted }}>{x.s}</p>
              </div>
              <ChevronDown className="h-3.5 w-3.5" style={{ color: colors.icon.inactive }} />
            </div>
          ))}
        </div>

        {/* metric tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          {metrics.map((m) => (
            <MetricTile key={m.label} {...m} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Metric tile ────────────────────────────────────────────── */
function MetricTile({ label, sub, value, delta, up }: { label: string; sub: string; value: string; delta: string; up: boolean }) {
  return (
    <div className="rounded-2xl p-3 sm:p-4" style={{ background: colors.bg.page, border: `1px solid ${colors.border.subtle}` }}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p style={{ fontSize: 11, color: colors.text.muted }}>{label}</p>
          <p style={{ fontSize: 10, color: colors.icon.inactive }}>{sub}</p>
        </div>
        <span className="rounded-md" style={{ fontSize: 9, fontWeight: 600, padding: '2px 6px', background: colors.bg.input, color: colors.text.secondary }}>24H</span>
      </div>
      <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-end sm:justify-between">
        <span className="font-bold" style={{ fontSize: 20, color: colors.text.primary, letterSpacing: '-0.01em', fontVariantNumeric: 'tabular-nums' }}>{value}</span>
        <span className="inline-flex items-center gap-1 font-semibold whitespace-nowrap" style={{ fontSize: 11, color: up ? colors.semantic.success : colors.semantic.danger }}>
          {up ? <TrendingUp className="h-3 w-3 flex-shrink-0" /> : <TrendingDown className="h-3 w-3 flex-shrink-0" />}
          {delta}
        </span>
      </div>
    </div>
  );
}
