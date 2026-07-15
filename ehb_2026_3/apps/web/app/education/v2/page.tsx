'use client';

/**
 * /education/v2 — V1 Redesign Education Home
 *
 * Per Redesign Spec v1.0 §4 (Education AI Home page) +
 *     Production Blueprint §3-§4 +
 *     User Stories File 2 §3.1 (Student First-Time Flow)
 *
 * Layout (locked V1):
 * - Greeting + streak counter
 * - AI tip card (today's recommendation · Robot Mode opt-in)
 * - Class selector chips (1-10 · FSc/FA)
 * - Subject grid (6 cards · CourseCard with STL display)
 *
 * Drop-in route: when dev team ready, rename this folder to replace
 * /education/page.tsx (existing 565-line 5-step picker).
 *
 * Production wiring needed:
 * - Replace demo subjects/progress with GET /api/progress/:userId
 * - Replace AI tip with POST /api/learn/ai/tip (server-rendered)
 * - Wire class selection to user.currentGrade
 */

import { useState } from 'react';
import Link from 'next/link';
import { CourseCard } from '@/components/stl/StlCards';

// ─────────────────────────────────────────────────────────────────────────────
// DEMO DATA · Pakistani context · realistic FBISE
// ─────────────────────────────────────────────────────────────────────────────

const CLASSES = [
  { id: 'g1', label: 'Class 1' },
  { id: 'g2', label: 'Class 2' },
  { id: 'g3', label: 'Class 3' },
  { id: 'g4', label: 'Class 4' },
  { id: 'g5', label: 'Class 5' },
  { id: 'g6', label: 'Class 6' },
  { id: 'g7', label: 'Class 7' },
  { id: 'g8', label: 'Class 8' },
  { id: 'g9', label: 'Class 9' },
  { id: 'g10', label: 'Class 10' },
  { id: 'fsc', label: 'FSc / FA' },
  { id: 'bachelor', label: 'Bachelor' },
];

interface SubjectCardData {
  id: string;
  title: string;
  subject: string;
  emoji: string;
  classGrade: string;
  chapter?: string;
  tutorName?: string;
  tutorStl?: number;
  institutionName?: string;
  institutionStl?: number;
  courseStl: number;
  progressPct?: number;
}

const DEMO_SUBJECTS_BY_CLASS: Record<string, SubjectCardData[]> = {
  g5: [
    {
      id: 'math-class5',
      title: 'Fractions Explained',
      subject: 'Math',
      emoji: '🧮',
      classGrade: 'Class 5',
      chapter: 'Chapter 4',
      tutorName: 'Sir Salman Ahmad',
      tutorStl: 6,
      institutionName: 'ABC Academy',
      institutionStl: 7,
      courseStl: 5,
      progressPct: 60,
    },
    {
      id: 'science-class5',
      title: 'Plants & Photosynthesis',
      subject: 'Science',
      emoji: '🔬',
      classGrade: 'Class 5',
      chapter: 'Chapter 2',
      tutorName: 'Miss Ayesha Rauf',
      tutorStl: 5,
      institutionName: 'FBISE',
      institutionStl: 8,
      courseStl: 4,
      progressPct: 30,
    },
    {
      id: 'english-class5',
      title: 'Reading Comprehension',
      subject: 'English',
      emoji: '📖',
      classGrade: 'Class 5',
      institutionName: 'FBISE',
      institutionStl: 8,
      courseStl: 5,
      progressPct: 0,
    },
    {
      id: 'urdu-class5',
      title: 'Iqbal · Bachon ki Shayari',
      subject: 'Urdu',
      emoji: '📜',
      classGrade: 'Class 5',
      chapter: 'Chapter 1',
      institutionName: 'FBISE',
      institutionStl: 8,
      courseStl: 5,
      progressPct: 15,
    },
    {
      id: 'islamiat-class5',
      title: 'Quran & Hadees · Basic',
      subject: 'Islamiat',
      emoji: '🕌',
      classGrade: 'Class 5',
      institutionName: 'Wafaq + FBISE',
      institutionStl: 7,
      courseStl: 5,
      progressPct: 0,
    },
    {
      id: 'pakstud-class5',
      title: 'Pakistan ki Tareekh',
      subject: 'Pakistan Studies',
      emoji: '🌍',
      classGrade: 'Class 5',
      institutionName: 'FBISE',
      institutionStl: 8,
      courseStl: 5,
      progressPct: 0,
    },
  ],
  // Other classes can have similar structure · for V1 demo just g5 is populated
};

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function EducationHomeV2() {
  // Production: get from session / user.currentGrade
  const userName = 'Salman';
  const streakDays = 7;

  // Production: get from user.currentGrade · default Class 5
  const [selectedClass, setSelectedClass] = useState('g5');

  // Production: GET /api/progress/:userId/:gradeId
  const subjects = DEMO_SUBJECTS_BY_CLASS[selectedClass] ?? [];

  return (
    <div className="min-h-screen bg-[#0C0E1A] text-white">

      {/* ─────────────── HEADER ─────────────── */}
      <header className="border-b border-white/5 bg-[#13162A]/40 sticky top-0 z-40 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-white/60 hover:text-white text-sm">
              ← Home
            </Link>
            <span className="text-white/30">/</span>
            <div>
              <div className="text-xs text-white/60">📚</div>
              <div className="font-bold text-sm">EHB Education AI</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs text-white/60">Streak</div>
              <div className="font-bold text-sm">🔥 {streakDays} days</div>
            </div>
            <Link
              href="/dashboard"
              className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] flex items-center justify-center text-sm font-bold hover:scale-105 transition"
              title="My dashboard"
            >
              {userName.slice(0, 2).toUpperCase()}
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* ─────────────── GREETING ─────────────── */}
        <section className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Salam {userName} 👋
          </h1>
          <p className="text-white/60 text-base">
            Aaj kya seekhna hai? AI tutor aap ke saath hai.
          </p>
        </section>

        {/* ─────────────── AI TIP CARD ─────────────── */}
        <section className="mb-10 rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-emerald-500/5 p-5"
          style={{ boxShadow: '0 0 24px rgba(123,110,246,0.15)' }}>
          <div className="flex items-start gap-3">
            <div className="text-2xl">💡</div>
            <div className="flex-1">
              <div className="font-semibold mb-1">Aaj ki tip aap ke liye</div>
              <p className="text-sm text-white/70 mb-3 leading-relaxed">
                Kal aap Math Ch 4 me <strong className="text-white">fractions</strong> me struggle ho rahe the.
                Aaj <strong className="text-white">ELI5 mode</strong> me try karein? 5 minute me clear ho jayega.
              </p>
              <div className="flex gap-2 flex-wrap">
                <Link
                  href="/education/learn/math-class5?mode=eli5"
                  className="px-4 py-1.5 rounded-full bg-purple-500 hover:bg-purple-400 text-white text-sm font-medium transition"
                >
                  Try Now →
                </Link>
                <button className="px-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/70 text-sm">
                  Skip
                </button>
                <button className="px-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/70 text-sm">
                  ⚙️ AI tips settings
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────── CLASS SELECTOR ─────────────── */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Aap konsi class me hain?</h2>
          <div className="flex gap-2 flex-wrap">
            {CLASSES.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedClass(c.id)}
                className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                  selectedClass === c.id
                    ? 'bg-purple-500/30 border-purple-500 text-white'
                    : 'bg-white/5 border-white/10 text-white/70 hover:border-purple-500/40'
                }`}
              >
                {c.label}
                {selectedClass === c.id && ' ✓'}
              </button>
            ))}
          </div>
        </section>

        {/* ─────────────── SUBJECTS GRID ─────────────── */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Konsa subject?</h2>
            {subjects.length > 0 && (
              <div className="text-xs text-white/40">
                {subjects.length} subjects · FBISE Curriculum
              </div>
            )}
          </div>

          {subjects.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-[#13162A] p-12 text-center">
              <div className="text-5xl mb-3">📚</div>
              <h3 className="font-semibold mb-2">Class content abhi prepare ho raha hai</h3>
              <p className="text-sm text-white/60 mb-4">
                Hum is class ka curriculum jald ready karenge. Iss waqt Class 5 active hai.
              </p>
              <button
                onClick={() => setSelectedClass('g5')}
                className="px-5 py-2 rounded-lg bg-purple-500 hover:bg-purple-400 text-white text-sm font-medium"
              >
                Try Class 5 →
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {subjects.map((s) => (
                <CourseCard
                  key={s.id}
                  id={s.id}
                  title={s.title}
                  subject={s.subject}
                  classGrade={s.classGrade}
                  chapter={s.chapter}
                  coverEmoji={s.emoji}
                  tutorName={s.tutorName}
                  tutorStl={s.tutorStl}
                  institutionName={s.institutionName}
                  institutionStl={s.institutionStl}
                  courseStl={s.courseStl}
                  progressPct={s.progressPct}
                  currentUserStl={5}
                  onResume={() => {
                    window.location.href = `/education/learn/${s.id}`;
                  }}
                />
              ))}
            </div>
          )}
        </section>

        {/* ─────────────── BOTTOM CTAS ─────────────── */}
        <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/dashboard"
            className="rounded-xl border border-white/10 bg-[#13162A] p-5 hover:border-purple-500/40 transition group"
          >
            <div className="text-2xl mb-2">📊</div>
            <div className="font-semibold mb-1 group-hover:text-purple-300 transition">My Dashboard</div>
            <div className="text-xs text-white/60">
              Progress · weak areas · streak · 6 widgets
            </div>
          </Link>
          <Link
            href="/ai-marketplace"
            className="rounded-xl border border-white/10 bg-[#13162A] p-5 hover:border-purple-500/40 transition group"
          >
            <div className="text-2xl mb-2">🤖</div>
            <div className="font-semibold mb-1 group-hover:text-purple-300 transition">AI Marketplace</div>
            <div className="text-xs text-white/60">
              All AI tools · resume builder · tutor · doctor finder
            </div>
          </Link>
          <Link
            href="/education/teach"
            className="rounded-xl border border-white/10 bg-[#13162A] p-5 hover:border-purple-500/40 transition group"
          >
            <div className="text-2xl mb-2">👨‍🏫</div>
            <div className="font-semibold mb-1 group-hover:text-purple-300 transition">Become a Tutor</div>
            <div className="text-xs text-white/60">
              Sub-Tutor onboarding · earn ₨ teaching
            </div>
          </Link>
        </section>

      </div>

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
