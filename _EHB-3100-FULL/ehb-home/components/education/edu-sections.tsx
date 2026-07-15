'use client';

/**
 * Education page content blocks — KPI tiles · trending · verified facts ·
 * top students leaderboard · featured teachers · newsroom · FAQ.
 *
 * Spec: ehb-info/15-ui-system/EDUCATION-AI-DASHBOARD.md
 */
import { useState } from 'react';
import { stlChip } from '@/lib/education/data';

// =============================================================================
// 1. Today's snapshot — 4 KPI tiles
// =============================================================================
export function TodaySnapshot() {
  const tiles = [
    { label: "Today's classes",   value: '3',     unit: 'live',     tint: '#7B6EF6', icon: '📅', sub: 'Next at 4:30 PM' },
    { label: 'Pending homework',  value: '2',     unit: 'tasks',    tint: '#F0A030', icon: '📝', sub: 'Due tomorrow' },
    { label: 'Books read this wk',value: '1.4',   unit: 'avg',      tint: '#2BBFA0', icon: '📖', sub: '+22% vs last' },
    { label: 'AI tutor calls',    value: '17',    unit: '/30 today',tint: '#F0B90B', icon: '🤖', sub: '13 left · L0' },
  ];
  return (
    <section>
      <SectionHeading kicker="Daily snapshot" title="Aap ka Education AI dashboard" sub="Real-time picture of your day · live classes, AI usage, learning streak." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className="group relative overflow-hidden rounded-card border border-glass bg-card/60 p-4 transition hover:-translate-y-1">
            <div
              className="absolute inset-x-0 top-0 h-0.5"
              style={{ background: `linear-gradient(90deg, ${t.tint}, ${t.tint}33)` }}
            />
            <div className="flex items-start justify-between">
              <span className="text-2xl">{t.icon}</span>
              <span className="rounded-chip border border-glass bg-black/30 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-white/55">live</span>
            </div>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold" style={{ color: t.tint }}>{t.value}</span>
              <span className="text-[10px] uppercase tracking-wider text-white/55">{t.unit}</span>
            </div>
            <div className="text-[12px] font-semibold text-white">{t.label}</div>
            <div className="mt-0.5 text-[10px] text-white/55">{t.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// =============================================================================
// 2. Trending in education — hot topics + research + exams
// =============================================================================
export function TrendingTopics() {
  const HOT = [
    { tag: '🔥 Most studied',     items: [
      { title: 'Photosynthesis (Bio Ch 4)',          readers: '12.4M', stl: 7 },
      { title: 'Newton\'s Laws of Motion (Phy Ch 3)',readers: '9.8M',  stl: 8 },
      { title: 'Quadratic Equations (Math Ch 4)',    readers: '8.2M',  stl: 7 },
      { title: 'Cell Biology (Bio Ch 1)',            readers: '7.6M',  stl: 7 },
    ]},
    { tag: '🔬 Hottest research', items: [
      { title: 'Artificial photosynthesis (MIT 2024)',     readers: '$1.2B funding', stl: 10 },
      { title: 'CRISPR-edited algae (UC Berkeley 2026)',   readers: 'Phase 2',       stl: 9 },
      { title: 'Quantum biology (Univ of Chicago 2025)',   readers: 'Peer-reviewed', stl: 9 },
    ]},
    { tag: '📝 Trending exams',   items: [
      { title: 'F.Sc Pre-Med · Bio mock 2026 Q1',    readers: '184K attempts', stl: 8 },
      { title: 'Punjab Board · Math Ch 4 quiz',      readers: '142K attempts', stl: 7 },
      { title: 'MBBS Year-1 Anatomy mid-term sample',readers: '38K attempts',  stl: 9 },
    ]},
  ];
  return (
    <section>
      <SectionHeading kicker="Globally · this month" title="Trending in education" sub="Real-time pulse of what students worldwide are studying, researching, and testing." />
      <div className="grid gap-4 lg:grid-cols-3">
        {HOT.map((col) => (
          <div key={col.tag} className="rounded-card border border-glass bg-card/60 p-4">
            <div className="mb-3 text-[11px] font-bold uppercase tracking-widest text-[#F0B90B]">{col.tag}</div>
            <ul className="space-y-2.5">
              {col.items.map((it, i) => {
                const c = stlChip(it.stl);
                return (
                  <li key={it.title} className="flex items-start gap-2 rounded-card border border-transparent p-2 transition hover:border-glass hover:bg-white/[0.03]">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-white/8 text-[10px] font-bold text-white/65">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12px] font-semibold text-white">{it.title}</div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-white/45">
                        <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />
                        L{it.stl} · {it.readers}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// =============================================================================
// 3. Verified facts library — chip cloud
// =============================================================================
export function VerifiedFactsLibrary() {
  const FACTS = [
    { fact: '6CO₂ + 6H₂O + light → glucose + 6O₂',          stl: 7,  by: 'Punjab Textbook Board' },
    { fact: 'Earth is ~4.54B years old',                      stl: 10, by: 'IUGS' },
    { fact: 'Speed of light c ≈ 299,792 km/s in vacuum',      stl: 10, by: 'NIST' },
    { fact: 'DNA has 4 bases: A, T, G, C',                    stl: 9,  by: 'Nobel Prize 1962' },
    { fact: 'Newton\'s 2nd law: F = m × a',                   stl: 10, by: 'Royal Society' },
    { fact: 'π ≈ 3.14159265 (irrational, transcendental)',    stl: 10, by: 'Mathematics Subject Classification' },
    { fact: 'Plants release O₂ during photosynthesis',         stl: 7,  by: 'WHO + Khan Academy' },
    { fact: 'Pakistan independence: 14 August 1947',           stl: 8,  by: 'Federal Board' },
    { fact: 'Mitochondria = powerhouse of the cell',           stl: 9,  by: 'Cell Biology Society' },
    { fact: 'Avogadro\'s number ≈ 6.022 × 10²³',              stl: 10, by: 'NIST' },
  ];
  const REJECTED = [
    'Plants only photosynthesize during the day · ❌',
    'Humans use 10% of their brain · ❌ neuroscience-debunked',
    'Light bulbs invented by Edison alone · ❌ Swan + others',
    'Sugar makes children hyperactive · ❌ studies disagree',
    'We swallow 8 spiders/year sleeping · ❌ urban myth',
  ];
  return (
    <section>
      <SectionHeading
        kicker="Trust system · Polkadot anchored"
        title="Verified facts library"
        sub="Every fact in every EHB book is traceable to an adara (board · regulator · peer-reviewer). Click any chip to see the verification chain."
      />
      <div className="grid gap-4 lg:grid-cols-[60%_40%]">
        <div className="rounded-card border border-emerald-400/25 bg-emerald-400/[0.04] p-4">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-emerald-300">✅ Verified · last 7 days</div>
          <div className="flex flex-wrap gap-1.5">
            {FACTS.map((f) => {
              const c = stlChip(f.stl);
              return (
                <span
                  key={f.fact}
                  className="inline-flex items-center gap-1.5 rounded-chip border px-2.5 py-1 text-[11px] transition hover:-translate-y-0.5"
                  title={`Verified by ${f.by} · STL L${f.stl}`}
                  style={{
                    background: `${c.color}1a`,
                    borderColor: `${c.color}55`,
                    color: '#E8EAF4',
                  }}
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />
                  {f.fact}
                  <span className="ml-1 rounded bg-black/30 px-1 py-0.5 text-[9px] font-bold" style={{ color: c.color }}>L{f.stl}</span>
                </span>
              );
            })}
          </div>
        </div>
        <div className="rounded-card border border-red-400/25 bg-red-400/[0.04] p-4">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-red-300">❌ Rejected / flop info</div>
          <ul className="space-y-1.5 text-[12px] text-white/80">
            {REJECTED.map((r) => (
              <li key={r} className="rounded-card border border-red-400/15 bg-black/20 px-2.5 py-1.5 line-through decoration-red-400/40">
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[10px] text-white/45">
            Education AI flags these so students never memorize wrong info. If you find more, click 👎 in the tutor panel.
          </p>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// 4. Top students leaderboard — STL ladder for education
// =============================================================================
export function TopStudentsLeaderboard() {
  const STUDENTS = [
    { rank: 1, name: 'Hamza Saeed',     city: 'Lahore',  stl: 9, books: 47, exams: 124, streak: 96 },
    { rank: 2, name: 'Aisha Tariq',     city: 'Karachi', stl: 9, books: 41, exams: 112, streak: 84 },
    { rank: 3, name: 'Bilal Ahmed',     city: 'Lahore',  stl: 8, books: 38, exams: 98,  streak: 71 },
    { rank: 4, name: 'Sara Akram',      city: 'Islamabad',stl:8, books: 36, exams: 89,  streak: 62 },
    { rank: 5, name: 'Usman Ali',       city: 'Multan',  stl: 8, books: 34, exams: 81,  streak: 58 },
    { rank: 6, name: 'Mehwish Tariq',   city: 'Lahore',  stl: 7, books: 31, exams: 74,  streak: 47 },
    { rank: 7, name: 'You',             city: 'Karachi', stl: 5, books: 12, exams: 28,  streak: 8, isYou: true },
  ];
  return (
    <section>
      <SectionHeading kicker="STL ladder · this month" title="Top students globally" sub="Climb by reading books, passing exams, helping classmates. Top 100 are featured to recruiters & universities." />
      <div className="overflow-hidden rounded-card border border-glass bg-card/60">
        <table className="w-full text-left text-[12px]">
          <thead>
            <tr className="border-b border-glass bg-black/20 text-[9px] uppercase tracking-widest text-white/50">
              <th className="px-4 py-2.5">Rank</th>
              <th className="px-2 py-2.5">Student</th>
              <th className="px-2 py-2.5 text-center">Edu STL</th>
              <th className="px-2 py-2.5 text-center">Books</th>
              <th className="px-2 py-2.5 text-center">Exams</th>
              <th className="px-2 py-2.5 text-right">Day streak</th>
            </tr>
          </thead>
          <tbody>
            {STUDENTS.map((s) => {
              const c = stlChip(s.stl);
              return (
                <tr key={s.rank} className={`border-b border-glass last:border-b-0 transition hover:bg-white/[0.03] ${s.isYou ? 'bg-[#F0B90B]/5' : ''}`}>
                  <td className="px-4 py-2.5">
                    <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold ${
                      s.rank === 1 ? 'bg-[#F0B90B] text-[#412402]' :
                      s.rank === 2 ? 'bg-white/30 text-white' :
                      s.rank === 3 ? 'bg-[#BA7517]/60 text-white' :
                      'bg-white/8 text-white/65'
                    }`}>
                      {s.rank === 1 ? '🥇' : s.rank === 2 ? '🥈' : s.rank === 3 ? '🥉' : `#${s.rank}`}
                    </span>
                  </td>
                  <td className="px-2 py-2.5">
                    <div className="font-semibold text-white">{s.name} {s.isYou ? <span className="ml-1 rounded bg-[#F0B90B]/25 px-1.5 py-0.5 text-[9px] font-bold text-[#F0B90B]">YOU</span> : null}</div>
                    <div className="text-[10px] text-white/45">{s.city}</div>
                  </td>
                  <td className="px-2 py-2.5 text-center">
                    <span className="inline-flex items-center gap-1 rounded-chip border px-2 py-0.5 text-[10px] font-bold" style={{ background: `${c.color}1a`, borderColor: `${c.color}55`, color: c.color }}>
                      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />
                      L{s.stl}
                    </span>
                  </td>
                  <td className="px-2 py-2.5 text-center text-white/85">{s.books}</td>
                  <td className="px-2 py-2.5 text-center text-white/85">{s.exams}</td>
                  <td className="px-2 py-2.5 text-right">
                    <span className="font-semibold text-[#F0A030]">{s.streak} 🔥</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// =============================================================================
// 5. Featured teachers
// =============================================================================
export function FeaturedTeachers() {
  const TEACHERS = [
    { name: 'Dr. Aysha Khan',    subject: 'Biology',     city: 'Lahore',  rating: 4.9, students: 2400, stl: 9, badge: 'Top 1%' },
    { name: 'Prof. Tahir Ali',   subject: 'Physics',     city: 'Karachi', rating: 4.8, students: 1800, stl: 9, badge: 'Mentor' },
    { name: 'Mr. Asad Khan',     subject: 'Mathematics', city: 'Lahore',  rating: 4.9, students: 3100, stl: 9, badge: 'Top 1%' },
    { name: 'Mrs. Sana Shah',    subject: 'Chemistry',   city: 'Islamabad',rating: 4.7, students: 1500, stl: 8, badge: 'New' },
  ];
  return (
    <section>
      <SectionHeading kicker="Verified by EHB CRB" title="Featured teachers" sub="EHB-verified teachers ranked by student outcomes, exam pass rate, and STL." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {TEACHERS.map((t) => {
          const c = stlChip(t.stl);
          return (
            <div key={t.name} className="rounded-card border border-glass bg-card/60 p-4 transition hover:-translate-y-1">
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full text-xl" style={{ background: `linear-gradient(135deg, ${c.color}, ${c.color}99)` }}>
                  {t.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </div>
                <span className="rounded-chip bg-[#F0B90B]/15 px-1.5 py-0.5 text-[9px] font-bold text-[#F0B90B] border border-[#F0B90B]/30">{t.badge}</span>
              </div>
              <div className="mt-3 text-[13px] font-semibold text-white">{t.name}</div>
              <div className="text-[10px] text-white/55">{t.subject} · {t.city}</div>
              <div className="mt-2 flex items-center justify-between rounded-card border border-glass bg-black/20 px-2.5 py-1.5 text-[10px]">
                <span className="text-white/65">⭐ {t.rating}</span>
                <span className="text-white/65">{t.students.toLocaleString()} students</span>
                <span className="font-bold" style={{ color: c.color }}>L{t.stl}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// =============================================================================
// 6. Education newsroom
// =============================================================================
export function EducationNewsroom() {
  const NEWS = [
    { tag: 'New books',  title: '+4,200 books added this week',      body: 'Cambridge IGCSE + IB DP libraries now live · STL chips on every chapter.', when: '2h ago', tint: '#7B6EF6' },
    { tag: 'Institution',title: 'AKU registered · 2,800 students enrolled', body: 'Aga Khan University Pakistan joined as STL L10 partner.',          when: '1d ago', tint: '#2BBFA0' },
    { tag: 'Research',   title: 'Quantum biology added to Pro tier',  body: 'Univ of Chicago paper indexed · STL L9 · L8+ users can read.',           when: '2d ago', tint: '#F0B90B' },
    { tag: 'Country',    title: 'Saudi Arabia rolling out',           body: 'Ministry of Education partnership for K-12 books.',                       when: '4d ago', tint: '#F05858' },
    { tag: 'Update',     title: 'Voice tutor available in Urdu',      body: 'Web Speech API · same accent as Pakistan TV.',                            when: '1w ago', tint: '#A98DFF' },
  ];
  return (
    <section>
      <SectionHeading kicker="What's new" title="Education AI newsroom" sub="Live updates on books, institutions, research, and country rollouts." />
      <div className="grid gap-2.5 lg:grid-cols-2">
        {NEWS.map((n) => (
          <div key={n.title} className="flex items-start gap-3 rounded-card border border-glass bg-card/60 p-3 transition hover:-translate-y-0.5">
            <span
              className="mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-full"
              style={{ background: n.tint, boxShadow: `0 0 8px ${n.tint}99` }}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="rounded-chip px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider" style={{ background: `${n.tint}22`, color: n.tint, border: `1px solid ${n.tint}44` }}>{n.tag}</span>
                <span className="text-[10px] text-white/45">{n.when}</span>
              </div>
              <div className="mt-1 text-[13px] font-semibold text-white">{n.title}</div>
              <div className="mt-0.5 text-[11px] text-white/60">{n.body}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// =============================================================================
// 7. FAQ accordion
// =============================================================================
export function EducationFAQ() {
  const FAQ = [
    { q: 'Free L0 me kya milta hai?', a: 'Roz 3 chapter reads + 30 AI tutor questions/day + 1 exam attempt/chapter every 24h. Forever free · no credit card.' },
    { q: 'Pori book ek din me kaise read kar sakta hu?', a: '"📖 Phase summary" mode chapter ko 5-7 phases (~2 lines each) me toor deta hai. Term ki 12 chapters = 84 phases ≈ 90 minutes focused reading.' },
    { q: 'STL kaise grow karta hai meri?', a: 'Pass an AI exam (≥60%) → +1 CRB micro-credit. 10 micro-credits in a subject → CRB level +1 → Education STL recalculated. Visible within 5 sec.' },
    { q: 'Book me jo facts hain wo verified kaise hain?', a: 'Har book par STL chip + verifier name (e.g. Punjab Textbook Board · L7). Click chip → modal me pori verification chain (PSS+CRB+DMO + Polkadot anchor) khulta hai.' },
    { q: 'Mera school EHB par registered nahi · phir bhi padh sakta hu?', a: 'Haan · "Skip · Self-study mode" chuno. Books library se khud select karo. Apne school ko EHB join karne ko bolo · 7 din me verification ho jata hai.' },
    { q: 'Kaunsi languages support hain?', a: 'Web UI: English + Roman Urdu (live) · Arabic + Turkish (Phase 5). Books: Pakistan boards (Punjab/Sindh/Federal) + Cambridge + IB native. India + Saudi + UAE rolling out.' },
    { q: 'Cheating se kaise bachte ho exams me?', a: 'Question pool randomized per attempt · 90s/question default · 1 attempt/24h on free L0 · webcam check optional for paid exams · question generated from chapter not pulled from a static bank.' },
    { q: '"Rejected info" tab kya hai?', a: 'Common myths + outdated science (e.g. "humans use 10% of brain") jo students aksar memorize kar lete hain. AI inko surface karta hai taa-keh aap wrong information memorize na karein.' },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section>
      <SectionHeading kicker="Quick answers" title="Sab se zyada poochay janay walay sawalat" sub="Pak/India/Saudi students ke 8 most-asked questions about Education AI." />
      <div className="rounded-card border border-glass bg-card/60 divide-y divide-glass">
        {FAQ.map((f, i) => {
          const isOpen = open === i;
          return (
            <button
              key={i}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-white/[0.03]"
            >
              <span className={`mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-[10px] transition ${isOpen ? 'bg-[#F0B90B] text-[#412402]' : 'bg-white/10 text-white/65'}`}>
                {isOpen ? '−' : '+'}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold text-white">{f.q}</div>
                {isOpen ? <div className="mt-1.5 text-[12px] leading-relaxed text-white/65">{f.a}</div> : null}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

// =============================================================================
// Heading helper
// =============================================================================
function SectionHeading({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mb-5">
      <div className="text-[10px] font-bold uppercase tracking-widest text-[#F0B90B]">{kicker}</div>
      <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">{title}</h2>
      {sub ? <p className="mt-2 max-w-3xl text-sm text-white/60">{sub}</p> : null}
    </div>
  );
}
