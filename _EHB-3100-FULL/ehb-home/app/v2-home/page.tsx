'use client';

/**
 * / (root home V2) — EHB AI · AI-Native Operating System
 *
 * Per Redesign Spec v1.0 §3 (Page 1 Home · AI-first hero) +
 *     AI-Ocean Topology Lock v1.0 +
 *     Production Blueprint §0 (north star)
 *
 * V1 hero changes (vs old EHB super-app home):
 * - AI Search Bar centerpiece (replaces industries grid as hero)
 * - Voice button + 6 suggestion chips
 * - Industries grid demoted to row 2 · only Education ACTIVE
 * - 14 other industries shown as "Coming Phase 2/3" cards
 * - 3 "Why EHB AI" cards
 * - 4-step "How it works"
 * - Footer
 *
 * Drop-in route: when dev team ready, rename folder to replace
 * apps/web/app/page.tsx (existing premium home).
 *
 * Production wiring:
 * - Wire search bar to POST /api/ai/route (intent classify)
 * - Wire voice button to mic permission + Web Speech API
 * - Wire suggestion chips to deep-link to relevant industry/AI tool
 * - Wire login state to show "Welcome back · resume" instead of generic hero
 */

import { useState } from 'react';
import Link from 'next/link';

// ─────────────────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────────────────

const SUGGESTION_CHIPS = [
  { emoji: '📚', label: 'Padhao mujhe', href: '/education/v2' },
  { emoji: '🧮', label: 'Math fractions', href: '/education/learn/math-class5' },
  { emoji: '📖', label: 'Urdu kalam', href: '/education/learn/urdu-class5' },
  { emoji: '🔬', label: 'Science Class 9', href: '/education/v2' },
  { emoji: '⚡', label: 'Crash course', href: '/education/learn/math-class5?mode=crash' },
  { emoji: '❓', label: 'STL kya hai?', href: '/concepts' },
];

interface Industry {
  id: string;
  emoji: string;
  brand: string;
  status: 'active' | 'phase2' | 'phase3' | 'phase4';
  description?: string;
  href?: string;
}

const INDUSTRIES: Industry[] = [
  // ACTIVE V1
  {
    id: 'edu',
    emoji: '📚',
    brand: 'EHB Education AI',
    status: 'active',
    description: 'AI tutor · adaptive learning · 8 modes',
    href: '/education/v2',
  },
  {
    id: 'its',
    emoji: '💻',
    brand: 'EHB Dev AI',
    status: 'active',
    description: 'Code · debug · review · already live',
    href: '/dev-ai',
  },
  // Phase 2 (Year 2)
  { id: 'hlt', emoji: '🩺', brand: 'EHB Medical AI', status: 'phase2' },
  { id: 'ols', emoji: '⚖️', brand: 'EHB Legal AI', status: 'phase2' },
  { id: 'jps', emoji: '💼', brand: 'EHB Career AI', status: 'phase2' },
  { id: 'biz', emoji: '🏪', brand: 'EHB Business AI', status: 'phase2' },
  { id: 'fin', emoji: '💰', brand: 'EHB Finance AI', status: 'phase2' },
  // Phase 3 (Year 3)
  { id: 'ins', emoji: '🛡️', brand: 'EHB Insurance AI', status: 'phase3' },
  { id: 're', emoji: '🏠', brand: 'EHB Property AI', status: 'phase3' },
  { id: 'trv', emoji: '✈️', brand: 'EHB Travel AI', status: 'phase3' },
  { id: 'log', emoji: '🚚', brand: 'EHB Logistics AI', status: 'phase3' },
  // Phase 4
  { id: 'tel', emoji: '📡', brand: 'EHB Telecom AI', status: 'phase4' },
  { id: 'fit', emoji: '🏋️', brand: 'EHB Fitness AI', status: 'phase4' },
  { id: 'bty', emoji: '💄', brand: 'EHB Beauty AI', status: 'phase4' },
  { id: 'aut', emoji: '🚗', brand: 'EHB Auto AI', status: 'phase4' },
];

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function HomeV2() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    // Production: POST /api/ai/route { intent: searchQuery } → redirect to result
    console.log('[home] search:', searchQuery);
    window.location.href = `/ai-marketplace?q=${encodeURIComponent(searchQuery)}`;
  }

  function toggleVoice() {
    setIsListening((v) => !v);
    // Production: navigator.mediaDevices.getUserMedia + Web Speech API
    console.log('[home] voice toggle:', !isListening);
  }

  return (
    <div className="min-h-screen bg-[#0C0E1A] text-white">

      {/* ─────────────── TOP NAV ─────────────── */}
      <nav className="border-b border-white/5 bg-[#13162A]/30 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] flex items-center justify-center text-xl">
              🌊
            </div>
            <div>
              <div className="font-bold">EHB AI</div>
              <div className="text-[10px] text-white/40">AI-Native OS</div>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <button className="text-sm text-white/60 hover:text-white">🇵🇰 PK · 🌐 EN</button>
            <Link
              href="/login"
              className="text-sm text-white/70 hover:text-white px-3 py-1.5"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-1.5 rounded-lg bg-[#7B6EF6] hover:bg-[#9384FF] text-white text-sm font-medium"
            >
              Sign up
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6">

        {/* ─────────────── HERO (AI search bar centerpiece) ─────────────── */}
        <section className="text-center py-16 md:py-24">
          <div className="inline-block px-4 py-1 rounded-full bg-[#7B6EF6]/10 border border-[#7B6EF6]/30 text-sm text-[#B8AFFF] mb-6">
            🌊 AI-Native Operating System · Phase 1 Pakistan
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-3 bg-gradient-to-r from-[#7B6EF6] to-[#2BBFA0] bg-clip-text text-transparent">
            EHB AI
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-12">
            AI for Every Pakistani · One Platform · Unlimited Learning
          </p>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            className="max-w-3xl mx-auto rounded-2xl border border-white/10 bg-[#13162A] p-2 flex items-center gap-2"
            style={{ boxShadow: '0 0 32px rgba(123,110,246,0.3)' }}
          >
            <button
              type="button"
              onClick={toggleVoice}
              className={`p-3 rounded-lg transition ${
                isListening
                  ? 'bg-red-500/20 hover:bg-red-500/30'
                  : 'hover:bg-white/5'
              }`}
              title="Voice input · Roman Urdu/English"
              aria-label="Voice input"
            >
              <span className="text-2xl">{isListening ? '🔴' : '🎤'}</span>
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Aap kya seekhna chahte hain?"
              className="flex-1 bg-transparent outline-none px-4 py-3 text-base md:text-lg text-white placeholder-white/40"
            />
            <button
              type="submit"
              className="bg-[#7B6EF6] hover:bg-[#9384FF] px-5 md:px-6 py-3 rounded-lg font-medium text-sm md:text-base transition"
            >
              <span className="hidden md:inline">🔍 Search</span>
              <span className="md:hidden">🔍</span>
            </button>
          </form>

          {/* Suggestion chips */}
          <div className="flex gap-2 justify-center mt-6 flex-wrap">
            {SUGGESTION_CHIPS.map((chip) => (
              <Link
                key={chip.label}
                href={chip.href}
                className="px-4 py-2 rounded-full bg-[#7B6EF6]/10 border border-[#7B6EF6]/30 text-[#B8AFFF] text-sm hover:bg-[#7B6EF6]/20 hover:border-[#7B6EF6]/60 transition"
              >
                {chip.emoji} {chip.label}
              </Link>
            ))}
          </div>
        </section>

        {/* ─────────────── INDUSTRIES (demoted to row 2) ─────────────── */}
        <section className="py-12">
          <h2 className="text-2xl md:text-3xl font-semibold mb-2">Apni industry chunein</h2>
          <p className="text-sm text-white/50 mb-8">
            V1: Education AI active · 14 more industries Phase 2-4 me activate hongi
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {INDUSTRIES.map((ind) => (
              <IndustryCard key={ind.id} {...ind} />
            ))}
          </div>
        </section>

        {/* ─────────────── WHY EHB AI ─────────────── */}
        <section className="py-12">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">
            Why EHB AI?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <WhyCard
              emoji="🧠"
              title="Teacher feel · NOT chatbot"
              description="Aap ka AI Pakistani teacher ki tarah baat karta hai · Roman Urdu · simple words · real-life examples (ammi · roti · biryani · cricket)."
            />
            <WhyCard
              emoji="🇵🇰"
              title="Pakistan-first"
              description="UR + EN + Roman UR · FBISE/PCTB curriculum · cultural context · designed for Pakistan from day 1."
            />
            <WhyCard
              emoji="🔒"
              title="Trust-verified"
              description="STL system · CRB cert · DMO governance · humans final authority forever · sensitive subjects → human queue."
            />
          </div>
        </section>

        {/* ─────────────── HOW IT WORKS ─────────────── */}
        <section className="py-12">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">
            How it works · 4 simple steps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StepCard num={1} title="Sign up" description="60-second conversational signup · phone OTP · skip KYC for V1." />
            <StepCard num={2} title="Pick subject" description="Education · Math · Science · Urdu · 6 subjects in Class 5 ready." />
            <StepCard num={3} title="AI tutors you" description="3-panel learning page · AI Teacher always in side panel · 8 modes." />
            <StepCard num={4} title="Quiz · grow" description="Adaptive quiz · weak-area detection · streak counter · STL coach." />
          </div>
          <div className="text-center mt-10">
            <Link
              href="/register"
              className="inline-block px-8 py-3 rounded-lg bg-[#7B6EF6] hover:bg-[#9384FF] text-white text-base font-medium transition"
            >
              Sign up free · 100-500 user pilot
            </Link>
            <div className="text-xs text-white/40 mt-3">
              Islamabad + Rawalpindi · Pakistan · 6-month MVP launch
            </div>
          </div>
        </section>

        {/* ─────────────── FOOTER ─────────────── */}
        <footer className="border-t border-white/5 py-12 mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] flex items-center justify-center">🌊</div>
                <div className="font-bold">EHB AI</div>
              </div>
              <p className="text-xs text-white/40 leading-relaxed">
                EHB Technologies (Pvt.) Ltd. · Pakistan · AI-Native Operating System
              </p>
            </div>
            <div>
              <div className="text-white/60 mb-2 font-medium">Product</div>
              <ul className="space-y-1.5 text-xs text-white/40">
                <li><Link href="/education/v2" className="hover:text-white">Education AI</Link></li>
                <li><Link href="/dev-ai" className="hover:text-white">EHB Dev AI</Link></li>
                <li><Link href="/ai-marketplace" className="hover:text-white">AI Marketplace</Link></li>
                <li><Link href="/franchise" className="hover:text-white">Franchise</Link></li>
              </ul>
            </div>
            <div>
              <div className="text-white/60 mb-2 font-medium">Learn</div>
              <ul className="space-y-1.5 text-xs text-white/40">
                <li><Link href="/concepts" className="hover:text-white">Concepts</Link></li>
                <li><Link href="/how-it-works" className="hover:text-white">How it works</Link></li>
                <li><Link href="/stl" className="hover:text-white">STL system</Link></li>
              </ul>
            </div>
            <div>
              <div className="text-white/60 mb-2 font-medium">Legal</div>
              <ul className="space-y-1.5 text-xs text-white/40">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Child safeguarding</a></li>
                <li><a href="#" className="hover:text-white">PDP compliant</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center mt-10 text-xs text-white/30">
            © 2026 EHB Technologies (Pvt.) Ltd. · Made in Pakistan 🇵🇰
          </div>
        </footer>

      </main>

      {/* ─────────────── FLOATING AI WIDGET ─────────────── */}
      <button
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] text-2xl shadow-2xl hover:scale-110 transition z-30"
        style={{ boxShadow: '0 8px 32px rgba(123,110,246,0.3)' }}
        title="Ask EHB AI anything"
        aria-label="Open AI Widget"
      >
        🤖
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function IndustryCard({ emoji, brand, status, description, href }: Industry) {
  const isActive = status === 'active';
  const phaseLabel = {
    active: 'ACTIVE',
    phase2: 'Phase 2 · 2027',
    phase3: 'Phase 3 · 2028',
    phase4: 'Phase 4 · 2029',
  }[status];

  if (isActive && href) {
    return (
      <Link
        href={href}
        className="rounded-xl border border-white/10 bg-[#13162A] p-4 hover:border-[#7B6EF6]/40 hover:-translate-y-0.5 transition group"
      >
        <div className="text-3xl mb-2">{emoji}</div>
        <div className="font-semibold text-sm mb-1 group-hover:text-[#B8AFFF] transition">{brand}</div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-[10px] text-emerald-400 font-semibold">{phaseLabel}</span>
        </div>
        {description && (
          <div className="text-[11px] text-white/40 mt-2 leading-relaxed">{description}</div>
        )}
      </Link>
    );
  }

  return (
    <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-4 opacity-50">
      <div className="text-3xl mb-2 grayscale">{emoji}</div>
      <div className="font-semibold text-sm mb-1 text-white/50">{brand}</div>
      <div className="text-[10px] text-white/30">{phaseLabel}</div>
    </div>
  );
}

function WhyCard({ emoji, title, description }: { emoji: string; title: string; description: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-6">
      <div className="text-3xl mb-3">{emoji}</div>
      <h3 className="font-semibold mb-2 text-white">{title}</h3>
      <p className="text-sm text-white/60 leading-relaxed">{description}</p>
    </div>
  );
}

function StepCard({ num, title, description }: { num: number; title: string; description: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-5 relative">
      <div className="absolute top-4 right-4 text-3xl font-bold text-white/10">{num}</div>
      <div className="font-semibold mb-2 text-white">{title}</div>
      <div className="text-xs text-white/60 leading-relaxed">{description}</div>
    </div>
  );
}
