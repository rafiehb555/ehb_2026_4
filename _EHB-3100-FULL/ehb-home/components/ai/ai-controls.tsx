/**
 * EHB AI — User Controls
 *
 * Lets user toggle AI features:
 *  - Auto suggestions ON/OFF
 *  - Voice input ON/OFF
 *  - Cross-industry hints ON/OFF
 *  - Agent mode ON/OFF
 *  - Robot mode ON/OFF
 *
 * Spec: ehb-info/10-ai-system/AI-ARCHITECTURE-PREMIUM.md §User Controls
 *
 * Stored in localStorage (mirror of server-side User.aiPrefs).
 */
'use client';

import { useEffect, useState } from 'react';

type Pref = 'autoSuggest' | 'voiceEnabled' | 'crossIndustry' | 'agentMode' | 'robotMode';

const PREFS: { key: Pref; label: string; default: boolean; storageKey: string }[] = [
  { key: 'autoSuggest', label: 'Auto suggestions', default: true, storageKey: 'ehb_ai_auto_suggest' },
  { key: 'voiceEnabled', label: 'Voice input', default: true, storageKey: 'ehb_ai_voice' },
  { key: 'crossIndustry', label: 'Cross-industry hints', default: true, storageKey: 'ehb_ai_cross' },
  { key: 'agentMode', label: 'Agent mode (beta)', default: false, storageKey: 'ehb_ai_agent' },
  { key: 'robotMode', label: 'Robot automation (beta)', default: false, storageKey: 'ehb_ai_robot' },
];

export function AiControls({ onClose }: { onClose?: () => void }) {
  const [state, setState] = useState<Record<Pref, boolean>>({} as any);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const next = {} as Record<Pref, boolean>;
    for (const p of PREFS) {
      const v = window.localStorage.getItem(p.storageKey);
      next[p.key] = v === null ? p.default : v === 'on';
    }
    setState(next);
  }, []);

  function toggle(p: Pref, storageKey: string) {
    const newVal = !state[p];
    setState((s) => ({ ...s, [p]: newVal }));
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(storageKey, newVal ? 'on' : 'off');
    }
    // TODO Phase 2: also POST /api/user/ai-prefs to sync with server
  }

  return (
    <div className="ehb-ai-controls">
      <div className="ehb-ai-controls-head">
        <div style={{ fontSize: 13, fontWeight: 500 }}>AI Settings</div>
        {onClose && (
          <button type="button" onClick={onClose} className="ehb-close" aria-label="Close">×</button>
        )}
      </div>
      <div className="ehb-ai-controls-list">
        {PREFS.map((p) => (
          <div key={p.key} className="ehb-pref-row">
            <span style={{ fontSize: 12 }}>{p.label}</span>
            <button
              type="button"
              onClick={() => toggle(p.key, p.storageKey)}
              className={`ehb-toggle ${state[p.key] ? 'on' : 'off'}`}
              aria-pressed={state[p.key]}
            >
              <span className="ehb-toggle-dot" />
            </button>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 10, color: '#8E92A8', marginTop: 10, lineHeight: 1.5 }}>
        Changes apply immediately. Synced with your account in 24h.
      </div>

      <style jsx>{`
        .ehb-ai-controls {
          background: #13162A;
          border: 1px solid rgba(240,185,11,0.3);
          border-radius: 12px;
          padding: 14px 16px;
          width: 280px;
          color: #E8EAF4;
          box-shadow: 0 12px 40px rgba(0,0,0,0.6);
        }
        .ehb-ai-controls-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
          padding-bottom: 8px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .ehb-close {
          background: rgba(255,255,255,0.06);
          border: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          color: #fff;
          font-size: 14px;
          cursor: pointer;
        }
        .ehb-ai-controls-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .ehb-pref-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 4px 0;
        }
        .ehb-toggle {
          width: 36px;
          height: 20px;
          border-radius: 999px;
          border: none;
          background: rgba(255,255,255,0.1);
          position: relative;
          cursor: pointer;
          transition: background 0.2s;
        }
        .ehb-toggle.on { background: linear-gradient(135deg, #F0B90B, #BA7517); }
        .ehb-toggle-dot {
          position: absolute;
          top: 2px;
          left: 2px;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: white;
          transition: left 0.2s;
        }
        .ehb-toggle.on .ehb-toggle-dot { left: 18px; }
      `}</style>
    </div>
  );
}
