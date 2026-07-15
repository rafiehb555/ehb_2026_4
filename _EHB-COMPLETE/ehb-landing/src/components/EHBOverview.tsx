'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Network, ShieldCheck, Cpu, ArrowRight, Sparkles } from 'lucide-react';

/* ── Picture: 5-tier franchise pyramid ── */
function FranchiseArt() {
  const bars = [
    { w: 100, c: '#1D4ED8' },
    { w: 84, c: '#2563EB' },
    { w: 68, c: '#0EA5E9' },
    { w: 52, c: '#06B6D4' },
    { w: 38, c: '#14B8A6' },
  ];
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 w-full h-full py-2">
      {bars.map((b, i) => (
        <motion.div
          key={i}
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
          className="h-3 rounded-full"
          style={{ width: `${b.w}%`, background: b.c }}
        />
      ))}
    </div>
  );
}

/* ── Picture: department logos row ── */
function DepartmentsArt() {
  const items = [
    { src: '/brand/ehb.png', label: 'EHB' },
    { src: '/brand/crb.png', label: 'CRB' },
    { src: '/brand/dmo.png', label: 'DMO' },
  ];
  return (
    <div className="flex items-center justify-center gap-3 w-full h-full">
      {items.map((d, i) => (
        <motion.div
          key={d.label}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 + i * 0.1, duration: 0.4 }}
          className="flex items-center justify-center w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={d.src} alt={d.label} className="w-7 h-7 object-contain" />
        </motion.div>
      ))}
      <div className="flex flex-col gap-1">
        {['PSS', 'JPS'].map((x) => (
          <span key={x} className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-bold text-slate-500">
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Picture: AI chip ── */
function AIDevArt() {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <motion.svg
        viewBox="0 0 80 80"
        className="w-20 h-20 text-blue-600"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <rect x="26" y="26" width="28" height="28" rx="6" />
          {[34, 40, 46].map((x) => (
            <g key={x}>
              <path d={`M${x} 26v-8M${x} 62v-8M26 ${x}h-8M62 ${x}h-8`} />
            </g>
          ))}
        </g>
        <circle cx="40" cy="40" r="5" fill="#0EA5E9" />
      </motion.svg>
      <motion.div
        className="absolute"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
      >
        <Sparkles className="h-5 w-5 text-cyan-400" style={{ transform: 'translate(26px,-22px)' }} />
      </motion.div>
    </div>
  );
}

const CARDS = [
  {
    art: <FranchiseArt />,
    icon: Network,
    label: 'Franchise Model',
    title: '5-tier trust network',
    desc: 'Country → Corporate → Master → Sub → Online. GoSellr’s franchise is live; 37+ industries roll out next — each licensed & blockchain-verified.',
    stat: 'GoSellr live',
    href: '#franchise',
    accent: '#2563EB',
  },
  {
    art: <DepartmentsArt />,
    icon: ShieldCheck,
    label: 'Departments',
    title: 'One trust chain',
    desc: 'PSS · CRB · JPS · DMO — identity, capability, work and governance. Every entity passes through the same chain, end to end.',
    stat: 'STL 10 core',
    href: '#departments',
    accent: '#7C3AED',
  },
  {
    art: <AIDevArt />,
    icon: Cpu,
    label: 'EHB AI Dev',
    title: 'AI in every workflow',
    desc: 'EHB’s AI development engine powers smart matching, fraud detection, suggestions and automation — 605+ AI touchpoints across 38 industries.',
    stat: '605+ AI hooks',
    href: '#pss',
    accent: '#0EA5E9',
  },
];

export default function EHBOverview() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="overview" className="relative section-padding bg-[#F7F9FF] border-t border-slate-200 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6" ref={ref}>
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-5"
          >
            <Sparkles className="h-3.5 w-3.5" /> The EHB System
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Three pillars.{' '}
            <span className="gradient-text-cyan">One platform.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto max-w-2xl text-slate-500 text-base leading-relaxed"
          >
            EHB is held together by a franchise network, a chain of trust departments, and
            AI woven into every workflow.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {CARDS.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(c.href)?.scrollIntoView({ behavior: 'smooth' });
                }}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.55 }}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden card-hover"
              >
                {/* Picture */}
                <div
                  className="relative h-32 flex items-center justify-center border-b border-slate-100 overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${c.accent}0D, #ffffff)` }}
                >
                  <div
                    className="absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-10"
                    style={{ background: c.accent }}
                  />
                  <div className="relative w-40 h-24 px-4">{c.art}</div>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg"
                      style={{ background: `${c.accent}15` }}
                    >
                      <Icon className="h-4 w-4" style={{ color: c.accent }} />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{c.label}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-2">{c.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">{c.desc}</p>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-full"
                      style={{ background: `${c.accent}12`, color: c.accent }}
                    >
                      {c.stat}
                    </span>
                    <span className="flex items-center gap-1 text-sm font-semibold text-slate-500 group-hover:text-slate-900 transition-colors">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
