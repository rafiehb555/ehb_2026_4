/**
 * EHB Dev AI — Right-Side Panel
 *
 * 3 states: closed (small floating button) · mini (bottom-right preview)
 *           · full (right slide-in panel)
 *
 * Shows clarifying question boxes when AI confidence is low.
 *
 * Spec: ehb-info/10-ai-system/PRODUCTION-BLUEPRINT.md
 */
'use client';

import { useState, useRef, useEffect } from 'react';
import { useDevAiPanel } from './dev-ai-panel-context';

export function DevAiSidePanel() {
  const {
    mode,
    messages,
    pendingQuestion,
    thinking,
    voiceOutput,
    liveCanvas,
    profile,
    open,
    minimize,
    close,
    ask,
    answerQuestion,
    clearChat,
    toggleVoiceOutput,
    toggleLiveCanvas,
  } = useDevAiPanel();
  const [input, setInput] = useState('');
  const [panelAttached, setPanelAttached] = useState<File[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const panelFileInputRef = useRef<HTMLInputElement | null>(null);

  function panelHandleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const list = e.target.files;
    if (!list) return;
    setPanelAttached((prev) => [...prev, ...Array.from(list)].slice(0, 5));
    e.target.value = '';
  }
  function panelRemoveAttached(idx: number) {
    setPanelAttached((prev) => prev.filter((_, i) => i !== idx));
  }
  function panelFileIcon(f: File): string {
    if (f.type.startsWith('image/')) return '🖼';
    if (f.type.startsWith('video/')) return '🎬';
    if (f.type.startsWith('audio/')) return '🎵';
    if (f.type === 'application/pdf') return '📕';
    if (f.type.includes('sheet') || f.name.endsWith('.csv') || f.name.endsWith('.xlsx')) return '📊';
    if (f.type.includes('word') || f.name.endsWith('.docx')) return '📝';
    return '📎';
  }

  // Auto-scroll on new message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, pendingQuestion, thinking]);

  function submit() {
    const t = input.trim();
    if (!t && panelAttached.length === 0) return;
    const fileSummary = panelAttached.length > 0
      ? `\n📎 ${panelAttached.length} attachment${panelAttached.length > 1 ? 's' : ''}: ${panelAttached.map((f) => f.name).join(', ')}`
      : '';
    const composed = t || 'Yeh files analyze karo';
    ask(composed + fileSummary);
    setInput('');
    setPanelAttached([]);
  }

  function handleVoice() {
    const SR =
      typeof window !== 'undefined'
        ? (window as unknown as { SpeechRecognition?: new () => SpeechRecognition; webkitSpeechRecognition?: new () => SpeechRecognition }).SpeechRecognition ||
          (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognition }).webkitSpeechRecognition
        : null;
    if (!SR) {
      alert('Voice not supported. Use Chrome.');
      return;
    }
    const r = new SR();
    r.lang = 'en-US';
    r.onresult = (e: SpeechRecognitionEvent) => setInput(e.results[0][0].transcript);
    r.start();
  }

  /* ============================ CLOSED STATE ============================ */

  if (mode === 'closed') {
    return (
      <button
        onClick={open}
        aria-label="Open EHB Dev AI"
        className="fixed bottom-5 right-5 z-50 flex items-center justify-center rounded-full transition-transform hover:scale-110"
        style={{
          width: 56,
          height: 56,
          background: 'linear-gradient(155deg, #F0B90B, #BA7517)',
          boxShadow: '0 6px 20px rgba(240,185,11,0.5), inset 0 1px 0 rgba(255,255,255,0.4)',
          border: '1px solid rgba(240,185,11,0.6)',
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#412402" strokeWidth="2">
          <rect x="3" y="6" width="18" height="14" rx="3" />
          <circle cx="9" cy="13" r="1.5" fill="#412402" />
          <circle cx="15" cy="13" r="1.5" fill="#412402" />
          <path d="M12 6V3" />
          <circle cx="12" cy="2" r="1.2" fill="#412402" />
        </svg>
        {messages.length > 0 ? (
          <span
            className="absolute -top-1 -right-1 rounded-full text-[10px] font-bold flex items-center justify-center"
            style={{ width: 18, height: 18, background: '#A32D2D', color: '#fff' }}
          >
            {messages.length}
          </span>
        ) : null}
      </button>
    );
  }

  /* ============================= MINI STATE ============================== */

  if (mode === 'mini') {
    const last = messages[messages.length - 1];
    return (
      <div
        className="fixed bottom-5 right-5 z-50 rounded-2xl overflow-hidden"
        style={{
          width: 300,
          background: 'linear-gradient(135deg, #0C2E5C 0%, #3B2F8A 100%)',
          border: '1px solid rgba(240,185,11,0.4)',
          boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
        }}
      >
        <div className="flex items-center justify-between gap-2 px-3 py-2" style={{ background: 'rgba(0,0,0,0.25)' }}>
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="flex-shrink-0 flex items-center justify-center rounded-lg"
              style={{ width: 26, height: 26, background: 'linear-gradient(155deg, #F0B90B, #BA7517)' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#412402" strokeWidth="2">
                <rect x="3" y="6" width="18" height="14" rx="3" />
                <circle cx="9" cy="13" r="1.5" fill="#412402" />
                <circle cx="15" cy="13" r="1.5" fill="#412402" />
              </svg>
            </div>
            <span className="text-[12px] font-medium text-white truncate">EHB Dev AI</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={open}
              aria-label="Expand"
              className="w-6 h-6 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10"
              title="Expand"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M4 14v6h6M20 10V4h-6M4 20l7-7M20 4l-7 7" />
              </svg>
            </button>
            <button
              onClick={close}
              aria-label="Close"
              className="w-6 h-6 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10"
              title="Close"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <button onClick={open} className="block w-full text-left px-3 py-2.5 hover:bg-white/5">
          {last ? (
            <>
              <div className="text-[10px] mb-0.5" style={{ color: '#F0B90B' }}>
                {last.role === 'ai' ? 'AI' : 'You'}
              </div>
              <div className="text-[11px] line-clamp-2 leading-snug" style={{ color: '#E8EAF4' }}>
                {last.content}
              </div>
            </>
          ) : (
            <div className="text-[11px]" style={{ color: '#8E92A8' }}>
              Tap to ask EHB Dev AI…
            </div>
          )}
        </button>
      </div>
    );
  }

  /* ============================= FULL STATE ============================== */

  return (
    <div
      className="fixed top-0 right-0 z-50 h-screen flex flex-col w-full sm:w-[420px] lg:w-[440px] 2xl:w-[480px]"
      style={{
        background: '#0C0E1A',
        borderLeft: '1px solid rgba(240,185,11,0.25)',
        boxShadow: '-12px 0 40px rgba(0,0,0,0.6)',
      }}
      role="dialog"
      aria-label="EHB Dev AI panel"
    >
      {/* Header */}
      <div
        className="flex items-center justify-between gap-2 px-4 py-3 flex-shrink-0"
        style={{
          background: 'linear-gradient(135deg, #0C2E5C 0%, #3B2F8A 50%, #7A1F50 100%)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="flex-shrink-0 flex items-center justify-center rounded-lg"
            style={{
              width: 36,
              height: 36,
              background: 'linear-gradient(155deg, #F0B90B, #BA7517)',
              boxShadow: '0 2px 8px rgba(240,185,11,0.4)',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#412402" strokeWidth="2">
              <rect x="3" y="6" width="18" height="14" rx="3" />
              <circle cx="9" cy="13" r="1.5" fill="#412402" />
              <circle cx="15" cy="13" r="1.5" fill="#412402" />
              <path d="M12 6V3" />
              <circle cx="12" cy="2" r="1.2" fill="#412402" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="text-[13px] font-medium text-white truncate">EHB Dev AI</div>
            <div className="text-[10px]" style={{ color: '#F0B90B' }}>
              {thinking ? 'Thinking…' : 'Online · L0 free'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {/* Speaker / TTS toggle */}
          <button
            onClick={toggleVoiceOutput}
            aria-label={voiceOutput ? 'Voice output ON' : 'Voice output OFF'}
            title={voiceOutput ? 'Voice output ON · click to mute' : 'Click to enable AI voice'}
            className="relative w-7 h-7 rounded flex items-center justify-center transition"
            style={{
              background: voiceOutput ? 'linear-gradient(135deg, #1D9E75, #0F6E56)' : 'transparent',
              color: voiceOutput ? '#fff' : 'rgba(255,255,255,0.7)',
              boxShadow: voiceOutput ? '0 0 10px rgba(29,158,117,0.5)' : 'none',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              {voiceOutput ? (
                <>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </>
              ) : (
                <line x1="23" y1="9" x2="17" y2="15" />
              )}
            </svg>
            {voiceOutput && thinking ? (
              <span
                className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full animate-pulse"
                style={{ background: '#5DCAA5' }}
              />
            ) : null}
          </button>

          {/* Live Canvas toggle */}
          <button
            onClick={toggleLiveCanvas}
            aria-label={liveCanvas ? 'Live Canvas ON' : 'Live Canvas OFF'}
            title={liveCanvas ? 'Live Canvas ON · main area mein artifacts dikhain ge' : 'Click to render live AI artifacts on main area'}
            className="relative w-7 h-7 rounded flex items-center justify-center transition"
            style={{
              background: liveCanvas ? 'linear-gradient(135deg, #F0B90B, #BA7517)' : 'transparent',
              color: liveCanvas ? '#412402' : 'rgba(255,255,255,0.7)',
              boxShadow: liveCanvas ? '0 0 10px rgba(240,185,11,0.5)' : 'none',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18M9 21V9" />
            </svg>
            {liveCanvas ? (
              <span
                className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full animate-pulse"
                style={{ background: '#fff' }}
              />
            ) : null}
          </button>

          {messages.length > 0 ? (
            <button
              onClick={clearChat}
              aria-label="Clear chat"
              className="w-7 h-7 rounded flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10"
              title="Clear"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M19 6l-1.5 14a2 2 0 0 1-2 2H8.5a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6" />
              </svg>
            </button>
          ) : null}
          <button
            onClick={minimize}
            aria-label="Minimize"
            className="w-7 h-7 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10"
            title="Minimize"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14" />
            </svg>
          </button>
          <button
            onClick={close}
            aria-label="Close"
            className="w-7 h-7 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10"
            title="Close (Esc)"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Profile chip — short user context (always visible at top) */}
      <div
        className="flex-shrink-0 px-3 py-2.5 flex items-center gap-2.5"
        style={{
          background: 'linear-gradient(90deg, rgba(240,185,11,0.06), rgba(83,74,183,0.06))',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div
          className="flex items-center justify-center rounded-full text-[11px] font-bold flex-shrink-0"
          style={{
            width: 32,
            height: 32,
            background: 'linear-gradient(135deg, #F0B90B, #BA7517)',
            color: '#412402',
            boxShadow: '0 2px 6px rgba(240,185,11,0.4)',
          }}
        >
          {profile.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-[12px] font-medium text-white truncate">{profile.name}</span>
            <span
              className="text-[8px] px-1 py-0.5 rounded font-bold"
              style={{ background: 'linear-gradient(135deg, #F0B90B, #BA7517)', color: '#412402' }}
            >
              L{profile.stlLevel}
            </span>
            <span className="text-[9px]" style={{ color: '#8E92A8' }}>
              · {profile.age}y · {profile.city}
            </span>
          </div>
          <div className="text-[9px] truncate" style={{ color: '#C8CADD' }}>
            {profile.conditions.length > 0
              ? `🩺 ${profile.conditions[0]}${profile.conditions.length > 1 ? ` (+${profile.conditions.length - 1})` : ''}`
              : '✓ No conditions noted'}
            {profile.currentMeds.length > 0 ? ` · 💊 ${profile.currentMeds.length} active meds` : ''}
          </div>
        </div>
        <button
          aria-label="Edit profile"
          title="View full profile · update info"
          className="text-[9px] font-medium px-2 py-1 rounded flex-shrink-0"
          style={{
            background: 'rgba(127,119,221,0.15)',
            color: '#AFA9EC',
            border: '1px solid rgba(127,119,221,0.3)',
          }}
          onClick={() => alert('Profile detail · /profile (Phase 3 backend)')}
        >
          Details →
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ background: '#0C0E1A' }}>
        {messages.length === 0 ? (
          <div className="text-center py-8 px-2">
            <div
              className="mx-auto mb-3 flex items-center justify-center rounded-2xl"
              style={{
                width: 64,
                height: 64,
                background: 'linear-gradient(155deg, #F0B90B, #BA7517)',
                boxShadow: '0 6px 18px rgba(240,185,11,0.4)',
              }}
            >
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#412402" strokeWidth="2">
                <rect x="3" y="6" width="18" height="14" rx="3" />
                <circle cx="9" cy="13" r="1.5" fill="#412402" />
                <circle cx="15" cy="13" r="1.5" fill="#412402" />
                <path d="M12 6V3" />
                <circle cx="12" cy="2" r="1.2" fill="#412402" />
              </svg>
            </div>
            <div className="text-sm font-medium text-white mb-1">EHB Dev AI</div>
            <div className="text-[11px]" style={{ color: '#8E92A8' }}>
              Koi bhi sawaal poocho — health, legal, education, business, career, ya franchise. Mein automatically related industry page open kar dunga.
            </div>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className="max-w-[85%] rounded-xl px-3 py-2 text-[12px] leading-relaxed"
                style={{
                  background:
                    m.role === 'user'
                      ? 'linear-gradient(135deg, #F0B90B, #BA7517)'
                      : '#13162A',
                  color: m.role === 'user' ? '#412402' : '#E8EAF4',
                  border: m.role === 'ai' ? '1px solid rgba(255,255,255,0.06)' : 'none',
                }}
              >
                {m.content}
                {m.role === 'ai' && m.module ? (
                  <div
                    className="mt-1.5 inline-block text-[9px] px-1.5 py-0.5 rounded-full font-medium"
                    style={{ background: 'rgba(240,185,11,0.15)', color: '#F0B90B' }}
                  >
                    {m.module.toUpperCase()} module · routed
                  </div>
                ) : null}
              </div>
            </div>
          ))
        )}

        {thinking ? (
          <div className="flex justify-start">
            <div
              className="rounded-xl px-3 py-2 text-[12px]"
              style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)', color: '#8E92A8' }}
            >
              <span className="inline-block animate-pulse">●●●</span>
            </div>
          </div>
        ) : null}

        {/* Clarifying question boxes */}
        {pendingQuestion ? (
          <div
            className="rounded-xl p-3 mt-2"
            style={{
              background: 'linear-gradient(135deg, rgba(240,185,11,0.08), rgba(122,31,80,0.08))',
              border: '1px solid rgba(240,185,11,0.3)',
            }}
          >
            <div className="text-[10px] font-medium mb-2 tracking-widest" style={{ color: '#F0B90B' }}>
              ⚡ CLARIFY · Multiple options matched
            </div>
            <div className="text-[12px] mb-3 text-white">{pendingQuestion.text}</div>
            <div className="grid gap-2">
              {pendingQuestion.options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => answerQuestion(opt)}
                  className="text-left rounded-lg px-3 py-2 text-[12px] transition hover:-translate-y-0.5"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(240,185,11,0.25)',
                    color: '#E8EAF4',
                  }}
                >
                  <span className="inline-block mr-2" style={{ color: '#F0B90B' }}>
                    →
                  </span>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Input */}
      <div
        className="flex-shrink-0 px-3 py-3"
        style={{
          background: '#0C0E1A',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Attachment chips */}
        {panelAttached.length > 0 ? (
          <div className="mb-2 flex items-center gap-1.5 flex-wrap">
            {panelAttached.map((f, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 rounded px-1.5 py-1 text-[10px]"
                style={{ background: 'rgba(83,74,183,0.12)', border: '1px solid rgba(127,119,221,0.3)', color: '#E8EAF4' }}
              >
                <span>{panelFileIcon(f)}</span>
                <span className="max-w-[100px] truncate font-medium">{f.name}</span>
                <button
                  onClick={() => panelRemoveAttached(i)}
                  className="w-3 h-3 rounded-full flex items-center justify-center text-[8px]"
                  style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        ) : null}

        <div
          className="flex items-center gap-2 rounded-xl px-2 py-1.5"
          style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            placeholder="Ask anything…"
            className="flex-1 bg-transparent outline-none px-2 text-[12px] text-white placeholder-gray-500"
          />
          {/* Hidden file input */}
          <input
            ref={panelFileInputRef}
            type="file"
            multiple
            accept="image/*,video/*,audio/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/*,.csv,.json,.zip"
            onChange={panelHandleFileSelect}
            style={{ display: 'none' }}
          />
          {/* Attach button */}
          <button
            onClick={() => panelFileInputRef.current?.click()}
            aria-label="Attach files"
            title="Files / images / videos upload karo"
            className="w-8 h-8 rounded-full flex items-center justify-center relative"
            style={{
              background: panelAttached.length > 0 ? 'linear-gradient(135deg, #534AB7, #26215C)' : 'rgba(127,119,221,0.15)',
              border: `1px solid ${panelAttached.length > 0 ? '#534AB7' : 'rgba(127,119,221,0.3)'}`,
              color: panelAttached.length > 0 ? '#fff' : '#AFA9EC',
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
            </svg>
            {panelAttached.length > 0 ? (
              <span
                className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold"
                style={{ background: '#F0B90B', color: '#412402' }}
              >
                {panelAttached.length}
              </span>
            ) : null}
          </button>
          <button
            onClick={handleVoice}
            aria-label="Voice"
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(240,185,11,0.12)',
              border: '1px solid rgba(240,185,11,0.3)',
              color: '#F0B90B',
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="3" width="6" height="12" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
          </button>
          <button
            onClick={submit}
            className="px-3 py-1.5 rounded-lg text-[11px] font-medium"
            style={{
              background: 'linear-gradient(135deg, #F0B90B, #BA7517)',
              color: '#412402',
            }}
          >
            Send →
          </button>
        </div>
        <div className="text-[9px] mt-1.5 text-center" style={{ color: '#5C6080' }}>
          STL gate · Memory off optional · L0 free quota
        </div>
      </div>
    </div>
  );
}
