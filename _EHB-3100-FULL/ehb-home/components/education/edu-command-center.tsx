'use client';

/**
 * Education AI Command Center — same UX as the /dev-ai search bar but tuned to
 * education intents: tutor · summarize · exam · translate · research · verify · upload.
 *
 * Spec: ehb-info/15-ui-system/EDUCATION-AI-DASHBOARD.md
 * Mirrors style of /dev-ai page (mode chips · intent strip · file upload · big input).
 */
import { useRef, useState } from 'react';

type ModeId = 'assistant' | 'agent' | 'robot';
type IntentKey = 'all' | 'tutor' | 'summarize' | 'exam' | 'translate' | 'research' | 'verify' | 'upload';

const MODES: { id: ModeId; icon: string; label: string; minTier: string; color: string; }[] = [
  { id: 'assistant', icon: '✨', label: 'Assistant', minTier: 'L0+', color: '#5DCAA5' },
  { id: 'agent',     icon: '⚡', label: 'Agent',     minTier: 'L7+', color: '#7F77DD' },
  { id: 'robot',     icon: '🔒', label: 'Robot',     minTier: 'L9+', color: '#9CA3AF' },
];

const INTENTS: Record<Exclude<IntentKey, 'all'>, { icon: string; label: string; color: string; glow: string; sample: string }> = {
  tutor:     { icon: '👨‍🏫', label: 'Tutor',      color: '#7B6EF6', glow: 'rgba(123,110,246,0.45)', sample: 'Algebra Ch 4 samjhao step-by-step' },
  summarize: { icon: '📖', label: 'Summarize',  color: '#2BBFA0', glow: 'rgba(43,191,160,0.45)',   sample: 'Photosynthesis chapter ko 5 phases me toro' },
  exam:      { icon: '📝', label: 'Exam',       color: '#F0B90B', glow: 'rgba(240,185,11,0.45)',   sample: 'Mujhse Calvin cycle pe 5 questions pucho' },
  translate: { icon: '🔤', label: 'Translate',  color: '#A98DFF', glow: 'rgba(169,141,255,0.45)',  sample: 'Es Urdu paragraph ko English me convert karo' },
  research:  { icon: '🌍', label: 'Research',   color: '#5DCAA5', glow: 'rgba(93,202,165,0.45)',   sample: 'Globally is topic per kya research ho rahi hai' },
  verify:    { icon: '✅', label: 'Verify',     color: '#34D399', glow: 'rgba(52,211,153,0.45)',   sample: 'Yeh fact STL-verified hai ya nahi?' },
  upload:    { icon: '📎', label: 'Upload',     color: '#F59E0B', glow: 'rgba(245,158,11,0.45)',   sample: 'PDF upload karunga · uska summary do' },
};

const TRENDING_QUERIES = [
  'Photosynthesis ko 90 sec me samjhao',
  'F.Sc Bio Ch 4 ka exam de',
  'Newton 2nd law ELI5',
  'Past 3-year Punjab Board trend Math',
  'CRISPR globally kya status hai',
];

export function EduCommandCenter({ defaultIntent = 'all' }: { defaultIntent?: IntentKey }) {
  const [activeModes, setActiveModes] = useState<Set<ModeId>>(new Set(['assistant']));
  const [intents, setIntents] = useState<Set<IntentKey>>(new Set(['all']));
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [attached, setAttached] = useState<string[]>([]);
  const [voiceOn, setVoiceOn] = useState(false);
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);
  const [lastQuery, setLastQuery] = useState<string>('');
  const fileRef = useRef<HTMLInputElement>(null);

  function toggleMode(id: ModeId) {
    setActiveModes((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id); else next.add(id);
      if (next.size === 0) next.add('assistant');
      return next;
    });
  }

  function toggleIntent(k: IntentKey) {
    setIntents((s) => {
      const next = new Set(s);
      if (k === 'all') return new Set(['all']);
      next.delete('all');
      if (next.has(k)) next.delete(k); else next.add(k);
      if (next.size === 0) next.add('all');
      return next;
    });
  }

  function onPickFiles(files: FileList | null) {
    if (!files) return;
    const names = Array.from(files).map((f) => f.name).slice(0, 5);
    setAttached((p) => [...p, ...names].slice(0, 5));
  }

  async function ask(text = input) {
    const q = text.trim();
    if (!q || busy) return;
    setBusy(true);
    setResponse(null);
    setFeedback(null);
    setLastQuery(q);
    try {
      // Production wires to /api/ai/route with industry=education + features=intent[s]
      await new Promise((r) => setTimeout(r, 700));
      const ix = Array.from(intents).filter((i) => i !== 'all');
      const intentTag = ix.length ? `[${ix.join(' · ')}]` : '[all]';
      setResponse(`${intentTag} Aapne pucha: "${q}" — ye demo response hai (production me Education AI tutor with phase-summary + STL-verified facts ka full answer dega).`);
    } finally {
      setBusy(false);
      setInput('');
    }
  }

  async function sendFeedback(helpful: boolean) {
    if (feedback) return; // already sent
    setFeedback(helpful ? 'up' : 'down');

    const apiBase = (process.env.NEXT_PUBLIC_API_BASE as string) || '';
    const body = JSON.stringify({
      handlerId: 'edu.command-center',
      helpful,
      query: lastQuery,
    });

    // Step 1.1 — POST must always succeed from the user's POV.
    // Try once, retry once on network/5xx failure, then fail silent.
    async function attempt() {
      const r = await fetch(`${apiBase}/api/learn/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body,
      });
      if (!r.ok && r.status >= 500) throw new Error(`http_${r.status}`);
      return r;
    }
    try {
      await attempt();
    } catch {
      try { await attempt(); } catch { /* swallow · validation phase only */ }
    }
  }

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-glass p-4 sm:p-5"
      style={{
        background: 'radial-gradient(900px 320px at 10% 0%, rgba(123,110,246,0.18), transparent 70%), radial-gradient(700px 300px at 90% 100%, rgba(43,191,160,0.14), transparent 70%), linear-gradient(180deg, #131628 0%, #0F1224 100%)',
        boxShadow: '0 18px 50px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.05)',
      }}
    >
      {/* Header strip */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-chip border border-[#F0B90B]/40 bg-[#F0B90B]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#F0B90B]">
          🎓 Education AI · Tutor mode
        </span>
        <span className="inline-flex items-center gap-1 rounded-chip border border-glass bg-card/60 px-2 py-1 text-[10px] text-white/65">
          STL gate · Multi-AI transparency
        </span>
        <button
          onClick={() => setVoiceOn((v) => !v)}
          className={`ml-auto rounded-chip border px-2.5 py-1 text-[11px] transition ${
            voiceOn ? 'border-emerald-400/45 bg-emerald-400/10 text-emerald-300' : 'border-glass bg-card/60 text-white/65'
          }`}
          title={voiceOn ? 'Voice on' : 'Voice off'}
        >
          {voiceOn ? '🔊 Voice on' : '🔇 Voice off'}
        </button>
      </div>

      {/* MODE CHIPS */}
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        {MODES.map((m) => {
          const on = activeModes.has(m.id);
          return (
            <button
              key={m.id}
              onClick={() => toggleMode(m.id)}
              className="group relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition hover:scale-105"
              style={{
                background: on ? `linear-gradient(135deg, ${m.color}, ${m.color}aa)` : `${m.color}1a`,
                color: on ? '#fff' : m.color,
                border: `1px solid ${on ? m.color : `${m.color}55`}`,
                boxShadow: on ? `0 0 12px ${m.color}77, inset 0 1px 0 rgba(255,255,255,0.18)` : 'none',
              }}
            >
              <span>{m.icon}</span>
              {m.label}
              <span className="ml-0.5 text-[9px] opacity-75">{m.minTier}</span>
              {on ? <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-white shadow" /> : null}
            </button>
          );
        })}
        <span className="text-[10px] text-white/45">
          {activeModes.size === 1 ? '1 mode aapke saath' : `${activeModes.size} modes aapke saath`}
        </span>
      </div>

      {/* INTENT STRIP */}
      <div className="mb-3">
        <div className="mb-1.5 flex items-center gap-1.5 px-1">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#F0B90B" strokeWidth="2.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#F0B90B]">What do you want?</span>
          <span className="ml-auto text-[10px] text-white/45">
            {intents.has('all') ? 'All · default' : `${intents.size} selected`}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => toggleIntent('all')}
            className="group relative inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition hover:scale-105"
            style={{
              background: intents.has('all') ? 'linear-gradient(135deg, #F0B90B, #BA7517)' : 'rgba(255,255,255,0.04)',
              color: intents.has('all') ? '#412402' : 'rgba(255,255,255,0.55)',
              border: `1px solid ${intents.has('all') ? '#F0B90B' : 'rgba(255,255,255,0.1)'}`,
              boxShadow: intents.has('all') ? '0 0 10px rgba(240,185,11,0.4)' : 'none',
            }}
          >
            <span style={{ fontSize: 11 }}>{intents.has('all') ? '✓' : '⊕'}</span>
            <span className="text-[10px] font-semibold">All</span>
          </button>
          <span className="mx-0.5 h-5 w-px bg-white/10" />
          {(Object.keys(INTENTS) as Exclude<IntentKey, 'all'>[]).map((k) => {
            const def = INTENTS[k];
            const on = intents.has(k);
            return (
              <button
                key={k}
                onClick={() => toggleIntent(k)}
                title={`${def.label} — try: ${def.sample}`}
                className="group relative inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition hover:scale-105"
                style={{
                  background: on ? `linear-gradient(135deg, ${def.color}, ${def.color}aa)` : `${def.color}15`,
                  border: `1px solid ${on ? def.color : `${def.color}40`}`,
                  boxShadow: on ? `0 0 10px ${def.glow}` : 'none',
                }}
              >
                <span style={{ fontSize: 11 }}>{def.icon}</span>
                <span className="text-[10px] font-semibold" style={{ color: on ? '#fff' : def.color, filter: on ? 'none' : 'brightness(1.4)' }}>
                  {def.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Attachments preview */}
      {attached.length > 0 ? (
        <div className="mb-2 flex flex-wrap gap-1">
          {attached.map((n, i) => (
            <span key={i} className="inline-flex items-center gap-1 rounded-chip border border-glass bg-black/30 px-2 py-0.5 text-[10px] text-white/75">
              📎 {n}
              <button onClick={() => setAttached((p) => p.filter((_, idx) => idx !== i))} className="ml-1 text-white/45 hover:text-white">✕</button>
            </span>
          ))}
        </div>
      ) : null}

      {/* Big input */}
      <div className="relative flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0C0E1A]/70 px-3 py-2.5 focus-within:border-[#7B6EF6]/55">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && ask()}
          placeholder="Apna sawal poocho — Math, Bio, Physics, Urdu, English… (e.g. F.Sc Bio Ch 4 ka summary do)"
          className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
        />
        <button
          onClick={() => fileRef.current?.click()}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-glass bg-card/60 text-sm text-white/70 hover:bg-white/5"
          title="Upload PDF, image, video, doc"
        >
          📎
        </button>
        <input
          ref={fileRef}
          type="file"
          multiple
          onChange={(e) => onPickFiles(e.target.files)}
          accept="image/*,application/pdf,video/*,.doc,.docx,.txt"
          className="hidden"
        />
        <button
          onClick={() => setVoiceOn((v) => !v)}
          className={`flex h-8 w-8 items-center justify-center rounded-full border text-sm transition ${
            voiceOn ? 'border-emerald-400/55 bg-emerald-400/15 text-emerald-200' : 'border-glass bg-card/60 text-white/70 hover:bg-white/5'
          }`}
          title="Voice in/out"
        >
          🎙️
        </button>
        <button
          onClick={() => ask()}
          disabled={busy || !input.trim()}
          className="rounded-full bg-gradient-to-r from-[#F0B90B] to-[#BA7517] px-4 py-2 text-[12px] font-bold text-[#412402] shadow-md transition hover:-translate-y-0.5 disabled:opacity-50"
          style={{ boxShadow: '0 8px 18px rgba(240,185,11,0.3)' }}
        >
          {busy ? '…' : 'Ask →'}
        </button>
      </div>
      <div className="mt-1.5 flex items-center justify-between px-1 text-[9px] text-white/45">
        <span>💡 Upload kuch bhi · 🎙️ voice · 🤖 AI sab read kare ga (image · video · PDF · doc · sheet)</span>
        <span>Free L0 · 3/day</span>
      </div>

      {/* Trending */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-bold text-[#F0B90B]">🔥 Trending</span>
        {TRENDING_QUERIES.map((t) => (
          <button
            key={t}
            onClick={() => setInput(t)}
            className="rounded-chip border border-glass bg-card/40 px-2 py-1 text-[10px] text-white/70 hover:bg-white/5 hover:text-white"
          >
            {t}
          </button>
        ))}
      </div>

      {/* Response card */}
      {response ? (
        <div className="mt-4 rounded-card border border-[#7B6EF6]/35 bg-gradient-to-br from-[#7B6EF6]/12 to-transparent p-3">
          <div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#A98DFF]">
            <span>🤖 EHB Education AI</span>
            <span className="rounded bg-black/30 px-1.5 py-0.5 text-[9px]">HPS · GPT-4o-mini</span>
            <span className="rounded bg-emerald-400/20 px-1.5 py-0.5 text-[9px] text-emerald-300">✅ STL L7</span>
          </div>
          <div className="text-[12px] leading-relaxed text-white/85">{response}</div>
          <div className="mt-2 flex items-center gap-1.5 text-[10px] text-white/45">
            <button
              onClick={() => sendFeedback(true)}
              disabled={feedback !== null}
              className={`rounded-chip border px-2 py-0.5 transition ${
                feedback === 'up'
                  ? 'border-emerald-400/55 bg-emerald-400/15 text-emerald-200'
                  : 'border-glass hover:bg-white/5 disabled:opacity-50'
              }`}
            >
              👍 Helpful{feedback === 'up' ? ' ✓' : ''}
            </button>
            <button
              onClick={() => sendFeedback(false)}
              disabled={feedback !== null}
              className={`rounded-chip border px-2 py-0.5 transition ${
                feedback === 'down'
                  ? 'border-red-400/55 bg-red-400/15 text-red-200'
                  : 'border-glass hover:bg-white/5 disabled:opacity-50'
              }`}
            >
              👎 Not helpful{feedback === 'down' ? ' ✓' : ''}
            </button>
            <span className="ml-auto">Source: HPS module · {new Date().toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
