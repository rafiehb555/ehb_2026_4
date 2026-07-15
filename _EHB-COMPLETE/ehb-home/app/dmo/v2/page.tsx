'use client';

/**
 * EHB AI · DMO Console V2 — AI-Augmented Officer Dashboard
 *
 * Per F.18 (DMO governance) +
 *     EHB-DMO-AUTO-ARCHITECT skill canonicals +
 *     Production Blueprint §15 (Officer dashboards)
 *
 * Layout:
 *   TOP    · Live KPIs strip · 8 metrics
 *   LEFT   · Tier filter (1-7) + category filter + officer filter
 *   CENTER · Queue list with AI pre-classification badges
 *   RIGHT  · Selected complaint detail · AI suggested action · evidence · officer actions
 *   BOTTOM · Kill switch panel + slashing matrix reference
 *
 * AI features:
 *   - Each complaint pre-tagged by AGT_GOV_ASSIST (severity · confidence · suggested action)
 *   - Confidence ≥0.85 + low risk = auto-actionable (officer one-click approve)
 *   - Low confidence or sensitive = manual review forced
 *   - Decision footer: AI-suggested vs Officer-modified · audit trail
 *
 * Auth gate (production): require role = 'dmo-officer' or higher
 *
 * Production wiring (TODO for dev team):
 * - GET /api/dmo/queue?tier=N&officerId=X
 * - GET /api/dmo/kill-switches
 * - POST /api/dmo/complaints/:id/decide (action + reason + evidence-ref)
 * - POST /api/dmo/kill-switches/:id/fire
 * - WebSocket: /dmo/live for real-time queue updates
 */

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  DEMO_QUEUE,
  TIER_DEFINITIONS,
  DEMO_KILL_SWITCHES,
  SLASHING_MATRIX,
  DEMO_OFFICERS,
  DEMO_KPIS,
  type Complaint,
  type ComplaintTier,
  type KillSwitch,
} from '@/lib/dmo/v2-data';

const SEVERITY_COLORS: Record<Complaint['aiSeverity'], string> = {
  low: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  medium: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  high: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  critical: 'bg-red-500/15 text-red-300 border-red-500/30',
};

const TIER_COLOR_MAP: Record<string, string> = {
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  blue: 'bg-blue-500/15 text-blue-300 border-blue-500/40',
  amber: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  orange: 'bg-orange-500/15 text-orange-300 border-orange-500/40',
  red: 'bg-red-500/15 text-red-300 border-red-500/40',
  rose: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
  purple: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
};

export default function DmoConsoleV2Page() {
  const [tierFilter, setTierFilter] = useState<ComplaintTier | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string>(DEMO_QUEUE[0].id);
  const [decisionLog, setDecisionLog] = useState<
    Array<{ id: string; action: string; followedAi: boolean; at: string }>
  >([]);
  const [killSwitches, setKillSwitches] = useState<KillSwitch[]>(DEMO_KILL_SWITCHES);
  const [showSlashing, setShowSlashing] = useState(false);

  const filtered = useMemo(() => {
    if (tierFilter === 'all') return DEMO_QUEUE;
    return DEMO_QUEUE.filter((c) => c.tier === tierFilter);
  }, [tierFilter]);

  const selected = DEMO_QUEUE.find((c) => c.id === selectedId) || DEMO_QUEUE[0];
  const selectedTierDef = TIER_DEFINITIONS.find((t) => t.tier === selected.tier)!;

  function handleDecide(action: 'accept-ai' | 'modify' | 'reject-ai' | 'escalate') {
    setDecisionLog((prev) => [
      ...prev,
      {
        id: selected.id,
        action,
        followedAi: action === 'accept-ai',
        at: new Date().toISOString(),
      },
    ]);
  }

  function handleKillSwitch(id: string) {
    if (!confirm('Fire this kill switch? This action is logged + audited (≤30s SLO).')) return;
    setKillSwitches((prev) =>
      prev.map((k) =>
        k.id === id ? { ...k, status: 'fired' as const, lastFiredAt: new Date().toISOString() } : k,
      ),
    );
  }

  return (
    <div className="min-h-screen bg-[#0C0E1A] text-white">
      {/* ─────────── HEADER ─────────── */}
      <header className="border-b border-white/10 bg-[#13162A]/60 backdrop-blur sticky top-0 z-30">
        <div className="max-w-[1800px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dmo" className="text-white/60 hover:text-white text-sm">
              ← DMO
            </Link>
            <span className="text-white/30">/</span>
            <h1 className="text-lg font-semibold">DMO Console V2 · AI-Augmented</h1>
            <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
              Officer view
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/50">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-1" />
              Live · 6 officers active
            </span>
            <button
              onClick={() => setShowSlashing(true)}
              className="text-xs px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-md border border-white/10"
            >
              ⚖️ Slashing Matrix
            </button>
          </div>
        </div>
      </header>

      {/* ─────────── KPI STRIP ─────────── */}
      <div className="max-w-[1800px] mx-auto px-4 pt-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2">
          <Kpi label="Open" value={DEMO_KPIS.open} accent="amber" />
          <Kpi label="Resolved (today)" value={DEMO_KPIS.resolvedToday} accent="emerald" />
          <Kpi
            label="Avg resolve"
            value={`${DEMO_KPIS.avgResolveHrsToday}h`}
            accent={DEMO_KPIS.avgResolveHrsToday > 8 ? 'red' : 'emerald'}
          />
          <Kpi
            label="SLA breach"
            value={DEMO_KPIS.slaBreachToday}
            accent={DEMO_KPIS.slaBreachToday > 0 ? 'red' : 'emerald'}
          />
          <Kpi label="AI auto-resolved" value={DEMO_KPIS.aiAutoResolved24h} accent="purple" />
          <Kpi
            label="AI accept rate"
            value={`${Math.round(DEMO_KPIS.aiSuggestedAccepted * 100)}%`}
            accent="emerald"
          />
          <Kpi label="Hot region" value={DEMO_KPIS.hottestRegion} accent="amber" />
          <Kpi label="Kill armed" value={`${DEMO_KPIS.killSwitchesArmed}`} accent="purple" />
        </div>
      </div>

      {/* ─────────── 3-COLUMN LAYOUT ─────────── */}
      <div className="max-w-[1800px] mx-auto p-4 grid grid-cols-12 gap-4">
        {/* ━━━ LEFT · TIER FILTER ━━━ */}
        <aside className="col-span-12 md:col-span-2">
          <div className="rounded-xl border border-white/10 bg-[#13162A] p-3">
            <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2">
              7-Tier Queue
            </div>
            <div className="space-y-1">
              <button
                onClick={() => setTierFilter('all')}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition ${
                  tierFilter === 'all'
                    ? 'bg-purple-500/20 text-white border-l-2 border-purple-500'
                    : 'text-white/60 hover:bg-white/5'
                }`}
              >
                All ({DEMO_QUEUE.length})
              </button>
              {TIER_DEFINITIONS.map((t) => {
                const count = DEMO_QUEUE.filter((c) => c.tier === t.tier).length;
                return (
                  <button
                    key={t.tier}
                    onClick={() => setTierFilter(t.tier)}
                    className={`w-full text-left px-3 py-2 rounded-md text-xs transition ${
                      tierFilter === t.tier
                        ? `${TIER_COLOR_MAP[t.color]} border-l-2`
                        : 'text-white/60 hover:bg-white/5'
                    }`}
                    title={t.description}
                  >
                    <div className="font-medium">{t.label}</div>
                    <div className="text-[10px] opacity-70">
                      {count} · SLA {t.slaHours}h
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Officer roster */}
          <div className="rounded-xl border border-white/10 bg-[#13162A] p-3 mt-3">
            <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2">
              Officers Active
            </div>
            {DEMO_OFFICERS.map((o) => (
              <div key={o.id} className="flex items-center justify-between py-1.5 text-xs">
                <div>
                  <div className="text-white/90">{o.name}</div>
                  <div className="text-white/40 text-[10px]">
                    L{o.tier} · {o.region}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-purple-300 font-medium">{o.activeQ}</div>
                  <div className="text-[10px] text-white/40">{o.avgResolveHrs}h avg</div>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* ━━━ CENTER · QUEUE LIST ━━━ */}
        <main className="col-span-12 md:col-span-5">
          <div className="rounded-xl border border-white/10 bg-[#13162A]">
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">
                  Queue · {filtered.length} {tierFilter === 'all' ? 'total' : `at ${tierFilter}`}
                </div>
                <div className="text-[11px] text-white/50">
                  Sort by SLA breach risk · auto-refresh 30s
                </div>
              </div>
              <button className="text-xs px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-md border border-white/10">
                ↻ Refresh
              </button>
            </div>

            <div className="divide-y divide-white/5 max-h-[680px] overflow-y-auto">
              {filtered.map((c) => {
                const tierDef = TIER_DEFINITIONS.find((t) => t.tier === c.tier)!;
                const slaPct = (c.hoursElapsed / c.slaHours) * 100;
                const slaWarn = slaPct > 75;
                const slaBreach = slaPct >= 100;
                const isSelected = c.id === selectedId;

                return (
                  <button
                    key={c.id}
                    onClick={() => setSelectedId(c.id)}
                    className={`w-full text-left p-3 hover:bg-white/5 transition ${
                      isSelected ? 'bg-purple-500/10 border-l-2 border-purple-500' : ''
                    }`}
                  >
                    <div className="flex items-start gap-2 mb-1">
                      <span className="font-mono text-[10px] text-white/50 mt-0.5">{c.id}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${TIER_COLOR_MAP[tierDef.color]}`}
                      >
                        {tierDef.label.split(' · ')[0]}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${SEVERITY_COLORS[c.aiSeverity]}`}
                      >
                        {c.aiSeverity}
                      </span>
                      <span className="ml-auto text-[10px] text-white/40">{c.region}</span>
                    </div>
                    <div className="text-sm text-white/90 line-clamp-2 mb-2">{c.summary}</div>
                    <div className="flex items-center justify-between text-[11px] text-white/50">
                      <span>
                        {c.complainantName} → {c.respondentName}
                      </span>
                      <span
                        className={
                          slaBreach
                            ? 'text-red-400 font-medium'
                            : slaWarn
                              ? 'text-amber-400'
                              : ''
                        }
                      >
                        {slaBreach ? '⚠ SLA BREACH' : `${Math.round(slaPct)}% SLA`}
                      </span>
                    </div>
                    {/* SLA progress bar */}
                    <div className="mt-1.5 h-1 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          slaBreach ? 'bg-red-400' : slaWarn ? 'bg-amber-400' : 'bg-emerald-400'
                        }`}
                        style={{ width: `${Math.min(slaPct, 100)}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </main>

        {/* ━━━ RIGHT · DETAIL PANEL ━━━ */}
        <aside className="col-span-12 md:col-span-5">
          <div className="rounded-xl border border-white/10 bg-[#13162A]">
            {/* Detail header */}
            <div className="px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs text-white/60">{selected.id}</span>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-medium border ${TIER_COLOR_MAP[selectedTierDef.color]}`}
                >
                  {selectedTierDef.label}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-medium border ${SEVERITY_COLORS[selected.aiSeverity]}`}
                >
                  AI: {selected.aiSeverity} · {Math.round(selected.aiConfidence * 100)}%
                </span>
              </div>
              <div className="text-sm text-white/90 mb-2">{selected.summary}</div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <div className="text-white/40 text-[10px]">Complainant</div>
                  <div className="text-white/80">
                    {selected.complainantName} (STL L{selected.complainantStl})
                  </div>
                </div>
                <div>
                  <div className="text-white/40 text-[10px]">Respondent</div>
                  <div className="text-white/80">
                    {selected.respondentName} (STL L{selected.respondentStl})
                  </div>
                </div>
              </div>
            </div>

            {/* AI Suggestion */}
            <div className="p-4 bg-gradient-to-br from-purple-500/10 to-emerald-500/5 border-b border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs uppercase tracking-wider text-purple-300 font-medium">
                  🤖 AI Suggested Action
                </span>
                <span className="text-[10px] text-white/50">
                  AGT_GOV_ASSIST · auth: {selectedTierDef.aiAuthority}
                </span>
              </div>
              <div className="text-sm text-white/90 leading-relaxed mb-3">
                {selected.aiSuggestedAction}
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {selected.aiTags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/60 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="text-[10px] text-white/40">
                AI confidence: {Math.round(selected.aiConfidence * 100)}%
                {selected.aiConfidence < 0.85 && ' · 🟡 below auto-action threshold · manual review forced'}
                {selectedTierDef.aiAuthority === 'NONE' &&
                  ' · 🔴 AI cannot act on this tier · human only'}
              </div>
            </div>

            {/* Evidence */}
            <div className="p-4 border-b border-white/10">
              <div className="text-xs uppercase tracking-wider text-white/40 mb-2">
                Evidence ({selected.evidenceCount})
              </div>
              <div className="space-y-1">
                {Array.from({ length: Math.min(selected.evidenceCount, 4) }).map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-xs px-2 py-1.5 rounded bg-white/5"
                  >
                    <span>📎</span>
                    <span className="text-white/70 flex-1">
                      {['screenshot', 'audio-recording', 'chat-log', 'transaction-receipt'][i]}-{i + 1}.{['png', 'mp3', 'pdf', 'pdf'][i]}
                    </span>
                    <button className="text-purple-300 hover:text-purple-200">View</button>
                  </div>
                ))}
                {selected.evidenceCount > 4 && (
                  <div className="text-[11px] text-white/40 px-2">
                    +{selected.evidenceCount - 4} more
                  </div>
                )}
              </div>
            </div>

            {/* Officer Actions */}
            <div className="p-4">
              <div className="text-xs uppercase tracking-wider text-white/40 mb-3">
                Officer Decision
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                <button
                  onClick={() => handleDecide('accept-ai')}
                  disabled={selectedTierDef.aiAuthority === 'NONE'}
                  className="px-3 py-2.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-md text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  ✓ Accept AI
                </button>
                <button
                  onClick={() => handleDecide('modify')}
                  className="px-3 py-2.5 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 rounded-md text-sm font-medium"
                >
                  ✎ Modify
                </button>
                <button
                  onClick={() => handleDecide('reject-ai')}
                  className="px-3 py-2.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-md text-sm font-medium"
                >
                  ✗ Reject AI
                </button>
                <button
                  onClick={() => handleDecide('escalate')}
                  className="px-3 py-2.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded-md text-sm font-medium"
                >
                  ⬆ Escalate
                </button>
              </div>
              <div className="text-[10px] text-white/40">
                Every decision logged · 7-year retention · audit hash on commit (per F.13)
              </div>

              {/* Decision log for this complaint */}
              {decisionLog.filter((d) => d.id === selected.id).length > 0 && (
                <div className="mt-3 pt-3 border-t border-white/5">
                  <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1.5">
                    Decisions on this complaint
                  </div>
                  {decisionLog
                    .filter((d) => d.id === selected.id)
                    .map((d, i) => (
                      <div key={i} className="text-[11px] text-white/60 py-1">
                        {d.followedAi ? '✓' : '⚠'} {d.action} ·{' '}
                        {new Date(d.at).toLocaleTimeString()}
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* ─────────── KILL SWITCH PANEL ─────────── */}
      <div className="max-w-[1800px] mx-auto p-4">
        <div className="rounded-xl border border-red-500/20 bg-gradient-to-br from-red-500/5 to-transparent">
          <div className="px-4 py-3 border-b border-red-500/20 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold flex items-center gap-2">
                <span className="text-red-400">🚨 Kill Switch Panel</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/20 text-red-300">
                  ≤30s SLO · per F.18 §3.1
                </span>
              </div>
              <div className="text-[11px] text-white/50">
                Authority required · every fire is logged + EAB-notified
              </div>
            </div>
          </div>
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {killSwitches.map((k) => (
              <div
                key={k.id}
                className={`rounded-lg border p-3 ${
                  k.status === 'fired'
                    ? 'bg-red-500/15 border-red-500/40'
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-white/50">
                      {k.scope}
                    </div>
                    <div className="text-sm font-semibold">{k.scopeValue}</div>
                  </div>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded ${
                      k.status === 'fired'
                        ? 'bg-red-500/30 text-red-200'
                        : 'bg-emerald-500/15 text-emerald-300'
                    }`}
                  >
                    {k.status}
                  </span>
                </div>
                <div className="text-[11px] text-white/60 mb-2 leading-relaxed">
                  {k.description}
                </div>
                <div className="text-[10px] text-white/40 mb-2">
                  Auth: {k.authority}
                  {k.lastFiredAt && ` · last fired ${new Date(k.lastFiredAt).toLocaleString()}`}
                </div>
                <button
                  onClick={() => handleKillSwitch(k.id)}
                  disabled={k.status === 'fired'}
                  className={`w-full text-xs py-2 rounded-md font-medium transition ${
                    k.status === 'fired'
                      ? 'bg-white/5 text-white/30 cursor-not-allowed'
                      : 'bg-red-500/30 hover:bg-red-500/50 text-red-100 border border-red-500/40'
                  }`}
                >
                  {k.status === 'fired' ? 'Already fired' : '🔴 Fire kill switch'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─────────── SLASHING MATRIX MODAL ─────────── */}
      {showSlashing && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowSlashing(false)}
        >
          <div
            className="max-w-3xl w-full max-h-[80vh] overflow-y-auto rounded-xl border border-white/10 bg-[#13162A]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#13162A]">
              <h2 className="text-lg font-semibold">⚖️ Slashing Matrix · per F.18 §3.2</h2>
              <button
                onClick={() => setShowSlashing(false)}
                className="text-white/60 hover:text-white text-2xl"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-white/5">
                <tr>
                  <th className="text-left px-4 py-2 text-xs uppercase tracking-wider text-white/50">
                    Offense
                  </th>
                  <th className="text-right px-4 py-2 text-xs uppercase tracking-wider text-white/50">
                    STL
                  </th>
                  <th className="text-right px-4 py-2 text-xs uppercase tracking-wider text-white/50">
                    Wallet (₨)
                  </th>
                  <th className="text-right px-4 py-2 text-xs uppercase tracking-wider text-white/50">
                    Suspension
                  </th>
                  <th className="text-left px-4 py-2 text-xs uppercase tracking-wider text-white/50">
                    Note
                  </th>
                </tr>
              </thead>
              <tbody>
                {SLASHING_MATRIX.map((row, i) => (
                  <tr key={i} className="border-t border-white/5">
                    <td className="px-4 py-2 text-white/90">{row.offense}</td>
                    <td className="px-4 py-2 text-right">
                      <span
                        className={
                          row.stlImpact <= -3 ? 'text-red-400' : row.stlImpact < 0 ? 'text-amber-400' : 'text-white/50'
                        }
                      >
                        {row.stlImpact === 0 ? '—' : row.stlImpact}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-right">
                      <span className={row.walletImpact < 0 ? 'text-amber-400' : 'text-white/50'}>
                        {row.walletImpact === 0 ? '—' : row.walletImpact.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-right">
                      <span className={row.suspension > 7 ? 'text-red-400' : row.suspension > 0 ? 'text-amber-400' : 'text-white/50'}>
                        {row.suspension === 0 ? '—' : row.suspension >= 9999 ? 'Permanent' : `${row.suspension}d`}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-xs text-white/60">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-5 py-3 border-t border-white/10 text-[11px] text-white/50">
              All slashing actions require L4 supervisor approval · L7 actions need EAB convene.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Reusable KPI tile
// ─────────────────────────────────────────────────────────────────────────────

function Kpi({
  label,
  value,
  accent,
}: {
  label: string;
  value: string | number;
  accent: 'emerald' | 'amber' | 'red' | 'purple' | 'blue';
}) {
  const colors: Record<string, string> = {
    emerald: 'text-emerald-300',
    amber: 'text-amber-300',
    red: 'text-red-300',
    purple: 'text-purple-300',
    blue: 'text-blue-300',
  };
  return (
    <div className="rounded-lg border border-white/10 bg-[#13162A] px-3 py-2">
      <div className="text-[10px] uppercase tracking-wider text-white/50">{label}</div>
      <div className={`text-lg font-semibold mt-0.5 ${colors[accent]}`}>{value}</div>
    </div>
  );
}
