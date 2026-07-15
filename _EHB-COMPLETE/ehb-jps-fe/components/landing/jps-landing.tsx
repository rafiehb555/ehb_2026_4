'use client';

import { useEffect, useState } from 'react';
import {
  Play, ShieldCheck, Zap, ArrowRight, Briefcase, Building2,
  BadgeCheck, UserCheck, Star, FileText, Sparkles, Menu, X, Sun, Moon,
} from 'lucide-react';
import { useTheme, toggleTheme, currentTheme } from '@/lib/use-theme';

const EHB_URL = process.env.NEXT_PUBLIC_EHB_URL ?? 'http://localhost:4000';

const NAV_LINKS: [string, string][] = [
  ['Home', '#top'],
  ['How it works', '#how'],
  ['Why JPS', '#why'],
  ['For Employers', '#why'],
];

/**
 * Public JPS landing page (ReEdu-inspired). Shown to unauthenticated visitors.
 * Every primary CTA starts EHB SSO; after auth the callback routes to /dashboard.
 */
export default function JpsLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const isDark = mounted && theme === 'dark';

  const loginWithEhb = () => {
    window.location.href = `${EHB_URL}/login?redirect=jps&theme=${currentTheme()}`;
  };

  return (
    <div className="min-h-dvh bg-white text-slate-900 dark:bg-gray-950 dark:text-gray-100">
      {/* ── Nav ──────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/85 backdrop-blur dark:border-gray-800 dark:bg-gray-950/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary-600 text-white">
              <Briefcase className="h-4 w-4" aria-hidden />
            </span>
            <span className="text-primary-600 dark:text-teal-400">JPS</span>
          </a>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {NAV_LINKS.map(([l, h]) => (
              <a key={l} href={h} className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-gray-300 dark:hover:text-gray-100">{l}</a>
            ))}
          </nav>
          {/* Right side — grouped so the toggle sits next to the CTA, not floating mid-nav */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-900"
            >
              {isDark ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
            </button>
            {/* Login — desktop only */}
            <button
              onClick={loginWithEhb}
              className="hidden rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 md:block"
            >
              Login with EHB
            </button>
            {/* Hamburger — mobile/tablet only */}
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-900 md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {menuOpen && (
          <nav className="border-t border-slate-100 bg-white dark:border-gray-800 dark:bg-gray-950 md:hidden" aria-label="Mobile">
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-3 sm:px-8">
              {NAV_LINKS.map(([l, h]) => (
                <a
                  key={l}
                  href={h}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:text-gray-300 dark:hover:bg-gray-900 dark:hover:text-gray-100"
                >
                  {l}
                </a>
              ))}
              <button
                onClick={() => { setMenuOpen(false); loginWithEhb(); }}
                className="mt-2 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              >
                Login with EHB
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-primary-100/50 blur-3xl dark:bg-teal-900/20" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:py-16">
          {/* Left */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-800 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-300">
              <Sparkles className="h-4 w-4 text-primary-500 dark:text-teal-400" aria-hidden /> Verified careers, powered by EHB
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl dark:text-gray-100">
              Unlock Your Skills,<br />Find <span className="text-primary-600 dark:text-teal-400">Your Dream Job!</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg dark:text-gray-300">
              JPS connects verified talent with top employers across the EHB network. Build a
              PSS-trusted profile, get matched to the right roles, and get hired faster.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={loginWithEhb}
                className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden /> Login with EHB
              </button>
              <a href="#how" className="group inline-flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-gray-100">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 transition-colors group-hover:border-primary-400 group-hover:bg-primary-50 dark:border-gray-700 dark:group-hover:bg-teal-950/40">
                  <Play className="h-4 w-4 fill-primary-600 text-primary-600 dark:fill-teal-400 dark:text-teal-400" aria-hidden />
                </span>
                How it works
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-gray-200">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-rose-100 text-rose-500 dark:bg-rose-900/40"><ShieldCheck className="h-4 w-4" aria-hidden /></span>
                PSS-verified profiles
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-gray-200">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-violet-100 text-violet-500 dark:bg-violet-900/40"><Zap className="h-4 w-4" aria-hidden /></span>
                Skill-matched jobs
              </span>
            </div>
          </div>

          {/* Right — talent bento + rotating badge */}
          <div className="relative">
            <div className="grid grid-cols-3 gap-3">
              <TalentTile color="bg-slate-100 dark:bg-gray-800" tone="text-slate-500 dark:text-gray-400" tall verified />
              <TalentTile color="bg-sky-100 dark:bg-sky-950/50" tone="text-sky-600 dark:text-sky-400" />
              <TalentTile color="bg-amber-100 dark:bg-amber-950/50" tone="text-amber-600 dark:text-amber-400" />
              <TalentTile color="bg-violet-100 dark:bg-violet-950/50" tone="text-violet-600 dark:text-violet-400" tall verified />
              <TalentTile color="bg-rose-100 dark:bg-rose-950/50" tone="text-rose-500 dark:text-rose-400" />
              <TalentTile color="bg-emerald-100 dark:bg-emerald-950/50" tone="text-emerald-600 dark:text-emerald-400" tall />
              <TalentTile color="bg-primary-100 dark:bg-teal-950/50" tone="text-primary-600 dark:text-teal-400" verified />
            </div>
            {/* rotating badge */}
            <div className="absolute -left-6 top-1/2 hidden h-32 w-32 -translate-y-1/2 place-items-center rounded-full bg-white shadow-lg dark:bg-gray-900 lg:grid">
              <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full [animation:spin_18s_linear_infinite]" aria-hidden>
                <defs><path id="jps-circle" d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" /></defs>
                <text className="fill-slate-500 dark:fill-gray-400" style={{ fontSize: 10, fontWeight: 600, letterSpacing: '2px' }}>
                  <textPath href="#jps-circle">BUILD · VERIFY · GET HIRED · BUILD · VERIFY ·</textPath>
                </text>
              </svg>
              <Sparkles className="h-7 w-7 text-primary-600 dark:text-teal-400" aria-hidden />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats band ───────────────────────────────────────────────────── */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 py-10 text-center sm:px-8 lg:grid lg:grid-cols-4 lg:items-center lg:gap-6 lg:divide-x lg:divide-slate-700 lg:text-left">
          <h2 className="text-2xl font-extrabold leading-snug tracking-tight">
            Find Jobs From <br className="hidden lg:block" /> Top Employers
          </h2>
          <div className="grid w-full grid-cols-1 gap-4 min-[480px]:grid-cols-3 min-[480px]:gap-6 lg:contents">
            {[['JOBS', '+12K'], ['EMPLOYERS', '+3.5K'], ['VERIFIED TALENT', '+50K']].map(([l, v]) => (
              <div key={l} className="text-center md:px-4">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 sm:text-xs">{l}</p>
                <p className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section id="how" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-600 dark:text-teal-400">How it works</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-gray-100">Hired in three simple steps</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: ShieldCheck, t: 'Login with EHB', d: 'One secure EHB identity unlocks JPS — no extra passwords.' },
            { icon: FileText, t: 'Build a verified profile', d: 'Add your skills and experience; PSS verifies you for a trusted SQ score.' },
            { icon: BadgeCheck, t: 'Get matched & hired', d: 'Skill-matched roles from verified employers land in your dashboard.' },
          ].map((s, i) => (
            <div key={s.t} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-card dark:border-gray-800 dark:bg-gray-900 dark:shadow-none">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-50 text-primary-600 dark:bg-teal-950/40 dark:text-teal-400"><s.icon className="h-6 w-6" aria-hidden /></span>
                <span className="text-4xl font-extrabold text-slate-100 dark:text-gray-700">0{i + 1}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-gray-100">{s.t}</h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-gray-300">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Why JPS ──────────────────────────────────────────────────────── */}
      <section id="why" className="bg-slate-50 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-600 dark:text-teal-400">Why JPS</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-gray-100">Trust, skills and speed — in one platform</h2>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, t: 'PSS-verified trust', d: 'Every profile carries a verified SQ trust score.' },
              { icon: Zap, t: 'Smart skill matching', d: 'Roles matched to your real, verified skills.' },
              { icon: Star, t: 'Designation upgrades', d: 'Grow from Junior to Expert as you deliver.' },
              { icon: Building2, t: 'Verified employers', d: 'Apply to trusted businesses across EHB.' },
            ].map((f) => (
              <div key={f.t} className="rounded-3xl border border-slate-100 bg-white p-5 shadow-card dark:border-gray-700 dark:bg-gray-800 dark:shadow-none">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary-50 text-primary-600 dark:bg-teal-950/40 dark:text-teal-400"><f.icon className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-gray-100">{f.t}</h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-gray-300">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary-600 px-6 py-14 text-center sm:px-10 sm:py-20">
          <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-primary-500/50 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Ready to find your next role?</h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-primary-50">
              Sign in with your EHB account and your verified career dashboard is one click away.
            </p>
            <button
              onClick={loginWithEhb}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-primary-700 transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-600"
            >
              Login with EHB <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-100 bg-white dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:px-8 dark:text-gray-400">
          <span className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-gray-100">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary-600 text-white"><Briefcase className="h-3.5 w-3.5" aria-hidden /></span>
            JPS <span className="font-normal text-slate-400 dark:text-gray-500">· Job Providing Service</span>
          </span>
          <span className="text-center sm:text-left">© {new Date().getFullYear()} EHB Technologies. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

/* ─── Talent tile (abstract, no stock photos) ───────────────────────────── */
function TalentTile({ color, tone, tall = false, verified = false }: { color: string; tone: string; tall?: boolean; verified?: boolean }) {
  return (
    <div className={`relative grid place-items-center overflow-hidden rounded-2xl ${color} ${tall ? 'row-span-2 h-full min-h-[150px]' : 'aspect-square'}`}>
      <UserCheck className={`h-10 w-10 ${tone} opacity-80`} aria-hidden />
      {verified && (
        <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-1.5 py-0.5 text-[9px] font-bold text-primary-700 shadow-sm dark:bg-gray-900/90 dark:text-teal-300">
          <BadgeCheck className="h-3 w-3" aria-hidden /> SQ
        </span>
      )}
    </div>
  );
}
