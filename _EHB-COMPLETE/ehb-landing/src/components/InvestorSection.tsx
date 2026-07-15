'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  TrendingUp,
  Globe2,
  Banknote,
  Target,
  Rocket,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  PieChart,
  Sparkles,
  Building2,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';

/* ─── Market size (TAM) ─── */
const MARKETS = [
  {
    phase: 'Phase 1 · Pakistan',
    people: '230M people',
    tam: '$50B',
    note: 'Service economy · 35% YoY growth',
    color: '#2563EB',
  },
  {
    phase: 'Phase 2 · MENA',
    people: '350M people',
    tam: '$200B',
    note: 'UAE-first regional expansion',
    color: '#7C3AED',
  },
  {
    phase: 'Phase 3 · Global Muslim',
    people: '1.8B people',
    tam: '$500B+',
    note: 'Long-term total addressable market',
    color: '#0EA5E9',
  },
];

/* ─── Why now ─── */
const WHY_NOW = [
  {
    icon: Sparkles,
    title: 'AI Revolution',
    body: 'One founder + 25 AI skills delivers the output of a 50-person team — a structural cost advantage no incumbent has.',
  },
  {
    icon: TrendingUp,
    title: 'Pakistan Tech Boom',
    body: '100M+ smartphone users and ~35% annual digital growth, with SECP digitization and PSEB IT-export incentives.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust Demand',
    body: 'Post-COVID, every transaction needs verification. EHB makes trust the default — identity once, used everywhere.',
  },
];

/* ─── Business model ─── */
const REVENUE = [
  { stream: 'Transaction fees', share: '60%', detail: '15% services · 5% goods' },
  { stream: 'AI subscriptions', share: '20%', detail: '11 tiers · $5–$2,500/mo' },
  { stream: 'Franchise fees', share: '15%', detail: 'PKR 50K–50M per tier' },
  { stream: 'Verification fees', share: '4%', detail: 'PKR 500–2K per check' },
  { stream: 'B2B / Gov APIs', share: '1%', detail: 'Enterprise integrations' },
];

const UNIT_ECONOMICS = [
  { label: 'CAC', value: 'PKR 500', note: 'Organic via franchise network' },
  { label: 'LTV', value: 'PKR 25K–200K', note: 'Per user, blended' },
  { label: 'LTV / CAC', value: '50×–400×', note: 'Capital-efficient growth' },
  { label: 'Gross margin', value: '70–90%', note: 'Software-led economics' },
];

/* ─── Traction / status ─── */
const TRACTION = [
  'Legal entity — SECP-registered 2021 · CUIN 0179621',
  'Complete architectural blueprint · 20,000+ lines of docs',
  '25 AI-powered specialised skills (605+ integration points)',
  '38 industries documented · 280+ sub-services',
  '5-tier franchise network designed · Master Admin Panel specced',
  'Pilot launch ready · 4 industries · 50+ waitlist',
];

/* ─── The ask · use of funds ─── */
const USE_OF_FUNDS = [
  { item: 'Team — CTO + 5 eng + 2 design + ops', pct: 60, color: '#2563EB' },
  { item: 'Tech infrastructure — cloud · AI · blockchain', pct: 15, color: '#7C3AED' },
  { item: 'Marketing — pilot launch · campaigns', pct: 15, color: '#0EA5E9' },
  { item: 'Legal & compliance — SECP · regulators · IP', pct: 5, color: '#DB2777' },
  { item: 'Working capital — buffer', pct: 5, color: '#10B981' },
];

/* ─── Milestones (12-month) & vision ─── */
const MILESTONES = [
  { when: 'Month 3', goal: 'MVP live · 50 pilot users · 2 industries' },
  { when: 'Month 6', goal: '5,000 active users · 4 industries · PKR 1M MRR' },
  { when: 'Month 9', goal: '25,000 users · 10 industries · PKR 10M MRR' },
  { when: 'Month 12', goal: '100K users · 15 industries · PKR 50M MRR · Series A ready' },
];

const VISION = [
  { year: 'Year 1', goal: 'Pakistan launch · 15 industries · 100K users' },
  { year: 'Year 3', goal: 'MENA expansion (UAE · SA · TR · MY) · 1M users' },
  { year: 'Year 5', goal: 'Global Muslim market · 10M users · IPO-eligible' },
  { year: 'Year 10', goal: "Asia's largest super-app · 100M+ users" },
];

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function InvestorSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="investors" className="relative section-padding bg-white border-t border-slate-200 overflow-hidden">
      {/* subtle grid backdrop */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-6" ref={ref}>
        {/* ── Header ── */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-5"
          >
            <Banknote className="h-3.5 w-3.5" /> For Investors
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Pakistan&apos;s first 38-industry{' '}
            <span className="gradient-text-cyan">super-app.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto max-w-2xl text-slate-500 text-base leading-relaxed"
          >
            One unified verification engine governing 38 industries — built on a 4-layer trust
            stack (PSS · CRB · STL · Blockchain) and AI-everywhere architecture. We are raising a
            seed round to launch and scale.
          </motion.p>
        </div>

        {/* ── Market opportunity ── */}
        <Reveal className="mb-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 mb-1">
            <Globe2 className="h-5 w-5 text-blue-600" /> The opportunity
          </h3>
          <p className="text-slate-500 text-sm">A phased path from Pakistan to the global Muslim market.</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {MARKETS.map((m, i) => (
            <Reveal key={m.phase} delay={i * 0.1}>
              <div className="relative h-full p-6 rounded-2xl border border-slate-200 bg-white card-hover overflow-hidden">
                <div
                  className="absolute -right-8 -top-8 w-28 h-28 rounded-full opacity-10"
                  style={{ background: m.color }}
                />
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">{m.phase}</p>
                <div className="font-display text-4xl font-black tracking-tight mb-1" style={{ color: m.color }}>
                  {m.tam}
                </div>
                <p className="text-sm font-medium text-slate-700">{m.people}</p>
                <p className="text-xs text-slate-400 mt-1">{m.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* ── Why now ── */}
        <Reveal className="mb-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 mb-1">
            <Rocket className="h-5 w-5 text-purple-600" /> Why now
          </h3>
          <p className="text-slate-500 text-sm">Three tailwinds converging at the same moment.</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {WHY_NOW.map((w, i) => {
            const Icon = w.icon;
            return (
              <Reveal key={w.title} delay={i * 0.1}>
                <div className="h-full p-6 rounded-2xl border border-slate-200 bg-white card-hover">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-blue-50 mb-4">
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <h4 className="font-display text-base font-bold text-slate-900 mb-2">{w.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{w.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* ── Business model + unit economics ── */}
        <Reveal className="mb-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 mb-1">
            <PieChart className="h-5 w-5 text-cyan-600" /> Business model
          </h3>
          <p className="text-slate-500 text-sm">Multiple revenue streams with software-led margins.</p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-5 mb-16">
          {/* Revenue streams */}
          <Reveal>
            <div className="h-full p-6 rounded-2xl border border-slate-200 bg-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                Revenue mix · Year 1 (projected)
              </p>
              <div className="space-y-4">
                {REVENUE.map((r) => (
                  <div key={r.stream}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-700">{r.stream}</span>
                      <span className="font-bold text-slate-900">{r.share}</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: r.share }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"
                      />
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{r.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Unit economics */}
          <Reveal delay={0.1}>
            <div className="h-full p-6 rounded-2xl border border-slate-200 bg-gradient-to-b from-blue-50/60 to-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                Unit economics (target)
              </p>
              <div className="grid grid-cols-2 gap-4">
                {UNIT_ECONOMICS.map((u) => (
                  <div key={u.label} className="p-4 rounded-xl border border-slate-200 bg-white">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{u.label}</p>
                    <p className="font-display text-xl font-black text-slate-900 mt-1 leading-tight">{u.value}</p>
                    <p className="text-xs text-slate-400 mt-1">{u.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* ── Traction / status ── */}
        <Reveal className="mb-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 mb-1">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" /> Where we are today
          </h3>
          <p className="text-slate-500 text-sm">Four years of preparation — ready to build and launch.</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-3 mb-16">
          {TRACTION.map((t, i) => (
            <Reveal key={t} delay={i * 0.05}>
              <div className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-white">
                <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-600 leading-relaxed">{t}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* ── The Ask ── */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#0EA5E9] p-8 md:p-10 mb-16">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
            <div className="relative grid lg:grid-cols-2 gap-10 items-start">
              {/* Ask figures */}
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white text-[11px] font-semibold uppercase tracking-wider mb-5">
                  <Target className="h-3.5 w-3.5" /> The Ask
                </div>
                <div className="font-display text-5xl md:text-6xl font-black text-white tracking-tight mb-2">
                  $500K
                </div>
                <p className="text-blue-100 text-lg font-medium mb-6">Seed round · 12–18 month runway</p>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { k: 'Pre-money', v: '$3M–$5M' },
                    { k: 'Equity', v: '10–15%' },
                    { k: 'Instrument', v: 'SAFE / note' },
                  ].map((x) => (
                    <div key={x.k} className="rounded-xl bg-white/10 px-3 py-3 backdrop-blur-sm">
                      <p className="text-[11px] uppercase tracking-wider text-blue-200">{x.k}</p>
                      <p className="font-display text-base font-bold text-white mt-0.5">{x.v}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Use of funds */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-4">Use of funds</p>
                <div className="space-y-3">
                  {USE_OF_FUNDS.map((f) => (
                    <div key={f.item}>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="text-blue-50">{f.item}</span>
                        <span className="font-bold text-white">{f.pct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${f.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                          className="h-full rounded-full bg-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ── Milestones + Vision ── */}
        <div className="grid lg:grid-cols-2 gap-5 mb-16">
          <Reveal>
            <div className="h-full p-6 rounded-2xl border border-slate-200 bg-white">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 mb-5">
                <TrendingUp className="h-5 w-5 text-blue-600" /> 12-month milestones
              </h3>
              <ol className="relative border-l border-slate-200 ml-2 space-y-5">
                {MILESTONES.map((m) => (
                  <li key={m.when} className="ml-5">
                    <span className="absolute -left-[7px] mt-1 h-3 w-3 rounded-full bg-blue-500 ring-4 ring-blue-100" />
                    <p className="text-sm font-bold text-slate-900">{m.when}</p>
                    <p className="text-sm text-slate-500 leading-relaxed">{m.goal}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full p-6 rounded-2xl border border-slate-200 bg-white">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 mb-5">
                <Globe2 className="h-5 w-5 text-purple-600" /> Long-term vision
              </h3>
              <ol className="relative border-l border-slate-200 ml-2 space-y-5">
                {VISION.map((v) => (
                  <li key={v.year} className="ml-5">
                    <span className="absolute -left-[7px] mt-1 h-3 w-3 rounded-full bg-purple-500 ring-4 ring-purple-100" />
                    <p className="text-sm font-bold text-slate-900">{v.year}</p>
                    <p className="text-sm text-slate-500 leading-relaxed">{v.goal}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        {/* ── Contact / CTA ── */}
        <Reveal>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 md:p-10">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                  Let&apos;s build Asia&apos;s trust layer — together.
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  We&apos;re inviting a small group of mission-aligned investors and advisors. The full
                  deck and data room are available on request (NDA optional).
                </p>
                <div className="flex items-center gap-3 mb-1">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-slate-200">
                    <Building2 className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Muhammad Rafi · Founder &amp; CEO</p>
                    <p className="text-xs text-slate-500">EHB Technologies (SMC-Private) Limited</p>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto">
                <div className="space-y-2.5 mb-5">
                  <a
                    href="mailto:rafi.ehb@gmail.com"
                    className="flex items-center gap-3 text-sm text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    <Mail className="h-4 w-4 text-slate-400" /> rafi.ehb@gmail.com
                  </a>
                  <a
                    href="https://wa.me/923464385703"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-slate-400" /> +92 346 4385703 (WhatsApp)
                  </a>
                  <p className="flex items-center gap-3 text-sm text-slate-600">
                    <MapPin className="h-4 w-4 text-slate-400" /> Bahria Enclave, Islamabad, Pakistan
                  </p>
                </div>
                <motion.a
                  href="mailto:rafi.ehb@gmail.com?subject=EHB%20Seed%20Round%20%E2%80%94%20Intro%20Call"
                  className="group inline-flex items-center justify-center gap-2 w-full lg:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-cyan-500 to-blue-600 shadow-md shadow-blue-200 hover:shadow-blue-300 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Request the investor deck
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </motion.a>
              </div>
            </div>

            <p className="mt-8 pt-6 border-t border-slate-200 text-[11px] leading-relaxed text-slate-400">
              Figures marked &ldquo;projected&rdquo; or &ldquo;target&rdquo; are forward-looking estimates for discussion
              purposes only and are not guarantees of future performance. This page is not an offer to
              sell or a solicitation to buy securities.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
