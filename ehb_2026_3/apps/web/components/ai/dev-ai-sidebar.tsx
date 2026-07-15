/**
 * EHB Dev AI — Left Sidebar
 *
 * All EHB Dev AI options: current plan + progress · active modes · 6 modules
 * · settings · usage stats · account.
 *
 * Sticky on lg+, drawer on mobile.
 *
 * Spec: ehb-info/10-ai-system/PRODUCTION-BLUEPRINT.md
 */
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useDevAiPanel } from './dev-ai-panel-context';

const MODULES = [
  { code: 'EDU', label: 'Education AI', color: '#7B6EF6', href: '/education', flagship: true },
  { code: 'WMS', label: 'Health AI', color: '#A32D2D', href: '/industries/wms' },
  { code: 'OLS', label: 'Lawyer', color: '#534AB7', href: '/industries/ols' },
  { code: 'HPS', label: 'Tutor', color: '#1D9E75', href: '/education' },
  { code: 'JPS', label: 'Resume', color: '#185FA5', href: '/jps' },
  { code: 'GSM', label: 'Business', color: '#F0B90B', href: '/gosellr' },
  { code: 'FRX', label: 'Franchise', color: '#C44D8B', href: '/franchise' },
];

interface SettingToggleProps {
  label: string;
  desc?: string;
  icon: string;
  value: boolean;
  onChange: (v: boolean) => void;
}

function SettingToggle({ label, desc, icon, value, onChange }: SettingToggleProps) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition hover:bg-white/5 text-left"
    >
      <span className="text-[14px] flex-shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="text-[11px] font-medium text-white truncate">{label}</div>
        {desc ? (
          <div className="text-[9px] truncate" style={{ color: '#8E92A8' }}>
            {desc}
          </div>
        ) : null}
      </div>
      <div
        className="flex-shrink-0 rounded-full p-0.5 transition"
        style={{
          width: 28,
          height: 16,
          background: value ? 'linear-gradient(135deg, #1D9E75, #0F6E56)' : 'rgba(255,255,255,0.1)',
        }}
      >
        <div
          className="rounded-full bg-white transition-transform"
          style={{
            width: 12,
            height: 12,
            transform: value ? 'translateX(12px)' : 'translateX(0)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
          }}
        />
      </div>
    </button>
  );
}

interface SidebarBodyProps {
  onItemClick?: () => void;
}

function SidebarBody({ onItemClick }: SidebarBodyProps) {
  const panel = useDevAiPanel();
  // Settings state (in-memory; would persist to user prefs in prod)
  const [voice, setVoice] = useState(true);
  const [memory, setMemory] = useState(true);
  const [halal, setHalal] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const aiModeActive = panel.mode === 'full';

  // Demo usage values
  const dailyUsed = 1;
  const dailyLimit = 3;
  const dailyPct = (dailyUsed / dailyLimit) * 100;
  const memoryDaysUsed = 8;
  const memoryDaysTotal = 30;
  const memPct = (memoryDaysUsed / memoryDaysTotal) * 100;

  return (
    <div className="flex flex-col h-full overflow-y-auto" onClick={onItemClick}>
      {/* ============== HEADER ============== */}
      <div className="flex items-center gap-2 px-3 py-3 flex-shrink-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div
          className="flex items-center justify-center rounded-lg flex-shrink-0"
          style={{
            width: 32,
            height: 32,
            background: 'linear-gradient(155deg, #F0B90B, #BA7517)',
            boxShadow: '0 2px 8px rgba(240,185,11,0.4)',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#412402" strokeWidth="2">
            <rect x="3" y="6" width="18" height="14" rx="3" />
            <circle cx="9" cy="13" r="1.5" fill="#412402" />
            <circle cx="15" cy="13" r="1.5" fill="#412402" />
            <path d="M12 6V3" />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="text-[13px] font-medium text-white truncate">EHB Dev AI</div>
          <div className="text-[9px]" style={{ color: '#F0B90B' }}>
            Online · 6 modules
          </div>
        </div>
      </div>

      {/* ============== AI MODE TOGGLE ============== */}
      <div className="px-3 pt-3">
        <button
          onClick={() => (aiModeActive ? panel.close() : panel.open())}
          className="w-full flex items-center gap-2 rounded-xl p-3 transition hover:-translate-y-0.5"
          style={{
            background: aiModeActive
              ? 'linear-gradient(135deg, #F0B90B, #BA7517)'
              : 'linear-gradient(135deg, rgba(240,185,11,0.12), rgba(186,117,23,0.08))',
            border: `1px solid ${aiModeActive ? '#F0B90B' : 'rgba(240,185,11,0.4)'}`,
            boxShadow: aiModeActive ? '0 6px 18px rgba(240,185,11,0.4)' : '0 3px 10px rgba(240,185,11,0.15)',
          }}
        >
          <div
            className="flex items-center justify-center rounded-lg flex-shrink-0"
            style={{
              width: 32,
              height: 32,
              background: aiModeActive ? 'rgba(0,0,0,0.2)' : 'linear-gradient(155deg, #F0B90B, #BA7517)',
            }}
          >
            {aiModeActive ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#412402" strokeWidth="2.5">
                <path d="M9 5h6m-6 0a3 3 0 1 0-3 3v8a3 3 0 1 0 3 3" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#412402" strokeWidth="2">
                <rect x="3" y="6" width="18" height="14" rx="3" />
                <circle cx="9" cy="13" r="1.5" fill="#412402" />
                <circle cx="15" cy="13" r="1.5" fill="#412402" />
              </svg>
            )}
          </div>
          <div className="flex-1 text-left min-w-0">
            <div className="text-[12px] font-semibold" style={{ color: aiModeActive ? '#412402' : '#fff' }}>
              {aiModeActive ? 'AI Mode · Active' : 'Talk to EHB Dev AI'}
            </div>
            <div className="text-[9px] truncate" style={{ color: aiModeActive ? 'rgba(65,36,2,0.75)' : '#8E92A8' }}>
              {aiModeActive ? 'Right panel · click to close' : 'Voice + text · right panel'}
            </div>
          </div>
          {/* Toggle dot */}
          <div
            className="rounded-full p-0.5 flex-shrink-0"
            style={{
              width: 32,
              height: 18,
              background: aiModeActive ? 'rgba(65,36,2,0.3)' : 'rgba(255,255,255,0.1)',
            }}
          >
            <div
              className="rounded-full transition-transform"
              style={{
                width: 14,
                height: 14,
                background: aiModeActive ? '#412402' : 'rgba(255,255,255,0.6)',
                transform: aiModeActive ? 'translateX(14px)' : 'translateX(0)',
                boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
              }}
            />
          </div>
        </button>
        <div className="text-[9px] mt-1.5 px-1" style={{ color: '#8E92A8' }}>
          {aiModeActive
            ? '✨ AI panel khula hai · neeche scroll karo conversation ke liye'
            : 'Click to open AI · sidebar ke saath bhi kaam kar sakte ho'}
        </div>
      </div>

      {/* ============== CURRENT PLAN CARD ============== */}
      <div className="px-3 pt-3 pb-2">
        <div className="text-[9px] font-medium tracking-widest mb-2" style={{ color: '#8E92A8' }}>
          MY PLAN
        </div>
        <div
          className="rounded-xl p-3"
          style={{
            background: 'linear-gradient(135deg, rgba(92,96,114,0.25), rgba(44,46,58,0.25))',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center justify-center rounded-md text-[10px] font-bold"
                style={{
                  width: 26,
                  height: 20,
                  background: 'linear-gradient(135deg, #5C6072, #2C2E3A)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}
              >
                L0
              </span>
              <div>
                <div className="text-[12px] font-medium text-white">Free</div>
                <div className="text-[9px]" style={{ color: '#8E92A8' }}>
                  $0/mo
                </div>
              </div>
            </div>
            <span className="text-[8px] px-1.5 py-0.5 rounded-full font-medium" style={{ background: 'rgba(29,158,117,0.2)', color: '#5DCAA5' }}>
              ✓ Active
            </span>
          </div>

          {/* Daily quota progress bar */}
          <div className="mb-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px]" style={{ color: '#C8CADD' }}>
                Today&apos;s questions
              </span>
              <span className="text-[10px] font-medium tabular-nums text-white">
                {dailyUsed}/{dailyLimit}
              </span>
            </div>
            <div className="rounded-full overflow-hidden" style={{ height: 5, background: 'rgba(255,255,255,0.06)' }}>
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${dailyPct}%`,
                  background: dailyPct >= 90 ? 'linear-gradient(90deg, #F0B90B, #A32D2D)' : 'linear-gradient(90deg, #1D9E75, #5DCAA5)',
                  boxShadow: '0 0 8px rgba(29,158,117,0.4)',
                }}
              />
            </div>
            <div className="text-[9px] mt-1" style={{ color: '#8E92A8' }}>
              Resets in 8h 24m
            </div>
          </div>

          {/* Memory progress bar */}
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px]" style={{ color: '#C8CADD' }}>
                Memory retention
              </span>
              <span className="text-[10px] font-medium tabular-nums text-white">
                {memoryDaysUsed}/{memoryDaysTotal}d
              </span>
            </div>
            <div className="rounded-full overflow-hidden" style={{ height: 5, background: 'rgba(255,255,255,0.06)' }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${memPct}%`,
                  background: 'linear-gradient(90deg, #534AB7, #7F77DD)',
                }}
              />
            </div>
          </div>

          <Link
            href="/ai-subscription"
            className="block w-full text-center rounded-lg py-1.5 text-[11px] font-medium transition hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #F0B90B, #BA7517)',
              color: '#412402',
              boxShadow: '0 3px 10px rgba(240,185,11,0.35)',
            }}
          >
            Upgrade to L1 — $10/mo
          </Link>
        </div>
      </div>

      {/* ============== ACTIVE MODES ============== */}
      <div className="px-3 py-3" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="text-[9px] font-medium tracking-widest mb-2" style={{ color: '#8E92A8' }}>
          ACTIVE MODES
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg" style={{ background: 'rgba(29,158,117,0.08)', border: '1px solid rgba(29,158,117,0.2)' }}>
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ background: '#5DCAA5' }} />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#5DCAA5' }} />
            </span>
            <span className="text-[11px] flex-1 text-white">Assistant</span>
            <span className="text-[9px]" style={{ color: '#5DCAA5' }}>L0+</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg" style={{ background: 'rgba(127,119,221,0.08)', border: '1px solid rgba(127,119,221,0.2)' }}>
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ background: '#AFA9EC' }} />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#AFA9EC' }} />
            </span>
            <span className="text-[11px] flex-1 text-white">Agent</span>
            <span className="text-[9px]" style={{ color: '#AFA9EC' }}>L7+</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg opacity-50" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#F0B90B" strokeWidth="2.5">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <span className="text-[11px] flex-1" style={{ color: '#C8CADD' }}>Robot</span>
            <span className="text-[9px]" style={{ color: '#F0B90B' }}>L9+</span>
          </div>
        </div>
      </div>

      {/* ============== 6 MODULES ============== */}
      <div className="px-3 py-3" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="text-[9px] font-medium tracking-widest mb-2" style={{ color: '#8E92A8' }}>
          MODULES
        </div>
        <div className="space-y-0.5">
          {MODULES.map((m) => (
            <Link
              key={m.code}
              href={m.href}
              className={`flex items-center gap-2 px-2 py-1.5 rounded-lg transition ${
                (m as any).flagship
                  ? 'bg-gradient-to-r from-[#7B6EF6]/20 via-[#7B6EF6]/8 to-transparent ring-1 ring-[#7B6EF6]/30 hover:from-[#7B6EF6]/30'
                  : 'hover:bg-white/5'
              }`}
            >
              <span
                className="flex items-center justify-center rounded font-bold text-[8px]"
                style={{
                  width: 22,
                  height: 18,
                  background: `${m.color}25`,
                  color: m.color,
                  border: `1px solid ${m.color}40`,
                }}
              >
                {m.code}
              </span>
              <span className="text-[11px] flex-1 text-white">{m.label}</span>
              {(m as any).flagship ? (
                <span className="rounded-chip bg-[#F0B90B]/20 px-1.5 py-0.5 text-[8px] font-bold text-[#F0B90B] border border-[#F0B90B]/40">
                  NEW
                </span>
              ) : null}
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

      {/* ============== SETTINGS ============== */}
      <div className="px-3 py-3" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="text-[9px] font-medium tracking-widest mb-2" style={{ color: '#8E92A8' }}>
          SETTINGS
        </div>
        <div className="space-y-0.5">
          <SettingToggle icon="🎤" label="Voice in/out" desc="Web Speech API" value={voice} onChange={setVoice} />
          <SettingToggle icon="🧠" label="Memory" desc="Remember chats 30d" value={memory} onChange={setMemory} />
          <SettingToggle icon="☪" label="Halal filter" desc="PK/SA content rules" value={halal} onChange={setHalal} />
          <SettingToggle icon="🔔" label="Notifications" desc="Browser + email" value={notifications} onChange={setNotifications} />
          <SettingToggle icon="🌙" label="Dark mode" desc="Premium dark theme" value={darkMode} onChange={setDarkMode} />

          <button className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition hover:bg-white/5 text-left">
            <span className="text-[14px]">🌐</span>
            <div className="flex-1">
              <div className="text-[11px] font-medium text-white">Language</div>
              <div className="text-[9px]" style={{ color: '#8E92A8' }}>
                English + Roman Urdu
              </div>
            </div>
            <span className="text-[9px] px-1.5 py-0.5 rounded font-medium" style={{ background: 'rgba(240,185,11,0.15)', color: '#F0B90B' }}>
              EN
            </span>
          </button>
        </div>
      </div>

      {/* ============== USAGE STATS ============== */}
      <div className="px-3 py-3" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="text-[9px] font-medium tracking-widest mb-2" style={{ color: '#8E92A8' }}>
          THIS WEEK
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg p-2" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-[16px] font-medium text-white tabular-nums">15</div>
            <div className="text-[9px]" style={{ color: '#8E92A8' }}>Questions asked</div>
          </div>
          <div className="rounded-lg p-2" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-[16px] font-medium text-white tabular-nums">3</div>
            <div className="text-[9px]" style={{ color: '#8E92A8' }}>Modules used</div>
          </div>
          <div className="rounded-lg p-2" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-[14px] font-medium text-white tabular-nums">2h 14m</div>
            <div className="text-[9px]" style={{ color: '#8E92A8' }}>Time saved</div>
          </div>
          <div className="rounded-lg p-2" style={{ background: 'rgba(240,185,11,0.06)', border: '1px solid rgba(240,185,11,0.2)' }}>
            <div className="text-[16px] font-medium tabular-nums" style={{ color: '#F0B90B' }}>87%</div>
            <div className="text-[9px]" style={{ color: '#8E92A8' }}>Satisfaction 👍</div>
          </div>
        </div>
      </div>

      {/* ============== ACCOUNT ============== */}
      <div className="px-3 py-3" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="text-[9px] font-medium tracking-widest mb-2" style={{ color: '#8E92A8' }}>
          ACCOUNT
        </div>
        <div className="space-y-0.5">
          <Link href="/profile" className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/5">
            <span>👤</span><span className="text-[11px] text-white">Profile</span>
          </Link>
          <Link href="/wallet" className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/5">
            <span>💳</span><span className="text-[11px] text-white">Billing &amp; wallet</span>
          </Link>
          <Link href="/concepts" className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/5">
            <span>📖</span><span className="text-[11px] text-white">Help &amp; docs</span>
          </Link>
          <Link href="/admin/ai-quality" className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/5">
            <span>📊</span><span className="text-[11px] text-white">AI quality</span>
          </Link>
          <Link href="/concepts" className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/5">
            <span>⚖</span><span className="text-[11px] text-white">Privacy &amp; safety</span>
          </Link>
          <button className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/5" style={{ color: '#F09595' }}>
            <span>🚪</span><span className="text-[11px]">Logout</span>
          </button>
        </div>
      </div>

      {/* Footer brand */}
      <div className="mt-auto px-3 py-3 flex-shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="text-[9px] text-center" style={{ color: '#5C6080' }}>
          EHB Dev AI v2.0 · L0–L10
        </div>
      </div>
    </div>
  );
}

export function DevAiSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle button (appears on small screens) */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed bottom-20 left-4 z-40 flex items-center gap-1.5 rounded-full px-3 py-2"
        style={{
          background: 'rgba(0,0,0,0.7)',
          border: '1px solid rgba(240,185,11,0.4)',
          backdropFilter: 'blur(8px)',
        }}
        aria-label="Open EHB Dev AI menu"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F0B90B" strokeWidth="2.5">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
        <span className="text-[10px] font-medium text-white">Menu</span>
      </button>

      {/* Mobile drawer overlay */}
      {mobileOpen ? (
        <div
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 z-40"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(2px)' }}
        />
      ) : null}

      {/* Sidebar — sticky on lg+, drawer on mobile */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-auto h-screen lg:h-[calc(100vh-60px)] w-[280px] lg:w-64 xl:w-72 transition-transform lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        style={{
          background: '#0C0E1A',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <SidebarBody onItemClick={() => setMobileOpen(false)} />
      </aside>
    </>
  );
}
