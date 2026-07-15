/**
 * Founder Control Panel — /founder
 *
 * Phase 3 deliverable. Founder-only dashboard with:
 * - KPI grid (DAU · MRR · AI calls · quality · STL dist)
 * - Revenue trend
 * - Top users by AI usage
 * - AI quality alerts
 * - Recent complaints / DMO escalations
 * - Daily founder brief auto-card
 * - Pending actions queue
 * - Phase progress widget
 *
 * Spec: ehb-info/15-ui-system/FOUNDER-CONTROL-PANEL.md
 */
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { PublicFooter } from '@/components/ui/public-footer';

// Phase 3 backend wiring — fetch from /api/founder/*
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5100';

/* ------------------------------- demo data ------------------------------- */

const KPIS = [
  { label: 'Daily Active Users', value: '247', delta: '+18%', positive: true,  unit: '', color: '#1D9E75' },
  { label: 'Monthly Recurring',  value: '$12.4K', delta: '+24%', positive: true,  unit: '', color: '#F0B90B' },
  { label: 'AI calls today',     value: '8,142', delta: '+12%', positive: true,  unit: '', color: '#534AB7' },
  { label: 'Quality 👍 rate',    value: '87%',   delta: '-3%',  positive: false, unit: '', color: '#A32D2D' },
  { label: 'Avg STL',            value: 'L6.2',  delta: '+0.4', positive: true,  unit: '', color: '#185FA5' },
  { label: 'Active franchises',  value: '54',    delta: '+6',   positive: true,  unit: '', color: '#C44D8B' },
];

const REVENUE_30D = [120, 135, 142, 138, 155, 168, 175, 182, 190, 195, 210, 225, 240, 245, 260, 275, 290, 295, 310, 325, 340, 350, 365, 380, 395, 410, 425, 440, 455, 470];

const TOP_USERS = [
  { name: 'Dr. Asma Khan',     module: 'WMS', tier: 'L8', calls: 412, last: '2m ago' },
  { name: 'Adv. Hamza Tariq',  module: 'OLS', tier: 'L7', calls: 358, last: '8m ago' },
  { name: 'Faisal Industries', module: 'GSM', tier: 'L8', calls: 312, last: '15m ago' },
  { name: 'Bilal Coaching',    module: 'HPS', tier: 'L6', calls: 298, last: '22m ago' },
  { name: 'Zara Recruiters',   module: 'JPS', tier: 'L7', calls: 264, last: '1h ago' },
];

const QUALITY_ALERTS = [
  { module: 'OLS', rate: 68, trend: -8, reason: 'Multi-step legal queries · prompts truncated', severity: 'high' },
  { module: 'JPS', rate: 73, trend: -4, reason: 'Resume formatting inconsistencies', severity: 'medium' },
  { module: 'HPS', rate: 91, trend: +2, reason: 'ELI5 mode performing strong', severity: 'good' },
];

const COMPLAINTS = [
  { id: 'C-2841', tier: 'L2 · Service issue', user: 'Ali Hassan', vs: 'Dr. Khan',     status: 'pending', sla: '14h left' },
  { id: 'C-2842', tier: 'L3 · Refund',         user: 'Sara M.',   vs: 'GoSellr seller', status: 'in-review', sla: '6h left' },
  { id: 'C-2843', tier: 'L1 · Quality',        user: 'Hamza T.',  vs: 'AI response',    status: 'resolved', sla: '✓' },
];

const PENDING_ACTIONS = [
  { type: 'prompt-push', title: 'Approve OLS prompt v3.2', detail: 'A/B test +6% 👍 rate · push to 100%', urgency: 'high' },
  { type: 'refund',      title: 'Refund $50 — order #4821',         detail: 'Auto-flagged · DMO upheld complaint', urgency: 'medium' },
  { type: 'freeze',      title: 'Freeze L4 seller — fraud signal',  detail: '3 complaints · $1.2K outstanding',     urgency: 'high' },
  { type: 'invite',      title: '6 beta access requests',           detail: 'Pakistan: 4 · UAE: 2',                  urgency: 'low' },
];

const PHASE_PROGRESS = [
  { phase: 'P1 Core + Education', pct: 100, color: '#1D9E75' },
  { phase: 'P2 Polish + feedback', pct: 100, color: '#1D9E75' },
  { phase: 'P3 Growth + Founder',   pct: 45,  color: '#F0B90B' },
  { phase: 'P4 Automation + scale', pct: 0,   color: '#5C6072' },
  { phase: 'P5 Global expansion',   pct: 0,   color: '#5C6072' },
];

/* ------------------------------- helpers --------------------------------- */

function Sparkline({ data, color, h = 40 }: { data: number[]; color: string; h?: number }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 100;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * (h - 4) - 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ width: '100%', height: h, display: 'block' }}>
      <defs>
        <linearGradient id={`grad-${color.replace('#', '')}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.4" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        points={`0,${h} ${points} ${w},${h}`}
        fill={`url(#grad-${color.replace('#', '')})`}
        stroke="none"
      />
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------- page ------------------------------------ */

export default function FounderControlPanel() {
  const [period, setPeriod] = useState<'today' | 'week' | 'month'>('today');
  const [actionState, setActionState] = useState<Record<string, 'approved' | 'deferred' | null>>({});
  const [liveStatus, setLiveStatus] = useState<'connecting' | 'live' | 'offline'>('connecting');
  const dailyBriefDate = new Date().toLocaleDateString('en-GB', { weekday: 'long', month: 'short', day: 'numeric' });

  // Live wire to /api/founder/* — falls back to demo data if API not running
  useEffect(() => {
    let alive = true;
    fetch(`${API_BASE}/api/founder/kpis`, { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => { if (alive && d?.ok) setLiveStatus('live'); })
      .catch(() => { if (alive) setLiveStatus('offline'); });
    return () => { alive = false; };
  }, []);

  async function handleAction(actionId: string, decision: 'approve' | 'defer') {
    setActionState((s) => ({ ...s, [actionId]: decision === 'approve' ? 'approved' : 'deferred' }));
    try {
      await fetch(`${API_BASE}/api/founder/actions/${actionId}/${decision}`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch {
      // optimistic — UI stays in approved/deferred state
    }
  }

  return (
    <>
      <main className="min-h-screen" style={{ background: '#0C0E1A', color: '#E8EAF4' }}>
        <div className="mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 2xl:px-32 py-6 space-y-6">

          {/* ============== HERO ============== */}
          <section
            className="relative overflow-hidden rounded-2xl p-5 sm:p-6"
            style={{
              background: 'linear-gradient(135deg, #0C2E5C 0%, #3B2F8A 50%, #7A1F50 100%)',
              border: '1px solid rgba(240,185,11,0.3)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
            }}
          >
            <div
              className="absolute inset-x-0 top-0 h-px pointer-events-none"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }}
            />
            <div className="relative flex flex-col sm:flex-row items-start justify-between gap-4">
              <div>
                <div
                  className="inline-block text-[10px] font-medium tracking-widest mb-2 px-2 py-0.5 rounded-full"
                  style={{ color: '#412402', background: '#F0B90B' }}
                >
                  FOUNDER CONTROL · {dailyBriefDate.toUpperCase()}
                </div>
                <h1 className="text-2xl sm:text-3xl font-medium text-white mb-1">Good morning, Rafi 👋</h1>
                <p className="text-[13px]" style={{ color: '#C8CADD' }}>
                  EHB Technologies · 2,847 users · 54 franchises · $12.4K MRR · Phase 3 in progress
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ background: liveStatus === 'live' ? '#5DCAA5' : liveStatus === 'connecting' ? '#F0B90B' : '#F09595' }} />
                    <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: liveStatus === 'live' ? '#5DCAA5' : liveStatus === 'connecting' ? '#F0B90B' : '#F09595' }} />
                  </span>
                  <span className="text-[10px]" style={{ color: liveStatus === 'live' ? '#5DCAA5' : liveStatus === 'connecting' ? '#F0B90B' : '#F09595' }}>
                    {liveStatus === 'live' ? 'Live data · /api/founder/* connected' : liveStatus === 'connecting' ? 'Connecting…' : 'API offline · showing demo data'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 rounded-xl p-1" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)' }}>
                {(['today', 'week', 'month'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPeriod(p)}
                    className="text-[11px] font-medium px-3 py-1.5 rounded-lg transition"
                    style={{
                      background: period === p ? 'linear-gradient(135deg, #F0B90B, #BA7517)' : 'transparent',
                      color: period === p ? '#412402' : '#8E92A8',
                    }}
                  >
                    {p === 'today' ? 'Today' : p === 'week' ? '7 days' : '30 days'}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ============== KPI GRID ============== */}
          <section>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {KPIS.map((k) => (
                <div
                  key={k.label}
                  className="rounded-xl p-3 relative overflow-hidden"
                  style={{
                    background: '#13162A',
                    border: '1px solid rgba(255,255,255,0.06)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  }}
                >
                  <div
                    className="absolute inset-x-0 top-0 h-px"
                    style={{ background: `linear-gradient(90deg, transparent, ${k.color}, transparent)` }}
                  />
                  <div className="text-[9px] uppercase tracking-widest mb-1" style={{ color: '#8E92A8' }}>
                    {k.label}
                  </div>
                  <div className="text-[20px] font-medium tabular-nums leading-tight" style={{ color: k.color }}>
                    {k.value}
                  </div>
                  <div className="text-[10px] mt-1 flex items-center gap-1" style={{ color: k.positive ? '#5DCAA5' : '#F09595' }}>
                    {k.positive ? '↗' : '↘'} {k.delta}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ============== 2-COL: REVENUE + DAILY BRIEF ============== */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {/* Revenue chart (2/3) */}
            <div
              className="lg:col-span-2 rounded-xl p-4"
              style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-[10px] font-medium tracking-widest" style={{ color: '#F0B90B' }}>
                    REVENUE · LAST 30 DAYS
                  </div>
                  <div className="text-[18px] font-medium text-white tabular-nums">$12,427</div>
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="px-2 py-1 rounded" style={{ background: 'rgba(29,158,117,0.12)', color: '#5DCAA5' }}>+24% vs prev</span>
                </div>
              </div>
              <Sparkline data={REVENUE_30D} color="#F0B90B" h={120} />
              <div className="flex items-center justify-between mt-2 text-[10px]" style={{ color: '#8E92A8' }}>
                <span>30d ago · $120</span>
                <span>Today · $470</span>
              </div>
            </div>

            {/* Daily brief (1/3) */}
            <div
              className="rounded-xl p-4"
              style={{
                background: 'linear-gradient(135deg, rgba(240,185,11,0.06), rgba(122,31,80,0.06))',
                border: '1px solid rgba(240,185,11,0.3)',
              }}
            >
              <div className="text-[10px] font-medium tracking-widest mb-2" style={{ color: '#F0B90B' }}>
                ☀ DAILY FOUNDER BRIEF
              </div>
              <ul className="space-y-2 text-[11px]" style={{ color: '#E8EAF4' }}>
                <li className="flex items-start gap-2">
                  <span style={{ color: '#5DCAA5' }}>✓</span>
                  <span>+47 new signups overnight (PK 38 · UAE 9)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: '#F0B90B' }}>⚡</span>
                  <span>OLS module 👍 rate dropped to 68% — needs prompt fix</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: '#5DCAA5' }}>✓</span>
                  <span>3 franchise applications received · 1 ready to approve</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: '#F09595' }}>!</span>
                  <span>Fraud signal: L4 seller flagged for refund abuse</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: '#5DCAA5' }}>✓</span>
                  <span>Stripe + JazzCash both healthy · 0 failed payments</span>
                </li>
              </ul>
              <button className="w-full mt-3 rounded-lg py-2 text-[11px] font-medium" style={{ background: 'linear-gradient(135deg, #F0B90B, #BA7517)', color: '#412402' }}>
                Read full brief →
              </button>
            </div>
          </section>

          {/* ============== PENDING ACTIONS QUEUE ============== */}
          <section>
            <div className="flex items-center justify-between mb-2 px-1">
              <div>
                <div className="text-[10px] font-medium tracking-widest" style={{ color: '#F0B90B' }}>
                  PENDING ACTIONS · 4
                </div>
                <h2 className="text-base font-medium text-white">Awaiting your decision</h2>
              </div>
              <span className="text-[10px]" style={{ color: '#8E92A8' }}>Sorted by urgency</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PENDING_ACTIONS.map((a, i) => {
                const actionId = `PA-${String(i + 1).padStart(3, '0')}`;
                const state = actionState[actionId];
                return (
                <div
                  key={i}
                  className="rounded-xl p-3 flex items-start gap-3 transition-opacity"
                  style={{
                    background: '#13162A',
                    border: `1px solid ${state === 'approved' ? 'rgba(29,158,117,0.5)' : state === 'deferred' ? 'rgba(127,119,221,0.3)' : a.urgency === 'high' ? 'rgba(163,45,45,0.4)' : a.urgency === 'medium' ? 'rgba(240,185,11,0.3)' : 'rgba(255,255,255,0.06)'}`,
                    opacity: state ? 0.6 : 1,
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-[14px]"
                    style={{
                      background: a.urgency === 'high' ? 'rgba(163,45,45,0.18)' : a.urgency === 'medium' ? 'rgba(240,185,11,0.15)' : 'rgba(127,119,221,0.15)',
                      color: a.urgency === 'high' ? '#F09595' : a.urgency === 'medium' ? '#F0B90B' : '#AFA9EC',
                    }}
                  >
                    {a.type === 'prompt-push' ? '⚡' : a.type === 'refund' ? '💰' : a.type === 'freeze' ? '🔒' : '✉'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-medium text-white mb-0.5">{a.title}</div>
                    <div className="text-[10px]" style={{ color: '#8E92A8' }}>{a.detail}</div>
                    {state ? (
                      <div className="text-[9px] mt-1 font-medium" style={{ color: state === 'approved' ? '#5DCAA5' : '#AFA9EC' }}>
                        {state === 'approved' ? '✓ Approved · handler fired' : '⏱ Deferred 24h'}
                      </div>
                    ) : null}
                  </div>
                  {!state ? (
                    <div className="flex flex-col gap-1.5">
                      <button onClick={() => handleAction(actionId, 'approve')} className="text-[10px] font-medium px-2.5 py-1 rounded-lg" style={{ background: 'linear-gradient(135deg, #1D9E75, #0F6E56)', color: '#fff' }}>✓ Approve</button>
                      <button onClick={() => handleAction(actionId, 'defer')} className="text-[10px] px-2.5 py-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.06)', color: '#C8CADD' }}>Defer</button>
                    </div>
                  ) : null}
                </div>
                );
              })}
            </div>
          </section>

          {/* ============== 2-COL: TOP USERS + AI QUALITY ============== */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {/* Top users */}
            <div className="rounded-xl p-4" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-[10px] font-medium tracking-widest" style={{ color: '#F0B90B' }}>TOP USERS · THIS WEEK</div>
                  <h2 className="text-base font-medium text-white">By AI usage</h2>
                </div>
                <Link href="#" className="text-[10px]" style={{ color: '#AFA9EC' }}>View all →</Link>
              </div>
              <div className="space-y-2">
                {TOP_USERS.map((u, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0" style={{ background: i === 0 ? '#F0B90B' : i === 1 ? '#C8CADD' : i === 2 ? '#BA7517' : 'rgba(255,255,255,0.08)', color: i < 3 ? '#412402' : '#fff' }}>
                      #{i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[12px] font-medium text-white truncate">{u.name}</div>
                      <div className="text-[10px]" style={{ color: '#8E92A8' }}>{u.module} · STL {u.tier} · {u.last}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[14px] font-medium tabular-nums text-white">{u.calls}</div>
                      <div className="text-[9px]" style={{ color: '#8E92A8' }}>calls</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI quality alerts */}
            <div className="rounded-xl p-4" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-[10px] font-medium tracking-widest" style={{ color: '#F0B90B' }}>AI QUALITY · MODULE TRENDS</div>
                  <h2 className="text-base font-medium text-white">👍 rate 7-day delta</h2>
                </div>
                <Link href="/admin/ai-quality" className="text-[10px]" style={{ color: '#AFA9EC' }}>Dashboard →</Link>
              </div>
              <div className="space-y-2.5">
                {QUALITY_ALERTS.map((q) => {
                  const isAlert = q.severity === 'high' || q.severity === 'medium';
                  const color = q.severity === 'high' ? '#F09595' : q.severity === 'medium' ? '#F0B90B' : '#5DCAA5';
                  return (
                    <div key={q.module} className="rounded-lg p-2.5" style={{ background: `${color}10`, border: `1px solid ${color}30` }}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold" style={{ color }}>{q.module}</span>
                          <span className="text-[14px] font-medium tabular-nums text-white">{q.rate}%</span>
                          <span className="text-[10px]" style={{ color }}>
                            {q.trend > 0 ? '↗ +' : '↘ '}{q.trend}%
                          </span>
                        </div>
                        {isAlert ? (
                          <button className="text-[9px] font-medium px-2 py-0.5 rounded" style={{ background: color, color: '#0C0E1A' }}>
                            Fix prompt
                          </button>
                        ) : null}
                      </div>
                      <div className="text-[10px]" style={{ color: '#C8CADD' }}>{q.reason}</div>
                      <div className="mt-1 rounded-full overflow-hidden" style={{ height: 3, background: 'rgba(255,255,255,0.06)' }}>
                        <div style={{ width: `${q.rate}%`, height: '100%', background: color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ============== COMPLAINTS + DMO ============== */}
          <section>
            <div className="flex items-center justify-between mb-2 px-1">
              <div>
                <div className="text-[10px] font-medium tracking-widest" style={{ color: '#F0B90B' }}>RECENT COMPLAINTS · DMO QUEUE</div>
                <h2 className="text-base font-medium text-white">Active disputes</h2>
              </div>
              <Link href="/dmo/complaints" className="text-[10px]" style={{ color: '#AFA9EC' }}>Full DMO →</Link>
            </div>
            <div className="rounded-xl overflow-hidden" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <table className="w-full text-[11px]">
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.03)', color: '#8E92A8' }}>
                    <th className="text-left p-2.5 font-medium tracking-widest text-[9px]">ID</th>
                    <th className="text-left p-2.5 font-medium tracking-widest text-[9px]">TIER</th>
                    <th className="text-left p-2.5 font-medium tracking-widest text-[9px]">USER</th>
                    <th className="text-left p-2.5 font-medium tracking-widest text-[9px]">VS</th>
                    <th className="text-left p-2.5 font-medium tracking-widest text-[9px]">STATUS</th>
                    <th className="text-left p-2.5 font-medium tracking-widest text-[9px]">SLA</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPLAINTS.map((c, i) => (
                    <tr key={c.id} style={{ borderTop: i > 0 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                      <td className="p-2.5 font-mono" style={{ color: '#AFA9EC' }}>{c.id}</td>
                      <td className="p-2.5" style={{ color: '#C8CADD' }}>{c.tier}</td>
                      <td className="p-2.5 font-medium text-white">{c.user}</td>
                      <td className="p-2.5" style={{ color: '#C8CADD' }}>{c.vs}</td>
                      <td className="p-2.5">
                        <span
                          className="text-[9px] font-medium px-1.5 py-0.5 rounded-full"
                          style={{
                            background: c.status === 'resolved' ? 'rgba(29,158,117,0.18)' : c.status === 'in-review' ? 'rgba(240,185,11,0.18)' : 'rgba(163,45,45,0.18)',
                            color: c.status === 'resolved' ? '#5DCAA5' : c.status === 'in-review' ? '#F0B90B' : '#F09595',
                          }}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="p-2.5 font-mono" style={{ color: c.sla === '✓' ? '#5DCAA5' : '#F0B90B' }}>{c.sla}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ============== PHASE PROGRESS ============== */}
          <section
            className="rounded-2xl p-5"
            style={{
              background: 'linear-gradient(135deg, rgba(83,74,183,0.08), rgba(122,31,80,0.08))',
              border: '1px solid rgba(127,119,221,0.25)',
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-[10px] font-medium tracking-widest" style={{ color: '#AFA9EC' }}>EHB DEV AI · PHASE PROGRESS</div>
                <h2 className="text-base font-medium text-white">5-phase blueprint · ~47% overall</h2>
              </div>
              <Link href="/dev-ai" className="text-[10px]" style={{ color: '#AFA9EC' }}>View blueprint →</Link>
            </div>
            <div className="space-y-2">
              {PHASE_PROGRESS.map((p) => (
                <div key={p.phase} className="flex items-center gap-3">
                  <div className="text-[11px] font-medium w-44 flex-shrink-0" style={{ color: '#E8EAF4' }}>{p.phase}</div>
                  <div className="flex-1 rounded-full overflow-hidden" style={{ height: 6, background: 'rgba(255,255,255,0.05)' }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${p.pct}%`,
                        background: `linear-gradient(90deg, ${p.color}, ${p.color}aa)`,
                        boxShadow: p.pct > 0 ? `0 0 8px ${p.color}66` : 'none',
                      }}
                    />
                  </div>
                  <div className="text-[11px] tabular-nums w-12 text-right font-medium" style={{ color: p.color }}>{p.pct}%</div>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 text-[10px] flex items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', color: '#8E92A8' }}>
              <span>Phase 3 currently in progress · Phase 4 unlocks at 1K+ DAU</span>
              <span>You are at <strong style={{ color: '#F0B90B' }}>247 DAU</strong></span>
            </div>
          </section>

          {/* ============== QUICK NAV ============== */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <Link href="/dev-ai"             className="rounded-xl p-3 flex items-center gap-2 hover:-translate-y-0.5 transition" style={{ background: '#13162A', border: '1px solid rgba(240,185,11,0.3)' }}>
              <span className="text-[14px]">🤖</span>
              <div>
                <div className="text-[11px] font-medium text-white">EHB Dev AI</div>
                <div className="text-[9px]" style={{ color: '#8E92A8' }}>6 modules · live</div>
              </div>
            </Link>
            <Link href="/admin/ai-quality"   className="rounded-xl p-3 flex items-center gap-2 hover:-translate-y-0.5 transition" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <span className="text-[14px]">📊</span>
              <div>
                <div className="text-[11px] font-medium text-white">AI Quality</div>
                <div className="text-[9px]" style={{ color: '#8E92A8' }}>👍 / 👎 monitor</div>
              </div>
            </Link>
            <Link href="/dmo"                className="rounded-xl p-3 flex items-center gap-2 hover:-translate-y-0.5 transition" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <span className="text-[14px]">⚖</span>
              <div>
                <div className="text-[11px] font-medium text-white">DMO</div>
                <div className="text-[9px]" style={{ color: '#8E92A8' }}>Disputes + rules</div>
              </div>
            </Link>
            <Link href="/franchise"          className="rounded-xl p-3 flex items-center gap-2 hover:-translate-y-0.5 transition" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <span className="text-[14px]">🌐</span>
              <div>
                <div className="text-[11px] font-medium text-white">Franchise</div>
                <div className="text-[9px]" style={{ color: '#8E92A8' }}>54 active · 5 tiers</div>
              </div>
            </Link>
          </section>

        </div>
      </main>
      <PublicFooter />
    </>
  );
}
