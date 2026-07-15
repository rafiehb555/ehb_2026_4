'use client';

/**
 * /dashboard — Student Dashboard (V1)
 *
 * Per Production Blueprint §8 (6 widgets) + §9 (gamification light)
 * Per Redesign Spec §6 + Integration Plan §6.7 (UserProfileCard)
 *
 * 6 Widgets (LOCKED):
 *   Row 1: Progress % · Weak Areas · Quiz Score
 *   Row 2: Streak · AI Feedback · Recommended
 *   Row 3: Gamification (XP · Badges · Rank)
 *
 * Production wiring (TODO):
 * - GET /api/progress/:userId (overall + per-subject)
 * - GET /api/learn/feedback/aggregate/:userId (👍/👎 ratio)
 * - GET /api/recommendations/:userId
 * - GET /api/gamification/:userId (XP · badges · rank · streak)
 * - WebSocket /dashboard for live KPI updates
 */

import Link from 'next/link';

// ─────────────────────────────────────────────────────────────────────────────
// DEMO DATA · production: replace with API calls
// ─────────────────────────────────────────────────────────────────────────────

const USER = {
  name: 'Salman',
  handle: 'salman_a',
  initials: 'SA',
};

const PROGRESS = {
  overallPct: 45,
  chaptersCompleted: 11,
  chaptersTotal: 24,
  weeklyDelta: 5, // +5% week over week
};

const WEAK_AREAS = [
  { topic: 'Math · Fractions', severity: 'medium' as const },
  { topic: 'Math · Decimals', severity: 'medium' as const },
  { topic: 'Science · Photosynthesis', severity: 'high' as const },
];

const QUIZ_SCORE = {
  current: 78,
  trend: [50, 65, 60, 75, 70, 78], // last 6 weeks
  weeklyDelta: 12, // +12% w/w
};

const STREAK_DAYS = 7;

const AI_FEEDBACK = {
  positivePct: 82,
  helpfulCount: 41,
  confusingCount: 9,
  vsClassAverage: 'above',
};

const RECOMMENDED = [
  { id: 'r1', emoji: '📘', label: 'Math Ch 5 · Decimals', meta: '5 min', href: '/education/learn/math-class5?chapter=5' },
  { id: 'r2', emoji: '❓', label: 'Ch 4 · Practice quiz', meta: '10 q', href: '/education/learn/math-class5?mode=quiz' },
  { id: 'r3', emoji: '📜', label: 'Urdu poetry · 10 min reward', meta: 'fun', href: '/education/learn/urdu-class5' },
];

const XP = 320;
const RANK_IN_CLASS = 34;

const BADGES = [
  { id: 'b1', emoji: '🥉', label: 'First Quiz', earned: true },
  { id: 'b2', emoji: '🔥', label: '3-day', earned: true },
  { id: 'b3', emoji: '🧮', label: 'Math · Bronze', earned: true },
  { id: 'b4', emoji: '💯', label: '100 XP', earned: true },
  { id: 'b5', emoji: '⚡', label: 'Speed', earned: true },
  { id: 'b6', emoji: '🎓', label: '7-day streak', earned: false },
  { id: 'b7', emoji: '🎯', label: 'Math · Silver', earned: false },
  { id: 'b8', emoji: '🏆', label: '100 quiz', earned: false },
  { id: 'b9', emoji: '💎', label: 'All-A', earned: false },
  { id: 'b10', emoji: '👑', label: 'Class top', earned: false },
];

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-[#0C0E1A] text-white">

      {/* HEADER */}
      <header className="border-b border-white/5 bg-[#13162A]/40 sticky top-0 z-40 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-white/60 hover:text-white text-sm">
              ← Home
            </Link>
            <span className="text-white/30">/</span>
            <span className="font-medium text-sm">Dashboard</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-white/60 hidden md:inline">{today}</span>
            <Link
              href="/profile"
              className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] flex items-center justify-center text-sm font-bold hover:scale-105 transition"
              title="My profile"
            >
              {USER.initials}
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="max-w-7xl mx-auto px-6 py-10">

        {/* Greeting */}
        <section className="mb-8 flex items-end justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-1">Aap ka Dashboard</h1>
            <p className="text-white/60">Salam {USER.name} · aap ka progress</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-white/40">Today</div>
            <div className="font-medium text-sm">{today}</div>
          </div>
        </section>

        {/* ─────────────── ROW 1 · 3 widgets ─────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <ProgressWidget {...PROGRESS} />
          <WeakAreasWidget items={WEAK_AREAS} />
          <QuizScoreWidget {...QUIZ_SCORE} />
        </div>

        {/* ─────────────── ROW 2 · 3 widgets ─────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <StreakWidget days={STREAK_DAYS} />
          <AIFeedbackWidget {...AI_FEEDBACK} />
          <RecommendedWidget items={RECOMMENDED} />
        </div>

        {/* ─────────────── ROW 3 · GAMIFICATION ─────────────── */}
        <GamificationRow xp={XP} rank={RANK_IN_CLASS} badges={BADGES} />

        {/* ─────────────── BOTTOM CTAs ─────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <Link
            href="/education/v2"
            className="rounded-xl border border-white/10 bg-[#13162A] p-5 hover:border-[#7B6EF6]/40 transition group"
          >
            <div className="text-2xl mb-2">📚</div>
            <div className="font-semibold mb-1 group-hover:text-[#B8AFFF] transition">Continue learning</div>
            <div className="text-xs text-white/60">Resume Math Ch 4 · Fractions</div>
          </Link>
          <Link
            href="/profile"
            className="rounded-xl border border-white/10 bg-[#13162A] p-5 hover:border-[#7B6EF6]/40 transition group"
          >
            <div className="text-2xl mb-2">👤</div>
            <div className="font-semibold mb-1 group-hover:text-[#B8AFFF] transition">My STL · how to grow</div>
            <div className="text-xs text-white/60">View PSS · CRB · DMO breakdown</div>
          </Link>
          <Link
            href="/ai-marketplace"
            className="rounded-xl border border-white/10 bg-[#13162A] p-5 hover:border-[#7B6EF6]/40 transition group"
          >
            <div className="text-2xl mb-2">🤖</div>
            <div className="font-semibold mb-1 group-hover:text-[#B8AFFF] transition">AI Marketplace</div>
            <div className="text-xs text-white/60">All AI tools · resume · doctor finder</div>
          </Link>
        </div>

      </div>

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

// ═══════════════════════════════════════════════════════════════════════════════
// WIDGETS
// ═══════════════════════════════════════════════════════════════════════════════

function ProgressWidget({ overallPct, chaptersCompleted, chaptersTotal, weeklyDelta }: {
  overallPct: number;
  chaptersCompleted: number;
  chaptersTotal: number;
  weeklyDelta: number;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-6">
      <div className="flex items-center justify-between mb-3">
        <div className="text-[10px] uppercase tracking-wider text-white/40">📈 Progress</div>
        <span className="text-xs text-emerald-400">+{weeklyDelta}% week</span>
      </div>
      <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#7B6EF6] to-[#2BBFA0] bg-clip-text text-transparent">
        {overallPct}%
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-3">
        <div
          className="h-full bg-gradient-to-r from-[#7B6EF6] to-[#2BBFA0] rounded-full transition-all"
          style={{ width: `${overallPct}%` }}
        />
      </div>
      <div className="text-xs text-white/60">
        {chaptersCompleted} of {chaptersTotal} chapters complete
      </div>
    </div>
  );
}

function WeakAreasWidget({ items }: { items: { topic: string; severity: 'low' | 'medium' | 'high' }[] }) {
  // a11y · per Audit Fix #8: text label alongside color (NOT color-only)
  const sevColor = {
    low: 'bg-yellow-400',
    medium: 'bg-amber-400',
    high: 'bg-red-400',
  };
  const sevLabel = { low: 'low severity', medium: 'medium severity', high: 'high severity' };
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-6">
      <div className="flex items-center justify-between mb-3">
        <div className="text-[12px] uppercase tracking-wider text-white/50">🎯 Weak Areas</div>
        <span className="text-xs text-amber-400">Focus needed</span>
      </div>
      <ul className="text-sm space-y-2 mb-4">
        {items.map((item) => (
          <li key={item.topic} className="flex items-center gap-2">
            <span aria-hidden="true" className={`w-2 h-2 rounded-full ${sevColor[item.severity]}`} />
            <span>{item.topic}</span>
            <span className="sr-only">({sevLabel[item.severity]})</span>
          </li>
        ))}
      </ul>
      <button className="text-sm text-[#B8AFFF] font-medium hover:text-white transition">
        Fix It →
      </button>
    </div>
  );
}

function QuizScoreWidget({ current, trend, weeklyDelta }: {
  current: number;
  trend: number[];
  weeklyDelta: number;
}) {
  const max = Math.max(...trend);
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-6">
      <div className="flex items-center justify-between mb-3">
        <div className="text-[10px] uppercase tracking-wider text-white/40">⭐ Quiz Score</div>
        <span className="text-xs text-emerald-400">↑ +{weeklyDelta}% week</span>
      </div>
      <div className="text-4xl font-bold mb-2">{current}%</div>
      <div className="flex items-end gap-1 h-12 mb-2">
        {trend.map((v, i) => (
          <div
            key={i}
            className={`flex-1 rounded transition-all ${
              i === trend.length - 1 ? 'bg-[#7B6EF6]' : 'bg-[#7B6EF6]/30'
            }`}
            style={{ height: `${(v / max) * 100}%` }}
            title={`Week ${i + 1}: ${v}%`}
          />
        ))}
      </div>
      <div className="text-xs text-white/60">Last 6 weeks</div>
    </div>
  );
}

function StreakWidget({ days }: { days: number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-6">
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-3">🔥 Learning Streak</div>
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-5xl font-bold">{days}</span>
        <span className="text-white/60">days</span>
      </div>
      <div className="text-sm text-amber-400 mb-3">Don't break the chain!</div>
      <div className="flex gap-1">
        {Array.from({ length: Math.min(days, 7) }).map((_, i) => (
          <div
            key={i}
            className="w-7 h-7 rounded-md bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-sm"
          >
            🔥
          </div>
        ))}
      </div>
    </div>
  );
}

function AIFeedbackWidget({ positivePct, helpfulCount, confusingCount, vsClassAverage }: {
  positivePct: number;
  helpfulCount: number;
  confusingCount: number;
  vsClassAverage: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-6">
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-3">👍 AI Feedback</div>
      <div className="text-4xl font-bold mb-2 text-emerald-400">{positivePct}%</div>
      <div className="text-sm text-white/60 mb-3">positive feedback this week</div>
      <div className="flex justify-between text-xs mb-3">
        <span className="text-emerald-400">👍 {helpfulCount} helpful</span>
        <span className="text-white/60">👎 {confusingCount} confusing</span>
      </div>
      {vsClassAverage === 'above' && (
        <div className="text-xs text-emerald-400 bg-emerald-500/10 rounded px-3 py-1.5 inline-block border border-emerald-500/30">
          Above class average!
        </div>
      )}
    </div>
  );
}

function RecommendedWidget({ items }: { items: typeof RECOMMENDED }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-6">
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-3">💡 AI Recommended</div>
      <ul className="text-sm space-y-3">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className="flex items-center gap-2 hover:text-[#B8AFFF] transition group"
            >
              <span>{item.emoji}</span>
              <span className="flex-1">{item.label}</span>
              <span className="text-xs text-white/40 group-hover:text-white/60">{item.meta}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/ai-marketplace"
        className="text-xs text-[#B8AFFF] font-medium hover:text-white transition mt-3 block"
      >
        See more from AI →
      </Link>
    </div>
  );
}

function GamificationRow({ xp, rank, badges }: {
  xp: number;
  rank: number;
  badges: typeof BADGES;
}) {
  const earnedCount = badges.filter((b) => b.earned).length;

  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-6">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h2 className="text-lg font-semibold">🏆 Gamification</h2>
        <div className="text-sm text-white/60 flex gap-3 flex-wrap">
          <span>XP <strong className="text-amber-400">{xp}</strong></span>
          <span>·</span>
          <span>Rank <strong>#{rank}</strong> in your class</span>
          <span>·</span>
          <span>Badges <strong>{earnedCount}/{badges.length}</strong></span>
        </div>
      </div>
      <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
        {badges.map((b) => (
          <div key={b.id} className="text-center">
            <div
              className={`w-12 h-12 rounded-xl mx-auto flex items-center justify-center text-2xl transition ${
                b.earned
                  ? 'bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg'
                  : 'bg-white/5 opacity-40'
              }`}
              title={b.label}
            >
              {b.emoji}
            </div>
            <div className={`text-xs mt-1 ${b.earned ? 'text-white/70' : 'text-white/30'}`}>
              {b.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
