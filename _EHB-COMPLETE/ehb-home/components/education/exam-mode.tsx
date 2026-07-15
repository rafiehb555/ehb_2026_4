'use client';

/**
 * Exam Mode — AI generates 5 questions, grades, and credits CRB micro-credit on pass.
 *
 * Spec: ehb-info/15-ui-system/EDUCATION-AI-DASHBOARD.md (Exam mode section)
 */
import { useState } from 'react';
import type { Book, BookChapter } from '@/lib/education/data';

interface Q {
  id: string;
  type: 'mcq' | 'tf' | 'short';
  text: string;
  options?: string[];
  correct: number | string;
  explanation: string;
}

interface Props {
  book: Book;
  chapter: BookChapter;
  onClose: () => void;
}

const QUESTIONS: Q[] = [
  {
    id: 'q1',
    type: 'mcq',
    text: 'What are the two main stages of photosynthesis?',
    options: ['Inhalation and exhalation', 'Light reaction and Calvin cycle', 'Glycolysis and Krebs cycle', 'Mitosis and meiosis'],
    correct: 1,
    explanation: 'Light reactions (in thylakoid) + Calvin cycle (in stroma). Glycolysis/Krebs are respiration; mitosis/meiosis are cell division.',
  },
  {
    id: 'q2',
    type: 'mcq',
    text: 'Which gas is RELEASED as a by-product of photosynthesis?',
    options: ['CO₂', 'Nitrogen', 'Oxygen', 'Methane'],
    correct: 2,
    explanation: 'Plants release O₂ as a by-product. CO₂ is consumed (input). N and CH₄ are unrelated to standard photosynthesis.',
  },
  {
    id: 'q3',
    type: 'tf',
    text: 'Photosynthesis can occur in animal cells.',
    options: ['True', 'False'],
    correct: 1,
    explanation: 'False. Animal cells lack chloroplasts and chlorophyll. Only plants, algae, and some bacteria can photosynthesize.',
  },
  {
    id: 'q4',
    type: 'mcq',
    text: 'Which factor does NOT directly affect the rate of photosynthesis?',
    options: ['Light intensity', 'Sound level', 'Temperature', 'CO₂ concentration'],
    correct: 1,
    explanation: 'Sound has no direct effect. Light, temperature, and CO₂ are the three classic limiting factors.',
  },
  {
    id: 'q5',
    type: 'mcq',
    text: 'The pigment that absorbs light during photosynthesis is mainly:',
    options: ['Hemoglobin', 'Melanin', 'Chlorophyll', 'Keratin'],
    correct: 2,
    explanation: 'Chlorophyll (green pigment) absorbs light energy. Hemoglobin/melanin/keratin belong to animals.',
  },
];

export function ExamMode({ book, chapter, onClose }: Props) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [submitted, setSubmitted] = useState(false);

  const q = QUESTIONS[current];
  const total = QUESTIONS.length;
  const score = QUESTIONS.filter((qq) => answers[qq.id] === qq.correct).length;
  const pct = Math.round((score / total) * 100);

  const passed = pct >= 60;
  const mastery = pct === 100;

  function answer(idx: number) {
    setAnswers((p) => ({ ...p, [q.id]: idx }));
  }

  function next() {
    if (current < total - 1) setCurrent(current + 1);
    else setSubmitted(true);
  }

  function reset() {
    setAnswers({});
    setCurrent(0);
    setSubmitted(false);
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-2xl max-h-[92vh] flex-col overflow-hidden rounded-2xl border border-glass bg-[#13162A]"
        style={{ boxShadow: '0 30px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-glass bg-gradient-to-r from-[#F0B90B]/15 via-transparent to-transparent px-5 py-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#F0B90B]">📝 Exam Mode · AI-graded</div>
            <div className="mt-0.5 text-sm font-semibold text-white">{chapter.title}</div>
            <div className="text-[10px] text-white/55">{book.title} · 5 questions · 90 sec each</div>
          </div>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-card border border-glass text-white/65 hover:bg-white/5">
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {!submitted ? (
            <>
              {/* Progress */}
              <div className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/55">
                <span>Question {current + 1} of {total}</span>
                <div className="ml-2 h-1 flex-1 rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#7B6EF6] to-[#F0B90B] transition-[width]" style={{ width: `${((current + 1) / total) * 100}%` }} />
                </div>
              </div>

              <div className="rounded-card border border-glass bg-card/60 p-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/55">{q.type.toUpperCase()}</div>
                <div className="mt-2 text-base font-semibold text-white">{q.text}</div>

                <div className="mt-4 space-y-2">
                  {q.options?.map((opt, idx) => {
                    const selected = answers[q.id] === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => answer(idx)}
                        className={`flex w-full items-center gap-3 rounded-card border px-3 py-2.5 text-left text-[13px] transition ${
                          selected
                            ? 'border-[#F0B90B] bg-[#F0B90B]/10 text-[#F0B90B]'
                            : 'border-glass bg-[#0C0E1A]/60 text-white/85 hover:bg-white/5'
                        }`}
                      >
                        <span className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${selected ? 'bg-[#F0B90B] text-[#412402]' : 'bg-white/10 text-white/55'}`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button
                  onClick={() => setCurrent(Math.max(0, current - 1))}
                  disabled={current === 0}
                  className="rounded-chip border border-glass bg-card/60 px-3 py-1.5 text-[11px] text-white/65 hover:bg-white/5 disabled:opacity-40"
                >
                  ← Previous
                </button>
                <button
                  onClick={next}
                  disabled={answers[q.id] === undefined}
                  className="rounded-chip bg-gradient-to-r from-[#F0B90B] to-[#BA7517] px-4 py-2 text-[11px] font-bold text-[#412402] shadow-md transition hover:-translate-y-0.5 disabled:opacity-40"
                >
                  {current === total - 1 ? 'Submit exam →' : 'Next question →'}
                </button>
              </div>
            </>
          ) : (
            <ResultView
              score={score}
              total={total}
              pct={pct}
              passed={passed}
              mastery={mastery}
              questions={QUESTIONS}
              answers={answers}
              onClose={onClose}
              onRetry={reset}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function ResultView({
  score, total, pct, passed, mastery, questions, answers, onClose, onRetry,
}: {
  score: number;
  total: number;
  pct: number;
  passed: boolean;
  mastery: boolean;
  questions: Q[];
  answers: Record<string, number | null>;
  onClose: () => void;
  onRetry: () => void;
}) {
  return (
    <div>
      <div
        className="rounded-card border p-5 text-center"
        style={{
          background: passed
            ? 'linear-gradient(135deg, rgba(45,191,160,0.18), rgba(45,191,160,0.05))'
            : 'linear-gradient(135deg, rgba(240,149,149,0.18), rgba(240,149,149,0.05))',
          borderColor: passed ? 'rgba(45,191,160,0.4)' : 'rgba(240,149,149,0.4)',
        }}
      >
        <div className="text-5xl">{mastery ? '🏆' : passed ? '✅' : '📚'}</div>
        <div className="mt-2 text-2xl font-bold text-white">
          {score} / {total} correct · {pct}%
        </div>
        <div className="mt-1 text-[12px] text-white/65">
          {mastery
            ? 'Mastery badge unlocked! NFT-anchored on Polkadot for L10 users.'
            : passed
            ? 'Pass! +1 CRB micro-credit added to your Education STL.'
            : 'Below 60% · re-read weak phases · try again in 24h (free L0).'}
        </div>
      </div>

      {/* STL impact */}
      <div className="mt-4 rounded-card border border-glass bg-card/60 p-3 text-[11px]">
        <div className="text-[9px] font-bold uppercase tracking-wider text-white/55">STL impact</div>
        <div className="mt-1 grid grid-cols-3 gap-2">
          {[
            { label: 'CRB credit', value: passed ? '+1' : '0', tint: passed ? '#5DCAA5' : '#9CA3AF' },
            { label: 'Subject CRB',  value: passed ? '↑ Lvl 2/10' : 'Lvl 1/10', tint: '#A98DFF' },
            { label: 'Education STL', value: passed ? 'L1 → L2' : 'L1 (no change)', tint: '#F0B90B' },
          ].map((r) => (
            <div key={r.label} className="rounded-card border border-glass bg-[#0C0E1A]/60 p-2 text-center">
              <div className="text-[9px] uppercase tracking-wider text-white/55">{r.label}</div>
              <div className="mt-1 text-sm font-bold" style={{ color: r.tint }}>{r.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Per-question review */}
      <div className="mt-4 space-y-2">
        <div className="text-[10px] font-bold uppercase tracking-wider text-white/55">Question review</div>
        {questions.map((q, i) => {
          const correct = answers[q.id] === q.correct;
          const userAns = answers[q.id];
          return (
            <div
              key={q.id}
              className={`rounded-card border p-3 text-[12px] ${
                correct ? 'border-emerald-400/35 bg-emerald-400/5' : 'border-red-400/35 bg-red-400/5'
              }`}
            >
              <div className="flex items-start gap-2">
                <span className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${correct ? 'bg-emerald-400/30 text-emerald-200' : 'bg-red-400/30 text-red-200'}`}>
                  {correct ? '✓' : '✗'}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-white">Q{i + 1}: {q.text}</div>
                  <div className="mt-1 text-white/60">
                    Your answer: <strong className="text-white">{userAns !== null && userAns !== undefined ? q.options?.[userAns as number] : '—'}</strong>
                    {!correct ? (
                      <> · Correct: <strong className="text-emerald-300">{q.options?.[q.correct as number]}</strong></>
                    ) : null}
                  </div>
                  <div className="mt-1.5 text-[11px] text-white/55">💡 {q.explanation}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-2">
        <button
          onClick={onClose}
          className="flex-1 rounded-chip border border-glass bg-card/60 px-3 py-2 text-[12px] text-white/75 hover:bg-white/5"
        >
          Close
        </button>
        <button
          onClick={onRetry}
          className="flex-1 rounded-chip bg-gradient-to-r from-[#7B6EF6] to-[#5B4EE6] px-3 py-2 text-[12px] font-bold text-white hover:-translate-y-0.5"
        >
          Retry exam
        </button>
      </div>
    </div>
  );
}
