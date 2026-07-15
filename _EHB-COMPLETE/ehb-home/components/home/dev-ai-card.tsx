/**
 * EHB Home — Section 7.5: EHB Dev AI promo card
 *
 * Distinct from §2.5 banner (which has functional ask box + voice).
 * This is a richer brand promo card linking to /dev-ai dedicated hub.
 *
 * Spec: ehb-info/15-ui-system/SECTION-CATALOG.md (Section 7.5)
 */
'use client';

import Link from 'next/link';
import { homePremiumTokens } from '@/lib/dmo/theme';

const MODULES = [
  { code: 'WMS', label: 'Diagnosis', color: '#A32D2D' },
  { code: 'OLS', label: 'Lawyer', color: '#534AB7' },
  { code: 'HPS', label: 'Tutor', color: '#1D9E75' },
  { code: 'JPS', label: 'Resume', color: '#185FA5' },
  { code: 'GSM', label: 'Business', color: '#F0B90B' },
  { code: 'FRX', label: 'Franchise', color: '#C44D8B' },
];

const STATS = [
  { value: '6', label: 'Modules' },
  { value: 'L0–L10', label: 'AI Levels' },
  { value: '3/day', label: 'Free quota' },
  { value: '15-day', label: 'L10 trial' },
  { value: '30-day', label: 'Memory' },
];

export function EhbDevAiCard() {
  return (
    <Link
      href="/dev-ai"
      className="group relative block overflow-hidden rounded-xl mt-4 transition-transform hover:-translate-y-0.5"
      style={{
        background: 'linear-gradient(135deg, #0C2E5C 0%, #3B2F8A 50%, #7A1F50 100%)',
        border: `1px solid ${homePremiumTokens.borderGold}`,
        boxShadow: '0 6px 24px rgba(0,0,0,0.45)',
      }}
    >
      <div
        className="absolute inset-x-0 top-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          right: -60,
          top: -40,
          width: 240,
          height: 240,
          background: 'radial-gradient(circle, rgba(240,185,11,0.30), transparent 70%)',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          left: -50,
          bottom: -50,
          width: 200,
          height: 200,
          background: 'radial-gradient(circle, rgba(122,31,80,0.4), transparent 70%)',
        }}
      />

      <div className="relative p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div
            className="flex-shrink-0 flex items-center justify-center rounded-2xl"
            style={{
              width: 96,
              height: 96,
              background: 'linear-gradient(155deg, #F0B90B, #BA7517)',
              boxShadow: '0 8px 24px rgba(240,185,11,0.45), inset 0 1px 0 rgba(255,255,255,0.4)',
            }}
          >
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#412402" strokeWidth="2">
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
            <h3 className="text-lg sm:text-xl font-medium text-white mb-1 leading-tight">
              One AI brain. 6 modules. 37 industries.
            </h3>
            <p className="text-[12px] sm:text-[13px]" style={{ color: '#C8CADD' }}>
              STL not equal to AI Level · Memory · Voice · Agent mode · Multi-AI transparency
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {MODULES.map((m) => (
            <div
              key={m.code}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px]"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: `1px solid ${m.color}55`,
              }}
            >
              <span className="font-medium" style={{ color: m.color }}>{m.code}</span>
              <span style={{ color: '#E8EAF4' }}>{m.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-medium"
            style={{
              background: 'linear-gradient(135deg, #F0B90B, #BA7517)',
              color: '#412402',
              boxShadow: '0 4px 14px rgba(240,185,11,0.4)',
            }}
          >
            Visit EHB Dev AI →
          </span>
          <span className="text-[11px]" style={{ color: '#8E92A8' }}>
            15-day free L10 trial
          </span>
          <span
            className="text-[10px] px-2 py-0.5 rounded-full font-medium"
            style={{ background: 'rgba(29,158,117,0.18)', color: '#5DCAA5' }}
          >
            Live
          </span>
          <span
            className="text-[10px] px-2 py-0.5 rounded-full font-medium"
            style={{ background: 'rgba(83,74,183,0.18)', color: '#AFA9EC' }}
          >
            L0–L10
          </span>
        </div>

        <div
          className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2 pt-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          {STATS.map((s) => (
            <div key={s.label} className="text-center sm:text-left">
              <div className="text-[14px] font-medium" style={{ color: '#F0B90B' }}>
                {s.value}
              </div>
              <div className="text-[10px]" style={{ color: '#8E92A8' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
