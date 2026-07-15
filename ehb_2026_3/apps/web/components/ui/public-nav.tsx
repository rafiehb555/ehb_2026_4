'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useI18n, LangToggle } from '@/lib/i18n-context';
import { IndustrySelector } from './industry-selector';
import { EHB_ADMIN } from '@/lib/ehb-apps';

export function PublicNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sopen, setSopen] = useState(false);
  const { t } = useI18n();

  // Global search index — departments + services + pages
  const SEARCH_INDEX = [
    { label: 'EHB Home', href: '/', icon: '🏠', kw: 'home dashboard' },
    { label: 'My STL', href: '/stl', icon: '⭐', kw: 'trust score level ladder' },
    { label: 'PSS · Identity', href: '/pss', icon: '🛡️', kw: 'kyc identity verification proof security' },
    { label: 'CRB · Skills', href: '/crb/exams', icon: '📜', kw: 'exam certificate credential refill background' },
    { label: 'DMO · Governance', href: '/dmo', icon: '🚀', kw: 'admin governance complaints dispute' },
    { label: 'GoSellr', href: '/gosellr', icon: '🛒', kw: 'marketplace shop products ecommerce seller' },
    { label: 'AI Marketplace', href: '/ai-marketplace', icon: '🤖', kw: 'ai services industries doctor lawyer tutor' },
    { label: 'JPS · Jobs', href: '/jobs', icon: '💼', kw: 'jobs professional skills freelance hiring career' },
    { label: 'Education', href: '/education', icon: '🎓', kw: 'learn courses university hps' },
    { label: 'Industries', href: '/industries', icon: '🌍', kw: 'sectors verticals health legal finance' },
    { label: 'Franchise', href: '/franchise', icon: '🏢', kw: 'territory bond sub master corporate' },
    { label: 'Affiliate', href: '/affiliate', icon: '🤝', kw: 'refer earn network commission' },
    { label: 'Wallet', href: '/wallet', icon: '💰', kw: 'ehbgc money payment lock coin' },
    { label: 'KYC', href: '/kyc', icon: '🪪', kw: 'verify identity documents' },
    { label: 'EHB Dev AI', href: '/dev-ai', icon: '✨', kw: 'ai hub assistant modules' },
    { label: 'How it works', href: '/how-it-works', icon: '❓', kw: 'guide help' },
    { label: 'Concepts', href: '/concepts', icon: '📖', kw: 'docs concepts' },
    { label: 'Changelog', href: '/changelog', icon: '📋', kw: 'updates releases' },
    { label: 'Founder', href: '/founder', icon: '👑', kw: 'admin control panel' },
  ];
  const results = q.trim()
    ? SEARCH_INDEX.filter((r) => (r.label + ' ' + r.kw).toLowerCase().includes(q.trim().toLowerCase())).slice(0, 7)
    : [];
  const goSearch = (href: string) => {
    setQ('');
    setSopen(false);
    router.push(href);
  };
  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (results[0]) goSearch(results[0].href);
    else if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  const NAV = [
    { label: t('nav.how'), href: '/how-it-works', icon: '❓' },
    { label: 'My STL', href: '/stl', icon: '⭐' },
    { label: 'Education', href: '/education', icon: '🎓' },
    { label: t('nav.gosellr'), href: '/gosellr', icon: '🛒' },
    { label: t('nav.industries'), href: '/industries', icon: '🌍' },
    { label: t('nav.franchise'), href: '/franchise', icon: '🌐' },
    { label: t('nav.ai'), href: '/ai-marketplace', icon: '🤖' },
    { label: t('nav.affiliate'), href: '/affiliate', icon: '🤝' },
    { label: 'Wallet', href: '/wallet', icon: '💰' },
    { label: 'KYC', href: '/kyc', icon: '🛡️' },
    { label: t('nav.concepts'), href: '/concepts', icon: '📖' },
    { label: 'Changelog', href: '/changelog', icon: '📋' },
    { label: 'Beta', href: '/beta', icon: '🧪' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-glass bg-[#0c0e1a]/90 backdrop-blur-md">
      <div className="mx-auto flex items-center gap-4 px-4 py-3 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 3xl:px-24">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-card bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] text-center text-sm font-bold leading-8 text-white shadow">
            E
          </div>
          <div className="font-bold">EHB</div>
        </Link>

        {/* Global search — always visible + functional (quick-jump to any department/service) */}
        <form onSubmit={onSearchSubmit} className="relative hidden w-40 md:block xl:w-56">
          <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-white/40">🔍</span>
          <input
            value={q}
            onChange={(e) => { setQ(e.target.value); setSopen(true); }}
            onFocus={() => setSopen(true)}
            onBlur={() => setTimeout(() => setSopen(false), 150)}
            placeholder="Search EHB…"
            className="w-full rounded-chip border border-glass bg-nested/70 py-1.5 pl-8 pr-3 text-xs text-white placeholder-white/40 focus:border-purple-light focus:outline-none"
          />
          {sopen && results.length > 0 && (
            <div className="absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-card border border-glass bg-[#13162A] shadow-xl">
              {results.map((r) => (
                <button
                  type="button"
                  key={r.href}
                  onMouseDown={() => goSearch(r.href)}
                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-white/80 hover:bg-white/5"
                >
                  <span>{r.icon}</span>
                  <span className="flex-1 truncate">{r.label}</span>
                  <span className="text-[10px] text-white/30">{r.href}</span>
                </button>
              ))}
            </div>
          )}
        </form>

        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-chip px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-purple/30 to-purple/10 text-white'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* 🌐 Industries selector — premium dropdown (sits before the gold Dev AI pill) */}
        <IndustrySelector />

        {/* EHB Dev AI — gold pill (distinct from regular nav · routes to /dev-ai) */}
        <Link
          href="/dev-ai"
          className="hidden lg:inline-flex items-center gap-1.5 rounded-chip px-3 py-1.5 text-xs font-semibold transition hover:-translate-y-0.5"
          style={{
            background: 'linear-gradient(135deg, #F0B90B, #BA7517)',
            color: '#412402',
            boxShadow: '0 4px 12px rgba(240,185,11,0.35), inset 0 1px 0 rgba(255,255,255,0.4)',
            border: '1px solid rgba(240,185,11,0.5)',
          }}
        >
          <span style={{ fontSize: 13 }}>🤖</span>
          <span>EHB Dev AI</span>
          <span
            className="text-[9px] px-1 py-0.5 rounded font-medium"
            style={{ background: 'rgba(65,36,2,0.25)', color: '#412402' }}
          >
            NEW
          </span>
        </Link>

        {/* Admin Panel — opens the running Backoffice app (:4011) */}
        <a
          href={EHB_ADMIN.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center gap-1.5 rounded-chip px-3 py-1.5 text-xs font-semibold transition hover:-translate-y-0.5"
          style={{
            background: 'linear-gradient(135deg, #F0A030, #B4700F)',
            color: '#2A1800',
            border: '1px solid rgba(240,160,48,0.6)',
            boxShadow: '0 4px 12px rgba(240,160,48,0.3)',
          }}
          title="Admin Panel · Backoffice (:4011)"
        >
          <span style={{ fontSize: 13 }}>🛠️</span>
          <span>Admin Panel</span>
        </a>

        {/* Founder Control Panel — small admin-only pill (Phase 3) */}
        <Link
          href="/founder"
          className="hidden xl:inline-flex items-center gap-1 rounded-chip px-2.5 py-1.5 text-[11px] font-medium transition"
          style={{
            background: 'rgba(127,119,221,0.12)',
            color: '#AFA9EC',
            border: '1px solid rgba(127,119,221,0.35)',
          }}
          title="Founder Control Panel"
        >
          <span style={{ fontSize: 11 }}>👑</span>
          <span>Founder</span>
        </Link>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <LangToggle />
          <Link
            href="/login"
            className="hidden rounded-chip border border-glass bg-card/60 px-3 py-1.5 text-xs hover:border-purple-light sm:inline-block"
          >
            {t('nav.login')}
          </Link>
          <Link
            href="/register"
            className="rounded-chip bg-gradient-to-r from-[#7B6EF6] to-[#A098F8] px-3 py-1.5 text-xs font-semibold text-white shadow"
          >
            {t('nav.start')}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="flex h-8 w-8 items-center justify-center rounded-card border border-glass bg-nested lg:hidden"
            aria-label="Menu"
          >
            ☰
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-glass bg-card/90 lg:hidden">
          <ul className="mx-auto px-4 py-2 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 3xl:px-24">
            {/* EHB Dev AI gold pill — top of mobile menu */}
            <li>
              <Link
                href="/dev-ai"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-chip px-3 py-2.5 text-sm font-semibold mb-1"
                style={{
                  background: 'linear-gradient(135deg, #F0B90B, #BA7517)',
                  color: '#412402',
                  boxShadow: '0 4px 12px rgba(240,185,11,0.3)',
                }}
              >
                <span>🤖</span>
                EHB Dev AI
                <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded font-medium" style={{ background: 'rgba(65,36,2,0.25)' }}>
                  NEW
                </span>
              </Link>
            </li>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-chip px-3 py-2.5 text-sm text-white/80 hover:bg-white/5"
                >
                  <span>{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
