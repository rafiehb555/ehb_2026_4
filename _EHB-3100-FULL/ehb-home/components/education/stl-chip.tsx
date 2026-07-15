'use client';

/**
 * STL Trust Chip — used everywhere in Education AI.
 * Click → modal showing full verification chain.
 *
 * Spec: ehb-info/15-ui-system/EDUCATION-AI-DASHBOARD.md (STL Trust system section)
 */
import { useState } from 'react';
import { stlChip } from '@/lib/education/data';

interface Props {
  level: number;
  verifier?: string;
  verifiedBy?: string;
  verifiedAt?: string;
  verifierStl?: number;
  size?: 'xs' | 'sm' | 'md';
  showLabel?: boolean;
  showVerifier?: boolean;
}

export function StlChip({
  level,
  verifier,
  verifiedBy,
  verifiedAt,
  verifierStl,
  size = 'sm',
  showLabel = true,
  showVerifier = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const meta = stlChip(level);

  const sizes = {
    xs: { px: 'px-1.5', py: 'py-0.5', text: 'text-[9px]', dot: 'h-1.5 w-1.5' },
    sm: { px: 'px-2',   py: 'py-0.5', text: 'text-[10px]', dot: 'h-2 w-2' },
    md: { px: 'px-2.5', py: 'py-1',   text: 'text-xs',     dot: 'h-2 w-2' },
  }[size];

  return (
    <>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); setOpen(true); }}
        className={`inline-flex items-center gap-1.5 rounded-chip border ${sizes.px} ${sizes.py} ${sizes.text} font-semibold transition hover:-translate-y-0.5`}
        style={{
          background: `${meta.color}1a`,
          borderColor: `${meta.color}66`,
          color: meta.color,
        }}
        title={`${meta.label} — ${meta.description}`}
      >
        <span className={`inline-block rounded-full ${sizes.dot}`} style={{ background: meta.color }} />
        <span>L{level}</span>
        {showLabel && size !== 'xs' ? <span className="opacity-80">{meta.label.split('·')[1]?.trim() || ''}</span> : null}
        {showVerifier && verifier ? <span className="ml-1 max-w-[120px] truncate text-[9px] opacity-75">· {verifier}</span> : null}
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-glass bg-[#13162A] p-5"
            style={{ boxShadow: `0 20px 60px ${meta.color}33, inset 0 1px 0 rgba(255,255,255,0.06)` }}
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-card text-xl font-bold" style={{ background: `${meta.color}22`, color: meta.color }}>L{level}</span>
              <div>
                <h3 className="text-base font-semibold text-white">{meta.label}</h3>
                <p className="text-[11px] text-white/55">{meta.description}</p>
              </div>
            </div>

            <div className="mt-5 space-y-2 rounded-card border border-glass bg-card/60 p-3 text-[11px]">
              {verifier ? (
                <Row label="Adara (verifier)" value={verifier} />
              ) : null}
              {verifierStl ? (
                <Row
                  label="Adara STL"
                  value={
                    <span className="inline-flex items-center gap-1.5">
                      L{verifierStl}
                      <span className="inline-block h-2 w-2 rounded-full" style={{ background: stlChip(verifierStl).color }} />
                    </span>
                  }
                />
              ) : null}
              {verifiedBy ? <Row label="Verified by" value={verifiedBy} /> : null}
              {verifiedAt ? <Row label="Verified at" value={new Date(verifiedAt).toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' })} /> : null}
              <Row label="Audit status" value={<span className="text-emerald-400">Pass · last audit 2026-02</span>} />
              <Row label="Polkadot anchor" value={<code className="text-[10px] text-white/65">0x9f3bcd…a217</code>} />
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-white/55">
              Trust chain explanation: STL is computed from PSS (identity) + CRB (credentials) + DMO (governance).
              The lowest of (book STL, verifier STL) is the effective trust level shown.
            </p>

            <button
              onClick={() => setOpen(false)}
              className="mt-4 w-full rounded-chip border border-glass bg-card/60 px-3 py-2 text-xs hover:bg-white/5"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-white/55">{label}</span>
      <span className="text-white">{value}</span>
    </div>
  );
}
