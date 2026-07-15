'use client';

/**
 * /founder/v2 — Founder Dashboard V2 (Execution OS §7)
 *
 * Per Execution OS §7 (10 founder dashboard widgets) +
 *     AI-Ocean Topology Lock (worldwide kill switch · founder ≤30s) +
 *     F.24 Founder Authority §4.2 (final-decision matrix)
 *
 * Layout:
 * - AI executive briefing top (3 critical · 7 normal · 2 wins)
 * - 10 widgets in 4-3-3 grid
 * - Big-red kill switches (worldwide AI freeze · region pause · etc.)
 *
 * Authority: founder + GLOBAL_OPS_LEAD (per F.24 §4.1)
 * Drop-in route /founder/v2 · existing /founder kept untouched.
 *
 * Production wiring (TODO):
 * - All widgets via /api/founder/dashboard (aggregated · live)
 * - WebSocket /founder for real-time updates
 * - Kill switches via /api/founder/kill-switch (founder JWT required)
 */

import { useState } from 'react';
import Link from 'next/link';

// ─────────────────────────────────────────────────────────────────────────────
// DEMO DATA · production: WebSocket /founder
// ─────────────────────────────────────────────────────────────────────────────

const TODAY = new Date().toLocaleDateString('en-US', {
  weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
});

const BRIEFING = {
  critical: [
    { emoji: '🔴', text: 'AI cost at 95% daily budget · auto-throttle activates at 110%', action: 'Review usage' },
    { emoji: '⚠️', text: '2 DMO Tier 3 escalations pending >2h · need decision', action: 'Open queue' },
    { emoji: '🚨', text: 'NPS dropped from 42 → 38 in PK Punjab · investigate', action: 'Surface causes' },
  ],
  normal: [
    { emoji: '📈', text: 'DAU 142 (+12% w/w)' },
    { emoji: '👍', text: 'AI feedback 82% positive (above target 75%)' },
    { emoji: '🎓', text: '3 new tutor applications · CRB cleared' },
    { emoji: '💰', text: 'MRR ₨0 (V1 free tier · expected)' },
    { emoji: '🌐', text: 'Staging URL up · 99.9% uptime this week' },
    { emoji: '🤖', text: 'GPT-4o-mini routing 79.1% · target 80% · ✓' },
    { emoji: '🔥', text: '47 students with 7+ day streaks' },
  ],
  wins: [
    { emoji: '🎉', text: 'First user crossed 100 quizzes · streak 14 days' },
    { emoji: '⭐', text: 'Education AI quality hit 92% (rubric-weighted) · all-time high' },
  ],
};

const WIDGETS = {
  activeTasks: { count: 12, overdue: 1, status: 'green' as const },
  aiCosts: { mtdSpend: 78.5, dailyRate: 95, dailyBudget: 100, status: 'amber' as const },
  userGrowth: { dau: 142, wau: 287, retention: 31, deltaWow: 12, status: 'green' as const },
  aiFeedback: { positivePct: 82, helpful: 410, confusing: 90, status: 'green' as const },
  errors: { api5xx: 0.12, webCrashes: 3, status: 'green' as const },
  devStatus: {
    devs: [
      { name: 'Junior FE', tasks: 5, prs: 2, blockers: 0 },
      { name: 'Junior BE', tasks: 4, prs: 1, blockers: 1 },
      { name: 'Junior AI', tasks: 6, prs: 3, blockers: 0 },
      { name: 'Senior Adv.', tasks: 2, prs: 0, blockers: 0 },
    ],
  },
  deployments: { lastDeploy: '4h ago', commit: 'a3f2c91', health: 'green', uptime: 99.92 },
  revenue: { mtd: 0, mrr: 0, arpu: 0, note: 'V1 free tier · expected ₨0' },
  stlIncidents: { kycQueue: 8, kycSlaHours: 18, stlDrops: 2, newL1: 12, status: 'green' as const },
  dmoAlerts: { openTotal: 23, tier3Pending: 2, tier3SlaBreached: 2, escalated: 5, status: 'amber' as const },
};

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function FounderDashboardV2() {
  const [showKillSwitchModal, setShowKillSwitchModal] = useState<null | 'worldwide' | 'region' | 'agent'>(null);

  return (
    <div className="min-h-screen bg-[#0C0E1A] text-white">

      {/* HEADER */}
      <header className="border-b border-white/5 bg-[#13162A]/40 sticky top-0 z-40 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-red-500 flex items-center justify-center text-xl">
              🏛️
            </div>
            <div>
              <div className="font-bold">Founder Console · V2</div>
              <div className="text-[10px] text-white/40">Authority L10 · {TODAY}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowKillSwitchModal('region')}
              className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-medium"
              title="Pause a region"
            >
              ⏸ Pause region
            </button>
            <button
              onClick={() => setShowKillSwitchModal('worldwide')}
              className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 text-xs font-medium"
              title="Worldwide AI freeze · ≤30s SLO"
            >
              🚨 Worldwide AI freeze
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="max-w-7xl mx-auto px-6 py-8">
        {/* a11y · h1 sr-only · per Audit Fix #4 */}
        <h1 className="sr-only">Founder Console · Daily Operations</h1>

        {/* AI EXECUTIVE BRIEFING */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">🤖 Daily Briefing</h2>
            <span className="text-xs text-white/40">AI-prepared · {TODAY}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Critical */}
            <div className="rounded-xl border border-red-500/40 bg-red-500/5 p-4">
              <div className="text-xs uppercase tracking-wider text-red-300 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                Critical · {BRIEFING.critical.length} items
              </div>
              <ul className="space-y-3">
                {BRIEFING.critical.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span>{item.emoji}</span>
                    <div className="flex-1">
                      <div className="text-white/90">{item.text}</div>
                      {item.action && (
                        <button className="text-xs text-red-300 hover:text-white mt-1">
                          → {item.action}
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            {/* Normal */}
            <div className="rounded-xl border border-white/10 bg-[#13162A] p-4">
              <div className="text-xs uppercase tracking-wider text-white/40 mb-3">
                Normal · {BRIEFING.normal.length} items
              </div>
              <ul className="space-y-2">
                {BRIEFING.normal.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span>{item.emoji}</span>
                    <span className="text-white/70">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Wins */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-4">
              <div className="text-xs uppercase tracking-wider text-emerald-300 mb-3">
                🏆 Wins · {BRIEFING.wins.length}
              </div>
              <ul className="space-y-3">
                {BRIEFING.wins.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span>{item.emoji}</span>
                    <span className="text-white/90">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 10 WIDGETS · 4-3-3 grid */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">📊 10 Widgets · Live</h2>

          {/* Row 1 · 4 widgets */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <Widget1ActiveTasks />
            <Widget2AICosts />
            <Widget3UserGrowth />
            <Widget4AIFeedback />
          </div>

          {/* Row 2 · 3 widgets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <Widget5Errors />
            <Widget6DevStatus />
            <Widget7Deployments />
          </div>

          {/* Row 3 · 3 widgets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Widget8Revenue />
            <Widget9STLIncidents />
            <Widget10DMOAlerts />
          </div>
        </section>

        {/* AI ASK BOX */}
        <section className="mb-8">
          <div className="rounded-2xl border border-[#7B6EF6]/20 bg-gradient-to-br from-[#7B6EF6]/10 to-[#2BBFA0]/5 p-6"
            style={{ boxShadow: '0 0 24px rgba(123,110,246,0.15)' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] flex items-center justify-center text-xl">
                🤖
              </div>
              <div>
                <div className="font-semibold">Ask AI Founder Co-pilot</div>
                <div className="text-xs text-emerald-400">A1 only · scenario analysis</div>
              </div>
            </div>
            <div className="rounded-lg bg-black/20 border border-white/10 p-3 flex items-center gap-2">
              <input
                type="text"
                placeholder='e.g., "Why did NPS drop?" · "Should we pause UAE shadow?" · "Top 5 fraud cases this week"'
                className="flex-1 bg-transparent outline-none text-sm placeholder-white/40"
              />
              <button className="px-4 py-1.5 rounded-md bg-[#7B6EF6] hover:bg-[#9384FF] text-sm font-medium">
                Analyze →
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                'Why did NPS drop?',
                'Top 5 weak-area students',
                'AI cost forecast next 7 days',
                'List Tier 3 escalations',
              ].map((q) => (
                <button
                  key={q}
                  className="text-xs px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <ActionTile href="/dmo" icon="⚖️" label="DMO Console" />
          <ActionTile href="/dev-ai" icon="💻" label="Dev AI" />
          <ActionTile href="/admin" icon="⚙️" label="Admin Panel" />
          <ActionTile href="/founder" icon="🏛️" label="Old Founder Page" />
        </section>

        {/* AUDIT FOOTER */}
        <footer className="rounded-xl border border-white/5 bg-[#13162A] p-4 text-xs text-white/40">
          🔒 All actions on this page are audit-logged · hash-chained · 7-year retention (per F.13 + F.23).
          Authority L10 · {TODAY} · session ID: <code className="text-white/60">f-sess-{Date.now().toString(36)}</code>
        </footer>

      </div>

      {/* KILL SWITCH MODALS */}
      {showKillSwitchModal && (
        <KillSwitchModal
          type={showKillSwitchModal}
          onClose={() => setShowKillSwitchModal(null)}
        />
      )}

      {/* Floating AI widget */}
      <button
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-red-500 text-2xl shadow-2xl hover:scale-110 transition z-30"
        style={{ boxShadow: '0 8px 32px rgba(239,68,68,0.3)' }}
        title="Founder AI Co-pilot"
        aria-label="Open Founder AI"
      >
        🏛️
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 10 WIDGETS
// ─────────────────────────────────────────────────────────────────────────────

function Widget1ActiveTasks() {
  const w = WIDGETS.activeTasks;
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-4">
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2">📋 Active Tasks</div>
      <div className="text-3xl font-bold mb-1">{w.count}</div>
      <div className={`text-xs ${w.overdue > 0 ? 'text-amber-400' : 'text-white/50'}`}>
        {w.overdue > 0 ? `${w.overdue} overdue` : 'all on track'}
      </div>
    </div>
  );
}

function Widget2AICosts() {
  const w = WIDGETS.aiCosts;
  const pct = Math.round((w.dailyRate / w.dailyBudget) * 100);
  const color = pct >= 110 ? 'red' : pct >= 80 ? 'amber' : 'emerald';
  return (
    <div className={`rounded-xl border bg-[#13162A] p-4 ${
      color === 'red' ? 'border-red-500/40' : color === 'amber' ? 'border-amber-500/40' : 'border-white/10'
    }`}>
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2">💸 AI Costs</div>
      <div className="text-3xl font-bold mb-1">${w.dailyRate}<span className="text-sm text-white/50">/day</span></div>
      <div className={`text-xs ${
        color === 'red' ? 'text-red-300' : color === 'amber' ? 'text-amber-300' : 'text-emerald-400'
      }`}>
        {pct}% of ${w.dailyBudget} · MTD ${w.mtdSpend}
      </div>
      <div className="h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
        <div
          className={`h-full ${color === 'red' ? 'bg-red-500' : color === 'amber' ? 'bg-amber-500' : 'bg-emerald-500'}`}
          style={{ width: `${Math.min(100, pct)}%` }}
        />
      </div>
    </div>
  );
}

function Widget3UserGrowth() {
  const w = WIDGETS.userGrowth;
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-4">
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2">👥 User Growth</div>
      <div className="text-3xl font-bold mb-1">{w.dau}<span className="text-sm text-white/50"> DAU</span></div>
      <div className="text-xs text-emerald-400">+{w.deltaWow}% w/w · WAU {w.wau} · retention {w.retention}%</div>
    </div>
  );
}

function Widget4AIFeedback() {
  const w = WIDGETS.aiFeedback;
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-4">
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2">👍 AI Feedback</div>
      <div className="text-3xl font-bold mb-1 text-emerald-400">{w.positivePct}%</div>
      <div className="text-xs text-white/60">👍 {w.helpful} · 👎 {w.confusing}</div>
    </div>
  );
}

function Widget5Errors() {
  const w = WIDGETS.errors;
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-4">
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2">🐞 Errors</div>
      <div className="text-2xl font-bold mb-1">{w.api5xx}%</div>
      <div className="text-xs text-white/60">API 5xx rate · {w.webCrashes} web crashes</div>
    </div>
  );
}

function Widget6DevStatus() {
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-4">
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-3">👨‍💻 Developer Status</div>
      <ul className="space-y-2 text-xs">
        {WIDGETS.devStatus.devs.map((d, i) => (
          <li key={i} className="flex items-center justify-between">
            <span className="text-white/80">{d.name}</span>
            <span className={`${d.blockers > 0 ? 'text-amber-400' : 'text-white/40'}`}>
              {d.tasks} tasks · {d.prs} PR · {d.blockers > 0 ? `${d.blockers} 🚧` : 'clear'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Widget7Deployments() {
  const w = WIDGETS.deployments;
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-4">
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2">🚀 Deployments</div>
      <div className="flex items-center gap-2 mb-1">
        <span className={`w-2 h-2 rounded-full ${w.health === 'green' ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
        <span className="text-sm font-medium">last {w.lastDeploy}</span>
      </div>
      <div className="text-xs text-white/60">commit <code className="text-white/80">{w.commit}</code></div>
      <div className="text-xs text-emerald-400 mt-1">{w.uptime}% uptime</div>
    </div>
  );
}

function Widget8Revenue() {
  const w = WIDGETS.revenue;
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-4">
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2">💰 Revenue</div>
      <div className="text-3xl font-bold mb-1">₨ {w.mtd}<span className="text-sm text-white/50"> MTD</span></div>
      <div className="text-xs text-white/60">{w.note}</div>
    </div>
  );
}

function Widget9STLIncidents() {
  const w = WIDGETS.stlIncidents;
  const slaBreached = w.kycSlaHours > 24;
  return (
    <div className={`rounded-xl border bg-[#13162A] p-4 ${slaBreached ? 'border-red-500/40' : 'border-white/10'}`}>
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2">🛡️ STL Incidents</div>
      <div className={`text-2xl font-bold mb-1 ${slaBreached ? 'text-red-400' : ''}`}>
        {w.kycQueue}<span className="text-sm text-white/50"> KYC pending</span>
      </div>
      <div className="text-xs text-white/60">
        {w.kycSlaHours}h SLA · {w.stlDrops} STL drops · {w.newL1} new L1
      </div>
    </div>
  );
}

function Widget10DMOAlerts() {
  const w = WIDGETS.dmoAlerts;
  return (
    <div className={`rounded-xl border bg-[#13162A] p-4 ${
      w.tier3SlaBreached > 0 ? 'border-amber-500/40' : 'border-white/10'
    }`}>
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2">⚖️ DMO Alerts</div>
      <div className="text-2xl font-bold mb-1">{w.openTotal}<span className="text-sm text-white/50"> open</span></div>
      <div className="text-xs text-white/60">
        Tier 3: {w.tier3Pending} · {w.tier3SlaBreached > 0 && (
          <span className="text-amber-300">{w.tier3SlaBreached} SLA breached</span>
        )}
      </div>
      <Link href="/dmo" className="text-xs text-[#B8AFFF] mt-2 inline-block hover:text-white">
        View queue →
      </Link>
    </div>
  );
}

function ActionTile({ href, icon, label }: { href: string; icon: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-white/10 bg-[#13162A] p-4 hover:border-[#7B6EF6]/40 transition group flex items-center gap-3"
    >
      <span className="text-2xl">{icon}</span>
      <span className="font-medium text-sm group-hover:text-[#B8AFFF] transition">{label}</span>
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// KILL SWITCH MODAL
// ─────────────────────────────────────────────────────────────────────────────

function KillSwitchModal({ type, onClose }: { type: 'worldwide' | 'region' | 'agent'; onClose: () => void }) {
  const [confirmed, setConfirmed] = useState(false);
  const isHigh = type === 'worldwide';

  const config = {
    worldwide: {
      title: '🚨 Worldwide AI Freeze',
      description: 'Pause ALL AI inference globally. All users see "AI in maintenance" banner. F.18 §3.1 protocol.',
      warning: 'This is the most destructive action. SLO ≤30s. Replicates to GLOBAL_OPS_LEAD per F.24 §4.1.',
      buttonLabel: 'Confirm Worldwide Freeze',
      authority: 'A4 · Founder + GLOBAL_OPS_LEAD only',
    },
    region: {
      title: '⏸ Pause Region',
      description: 'Drain traffic from specific region · users automatically routed to other regions if available.',
      warning: 'A3 action · paged human acknowledgment within 60s · per F.13 §2.',
      buttonLabel: 'Confirm Region Pause',
      authority: 'A3 · Founder OR GOC_LEAD with runbook',
    },
    agent: {
      title: '🤖 Quarantine Agent',
      description: 'Stop a specific AI agent worldwide (TUTOR · QUIZ · RECO · etc.).',
      warning: 'Affects all users using that agent. Other agents unaffected.',
      buttonLabel: 'Confirm Quarantine',
      authority: 'AI_OPS + DMO_GLOBAL · 4-eyes',
    },
  }[type];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className={`bg-[#13162A] border-2 rounded-2xl max-w-lg w-full p-6 ${
          isHigh ? 'border-red-500' : 'border-amber-500'
        }`}
        style={{ boxShadow: isHigh ? '0 20px 60px rgba(239,68,68,0.3)' : '0 20px 60px rgba(245,158,11,0.3)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-4">
          <h2 className="text-2xl font-bold">{config.title}</h2>
          <button onClick={onClose} className="text-white/60 hover:text-white" aria-label="Close">✕</button>
        </div>
        <p className="text-sm text-white/80 mb-4">{config.description}</p>
        <div className={`rounded-lg border p-3 mb-4 text-sm ${
          isHigh ? 'border-red-500/40 bg-red-500/10 text-red-200' : 'border-amber-500/40 bg-amber-500/10 text-amber-200'
        }`}>
          ⚠️ {config.warning}
        </div>
        <div className="text-xs text-white/40 mb-4">Authority: {config.authority}</div>
        <label className="flex items-center gap-2 mb-4 text-sm">
          <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
          <span>I understand this action will be audit-logged and propagated to all systems</span>
        </label>
        <div className="flex gap-2">
          <button
            disabled={!confirmed}
            className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition ${
              confirmed
                ? isHigh
                  ? 'bg-red-500 hover:bg-red-400 text-white'
                  : 'bg-amber-500 hover:bg-amber-400 text-black'
                : 'bg-white/5 text-white/30 cursor-not-allowed'
            }`}
          >
            {config.buttonLabel}
          </button>
          <button onClick={onClose} className="px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-sm">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
