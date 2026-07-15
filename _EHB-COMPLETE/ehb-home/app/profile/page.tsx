'use client';

/**
 * /profile — User Profile (V1)
 *
 * Per Integration Plan §6.7 (User Profile Card · STL display) +
 *     Production Blueprint §10 (AI Memory Strategy) +
 *     File 2 §2 (User Stories: "How to grow my STL?")
 *
 * Sections:
 * - Hero: UserProfileCard (with "★ YOU" badge)
 * - Quick stats (streak · session time · last login · member since)
 * - STL Improvement Path (AI Coach with action steps)
 * - Recent activity timeline
 * - Settings + privacy controls
 *
 * Production wiring (TODO):
 * - GET /api/users/me (full user object)
 * - GET /api/stl/breakdown/:userId (PSS · CRB · DMO details)
 * - GET /api/stl/improvement-path/:userId (AI-suggested steps)
 * - GET /api/activity/:userId (recent events)
 * - PATCH /api/users/me (settings updates)
 */

import { useState } from 'react';
import Link from 'next/link';
import { UserProfileCard } from '@/components/stl/StlCards';
import {
  suggestImprovementPath,
  type ImprovementStep,
  type StlComponents,
  computeMinChain,
  levelName,
} from '@/lib/stl/min-chain';

// ─────────────────────────────────────────────────────────────────────────────
// DEMO DATA · production: replace with API calls
// ─────────────────────────────────────────────────────────────────────────────

const USER_PROFILE = {
  userId: 'user-salman',
  name: 'Salman Ahmad',
  handle: 'salman_a',
  pss: 4,
  pssDetails: 'CNIC ✓ · address ✓',
  crb: 2,
  crbCertCount: 1,
  dmo: 8,
  dmoStatus: 'clean' as const,
  memberSince: 'Apr 2026',
  streak: 7,
  badgesEarned: 5,
  badgesTotal: 10,
};

const QUICK_STATS = {
  totalSessions: 47,
  totalLearningHours: 23.5,
  avgSessionMinutes: 30,
  lastLogin: '2 hours ago',
  totalQuizzes: 38,
  avgQuizScore: 78,
  certificates: 1,
  notesCount: 12,
};

const RECENT_ACTIVITY = [
  { id: 'a1', emoji: '✅', text: 'Completed Math Ch 4 quiz · 80% score', time: '10 min ago' },
  { id: 'a2', emoji: '📌', text: 'Saved note: "½ + ¼ = ¾ samajh aaya"', time: '15 min ago' },
  { id: 'a3', emoji: '🔥', text: 'Streak extended to 7 days!', time: '2h ago · today' },
  { id: 'a4', emoji: '🎓', text: 'Earned badge: "100 XP"', time: 'yesterday' },
  { id: 'a5', emoji: '⭐', text: 'Weak area improved: Math · Multiplication', time: '2 days ago' },
  { id: 'a6', emoji: '👍', text: 'Gave AI feedback (helpful) · 5 times', time: 'this week' },
];

const SETTINGS_SECTIONS = [
  {
    title: 'AI Coach',
    items: [
      { id: 'coach-tips', label: 'Daily AI tips', enabled: true, description: 'Robot Mode · WhatsApp reminders' },
      { id: 'coach-feedback', label: 'AI feedback prompts', enabled: true, description: 'Show 👍👎 after each AI response' },
      { id: 'coach-language', label: 'Preferred language', value: 'Roman Urdu' },
    ],
  },
  {
    title: 'Privacy',
    items: [
      { id: 'priv-memory', label: 'AI memory (1 year)', enabled: true, description: 'Used for personalization · per F.4 lock' },
      { id: 'priv-vault', label: 'Lifelong Vault (30y)', enabled: false, description: 'OPT-IN ONLY · default OFF · per F.23' },
      { id: 'priv-share', label: 'Anonymous data sharing', enabled: true, description: 'Helps EHB AI improve · DP-noised only' },
    ],
  },
  {
    title: 'Notifications',
    items: [
      { id: 'notif-streak', label: 'Streak reminders', enabled: true },
      { id: 'notif-weak', label: 'Weak-area alerts', enabled: true },
      { id: 'notif-badges', label: 'Badge unlocks', enabled: true },
      { id: 'notif-stl', label: 'STL changes', enabled: false },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const [showCoachModal, setShowCoachModal] = useState(false);

  const stlComponents: StlComponents = {
    pss: USER_PROFILE.pss,
    crb: USER_PROFILE.crb,
    dmo: USER_PROFILE.dmo,
  };

  // Per File 1 §7.1: STL formula uses MIN-chain · simplified for display
  const finalStl = computeMinChain({
    productStl: USER_PROFILE.pss,
    sellerStl: USER_PROFILE.crb,
    companyStl: USER_PROFILE.dmo,
  });

  const improvementSteps: ImprovementStep[] = suggestImprovementPath(stlComponents, 7);

  return (
    <div className="min-h-screen bg-[#0C0E1A] text-white">

      {/* HEADER */}
      <header className="border-b border-white/5 bg-[#13162A]/40 sticky top-0 z-40 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-white/60 hover:text-white text-sm">
              ← Dashboard
            </Link>
            <span className="text-white/30">/</span>
            <span className="font-medium text-sm">My Profile</span>
          </div>
          <button
            onClick={() => setShowCoachModal(true)}
            className="text-sm bg-[#7B6EF6]/20 hover:bg-[#7B6EF6]/30 text-[#B8AFFF] border border-[#7B6EF6]/40 rounded-lg px-3 py-1.5 transition"
          >
            🤖 AI Coach
          </button>
        </div>
      </header>

      <main id="main-content" className="max-w-6xl mx-auto px-6 py-10">
        {/* a11y · h1 sr-only · per Audit Fix #4 */}
        <h1 className="sr-only">Profile · {USER_PROFILE.name}</h1>

        {/* PROFILE HERO */}
        <section className="mb-8">
          <UserProfileCard
            userId={USER_PROFILE.userId}
            name={USER_PROFILE.name}
            handle={USER_PROFILE.handle}
            pss={USER_PROFILE.pss}
            pssDetails={USER_PROFILE.pssDetails}
            crb={USER_PROFILE.crb}
            crbCertCount={USER_PROFILE.crbCertCount}
            dmo={USER_PROFILE.dmo}
            dmoStatus={USER_PROFILE.dmoStatus}
            memberSince={USER_PROFILE.memberSince}
            streak={USER_PROFILE.streak}
            badgesEarned={USER_PROFILE.badgesEarned}
            badgesTotal={USER_PROFILE.badgesTotal}
            onImprove={() => setShowCoachModal(true)}
          />
        </section>

        {/* QUICK STATS */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Quick Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatBox label="Total sessions" value={QUICK_STATS.totalSessions} />
            <StatBox label="Learning hours" value={`${QUICK_STATS.totalLearningHours}h`} />
            <StatBox label="Avg session" value={`${QUICK_STATS.avgSessionMinutes} min`} />
            <StatBox label="Last login" value={QUICK_STATS.lastLogin} />
            <StatBox label="Total quizzes" value={QUICK_STATS.totalQuizzes} />
            <StatBox label="Avg quiz score" value={`${QUICK_STATS.avgQuizScore}%`} />
            <StatBox label="Certificates" value={QUICK_STATS.certificates} />
            <StatBox label="Saved notes" value={QUICK_STATS.notesCount} />
          </div>
        </section>

        {/* STL IMPROVEMENT PATH (AI Coach) */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">🤖 AI Coach · STL Improvement Path</h2>
            <span className="text-xs text-white/40">
              Current: {levelName(finalStl)} → Target: L7 PRO
            </span>
          </div>
          <div className="rounded-xl border border-[#7B6EF6]/20 bg-gradient-to-br from-[#7B6EF6]/10 to-[#2BBFA0]/5 p-5"
            style={{ boxShadow: '0 0 24px rgba(123,110,246,0.15)' }}
          >
            <p className="text-sm text-white/80 mb-4 leading-relaxed">
              Salam {USER_PROFILE.name} · main aap ka AI Coach hu. Aap ka STL <strong>{levelName(finalStl)}</strong> hai.
              Yeh action steps follow karein · agle 30 days me <strong>L7 PRO</strong> tak ja sakte hain.
            </p>
            <ul className="space-y-3">
              {improvementSteps.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-lg bg-white/5 p-3 border border-white/10"
                >
                  <div className="w-7 h-7 rounded-full bg-[#7B6EF6] flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{step.action}</div>
                    <div className="text-xs text-emerald-400 mt-1">{step.impact}</div>
                  </div>
                  <div className="text-xs text-white/50 whitespace-nowrap">
                    ~{step.estimatedDays}d
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/crb/exams"
                className="px-4 py-2 rounded-lg bg-[#7B6EF6] hover:bg-[#9384FF] text-sm font-medium transition"
              >
                Take CRB exam →
              </Link>
              <Link
                href="/kyc"
                className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-medium transition"
              >
                Complete KYC
              </Link>
              <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm transition">
                💬 Ask AI Coach
              </button>
            </div>
          </div>
        </section>

        {/* RECENT ACTIVITY */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="rounded-xl border border-white/10 bg-[#13162A] p-5">
            <ul className="space-y-3">
              {RECENT_ACTIVITY.map((act) => (
                <li key={act.id} className="flex items-start gap-3 text-sm">
                  <span className="text-lg">{act.emoji}</span>
                  <div className="flex-1">
                    <div className="text-white/90">{act.text}</div>
                    <div className="text-xs text-white/40 mt-0.5">{act.time}</div>
                  </div>
                </li>
              ))}
            </ul>
            <button className="mt-4 text-sm text-[#B8AFFF] hover:text-white transition">
              See full activity log →
            </button>
          </div>
        </section>

        {/* SETTINGS */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Settings</h2>
          <div className="space-y-4">
            {SETTINGS_SECTIONS.map((section) => (
              <div
                key={section.title}
                className="rounded-xl border border-white/10 bg-[#13162A] p-5"
              >
                <h3 className="font-medium mb-3 text-sm">{section.title}</h3>
                <div className="space-y-2.5">
                  {section.items.map((item: any) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-2 border-b border-white/5 last:border-b-0"
                    >
                      <div className="flex-1">
                        <div className="text-sm">{item.label}</div>
                        {item.description && (
                          <div className="text-xs text-white/40 mt-0.5">{item.description}</div>
                        )}
                      </div>
                      {typeof item.enabled === 'boolean' ? (
                        <ToggleSwitch enabled={item.enabled} label={item.label} />
                      ) : (
                        <select className="bg-white/5 border border-white/10 rounded px-2 py-1 text-xs text-white">
                          <option>{item.value}</option>
                          <option>English</option>
                          <option>Urdu</option>
                          <option>Roman Urdu</option>
                        </select>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* DANGER ZONE */}
        <section className="mb-8">
          <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5">
            <h3 className="font-medium mb-3 text-red-400 text-sm">Account actions</h3>
            <div className="flex flex-wrap gap-2">
              <button className="text-sm px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10">
                Export my data
              </button>
              <button className="text-sm px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10">
                Delete AI memory (medium-term)
              </button>
              <button className="text-sm px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300">
                Delete account (PDP rights)
              </button>
            </div>
            <p className="text-xs text-white/40 mt-3">
              Per Pakistan PDP Bill: aap kabhi bhi apna data export ya delete kar sakte hain.
            </p>
          </div>
        </section>

      </main>

      {/* AI COACH MODAL */}
      {showCoachModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setShowCoachModal(false)}
        >
          <div
            className="bg-[#13162A] border border-[#7B6EF6]/40 rounded-2xl max-w-lg w-full p-6"
            style={{ boxShadow: '0 20px 60px rgba(123,110,246,0.3)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] flex items-center justify-center text-xl">
                  🤖
                </div>
                <div>
                  <div className="font-semibold">AI Coach · STL Improvement</div>
                  <div className="text-xs text-emerald-400">live · A1 (recommend only)</div>
                </div>
              </div>
              <button
                onClick={() => setShowCoachModal(false)}
                className="text-white/60 hover:text-white"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-[#7B6EF6]/10 to-[#2BBFA0]/5 border border-[#7B6EF6]/20 p-4 mb-4">
              <p className="text-sm leading-relaxed">
                Salam {USER_PROFILE.name} · aap ka STL kaise barhega · main bata deta hu:
              </p>
              <ul className="text-sm space-y-2 mt-3 list-disc list-inside text-white/80">
                {improvementSteps.slice(0, 3).map((s, i) => (
                  <li key={i}>{s.action} <span className="text-emerald-400">({s.impact})</span></li>
                ))}
              </ul>
              <p className="text-xs text-white/60 mt-3 italic">
                Yeh suggestions hain · final decision aap ka hai. AI sirf mashwara deta hai (A1).
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Link
                href="/crb/exams"
                className="flex-1 px-4 py-2 rounded-lg bg-[#7B6EF6] hover:bg-[#9384FF] text-sm font-medium text-center transition"
              >
                Start CRB exam →
              </Link>
              <button
                onClick={() => setShowCoachModal(false)}
                className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm transition"
              >
                Later
              </button>
            </div>
          </div>
        </div>
      )}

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

// ─────────────────────────────────────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function StatBox({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#13162A] p-4">
      <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1">{label}</div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  );
}

function ToggleSwitch({
  enabled,
  onChange,
  label,
}: {
  enabled: boolean;
  onChange?: (v: boolean) => void;
  label?: string;
}) {
  // a11y · per Audit Fix #1 + #12: role=switch · aria-checked · 44x44 touch target via padding
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={label ?? 'Toggle setting'}
      onClick={() => onChange?.(!enabled)}
      className="p-2.5 -m-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#13162A] rounded-full"
    >
      <span
        className={`block w-12 h-7 rounded-full p-1 transition-colors ${
          enabled ? 'bg-[#7B6EF6]' : 'bg-white/15'
        }`}
      >
        <span
          className={`block w-5 h-5 rounded-full bg-white transition-transform ${
            enabled ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </span>
    </button>
  );
}
