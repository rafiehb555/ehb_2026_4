/**
 * Power-User Portal — /power
 *
 * Phase 3 deliverable. L10-only premium portal for $1000/mo subscribers.
 * Sections: bulk export · custom KB · API keys · custom prompts · entitlements.
 *
 * Spec: ehb-info/15-ui-system/POWER-USER-PORTAL.md
 */
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PublicFooter } from '@/components/ui/public-footer';

interface KbDoc { id: string; name: string; size: number; chunks: number; status: string; }
interface ApiKey { id: string; label: string; prefix: string; callsThisMonth: number; lastUsedAt: number | null; }
interface PromptT { id: string; name: string; module: string; uses: number; }

const DEMO_KB: KbDoc[] = [
  { id: 'kb-001', name: 'Internal product catalog 2026.pdf', size: 4_200_000, chunks: 124, status: 'indexed' },
  { id: 'kb-002', name: 'Customer service playbook.docx',     size:   380_000, chunks:  42, status: 'indexed' },
  { id: 'kb-003', name: 'FBR tax updates 2026 Q1.pdf',         size: 1_800_000, chunks:  68, status: 'indexed' },
];

const DEMO_KEYS: ApiKey[] = [
  { id: 'key-001', label: 'Production CRM', prefix: 'ehb_live_xK7p…', callsThisMonth: 12_840, lastUsedAt: Date.now() - 3 * 60 * 60 * 1000 },
  { id: 'key-002', label: 'Mobile app v1',  prefix: 'ehb_live_qR9w…', callsThisMonth:  3_412, lastUsedAt: Date.now() - 5 * 60 * 1000 },
];

const DEMO_PROMPTS: PromptT[] = [
  { id: 'pr-001', name: 'Lawyer · property dispute', module: 'OLS', uses: 24 },
  { id: 'pr-002', name: 'Diabetes daily check-in',   module: 'WMS', uses: 89 },
];

function fmtBytes(b: number): string {
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`;
  return `${(b / (1024 * 1024)).toFixed(1)} MB`;
}
function fmtRelative(ts: number | null): string {
  if (!ts) return 'never';
  const d = Date.now() - ts;
  if (d < 60_000) return `${Math.floor(d / 1000)}s ago`;
  if (d < 3_600_000) return `${Math.floor(d / 60_000)}m ago`;
  if (d < 86_400_000) return `${Math.floor(d / 3_600_000)}h ago`;
  return `${Math.floor(d / 86_400_000)}d ago`;
}

export default function PowerUserPortal() {
  const [kb, setKb] = useState<KbDoc[]>(DEMO_KB);
  const [keys, setKeys] = useState<ApiKey[]>(DEMO_KEYS);
  const [prompts, setPrompts] = useState<PromptT[]>(DEMO_PROMPTS);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [newKeyLabel, setNewKeyLabel] = useState('');
  const [newPromptName, setNewPromptName] = useState('');

  const totalKbMb = kb.reduce((s, k) => s + k.size, 0) / 1_000_000;

  function handleExport(kind: 'conversations' | 'feedback' | 'profile') {
    setExportStatus(`Queued · ${kind} export · check inbox in 2 minutes`);
    setTimeout(() => setExportStatus(null), 4000);
  }
  function addKb() {
    const name = prompt('Document name (e.g. company-handbook.pdf):');
    if (!name) return;
    const id = 'kb-' + String(kb.length + 1).padStart(3, '0');
    setKb((prev) => [...prev, { id, name, size: 1_000_000, chunks: 0, status: 'indexing' }]);
    setTimeout(() => {
      setKb((prev) => prev.map((k) => (k.id === id ? { ...k, status: 'indexed', chunks: 32 } : k)));
    }, 1500);
  }
  function removeKb(id: string) {
    setKb((prev) => prev.filter((k) => k.id !== id));
  }
  function addKey() {
    if (!newKeyLabel.trim()) return;
    const id = 'key-' + String(keys.length + 1).padStart(3, '0');
    const rand = Math.random().toString(36).slice(2, 18);
    setKeys((prev) => [...prev, { id, label: newKeyLabel, prefix: `ehb_live_${rand.slice(0, 4)}…`, callsThisMonth: 0, lastUsedAt: null }]);
    alert(`Key created. Full key (shown once):\nehb_live_${rand}_DEMO_STORE_THIS_NOW`);
    setNewKeyLabel('');
  }
  function revokeKey(id: string) {
    setKeys((prev) => prev.filter((k) => k.id !== id));
  }
  function addPrompt() {
    if (!newPromptName.trim()) return;
    const id = 'pr-' + String(prompts.length + 1).padStart(3, '0');
    setPrompts((prev) => [...prev, { id, name: newPromptName, module: 'WMS', uses: 0 }]);
    setNewPromptName('');
  }

  return (
    <>
      <main className="min-h-screen" style={{ background: '#0C0E1A', color: '#E8EAF4' }}>
        <div className="mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 2xl:px-32 py-6 space-y-5">

          {/* Hero */}
          <section
            className="relative overflow-hidden rounded-2xl p-5 sm:p-6"
            style={{
              background: 'linear-gradient(135deg, #2C2E3A 0%, #5F4D7A 50%, #F0B90B 200%)',
              border: '1px solid rgba(240,185,11,0.4)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
            }}
          >
            <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(240,185,11,0.6), transparent)' }} />
            <div className="flex items-center gap-3 mb-2">
              <div
                className="flex items-center justify-center rounded-xl"
                style={{ width: 56, height: 56, background: 'linear-gradient(155deg, #F0B90B, #BA7517)', boxShadow: '0 6px 20px rgba(240,185,11,0.5)' }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#412402" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              </div>
              <div>
                <div className="inline-block text-[10px] font-medium tracking-widest mb-1 px-2 py-0.5 rounded-full" style={{ color: '#412402', background: '#F0B90B' }}>
                  POWER USER · L10 GOD MODE · $1000/mo
                </div>
                <h1 className="text-2xl sm:text-3xl font-medium text-white">Power Portal</h1>
              </div>
            </div>
            <p className="text-[13px]" style={{ color: '#E8EAF4' }}>
              Bulk export · custom KB upload · API keys · custom prompts · white-label preview · priority support · dedicated account manager.
            </p>
          </section>

          {/* Entitlements grid */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Custom KB',     value: `${kb.length}/100 docs · ${totalKbMb.toFixed(1)}/5000 MB`, icon: '📚', color: '#534AB7' },
              { label: 'API keys',      value: `${keys.length}/10 active`,                                  icon: '🔑', color: '#F0B90B' },
              { label: 'Custom prompts', value: `${prompts.length}/50 templates`,                            icon: '✍️', color: '#C44D8B' },
              { label: 'Bulk export',   value: 'Unlimited',                                                  icon: '📦', color: '#1D9E75' },
            ].map((e) => (
              <div key={e.label} className="rounded-xl p-3" style={{ background: '#13162A', border: `1px solid ${e.color}30` }}>
                <div className="flex items-center gap-2 mb-1.5">
                  <span style={{ fontSize: 16 }}>{e.icon}</span>
                  <span className="text-[10px] uppercase tracking-widest" style={{ color: '#8E92A8' }}>{e.label}</span>
                </div>
                <div className="text-[12px] font-medium text-white">{e.value}</div>
              </div>
            ))}
          </section>

          {/* Bulk Export */}
          <section className="rounded-xl p-4" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-[10px] font-medium tracking-widest" style={{ color: '#5DCAA5' }}>📦 BULK EXPORT</div>
                <h2 className="text-base font-medium text-white">Download your data</h2>
              </div>
              {exportStatus ? <span className="text-[10px]" style={{ color: '#F0B90B' }}>{exportStatus}</span> : null}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button onClick={() => handleExport('conversations')} className="rounded-lg p-3 text-left hover:-translate-y-0.5 transition" style={{ background: 'rgba(29,158,117,0.08)', border: '1px solid rgba(29,158,117,0.3)' }}>
                <div className="text-[11px] font-medium text-white">AI conversations</div>
                <div className="text-[9px]" style={{ color: '#5DCAA5' }}>~4,800 turns · CSV / JSON</div>
              </button>
              <button onClick={() => handleExport('feedback')} className="rounded-lg p-3 text-left hover:-translate-y-0.5 transition" style={{ background: 'rgba(127,119,221,0.08)', border: '1px solid rgba(127,119,221,0.3)' }}>
                <div className="text-[11px] font-medium text-white">Feedback (👍/👎)</div>
                <div className="text-[9px]" style={{ color: '#AFA9EC' }}>~240 votes · CSV</div>
              </button>
              <button onClick={() => handleExport('profile')} className="rounded-lg p-3 text-left hover:-translate-y-0.5 transition" style={{ background: 'rgba(240,185,11,0.08)', border: '1px solid rgba(240,185,11,0.3)' }}>
                <div className="text-[11px] font-medium text-white">Full profile dump</div>
                <div className="text-[9px]" style={{ color: '#F0B90B' }}>JSON · GDPR portable</div>
              </button>
            </div>
          </section>

          {/* Custom KB */}
          <section className="rounded-xl p-4" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-[10px] font-medium tracking-widest" style={{ color: '#AFA9EC' }}>📚 CUSTOM KNOWLEDGE BASE</div>
                <h2 className="text-base font-medium text-white">Train AI on your docs</h2>
              </div>
              <button onClick={addKb} className="text-[11px] font-medium px-3 py-1.5 rounded-lg" style={{ background: 'linear-gradient(135deg, #534AB7, #26215C)', color: '#fff' }}>+ Upload</button>
            </div>
            <div className="space-y-2">
              {kb.map((k) => (
                <div key={k.id} className="flex items-center gap-2.5 p-2.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <span style={{ fontSize: 18 }}>📄</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-medium text-white truncate">{k.name}</div>
                    <div className="text-[10px]" style={{ color: '#8E92A8' }}>{fmtBytes(k.size)} · {k.chunks} chunks · <span style={{ color: k.status === 'indexed' ? '#5DCAA5' : '#F0B90B' }}>{k.status}</span></div>
                  </div>
                  <button onClick={() => removeKb(k.id)} className="text-[10px] px-2 py-1 rounded" style={{ background: 'rgba(163,45,45,0.15)', color: '#F09595' }}>Remove</button>
                </div>
              ))}
            </div>
          </section>

          {/* API Keys */}
          <section className="rounded-xl p-4" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-[10px] font-medium tracking-widest" style={{ color: '#F0B90B' }}>🔑 API KEYS</div>
                <h2 className="text-base font-medium text-white">Programmatic access</h2>
              </div>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <input
                value={newKeyLabel}
                onChange={(e) => setNewKeyLabel(e.target.value)}
                placeholder="Key label (e.g. Production CRM)"
                className="flex-1 rounded-lg px-3 py-2 text-[12px] bg-transparent text-white outline-none"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}
              />
              <button onClick={addKey} className="text-[11px] font-medium px-3 py-2 rounded-lg" style={{ background: 'linear-gradient(135deg, #F0B90B, #BA7517)', color: '#412402' }}>Generate key</button>
            </div>
            <div className="space-y-2">
              {keys.map((k) => (
                <div key={k.id} className="flex items-center gap-2.5 p-2.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <span style={{ fontSize: 16 }}>🔑</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-medium text-white truncate">{k.label}</div>
                    <div className="text-[10px] font-mono" style={{ color: '#F0B90B' }}>{k.prefix}</div>
                    <div className="text-[10px]" style={{ color: '#8E92A8' }}>{k.callsThisMonth.toLocaleString()} calls this month · last used {fmtRelative(k.lastUsedAt)}</div>
                  </div>
                  <button onClick={() => revokeKey(k.id)} className="text-[10px] px-2 py-1 rounded" style={{ background: 'rgba(163,45,45,0.15)', color: '#F09595' }}>Revoke</button>
                </div>
              ))}
            </div>
          </section>

          {/* Custom prompts */}
          <section className="rounded-xl p-4" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-[10px] font-medium tracking-widest" style={{ color: '#C44D8B' }}>✍️ CUSTOM PROMPTS</div>
                <h2 className="text-base font-medium text-white">Saved prompt templates</h2>
              </div>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <input
                value={newPromptName}
                onChange={(e) => setNewPromptName(e.target.value)}
                placeholder="Prompt name (e.g. Diabetes morning check)"
                className="flex-1 rounded-lg px-3 py-2 text-[12px] bg-transparent text-white outline-none"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}
              />
              <button onClick={addPrompt} className="text-[11px] font-medium px-3 py-2 rounded-lg" style={{ background: 'linear-gradient(135deg, #C44D8B, #7A1F50)', color: '#fff' }}>+ Save</button>
            </div>
            <div className="space-y-2">
              {prompts.map((p) => (
                <div key={p.id} className="flex items-center gap-2.5 p-2.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: 'rgba(196,77,139,0.15)', color: '#ED93B1' }}>{p.module}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-medium text-white truncate">{p.name}</div>
                    <div className="text-[10px]" style={{ color: '#8E92A8' }}>{p.uses} uses</div>
                  </div>
                  <button className="text-[10px] px-2 py-1 rounded" style={{ background: 'rgba(255,255,255,0.06)', color: '#C8CADD' }}>Edit</button>
                </div>
              ))}
            </div>
          </section>

          {/* Footer cards */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Link href="/dev-ai" className="rounded-xl p-3 hover:-translate-y-0.5 transition" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-[11px] font-medium text-white">🤖 EHB Dev AI</div>
              <div className="text-[9px]" style={{ color: '#8E92A8' }}>Use your custom KB in queries</div>
            </Link>
            <Link href="/changelog" className="rounded-xl p-3 hover:-translate-y-0.5 transition" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-[11px] font-medium text-white">📋 Changelog</div>
              <div className="text-[9px]" style={{ color: '#8E92A8' }}>What we shipped, when</div>
            </Link>
            <Link href="mailto:power@ehb.ai" className="rounded-xl p-3 hover:-translate-y-0.5 transition" style={{ background: 'linear-gradient(135deg, #F0B90B, #BA7517)' }}>
              <div className="text-[11px] font-medium" style={{ color: '#412402' }}>📞 Dedicated AM</div>
              <div className="text-[9px]" style={{ color: '#412402', opacity: 0.8 }}>Email · 4hr response · L10 only</div>
            </Link>
          </section>
        </div>
      </main>
      <PublicFooter />
    </>
  );
}
