'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Network,
  Globe,
  Building2,
  MapPin,
  Store,
  Wifi,
  CheckCircle2,
  Clock,
  ShieldCheck,
  QrCode,
  BadgeCheck,
} from 'lucide-react';

/* Small illustrative "picture" for each franchise tier so the area is instantly recognizable */
function TierArt({ kind }: { kind: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 40 40" className="w-full h-full text-white">
      {kind === 'country' && (
        <g {...common}>
          <circle cx="20" cy="20" r="13" />
          <ellipse cx="20" cy="20" rx="6" ry="13" />
          <path d="M7 20h26M9 13h22M9 27h22" />
        </g>
      )}
      {kind === 'state' && (
        <g {...common}>
          <path d="M8 16l12-7 12 7" />
          <path d="M10 16v12M16 16v12M24 16v12M30 16v12" />
          <path d="M7 28h26M9 31h22" />
        </g>
      )}
      {kind === 'district' && (
        <g {...common}>
          <path d="M9 12l7-2 8 3 7-2v18l-7 2-8-3-7 2z" />
          <path d="M16 10v18M24 13v18" />
          <circle cx="20" cy="19" r="2.5" fill="currentColor" stroke="none" />
        </g>
      )}
      {kind === 'city' && (
        <g {...common}>
          <path d="M7 31h26" />
          <rect x="9" y="18" width="7" height="13" />
          <rect x="17" y="11" width="7" height="20" />
          <rect x="25" y="22" width="6" height="9" />
          <path d="M19 15h3M19 19h3M19 23h3" />
        </g>
      )}
      {kind === 'area' && (
        <g {...common}>
          <path d="M8 26l6-5 6 5M11 24v6h6v-6" />
          <path d="M22 28l5-4 5 4M25 27v4h4v-4" />
          <path d="M24 14a8 8 0 0 1 8 0M26.5 17a4 4 0 0 1 3 0" />
        </g>
      )}
    </svg>
  );
}

/* ─── 5-tier franchise hierarchy (top → bottom) ─── */
const TIERS = [
  {
    tier: 'Country Franchise',
    level: 'National',
    icon: Globe,
    kind: 'country',
    scope: 'One per country · top of the chain',
    role: 'National oversight, policy & Founder Co-Pilot. Governs every franchise below it.',
    color: '#1D4ED8',
    width: 'w-full',
  },
  {
    tier: 'Corporate Franchise',
    level: 'State / Province',
    icon: Building2,
    kind: 'state',
    scope: 'e.g. State of Punjab',
    role: 'State-level governance — coordinates all districts within a province.',
    color: '#2563EB',
    width: 'w-[88%]',
  },
  {
    tier: 'Master Franchise',
    level: 'District',
    icon: MapPin,
    kind: 'district',
    scope: 'One per district',
    role: 'District operations, physical verification routing & local dispute handling.',
    color: '#0EA5E9',
    width: 'w-[74%]',
  },
  {
    tier: 'Sub Franchise',
    level: 'City',
    icon: Store,
    kind: 'city',
    scope: 'City franchise',
    role: 'City-level onboarding, seller/provider activation and field checks.',
    color: '#06B6D4',
    width: 'w-[58%]',
  },
  {
    tier: 'Online Franchise',
    level: 'Area',
    icon: Wifi,
    kind: 'area',
    scope: 'Area franchise · last mile',
    role: 'Area-level, online-first. Handles local verifications and customer trust on the ground.',
    color: '#14B8A6',
    width: 'w-[42%]',
  },
];

/* ─── Per-industry franchise rollout ─── */
const INDUSTRY_STATUS = [
  { name: 'GoSellr', cat: 'E-Commerce', icon: '🛒', live: true },
  { name: 'OLS — Law', cat: 'Legal', icon: '⚖️', live: false },
  { name: 'HPS — Education', cat: 'Education', icon: '📚', live: false },
  { name: 'Healthcare', cat: 'Health', icon: '🏥', live: false },
  { name: 'JPS — Jobs', cat: 'Jobs', icon: '💼', live: false },
  { name: 'WMS', cat: 'Hospitality', icon: '🏨', live: false },
  { name: 'OBS — Books', cat: 'Retail', icon: '📖', live: false },
  { name: '+ 31 more', cat: 'All industries', icon: '🌐', live: false },
];

function LicenseCard() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: py * -8, y: px * 10 });
  }

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 12 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-300/40 overflow-hidden"
      >
        {/* header band */}
        <div className="relative bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#0EA5E9] px-6 py-5 text-white">
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
          />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-blue-100">EHB Technologies</p>
              <h4 className="font-display text-lg font-bold leading-tight">Franchise License</h4>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/medal-3d.webp"
              alt="Verified franchise medal"
              className="w-14 h-14 object-contain drop-shadow-lg"
              style={{ transform: 'translateZ(40px)' }}
            />
          </div>
        </div>

        {/* body */}
        <div className="px-6 py-5">
          <div className="grid grid-cols-2 gap-y-4 gap-x-4 mb-5">
            {[
              { k: 'Holder', v: 'GoSellr Sub Franchise' },
              { k: 'Tier', v: 'City · Lahore' },
              { k: 'License No.', v: 'EHB-GS-PB-LHR-0001' },
              { k: 'Status', v: 'Active · Live' },
            ].map((row) => (
              <div key={row.k}>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">{row.k}</p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">{row.v}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs text-emerald-600 font-medium">
              <ShieldCheck className="h-4 w-4" />
              Blockchain-verified
              <span className="text-slate-300">·</span>
              <span className="font-mono text-[10px] text-slate-400">0x9f4a…b21c</span>
            </div>
            <div className="flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-slate-50">
              <QrCode className="h-6 w-6 text-slate-700" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function FranchiseModel() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="franchise" className="relative section-padding bg-white border-t border-slate-200 overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-6" ref={ref}>
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-5"
          >
            <Network className="h-3.5 w-3.5" /> Franchise Model
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            A trust network that{' '}
            <span className="gradient-text-cyan">reaches the last mile.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto max-w-2xl text-slate-500 text-base leading-relaxed"
          >
            EHB runs on a 5-tier franchise network — from a single national licence down to area-level
            online franchises. <span className="text-slate-700 font-medium">GoSellr&apos;s franchise model is
            live and launched</span>; every other industry rolls out next.
          </motion.p>
        </div>

        {/* Rollout status */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-16"
        >
          {INDUSTRY_STATUS.map((ind) => (
            <div
              key={ind.name}
              className={`relative flex flex-col gap-2 p-4 rounded-xl border transition-all ${
                ind.live
                  ? 'border-emerald-300 bg-gradient-to-b from-emerald-50 to-white ring-1 ring-emerald-200'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{ind.icon}</span>
                {ind.live ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="h-3 w-3" /> Live
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                    <Clock className="h-3 w-3" /> Soon
                  </span>
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">{ind.name}</p>
                <p className="text-xs text-slate-400">{ind.cat}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Hierarchy + License */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Hierarchy pyramid */}
          <div>
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 mb-1">
              <Network className="h-5 w-5 text-blue-600" /> The 5-tier hierarchy
            </h3>
            <p className="text-slate-500 text-sm mb-6">Top to bottom — national down to area.</p>

            <div className="flex flex-col items-center gap-2.5">
              {TIERS.map((t, i) => {
                return (
                  <div key={t.tier} className="w-full flex flex-col items-center">
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
                      className={`${t.width} relative rounded-xl px-4 py-3 text-white shadow-md`}
                      style={{ background: t.color }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-11 h-11 p-1.5 rounded-lg bg-white/20 flex-shrink-0">
                          <TierArt kind={t.kind} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-display text-sm font-bold">{t.tier}</span>
                            <span className="text-[10px] font-semibold bg-white/20 px-1.5 py-0.5 rounded-full">
                              {t.level}
                            </span>
                          </div>
                          <p className="text-[11px] text-white/80 leading-tight">{t.scope}</p>
                        </div>
                      </div>
                    </motion.div>
                    {i < TIERS.length - 1 && (
                      <div className="h-3 w-px bg-slate-300" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* License + role notes */}
          <div>
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 mb-1">
              <BadgeCheck className="h-5 w-5 text-blue-600" /> Every franchise is licensed
            </h3>
            <p className="text-slate-500 text-sm mb-6">
              Each tier holds a blockchain-verified EHB licence with QR validation.
            </p>

            <LicenseCard />

            <div className="mt-6 space-y-3">
              {TIERS.map((t) => (
                <div key={t.tier} className="flex items-start gap-3">
                  <span
                    className="mt-1.5 h-2.5 w-2.5 rounded-full flex-shrink-0"
                    style={{ background: t.color }}
                  />
                  <p className="text-sm text-slate-600 leading-snug">
                    <span className="font-semibold text-slate-800">{t.tier}</span>{' '}
                    <span className="text-slate-400">({t.level})</span> — {t.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
