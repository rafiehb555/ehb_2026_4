'use client';

/**
 * /education — Education Industry Dashboard (5-step picker)
 *
 * Spec: ehb-info/15-ui-system/EDUCATION-AI-DASHBOARD.md
 *
 * Flow: Subject → Level → Institution → Class → Book → /education/read/{bookId}
 */
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PublicFooter } from '@/components/ui/public-footer';
import { StlChip } from '@/components/education/stl-chip';
import { EduCommandCenter } from '@/components/education/edu-command-center';
import {
  TodaySnapshot,
  TrendingTopics,
  VerifiedFactsLibrary,
  TopStudentsLeaderboard,
  FeaturedTeachers,
  EducationNewsroom,
  EducationFAQ,
} from '@/components/education/edu-sections';
import {
  SUBJECTS,
  CLASSES,
  INSTITUTIONS,
  BOOKS,
  type Subject,
  type Level,
  type Institution,
  type ClassDef,
  type Book,
  searchInstitutions,
  getBooksForClass,
  getClassesForLevel,
  getSubjectsForLevel,
} from '@/lib/education/data';

const LS = 'ehb.edu.flow';
type Flow = {
  subjectId?: string;
  level?: Level;
  institutionId?: string;
  classId?: string;
};

export default function EducationDashboard() {
  const router = useRouter();
  const [flow, setFlow] = useState<Flow>({});
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [insSearch, setInsSearch] = useState('');

  // Hydrate flow
  useEffect(() => {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(LS) : null;
    if (raw) {
      try {
        const f = JSON.parse(raw) as Flow;
        setFlow(f);
        if (f.classId) setStep(5);
        else if (f.institutionId) setStep(4);
        else if (f.level) setStep(3);
        else if (f.subjectId) setStep(2);
      } catch {}
    }
  }, []);

  function persist(next: Flow) {
    setFlow(next);
    if (typeof window !== 'undefined') window.localStorage.setItem(LS, JSON.stringify(next));
  }

  const subject: Subject | undefined = useMemo(() => SUBJECTS.find((s) => s.id === flow.subjectId), [flow.subjectId]);
  const institution: Institution | undefined = useMemo(() => INSTITUTIONS.find((i) => i.id === flow.institutionId), [flow.institutionId]);
  const klass: ClassDef | undefined = useMemo(() => CLASSES.find((c) => c.id === flow.classId), [flow.classId]);

  const subjectsForLevel = useMemo(() => (flow.level ? getSubjectsForLevel(flow.level) : SUBJECTS), [flow.level]);
  const classesForLevel  = useMemo(() => (flow.level ? getClassesForLevel(flow.level) : []), [flow.level]);
  const filteredClasses  = useMemo(() => classesForLevel.filter((c) => !flow.subjectId || c.subjects.includes(flow.subjectId)), [classesForLevel, flow.subjectId]);
  const booksForClass    = useMemo(() => (flow.classId ? getBooksForClass(flow.classId, flow.subjectId) : []), [flow.classId, flow.subjectId]);
  const insResults       = useMemo(() => searchInstitutions(insSearch, flow.level), [insSearch, flow.level]);

  return (
    <>
      <main className="min-h-screen bg-[#0C0E1A]">
        {/* Hero */}
        <section
          className="relative overflow-hidden border-b border-glass"
          style={{
            background: 'radial-gradient(1200px 600px at 20% 10%, rgba(123,110,246,0.18), transparent 60%), radial-gradient(900px 500px at 90% 30%, rgba(43,191,160,0.14), transparent 65%), linear-gradient(180deg, #0F1325, #0A0C18)',
          }}
        >
          <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-6 lg:px-12 xl:px-16">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-chip border border-[#7B6EF6]/40 bg-[#7B6EF6]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A98DFF]">
                <span>🎓</span> Education Industry · STL-trusted
              </span>
              <span className="inline-flex items-center gap-1 rounded-chip border border-glass bg-card/60 px-2.5 py-1 text-[10px] text-white/65">
                Flagship dashboard · model for 37 industries
              </span>
            </div>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              Education AI <span className="bg-gradient-to-r from-[#7B6EF6] via-[#A098F8] to-[#2BBFA0] bg-clip-text text-transparent">jis pe duniya bharosa kare</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-white/70 sm:text-base">
              Apni book uthao · class chuno · AI tumhe pori kitab paragraph-by-paragraph samjhaye · phir tumse exam le · phir tumhara STL upgrade kare. Globally jo strong research hai · jo verified hai · jo flop hai — sab ek dashboard mein. Free L0: roz 3 chapters.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                ['📖', 'Phase summary — 90 min mein pori book'],
                ['🧠', 'ELI5 + 2-min crash course'],
                ['🌍', 'Global research insights'],
                ['✅', 'STL-verified facts'],
                ['❌', 'Flop / rejected info exposed'],
                ['📝', 'AI exam → STL credit'],
              ].map(([icon, text]) => (
                <span key={text} className="inline-flex items-center gap-1.5 rounded-chip border border-glass bg-card/60 px-2.5 py-1.5 text-[11px] text-white/85">
                  <span>{icon}</span>{text}
                </span>
              ))}
            </div>

            {/* Stepper */}
            <div className="mt-8 flex items-center gap-2 overflow-x-auto py-1">
              {([1, 2, 3, 4, 5] as const).map((n) => {
                const active = step === n;
                const done = (n === 1 && !!flow.subjectId) || (n === 2 && !!flow.level) || (n === 3 && !!flow.institutionId) || (n === 4 && !!flow.classId) || (n === 5 && false);
                const labels = ['Subject', 'Level', 'Institution', 'Class', 'Book'];
                return (
                  <button
                    key={n}
                    onClick={() => setStep(n)}
                    className={`flex flex-shrink-0 items-center gap-2 rounded-chip border px-3 py-1.5 text-[11px] font-semibold transition ${
                      active
                        ? 'border-[#F0B90B] bg-[#F0B90B]/10 text-[#F0B90B]'
                        : done
                        ? 'border-emerald-400/40 bg-emerald-400/8 text-emerald-300'
                        : 'border-glass bg-card/40 text-white/55'
                    }`}
                  >
                    <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${active ? 'bg-[#F0B90B] text-[#412402]' : done ? 'bg-emerald-400/30 text-emerald-200' : 'bg-white/10 text-white/55'}`}>
                      {done ? '✓' : n}
                    </span>
                    {labels[n - 1]}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Education AI Command Center — same UX as /dev-ai */}
        <section className="mx-auto max-w-[1600px] px-4 pt-8 sm:px-6 lg:px-12 xl:px-16">
          <EduCommandCenter />
        </section>

        {/* Today's snapshot — KPI tiles */}
        <section className="mx-auto max-w-[1600px] px-4 pt-10 sm:px-6 lg:px-12 xl:px-16">
          <TodaySnapshot />
        </section>

        {/* Step body */}
        <section className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 lg:px-12 xl:px-16">
          {step === 1 ? (
            <StepSubject
              subjects={subjectsForLevel}
              selected={flow.subjectId}
              onPick={(id) => { persist({ ...flow, subjectId: id }); setStep(2); }}
            />
          ) : null}

          {step === 2 ? (
            <StepLevel
              selected={flow.level}
              onPick={(lv) => { persist({ ...flow, level: lv }); setStep(3); }}
              onBack={() => setStep(1)}
            />
          ) : null}

          {step === 3 ? (
            <StepInstitution
              query={insSearch}
              setQuery={setInsSearch}
              results={insResults}
              selected={flow.institutionId}
              onPick={(id) => { persist({ ...flow, institutionId: id }); setStep(4); }}
              onSkip={() => { persist({ ...flow, institutionId: undefined }); setStep(4); }}
              onBack={() => setStep(2)}
            />
          ) : null}

          {step === 4 ? (
            <StepClass
              classes={filteredClasses}
              selected={flow.classId}
              onPick={(id) => { persist({ ...flow, classId: id }); setStep(5); }}
              onBack={() => setStep(3)}
              level={flow.level}
            />
          ) : null}

          {step === 5 ? (
            <StepBooks
              books={booksForClass}
              klass={klass}
              institution={institution}
              subject={subject}
              onPick={(bookId) => router.push(`/education/read/${bookId}`)}
              onBack={() => setStep(4)}
            />
          ) : null}
        </section>

        {/* Trending in education — hot topics + research + exams */}
        <section className="mx-auto max-w-[1600px] px-4 pb-10 sm:px-6 lg:px-12 xl:px-16">
          <TrendingTopics />
        </section>

        {/* Verified facts library */}
        <section className="mx-auto max-w-[1600px] px-4 pb-10 sm:px-6 lg:px-12 xl:px-16">
          <VerifiedFactsLibrary />
        </section>

        {/* Top students leaderboard */}
        <section className="mx-auto max-w-[1600px] px-4 pb-10 sm:px-6 lg:px-12 xl:px-16">
          <TopStudentsLeaderboard />
        </section>

        {/* Featured teachers */}
        <section className="mx-auto max-w-[1600px] px-4 pb-10 sm:px-6 lg:px-12 xl:px-16">
          <FeaturedTeachers />
        </section>

        {/* Newsroom */}
        <section className="mx-auto max-w-[1600px] px-4 pb-10 sm:px-6 lg:px-12 xl:px-16">
          <EducationNewsroom />
        </section>

        {/* Why-this-wins band */}
        <section className="border-t border-glass bg-gradient-to-b from-transparent to-[#0F1325]/60">
          <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-6 lg:px-12 xl:px-16">
            <h2 className="text-2xl font-bold sm:text-3xl">Globally yeh kyon jeeti?</h2>
            <p className="mt-2 max-w-2xl text-sm text-white/65">Six reasons why every student, every country chooses EHB Education AI as their daily-driver.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {WIN_POINTS.map((w) => (
                <div key={w.title} className="rounded-card border border-glass bg-card/60 p-4">
                  <div className="text-2xl">{w.icon}</div>
                  <div className="mt-2 text-sm font-semibold text-white">{w.title}</div>
                  <div className="mt-1 text-[12px] leading-relaxed text-white/60">{w.body}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-[1600px] px-4 py-12 sm:px-6 lg:px-12 xl:px-16">
          <EducationFAQ />
        </section>

        {/* Final CTA strip */}
        <section className="mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-12 xl:px-16">
          <div
            className="overflow-hidden rounded-2xl border border-[#7B6EF6]/40 p-6 sm:p-10"
            style={{
              background: 'linear-gradient(135deg, rgba(123,110,246,0.22) 0%, rgba(43,191,160,0.18) 50%, rgba(240,185,11,0.16) 100%)',
              boxShadow: '0 18px 50px rgba(123,110,246,0.18), inset 0 1px 0 rgba(255,255,255,0.06)',
            }}
          >
            <div className="grid gap-4 lg:grid-cols-[1fr,auto] lg:items-center">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#A98DFF]">Ready to start?</div>
                <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">Apni pehli book khol kar AI tutor se shuru karo — 90 sec mein.</h2>
                <p className="mt-2 max-w-2xl text-sm text-white/70">Free L0 forever · 3 chapter reads/day · 30 AI tutor questions · STL exam credit. Koi credit card nahi.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className="rounded-2xl bg-gradient-to-r from-[#F0B90B] to-[#BA7517] px-5 py-3 text-sm font-bold text-[#412402] shadow-md transition hover:-translate-y-0.5">
                  Start now (free L0) →
                </button>
                <button className="rounded-2xl border border-glass bg-card/60 px-5 py-3 text-sm text-white hover:bg-white/5">
                  Compare plans
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}

const WIN_POINTS = [
  { icon: '⚡', title: '90-min full book', body: 'Phase-summary: any 30-page chapter compresses to 5-7 paragraphs. A full term in 90 minutes of focused reading.' },
  { icon: '🛡', title: 'Trust chain on every fact', body: 'Every fact in every book carries STL chip + verifier + adara. Click any fact → see Polkadot anchor.' },
  { icon: '❌', title: 'Reject + flop visibility', body: 'Surfaces myths and outdated info — students don\'t memorize wrong things.' },
  { icon: '📝', title: 'Exam → STL credit', body: 'Pass AI exams → CRB micro-credits → STL grows → portable credential employers/universities recognize.' },
  { icon: '🏫', title: 'Institution mode', body: 'Schools register → teachers push assignments + class roster + leaderboard live in one place.' },
  { icon: '🌍', title: 'Country-localized', body: 'Pakistan boards (Punjab, Sindh, Federal) + Cambridge/IB native. India, Saudi, UAE rolling out.' },
];

// =============================================================================
// Step components
// =============================================================================

function StepSubject({ subjects, selected, onPick }: { subjects: Subject[]; selected?: string; onPick: (id: string) => void }) {
  return (
    <div>
      <Heading n={1} title="Apna subject chuno" sub="Math, Physics, Biology — jo bhi tumhe parhna hai." />
      <div className="grid gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {subjects.map((s) => {
          const active = selected === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onPick(s.id)}
              className={`group flex flex-col items-start gap-1.5 rounded-card border p-4 text-left transition hover:-translate-y-1 ${
                active
                  ? 'border-[#F0B90B] bg-[#F0B90B]/8 ring-2 ring-[#F0B90B]/30'
                  : 'border-glass bg-card/60 hover:border-purple-light'
              }`}
            >
              <span className="text-3xl">{s.icon}</span>
              <span className="text-sm font-semibold text-white">{s.name}</span>
              <span className="text-[10px] text-white/50">{s.pillar}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepLevel({ selected, onPick, onBack }: { selected?: Level; onPick: (l: Level) => void; onBack: () => void }) {
  const levels: { id: Level; label: string; icon: string; desc: string }[] = [
    { id: 'school',       label: 'School',       icon: '🏫', desc: 'Grade 1 — Grade 12' },
    { id: 'college',      label: 'College',      icon: '📘', desc: 'F.Sc · F.A · I.Com · I.C.S' },
    { id: 'university',   label: 'University',   icon: '🎓', desc: 'BS · BA · MS · PhD' },
    { id: 'professional', label: 'Professional', icon: '💼', desc: 'CA · CFA · MBBS · LLB' },
  ];
  return (
    <div>
      <Heading n={2} title="Apna level chuno" sub="School, College, University, ya Professional?" onBack={onBack} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {levels.map((lv) => {
          const active = selected === lv.id;
          return (
            <button
              key={lv.id}
              onClick={() => onPick(lv.id)}
              className={`flex items-center gap-3 rounded-card border p-4 text-left transition hover:-translate-y-1 ${
                active ? 'border-[#F0B90B] bg-[#F0B90B]/8 ring-2 ring-[#F0B90B]/30' : 'border-glass bg-card/60 hover:border-purple-light'
              }`}
            >
              <span className="text-3xl">{lv.icon}</span>
              <div>
                <div className="text-sm font-semibold text-white">{lv.label}</div>
                <div className="text-[11px] text-white/55">{lv.desc}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepInstitution({
  query, setQuery, results, selected, onPick, onSkip, onBack,
}: {
  query: string;
  setQuery: (q: string) => void;
  results: Institution[];
  selected?: string;
  onPick: (id: string) => void;
  onSkip: () => void;
  onBack: () => void;
}) {
  return (
    <div>
      <Heading n={3} title="Apna idara/school/uni chuno" sub="Agar tumhara idara EHB-registered hai to syllabus auto-load hoga · warna self-study mode chuno." onBack={onBack} />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Idara dhundo (e.g. Beaconhouse, NUST, AKU, City School)…"
          className="flex-1 min-w-[260px] rounded-card border border-glass bg-card/60 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-purple-light"
        />
        <button onClick={onSkip} className="rounded-chip border border-glass bg-card/60 px-3 py-2 text-xs text-white/70 hover:bg-white/5">
          Skip · Self-study mode
        </button>
      </div>

      {results.length === 0 ? (
        <div className="rounded-card border border-dashed border-glass bg-card/40 p-6 text-center text-sm text-white/55">
          Koi idara match nahi hua. Apne school/uni se kaho EHB par register karein — verified after 7 days.
          <div className="mt-2"><Link href="/institutions/register" className="font-semibold text-[#F0B90B] hover:underline">Register your institution →</Link></div>
        </div>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2">
          {results.map((i) => {
            const active = selected === i.id;
            return (
              <button
                key={i.id}
                onClick={() => onPick(i.id)}
                className={`flex items-center gap-3 rounded-card border p-3 text-left transition hover:-translate-y-1 ${
                  active ? 'border-[#F0B90B] bg-[#F0B90B]/8' : 'border-glass bg-card/60 hover:border-purple-light'
                }`}
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-card bg-gradient-to-br from-[#7B6EF6]/30 to-[#7B6EF6]/10 text-xl">
                  {i.type === 'school' ? '🏫' : i.type === 'college' ? '📘' : '🎓'}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-sm font-semibold text-white">{i.name}</span>
                    {i.isEhbVerified ? (
                      <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-chip border border-emerald-400/40 bg-emerald-400/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
                        ✓ EHB Verified
                      </span>
                    ) : null}
                  </div>
                  <div className="text-[11px] text-white/55">{i.city}, {i.country} · {i.studentsEnrolled?.toLocaleString() || '—'} students</div>
                  <div className="mt-1.5">
                    <StlChip level={i.stlLevel} verifier={i.name} verifierStl={i.stlLevel} size="xs" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StepClass({
  classes, selected, onPick, onBack, level,
}: {
  classes: ClassDef[];
  selected?: string;
  onPick: (id: string) => void;
  onBack: () => void;
  level?: Level;
}) {
  return (
    <div>
      <Heading n={4} title="Apni class chuno" sub={level === 'school' ? 'Grade 1 to Grade 12' : level === 'college' ? 'F.Sc · F.A · I.Com · I.C.S' : 'Year + program'} onBack={onBack} />
      {classes.length === 0 ? (
        <div className="rounded-card border border-dashed border-glass bg-card/40 p-6 text-center text-sm text-white/55">
          Iss subject + level ke liye classes load nahi ho rahin. Subject ya level change karo.
        </div>
      ) : (
        <div className="grid gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {classes.map((c) => {
            const active = selected === c.id;
            return (
              <button
                key={c.id}
                onClick={() => onPick(c.id)}
                className={`flex flex-col gap-1 rounded-card border p-3 text-left transition hover:-translate-y-1 ${
                  active ? 'border-[#F0B90B] bg-[#F0B90B]/8' : 'border-glass bg-card/60 hover:border-purple-light'
                }`}
              >
                <span className="text-sm font-semibold text-white">{c.label}</span>
                {c.board ? <span className="text-[10px] text-white/50">{c.board}</span> : null}
                <span className="mt-1 text-[10px] text-white/40">{c.subjects.length} subjects</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StepBooks({
  books, klass, institution, subject, onPick, onBack,
}: {
  books: Book[];
  klass?: ClassDef;
  institution?: Institution;
  subject?: Subject;
  onPick: (id: string) => void;
  onBack: () => void;
}) {
  return (
    <div>
      <Heading
        n={5}
        title={`${klass?.label || 'Class'} ki books`}
        sub={`${subject ? subject.name + ' · ' : ''}${institution ? institution.name : 'Self-study'}`}
        onBack={onBack}
      />
      {books.length === 0 ? (
        <div className="rounded-card border border-dashed border-glass bg-card/40 p-6 text-center text-sm text-white/55">
          Books abhi seed nahi hui. Production launch tak full library load hogi (1K → 50K → 500K).
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {books.map((b) => (
            <button
              key={b.id}
              onClick={() => onPick(b.id)}
              className="group flex flex-col gap-2 rounded-card border border-glass bg-card/60 p-3 text-left transition hover:-translate-y-1 hover:border-purple-light"
            >
              {/* Cover */}
              <div
                className="relative aspect-[3/4] w-full overflow-hidden rounded-card"
                style={{
                  background: `linear-gradient(135deg, ${b.coverColor} 0%, ${b.coverColor}99 50%, ${b.coverColor}55 100%)`,
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 4px 16px rgba(0,0,0,0.4)',
                }}
              >
                <div className="absolute inset-0 flex flex-col justify-between p-3">
                  <div className="text-[9px] font-bold uppercase tracking-widest text-white/80">{b.board}</div>
                  <div>
                    <div className="text-sm font-bold leading-tight text-white">{b.title}</div>
                    <div className="mt-1 text-[10px] text-white/70">{b.edition || '2024'} · {b.pages}pp · {b.chapterCount} ch</div>
                  </div>
                </div>
                {/* glossy plastic coating */}
                <div className="pointer-events-none absolute inset-0 rounded-card" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.18) 100%)' }} />
              </div>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-1.5">
                <StlChip level={b.stlLevel} verifier={b.verifier} verifierStl={b.verifierStl} verifiedBy={b.verifiedBy} verifiedAt={b.verifiedAt} size="xs" />
                <span className="text-[10px] text-white/50">🌍 {(b.globalReadersThisMonth / 1000).toFixed(0)}K reading</span>
              </div>

              <div className="mt-auto flex items-center justify-between rounded-card border border-glass bg-[#0C0E1A]/60 px-2 py-1.5 text-[10px]">
                <span className="text-white/55">Open with AI tutor</span>
                <span className="font-semibold text-[#F0B90B]">Start →</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Heading({ n, title, sub, onBack }: { n: number; title: string; sub?: string; onBack?: () => void }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-3">
      <div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-[#F0B90B]">Step {n} of 5</div>
        <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        {sub ? <p className="mt-1 text-[12px] text-white/60">{sub}</p> : null}
      </div>
      {onBack ? (
        <button onClick={onBack} className="rounded-chip border border-glass bg-card/60 px-3 py-1.5 text-[11px] text-white/70 hover:bg-white/5">
          ← Back
        </button>
      ) : null}
    </div>
  );
}
