'use client';

/**
 * EHB Education AI · Learning Page (V1 HERO)
 *
 * 3-panel layout per Redesign Spec v1.0 §5:
 *   LEFT (240px) · Subjects + Chapters + Notes + Bookmarks + Progress + Recent
 *   CENTER (flex) · Book content + diagrams + examples + exercises
 *   RIGHT (360px) · AI Teacher · 8 modes · streaming · feedback · suggestion chips
 *
 * Mobile: LEFT becomes drawer · RIGHT becomes bottom-sheet · floating AI button
 *
 * Per:
 * - Production Blueprint §3 (UI structure)
 * - Production Blueprint §6.4 (AGT_TUTOR prompt rubric)
 * - Integration Plan §6.3 (Course card STL display)
 * - File 2 §3.1 (Student First-Time Flow · 12 steps)
 *
 * Production wiring (TODO for dev team):
 * - Replace DEMO_AI_RESPONSES with POST /api/learn/ai (real LLM)
 * - Replace DEMO_SUBJECT with GET /api/courses/:id
 * - Replace DEMO_NOTES with GET/POST /api/notes
 * - Replace DEMO_BOOKMARKS with GET/POST /api/bookmarks
 * - Wire 👍/👎 feedback to POST /api/learn/feedback (already exists per task #218)
 */

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  AI_TUTOR_MODES,
  DEMO_SUBJECT,
  DEMO_SUBJECTS_LIST,
  DEMO_NOTES,
  DEMO_BOOKMARKS,
  DEMO_CHAPTER_CONTENT,
  DEMO_AI_RESPONSES,
  DEMO_SUGGESTION_CHIPS,
  type AiTutorMode,
} from '@/lib/education/learning-data';
import { StlBadge, StlTrustBreakdown } from '@/components/stl/StlCards';
import { computeMinChain } from '@/lib/stl/min-chain';
import { streamAiTutor, type AiStreamMeta } from '@/lib/education/ai-stream';

export default function LearningPage() {
  const params = useParams();
  const subjectId = String(params?.subjectId || 'math-class5');

  // Demo state · production = fetch by subjectId
  const subject = DEMO_SUBJECT;
  const chapter = subject.chapters.find((c) => c.id === subject.currentChapterId);
  const content = DEMO_CHAPTER_CONTENT;

  // UI state
  const [activeMode, setActiveMode] = useState<AiTutorMode['id']>('eli5');
  const [aiResponse, setAiResponse] = useState(DEMO_AI_RESPONSES.eli5);
  const [aiChips, setAiChips] = useState<string[]>(DEMO_SUGGESTION_CHIPS.eli5);
  const [aiMeta, setAiMeta] = useState<AiStreamMeta | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [feedbackGiven, setFeedbackGiven] = useState<'up' | 'down' | null>(null);
  const [leftDrawerOpen, setLeftDrawerOpen] = useState(false);
  const [rightSheetOpen, setRightSheetOpen] = useState(false);

  // Abort controller for in-flight stream
  const abortRef = useRef<AbortController | null>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  // STL display
  const finalCourseStl = computeMinChain({
    courseStl: subject.courseStl,
    tutorStl: subject.tutorStl,
    institutionStl: subject.institutionStl,
  });

  // Switch AI Tutor mode · streams from POST /api/learn/ai (SSE)
  // Falls back to DEMO_AI_RESPONSES if API unreachable (V1 demo · offline-friendly)
  async function switchMode(mode: AiTutorMode['id']) {
    // Cancel any in-flight stream
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setActiveMode(mode);
    setFeedbackGiven(null);
    setIsStreaming(true);
    setAiResponse('');
    setAiChips(DEMO_SUGGESTION_CHIPS[mode] ?? []);
    setAiMeta(null);

    try {
      await streamAiTutor({
        body: {
          mode,
          query: `Explain ${chapter?.title || subject.name}`,
          subjectId,
          chapterId: chapter?.id,
          languagePref: 'roman-ur',
        },
        signal: controller.signal,
        onMeta: (meta) => setAiMeta(meta),
        onToken: (text) => setAiResponse((prev) => prev + text),
        onChips: (chips) => setAiChips(chips),
        onDone: () => setIsStreaming(false),
        onError: () => {
          // API unreachable · fall back to canned response (don't break UI)
          setAiResponse(DEMO_AI_RESPONSES[mode]);
          setAiChips(DEMO_SUGGESTION_CHIPS[mode] ?? []);
          setIsStreaming(false);
        },
        onHumanRoute: (msg) => {
          setAiResponse(msg);
          setAiChips([]);
          setIsStreaming(false);
        },
      });
    } catch (err) {
      // AbortError · do nothing (next switchMode already took over)
      if ((err as Error)?.name !== 'AbortError') {
        console.error('[switchMode] stream error:', err);
        setAiResponse(DEMO_AI_RESPONSES[mode]);
        setIsStreaming(false);
      }
    }
  }

  function handleFeedback(type: 'up' | 'down') {
    setFeedbackGiven(type);
    // Production: POST /api/learn/feedback { mode, response, type, userId }
    console.log('[learn] feedback', type, 'on mode', activeMode);
  }

  return (
    <div className="min-h-screen bg-[#0C0E1A] text-white">
      {/* ─────────────── HEADER ─────────────── */}
      <header className="border-b border-white/5 bg-[#13162A]/40 sticky top-0 z-40 backdrop-blur">
        <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Mobile menu */}
            <button
              onClick={() => setLeftDrawerOpen(true)}
              className="md:hidden text-white/60 hover:text-white"
              aria-label="Open menu"
            >
              ☰
            </button>
            <Link href="/education" className="text-white/60 hover:text-white text-sm">
              ← Subjects
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-sm font-medium">
              {subject.name} · {subject.classGrade} · Ch {chapter?.number} · {chapter?.title}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm">🔥 7-day streak</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] flex items-center justify-center text-sm font-bold">
              SA
            </div>
          </div>
        </div>
      </header>

      {/* ─────────────── 3-PANEL GRID ─────────────── */}
      <div className="max-w-[1600px] mx-auto grid md:grid-cols-12 gap-4 p-4">

        {/* ━━━━━━━━ LEFT PANEL ━━━━━━━━ */}
        <aside
          className={`
            md:col-span-2 md:static md:translate-x-0
            ${leftDrawerOpen ? 'translate-x-0' : '-translate-x-full'}
            fixed inset-y-0 left-0 w-72 z-50 md:z-auto md:w-auto
            transition-transform md:transition-none
            bg-[#13162A] md:bg-transparent overflow-y-auto
          `}
        >
          <div className="md:sticky md:top-24 p-3 md:p-0">
            <button
              onClick={() => setLeftDrawerOpen(false)}
              className="md:hidden absolute top-3 right-3 text-white/60"
              aria-label="Close menu"
            >
              ✕
            </button>

            <div className="rounded-xl border border-white/10 bg-[#13162A] p-3 space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-white/40 px-3 mb-1">
                📚 Subjects
              </div>
              {DEMO_SUBJECTS_LIST.map((s) => (
                <Link
                  key={s.id}
                  href={`/education/learn/${s.id}`}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition ${
                    s.id === subjectId
                      ? 'bg-purple-500/15 text-white border-l-2 border-purple-500'
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{s.emoji}</span>
                  <span>{s.name}</span>
                </Link>
              ))}
            </div>

            <div className="rounded-xl border border-white/10 bg-[#13162A] p-3 mt-3 space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-white/40 px-3 mb-1">
                📑 Chapters
              </div>
              {subject.chapters.map((c) => (
                <button
                  key={c.id}
                  className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-md text-sm transition ${
                    c.id === subject.currentChapterId
                      ? 'bg-purple-500/15 text-white border-l-2 border-purple-500'
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="text-xs">
                    {c.status === 'completed' ? '✓' : c.status === 'in-progress' ? '▶' : '○'}
                  </span>
                  <span className="truncate">
                    Ch {c.number} · {c.title}
                  </span>
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-white/10 bg-[#13162A] p-3 mt-3 space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-white/40 px-3 mb-1">
                Tools
              </div>
              <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-md text-sm text-white/60 hover:bg-white/5 hover:text-white">
                📌 Notes ({DEMO_NOTES.length})
              </button>
              <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-md text-sm text-white/60 hover:bg-white/5 hover:text-white">
                🔖 Bookmarks ({DEMO_BOOKMARKS.length})
              </button>
              <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-md text-sm text-white/60 hover:bg-white/5 hover:text-white">
                📊 Progress ({subject.progressPct}%)
              </button>
              <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-md text-sm text-white/60 hover:bg-white/5 hover:text-white">
                🕐 Recent
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile overlay */}
        {leftDrawerOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black/60 z-40"
            onClick={() => setLeftDrawerOpen(false)}
          />
        )}

        {/* ━━━━━━━━ CENTER PANEL ━━━━━━━━ */}
        <main className="md:col-span-7 rounded-xl border border-white/10 bg-[#13162A] p-6 md:p-8">
          {/* Chapter STL display (per Integration Plan §6.3 · Course card STL rules) */}
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-1">{content.title}</h1>
              <p className="text-white/60 text-sm">{content.curriculum}</p>
            </div>
            <StlBadge level={finalCourseStl} size="md" />
          </div>

          <div className="mb-6">
            <StlTrustBreakdown
              components={[
                { label: 'Course', level: subject.courseStl },
                { label: `Tutor · ${subject.tutorName}`, level: subject.tutorStl ?? 0 },
                { label: `Inst · ${subject.institutionName}`, level: subject.institutionStl ?? 0 },
              ]}
              finalLevel={finalCourseStl}
            />
          </div>

          {/* Chapter sections */}
          {content.sections.map((s) => (
            <section key={s.id} className="mb-8">
              <h2 className="text-xl font-semibold mb-3 mt-6">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed text-white/90 mb-4">
                  {p}
                </p>
              ))}

              {/* Visual fraction chart */}
              {s.visual?.type === 'fraction-chart' && (
                <div className="rounded-xl bg-white/5 p-5 my-6 border border-white/10">
                  <div className="flex items-center gap-6 justify-center text-3xl py-4 flex-wrap">
                    {s.visual.items.map((item, i) => (
                      <div key={i} className="text-center">
                        <div className="font-bold">{item.value}</div>
                        <div className="text-xs text-white/60 mt-1">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Example block */}
              {s.example && (
                <div className="rounded-lg border-l-4 border-purple-500 bg-gradient-to-r from-purple-500/10 to-transparent p-4 my-4">
                  <div className="text-xs uppercase tracking-wider text-purple-300 mb-2">
                    Example
                  </div>
                  <div className="font-medium mb-1">{s.example.question}</div>
                  <div className="text-emerald-400 font-semibold mb-1">
                    Jawab: {s.example.answer}
                  </div>
                  <div className="text-sm text-white/70">{s.example.explanation}</div>
                </div>
              )}
            </section>
          ))}

          {/* Action buttons */}
          <div className="flex gap-3 mt-8 flex-wrap">
            <button className="px-5 py-2.5 bg-purple-500 hover:bg-purple-400 rounded-lg font-medium text-sm">
              Read more ▾
            </button>
            <button className="px-5 py-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-sm">
              📌 Bookmark
            </button>
            <button className="px-5 py-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-sm">
              📝 Add note
            </button>
            <button
              onClick={() => switchMode('quiz')}
              className="px-5 py-2.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-lg text-sm font-medium ml-auto"
            >
              ❓ Take Quiz
            </button>
          </div>

          {/* Mobile: open AI Tutor button · hidden when sheet open · per Audit Fix #5 */}
          {!rightSheetOpen && (
            <button
              onClick={() => setRightSheetOpen(true)}
              className="md:hidden fixed bottom-6 right-6 w-14 h-14 min-w-[44px] min-h-[44px] rounded-full bg-gradient-to-br from-purple-500 to-emerald-500 text-2xl shadow-2xl hover:scale-110 transition z-30 focus:outline-none focus:ring-2 focus:ring-purple-300"
              aria-label="Open AI Teacher"
            >
              🤖
            </button>
          )}
        </main>

        {/* ━━━━━━━━ RIGHT PANEL · AI TEACHER (the hero) ━━━━━━━━ */}
        <aside
          className={`
            md:col-span-3 md:static md:translate-y-0 md:rounded-xl
            ${rightSheetOpen ? 'translate-y-0' : 'translate-y-full'}
            fixed inset-x-0 bottom-0 h-[80vh] z-50 md:z-auto md:h-auto
            transition-transform md:transition-none
            bg-[#13162A] md:bg-transparent
          `}
        >
          <div className="md:sticky md:top-24 rounded-t-xl md:rounded-xl border border-white/10 bg-[#13162A] p-5 h-full md:h-auto overflow-y-auto"
            style={{ boxShadow: '0 0 24px rgba(123,110,246,0.2)' }}
          >
            {/* AI Teacher header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] flex items-center justify-center text-lg">
                  🤖
                </div>
                <div>
                  <div className="font-semibold text-sm">AI Teacher</div>
                  <div className="flex items-center gap-1 text-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-400">{isStreaming ? 'thinking…' : 'live'}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setRightSheetOpen(false)}
                className="md:hidden text-white/60 hover:text-white"
                aria-label="Close AI Teacher"
              >
                ✕
              </button>
            </div>

            {/* 8-mode selector · a11y per Audit Fix #10 (aria-pressed) */}
            <div className="text-xs uppercase tracking-wider text-white/50 mb-2" id="mode-label">Mode</div>
            <div className="grid grid-cols-2 gap-1.5 mb-5" role="group" aria-labelledby="mode-label">
              {AI_TUTOR_MODES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => switchMode(m.id)}
                  aria-pressed={activeMode === m.id}
                  aria-label={`${m.label} mode · ${m.description}`}
                  className={`text-xs text-center py-1.5 px-2 rounded-md border transition focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                    activeMode === m.id
                      ? 'bg-purple-500/30 border-purple-500 text-white'
                      : 'bg-white/5 border-white/10 text-white/70 hover:border-purple-500/40'
                  }`}
                  title={m.description}
                >
                  {m.emoji} {m.label}
                </button>
              ))}
            </div>

            {/* AI Response area · a11y per Audit Fix #7 (aria-live) */}
            <div
              className="rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-emerald-500/5 p-4 mb-4"
              role="status"
              aria-live="polite"
              aria-busy={isStreaming}
              aria-atomic="true"
            >
              <div className="text-xs text-white/50 mb-2">
                AI says ({AI_TUTOR_MODES.find((m) => m.id === activeMode)?.label}):
              </div>
              <div className="text-sm leading-relaxed whitespace-pre-line text-white/90">
                {aiResponse}
                {isStreaming && (
                  <span aria-hidden="true" className="inline-block w-2 h-4 ml-1 bg-purple-400 animate-pulse" />
                )}
              </div>
            </div>

            {/* Feedback row */}
            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={() => handleFeedback('up')}
                disabled={feedbackGiven !== null}
                className={`flex-1 py-2 rounded-lg text-sm transition ${
                  feedbackGiven === 'up'
                    ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/40'
                    : 'bg-white/5 hover:bg-emerald-500/20 hover:text-emerald-300'
                } ${feedbackGiven !== null && feedbackGiven !== 'up' ? 'opacity-30' : ''}`}
              >
                👍 Helpful
              </button>
              <button
                onClick={() => handleFeedback('down')}
                disabled={feedbackGiven !== null}
                className={`flex-1 py-2 rounded-lg text-sm transition ${
                  feedbackGiven === 'down'
                    ? 'bg-red-500/30 text-red-300 border border-red-500/40'
                    : 'bg-white/5 hover:bg-red-500/20 hover:text-red-300'
                } ${feedbackGiven !== null && feedbackGiven !== 'down' ? 'opacity-30' : ''}`}
              >
                👎 Confusing
              </button>
            </div>

            {/* Suggestion chips · streamed from API */}
            <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2">Try next</div>
            <div className="flex flex-wrap gap-1.5">
              {aiChips.map((chip, i) => (
                <button
                  key={i}
                  className="text-xs px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-200 hover:bg-purple-500/20"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Multi-AI Box transparency footer · a11y Audit Fix #9: 12px+ */}
            <div className="mt-5 pt-4 border-t border-white/5 text-xs text-white/50">
              Source: {aiMeta?.source || subject.curriculumRef} · STL{' '}
              {aiMeta?.stl ? `L${aiMeta.stl}` : '✓'} · {aiMeta?.model || 'gpt-4o-mini'} · Type:{' '}
              {AI_TUTOR_MODES.find((m) => m.id === activeMode)?.label}
            </div>
          </div>
        </aside>

        {/* Mobile sheet overlay */}
        {rightSheetOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black/60 z-40"
            onClick={() => setRightSheetOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
