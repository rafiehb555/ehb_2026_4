'use client';

/**
 * AI Tutor Panel — right-side panel for the book reader.
 *
 * 7 modes (per EDUCATION-AI-DASHBOARD.md):
 *   💬 Ask · 📖 Phase summary · 🧠 ELI5 · ⚡ 2-min crash course
 *   🌍 Global research · ✅ Verified facts · ❌ Rejected/flop · 🔒 Secret
 *
 * Each mode pre-fills the context to current paragraph, sends to /api/ai/route
 * with industry=education + feature=book-tutor.
 *
 * Currently uses mock responses (offline dev). Production: real LLM.
 */
import { useState, useRef, useEffect } from 'react';
import type { Book, BookChapter } from '@/lib/education/data';

type ModeId = 'ask' | 'phase' | 'eli5' | 'crash' | 'global' | 'verified' | 'rejected' | 'secret';

interface Mode {
  id: ModeId;
  icon: string;
  label: string;
  short: string;
  hint: string;
  minStl?: number;
}

const MODES: Mode[] = [
  { id: 'ask',      icon: '💬', label: 'Ask',             short: 'Ask',          hint: 'Free-form chat about this chapter' },
  { id: 'phase',    icon: '📖', label: 'Phase summary',   short: 'Phases',       hint: 'Compress chapter into 5-7 phases' },
  { id: 'eli5',     icon: '🧠', label: 'ELI5',            short: 'ELI5',         hint: 'Explain like I am 5' },
  { id: 'crash',    icon: '⚡', label: '2-min crash',     short: 'Crash',        hint: '2-minute audio narrative + 5 takeaways' },
  { id: 'global',   icon: '🌍', label: 'Global research', short: 'Global',       hint: 'Top 5 active research worldwide' },
  { id: 'verified', icon: '✅', label: 'Verified facts',  short: 'Verified',     hint: 'STL-verified facts + verifier' },
  { id: 'rejected', icon: '❌', label: 'Flop / rejected', short: 'Rejected',     hint: 'Common myths · outdated info' },
  { id: 'secret',   icon: '🔒', label: 'Secret / pro',    short: 'Secret', hint: 'Pro-grade content (STL L8+ required)', minStl: 8 },
];

interface Msg { role: 'user' | 'ai'; mode?: ModeId; text: string; ts: number; }

interface Props {
  book: Book;
  chapter: BookChapter;
  currentParagraphId?: string | null;
  voiceOn: boolean;
  onToggleVoice: () => void;
  userStl?: number;
}

export function AiTutorPanel({ book, chapter, currentParagraphId, voiceOn, onToggleVoice, userStl = 1 }: Props) {
  const [activeMode, setActiveMode] = useState<ModeId>('ask');
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'ai', text: `Asalaam-o-Alaikum! Aap "${book.title}" — Chapter ${chapter.number}: ${chapter.title} parh rahe ho. Mujhse koi bhi sawal pucho ya neeche se mode chuno.`, ts: Date.now() },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, busy]);

  async function runMode(mode: ModeId, customQuery?: string) {
    const m = MODES.find((x) => x.id === mode)!;
    if (m.minStl && userStl < m.minStl) {
      setMessages((p) => [
        ...p,
        { role: 'ai', text: `🔒 ${m.label} mode locked — requires STL L${m.minStl}+. Apka current STL L${userStl} hai. Upgrade your verification to unlock.`, ts: Date.now() },
      ]);
      return;
    }
    setActiveMode(mode);
    const prompt =
      customQuery ||
      (mode === 'phase'    ? `Chapter ${chapter.number} ko 5-7 phases me toro · har phase 2 lines` :
       mode === 'eli5'     ? `Is chapter ko 5-saal ke bachay ki tarah samjhao` :
       mode === 'crash'    ? `2-minute crash course is chapter ka` :
       mode === 'global'   ? `Globally is topic per top 5 research kya ho rahi hai` :
       mode === 'verified' ? `Is chapter me STL-verified facts kya hain — verifier ke saath` :
       mode === 'rejected' ? `Is topic ki common myths · outdated info kya hain` :
       mode === 'secret'   ? `Is topic ka pro-grade · advanced content` :
       'Ask anything about this chapter');

    setMessages((p) => [...p, { role: 'user', mode, text: m.label + ': ' + prompt, ts: Date.now() }]);
    setBusy(true);

    try {
      // Production: POST /api/ai/route
      // const r = await fetch('/api/ai/route', { method: 'POST', body: JSON.stringify({ query: prompt, industry: 'education', mode: 'assistant', feature: 'book-tutor', bookId: book.id, chapterId: chapter.id }) });
      // const data = await r.json();
      await new Promise((res) => setTimeout(res, 700));
      const reply = MOCK_REPLY(mode, chapter, book);
      setMessages((p) => [...p, { role: 'ai', mode, text: reply, ts: Date.now() }]);
      if (voiceOn && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(reply.replace(/\*\*|`|#|>/g, '').slice(0, 400));
        u.rate = 1.05;
        window.speechSynthesis.speak(u);
      }
    } catch {
      setMessages((p) => [...p, { role: 'ai', text: 'Network error · please try again', ts: Date.now() }]);
    } finally {
      setBusy(false);
    }
  }

  function send() {
    const t = input.trim();
    if (!t) return;
    setInput('');
    runMode('ask', t);
  }

  return (
    <div className="flex h-full flex-col bg-[#0F1224] border-l border-glass">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-glass px-4 py-3">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#F0B90B]">EHB Dev AI · Tutor</div>
          <div className="mt-0.5 text-[11px] text-white/55">Chapter {chapter.number} · {chapter.title}</div>
        </div>
        <button
          onClick={onToggleVoice}
          className={`flex h-8 w-8 items-center justify-center rounded-card border text-sm transition ${
            voiceOn ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300' : 'border-glass bg-card/60 text-white/55'
          }`}
          title={voiceOn ? 'Voice on' : 'Voice off'}
        >
          {voiceOn ? '🔊' : '🔇'}
        </button>
      </div>

      {/* Mode strip */}
      <div className="grid grid-cols-4 gap-1 border-b border-glass bg-card/40 p-2">
        {MODES.map((m) => {
          const active = activeMode === m.id;
          const locked = m.minStl && userStl < m.minStl;
          return (
            <button
              key={m.id}
              onClick={() => runMode(m.id)}
              title={m.hint + (locked ? ` · Locked (STL L${m.minStl}+)` : '')}
              className={`flex flex-col items-center gap-0.5 rounded-card border px-1 py-1.5 text-[9px] font-semibold transition ${
                active
                  ? 'border-[#F0B90B]/60 bg-gradient-to-br from-[#F0B90B]/20 to-[#F0B90B]/5 text-[#F0B90B]'
                  : locked
                  ? 'border-glass bg-card/40 text-white/30'
                  : 'border-glass bg-card/40 text-white/65 hover:bg-white/5'
              }`}
            >
              <span className="text-base">{m.icon}</span>
              <span className="truncate">{m.short}</span>
              {locked ? <span className="text-[8px]">🔒</span> : null}
            </button>
          );
        })}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-2 overflow-y-auto px-3 py-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[92%] rounded-2xl px-3 py-2 text-[12px] leading-relaxed ${
              m.role === 'user'
                ? 'ml-auto bg-gradient-to-br from-[#7B6EF6]/30 to-[#5B4EE6]/15 text-white border border-[#7B6EF6]/30'
                : 'bg-card/60 text-white/85 border border-glass'
            }`}
          >
            {m.mode ? (
              <div className="mb-1 inline-flex items-center gap-1 rounded-chip bg-black/20 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider">
                {MODES.find((x) => x.id === m.mode)?.icon} {MODES.find((x) => x.id === m.mode)?.short}
              </div>
            ) : null}
            <div className="whitespace-pre-wrap">{m.text}</div>
          </div>
        ))}
        {busy ? (
          <div className="flex items-center gap-2 rounded-2xl border border-glass bg-card/60 px-3 py-2 text-[11px] text-white/55">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#F0B90B]" />
            EHB Dev AI is thinking…
          </div>
        ) : null}
      </div>

      {/* Input */}
      <div className="border-t border-glass bg-card/40 p-2">
        <div className="flex items-center gap-1.5">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder={`Ask about Chapter ${chapter.number}…`}
            className="flex-1 rounded-chip border border-glass bg-[#0C0E1A]/70 px-3 py-2 text-[12px] text-white outline-none placeholder:text-white/40 focus:border-purple-light"
          />
          <button
            onClick={send}
            disabled={busy || !input.trim()}
            className="rounded-chip bg-gradient-to-r from-[#F0B90B] to-[#BA7517] px-3 py-2 text-[11px] font-semibold text-[#412402] transition disabled:opacity-50"
          >
            Send →
          </button>
        </div>
        <div className="mt-1 flex items-center justify-between px-1 text-[9px] text-white/40">
          <span>📝 Try the Exam button after this chapter</span>
          <span>L0 · 3/day free</span>
        </div>
      </div>
    </div>
  );
}

function MOCK_REPLY(mode: ModeId, chapter: BookChapter, book: Book): string {
  switch (mode) {
    case 'phase':
      return `Yahan "${chapter.title}" ke 5 phases hain:\n\n1️⃣ INPUTS — CO₂ + H₂O + sunlight (Page ${chapter.pageStart})\n2️⃣ ABSORPTION — Chlorophyll absorbs photons in chloroplasts\n3️⃣ LIGHT REACTION — Splits water · releases O₂\n4️⃣ CALVIN CYCLE — Builds glucose from CO₂\n5️⃣ OUTPUTS — Glucose stored · O₂ released to atmosphere\n\nKisi bhi phase pe click karo · main detail mein le jaonga.`;
    case 'eli5':
      return `Soocho plants chote chote solar-powered kitchens hain. 🌞🍳\n\n• Sun light = stove ki gas\n• Chlorophyll (green color) = pan jo garmi pakarta hai\n• CO₂ + Water = ingredients (atta + paani)\n• Glucose = pakai hui roti (food)\n• Oxygen = bhaap jo bahar nikalti hai (humare liye saans)\n\nIs lihaaz se plants apna khaana khud banate hain · aur humein saans bhi dete hain. Kya pyari deal hai!`;
    case 'crash':
      return `⚡ 2-MIN CRASH COURSE\n\n📌 Definition: Photosynthesis is plants making food from sun + water + CO₂.\n📌 Equation: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂\n📌 Where: Chloroplasts (green plant cells)\n📌 Two stages: Light reactions (thylakoid) + Calvin cycle (stroma)\n📌 4 controlling factors: light · CO₂ · temperature · water\n\nKey takeaways:\n1. Plants are the only producers — base of all food chains\n2. Oxygen we breathe came from photosynthesis\n3. Without it · animals (us) cannot exist\n4. Climate change reduces it via heat stress\n5. Lab work is on "artificial photosynthesis" for clean fuel`;
    case 'global':
      return `🌍 GLOBALLY · top 5 research areas on photosynthesis (2024-2026):\n\n1. **Artificial photosynthesis** — MIT (2024). Making liquid fuel directly from sunlight + water. ✅ Verified · STL L9.\n2. **Quantum coherence** — Univ of Chicago (2025). Photosynthesis uses quantum effects for 95%+ efficiency. ✅ Peer-reviewed.\n3. **Crop yield boost** — Univ of Illinois (2024). Engineering Rubisco to feed +10% more people by 2050. ✅ STL L9.\n4. **Anoxygenic bacteria** — Caltech (2025). Photosynthesis without oxygen — life beyond Earth? ⏳ Hot debate.\n5. **CRISPR-edited algae** — UC Berkeley (2026). Algae that absorb 4× more CO₂ for climate engineering.\n\n12.4M students worldwide are reading this exact topic this month.`;
    case 'verified':
      return `✅ VERIFIED FACTS (STL-trusted):\n\n• Photosynthesis equation: 6CO₂+6H₂O+light→C₆H₁₂O₆+6O₂ — ✅ Verified by Punjab Textbook Board · STL L7\n• Chlorophyll is the primary pigment — ✅ WHO + Khan Academy · STL L9\n• Two stages (Light + Calvin) — ✅ MIT OpenCourseWare · STL L10\n• Optimal temperature 20-30°C for most plants — ✅ ICAR · STL L8\n\nAll cross-referenced with at least 2 independent verified sources.`;
    case 'rejected':
      return `❌ COMMON MYTHS / OUTDATED INFO:\n\n• MYTH: "Plants only photosynthesize during the day"\n  → REALITY (2019): Some shade-adapted plants photosynthesize at very low light levels.\n• MYTH: "Photosynthesis needs O₂"\n  → REALITY: It RELEASES O₂ · doesn't consume it. (Respiration consumes O₂.)\n• OUTDATED (1950s): "Light reaction is independent of temperature"\n  → MODERN: Temperature does affect enzyme rate even in light reactions.\n• REJECTED THEORY: "Plants get their mass from soil"\n  → REALITY: 95%+ of plant mass comes from CO₂ in air (Van Helmont 1648 disproved soil theory).`;
    case 'secret':
      return `🔒 PRO-LEVEL · STL L8+ verified:\n\nATP synthase has a rotational nano-motor inside spinning at ~6000 RPM. It uses the proton gradient across the thylakoid membrane to synthesize ATP at near-100% efficiency — better than any human-made motor.\n\nResearch frontier (2026): Reverse-engineering this mechanism for:\n  - Hydrogen fuel cells (3× better than current platinum catalysts)\n  - Brain-computer interfaces (low-energy biological transistors)\n  - Climate engineering (artificial leaves that fix CO₂ at 10× plant rate)\n\nFunding: $4.2B globally as of Q1 2026 · top labs: MIT · Caltech · Max Planck · IISc · NUST.`;
    default:
      return `Aapka sawal: "${chapter.title}" ke baray me — yeh chapter "${book.title}" ka core hai. Aap kya specifically jaanna chahte hain? Main paragraph-by-paragraph explain kar sakta hoon · ya pehle full summary chahiye?`;
  }
}
