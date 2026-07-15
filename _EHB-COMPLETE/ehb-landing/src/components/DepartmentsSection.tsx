'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  ShieldCheck,
  BadgeCheck,
  Scale,
  Briefcase,
  ArrowRight,
  Fingerprint,
  ClipboardCheck,
  Gavel,
  Users,
  CheckCircle2,
} from 'lucide-react';

/* ─── Universal flow ─── */
const FLOW = [
  { label: 'PSS', sub: 'Identity', color: '#0EA5E9' },
  { label: 'CRB', sub: 'Capability', color: '#7C3AED' },
  { label: 'JPS', sub: 'Work & Jobs', color: '#2563EB' },
  { label: 'Service', sub: 'Delivery', color: '#10B981' },
  { label: 'DMO', sub: 'Governance', color: '#DB2777' },
];

/* ─── Department definitions ─── */
const DEPARTMENTS = [
  {
    code: 'PSS',
    name: 'Platform Security System',
    logoIcon: Fingerprint,
    img: null,
    tag: 'Gate 1 · Identity',
    accent: '#0EA5E9',
    bg: 'from-cyan-50 to-white',
    ring: 'border-cyan-200',
    chip: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    summary:
      'The identity layer. Verify once, trusted everywhere. PSS assigns a security level (L0–L10) to every person and business across all 38 industries.',
    functions: [
      'CNIC / NADRA & document verification',
      'OTP · liveness · video KYC · KYB',
      'PSS level gates (L0–L10) per role',
      'Fraud & AML risk scoring',
    ],
  },
  {
    code: 'CRB',
    name: 'Capability, Refill & Background',
    logoIcon: BadgeCheck,
    img: '/brand/crb.png',
    tag: 'Gate 2 · Capability',
    accent: '#7C3AED',
    bg: 'from-purple-50 to-white',
    ring: 'border-purple-200',
    chip: 'bg-purple-50 text-purple-700 border-purple-200',
    summary:
      'The capability layer. Proves a provider can actually do the job — through exams, physical verification, and credentials validated against real regulators.',
    functions: [
      'Industry skill exams · auto-generated',
      'Physical verification via franchise network',
      'Regulator checks (HEC · PMDC · PSQCA · PTA · FBR · DRAP)',
      'Refill cycles + QR & blockchain certificates',
    ],
  },
  {
    code: 'JPS',
    name: 'Jobs & Skills Platform',
    logoIcon: Briefcase,
    img: null,
    tag: 'Work · Jobs',
    accent: '#2563EB',
    bg: 'from-blue-50 to-white',
    ring: 'border-blue-200',
    chip: 'bg-blue-50 text-blue-700 border-blue-200',
    summary:
      'The work layer. Matches verified talent to jobs and tasks, manages contracts and salaries, and promotes professionals as their trust grows.',
    functions: [
      'AI matching: STL › Skills › CRB › Experience › Location',
      'Auto-built contracts + salary disbursement via wallet',
      'Inspector assignment with GPS + proof of work',
      'Designation upgrades (Junior → Expert)',
    ],
  },
  {
    code: 'DMO',
    name: 'Dispute Management & Operations',
    logoIcon: Gavel,
    img: '/brand/dmo.png',
    tag: 'Governance Brain',
    accent: '#DB2777',
    bg: 'from-rose-50 to-white',
    ring: 'border-rose-200',
    chip: 'bg-rose-50 text-rose-700 border-rose-200',
    summary:
      'The governance layer. EHB’s brain for trust enforcement — handling complaints, disputes, refunds and penalties with a permanent, tamper-proof audit trail.',
    functions: [
      '7-tier complaint & dispute escalation queue',
      'Slashing matrix · refunds · penalties (jormana)',
      'Region kill-switches + AML / fraud monitoring',
      'Immutable audit trail · AI + human officers',
    ],
  },
];

export default function DepartmentsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="departments" className="relative section-padding bg-[#F7F9FF] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-6" ref={ref}>
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-5"
          >
            <ShieldCheck className="h-3.5 w-3.5" /> EHB Departments
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Four departments.{' '}
            <span className="gradient-text-cyan">One trust chain.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto max-w-2xl text-slate-500 text-base leading-relaxed"
          >
            Just like PSS, every EHB department has one clear job. Together they form a single
            chain that every entity passes through — identity, capability, work, and governance.
          </motion.p>

          {/* EHB's own trust level */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="inline-flex items-center gap-3 mt-7 px-4 py-2.5 rounded-2xl border border-blue-200 bg-white shadow-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/ehb.png" alt="EHB" className="w-7 h-7 object-contain" />
            <span className="text-sm font-semibold text-slate-700">EHB Trust Authority</span>
            <span className="h-4 w-px bg-slate-200" />
            <span className="inline-flex items-center gap-1.5 font-display text-sm font-black text-emerald-600">
              <BadgeCheck className="h-4 w-4" /> STL 10
            </span>
            <span className="text-[11px] text-slate-400">Maximum Trust</span>
          </motion.div>
        </div>

        {/* Universal flow strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14"
        >
          {FLOW.map((f, i) => (
            <div key={f.label} className="flex items-center gap-2 sm:gap-3">
              <div
                className="flex flex-col items-center justify-center px-4 py-2.5 rounded-xl bg-white border shadow-sm min-w-[84px]"
                style={{ borderColor: `${f.color}40` }}
              >
                <span className="font-display text-sm font-black tracking-wide" style={{ color: f.color }}>
                  {f.label}
                </span>
                <span className="text-[10px] text-slate-400">{f.sub}</span>
              </div>
              {i < FLOW.length - 1 && (
                <ArrowRight className="h-4 w-4 text-slate-300 flex-shrink-0" />
              )}
            </div>
          ))}
        </motion.div>

        {/* Department cards */}
        <div className="grid md:grid-cols-2 gap-5">
          {DEPARTMENTS.map((d, i) => {
            const Icon = d.logoIcon;
            return (
              <motion.div
                key={d.code}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.55 }}
                className={`relative overflow-hidden rounded-2xl border ${d.ring} bg-gradient-to-b ${d.bg} p-6 card-hover`}
              >
                {/* corner glow */}
                <div
                  className="absolute -right-10 -top-10 w-32 h-32 rounded-full opacity-10"
                  style={{ background: d.accent }}
                />

                <div className="relative flex items-start gap-4 mb-4">
                  {/* logo / icon */}
                  <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-sm flex-shrink-0 overflow-hidden">
                    {d.img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={d.img} alt={`${d.code} logo`} className="w-9 h-9 object-contain" />
                    ) : (
                      <Icon className="h-6 w-6" style={{ color: d.accent }} />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display text-xl font-black tracking-tight" style={{ color: d.accent }}>
                        {d.code}
                      </h3>
                      <span className={`sq-badge border ${d.chip}`}>{d.tag}</span>
                      <span className="sq-badge border border-emerald-200 bg-emerald-50 text-emerald-700 inline-flex items-center gap-1">
                        <BadgeCheck className="h-3 w-3" /> STL 10
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-700 mt-0.5">{d.name}</p>
                  </div>
                </div>

                <p className="relative text-slate-500 text-sm leading-relaxed mb-5">{d.summary}</p>

                <ul className="relative space-y-2">
                  {d.functions.map((fn) => (
                    <li key={fn} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: d.accent }} />
                      <span className="leading-snug">{fn}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Supporting note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400"
        >
          <span className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-slate-300" /> STL — unified Service Trust Level (L1–L10)
          </span>
          <span className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-slate-300" /> Blockchain-anchored certificates
          </span>
          <span className="flex items-center gap-2">
            <Users className="h-4 w-4 text-slate-300" /> 5-tier franchise verification
          </span>
        </motion.div>
      </div>
    </section>
  );
}
