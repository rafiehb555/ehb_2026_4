'use client';

/**
 * /education/teach — Sub-Tutor Onboarding Flow (V1)
 *
 * Per File 2 §2.3 (Tutor user stories) + §3.2 (Tutor Onboarding Flow) +
 *     File 3 §3.1 (T4 Sub-Tutor sub-type) + Hiring Package V1
 *
 * 6-step onboarding:
 * 1. Intro · "Earn ₨5K-₨50K/month teaching with AI"
 * 2. Personal info (name · subjects · experience)
 * 3. PSS L4 KYC (CNIC + selfie + address)
 * 4. CRB exam selection · take subject test
 * 5. Sub-Owner referral OR independent
 * 6. Application submitted · review pending
 *
 * Production wiring (TODO):
 * - POST /api/franchise/applications (existing route)
 * - POST /api/crb/exams/start (existing per task #128)
 * - POST /api/kyc/* (existing PSS L4 stubs)
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// ─────────────────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────────────────

const SUBJECTS_OFFERED = [
  { id: 'math', emoji: '🧮', label: 'Math (1-12)' },
  { id: 'science', emoji: '🔬', label: 'Science (1-12)' },
  { id: 'physics', emoji: '⚛️', label: 'Physics (9-FSc)' },
  { id: 'chemistry', emoji: '🧪', label: 'Chemistry (9-FSc)' },
  { id: 'biology', emoji: '🌱', label: 'Biology (9-FSc)' },
  { id: 'english', emoji: '📖', label: 'English (1-FSc)' },
  { id: 'urdu', emoji: '📜', label: 'Urdu (1-FSc)' },
  { id: 'islamiat', emoji: '🕌', label: 'Islamiat' },
  { id: 'pakstud', emoji: '🌍', label: 'Pak Studies' },
  { id: 'computer', emoji: '💻', label: 'Computer / IT' },
];

const EXPERIENCE_LEVELS = [
  { id: 'fresh', label: 'Fresh · just started' },
  { id: '1-3', label: '1-3 years experience' },
  { id: '3-5', label: '3-5 years' },
  { id: '5-10', label: '5-10 years' },
  { id: '10+', label: '10+ years · senior' },
];

const SUB_TYPES = [
  {
    id: 'sub-tutor',
    emoji: '👤',
    label: 'Sub-Tutor (individual)',
    description: 'Independent · 1-30 students · home/online tutoring',
    minPss: 4,
    minCrb: 'subject cert',
    earnings: '₨5K-30K/month',
  },
  {
    id: 'sub-academy',
    emoji: '🏫',
    label: 'Sub-Academy (organization)',
    description: 'Multi-tutor · 30+ students · full institution',
    minPss: 5,
    minCrb: 'KYB + 5 tutors',
    earnings: '₨30K-300K/month',
  },
  {
    id: 'sub-online',
    emoji: '🌐',
    label: 'Sub-Online (digital-only)',
    description: 'Online-only · platform-based · global reach',
    minPss: 4,
    minCrb: 'digital infra audit',
    earnings: '₨10K-50K/month',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function TutorOnboarding() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);
  const [profile, setProfile] = useState({
    name: '',
    phone: '',
    cnic: '',
    subjects: [] as string[],
    experience: '',
    subType: 'sub-tutor',
    referralCode: '',
    pssVerified: false,
    crbExamTaken: false,
  });

  function next() {
    setStep((s) => Math.min(6, s + 1) as typeof step);
  }
  function prev() {
    setStep((s) => Math.max(1, s - 1) as typeof step);
  }

  function toggleSubject(id: string) {
    setProfile((p) => ({
      ...p,
      subjects: p.subjects.includes(id)
        ? p.subjects.filter((s) => s !== id)
        : [...p.subjects, id],
    }));
  }

  return (
    <div className="min-h-screen bg-[#0C0E1A] text-white">

      <header className="border-b border-white/5 bg-[#13162A]/40 sticky top-0 z-40 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-white/60 hover:text-white text-sm">
            ← Home
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-500 to-purple-500 flex items-center justify-center">
              👨‍🏫
            </div>
            <span className="font-semibold text-sm">Become a Tutor</span>
          </div>
          <span className="text-xs text-white/40">Step {step} of 6</span>
        </div>
        {/* Progress */}
        <div className="max-w-4xl mx-auto px-6 pb-3">
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-purple-500 transition-all"
              style={{ width: `${(step / 6) * 100}%` }}
            />
          </div>
        </div>
      </header>

      <main id="main-content" className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="sr-only">Tutor Onboarding</h1>

        {/* STEP 1 · INTRO */}
        {step === 1 && (
          <section>
            <div className="text-center mb-10">
              <div className="text-6xl mb-4">👨‍🏫</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                Earn <span className="bg-gradient-to-r from-amber-400 to-purple-400 bg-clip-text text-transparent">₨5K-50K/month</span> teaching with AI
              </h2>
              <p className="text-white/60 text-lg">
                EHB AI Sub-Tutors apni saari kaam · students · earnings · sab ek jagah manage karte hain.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              <div className="rounded-xl border border-white/10 bg-[#13162A] p-5">
                <div className="text-3xl mb-2">🤖</div>
                <h3 className="font-semibold mb-2">AI Co-pilot saath</h3>
                <p className="text-sm text-white/60">Lesson plans · grading · parent messages · sab AI draft kar deta hai · aap edit karein.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#13162A] p-5">
                <div className="text-3xl mb-2">💰</div>
                <h3 className="font-semibold mb-2">Direct earnings</h3>
                <p className="text-sm text-white/60">Universal split: 40% aap (Sub Owner) · platform automation · monthly payout JazzCash/Easypaisa.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#13162A] p-5">
                <div className="text-3xl mb-2">🔒</div>
                <h3 className="font-semibold mb-2">Trust badge</h3>
                <p className="text-sm text-white/60">CRB cert + STL badge · students aap par bharosa karenge · platform protect karta hai.</p>
              </div>
            </div>

            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-5 mb-8">
              <h3 className="font-semibold mb-3">🎯 Requirements</h3>
              <ul className="text-sm text-white/80 space-y-1.5 list-disc list-inside">
                <li>Pakistani CNIC (18+ years)</li>
                <li>Subject expertise (verified via CRB exam)</li>
                <li>Smartphone/laptop with internet</li>
                <li>Pass CRB exam · 70%+ to qualify</li>
                <li>POSH + Child Safeguarding training (1 hour · provided)</li>
                <li>Background check · police clearance</li>
              </ul>
            </div>

            <div className="text-center">
              <button
                onClick={next}
                className="px-8 py-3 rounded-lg bg-gradient-to-r from-amber-500 to-purple-500 hover:opacity-90 text-white font-semibold transition"
              >
                Start Application →
              </button>
              <p className="text-xs text-white/40 mt-3">Takes ~10 minutes · save progress anytime</p>
            </div>
          </section>
        )}

        {/* STEP 2 · PERSONAL INFO */}
        {step === 2 && (
          <section>
            <h2 className="text-2xl font-bold mb-2">Aap ke baare me batayein</h2>
            <p className="text-white/60 mb-6">Step 2 · Personal info</p>

            <div className="space-y-4">
              <Field
                label="Aap ka pura naam"
                value={profile.name}
                onChange={(v) => setProfile({ ...profile, name: v })}
                placeholder="Sir Salman Ahmad"
                required
              />
              <Field
                label="Phone (verified during signup)"
                value={profile.phone}
                onChange={(v) => setProfile({ ...profile, phone: v })}
                placeholder="03XX-XXXXXXX"
                type="tel"
              />

              <div>
                <label className="block text-sm font-medium mb-2">Konse subjects teach kar sakte hain? (multiple OK)</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {SUBJECTS_OFFERED.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleSubject(s.id)}
                      className={`text-sm px-3 py-2 rounded-lg border text-left flex items-center gap-2 transition ${
                        profile.subjects.includes(s.id)
                          ? 'bg-amber-500/20 border-amber-500 text-white'
                          : 'bg-white/5 border-white/10 text-white/70 hover:border-amber-500/40'
                      }`}
                    >
                      <span>{s.emoji}</span>
                      <span className="text-xs">{s.label}</span>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-white/40 mt-2">
                  Selected: {profile.subjects.length} subjects · CRB exam per subject required
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Teaching experience</label>
                <div className="space-y-1.5">
                  {EXPERIENCE_LEVELS.map((e) => (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => setProfile({ ...profile, experience: e.id })}
                      className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition ${
                        profile.experience === e.id
                          ? 'bg-amber-500/20 border-amber-500 text-white'
                          : 'bg-white/5 border-white/10 text-white/70 hover:border-amber-500/40'
                      }`}
                    >
                      {e.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Nav onPrev={prev} onNext={next} canNext={!!profile.name && profile.subjects.length > 0 && !!profile.experience} />
          </section>
        )}

        {/* STEP 3 · PSS KYC */}
        {step === 3 && (
          <section>
            <h2 className="text-2xl font-bold mb-2">Identity verification (PSS L4)</h2>
            <p className="text-white/60 mb-6">Step 3 · CNIC + selfie + address</p>

            <div className="space-y-4">
              <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-4">
                <h3 className="font-semibold mb-2">Why we verify</h3>
                <ul className="text-sm text-white/70 space-y-1 list-disc list-inside">
                  <li>Students + parents need to trust their tutor</li>
                  <li>Fake CNIC is illegal · we use NADRA Verisys</li>
                  <li>STL L4 minimum for all Sub-Tutors (per F.11 §3.3)</li>
                  <li>Encrypted storage · Pakistan-only · per Privacy Policy</li>
                </ul>
              </div>

              <Field
                label="CNIC number (XXXXX-XXXXXXX-X)"
                value={profile.cnic}
                onChange={(v) => setProfile({ ...profile, cnic: v })}
                placeholder="35202-1234567-1"
                required
              />

              <div className="rounded-lg border-2 border-dashed border-white/15 p-8 text-center">
                <div className="text-4xl mb-2">📷</div>
                <p className="font-medium mb-1">Upload CNIC photo (front + back)</p>
                <p className="text-xs text-white/40 mb-4">JPG · PNG · max 5MB each</p>
                <button className="px-4 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-sm font-medium">
                  Choose files
                </button>
              </div>

              <div className="rounded-lg border-2 border-dashed border-white/15 p-8 text-center">
                <div className="text-4xl mb-2">🤳</div>
                <p className="font-medium mb-1">Selfie verification (liveness check)</p>
                <p className="text-xs text-white/40 mb-4">AI verifies you match CNIC · auto-routed to NADRA Verisys</p>
                <button className="px-4 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-sm font-medium">
                  Take selfie
                </button>
              </div>

              <Field
                label="Current address (for verification)"
                value=""
                onChange={() => {}}
                placeholder="House X · Street Y · F-7 Markaz · Islamabad"
                required
              />
            </div>

            <Nav
              onPrev={prev}
              onNext={() => {
                setProfile({ ...profile, pssVerified: true });
                next();
              }}
              canNext={!!profile.cnic}
              nextLabel="Submit & Verify →"
            />
          </section>
        )}

        {/* STEP 4 · CRB EXAM */}
        {step === 4 && (
          <section>
            <h2 className="text-2xl font-bold mb-2">CRB Exam · Capability check</h2>
            <p className="text-white/60 mb-6">Step 4 · 70%+ to qualify · per subject</p>

            <div className="rounded-xl border border-purple-500/30 bg-purple-500/5 p-5 mb-6">
              <h3 className="font-semibold mb-2">📝 Exam format</h3>
              <ul className="text-sm text-white/70 space-y-1.5 list-disc list-inside">
                <li>30 multiple-choice questions per subject</li>
                <li>45 minutes · open book NOT allowed</li>
                <li>AI proctor (camera + behavior monitoring · per F.21)</li>
                <li>70%+ score = pass · earn CRB cert + STL boost</li>
                <li>Fail? Retake after 7 days · 3 attempts max</li>
                <li>Pass? Public on your tutor profile · valid 1 year</li>
              </ul>
            </div>

            <div className="space-y-3 mb-6">
              <h3 className="font-semibold">Aap ke selected subjects ka exam:</h3>
              {profile.subjects.map((subjectId) => {
                const subject = SUBJECTS_OFFERED.find((s) => s.id === subjectId);
                if (!subject) return null;
                return (
                  <div key={subjectId} className="rounded-xl border border-white/10 bg-[#13162A] p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{subject.emoji}</span>
                      <div>
                        <div className="font-medium">{subject.label}</div>
                        <div className="text-xs text-white/40">30 Qs · 45 min · 70% to pass</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 text-sm font-medium">
                      Start exam
                    </button>
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-white/40 mb-4">
              💡 Aap pehle profile complete kar lein · CRB exam baad me bhi de sakte hain.
              Lekin first student tab tak nahi milega.
            </p>

            <Nav
              onPrev={prev}
              onNext={() => {
                setProfile({ ...profile, crbExamTaken: true });
                next();
              }}
              canNext={true}
              nextLabel="Continue →"
            />
          </section>
        )}

        {/* STEP 5 · SUB TYPE + REFERRAL */}
        {step === 5 && (
          <section>
            <h2 className="text-2xl font-bold mb-2">Aap kis tarah join karenge?</h2>
            <p className="text-white/60 mb-6">Step 5 · Sub-type selection + optional referral</p>

            <div className="space-y-3 mb-6">
              {SUB_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setProfile({ ...profile, subType: t.id })}
                  className={`w-full text-left rounded-xl border p-5 transition ${
                    profile.subType === t.id
                      ? 'bg-amber-500/10 border-amber-500'
                      : 'bg-[#13162A] border-white/10 hover:border-amber-500/40'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{t.emoji}</span>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{t.label}</h3>
                      <p className="text-sm text-white/60 mb-2">{t.description}</p>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="px-2 py-0.5 rounded bg-white/5">PSS L{t.minPss}+</span>
                        <span className="px-2 py-0.5 rounded bg-white/5">{t.minCrb}</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">{t.earnings}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <Field
              label="Sub-Owner referral code (optional)"
              value={profile.referralCode}
              onChange={(v) => setProfile({ ...profile, referralCode: v })}
              placeholder="ABC-Academy-Islamabad"
            />
            <p className="text-xs text-white/40 mt-2 mb-6">
              Agar koi Sub-Academy ne aap ko refer kiya hai · code yahan likhein.
              Otherwise · independent Sub-Tutor banenge.
            </p>

            <Nav onPrev={prev} onNext={next} canNext={true} nextLabel="Submit Application →" />
          </section>
        )}

        {/* STEP 6 · DONE */}
        {step === 6 && (
          <section className="text-center">
            <div className="text-7xl mb-6">🎉</div>
            <h2 className="text-3xl font-bold mb-3">Application submitted!</h2>
            <p className="text-white/60 text-lg mb-8">
              Aap ki Sub-Tutor application receive ho gayi.
              Hum 7-12 days me review karke wapis batayenge.
            </p>

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5 mb-6 text-left max-w-lg mx-auto">
              <h3 className="font-semibold mb-3">⏭ Next steps</h3>
              <ol className="text-sm text-white/80 space-y-2 list-decimal list-inside">
                <li>NADRA Verisys check (1-2 days)</li>
                <li>DMO compliance review (3-5 days)</li>
                <li>CRB exam (if not yet taken)</li>
                <li>POSH + Child Safeguarding training (1 hour)</li>
                <li>Background check (5-7 days)</li>
                <li>Approval → first students assigned</li>
                <li>Or rejection → reason + appeal option</li>
              </ol>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#13162A] p-5 mb-6 text-left max-w-lg mx-auto">
              <h3 className="font-semibold mb-3">📌 Application summary</h3>
              <dl className="text-sm space-y-2">
                <div className="flex justify-between"><dt className="text-white/60">Name</dt><dd>{profile.name || '—'}</dd></div>
                <div className="flex justify-between"><dt className="text-white/60">Subjects</dt><dd>{profile.subjects.length} selected</dd></div>
                <div className="flex justify-between"><dt className="text-white/60">Sub-type</dt><dd>{SUB_TYPES.find((t) => t.id === profile.subType)?.label}</dd></div>
                <div className="flex justify-between"><dt className="text-white/60">PSS L4 KYC</dt><dd>{profile.pssVerified ? '✓ pending NADRA' : '⏳ later'}</dd></div>
                <div className="flex justify-between"><dt className="text-white/60">CRB exam</dt><dd>{profile.crbExamTaken ? '✓ scheduled' : '⏳ later'}</dd></div>
                <div className="flex justify-between"><dt className="text-white/60">Referral</dt><dd>{profile.referralCode || 'independent'}</dd></div>
              </dl>
            </div>

            <div className="flex gap-3 justify-center flex-wrap">
              <Link href="/dashboard" className="px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-semibold">
                Go to Dashboard
              </Link>
              <Link href="/profile" className="px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-sm">
                View Profile
              </Link>
            </div>

            <p className="text-xs text-white/40 mt-6">
              Aap WhatsApp pe updates payenge · application status `/profile` me bhi visible.
            </p>
          </section>
        )}

      </main>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

function Field({
  label, value, onChange, placeholder, type = 'text', required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">
        {label}
        {required && <span className="text-amber-400 ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 outline-none focus:border-amber-500/50"
      />
    </div>
  );
}

function Nav({
  onPrev, onNext, canNext, nextLabel = 'Next →',
}: {
  onPrev: () => void;
  onNext: () => void;
  canNext: boolean;
  nextLabel?: string;
}) {
  return (
    <div className="flex justify-between mt-8 pt-6 border-t border-white/5">
      <button
        onClick={onPrev}
        className="px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-sm"
      >
        ← Back
      </button>
      <button
        onClick={onNext}
        disabled={!canNext}
        className={`px-6 py-2.5 rounded-lg font-medium text-sm transition ${
          canNext
            ? 'bg-gradient-to-r from-amber-500 to-purple-500 hover:opacity-90 text-white'
            : 'bg-white/5 text-white/30 cursor-not-allowed'
        }`}
      >
        {nextLabel}
      </button>
    </div>
  );
}
