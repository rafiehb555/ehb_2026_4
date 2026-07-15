'use client';

/**
 * /education/read/[bookId] — Split book reader (60% book + 40% AI tutor)
 *
 * Spec: ehb-info/15-ui-system/EDUCATION-AI-DASHBOARD.md (Book Reader screen)
 *
 * Mobile: book full-screen + AI as bottom sheet (swipe up)
 */
import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { StlChip } from '@/components/education/stl-chip';
import { AiTutorPanel } from '@/components/education/ai-tutor-panel';
import { ExamMode } from '@/components/education/exam-mode';
import { getBookById, SAMPLE_CHAPTER_BIOLOGY_9_CH4 } from '@/lib/education/data';

export default function BookReaderPage() {
  const router = useRouter();
  const params = useParams();
  const bookId = String(params?.bookId || '');
  const book = getBookById(bookId);
  const chapter = SAMPLE_CHAPTER_BIOLOGY_9_CH4; // demo content; production: load by chapter id

  const [page, setPage] = useState(chapter.pageStart);
  const [voiceOn, setVoiceOn] = useState(false);
  const [activePara, setActivePara] = useState<string | null>(null);
  const [aiPanelOpen, setAiPanelOpen] = useState(true);
  const [examOpen, setExamOpen] = useState(false);

  const totalPages = book?.pages || chapter.pageEnd;
  const pageProgress = useMemo(() => Math.round((page / totalPages) * 100), [page, totalPages]);

  useEffect(() => {
    if (!book) router.push('/education');
  }, [book, router]);

  if (!book) return null;

  return (
    <>
      <div className="bg-[#0C0E1A] text-white">
        {/* Top context bar */}
        <div className="border-b border-glass bg-[#0F1325]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1800px] flex-wrap items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
            <Link href="/education" className="rounded-chip border border-glass bg-card/60 px-2.5 py-1 text-[11px] text-white/70 hover:bg-white/5">
              ← Back to Education
            </Link>
            <div className="flex flex-1 items-center gap-2 min-w-0">
              <span className="flex h-7 w-7 items-center justify-center rounded text-sm" style={{ background: book.coverColor }}>📖</span>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">{book.title}</div>
                <div className="truncate text-[10px] text-white/55">Chapter {chapter.number} · {chapter.title} · Page {page} of {totalPages}</div>
              </div>
            </div>
            <StlChip
              level={book.stlLevel}
              verifier={book.verifier}
              verifierStl={book.verifierStl}
              verifiedBy={book.verifiedBy}
              verifiedAt={book.verifiedAt}
              size="sm"
              showLabel={false}
              showVerifier
            />
            <button
              onClick={() => setExamOpen(true)}
              className="rounded-chip bg-gradient-to-r from-[#F0B90B] to-[#BA7517] px-3 py-1.5 text-[11px] font-bold text-[#412402] shadow-md transition hover:-translate-y-0.5"
            >
              📝 Take exam
            </button>
            <button
              onClick={() => setAiPanelOpen((v) => !v)}
              className="rounded-chip border border-glass bg-card/60 px-2.5 py-1.5 text-[11px] text-white/75 hover:bg-white/5 lg:hidden"
            >
              {aiPanelOpen ? 'Hide AI' : 'Show AI'}
            </button>
          </div>
          {/* Reading progress bar */}
          <div className="h-0.5 bg-white/5">
            <div className="h-full bg-gradient-to-r from-[#7B6EF6] via-[#F0B90B] to-[#2BBFA0] transition-[width]" style={{ width: `${pageProgress}%` }} />
          </div>
        </div>

        {/* Split layout */}
        <div className="mx-auto grid max-w-[1800px] gap-0 lg:grid-cols-[60%_40%] xl:grid-cols-[62%_38%]" style={{ minHeight: 'calc(100vh - 140px)' }}>
          {/* BOOK VIEWER */}
          <div className="border-r border-glass bg-gradient-to-b from-[#13162A] to-[#0F1325]">
            <div className="px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
              <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/45">
                <span style={{ color: book.coverColor }}>● Chapter {chapter.number}</span>
                <span>·</span>
                <span>Pages {chapter.pageStart}–{chapter.pageEnd}</span>
              </div>
              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">{chapter.title}</h1>

              <div className="prose prose-invert mt-6 max-w-3xl space-y-5 text-[14px] leading-[1.85]">
                {chapter.paragraphs.map((p, i) => {
                  const active = activePara === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setActivePara((cur) => (cur === p.id ? null : p.id))}
                      className={`group relative cursor-pointer rounded-card border p-4 transition ${
                        active
                          ? 'border-[#F0B90B]/45 bg-[#F0B90B]/5'
                          : 'border-transparent hover:border-glass hover:bg-white/[0.025]'
                      }`}
                    >
                      <span className="absolute -left-7 top-4 text-[10px] font-bold text-white/30 select-none">{i + 1}</span>
                      <p className="text-white/85">{p.text}</p>
                      {active ? (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          <span className="rounded-chip border border-[#F0B90B]/40 bg-[#F0B90B]/10 px-2 py-0.5 text-[9px] font-bold text-[#F0B90B]">Selected · ask AI →</span>
                          <button className="rounded-chip border border-glass bg-card/60 px-2 py-0.5 text-[9px] text-white/70 hover:bg-white/5">Highlight</button>
                          <button className="rounded-chip border border-glass bg-card/60 px-2 py-0.5 text-[9px] text-white/70 hover:bg-white/5">Add to flashcards</button>
                          <button className="rounded-chip border border-glass bg-card/60 px-2 py-0.5 text-[9px] text-white/70 hover:bg-white/5">Quiz me</button>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {/* Verified-by footer */}
              <div className="mt-8 rounded-card border border-glass bg-card/40 p-3 text-[11px] text-white/55">
                Yeh chapter <strong className="text-white/85">{book.verifier}</strong> ne verify kiya · STL L{book.verifierStl} · audited {book.verifiedAt ? new Date(book.verifiedAt).toLocaleDateString('en-PK', { month: 'short', year: 'numeric' }) : '—'}.
                AI tutor in the right panel can show you which exact facts are STL-verified vs which are common myths.
              </div>

              {/* Page nav */}
              <div className="mt-6 flex items-center justify-between rounded-card border border-glass bg-card/40 px-3 py-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="rounded-chip border border-glass bg-card/60 px-3 py-1.5 text-[11px] text-white/75 hover:bg-white/5 disabled:opacity-40"
                >
                  ◀ Prev
                </button>
                <div className="text-[11px] text-white/60">
                  Page <strong className="text-white">{page}</strong> · Chapter <strong className="text-white">{chapter.number}</strong> · {pageProgress}% read
                </div>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                  className="rounded-chip bg-gradient-to-r from-[#7B6EF6] to-[#5B4EE6] px-3 py-1.5 text-[11px] font-semibold text-white hover:-translate-y-0.5 disabled:opacity-40"
                >
                  Next ▶
                </button>
              </div>
            </div>
          </div>

          {/* AI TUTOR PANEL */}
          {aiPanelOpen ? (
            <div className="hidden lg:block">
              <div className="sticky top-0" style={{ height: 'calc(100vh - 56px)' }}>
                <AiTutorPanel
                  book={book}
                  chapter={chapter}
                  currentParagraphId={activePara}
                  voiceOn={voiceOn}
                  onToggleVoice={() => setVoiceOn((v) => !v)}
                />
              </div>
            </div>
          ) : null}

          {/* Mobile AI bottom sheet */}
          {aiPanelOpen ? (
            <div className="fixed inset-x-0 bottom-0 z-30 max-h-[70vh] border-t border-glass lg:hidden" style={{ height: '70vh' }}>
              <AiTutorPanel
                book={book}
                chapter={chapter}
                currentParagraphId={activePara}
                voiceOn={voiceOn}
                onToggleVoice={() => setVoiceOn((v) => !v)}
              />
            </div>
          ) : null}
        </div>

        {/* Global insights strip */}
        <section className="border-t border-glass bg-[#0F1325]/60">
          <div className="mx-auto max-w-[1800px] px-4 py-8 sm:px-6 lg:px-10">
            <h3 className="mb-4 text-base font-semibold">Global insights · jab tum yeh chapter parh rahe ho</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {GLOBAL_INSIGHTS.map((g) => (
                <div key={g.title} className={`rounded-card border p-3 ${g.tone}`}>
                  <div className="text-2xl">{g.icon}</div>
                  <div className="mt-2 text-[12px] font-semibold text-white">{g.title}</div>
                  <div className="mt-1 text-[11px] leading-relaxed text-white/65">{g.body}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {examOpen ? (
        <ExamMode
          book={book}
          chapter={chapter}
          onClose={() => setExamOpen(false)}
        />
      ) : null}
    </>
  );
}

const GLOBAL_INSIGHTS = [
  { icon: '🌍', title: '12.4M students reading this', body: 'Most-studied biology topic in Pakistan + India + UAE schools this month.', tone: 'border-[#7B6EF6]/30 bg-[#7B6EF6]/8' },
  { icon: '🔬', title: 'Hot research 2026', body: 'Artificial photosynthesis · MIT $1.2B · enables clean fuel from sunlight.', tone: 'border-[#2BBFA0]/30 bg-[#2BBFA0]/8' },
  { icon: '🇵🇰', title: 'Punjab Board trend', body: 'Past 3 yrs: equation derivation appeared 2× · Calvin cycle 1× · expect MCQ this term.', tone: 'border-[#F0A030]/30 bg-[#F0A030]/8' },
  { icon: '🔗', title: 'Cross-subject', body: 'Connects to Chemistry Ch 6 (Energy reactions) + Physics Ch 8 (Quantum absorption).', tone: 'border-[#A98DFF]/30 bg-[#A98DFF]/8' },
  { icon: '💼', title: 'Career link', body: 'Mastering this powers careers in: Biotech · Agriculture · Climate · Medicine.', tone: 'border-[#5DCAA5]/30 bg-[#5DCAA5]/8' },
];
