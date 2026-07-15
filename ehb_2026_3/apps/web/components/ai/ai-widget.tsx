/**
 * EHB AI Widget — Global floating button + chat panel
 *
 * Spec: ehb-info/3-departments/AI.md §Widget
 * Per FOUNDER-DECISIONS-2026-05-03 Q6 — visible on every page.
 *
 * Behavior:
 *  - 56px circular button bottom-right (z-50)
 *  - Pulsing gold gradient when collapsed
 *  - On click: expands to 360x480 chat panel
 *  - Sends queries to /api/ai/route → routes to right service
 *  - Context-aware (shows current page module)
 *
 * AUTO-SAVE: Any change here MUST update AI.md §Widget.
 */
'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

interface AiResponse {
  intent?: string;
  matched?: string;
  confidence?: number;
  route?: string;
  module?: string;
  action?: string;
  reply?: string;
  fallback?: boolean;
}

export function AiWidget() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<{ role: 'user' | 'ai'; text: string; route?: string }[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open]);

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    if (!query.trim() || loading) return;

    const userMsg = query.trim();
    setHistory((h) => [...h, { role: 'user', text: userMsg }]);
    setQuery('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: userMsg }),
      });
      const data: AiResponse = await res.json();
      const reply = data.reply
        ? data.reply
        : data.route
        ? `I'll take you to ${data.route} — that's the ${data.module} module.`
        : "I'm not sure where to send you. Try asking about jobs, services, or AI tools.";
      setHistory((h) => [...h, { role: 'ai', text: reply, route: data.route }]);
    } catch (err) {
      setHistory((h) => [...h, { role: 'ai', text: 'AI is unavailable right now. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  }

  // Collapsed: floating button
  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open EHB AI Assistant"
        className="ehb-ai-btn"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="6" y="5" width="12" height="14" rx="3" fill="#412402" />
          <circle cx="9.5" cy="11" r="1.5" fill="#F0B90B" />
          <circle cx="14.5" cy="11" r="1.5" fill="#F0B90B" />
          <rect x="9" y="14.5" width="6" height="1.5" rx="0.5" fill="#F0B90B" />
          <line x1="12" y1="3" x2="12" y2="5" stroke="#412402" strokeWidth="1.5" />
          <circle cx="12" cy="3" r="0.8" fill="#412402" />
        </svg>
        <style jsx>{`
          .ehb-ai-btn {
            position: fixed;
            right: 18px;
            bottom: 18px;
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: linear-gradient(135deg, #F0B90B, #BA7517);
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid rgba(255,255,255,0.25);
            box-shadow:
              0 4px 14px rgba(240,185,11,0.5),
              inset 0 1px 0 rgba(255,255,255,0.3);
            cursor: pointer;
            z-index: 50;
            transition: transform 0.2s;
            animation: ehb-pulse 3s ease-in-out infinite;
          }
          .ehb-ai-btn:hover { transform: scale(1.05); }
          @keyframes ehb-pulse {
            0%, 100% { box-shadow: 0 4px 14px rgba(240,185,11,0.5), inset 0 1px 0 rgba(255,255,255,0.3); }
            50% { box-shadow: 0 4px 22px rgba(240,185,11,0.8), inset 0 1px 0 rgba(255,255,255,0.4); }
          }
        `}</style>
      </button>
    );
  }

  // Expanded: chat panel
  return (
    <div className="ehb-ai-panel">
      <div className="ehb-ai-head">
        <div className="ehb-ai-head-left">
          <div className="ehb-ai-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <rect x="6" y="5" width="12" height="14" rx="3" fill="#412402" />
              <circle cx="9.5" cy="11" r="1.5" fill="#F0B90B" />
              <circle cx="14.5" cy="11" r="1.5" fill="#F0B90B" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>EHB Dev AI</div>
            <div style={{ fontSize: 10, color: '#85B7EB' }}>● Online · 3/3 free</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="ehb-ai-close"
        >
          ×
        </button>
      </div>

      <div className="ehb-ai-body">
        {history.length === 0 && (
          <div className="ehb-ai-suggest">
            <div style={{ fontSize: 11, color: '#8E92A8', marginBottom: 8 }}>Try one of these:</div>
            {[
              'Find me a doctor in DHA',
              'Best lawyer for tenant dispute',
              'Score my product listing',
              'Why is my STL not increasing?',
            ].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setQuery(s);
                  setTimeout(() => send(), 50);
                }}
                className="ehb-ai-chip"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {history.map((m, i) => (
          <div
            key={i}
            className={m.role === 'user' ? 'ehb-ai-msg-user' : 'ehb-ai-msg-ai'}
          >
            <div>{m.text}</div>
            {m.route && (
              <Link href={m.route} className="ehb-ai-route">
                Go to {m.route} →
              </Link>
            )}
          </div>
        ))}

        {loading && (
          <div className="ehb-ai-msg-ai" style={{ fontStyle: 'italic', color: '#85B7EB' }}>
            Thinking...
          </div>
        )}
      </div>

      <form onSubmit={send} className="ehb-ai-input-row">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask anything..."
          className="ehb-ai-input"
        />
        <button type="submit" disabled={loading || !query.trim()} className="ehb-ai-send">
          ↗
        </button>
      </form>

      <style jsx>{`
        .ehb-ai-panel {
          position: fixed;
          right: 18px;
          bottom: 18px;
          width: 360px;
          height: 480px;
          max-width: calc(100vw - 36px);
          max-height: calc(100vh - 36px);
          border-radius: 16px;
          background: #0C0E1A;
          border: 1px solid rgba(240,185,11,0.3);
          box-shadow: 0 12px 40px rgba(0,0,0,0.6);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          z-index: 50;
        }
        .ehb-ai-head {
          padding: 12px 14px;
          background: linear-gradient(135deg, #1A1D33, #0C2E5C);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .ehb-ai-head-left { display: flex; align-items: center; gap: 8px; }
        .ehb-ai-icon {
          width: 28px; height: 28px; border-radius: 8px;
          background: linear-gradient(135deg, #F0B90B, #BA7517);
          display: flex; align-items: center; justify-content: center;
        }
        .ehb-ai-close {
          width: 28px; height: 28px; border-radius: 50%;
          background: rgba(255,255,255,0.08); color: #fff;
          border: none; font-size: 18px; cursor: pointer;
        }
        .ehb-ai-body {
          flex: 1; overflow-y: auto; padding: 12px 14px;
          display: flex; flex-direction: column; gap: 8px;
        }
        .ehb-ai-suggest {
          display: flex; flex-direction: column; gap: 6px; padding-top: 8px;
        }
        .ehb-ai-chip {
          background: #13162A; border: 1px solid rgba(255,255,255,0.08);
          color: #E8EAF4; font-size: 11px; padding: 8px 10px;
          border-radius: 8px; text-align: left; cursor: pointer;
        }
        .ehb-ai-chip:hover { border-color: rgba(240,185,11,0.4); }
        .ehb-ai-msg-user {
          align-self: flex-end; max-width: 80%;
          background: linear-gradient(135deg, #185FA5, #0C2E5C);
          color: white; padding: 8px 12px; border-radius: 12px 12px 4px 12px;
          font-size: 12px;
        }
        .ehb-ai-msg-ai {
          align-self: flex-start; max-width: 85%;
          background: #13162A; border: 1px solid rgba(255,255,255,0.06);
          color: #E8EAF4; padding: 8px 12px; border-radius: 12px 12px 12px 4px;
          font-size: 12px;
        }
        .ehb-ai-route {
          display: inline-block; margin-top: 6px; font-size: 11px;
          color: #F0B90B; text-decoration: none; font-weight: 500;
        }
        .ehb-ai-input-row {
          padding: 10px 12px; border-top: 1px solid rgba(255,255,255,0.08);
          display: flex; gap: 6px; align-items: center;
        }
        .ehb-ai-input {
          flex: 1; background: #13162A; border: 1px solid rgba(255,255,255,0.08);
          color: #E8EAF4; padding: 10px 12px; border-radius: 10px;
          font-size: 12px; outline: none;
        }
        .ehb-ai-input:focus { border-color: rgba(240,185,11,0.4); }
        .ehb-ai-send {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, #F0B90B, #BA7517);
          color: #412402; border: none; font-size: 14px; font-weight: 500;
          cursor: pointer; box-shadow: 0 2px 6px rgba(240,185,11,0.4);
        }
        .ehb-ai-send:disabled { opacity: 0.4; cursor: not-allowed; }
      `}</style>
    </div>
  );
}
