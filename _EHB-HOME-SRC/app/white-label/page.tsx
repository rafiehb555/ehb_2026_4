/**
 * White-label Admin — /white-label
 *
 * Phase 5 final. Founder-only dashboard to onboard + manage white-label tenants.
 * Each tenant gets a subdomain (acme.ehb.ai), branding, API key, quota.
 *
 * Spec: ehb-info/15-ui-system/WHITE-LABEL-SDK.md
 */
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PublicFooter } from '@/components/ui/public-footer';

interface Tenant {
  id: string;
  name: string;
  subdomain: string;
  status: 'active' | 'suspended' | 'paused';
  plan: 'professional' | 'enterprise';
  contractValueUsd: number;
  todayCalls: number;
  modules: string[];
  branding: {
    primaryColor: string;
    accentColor: string;
    logoUrl?: string;
  };
}

const DEMO_TENANTS: Tenant[] = [
  {
    id: 'tenant_acme', name: 'Acme Healthcare', subdomain: 'acme',
    status: 'active', plan: 'enterprise',
    contractValueUsd: 50_000, todayCalls: 412,
    modules: ['wms', 'ols', 'jps'],
    branding: { primaryColor: '#0066CC', accentColor: '#F0B90B' },
  },
  {
    id: 'tenant_lahorebar', name: 'Lahore Bar Council', subdomain: 'lahorebar',
    status: 'active', plan: 'professional',
    contractValueUsd: 12_000, todayCalls: 89,
    modules: ['ols'],
    branding: { primaryColor: '#1A4D2E', accentColor: '#F0B90B' },
  },
  {
    id: 'tenant_dxbschools', name: 'DXB Schools Network', subdomain: 'dxbschools',
    status: 'paused', plan: 'enterprise',
    contractValueUsd: 35_000, todayCalls: 0,
    modules: ['hps', 'jps'],
    branding: { primaryColor: '#7B6EF6', accentColor: '#F0B90B' },
  },
];

const PLAN_FEATURES: Record<string, { price: string; quota: string; modules: string }> = {
  professional: { price: '$500–$2K /mo', quota: '1,000 AI calls/day · $200/mo cap',  modules: '1–3 modules' },
  enterprise:   { price: '$5K–$50K /mo', quota: '10,000 AI calls/day · $5K/mo cap', modules: 'All 6 modules + custom KB' },
};

function StatusPill({ s }: { s: string }) {
  const c = s === 'active' ? { bg: 'rgba(29,158,117,0.18)', fg: '#5DCAA5' }
         : s === 'paused'  ? { bg: 'rgba(240,185,11,0.18)', fg: '#F0B90B' }
         :                   { bg: 'rgba(163,45,45,0.18)',  fg: '#F09595' };
  return <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-full" style={{ background: c.bg, color: c.fg }}>{s}</span>;
}

export default function WhiteLabelAdmin() {
  const [tenants, setTenants] = useState<Tenant[]>(DEMO_TENANTS);
  const [showOnboard, setShowOnboard] = useState(false);
  const [form, setForm] = useState({ name: '', subdomain: '', plan: 'professional' as const, contractValueUsd: '0' });
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);

  const totalMRR = tenants.reduce((s, t) => s + t.contractValueUsd, 0) / 12;
  const activeCount = tenants.filter((t) => t.status === 'active').length;

  function onboard() {
    if (!form.name || !form.subdomain) return alert('Name + subdomain required');
    const id = 'tenant_' + form.subdomain;
    const rand = Math.random().toString(36).slice(2, 14);
    const apiKey = `wl_${form.subdomain}_${rand}_PROD`;
    setTenants((prev) => [...prev, {
      id, name: form.name, subdomain: form.subdomain,
      status: 'active', plan: form.plan,
      contractValueUsd: Number(form.contractValueUsd) || 0,
      todayCalls: 0,
      modules: form.plan === 'enterprise' ? ['wms', 'ols', 'hps', 'jps', 'gsm', 'frx'] : ['wms'],
      branding: { primaryColor: '#7B6EF6', accentColor: '#F0B90B' },
    }]);
    setGeneratedKey(apiKey);
    setForm({ name: '', subdomain: '', plan: 'professional', contractValueUsd: '0' });
    setShowOnboard(false);
  }

  return (
    <>
      <main className="min-h-screen" style={{ background: '#0C0E1A', color: '#E8EAF4' }}>
        <div className="mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 2xl:px-32 py-6 space-y-5">

          {/* Hero */}
          <section
            className="relative overflow-hidden rounded-2xl p-5 sm:p-6"
            style={{
              background: 'linear-gradient(135deg, #2C2E3A 0%, #534AB7 50%, #C44D8B 100%)',
              border: '1px solid rgba(127,119,221,0.4)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
            }}
          >
            <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }} />
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <div className="inline-block text-[10px] font-medium tracking-widest mb-2 px-2 py-0.5 rounded-full" style={{ color: '#412402', background: '#F0B90B' }}>
                  WHITE-LABEL SDK · ENTERPRISE
                </div>
                <h1 className="text-2xl sm:text-3xl font-medium text-white mb-1">Tenant manager</h1>
                <p className="text-[13px]" style={{ color: '#C8CADD' }}>
                  {activeCount} active tenants · {tenants.length} total · ${totalMRR.toLocaleString()}/mo MRR
                </p>
              </div>
              <button onClick={() => setShowOnboard(!showOnboard)} className="px-4 py-2.5 rounded-lg text-[12px] font-medium" style={{ background: 'linear-gradient(135deg, #F0B90B, #BA7517)', color: '#412402' }}>
                {showOnboard ? '× Cancel' : '+ Onboard tenant'}
              </button>
            </div>
          </section>

          {/* KPI cards */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Active tenants', value: String(activeCount), color: '#5DCAA5' },
              { label: 'MRR (white-label)', value: `$${(totalMRR / 1000).toFixed(1)}K`, color: '#F0B90B' },
              { label: 'Today AI calls',  value: String(tenants.reduce((s, t) => s + t.todayCalls, 0)), color: '#AFA9EC' },
              { label: 'Avg contract',    value: `$${((totalMRR * 12) / tenants.length / 1000).toFixed(0)}K`, color: '#F09595' },
            ].map((k) => (
              <div key={k.label} className="rounded-xl p-3" style={{ background: '#13162A', border: `1px solid ${k.color}30` }}>
                <div className="text-[9px] uppercase tracking-widest" style={{ color: '#8E92A8' }}>{k.label}</div>
                <div className="text-[20px] font-medium tabular-nums" style={{ color: k.color }}>{k.value}</div>
              </div>
            ))}
          </section>

          {/* Onboard form */}
          {showOnboard ? (
            <section className="rounded-xl p-4" style={{ background: '#13162A', border: '1px solid rgba(127,119,221,0.4)' }}>
              <h2 className="text-base font-medium text-white mb-3">Onboard new tenant</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Tenant name (e.g. Acme Healthcare)"
                  className="rounded-lg px-3 py-2.5 text-[12px] bg-transparent text-white outline-none"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                />
                <input
                  value={form.subdomain}
                  onChange={(e) => setForm({ ...form, subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '') })}
                  placeholder="subdomain (will be {sub}.ehb.ai)"
                  className="rounded-lg px-3 py-2.5 text-[12px] bg-transparent text-white outline-none"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                />
                <select
                  value={form.plan}
                  onChange={(e) => setForm({ ...form, plan: e.target.value as 'professional' | 'enterprise' })}
                  className="rounded-lg px-3 py-2.5 text-[12px] bg-transparent text-white outline-none"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <option value="professional" style={{ background: '#13162A' }}>Professional ($500–$2K/mo)</option>
                  <option value="enterprise"  style={{ background: '#13162A' }}>Enterprise ($5K–$50K/mo)</option>
                </select>
                <input
                  value={form.contractValueUsd}
                  onChange={(e) => setForm({ ...form, contractValueUsd: e.target.value })}
                  placeholder="Annual contract USD"
                  type="number"
                  className="rounded-lg px-3 py-2.5 text-[12px] bg-transparent text-white outline-none"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                />
              </div>
              <div className="flex items-center gap-2 mt-3">
                <button onClick={onboard} className="px-4 py-2 rounded-lg text-[12px] font-medium" style={{ background: 'linear-gradient(135deg, #1D9E75, #0F6E56)', color: '#fff' }}>
                  ✓ Create tenant + generate API key
                </button>
                <button onClick={() => setShowOnboard(false)} className="px-4 py-2 rounded-lg text-[12px]" style={{ background: 'rgba(255,255,255,0.06)', color: '#C8CADD' }}>
                  Cancel
                </button>
              </div>
            </section>
          ) : null}

          {/* Generated key callout */}
          {generatedKey ? (
            <section className="rounded-xl p-4" style={{ background: 'rgba(240,185,11,0.08)', border: '2px solid rgba(240,185,11,0.5)' }}>
              <div className="flex items-center gap-2 mb-2">
                <span style={{ fontSize: 18 }}>🔑</span>
                <h3 className="text-[14px] font-medium" style={{ color: '#F0B90B' }}>Tenant API key — copy now, won't show again</h3>
              </div>
              <code className="block rounded-lg p-3 text-[11px] font-mono break-all" style={{ background: '#0C0E1A', color: '#5DCAA5', border: '1px solid rgba(29,158,117,0.3)' }}>
                {generatedKey}
              </code>
              <button onClick={() => { navigator.clipboard?.writeText(generatedKey); alert('Copied'); }} className="mt-2 text-[11px] px-3 py-1.5 rounded" style={{ background: 'rgba(255,255,255,0.06)', color: '#C8CADD' }}>
                Copy to clipboard
              </button>
              <button onClick={() => setGeneratedKey(null)} className="mt-2 ml-2 text-[11px] px-3 py-1.5 rounded" style={{ background: 'rgba(163,45,45,0.15)', color: '#F09595' }}>
                I've stored it
              </button>
            </section>
          ) : null}

          {/* Plans reference */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Object.entries(PLAN_FEATURES).map(([plan, feat]) => (
              <div key={plan} className="rounded-xl p-3" style={{ background: '#13162A', border: `1px solid ${plan === 'enterprise' ? 'rgba(240,185,11,0.4)' : 'rgba(127,119,221,0.3)'}` }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-medium text-white capitalize">{plan}</span>
                  <span className="text-[11px]" style={{ color: plan === 'enterprise' ? '#F0B90B' : '#AFA9EC' }}>{feat.price}</span>
                </div>
                <div className="text-[10px]" style={{ color: '#C8CADD' }}>{feat.quota}</div>
                <div className="text-[10px] mt-0.5" style={{ color: '#8E92A8' }}>{feat.modules}</div>
              </div>
            ))}
          </section>

          {/* Tenants table */}
          <section>
            <h2 className="text-base font-medium text-white mb-3">Tenants</h2>
            <div className="rounded-xl overflow-hidden" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <table className="w-full text-[11px]">
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.03)', color: '#8E92A8' }}>
                    <th className="text-left p-2.5 text-[9px] tracking-widest font-medium">TENANT</th>
                    <th className="text-left p-2.5 text-[9px] tracking-widest font-medium">SUBDOMAIN</th>
                    <th className="text-left p-2.5 text-[9px] tracking-widest font-medium">PLAN</th>
                    <th className="text-left p-2.5 text-[9px] tracking-widest font-medium">STATUS</th>
                    <th className="text-right p-2.5 text-[9px] tracking-widest font-medium">CONTRACT</th>
                    <th className="text-right p-2.5 text-[9px] tracking-widest font-medium">TODAY</th>
                    <th className="text-left p-2.5 text-[9px] tracking-widest font-medium">MODULES</th>
                    <th className="text-left p-2.5 text-[9px] tracking-widest font-medium">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {tenants.map((t, i) => (
                    <tr key={t.id} style={{ borderTop: i > 0 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                      <td className="p-2.5">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded" style={{ background: t.branding.primaryColor }} />
                          <span className="font-medium text-white">{t.name}</span>
                        </div>
                      </td>
                      <td className="p-2.5 font-mono text-[10px]" style={{ color: '#AFA9EC' }}>{t.subdomain}.ehb.ai</td>
                      <td className="p-2.5 capitalize" style={{ color: '#C8CADD' }}>{t.plan}</td>
                      <td className="p-2.5"><StatusPill s={t.status} /></td>
                      <td className="p-2.5 text-right tabular-nums" style={{ color: '#F0B90B' }}>${t.contractValueUsd.toLocaleString()}/yr</td>
                      <td className="p-2.5 text-right tabular-nums text-white">{t.todayCalls}</td>
                      <td className="p-2.5">
                        <div className="flex gap-0.5">
                          {t.modules.map((m) => (
                            <span key={m} className="text-[8px] font-bold px-1 py-0.5 rounded" style={{ background: 'rgba(127,119,221,0.15)', color: '#AFA9EC' }}>{m.toUpperCase()}</span>
                          ))}
                        </div>
                      </td>
                      <td className="p-2.5">
                        <button className="text-[9px] px-2 py-1 rounded" style={{ background: 'rgba(255,255,255,0.06)', color: '#C8CADD' }}>Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Quick links */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Link href="/founder" className="rounded-xl p-3" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-[11px] font-medium text-white">👑 Founder Panel</div>
              <div className="text-[9px]" style={{ color: '#8E92A8' }}>Main dashboard</div>
            </Link>
            <Link href="/changelog" className="rounded-xl p-3" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-[11px] font-medium text-white">📋 Changelog</div>
              <div className="text-[9px]" style={{ color: '#8E92A8' }}>What we shipped</div>
            </Link>
            <Link href="/growth" className="rounded-xl p-3" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-[11px] font-medium text-white">📈 Growth</div>
              <div className="text-[9px]" style={{ color: '#8E92A8' }}>Campaigns + A/B</div>
            </Link>
          </section>
        </div>
      </main>
      <PublicFooter />
    </>
  );
}
