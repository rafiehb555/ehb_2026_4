/**
 * Growth Engine — /growth
 *
 * Phase 3 deliverable. Founder-only campaign builder + A/B test framework.
 *
 * Spec: ehb-info/15-ui-system/GROWTH-ENGINE.md
 */
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PublicFooter } from '@/components/ui/public-footer';

interface Campaign {
  id: string; name: string; channel: string;
  status: 'draft' | 'running' | 'paused' | 'promoted';
  sent: number; opened: number; clicked: number; converted: number;
  variants: { key: string; subject: string; sent: number; opened: number; clicked: number; converted: number }[];
  winner?: string; significance?: number;
}

interface Experiment {
  id: string; name: string; metric: string; status: string;
  variants: { key: string; label: string; sample: number; conversionPct: number }[];
  pValue: number | null; significant: boolean; recommendation: string | null;
}

const CAMPAIGNS: Campaign[] = [
  {
    id: 'CAMP-001', name: 'Eid signup boost · PK', channel: 'whatsapp',
    status: 'running', sent: 1840, opened: 1102, clicked: 412, converted: 89,
    variants: [
      { key: 'A', subject: 'Eid Mubarak — 50% off premium AI', sent: 920, opened: 558, clicked: 218, converted: 51 },
      { key: 'B', subject: 'Eid special: free L3 AI for a month', sent: 920, opened: 544, clicked: 194, converted: 38 },
    ],
    winner: 'A', significance: 0.92,
  },
  {
    id: 'CAMP-002', name: 'Doctor onboarding · WMS', channel: 'email',
    status: 'paused', sent: 240, opened: 156, clicked: 84, converted: 22,
    variants: [
      { key: 'A', subject: 'Lahore mein 1.2L+ patients · join EHB', sent: 120, opened: 82, clicked: 48, converted: 14 },
      { key: 'B', subject: '90 days free trial for verified doctors', sent: 120, opened: 74, clicked: 36, converted: 8 },
    ],
    winner: 'A', significance: 0.88,
  },
];

const EXPERIMENTS: Experiment[] = [
  {
    id: 'EXP-001', name: 'OLS prompt v3.2 vs v3.1', metric: '👍 rate', status: 'running',
    variants: [
      { key: 'control',   label: 'v3.1 (current)', sample: 412, conversionPct: 71.2 },
      { key: 'treatment', label: 'v3.2 (new)',     sample: 408, conversionPct: 77.4 },
    ],
    pValue: 0.041, significant: true,
    recommendation: 'Promote v3.2 to 100% — +6.2% lift, p=0.041',
  },
  {
    id: 'EXP-002', name: 'Hero CTA: "Try free" vs "Get started"', metric: 'Signup rate', status: 'running',
    variants: [
      { key: 'control',   label: '"Get started"', sample: 2840, conversionPct: 4.2 },
      { key: 'treatment', label: '"Try AI free"', sample: 2812, conversionPct: 5.8 },
    ],
    pValue: 0.018, significant: true,
    recommendation: 'Promote "Try AI free" — +38% relative lift',
  },
];

const FUNNEL = [
  { stage: 'Visitors',          count: 12480, pct: 100  },
  { stage: 'Signed up',         count:  2847, pct: 22.8 },
  { stage: 'PSS verified (L3)', count:  1924, pct: 15.4 },
  { stage: 'First AI call',     count:  1502, pct: 12.0 },
  { stage: 'Day-7 retained',    count:   612, pct:  4.9 },
  { stage: 'Paid',              count:   142, pct:  1.1 },
];

const VIRAL = {
  coefficient: 1.24,
  invitesSent7d: 412,
  conversions7d: 89,
  topInviters: [
    { name: 'Asma K.',  invites: 38, converts: 14 },
    { name: 'Bilal T.', invites: 24, converts: 9  },
    { name: 'Rana M.',  invites: 19, converts: 7  },
  ],
};

function StatusPill({ s }: { s: string }) {
  const colors: Record<string, { bg: string; fg: string }> = {
    running:  { bg: 'rgba(29,158,117,0.18)',  fg: '#5DCAA5' },
    paused:   { bg: 'rgba(240,185,11,0.18)',  fg: '#F0B90B' },
    promoted: { bg: 'rgba(127,119,221,0.18)', fg: '#AFA9EC' },
    draft:    { bg: 'rgba(255,255,255,0.06)', fg: '#8E92A8' },
  };
  const c = colors[s] || colors.draft;
  return (
    <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-full" style={{ background: c.bg, color: c.fg }}>
      {s}
    </span>
  );
}

export default function GrowthEnginePage() {
  const [tab, setTab] = useState<'campaigns' | 'experiments' | 'funnel' | 'viral'>('campaigns');

  return (
    <>
      <main className="min-h-screen" style={{ background: '#0C0E1A', color: '#E8EAF4' }}>
        <div className="mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 2xl:px-32 py-6 space-y-5">

          {/* Hero */}
          <section
            className="relative overflow-hidden rounded-2xl p-5 sm:p-6"
            style={{
              background: 'linear-gradient(135deg, #0C2E5C 0%, #3B2F8A 50%, #1D9E75 100%)',
              border: '1px solid rgba(29,158,117,0.4)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
            }}
          >
            <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }} />
            <div className="inline-block text-[10px] font-medium tracking-widest mb-2 px-2 py-0.5 rounded-full" style={{ color: '#412402', background: '#F0B90B' }}>
              GROWTH ENGINE · FOUNDER ONLY
            </div>
            <h1 className="text-2xl sm:text-3xl font-medium text-white mb-1">Campaigns · A/B tests · Funnel</h1>
            <p className="text-[13px]" style={{ color: '#C8CADD' }}>
              Build, launch, measure. Every change traceable in /changelog.
            </p>
          </section>

          {/* Tabs */}
          <div className="flex items-center gap-1 rounded-xl p-1" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
            {(['campaigns', 'experiments', 'funnel', 'viral'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="flex-1 text-[11px] font-medium py-2 rounded-lg transition"
                style={{
                  background: tab === t ? 'linear-gradient(135deg, #1D9E75, #0F6E56)' : 'transparent',
                  color: tab === t ? '#fff' : '#8E92A8',
                }}
              >
                {t === 'campaigns' ? '📢 Campaigns' : t === 'experiments' ? '🧪 A/B tests' : t === 'funnel' ? '🔻 Funnel' : '🚀 Viral loops'}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {tab === 'campaigns' ? (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-medium text-white">Active campaigns</h2>
                <button className="text-[11px] font-medium px-3 py-1.5 rounded-lg" style={{ background: 'linear-gradient(135deg, #F0B90B, #BA7517)', color: '#412402' }}>+ New campaign</button>
              </div>
              {CAMPAIGNS.map((c) => (
                <div key={c.id} className="rounded-xl p-4" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-[14px] font-medium text-white">{c.name}</h3>
                      <StatusPill s={c.status} />
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded" style={{ background: 'rgba(127,119,221,0.15)', color: '#AFA9EC' }}>{c.channel}</span>
                    </div>
                    <span className="text-[10px] font-mono" style={{ color: '#8E92A8' }}>{c.id}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {[
                      { k: 'Sent',     v: c.sent.toLocaleString(),      c: '#8E92A8' },
                      { k: 'Opened',   v: `${c.opened.toLocaleString()} (${Math.round(c.opened / c.sent * 100)}%)`,    c: '#5DCAA5' },
                      { k: 'Clicked',  v: `${c.clicked.toLocaleString()} (${Math.round(c.clicked / c.sent * 100)}%)`, c: '#AFA9EC' },
                      { k: 'Converted',v: `${c.converted.toLocaleString()} (${Math.round(c.converted / c.sent * 100)}%)`, c: '#F0B90B' },
                    ].map((m) => (
                      <div key={m.k} className="rounded-lg p-2" style={{ background: 'rgba(255,255,255,0.02)' }}>
                        <div className="text-[9px]" style={{ color: '#8E92A8' }}>{m.k}</div>
                        <div className="text-[12px] font-medium tabular-nums" style={{ color: m.c }}>{m.v}</div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1.5">
                    {c.variants.map((v) => (
                      <div key={v.key} className="flex items-center gap-2 p-2 rounded-lg" style={{ background: c.winner === v.key ? 'rgba(29,158,117,0.06)' : 'rgba(255,255,255,0.02)', border: `1px solid ${c.winner === v.key ? 'rgba(29,158,117,0.3)' : 'rgba(255,255,255,0.04)'}` }}>
                        <span className="text-[11px] font-bold w-5" style={{ color: c.winner === v.key ? '#5DCAA5' : '#8E92A8' }}>{v.key}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-[11px] text-white truncate">{v.subject}</div>
                          <div className="text-[9px]" style={{ color: '#8E92A8' }}>{v.sent} sent · {v.converted} conv ({Math.round(v.converted / v.sent * 100)}%)</div>
                        </div>
                        {c.winner === v.key ? <span className="text-[9px] font-medium px-1.5 py-0.5 rounded" style={{ background: '#5DCAA5', color: '#0C0E1A' }}>WINNER</span> : null}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    {c.status === 'running' ? (
                      <button className="text-[10px] px-3 py-1.5 rounded-lg" style={{ background: 'rgba(240,185,11,0.15)', color: '#F0B90B' }}>⏸ Pause</button>
                    ) : (
                      <button className="text-[10px] px-3 py-1.5 rounded-lg" style={{ background: 'rgba(29,158,117,0.15)', color: '#5DCAA5' }}>▶ Launch</button>
                    )}
                    {c.winner ? (
                      <button className="text-[10px] font-medium px-3 py-1.5 rounded-lg" style={{ background: 'linear-gradient(135deg, #F0B90B, #BA7517)', color: '#412402' }}>
                        🏆 Promote {c.winner} to 100%
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </section>
          ) : null}

          {tab === 'experiments' ? (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-medium text-white">A/B experiments</h2>
                <button className="text-[11px] font-medium px-3 py-1.5 rounded-lg" style={{ background: 'linear-gradient(135deg, #534AB7, #26215C)', color: '#fff' }}>+ New experiment</button>
              </div>
              {EXPERIMENTS.map((e) => (
                <div key={e.id} className="rounded-xl p-4" style={{ background: '#13162A', border: `1px solid ${e.significant ? 'rgba(29,158,117,0.3)' : 'rgba(255,255,255,0.06)'}` }}>
                  <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-[14px] font-medium text-white">{e.name}</h3>
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded" style={{ background: 'rgba(127,119,221,0.15)', color: '#AFA9EC' }}>{e.metric}</span>
                      {e.significant ? <span className="text-[9px] font-medium px-1.5 py-0.5 rounded" style={{ background: '#5DCAA5', color: '#0C0E1A' }}>SIGNIFICANT</span> : null}
                    </div>
                    <span className="text-[10px]" style={{ color: '#8E92A8' }}>p = {e.pValue?.toFixed(3)}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
                    {e.variants.map((v, i) => {
                      const isWinner = i === 1 && e.significant;
                      return (
                        <div key={v.key} className="rounded-lg p-3" style={{ background: isWinner ? 'rgba(29,158,117,0.08)' : 'rgba(255,255,255,0.02)', border: `1px solid ${isWinner ? 'rgba(29,158,117,0.3)' : 'rgba(255,255,255,0.06)'}` }}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[11px] font-medium text-white">{v.label}</span>
                            {isWinner ? <span className="text-[9px]" style={{ color: '#5DCAA5' }}>🏆 winner</span> : null}
                          </div>
                          <div className="text-[18px] font-medium tabular-nums" style={{ color: isWinner ? '#5DCAA5' : '#fff' }}>{v.conversionPct.toFixed(1)}%</div>
                          <div className="text-[9px]" style={{ color: '#8E92A8' }}>{v.sample.toLocaleString()} samples</div>
                        </div>
                      );
                    })}
                  </div>
                  {e.recommendation ? (
                    <div className="rounded-lg p-2.5 text-[11px]" style={{ background: 'rgba(240,185,11,0.08)', color: '#F0B90B', border: '1px solid rgba(240,185,11,0.25)' }}>
                      💡 {e.recommendation}
                    </div>
                  ) : null}
                </div>
              ))}
            </section>
          ) : null}

          {tab === 'funnel' ? (
            <section className="rounded-xl p-4" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <h2 className="text-base font-medium text-white mb-3">Conversion funnel · last 30 days</h2>
              <div className="space-y-2">
                {FUNNEL.map((f, i) => {
                  const next = FUNNEL[i + 1];
                  const dropOffPct = next ? Math.round(((f.count - next.count) / f.count) * 100) : 0;
                  return (
                    <div key={f.stage}>
                      <div className="flex items-center gap-3">
                        <div className="text-[12px] font-medium text-white w-40 flex-shrink-0">{f.stage}</div>
                        <div className="flex-1 rounded-full overflow-hidden" style={{ height: 24, background: 'rgba(255,255,255,0.04)' }}>
                          <div className="h-full flex items-center px-2" style={{ width: `${f.pct}%`, background: `linear-gradient(90deg, hsl(${200 + i * 25}, 60%, 45%), hsl(${200 + i * 25}, 60%, 35%))` }}>
                            <span className="text-[10px] font-medium tabular-nums text-white">{f.count.toLocaleString()} · {f.pct.toFixed(1)}%</span>
                          </div>
                        </div>
                      </div>
                      {next && dropOffPct > 0 ? (
                        <div className="ml-44 mt-1 mb-2 text-[9px]" style={{ color: dropOffPct > 50 ? '#F09595' : '#8E92A8' }}>
                          ↘ {dropOffPct}% drop-off to next stage
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}

          {tab === 'viral' ? (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <div className="rounded-xl p-4" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="text-[10px] font-medium tracking-widest mb-2" style={{ color: '#F0B90B' }}>VIRAL COEFFICIENT</div>
                <div className="text-[36px] font-medium tabular-nums" style={{ color: '#5DCAA5' }}>{VIRAL.coefficient}</div>
                <div className="text-[11px]" style={{ color: '#C8CADD' }}>≥1.0 means organic compounding growth · 7d avg</div>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className="rounded-lg p-2" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <div className="text-[9px]" style={{ color: '#8E92A8' }}>Invites sent (7d)</div>
                    <div className="text-[16px] font-medium text-white">{VIRAL.invitesSent7d}</div>
                  </div>
                  <div className="rounded-lg p-2" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <div className="text-[9px]" style={{ color: '#8E92A8' }}>Conversions (7d)</div>
                    <div className="text-[16px] font-medium" style={{ color: '#5DCAA5' }}>{VIRAL.conversions7d}</div>
                  </div>
                </div>
              </div>
              <div className="rounded-xl p-4" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="text-[10px] font-medium tracking-widest mb-2" style={{ color: '#F0B90B' }}>TOP INVITERS · 7d</div>
                <div className="space-y-2">
                  {VIRAL.topInviters.map((u, i) => (
                    <div key={u.name} className="flex items-center gap-2 p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0" style={{ background: i === 0 ? '#F0B90B' : i === 1 ? '#C8CADD' : '#BA7517', color: '#412402' }}>#{i + 1}</div>
                      <div className="flex-1 text-[12px] text-white">{u.name}</div>
                      <div className="text-[10px]" style={{ color: '#8E92A8' }}>{u.invites} sent · </div>
                      <div className="text-[12px] font-medium" style={{ color: '#5DCAA5' }}>{u.converts}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : null}

          {/* Footer cards */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Link href="/founder" className="rounded-xl p-3" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-[11px] font-medium text-white">👑 Founder Panel</div>
              <div className="text-[9px]" style={{ color: '#8E92A8' }}>KPIs · pending actions · daily brief</div>
            </Link>
            <Link href="/changelog" className="rounded-xl p-3" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-[11px] font-medium text-white">📋 Changelog</div>
              <div className="text-[9px]" style={{ color: '#8E92A8' }}>Public version history</div>
            </Link>
            <Link href="/admin/ai-quality" className="rounded-xl p-3" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-[11px] font-medium text-white">📊 AI Quality</div>
              <div className="text-[9px]" style={{ color: '#8E92A8' }}>Per-module 👍 trends</div>
            </Link>
          </section>
        </div>
      </main>
      <PublicFooter />
    </>
  );
}
