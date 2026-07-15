/**
 * EHB Dev AI — Dedicated landing/hub page
 *
 * Route: /dev-ai
 * Linked from home page Section 7.5 (EhbDevAiCard)
 * Spec: ehb-info/15-ui-system/EHB-DEV-AI-PAGE.md
 */
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { PublicFooter } from '@/components/ui/public-footer';
import { useDevAiPanel, DevAiSidebar, DevAiLiveCanvas } from '@/components/ai';

const MODULES = [
  { code: 'WMS', label: 'Diagnosis', desc: 'Health AI · symptom check + medicine guide', color: '#A32D2D', sample: 'Mera bukhar 3 din se hai…', minLevel: 'L0+' },
  { code: 'OLS', label: 'Lawyer', desc: 'Legal AI · FBR / family / business law', color: '#534AB7', sample: 'FBR notice ka jawab kaise?', minLevel: 'L0+' },
  { code: 'HPS', label: 'Tutor', desc: 'Education AI · ELI5 + 2-min crash course', color: '#1D9E75', sample: 'Quadratic equation samjhao', minLevel: 'L0+' },
  { code: 'JPS', label: 'Resume', desc: 'Career AI · CV + cover letter + interview', color: '#185FA5', sample: 'Dubai role ke liye CV banao', minLevel: 'L0+' },
  { code: 'GSM', label: 'Business', desc: 'Business AI · scaling + marketing + ops', color: '#F0B90B', sample: 'Karyana shop ko scale karo', minLevel: 'L0+' },
  { code: 'FRX', label: 'Franchise', desc: 'Franchise AI · ROI + tier compare', color: '#C44D8B', sample: 'Sub L8 ka ROI batao', minLevel: 'L0+' },
];

const MODES = [
  {
    name: 'Assistant',
    level: 'L0+ · FREE',
    gradient: 'linear-gradient(155deg, #1D9E75, #085041)',
    desc: 'Q&A · summary · explain · generate',
    features: ['Direct chat', 'Voice in/out', '6 modules', 'Memory off optional'],
  },
  {
    name: 'Agent',
    level: 'L7+ · PRO',
    gradient: 'linear-gradient(155deg, #534AB7, #26215C)',
    desc: 'Multi-step planning + execution',
    features: ['Plans tasks', 'Tool use', 'Auto-retries', '30-day memory'],
  },
  {
    name: 'Robot',
    level: 'L9+ · ELITE',
    gradient: 'linear-gradient(155deg, #F0B90B, #7A5A04)',
    desc: 'Fully autonomous · 24/7',
    features: ['Schedule jobs', 'Background runs', 'Cross-module', 'Full memory'],
    gold: true,
  },
];

const TRANSPARENCY = [
  { label: 'Source', value: 'WHO 2024', color: '#5DCAA5', bg: 'rgba(29,158,117,0.15)' },
  { label: 'Service', value: 'WMS Diagnosis', color: '#AFA9EC', bg: 'rgba(83,74,183,0.15)' },
  { label: 'STL', value: 'L8 verified', color: '#F0B90B', bg: 'rgba(240,185,11,0.15)' },
  { label: 'Type', value: 'High-risk · GPT-4', color: '#F09595', bg: 'rgba(163,45,45,0.15)' },
];

const SAFETY = [
  { icon: '✓', text: 'Verified sources only' },
  { icon: '🛡', text: 'STL gate per response' },
  { icon: '🌐', text: 'Industry filter (37)' },
  { icon: '🔒', text: 'Memory off toggle' },
  { icon: '⏱', text: 'Daily quota guardrails' },
  { icon: '☪', text: 'Halal / PK content filter' },
];

const PROMPTS = [
  'Ask anything… (legal, business, health, jobs…)',
  'Bukhar 3 din se hai, kya karon?',
  'FBR notice ka jawab kaise likhon?',
  'Dubai job ke liye CV improve karo',
  'Karyana shop ka business plan',
  'Sub L8 franchise ka ROI batao',
];

const TRENDING = ['Tax filing PK', 'Resume for Dubai', 'Franchise ROI', 'FBR notice reply'];

// STL ladder colors (per canonical 15-ui-system/HOME-PAGE-DESIGN.md)
const STL_LEVELS: { level: number; name: string; from: string; to: string; text: string }[] = [
  { level: 1, name: 'FREE',     from: '#5C6072', to: '#2C2E3A', text: '#fff' },
  { level: 2, name: 'BASIC',    from: '#4A7FBC', to: '#1E3A5F', text: '#fff' },
  { level: 3, name: 'NORMAL',   from: '#4DAB7E', to: '#1F5A3E', text: '#fff' },
  { level: 4, name: 'STANDARD', from: '#4DA8B5', to: '#1E5862', text: '#fff' },
  { level: 5, name: 'ADVANCED', from: '#6F62D6', to: '#3B2F8A', text: '#fff' },
  { level: 6, name: 'HIGH',     from: '#8B4DC4', to: '#4F1F7A', text: '#fff' },
  { level: 7, name: 'PRO',      from: '#C44D8B', to: '#7A1F50', text: '#fff' },
  { level: 8, name: 'VIP',      from: '#F0B90B', to: '#7A5A04', text: '#412402' },
  { level: 9, name: 'ELITE',    from: '#8B6B3F', to: '#3F2D14', text: '#fff' },
  { level: 10, name: 'SUPREME', from: '#5F4D7A', to: '#2F1F4A', text: '#fff' },
];

type ModeKey = 'assistant' | 'agent' | 'robot';

// User intent — what they actually want to do with this query
type IntentKey = 'find' | 'ask' | 'live' | 'plan' | 'fill' | 'buy' | 'create' | 'voice';

const INTENT_DEFS: Record<IntentKey, {
  label: string;
  desc: string;
  icon: string;
  color: string;
  glow: string;
}> = {
  find:   { label: 'Find',   desc: 'Search results',  icon: '🔍', color: '#1D9E75', glow: 'rgba(29,158,117,0.5)' },
  ask:    { label: 'Ask',    desc: 'Chat Q&A',         icon: '💬', color: '#4A7FBC', glow: 'rgba(74,127,188,0.5)' },
  live:   { label: 'Live',   desc: 'Real-time data',   icon: '📊', color: '#A32D2D', glow: 'rgba(163,45,45,0.5)' },
  plan:   { label: 'Plan',   desc: 'Schedule/timeline',icon: '📅', color: '#7F77DD', glow: 'rgba(127,119,221,0.5)' },
  fill:   { label: 'Fill',   desc: 'Forms/profile',    icon: '📝', color: '#BA7517', glow: 'rgba(186,117,23,0.5)' },
  buy:    { label: 'Buy',    desc: 'Cart/checkout',    icon: '🛒', color: '#F0B90B', glow: 'rgba(240,185,11,0.5)' },
  create: { label: 'Create', desc: 'Generate output',  icon: '✍️', color: '#C44D8B', glow: 'rgba(196,77,139,0.5)' },
  voice:  { label: 'Voice',  desc: 'Voice-only mode',  icon: '🎤', color: '#5DCAA5', glow: 'rgba(93,202,165,0.5)' },
};

const MODE_DEFS: Record<ModeKey, {
  label: string;
  desc: string;
  minLevel: string;
  active: boolean;
  locked: boolean;
  color: string;
  glow: string;
  iconPath: string;
}> = {
  assistant: {
    label: 'Assistant',
    desc: 'Sawaal-jawab',
    minLevel: 'L0+',
    active: true,
    locked: false,
    color: '#1D9E75',
    glow: 'rgba(29,158,117,0.55)',
    iconPath: 'M12 2l1.5 4.5h4.5l-3.6 3 1.4 4.5L12 11.5 8.2 14l1.4-4.5L6 6.5h4.5z',
  },
  agent: {
    label: 'Agent',
    desc: 'Multi-step plan',
    minLevel: 'L7+',
    active: true,
    locked: false,
    color: '#7F77DD',
    glow: 'rgba(127,119,221,0.55)',
    iconPath: 'M9 5h6m-6 0a3 3 0 1 0-3 3v8a3 3 0 1 0 3 3m0-14v14m6-14a3 3 0 1 1 3 3v8a3 3 0 1 1-3 3m0-14v14',
  },
  robot: {
    label: 'Robot',
    desc: 'Autonomous 24/7',
    minLevel: 'L9+',
    active: false,
    locked: true,
    color: '#F0B90B',
    glow: 'rgba(240,185,11,0.55)',
    iconPath: 'M12 2v3M8 21h8m-9-3h10a2 2 0 0 0 2-2V9a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v7a2 2 0 0 0 2 2zM9 12h.01M15 12h.01',
  },
};

export default function DevAiLandingPage() {
  const router = useRouter();
  const panel = useDevAiPanel();
  const [query, setQuery] = useState('');
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [modes, setModes] = useState<Record<ModeKey, boolean>>({
    assistant: true,
    agent: true,
    robot: false,
  });
  const [agentCount, setAgentCount] = useState(127);
  // Attached files (images / videos / PDFs / docs / sheets / audio)
  const [attached, setAttached] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const list = e.target.files;
    if (!list) return;
    const arr = Array.from(list);
    setAttached((prev) => [...prev, ...arr].slice(0, 5)); // max 5 attachments
    e.target.value = ''; // reset so same file can be re-selected
  }

  function removeAttached(idx: number) {
    setAttached((prev) => prev.filter((_, i) => i !== idx));
  }

  function fileIcon(f: File): string {
    if (f.type.startsWith('image/')) return '🖼';
    if (f.type.startsWith('video/')) return '🎬';
    if (f.type.startsWith('audio/')) return '🎵';
    if (f.type === 'application/pdf') return '📕';
    if (f.type.includes('sheet') || f.name.endsWith('.csv') || f.name.endsWith('.xlsx')) return '📊';
    if (f.type.includes('word') || f.name.endsWith('.docx')) return '📝';
    if (f.type.includes('presentation') || f.name.endsWith('.pptx')) return '📑';
    if (f.type.startsWith('text/')) return '📄';
    return '📎';
  }

  function fileSize(b: number): string {
    if (b < 1024) return `${b} B`;
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`;
    return `${(b / (1024 * 1024)).toFixed(1)} MB`;
  }

  // STL level filter — null = "All", otherwise Set of selected levels (1-10)
  const [stlFilter, setStlFilter] = useState<Set<number> | null>(null);

  // Intent filter — null = "All" (try everything), otherwise Set of intents
  const [intentFilter, setIntentFilter] = useState<Set<IntentKey> | null>(null);

  function toggleIntent(key: IntentKey) {
    setIntentFilter((prev) => {
      if (prev === null) return new Set([key]);
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
        if (next.size === 0) return null;
      } else {
        next.add(key);
      }
      return next;
    });
    // Auto-actions on intent click — make UX feel smart
    if (key === 'voice') {
      // Voice → trigger mic immediately
      window.setTimeout(() => handleVoice(), 100);
    } else if (key === 'live' || key === 'find' || key === 'plan' || key === 'fill' || key === 'buy' || key === 'create') {
      // Action-y intent → auto-enable canvas
      if (!panel.liveCanvas) panel.toggleLiveCanvas();
    }
  }
  function selectAllIntents() {
    setIntentFilter(null);
  }
  const isAllIntents = intentFilter === null;
  const activeIntents = intentFilter ? Array.from(intentFilter) : [];

  function toggleStlLevel(level: number) {
    setStlFilter((prev) => {
      if (prev === null) {
        // Was "All" — switch to single select
        return new Set([level]);
      }
      const next = new Set(prev);
      if (next.has(level)) {
        next.delete(level);
        if (next.size === 0) return null; // back to "All"
      } else {
        next.add(level);
      }
      return next;
    });
  }

  function selectAllLevels() {
    setStlFilter(null);
  }

  const isAllSelected = stlFilter === null;
  const selectedCount = stlFilter ? stlFilter.size : 10;

  useEffect(() => {
    const id = setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % PROMPTS.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  // Live agent count — fluctuates based on active modes (demo)
  useEffect(() => {
    const tick = setInterval(() => {
      const activeModes = Object.values(modes).filter(Boolean).length;
      const base = activeModes === 0 ? 0 : activeModes === 1 ? 50 : activeModes === 2 ? 200 : 500;
      const jitter = Math.floor(Math.random() * (base * 0.3));
      setAgentCount(base + jitter);
    }, 2200);
    return () => clearInterval(tick);
  }, [modes]);

  function toggleMode(key: ModeKey) {
    if (MODE_DEFS[key].locked) {
      router.push('/ai-subscription');
      return;
    }
    setModes((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const activeCount = Object.values(modes).filter(Boolean).length;

  function submit() {
    const q = query.trim();
    if (!q && attached.length === 0) return;
    // Pass STL + intent filters into the AI context (functional integration)
    const stlArr = stlFilter ? Array.from(stlFilter).sort((a, b) => a - b) : null;
    const intentArr = intentFilter ? Array.from(intentFilter) : null;
    // Compose message with attachment summary
    const fileSummary = attached.length > 0
      ? `\n📎 ${attached.length} attachment${attached.length > 1 ? 's' : ''}: ${attached.map((f) => f.name).join(', ')}`
      : '';
    const composed = q || `Yeh files analyze karo`;
    const fullText = composed + fileSummary;

    // Auto-enable Live Canvas if user picked an action-y intent
    const wantsCanvas = intentArr?.some((i) => ['find', 'plan', 'fill', 'buy', 'create'].includes(i));
    if (wantsCanvas && !panel.liveCanvas) {
      panel.toggleLiveCanvas();
    }
    // Auto-enable voice output if Voice intent picked
    const wantsVoice = intentArr?.includes('voice');
    if (wantsVoice && !panel.voiceOutput) {
      panel.toggleVoiceOutput();
    }

    panel.ask(fullText, { stlFilter: stlArr, intents: intentArr });
    setQuery('');
    setAttached([]);
  }

  function handleVoice() {
    const SR =
      typeof window !== 'undefined'
        ? (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognition; SpeechRecognition?: new () => SpeechRecognition }).SpeechRecognition ||
          (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognition }).webkitSpeechRecognition
        : null;
    if (!SR) {
      alert('Voice not supported in this browser. Use Chrome.');
      return;
    }
    const r = new SR();
    r.lang = 'en-US';
    r.onresult = (e: SpeechRecognitionEvent) => setQuery(e.results[0][0].transcript);
    r.start();
  }

  return (
    <>
      <main className="min-h-screen flex" style={{ background: '#0C0E1A', color: '#E8EAF4' }}>
        <DevAiSidebar />
        <div className="flex-1 min-w-0 mx-auto px-3 sm:px-5 lg:px-8 xl:px-12 2xl:px-20 3xl:px-32 py-6 space-y-6">

          {/* ===== AI MARKETPLACE QUICK FILTER STRIP (top) — 2026-07-03 ===== */}
          <section
            className="rounded-2xl px-4 py-3.5 flex flex-col lg:flex-row lg:items-center gap-3"
            style={{ background: '#13162A', border: '1px solid rgba(123,110,246,0.3)', boxShadow: '0 4px 18px rgba(0,0,0,0.35)' }}
          >
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <span className="inline-flex items-center justify-center rounded-lg" style={{ width: 34, height: 34, background: 'linear-gradient(155deg,#7B6EF6,#2BBFA0)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2"><path d="M3 6h18M6 12h12M10 18h4" /></svg>
              </span>
              <div>
                <div className="text-[13px] font-semibold text-white leading-tight">Browse AI Marketplace</div>
                <div className="text-[10px]" style={{ color: '#8E92A8' }}>Filter kar ke poora marketplace kholein</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 lg:ml-2">
              {[
                { l: 'All 38', q: '' },
                { l: 'Regulated', q: '?class=reg' },
                { l: 'Skilled', q: '?class=ski' },
                { l: 'Marketplace', q: '?class=mkt' },
              ].map((c) => (
                <Link key={c.l} href={`/ai-marketplace${c.q}`} className="text-[11px] font-medium px-2.5 py-1 rounded-full transition hover:-translate-y-0.5" style={{ background: 'rgba(123,110,246,0.16)', color: '#C7C2Fb', border: '1px solid rgba(123,110,246,0.35)' }}>
                  {c.l}
                </Link>
              ))}
              <span className="mx-1 text-[10px]" style={{ color: '#4A4E68' }}>·</span>
              {['Free', '3', '5', '7', '9', '10'].map((g) => (
                <Link key={g} href={`/ai-marketplace?stl=${g.toLowerCase()}`} className="text-[11px] font-semibold px-2 py-1 rounded-md transition hover:-translate-y-0.5" style={{ background: 'rgba(240,160,48,0.14)', color: '#F0A030', border: '1px solid rgba(240,160,48,0.3)' }}>
                  {g === '10' ? '10 VIP+' : `STL ${g}`}
                </Link>
              ))}
            </div>
            <Link href="/ai-marketplace" className="lg:ml-auto flex-shrink-0 text-[12px] font-semibold px-3.5 py-2 rounded-lg transition hover:-translate-y-0.5 text-center" style={{ background: 'linear-gradient(135deg,#7B6EF6,#2BBFA0)', color: '#fff' }}>
              Open full marketplace →
            </Link>
          </section>

          {/* HERO */}
          <section
            className="relative overflow-hidden rounded-2xl p-6 sm:p-8"
            style={{
              background: 'linear-gradient(135deg, #0C2E5C 0%, #3B2F8A 50%, #7A1F50 100%)',
              border: '1px solid rgba(240,185,11,0.3)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
            }}
          >
            <div
              className="absolute inset-x-0 top-0 h-px pointer-events-none"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }}
            />
            <div
              className="absolute pointer-events-none"
              style={{
                right: -80,
                top: -60,
                width: 320,
                height: 320,
                background: 'radial-gradient(circle, rgba(240,185,11,0.30), transparent 70%)',
              }}
            />

            <div className="relative flex flex-col lg:flex-row items-start gap-5">
              <div
                className="flex-shrink-0 flex items-center justify-center rounded-2xl"
                style={{
                  width: 96,
                  height: 96,
                  background: 'linear-gradient(155deg, #F0B90B, #BA7517)',
                  boxShadow: '0 8px 24px rgba(240,185,11,0.45), inset 0 1px 0 rgba(255,255,255,0.4)',
                }}
              >
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#412402" strokeWidth="2">
                  <rect x="3" y="6" width="18" height="14" rx="3" />
                  <circle cx="9" cy="13" r="1.5" fill="#412402" />
                  <circle cx="15" cy="13" r="1.5" fill="#412402" />
                  <path d="M12 6V3" />
                  <circle cx="12" cy="2" r="1.2" fill="#412402" />
                  <path d="M8 20l-1 2M16 20l1 2" />
                </svg>
              </div>

              <div className="flex-1 min-w-0">
                <div
                  className="inline-block text-[10px] font-medium tracking-widest mb-2 px-2 py-0.5 rounded-full"
                  style={{ color: '#412402', background: '#F0B90B' }}
                >
                  EHB DEV AI · DEDICATED HUB
                </div>
                <h1 className="text-2xl sm:text-3xl font-medium text-white mb-2 leading-tight">
                  One AI brain. 6 modules. 37 industries.
                </h1>
                <p className="text-[13px] sm:text-sm" style={{ color: '#C8CADD' }}>
                  Trust-verified AI built on EHB&apos;s STL ladder. Voice + memory + agent mode. Free L0 forever.
                </p>
              </div>

              {/* CURRENT PACKAGE CARD — right side of hero (2026-05-04) */}
              <Link
                href="/ai-subscription"
                className="block w-full lg:w-[280px] xl:w-[300px] flex-shrink-0 rounded-xl p-3.5 transition hover:-translate-y-0.5"
                style={{
                  background: 'rgba(0,0,0,0.35)',
                  border: '1px solid rgba(240,185,11,0.4)',
                  backdropFilter: 'blur(8px)',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
                }}
              >
                {/* Header row */}
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex items-center justify-center rounded-md text-[10px] font-bold"
                      style={{
                        width: 30,
                        height: 22,
                        background: 'linear-gradient(135deg, #5C6072, #2C2E3A)',
                        color: '#fff',
                        border: '1px solid rgba(255,255,255,0.15)',
                      }}
                    >
                      L0
                    </span>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest" style={{ color: '#8E92A8' }}>
                        Current plan
                      </div>
                      <div className="text-[12px] font-medium text-white leading-tight">Free · 3/day</div>
                    </div>
                  </div>
                  <span
                    className="text-[9px] px-1.5 py-0.5 rounded-full font-medium"
                    style={{ background: 'rgba(29,158,117,0.2)', color: '#5DCAA5' }}
                  >
                    ✓ Active
                  </span>
                </div>

                {/* Current features */}
                <div className="grid grid-cols-2 gap-x-2 gap-y-1 mb-3 pb-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="text-[10px]" style={{ color: '#C8CADD' }}>✔ Basic chat</div>
                  <div className="text-[10px]" style={{ color: '#C8CADD' }}>✔ 6 modules</div>
                  <div className="text-[10px]" style={{ color: '#C8CADD' }}>✔ STL coach</div>
                  <div className="text-[10px]" style={{ color: '#C8CADD' }}>✔ Industry match</div>
                </div>

                {/* Next plan teaser */}
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex items-center justify-center rounded-md text-[10px] font-bold"
                      style={{
                        width: 30,
                        height: 22,
                        background: 'linear-gradient(135deg, #4A7FBC, #1E3A5F)',
                        color: '#fff',
                      }}
                    >
                      L1
                    </span>
                    <div>
                      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#F0B90B' }}>
                        Next: Starter
                      </div>
                      <div className="text-[11px]" style={{ color: '#C8CADD' }}>
                        +Listing tools · +Plagiarism · 10/day
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[14px] font-medium text-white leading-tight">$10</div>
                    <div className="text-[9px]" style={{ color: '#8E92A8' }}>/mo</div>
                  </div>
                </div>

                {/* Upgrade CTA */}
                <div
                  className="w-full flex items-center justify-center gap-1 py-2 rounded-lg text-[11px] font-medium"
                  style={{
                    background: 'linear-gradient(135deg, #F0B90B, #BA7517)',
                    color: '#412402',
                    boxShadow: '0 3px 10px rgba(240,185,11,0.35)',
                  }}
                >
                  Upgrade to L1 → all 11 plans
                </div>
              </Link>
            </div>

            {/* STL LEVEL FILTER STRIP — 11 buttons (All + L1-L10) */}
            <div
              className="relative mt-5 rounded-2xl p-3"
              style={{
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="flex items-center justify-between mb-2 px-1">
                <div className="flex items-center gap-2">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F0B90B" strokeWidth="2">
                    <path d="M12 2l3 7h7l-5.5 4 2 7-6.5-4.5L5.5 20l2-7L2 9h7z" />
                  </svg>
                  <span className="text-[10px] font-medium tracking-widest" style={{ color: '#F0B90B' }}>
                    FILTER BY TRUST LEVEL
                  </span>
                </div>
                <span className="text-[10px]" style={{ color: '#8E92A8' }}>
                  {isAllSelected
                    ? 'Showing all 10 levels'
                    : `${selectedCount} of 10 selected`}
                </span>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {/* ALL button — premium rainbow accent (represents all 10 tiers) */}
                <button
                  onClick={selectAllLevels}
                  className="group relative rounded-xl transition-all hover:scale-110 hover:-translate-y-0.5 overflow-hidden"
                  style={{
                    minWidth: 60,
                    padding: '8px 12px 6px',
                    background: isAllSelected
                      ? 'linear-gradient(135deg, #F0B90B, #BA7517)'
                      : 'linear-gradient(135deg, rgba(240,185,11,0.12), rgba(186,117,23,0.18))',
                    border: `1px solid ${isAllSelected ? '#F0B90B' : 'rgba(240,185,11,0.45)'}`,
                    boxShadow: isAllSelected
                      ? '0 0 18px rgba(240,185,11,0.55), inset 0 1px 0 rgba(255,255,255,0.25)'
                      : '0 2px 8px rgba(240,185,11,0.15), inset 0 1px 0 rgba(240,185,11,0.3)',
                  }}
                >
                  {/* Top gloss */}
                  <span
                    className="absolute inset-x-0 top-0 pointer-events-none"
                    style={{
                      height: '40%',
                      background: `linear-gradient(180deg, ${isAllSelected ? 'rgba(255,255,255,0.3)' : 'rgba(240,185,11,0.25)'}, transparent)`,
                      borderRadius: '11px 11px 0 0',
                    }}
                  />
                  {/* Rainbow tier stripe (10 colors) at the bottom — represents "all tiers" */}
                  <span
                    className="absolute inset-x-0 bottom-0 pointer-events-none"
                    style={{
                      height: 3,
                      background:
                        'linear-gradient(90deg, #5C6072 0%, #4A7FBC 11%, #4DAB7E 22%, #4DA8B5 33%, #6F62D6 44%, #8B4DC4 55%, #C44D8B 66%, #F0B90B 77%, #8B6B3F 88%, #5F4D7A 100%)',
                      opacity: isAllSelected ? 1 : 0.75,
                      boxShadow: isAllSelected ? '0 0 8px rgba(240,185,11,0.5)' : 'none',
                    }}
                  />
                  <div className="relative flex flex-col items-center justify-center leading-tight">
                    <span
                      className="text-[12px] font-bold"
                      style={{
                        color: isAllSelected ? '#412402' : '#F0B90B',
                        textShadow: isAllSelected ? '0 1px 2px rgba(0,0,0,0.2)' : '0 0 8px rgba(240,185,11,0.4)',
                      }}
                    >
                      {isAllSelected ? '✓ All' : 'All'}
                    </span>
                    <span
                      className="text-[7px] font-semibold tracking-widest mt-0.5"
                      style={{ color: isAllSelected ? '#412402' : '#F0B90B', opacity: 0.85 }}
                    >
                      10 TIERS
                    </span>
                  </div>
                </button>

                <span className="w-px h-9 mx-1" style={{ background: 'rgba(255,255,255,0.12)' }} />

                {/* L1-L10 buttons — each tier with its own color even when inactive */}
                {STL_LEVELS.map((stl) => {
                  const isOn = stlFilter !== null && stlFilter.has(stl.level);
                  // Build color-hinted background even when off
                  const hexFrom = stl.from;
                  const hexTo = stl.to;
                  return (
                    <button
                      key={stl.level}
                      onClick={() => toggleStlLevel(stl.level)}
                      title={`L${stl.level} ${stl.name} — click to ${isOn ? 'remove' : 'add'}`}
                      className="group rounded-xl transition-all hover:scale-110 hover:-translate-y-0.5 relative overflow-hidden"
                      style={{
                        minWidth: 50,
                        padding: '8px 10px 6px',
                        background: isOn
                          ? `linear-gradient(155deg, ${hexFrom}, ${hexTo})`
                          : `linear-gradient(155deg, ${hexFrom}22, ${hexTo}33)`,
                        border: `1px solid ${isOn ? hexFrom : `${hexFrom}55`}`,
                        boxShadow: isOn
                          ? `0 0 14px ${hexFrom}88, 0 4px 12px ${hexTo}44, inset 0 1px 0 rgba(255,255,255,0.2)`
                          : `0 2px 6px ${hexTo}22, inset 0 1px 0 ${hexFrom}33`,
                      }}
                    >
                      {/* Top gloss highlight (always present, brighter when on) */}
                      <span
                        className="absolute inset-x-0 top-0 pointer-events-none"
                        style={{
                          height: '40%',
                          background: `linear-gradient(180deg, ${isOn ? 'rgba(255,255,255,0.22)' : `${hexFrom}33`}, transparent)`,
                          borderRadius: '11px 11px 0 0',
                        }}
                      />

                      {/* Bottom color stripe (always shows the level color) */}
                      <span
                        className="absolute inset-x-0 bottom-0 pointer-events-none"
                        style={{
                          height: 3,
                          background: `linear-gradient(90deg, ${hexFrom}, ${hexTo}, ${hexFrom})`,
                          opacity: isOn ? 1 : 0.85,
                          boxShadow: isOn ? `0 0 8px ${hexFrom}` : 'none',
                        }}
                      />

                      {/* Medal dot (top-left of inactive, hidden when on) */}
                      {!isOn ? (
                        <span
                          className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full"
                          style={{ background: hexFrom, boxShadow: `0 0 4px ${hexFrom}` }}
                        />
                      ) : null}

                      <div className="relative flex flex-col items-center justify-center leading-tight">
                        <span
                          className="text-[12px] font-bold"
                          style={{
                            color: isOn ? stl.text : '#fff',
                            textShadow: isOn ? '0 1px 2px rgba(0,0,0,0.3)' : `0 0 6px ${hexFrom}88`,
                          }}
                        >
                          L{stl.level}
                        </span>
                        <span
                          className="text-[7px] font-semibold tracking-widest mt-0.5"
                          style={{
                            color: isOn ? stl.text : `${hexFrom}`,
                            opacity: isOn ? 0.9 : 0.95,
                            filter: isOn ? 'none' : 'brightness(1.4)',
                          }}
                        >
                          {stl.name}
                        </span>
                      </div>

                      {isOn ? (
                        <span
                          className="absolute -top-1 -right-1 rounded-full flex items-center justify-center text-[9px] font-bold"
                          style={{
                            width: 14,
                            height: 14,
                            background: '#fff',
                            color: hexTo,
                            boxShadow: `0 0 6px ${hexFrom}`,
                            border: `1.5px solid ${hexFrom}`,
                          }}
                        >
                          ✓
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <div className="text-[9px] mt-2 px-1" style={{ color: '#8E92A8' }}>
                💡 {isAllSelected
                  ? 'Sab levels ka data dikhega — doctors, services, products. Specific tier filter karne ke liye L# button click karo.'
                  : `Sirf L${Array.from(stlFilter || []).sort((a,b) => a-b).join(', L')} tier ke verified doctors / services / products dikhainge.`}
              </div>
            </div>

            {/* PREMIUM COMMAND CENTER — mode chips + live counter + input */}
            <div
              className="relative mt-5 rounded-2xl p-3 sm:p-3.5"
              style={{
                background: 'rgba(0,0,0,0.35)',
                border: '1px solid rgba(255,255,255,0.12)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 8px 28px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
              }}
            >
              {/* Top strip: 3 mode chips + live counter */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  {(Object.keys(MODE_DEFS) as ModeKey[]).map((k) => {
                    const def = MODE_DEFS[k];
                    const isOn = modes[k];
                    const isLocked = def.locked;
                    return (
                      <button
                        key={k}
                        onClick={() => toggleMode(k)}
                        title={isLocked ? `Unlocks at ${def.minLevel} — click to upgrade` : `Toggle ${def.label}`}
                        className="group relative flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 transition-transform hover:scale-105"
                        style={{
                          background: isOn
                            ? `linear-gradient(135deg, ${def.color}, ${def.color}aa)`
                            : 'rgba(255,255,255,0.04)',
                          border: `1px solid ${isOn ? def.color : 'rgba(255,255,255,0.08)'}`,
                          boxShadow: isOn ? `0 0 14px ${def.glow}, inset 0 1px 0 rgba(255,255,255,0.2)` : 'none',
                          opacity: isLocked ? 0.65 : 1,
                        }}
                      >
                        {/* Pulsing dot when active */}
                        {isOn ? (
                          <span className="relative flex w-2 h-2">
                            <span
                              className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
                              style={{ background: '#fff' }}
                            />
                            <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#fff' }} />
                          </span>
                        ) : (
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ background: 'rgba(255,255,255,0.25)' }}
                          />
                        )}
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={isOn ? '#fff' : 'rgba(255,255,255,0.5)'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d={def.iconPath} />
                        </svg>
                        <span
                          className="text-[11px] font-semibold"
                          style={{ color: isOn ? '#fff' : 'rgba(255,255,255,0.55)' }}
                        >
                          {def.label}
                        </span>
                        {isLocked ? (
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#F0B90B" strokeWidth="2.5">
                            <rect x="5" y="11" width="14" height="10" rx="2" />
                            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                          </svg>
                        ) : null}
                        {/* Tier badge */}
                        <span
                          className="text-[8px] px-1 py-0.5 rounded font-bold"
                          style={{
                            background: isOn ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.08)',
                            color: isOn ? '#fff' : 'rgba(255,255,255,0.5)',
                          }}
                        >
                          {def.minLevel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live agent counter */}
                <div
                  className="flex items-center gap-2 rounded-full px-2.5 py-1.5"
                  style={{
                    background: activeCount > 0 ? 'rgba(29,158,117,0.12)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${activeCount > 0 ? 'rgba(29,158,117,0.3)' : 'rgba(255,255,255,0.08)'}`,
                  }}
                >
                  {activeCount > 0 ? (
                    <span className="relative flex w-2 h-2">
                      <span
                        className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
                        style={{ background: '#5DCAA5' }}
                      />
                      <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#5DCAA5' }} />
                    </span>
                  ) : (
                    <span className="w-2 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.3)' }} />
                  )}
                  <span className="text-[11px] font-medium tabular-nums" style={{ color: activeCount > 0 ? '#5DCAA5' : '#8E92A8' }}>
                    {agentCount.toLocaleString()}
                  </span>
                  <span className="text-[10px]" style={{ color: '#8E92A8' }}>
                    agents working
                  </span>
                </div>
              </div>

              {/* Active modes summary line — visual cue for non-readers */}
              <div className="flex items-center gap-2 mb-2.5 px-1">
                <div className="flex -space-x-1.5">
                  {(Object.keys(MODE_DEFS) as ModeKey[]).map((k) => {
                    const def = MODE_DEFS[k];
                    const isOn = modes[k];
                    return (
                      <div
                        key={`avatar-${k}`}
                        className="flex items-center justify-center rounded-full"
                        style={{
                          width: 22,
                          height: 22,
                          background: isOn ? `linear-gradient(155deg, ${def.color}, ${def.color}99)` : 'rgba(255,255,255,0.06)',
                          border: '2px solid #1a1a2e',
                          opacity: isOn ? 1 : 0.4,
                          boxShadow: isOn ? `0 0 8px ${def.glow}` : 'none',
                        }}
                      >
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={isOn ? '#fff' : 'rgba(255,255,255,0.4)'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d={def.iconPath} />
                        </svg>
                      </div>
                    );
                  })}
                </div>
                <span className="text-[10px]" style={{ color: '#C8CADD' }}>
                  {activeCount === 0
                    ? '⚠ Koi mode active nahi · neeche se select karo'
                    : activeCount === 1
                    ? `${activeCount} mode aapke saath kaam kar raha hai`
                    : `${activeCount} modes aapke saath kaam kar rahay hain`}
                </span>
              </div>

              {/* INTENT STRIP — user batata hai kya chahta hai */}
              <div className="mb-2.5">
                <div className="flex items-center gap-1.5 mb-1.5 px-1">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#F0B90B" strokeWidth="2.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                  <span className="text-[10px] font-medium tracking-widest" style={{ color: '#F0B90B' }}>
                    WHAT DO YOU WANT?
                  </span>
                  <span className="text-[10px] ml-auto" style={{ color: '#8E92A8' }}>
                    {isAllIntents ? 'All · default' : `${activeIntents.length} selected`}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {/* All button */}
                  <button
                    onClick={selectAllIntents}
                    title="Try everything · default"
                    className="group relative flex items-center gap-1 rounded-full px-2.5 py-1 transition-transform hover:scale-105"
                    style={{
                      background: isAllIntents
                        ? 'linear-gradient(135deg, #F0B90B, #BA7517)'
                        : 'rgba(255,255,255,0.04)',
                      color: isAllIntents ? '#412402' : 'rgba(255,255,255,0.55)',
                      border: `1px solid ${isAllIntents ? '#F0B90B' : 'rgba(255,255,255,0.1)'}`,
                      boxShadow: isAllIntents ? '0 0 10px rgba(240,185,11,0.4)' : 'none',
                    }}
                  >
                    <span style={{ fontSize: 11 }}>{isAllIntents ? '✓' : '⊕'}</span>
                    <span className="text-[10px] font-semibold">All</span>
                  </button>

                  <span className="w-px h-5 mx-0.5" style={{ background: 'rgba(255,255,255,0.1)' }} />

                  {/* Intent buttons */}
                  {(Object.keys(INTENT_DEFS) as IntentKey[]).map((k) => {
                    const def = INTENT_DEFS[k];
                    const isOn = intentFilter !== null && intentFilter.has(k);
                    return (
                      <button
                        key={k}
                        onClick={() => toggleIntent(k)}
                        title={`${def.label} — ${def.desc}`}
                        className="group relative flex items-center gap-1 rounded-full px-2.5 py-1 transition-transform hover:scale-105"
                        style={{
                          background: isOn
                            ? `linear-gradient(135deg, ${def.color}, ${def.color}aa)`
                            : `${def.color}15`,
                          border: `1px solid ${isOn ? def.color : `${def.color}40`}`,
                          boxShadow: isOn ? `0 0 10px ${def.glow}, inset 0 1px 0 rgba(255,255,255,0.15)` : 'none',
                        }}
                      >
                        <span style={{ fontSize: 11 }}>{def.icon}</span>
                        <span
                          className="text-[10px] font-semibold"
                          style={{ color: isOn ? '#fff' : def.color, filter: isOn ? 'none' : 'brightness(1.4)' }}
                        >
                          {def.label}
                        </span>
                        {isOn ? (
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: '#fff', boxShadow: '0 0 4px #fff' }}
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
                <div className="text-[9px] mt-1.5 px-1" style={{ color: '#8E92A8' }}>
                  {isAllIntents
                    ? '💡 Default · AI khud decide kare ga: search · chat · canvas · voice — sab combo'
                    : `💡 Sirf ${activeIntents.map((i) => INTENT_DEFS[i].label).join(' + ')} mode mein response milay ga`}
                </div>
              </div>

              {/* Input row */}
              <div
                className="flex items-center gap-2 rounded-xl px-2 py-1.5"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submit()}
                placeholder={PROMPTS[placeholderIdx]}
                className="flex-1 bg-transparent outline-none px-2 text-[13px] text-white placeholder-gray-400"
              />
              {/* Hidden file input — accepts everything */}
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,video/*,audio/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,text/*,.csv,.json,.zip"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
              {/* Paperclip / attach button */}
              <button
                onClick={() => fileInputRef.current?.click()}
                aria-label="Attach files"
                title="Files / images / videos / PDFs / docs upload karo"
                className="w-9 h-9 rounded-full flex items-center justify-center transition hover:scale-110 relative"
                style={{
                  background: attached.length > 0 ? 'linear-gradient(135deg, #534AB7, #26215C)' : 'rgba(127,119,221,0.15)',
                  border: `1px solid ${attached.length > 0 ? '#534AB7' : 'rgba(127,119,221,0.4)'}`,
                  color: attached.length > 0 ? '#fff' : '#AFA9EC',
                  boxShadow: attached.length > 0 ? '0 0 12px rgba(83,74,183,0.5)' : 'none',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                </svg>
                {attached.length > 0 ? (
                  <span
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold"
                    style={{ background: '#F0B90B', color: '#412402', border: '1.5px solid #1a1a2e' }}
                  >
                    {attached.length}
                  </span>
                ) : null}
              </button>
              <button
                onClick={handleVoice}
                aria-label="Voice input"
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(240,185,11,0.15)',
                  border: '1px solid rgba(240,185,11,0.4)',
                  color: '#F0B90B',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="3" width="6" height="12" rx="3" />
                  <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
                </svg>
              </button>
              <button
                onClick={submit}
                className="px-4 py-2 rounded-lg text-[12px] font-medium"
                style={{
                  background: 'linear-gradient(135deg, #F0B90B, #BA7517)',
                  color: '#412402',
                }}
              >
                Ask →
              </button>
              </div>
              {/* end input row */}

              {/* Attachment preview chips */}
              {attached.length > 0 ? (
                <div className="mt-2 px-1 flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-medium" style={{ color: '#AFA9EC' }}>
                    📎 {attached.length} file{attached.length > 1 ? 's' : ''}:
                  </span>
                  {attached.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px]"
                      style={{
                        background: 'rgba(83,74,183,0.12)',
                        border: '1px solid rgba(127,119,221,0.3)',
                        color: '#E8EAF4',
                      }}
                    >
                      <span>{fileIcon(f)}</span>
                      <span className="font-medium max-w-[140px] truncate">{f.name}</span>
                      <span style={{ color: '#8E92A8' }}>{fileSize(f.size)}</span>
                      <button
                        onClick={() => removeAttached(i)}
                        aria-label="Remove attachment"
                        className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px]"
                        style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  {attached.length < 5 ? (
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="text-[10px] font-medium px-2 py-1 rounded-lg"
                      style={{ background: 'rgba(127,119,221,0.08)', color: '#AFA9EC', border: '1px dashed rgba(127,119,221,0.3)' }}
                    >
                      + Add more
                    </button>
                  ) : (
                    <span className="text-[10px]" style={{ color: '#F0B90B' }}>Max 5 reached</span>
                  )}
                </div>
              ) : null}

              {/* Hint line below input */}
              <div className="text-[9px] mt-2 px-1 flex items-center justify-between flex-wrap gap-2" style={{ color: '#8E92A8' }}>
                <span>💡 📎 Upload kuch bhi · 🎤 voice · ✍️ type · AI sab read kare ga (image · video · PDF · doc · sheet)</span>
                <span>STL gate · Multi-AI transparency</span>
              </div>
            </div>
            {/* end command center */}

            {/* Trending */}
            <div className="relative mt-3 flex items-center gap-2 flex-wrap">
              <span className="text-[11px]" style={{ color: '#8E92A8' }}>🔥 Trending:</span>
              {TRENDING.map((t) => (
                <button
                  key={t}
                  onClick={() => panel.ask(t)}
                  className="text-[11px] px-2.5 py-1 rounded-full transition hover:scale-105"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    color: '#E8EAF4',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </section>

          {/* LIVE AI CANVAS — appears when toggle ON in right panel */}
          <DevAiLiveCanvas />

          {/* FLAGSHIP — EDUCATION AI BANNER */}
          <Link
            href="/education"
            className="group block overflow-hidden rounded-2xl border border-[#7B6EF6]/40 transition hover:-translate-y-1"
            style={{
              background: 'linear-gradient(135deg, rgba(123,110,246,0.22) 0%, rgba(43,191,160,0.16) 50%, rgba(240,185,11,0.14) 100%)',
              boxShadow: '0 12px 36px rgba(123,110,246,0.18), inset 0 1px 0 rgba(255,255,255,0.06)',
            }}
          >
            <div className="grid items-center gap-4 p-5 sm:grid-cols-[auto,1fr,auto]">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl text-3xl"
                style={{
                  background: 'linear-gradient(135deg, #7B6EF6 0%, #2BBFA0 100%)',
                  boxShadow: '0 8px 24px rgba(123,110,246,0.4), inset 0 1px 0 rgba(255,255,255,0.3)',
                }}
              >
                🎓
                <span className="absolute -top-1 -right-1 rounded-chip bg-[#F0B90B] px-1.5 py-0.5 text-[8px] font-bold text-[#412402] shadow">NEW</span>
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#A98DFF]">
                  ⭐ Flagship dashboard · Education AI
                </div>
                <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
                  Pori book ek din mein. AI tutor + STL-verified facts + exam.
                </h3>
                <p className="mt-1 line-clamp-2 text-[12px] text-white/70 sm:text-[13px]">
                  Subject chuno · class chuno · book khulay split-screen me · right side AI tutor 7 modes (phase summary · ELI5 · 2-min crash · global research · verified facts · rejected info · pro). Pass exam → STL upgrade.
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {['📖 Phase summary', '🌍 Global research', '✅ STL trust chain', '📝 AI exam', '🔓 L0 free · 3/day'].map((tag) => (
                    <span key={tag} className="rounded-chip border border-white/10 bg-black/25 px-1.5 py-0.5 text-[10px] text-white/80">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-shrink-0 items-center gap-2 self-stretch">
                <div className="rounded-2xl bg-gradient-to-r from-[#F0B90B] to-[#BA7517] px-4 py-2.5 text-[12px] font-bold text-[#412402] transition group-hover:translate-x-0.5"
                  style={{ boxShadow: '0 6px 14px rgba(240,185,11,0.32)' }}
                >
                  Open Education AI →
                </div>
              </div>
            </div>
          </Link>

          {/* WHAT IS */}
          <section>
            <div className="text-[10px] font-medium tracking-widest mb-1" style={{ color: '#F0B90B' }}>
              SECTION 02 · INTRO
            </div>
            <h2 className="text-xl font-medium text-white mb-3">What is EHB Dev AI?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { icon: '🛡', title: 'Trust + AI', desc: 'Har response pe STL gate · verified sources only' },
                { icon: '⚡', title: 'STL not equal AI Level', desc: '2 alag dimensions · trust score + AI capability' },
                { icon: '🧠', title: 'Memory + Voice', desc: '30-day Redis · Urdu + English voice' },
              ].map((c) => (
                <div
                  key={c.title}
                  className="rounded-xl p-4"
                  style={{
                    background: '#13162A',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  }}
                >
                  <div className="text-2xl mb-2">{c.icon}</div>
                  <div className="text-[13px] font-medium text-white mb-1">{c.title}</div>
                  <div className="text-[11px]" style={{ color: '#8E92A8' }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </section>

          {/* 6 MODULES */}
          <section>
            <div className="text-[10px] font-medium tracking-widest mb-1" style={{ color: '#F0B90B' }}>
              SECTION 03 · 6 MODULES
            </div>
            <h2 className="text-xl font-medium text-white mb-3">One brain, six expert modes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {MODULES.map((m) => (
                <Link
                  key={m.code}
                  href={`/ai-marketplace?module=${m.code.toLowerCase()}`}
                  className="block rounded-xl p-4 transition hover:-translate-y-0.5"
                  style={{
                    background: '#13162A',
                    borderLeft: `3px solid ${m.color}`,
                    border: '1px solid rgba(255,255,255,0.05)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-[10px] font-medium tracking-widest" style={{ color: m.color }}>
                      {m.code} · {m.label.toUpperCase()}
                    </div>
                    <span className="text-[9px] px-1.5 py-0.5 rounded" style={{ background: 'rgba(240,185,11,0.15)', color: '#F0B90B' }}>
                      {m.minLevel}
                    </span>
                  </div>
                  <div className="text-[13px] text-white mb-1">{m.desc}</div>
                  <div className="text-[11px] italic" style={{ color: '#8E92A8' }}>&quot;{m.sample}&quot;</div>
                </Link>
              ))}
            </div>
          </section>

          {/* 3 MODES */}
          <section>
            <div className="text-[10px] font-medium tracking-widest mb-1" style={{ color: '#F0B90B' }}>
              SECTION 04 · 3 MODES
            </div>
            <h2 className="text-xl font-medium text-white mb-3">From assistant to autonomous</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {MODES.map((m) => (
                <div
                  key={m.name}
                  className="rounded-xl p-4 relative overflow-hidden"
                  style={{
                    background: m.gradient,
                    boxShadow: '0 6px 18px rgba(0,0,0,0.4)',
                  }}
                >
                  <div
                    className="absolute inset-x-0 top-0 h-px pointer-events-none"
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)' }}
                  />
                  <div className="text-[10px] font-medium" style={{ color: m.gold ? '#412402' : 'rgba(255,255,255,0.85)' }}>
                    {m.level}
                  </div>
                  <div className="text-[16px] font-medium mt-1" style={{ color: m.gold ? '#412402' : '#fff' }}>
                    {m.name}
                  </div>
                  <div className="text-[11px] mt-1 mb-2" style={{ color: m.gold ? '#412402' : 'rgba(255,255,255,0.8)', opacity: 0.9 }}>
                    {m.desc}
                  </div>
                  <ul className="text-[11px] space-y-0.5" style={{ color: m.gold ? '#412402' : 'rgba(255,255,255,0.85)' }}>
                    {m.features.map((f) => (
                      <li key={f}>· {f}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* MULTI-AI BOX TRANSPARENCY */}
          <section>
            <div className="text-[10px] font-medium tracking-widest mb-1" style={{ color: '#F0B90B' }}>
              SECTION 05 · TRANSPARENCY
            </div>
            <h2 className="text-xl font-medium text-white mb-3">Multi-AI Box — every answer is traceable</h2>
            <div
              className="rounded-xl p-5"
              style={{
                background: '#13162A',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              }}
            >
              <div className="text-[12px] mb-3 leading-relaxed" style={{ color: '#E8EAF4' }}>
                &quot;Bukhar ke liye paracetamol 500mg, 6 ghante ke baad. Agar 3 din se zyada bukhar hai to doctor zaroor dekhayen…&quot;
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TRANSPARENCY.map((t) => (
                  <span
                    key={t.label}
                    className="text-[10px] px-2 py-1 rounded-full font-medium"
                    style={{
                      background: t.bg,
                      color: t.color,
                      border: `1px solid ${t.color}55`,
                    }}
                  >
                    {t.label} · {t.value}
                  </span>
                ))}
              </div>
              <div className="mt-3 pt-3 text-[10px]" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', color: '#8E92A8' }}>
                Har response pe ye 4 chips dikhain — taa-keh user ko pata ho ke jawab kahan se aaya, kaun sa AI ne process kiya, kis trust level pe verified hai.
              </div>
            </div>
          </section>

          {/* PRICING TEASER */}
          <section>
            <div className="text-[10px] font-medium tracking-widest mb-1" style={{ color: '#F0B90B' }}>
              SECTION 06 · PRICING
            </div>
            <Link
              href="/ai-subscription"
              className="block rounded-xl p-5 transition hover:-translate-y-0.5"
              style={{
                background: '#13162A',
                border: '1px solid rgba(240,185,11,0.3)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[15px] font-medium text-white">L0 free → L10 $1000/mo</div>
                  <div className="text-[11px] mt-1" style={{ color: '#8E92A8' }}>
                    11 tiers · 15-day free L10 trial · pay with Stripe / JazzCash / EHBGC
                  </div>
                </div>
                <span
                  className="px-4 py-2 rounded-lg text-[12px] font-medium"
                  style={{
                    background: 'linear-gradient(135deg, #F0B90B, #BA7517)',
                    color: '#412402',
                  }}
                >
                  See all 11 plans →
                </span>
              </div>
            </Link>
          </section>

          {/* TRUST + SAFETY */}
          <section>
            <div className="text-[10px] font-medium tracking-widest mb-1" style={{ color: '#F0B90B' }}>
              SECTION 07 · SAFETY
            </div>
            <h2 className="text-xl font-medium text-white mb-3">Trust &amp; safety built in</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SAFETY.map((s) => (
                <div
                  key={s.text}
                  className="rounded-lg p-3 text-[11px] flex items-center gap-2"
                  style={{
                    background: '#13162A',
                    border: '1px solid rgba(255,255,255,0.06)',
                    color: '#E8EAF4',
                  }}
                >
                  <span style={{ color: '#5DCAA5' }}>{s.icon}</span>
                  <span>{s.text}</span>
                </div>
              ))}
            </div>
          </section>

          {/* FINAL CTA */}
          <section>
            <div
              className="relative overflow-hidden rounded-2xl p-6 text-center"
              style={{
                background: 'linear-gradient(135deg, #A32D2D 0%, #185FA5 50%, #1D9E75 100%)',
                boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
              }}
            >
              <div
                className="absolute inset-x-0 top-0 h-px pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }}
              />
              <div className="text-xl sm:text-2xl font-medium text-white mb-2">
                37 industries. 17 countries. 1 AI.
              </div>
              <div className="text-[12px] mb-4" style={{ color: 'rgba(255,255,255,0.85)' }}>
                Free L0 forever · 15-day L10 trial · No credit card needed
              </div>
              <button
                onClick={() => panel.open()}
                className="inline-block px-6 py-3 rounded-full text-[13px] font-medium"
                style={{
                  background: 'linear-gradient(135deg, #F0B90B, #BA7517)',
                  color: '#412402',
                  boxShadow: '0 6px 20px rgba(240,185,11,0.4)',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Try EHB Dev AI free →
              </button>
            </div>
          </section>

        </div>
      </main>
      <PublicFooter />
    </>
  );
}
