'use client';

/**
 * /ai-marketplace/v2 — AI Marketplace V2 (redesign)
 *
 * Per File 3 §5 (AI Marketplace structure) +
 *     File 2 §5 (3 paths) +
 *     Production Blueprint §10 (AI tool gating)
 *
 * Layout:
 * - Conversational hero (search bar + voice + suggestion chips)
 * - 5 use-case sections (Match · Detect · Generate · Analyze · Answer)
 * - Each section · multiple AIToolCard with STL gating
 *
 * Drop-in route /ai-marketplace/v2 · dev team can rename to replace existing.
 *
 * Production wiring (TODO):
 * - POST /api/ai/route { intent } → routes to relevant section
 * - GET /api/ai-tools (list available · STL-aware)
 * - User STL fetched from /api/users/me
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AIToolCard } from '@/components/stl/StlCards';

// ─────────────────────────────────────────────────────────────────────────────
// 5 USE-CASE SECTIONS · LOCKED per File 3 §5.3
// ─────────────────────────────────────────────────────────────────────────────

interface AITool {
  id: string;
  name: string;
  emoji: string;
  description: string;
  minStl: number;
  freeQuotaPerDay?: number;
  paidTier?: string;
  sourceStl?: number;
  href: string;
  industry?: string;
  isLive?: boolean;
}

const SECTIONS: { id: string; label: string; emoji: string; description: string; tools: AITool[] }[] = [
  {
    id: 'match',
    label: 'Match',
    emoji: '🎯',
    description: 'Find the right person · service · job · tutor · doctor',
    tools: [
      {
        id: 'find-tutor',
        name: 'Find a Tutor',
        emoji: '👨‍🏫',
        description: 'AI matches you with the perfect tutor based on subject · level · location · budget · STL.',
        minStl: 1,
        freeQuotaPerDay: 5,
        paidTier: 'Pro',
        sourceStl: 7,
        href: '/ai-marketplace/v2/find-tutor',
        industry: 'Education',
        isLive: true,
      },
      {
        id: 'find-doctor',
        name: 'Find a Doctor',
        emoji: '🩺',
        description: 'AI ranks doctors by specialty · STL · location · ratings (Phase 2 · Medical AI).',
        minStl: 1,
        freeQuotaPerDay: 3,
        paidTier: 'Pro',
        sourceStl: 8,
        href: '/ai-marketplace/v2/find-doctor',
        industry: 'Health · Phase 2',
      },
      {
        id: 'find-lawyer',
        name: 'Find a Lawyer',
        emoji: '⚖️',
        description: 'Match with verified lawyers · case-type aware · Bar Council CRB cert (Phase 2).',
        minStl: 2,
        freeQuotaPerDay: 2,
        paidTier: 'Pro+',
        sourceStl: 8,
        href: '/ai-marketplace/v2/find-lawyer',
        industry: 'Legal · Phase 2',
      },
      {
        id: 'job-match',
        name: 'Job Match (Career AI)',
        emoji: '💼',
        description: 'AI ranks jobs based on your skills · STL · location preferences (Phase 2).',
        minStl: 1,
        freeQuotaPerDay: 5,
        paidTier: 'Pro',
        sourceStl: 7,
        href: '/ai-marketplace/v2/job-match',
        industry: 'JPS · Phase 2',
      },
      {
        id: 'rider-match',
        name: 'Rider Match',
        emoji: '🛵',
        description: 'AI route-optimized rider assignment for delivery · ETA prediction.',
        minStl: 3,
        freeQuotaPerDay: null,
        paidTier: 'Business',
        sourceStl: 6,
        href: '/ai-marketplace/v2/rider-match',
        industry: 'Logistics · Phase 3',
      },
    ],
  },
  {
    id: 'detect',
    label: 'Detect',
    emoji: '🔍',
    description: 'Spot fraud · weak topics · anomalies · risks · misses',
    tools: [
      {
        id: 'fraud-scan',
        name: 'Fraud Detector',
        emoji: '🚨',
        description: 'AI scans listings · transactions · accounts for fraud signals (sellers + admin only).',
        minStl: 4,
        freeQuotaPerDay: 10,
        paidTier: 'Business',
        sourceStl: 9,
        href: '/ai-marketplace/v2/fraud-scan',
      },
      {
        id: 'weak-area',
        name: 'Weak Area Finder',
        emoji: '🎯',
        description: 'AI analyzes your quiz history · surfaces topics you struggle with + revision plan.',
        minStl: 1,
        freeQuotaPerDay: null,
        paidTier: 'Free',
        sourceStl: 7,
        href: '/dashboard',
        industry: 'Education',
        isLive: true,
      },
      {
        id: 'anomaly-alert',
        name: 'Anomaly Alerter (Founder)',
        emoji: '📡',
        description: 'AI alerts on cost overruns · NPS drops · fraud clusters (Founder + GOC only).',
        minStl: 9,
        freeQuotaPerDay: null,
        paidTier: 'Founder',
        sourceStl: 10,
        href: '/founder',
      },
      {
        id: 'plagiarism',
        name: 'Plagiarism Check',
        emoji: '🔎',
        description: 'AI detects copied content in essays · listings · job applications · papers.',
        minStl: 3,
        freeQuotaPerDay: 3,
        paidTier: 'Pro',
        sourceStl: 8,
        href: '/ai-marketplace/v2/plagiarism',
        industry: 'Education',
      },
    ],
  },
  {
    id: 'generate',
    label: 'Generate',
    emoji: '✨',
    description: 'AI creates content · resume · listing · lesson plan · contract',
    tools: [
      {
        id: 'resume-builder',
        name: 'AI Resume Builder',
        emoji: '📄',
        description: 'Generate ATS-optimized resume + cover letter · per job (Career AI · Phase 2).',
        minStl: 4,
        freeQuotaPerDay: 1,
        paidTier: 'Business',
        sourceStl: 7,
        href: '/ai-marketplace/v2/resume-builder',
        industry: 'JPS · Phase 2',
      },
      {
        id: 'lesson-plan',
        name: 'Lesson Plan Drafter',
        emoji: '📝',
        description: 'AI drafts lesson plans from curriculum · for tutors · 5-min prep instead of 2 hours.',
        minStl: 4,
        freeQuotaPerDay: 5,
        paidTier: 'Pro',
        sourceStl: 7,
        href: '/ai-marketplace/v2/lesson-plan',
        industry: 'Education',
        isLive: true,
      },
      {
        id: 'listing-optimizer',
        name: 'Listing Optimizer',
        emoji: '🏷️',
        description: 'AI optimizes GoSellr listings · title · description · keywords · pricing suggestions.',
        minStl: 3,
        freeQuotaPerDay: 3,
        paidTier: 'Pro',
        sourceStl: 7,
        href: '/ai-marketplace/v2/listing-optimizer',
        industry: 'Business · Phase 2',
      },
      {
        id: 'contract-drafter',
        name: 'Contract Drafter',
        emoji: '📋',
        description: 'AI drafts NDA · service contracts · letters (Legal AI · Phase 2 · always lawyer review).',
        minStl: 5,
        freeQuotaPerDay: 1,
        paidTier: 'Pro+',
        sourceStl: 8,
        href: '/ai-marketplace/v2/contract-drafter',
        industry: 'Legal · Phase 2',
      },
      {
        id: 'parent-message',
        name: 'Parent Message Drafter',
        emoji: '💌',
        description: 'AI drafts personalized progress messages for parents · in Urdu/English/Roman.',
        minStl: 4,
        freeQuotaPerDay: 10,
        paidTier: 'Pro',
        sourceStl: 7,
        href: '/ai-marketplace/v2/parent-message',
        industry: 'Education',
      },
    ],
  },
  {
    id: 'analyze',
    label: 'Analyze',
    emoji: '📊',
    description: 'AI analyzes data · feedback · listings · trends',
    tools: [
      {
        id: 'listing-checker',
        name: 'Listing Quality Checker',
        emoji: '🎯',
        description: 'AI scores your GoSellr listing 0-100 + 3 suggestions to improve · paste & get score.',
        minStl: 1,
        freeQuotaPerDay: 3,
        paidTier: 'Pro',
        sourceStl: 7,
        href: '/ai-marketplace/v2/listing-checker',
        industry: 'Business',
        isLive: true,
      },
      {
        id: 'review-summary',
        name: 'Review Sentiment',
        emoji: '💬',
        description: 'AI summarizes 100 reviews into 3 lines + sentiment breakdown.',
        minStl: 3,
        freeQuotaPerDay: 5,
        paidTier: 'Pro',
        sourceStl: 7,
        href: '/ai-marketplace/v2/review-summary',
      },
      {
        id: 'salary-advisor',
        name: 'Salary Advisor',
        emoji: '💰',
        description: 'AI shows what people in your skill+location earn · negotiation tips (Career AI).',
        minStl: 3,
        freeQuotaPerDay: 3,
        paidTier: 'Pro',
        sourceStl: 7,
        href: '/ai-marketplace/v2/salary-advisor',
        industry: 'JPS · Phase 2',
      },
      {
        id: 'trend-analyzer',
        name: 'Industry Trend Analyzer',
        emoji: '📈',
        description: 'AI analyzes Pakistani market trends · pricing · demand by industry.',
        minStl: 5,
        freeQuotaPerDay: 2,
        paidTier: 'Business+',
        sourceStl: 8,
        href: '/ai-marketplace/v2/trend-analyzer',
      },
    ],
  },
  {
    id: 'answer',
    label: 'Answer',
    emoji: '💭',
    description: 'AI explains · summarizes · tutors · advises',
    tools: [
      {
        id: 'ehb-tutor',
        name: 'EHB AI Tutor (8 modes)',
        emoji: '🤖',
        description: 'Explain · ELI5 · Crash · Summary · Quiz · Ask · Weak · Notes · all in one teacher.',
        minStl: 1,
        freeQuotaPerDay: 3,
        paidTier: 'Free L1+',
        sourceStl: 8,
        href: '/education/learn/math-class5',
        industry: 'Education',
        isLive: true,
      },
      {
        id: 'concept-bot',
        name: 'EHB Concepts Q&A',
        emoji: '🧠',
        description: 'Ask anything about EHB · STL · CRB · DMO · franchise · in plain Urdu.',
        minStl: 1,
        freeQuotaPerDay: null,
        paidTier: 'Free',
        sourceStl: 9,
        href: '/concepts',
        isLive: true,
      },
      {
        id: 'crash-course',
        name: 'Crash Course (any subject)',
        emoji: '⚡',
        description: '2-minute compressed priority list · for any subject · perfect before exams.',
        minStl: 1,
        freeQuotaPerDay: 5,
        paidTier: 'Pro',
        sourceStl: 7,
        href: '/education/learn/math-class5?mode=crash',
        industry: 'Education',
        isLive: true,
      },
      {
        id: 'stl-coach',
        name: 'STL Coach',
        emoji: '🎓',
        description: 'AI explains your STL · suggests improvement path · personal trust strategy.',
        minStl: 1,
        freeQuotaPerDay: null,
        paidTier: 'Free',
        sourceStl: 8,
        href: '/profile',
        isLive: true,
      },
      {
        id: 'symptom-checker',
        name: 'Symptom Checker',
        emoji: '🩺',
        description: 'AI guides through symptoms · routes to doctor · NEVER diagnoses (Medical AI · Phase 2).',
        minStl: 2,
        freeQuotaPerDay: 3,
        paidTier: 'Pro',
        sourceStl: 9,
        href: '/ai-marketplace/v2/symptom-checker',
        industry: 'Health · Phase 2',
      },
    ],
  },
];

const SUGGESTION_CHIPS = [
  { emoji: '👨‍🏫', label: 'Find me a tutor', sectionId: 'match' },
  { emoji: '🩺', label: 'Find a doctor', sectionId: 'match' },
  { emoji: '📄', label: 'Build my resume', sectionId: 'generate' },
  { emoji: '🎯', label: 'Check my listing', sectionId: 'analyze' },
  { emoji: '🤖', label: 'Tutor me · Math', sectionId: 'answer' },
  { emoji: '🎓', label: 'Improve my STL', sectionId: 'answer' },
];

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function AIMarketplaceV2() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

  // Production: get from session
  const currentUserStl = 4;

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    // Production: POST /api/ai/route { intent: searchQuery } → redirect to result
    console.log('[ai-marketplace] search:', searchQuery);
    // Demo: scroll to "Answer" section if AI-related search
    const section = document.getElementById('section-answer');
    section?.scrollIntoView({ behavior: 'smooth' });
  }

  function scrollToSection(id: string) {
    setActiveSectionId(id);
    const el = document.getElementById(`section-${id}`);
    el?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-[#0C0E1A] text-white">

      {/* HEADER */}
      <header className="border-b border-white/5 bg-[#13162A]/40 sticky top-0 z-40 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] flex items-center justify-center text-xl">
              🤖
            </div>
            <div>
              <div className="font-bold group-hover:text-[#B8AFFF] transition">EHB AI Marketplace</div>
              <div className="text-[10px] text-white/40">All AI tools · STL-aware</div>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm text-white/60 hover:text-white">
              Dashboard
            </Link>
            <Link href="/profile" className="text-sm text-white/60 hover:text-white">
              Profile
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6">

        {/* HERO · conversational */}
        <section className="text-center py-12 md:py-16">
          <div className="inline-block px-4 py-1 rounded-full bg-[#7B6EF6]/10 border border-[#7B6EF6]/30 text-sm text-[#B8AFFF] mb-4">
            🌊 AI-Native Operating System · {SECTIONS.reduce((a, s) => a + s.tools.length, 0)} AI tools
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Ask AI <span className="bg-gradient-to-r from-[#7B6EF6] to-[#2BBFA0] bg-clip-text text-transparent">anything</span>
          </h1>
          <p className="text-base md:text-lg text-white/60 mb-10">
            Match · Detect · Generate · Analyze · Answer · all in one place
          </p>

          <form
            onSubmit={handleSearch}
            className="max-w-3xl mx-auto rounded-2xl border border-white/10 bg-[#13162A] p-2 flex items-center gap-2"
            style={{ boxShadow: '0 0 32px rgba(123,110,246,0.25)' }}
          >
            <button
              type="button"
              className="p-3 rounded-lg hover:bg-white/5 transition"
              title="Voice input"
              aria-label="Voice input"
            >
              <span className="text-2xl">🎤</span>
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Mujhe doctor dhoondho... · resume bana do... · listing check karo..."
              className="flex-1 bg-transparent outline-none px-4 py-3 text-sm md:text-base text-white placeholder-white/40"
            />
            <button
              type="submit"
              className="bg-[#7B6EF6] hover:bg-[#9384FF] px-5 md:px-6 py-3 rounded-lg font-medium text-sm transition"
            >
              <span className="hidden md:inline">🔍 Ask AI</span>
              <span className="md:hidden">🔍</span>
            </button>
          </form>

          <div className="flex gap-2 justify-center mt-6 flex-wrap">
            {SUGGESTION_CHIPS.map((chip) => (
              <button
                key={chip.label}
                onClick={() => scrollToSection(chip.sectionId)}
                className="px-4 py-2 rounded-full bg-[#7B6EF6]/10 border border-[#7B6EF6]/30 text-[#B8AFFF] text-sm hover:bg-[#7B6EF6]/20 transition"
              >
                {chip.emoji} {chip.label}
              </button>
            ))}
          </div>
        </section>

        {/* SECTION NAV (sticky) */}
        <nav className="sticky top-16 z-30 border-b border-white/5 bg-[#0C0E1A]/80 backdrop-blur py-3 mb-8">
          <div className="flex gap-2 overflow-x-auto">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollToSection(s.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap border transition ${
                  activeSectionId === s.id
                    ? 'bg-[#7B6EF6]/30 border-[#7B6EF6] text-white'
                    : 'bg-white/5 border-white/10 text-white/70 hover:border-[#7B6EF6]/40'
                }`}
              >
                {s.emoji} {s.label}
                <span className="ml-2 text-xs text-white/40">{s.tools.length}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* 5 USE-CASE SECTIONS */}
        {SECTIONS.map((section) => (
          <section
            key={section.id}
            id={`section-${section.id}`}
            className="mb-12 scroll-mt-32"
          >
            <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-1">
                  {section.emoji} {section.label}
                </h2>
                <p className="text-white/60 text-sm">{section.description}</p>
              </div>
              <div className="text-xs text-white/40">
                {section.tools.length} tools · {section.tools.filter((t) => t.isLive).length} live
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.tools.map((tool) => (
                <div key={tool.id} className="relative">
                  <AIToolCard
                    id={tool.id}
                    name={tool.name}
                    emoji={tool.emoji}
                    description={tool.description}
                    minStl={tool.minStl}
                    freeQuotaPerDay={tool.freeQuotaPerDay ?? undefined}
                    paidTier={tool.paidTier}
                    sourceStl={tool.sourceStl}
                    currentUserStl={currentUserStl}
                    onTry={() => router.push(tool.href)}
                  />
                  {tool.industry && (
                    <span className="absolute top-3 left-3 text-[10px] px-2 py-0.5 rounded-full bg-black/40 text-white/60 backdrop-blur">
                      {tool.industry}
                    </span>
                  )}
                  {tool.isLive && (
                    <span className="absolute top-3 right-3 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      live
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* BOTTOM CTAs */}
        <section className="mt-16 mb-12">
          <div className="rounded-2xl border border-[#7B6EF6]/20 bg-gradient-to-br from-[#7B6EF6]/10 to-[#2BBFA0]/5 p-8 text-center"
            style={{ boxShadow: '0 0 32px rgba(123,110,246,0.2)' }}
          >
            <div className="text-3xl mb-3">🚀</div>
            <h2 className="text-2xl font-bold mb-2">Aap apna khud ka AI tool list karwana chahte hain?</h2>
            <p className="text-white/60 mb-6 max-w-2xl mx-auto">
              EHB AI Marketplace 3rd-party tools ka home banayega Phase 2 me. Founder pre-approval · CRB-cert · trust verification se guzar kar AI tools list ho sakte hain.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link
                href="/ai-marketplace/list"
                className="px-5 py-2.5 rounded-lg bg-[#7B6EF6] hover:bg-[#9384FF] text-white font-medium text-sm"
              >
                Apply to list (Phase 2) →
              </Link>
              <Link
                href="/concepts"
                className="px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white text-sm"
              >
                Learn more about EHB AI
              </Link>
            </div>
          </div>
        </section>

      </main>

      {/* Floating AI widget */}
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
