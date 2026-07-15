/**
 * EHB Dev AI — Live Canvas
 *
 * Renders contextual artifacts in the main content area based on the active
 * AI conversation module. Each module gets a tailored mini-app:
 * - WMS: doctors list + appointment scheduler
 * - OLS: lawyers + case form
 * - HPS: books + tutor sessions
 * - JPS: resume builder + jobs
 * - GSM: products + cart
 * - FRX: franchise tier compare
 *
 * Toggleable via right panel header speaker/canvas buttons.
 *
 * Spec: ehb-info/10-ai-system/PRODUCTION-BLUEPRINT.md
 */
'use client';

import { useState } from 'react';
import { useDevAiPanel } from './dev-ai-panel-context';

const DOCTORS = [
  { name: 'Dr. Ahmed Khan', spec: 'Neurology · Headache specialist', stl: 8, fee: 1500, slot: 'Today 4:30pm' },
  { name: 'Dr. Sara Iqbal',  spec: 'General physician',                stl: 6, fee: 800,  slot: 'Today 6:00pm' },
  { name: 'Dr. Bilal Ahmad', spec: 'ENT · sinusitis',                  stl: 7, fee: 1200, slot: 'Tomorrow 10:00am' },
];

const LAWYERS = [
  { name: 'Adv. Asma Sheikh',   spec: 'FBR / Tax · 12yr',     stl: 8, fee: 5000, slot: 'Today 5:00pm' },
  { name: 'Adv. Hamza Tariq',   spec: 'Family / divorce',     stl: 7, fee: 3500, slot: 'Tomorrow 11am' },
  { name: 'Adv. Faisal Khalid', spec: 'Property / land',      stl: 6, fee: 4000, slot: 'Tomorrow 2pm' },
];

const BOOKS = [
  { title: 'Class 9 Physics — Federal Board', author: 'PCTB', progress: 60, color: '#185FA5' },
  { title: 'Pakistan Studies',                 author: 'PCTB', progress: 25, color: '#A32D2D' },
  { title: 'Math · Quadratic deep dive',       author: 'EHB AI Tutor', progress: 80, color: '#1D9E75' },
];

const PRODUCTS = [
  { name: 'Panadol 500mg · 10 tabs', vendor: 'Healthwire',    stl: 6, price: 65,  qty: '10x' },
  { name: 'Saridon · 10 tabs',        vendor: 'Sehat Pharma', stl: 7, price: 80,  qty: '10x' },
  { name: 'Vitamin D3 · 30 caps',     vendor: 'Wellness',     stl: 8, price: 950, qty: '30x' },
];

const FRANCHISE_TIERS = [
  { name: 'Sub L4 STANDARD', invest: '$5K',  earnings: '$200/day cap',  active: 38 },
  { name: 'Sub L6 HIGH',     invest: '$25K', earnings: '$800/day cap',  active: 12 },
  { name: 'Sub L8 VIP',      invest: '$60K', earnings: '$3000/day cap', active: 4  },
];

function StlPill({ level }: { level: number }) {
  const color = level >= 8 ? '#F0B90B' : level >= 6 ? '#7F77DD' : '#5DCAA5';
  return (
    <span
      className="text-[9px] font-bold px-1.5 py-0.5 rounded"
      style={{ background: `${color}22`, color, border: `1px solid ${color}55` }}
    >
      L{level}
    </span>
  );
}

interface CanvasArtifactProps {
  module: string | null;
}

function CanvasArtifact({ module }: CanvasArtifactProps) {
  const [scheduled, setScheduled] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<number[]>([]);
  const [formStep, setFormStep] = useState(1);
  const [formData, setFormData] = useState({ address: '', date: 'tomorrow', time: '10:00am' });

  if (module === 'wms') {
    return (
      <div className="space-y-3">
        {/* Profile-aware health snapshot */}
        <div
          className="rounded-xl p-3"
          style={{ background: 'rgba(163,45,45,0.06)', border: '1px solid rgba(163,45,45,0.25)' }}
        >
          <div className="text-[10px] font-medium tracking-widest mb-2" style={{ color: '#F09595' }}>
            🩺 YOUR HEALTH SNAPSHOT · PULLED FROM PROFILE
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
            <div>
              <div className="text-[9px] mb-0.5" style={{ color: '#8E92A8' }}>Conditions</div>
              <div className="text-white">Type-2 diabetes · Mild HTN</div>
            </div>
            <div>
              <div className="text-[9px] mb-0.5" style={{ color: '#8E92A8' }}>Current meds</div>
              <div className="text-white">Glucophage 500 · Amlodipine 5</div>
            </div>
            <div>
              <div className="text-[9px] mb-0.5" style={{ color: '#8E92A8' }}>Last HbA1c</div>
              <div style={{ color: '#F0B90B' }}>7.8% · 15 Apr · target &lt; 7%</div>
            </div>
          </div>
          <div className="mt-2 pt-2 text-[10px] flex items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', color: '#C8CADD' }}>
            <span>⚡ AI considering: age 38 · sulfa allergy · last visit Dr. Ahmed Khan 2w ago</span>
            <button className="text-[10px] font-medium" style={{ color: '#F0B90B' }}>Update profile →</button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h3 className="text-base font-medium text-white">🩺 Verified doctors near Lahore</h3>
          <span className="text-[10px]" style={{ color: '#8E92A8' }}>3 results · STL ≥ 6 · diabetic-friendly</span>
        </div>
        {DOCTORS.map((d, i) => (
          <div
            key={i}
            className="rounded-xl p-3 flex items-center gap-3"
            style={{
              background: '#13162A',
              border: `1px solid ${scheduled === d.name ? '#5DCAA5' : 'rgba(255,255,255,0.06)'}`,
              boxShadow: scheduled === d.name ? '0 0 14px rgba(29,158,117,0.3)' : 'none',
            }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #A32D2D, #501313)', color: '#fff' }}
            >
              {d.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[12px] font-medium text-white truncate">{d.name}</span>
                <StlPill level={d.stl} />
              </div>
              <div className="text-[10px]" style={{ color: '#8E92A8' }}>
                {d.spec} · PKR {d.fee} · {d.slot}
              </div>
            </div>
            <button
              onClick={() => setScheduled(d.name)}
              className="text-[10px] font-medium px-2.5 py-1.5 rounded-lg"
              style={{
                background: scheduled === d.name
                  ? 'linear-gradient(135deg, #1D9E75, #0F6E56)'
                  : 'linear-gradient(135deg, #F0B90B, #BA7517)',
                color: scheduled === d.name ? '#fff' : '#412402',
              }}
            >
              {scheduled === d.name ? '✓ Booked' : 'Book →'}
            </button>
          </div>
        ))}
      </div>
    );
  }

  if (module === 'ols') {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-medium text-white">⚖ Verified lawyers</h3>
          <span className="text-[10px]" style={{ color: '#8E92A8' }}>3 of 64 · STL ≥ 6</span>
        </div>
        {LAWYERS.map((l, i) => (
          <div key={i} className="rounded-xl p-3 flex items-center gap-3" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0" style={{ background: 'linear-gradient(135deg, #534AB7, #26215C)', color: '#fff' }}>
              {l.name.split(' ').slice(-1)[0][0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[12px] font-medium text-white truncate">{l.name}</span>
                <StlPill level={l.stl} />
              </div>
              <div className="text-[10px]" style={{ color: '#8E92A8' }}>
                {l.spec} · PKR {l.fee} · {l.slot}
              </div>
            </div>
            <button className="text-[10px] font-medium px-2.5 py-1.5 rounded-lg" style={{ background: 'linear-gradient(135deg, #F0B90B, #BA7517)', color: '#412402' }}>
              Consult →
            </button>
          </div>
        ))}
      </div>
    );
  }

  if (module === 'hps') {
    return (
      <div className="space-y-3">
        <h3 className="text-base font-medium text-white">📚 Your books + AI tutor</h3>
        {BOOKS.map((b, i) => (
          <div key={i} className="rounded-xl p-3" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-12 rounded flex-shrink-0" style={{ background: `linear-gradient(155deg, ${b.color}, ${b.color}aa)`, boxShadow: `0 4px 10px ${b.color}40` }} />
              <div className="flex-1 min-w-0">
                <div className="text-[12px] font-medium text-white truncate">{b.title}</div>
                <div className="text-[10px]" style={{ color: '#8E92A8' }}>{b.author}</div>
              </div>
              <button className="text-[10px] font-medium px-2.5 py-1.5 rounded-lg" style={{ background: 'rgba(29,158,117,0.15)', color: '#5DCAA5', border: '1px solid rgba(29,158,117,0.3)' }}>
                Open →
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 rounded-full overflow-hidden" style={{ height: 4, background: 'rgba(255,255,255,0.06)' }}>
                <div className="h-full" style={{ width: `${b.progress}%`, background: b.color }} />
              </div>
              <span className="text-[10px] tabular-nums" style={{ color: '#C8CADD' }}>{b.progress}%</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (module === 'gsm') {
    return (
      <div className="space-y-3">
        {/* Profile-aware product safety note */}
        <div
          className="rounded-xl p-2.5 flex items-center gap-2"
          style={{ background: 'rgba(240,185,11,0.08)', border: '1px solid rgba(240,185,11,0.3)' }}
        >
          <span style={{ fontSize: 14 }}>⚠</span>
          <div className="text-[10px]" style={{ color: '#E8EAF4' }}>
            <strong style={{ color: '#F0B90B' }}>Profile alert:</strong> Aapko Type-2 diabetes hai · sulfa allergy. AI ne yahan se sulfa-based meds aur high-sugar items filter kar diye hain.
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h3 className="text-base font-medium text-white">🛒 Products · GoSellr · diabetic-safe</h3>
          <span className="text-[10px]" style={{ color: '#8E92A8' }}>{cartItems.length} in cart · STL ≥ 6</span>
        </div>
        {PRODUCTS.map((p, i) => (
          <div key={i} className="rounded-xl p-3 flex items-center gap-3" style={{ background: '#13162A', border: `1px solid ${cartItems.includes(i) ? '#F0B90B' : 'rgba(255,255,255,0.06)'}` }}>
            <div className="w-10 h-10 rounded flex items-center justify-center text-[14px] flex-shrink-0" style={{ background: 'rgba(240,185,11,0.12)' }}>💊</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[12px] font-medium text-white truncate">{p.name}</span>
                <StlPill level={p.stl} />
              </div>
              <div className="text-[10px]" style={{ color: '#8E92A8' }}>
                {p.vendor} · PKR {p.price} · {p.qty}
              </div>
            </div>
            <button
              onClick={() => setCartItems((c) => c.includes(i) ? c.filter((x) => x !== i) : [...c, i])}
              className="text-[10px] font-medium px-2.5 py-1.5 rounded-lg"
              style={{
                background: cartItems.includes(i) ? '#F0B90B' : 'rgba(240,185,11,0.15)',
                color: cartItems.includes(i) ? '#412402' : '#F0B90B',
                border: '1px solid rgba(240,185,11,0.3)',
              }}
            >
              {cartItems.includes(i) ? '✓ Added' : '+ Add'}
            </button>
          </div>
        ))}
        {cartItems.length > 0 ? (
          <button className="w-full mt-2 rounded-xl py-2.5 text-[12px] font-semibold" style={{ background: 'linear-gradient(135deg, #F0B90B, #BA7517)', color: '#412402' }}>
            Checkout · PKR {cartItems.reduce((s, i) => s + PRODUCTS[i].price, 0)} →
          </button>
        ) : null}
      </div>
    );
  }

  if (module === 'jps') {
    return (
      <div className="space-y-3">
        <h3 className="text-base font-medium text-white">📄 Resume builder · Step {formStep}/3</h3>
        <div className="rounded-xl p-4 space-y-3" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
          {formStep === 1 ? (
            <>
              <div className="text-[11px] font-medium text-white mb-1">Personal info</div>
              <input className="w-full rounded-lg px-3 py-2 text-[12px] bg-transparent border border-white/10 text-white outline-none" placeholder="Full name" />
              <input className="w-full rounded-lg px-3 py-2 text-[12px] bg-transparent border border-white/10 text-white outline-none" placeholder="Email" />
              <input className="w-full rounded-lg px-3 py-2 text-[12px] bg-transparent border border-white/10 text-white outline-none" placeholder="Phone" />
            </>
          ) : formStep === 2 ? (
            <>
              <div className="text-[11px] font-medium text-white mb-1">Experience</div>
              <input className="w-full rounded-lg px-3 py-2 text-[12px] bg-transparent border border-white/10 text-white outline-none" placeholder="Job title" />
              <input className="w-full rounded-lg px-3 py-2 text-[12px] bg-transparent border border-white/10 text-white outline-none" placeholder="Company" />
              <input className="w-full rounded-lg px-3 py-2 text-[12px] bg-transparent border border-white/10 text-white outline-none" placeholder="Years" />
            </>
          ) : (
            <>
              <div className="text-[11px] font-medium text-white mb-1">Skills + AI polish</div>
              <textarea className="w-full rounded-lg px-3 py-2 text-[12px] bg-transparent border border-white/10 text-white outline-none" placeholder="List your skills..." rows={3} />
              <div className="flex items-center gap-2 text-[10px]" style={{ color: '#5DCAA5' }}>
                ✓ AI polish · ✓ Export PDF
              </div>
            </>
          )}
          <div className="flex items-center gap-2 mt-2">
            {formStep > 1 ? (
              <button onClick={() => setFormStep((s) => s - 1)} className="flex-1 rounded-lg py-2 text-[11px]" style={{ background: 'rgba(255,255,255,0.06)', color: '#fff' }}>← Back</button>
            ) : null}
            <button onClick={() => setFormStep((s) => Math.min(s + 1, 3))} className="flex-1 rounded-lg py-2 text-[11px] font-medium" style={{ background: 'linear-gradient(135deg, #F0B90B, #BA7517)', color: '#412402' }}>
              {formStep === 3 ? '✓ Generate CV' : 'Next →'}
            </button>
          </div>
          <div className="flex items-center gap-1 mt-1">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex-1 h-1 rounded-full" style={{ background: s <= formStep ? '#F0B90B' : 'rgba(255,255,255,0.08)' }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (module === 'frx') {
    return (
      <div className="space-y-3">
        <h3 className="text-base font-medium text-white">🌐 Franchise tier compare</h3>
        {FRANCHISE_TIERS.map((t, i) => (
          <div key={i} className="rounded-xl p-3 flex items-center gap-3" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex-1">
              <div className="text-[12px] font-medium text-white">{t.name}</div>
              <div className="text-[10px]" style={{ color: '#8E92A8' }}>Investment: {t.invest} · {t.earnings}</div>
            </div>
            <div className="text-right">
              <div className="text-[14px] font-medium" style={{ color: '#F0B90B' }}>{t.active}</div>
              <div className="text-[9px]" style={{ color: '#8E92A8' }}>seats open</div>
            </div>
            <button className="text-[10px] font-medium px-2.5 py-1.5 rounded-lg" style={{ background: 'linear-gradient(135deg, #F0B90B, #BA7517)', color: '#412402' }}>
              Apply →
            </button>
          </div>
        ))}
      </div>
    );
  }

  // Default: delivery / scheduling timeline (when AI is asked to schedule something)
  return (
    <div className="space-y-3">
      <h3 className="text-base font-medium text-white">📅 Delivery scheduler</h3>
      <div className="rounded-xl p-4 space-y-3" style={{ background: '#13162A', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div>
          <div className="text-[10px] mb-1" style={{ color: '#8E92A8' }}>Delivery address</div>
          <input
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full rounded-lg px-3 py-2 text-[12px] bg-transparent border border-white/10 text-white outline-none"
            placeholder="House #123, Street, City"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <div className="text-[10px] mb-1" style={{ color: '#8E92A8' }}>Date</div>
            <select
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full rounded-lg px-2 py-2 text-[11px] bg-transparent border border-white/10 text-white outline-none"
            >
              <option value="today">Today</option>
              <option value="tomorrow">Tomorrow (kal)</option>
              <option value="day-after">Day after</option>
            </select>
          </div>
          <div>
            <div className="text-[10px] mb-1" style={{ color: '#8E92A8' }}>Time slot</div>
            <select
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full rounded-lg px-2 py-2 text-[11px] bg-transparent border border-white/10 text-white outline-none"
            >
              <option>9:00am – 12:00pm</option>
              <option>12:00pm – 4:00pm</option>
              <option>4:00pm – 8:00pm</option>
            </select>
          </div>
        </div>
        <div className="rounded-lg p-2.5" style={{ background: 'rgba(29,158,117,0.08)', border: '1px solid rgba(29,158,117,0.3)' }}>
          <div className="flex items-center gap-2 text-[10px]" style={{ color: '#5DCAA5' }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#5DCAA5', display: 'inline-block' }} />
            Schedule confirmed: <strong>{formData.date}</strong> · <strong>{formData.time}</strong> · {formData.address || '—'}
          </div>
        </div>
        <button className="w-full rounded-lg py-2 text-[12px] font-medium" style={{ background: 'linear-gradient(135deg, #F0B90B, #BA7517)', color: '#412402' }}>
          ✓ Confirm schedule →
        </button>
      </div>
    </div>
  );
}

export function DevAiLiveCanvas() {
  const { liveCanvas, activeModule, messages } = useDevAiPanel();

  if (!liveCanvas) return null;

  // Show empty state when no conversation OR when canvas just toggled on
  const hasContent = messages.length > 0 || activeModule !== null;

  return (
    <div
      className="rounded-2xl p-4 sm:p-5 mt-4"
      style={{
        background: 'linear-gradient(135deg, rgba(240,185,11,0.04), rgba(122,31,80,0.04))',
        border: '1px solid rgba(240,185,11,0.25)',
        boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
      }}
    >
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="relative flex w-2 h-2">
            <span
              className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
              style={{ background: '#F0B90B' }}
            />
            <span
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ background: '#F0B90B' }}
            />
          </span>
          <span className="text-[10px] font-medium tracking-widest" style={{ color: '#F0B90B' }}>
            🪟 LIVE AI CANVAS · {activeModule ? activeModule.toUpperCase() + ' MODULE' : 'AWAITING CONTEXT'}
          </span>
        </div>
        <span className="text-[10px]" style={{ color: '#8E92A8' }}>
          AI generates · you act
        </span>
      </div>

      {hasContent ? (
        <CanvasArtifact module={activeModule} />
      ) : (
        <div className="text-center py-8">
          <div
            className="mx-auto mb-3 flex items-center justify-center rounded-2xl"
            style={{
              width: 56,
              height: 56,
              background: 'linear-gradient(155deg, #F0B90B, #BA7517)',
              opacity: 0.7,
            }}
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#412402" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18M9 21V9" />
            </svg>
          </div>
          <div className="text-[12px] font-medium text-white mb-1">Live Canvas ready</div>
          <div className="text-[10px] max-w-md mx-auto" style={{ color: '#8E92A8' }}>
            Right side panel mein AI se kuch poocho — yahan real-time tables, forms, doctor lists, shopping cart, schedules dikhainge.
          </div>
        </div>
      )}
    </div>
  );
}
