'use client';

/**
 * HomeSidebar — EHB Home page left navigation.
 * Buttons for every EHB department + service (existing/running + future),
 * grouped and fully functional (route links). Dark Glass theme.
 * Added 2026-07-03 per founder request.
 */

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { EHB_APPS, EHB_ADMIN } from '@/lib/ehb-apps';

type Item = { label: string; href: string; icon: string; note?: string; live?: boolean; external?: boolean };
type Group = { title: string; items: Item[] };

const GROUPS: Group[] = [
  {
    title: 'My EHB',
    items: [
      { label: 'EHB Home', href: '/', icon: '🏠', live: true },
      { label: 'My STL', href: '/stl', icon: '⭐', note: 'Trust score', live: true },
      { label: 'Wallet', href: '/wallet', icon: '💰', live: true },
      { label: 'KYC', href: '/kyc', icon: '🪪', live: true },
    ],
  },
  {
    title: 'Trust Departments',
    items: [
      { label: 'PSS · Identity', href: '/pss', icon: '🛡️', note: 'cap L5', live: true },
      { label: 'CRB · Skills', href: '/crb/exams', icon: '📜', note: 'cap L9', live: true },
      { label: 'DMO · Governance', href: '/dmo', icon: '🚀', note: 'cap L10', live: true },
    ],
  },
  {
    title: 'Services',
    items: [
      { label: 'GoSellr', href: '/gosellr', icon: '🛒', note: 'Marketplace', live: true },
      { label: 'AI Marketplace', href: '/ai-marketplace', icon: '🤖', note: '37 industries', live: true },
      { label: 'JPS · Jobs', href: '/jobs', icon: '💼', note: 'Professional', live: true },
      { label: 'Education', href: '/education', icon: '🎓', live: true },
      { label: 'Industries', href: '/industries', icon: '🌍', note: '38', live: true },
      { label: 'EHB Dev AI', href: '/dev-ai', icon: '✨', note: 'Hub', live: true },
    ],
  },
  {
    title: 'Earn',
    items: [
      { label: 'Franchise', href: '/franchise', icon: '🏢', note: 'Territory', live: true },
      { label: 'Affiliate', href: '/affiliate', icon: '🤝', note: 'Refer & earn', live: true },
    ],
  },
  {
    title: 'Live Apps · EHB V1',
    items: EHB_APPS.map((a) => ({ label: a.label, href: a.url, icon: a.icon, note: a.note, external: true, live: true })),
  },
  {
    title: 'More',
    items: [
      { label: 'How it works', href: '/how-it-works', icon: '❓', live: true },
      { label: 'Concepts', href: '/concepts', icon: '📖', live: true },
      { label: 'Changelog', href: '/changelog', icon: '📋', live: true },
      { label: 'Beta', href: '/beta', icon: '🧪', live: true },
    ],
  },
];

export function HomeSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');

  return (
    <aside
      className="sticky top-16 z-30 hidden h-[calc(100vh-4rem)] shrink-0 overflow-y-auto border-r border-glass lg:block"
      style={{ width: collapsed ? 68 : 236, background: '#0A0C16', transition: 'width .18s ease' }}
    >
      {/* header */}
      <div className="flex items-center justify-between px-3 py-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] text-sm font-black text-white">E</span>
            <div>
              <div className="text-[13px] font-bold leading-none text-white">EHB Home</div>
              <div className="mt-0.5 text-[9px] uppercase tracking-widest text-white/40">All departments</div>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="flex h-7 w-7 items-center justify-center rounded-md border border-glass bg-white/5 text-white/60 hover:text-white"
          aria-label="Toggle sidebar"
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? '»' : '«'}
        </button>
      </div>

      {/* Admin Panel — prominent, connects to backoffice (:4011) */}
      <div className="px-2 pb-2">
        <a
          href={EHB_ADMIN.url}
          target="_blank"
          rel="noopener noreferrer"
          title="Admin Panel · Backoffice (:4011)"
          className="flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 transition hover:-translate-y-0.5"
          style={{ background: 'linear-gradient(135deg, rgba(240,160,48,0.22), rgba(240,160,48,0.06))', border: '1px solid rgba(240,160,48,0.5)' }}
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-sm" style={{ background: 'rgba(240,160,48,0.25)' }}>🛠️</span>
          {!collapsed && (
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12.5px] font-bold text-amber">Admin Panel</span>
              <span className="block truncate text-[9.5px] text-white/40">Backoffice · :4011</span>
            </span>
          )}
          {!collapsed && <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: '#F0A030', boxShadow: '0 0 6px #F0A030' }} />}
        </a>
      </div>

      <nav className="px-2 pb-8">
        {GROUPS.map((g) => (
          <div key={g.title} className="mb-3">
            {!collapsed && (
              <div className="px-2 py-1 text-[9px] font-semibold uppercase tracking-widest text-white/30">{g.title}</div>
            )}
            <div className="space-y-0.5">
              {g.items.map((it) => {
                const active = isActive(it.href) && !it.external;
                const cls = 'group flex items-center gap-2.5 rounded-lg px-2.5 py-2 transition';
                const sty = {
                  background: active ? 'linear-gradient(90deg, rgba(123,110,246,0.22), rgba(43,191,160,0.10))' : 'transparent',
                  border: active ? '1px solid rgba(123,110,246,0.4)' : '1px solid transparent',
                };
                const inner = (
                  <>
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-sm"
                      style={{ background: active ? 'rgba(123,110,246,0.25)' : 'rgba(255,255,255,0.05)' }}
                    >
                      {it.icon}
                    </span>
                    {!collapsed && (
                      <span className="min-w-0 flex-1">
                        <span className={`block truncate text-[12.5px] font-semibold ${active ? 'text-white' : 'text-white/75 group-hover:text-white'}`}>
                          {it.label}
                        </span>
                        {it.note && <span className="block truncate text-[9.5px] text-white/40">{it.note}</span>}
                      </span>
                    )}
                    {!collapsed && it.live && (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: it.external ? '#F0A030' : '#2BBFA0', boxShadow: `0 0 6px ${it.external ? '#F0A030' : '#2BBFA0'}` }} />
                    )}
                  </>
                );
                return it.external ? (
                  <a key={it.href} href={it.href} target="_blank" rel="noopener noreferrer" title={`${it.label} (opens running app)`} className={cls} style={sty}>
                    {inner}
                  </a>
                ) : (
                  <Link key={it.href} href={it.href} title={it.label} className={cls} style={sty}>
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
