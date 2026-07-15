/**
 * EHB AI — Plan Picker (subscription upgrade UI)
 *
 * Spec: ehb-info/10-ai-system/AI-LEVEL-SYSTEM.md
 *
 * Shows 11 tiers (L0-L10) with pricing + features.
 * On click → POST /api/ai-subscription/upgrade
 *
 * AUTO-SAVE: Any change here MUST update AI-LEVEL-SYSTEM.md.
 */
'use client';

import { useEffect, useState } from 'react';
import { AI_PLANS, type AiPlan, TRIAL_DAYS, quotaText } from '@/lib/data/ai-subscription-plans';

interface UserSubscription {
  aiLevel: number;
  planName: string;
  effectiveLevel: number;
  effectivePlanName: string;
  trialActive: boolean;
  trialDaysLeft: number;
  remaining: number;
  quotaDaily: number;
}

export function AiPlanPicker() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [current, setCurrent] = useState<UserSubscription | null>(null);
  const [loading, setLoading] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/ai-subscription/me')
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) setCurrent(d);
      })
      .catch(() => {});
  }, []);

  async function upgrade(level: number) {
    setLoading(level);
    try {
      const res = await fetch('/api/ai-subscription/upgrade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetLevel: level,
          paymentMethod: 'wallet',
          months: billing === 'yearly' ? 12 : 1,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        // refresh subscription
        const me = await fetch('/api/ai-subscription/me').then((r) => r.json());
        if (me.ok) setCurrent(me);
      } else {
        alert(`Upgrade failed: ${data.error}`);
      }
    } catch (err) {
      alert('Upgrade failed');
    } finally {
      setLoading(null);
    }
  }

  return (
    <div style={{ padding: '1.5rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ fontSize: 11, letterSpacing: 1.5, color: '#F0B90B', marginBottom: 6 }}>
          EHB AI · 11 LEVELS · L0 → L10
        </div>
        <div style={{ fontSize: 22, fontWeight: 500, color: '#fff', marginBottom: 6 }}>
          Choose your AI power
        </div>
        <div style={{ fontSize: 12, color: '#8E92A8' }}>
          STL = trust score · AI Level = power. Both work together.
        </div>

        {/* Billing toggle */}
        <div
          style={{
            display: 'inline-flex',
            gap: 4,
            background: 'rgba(0,0,0,0.3)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 999,
            padding: 4,
            marginTop: 14,
          }}
        >
          {(['monthly', 'yearly'] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBilling(b)}
              style={{
                padding: '6px 16px',
                background: billing === b ? 'linear-gradient(135deg, #F0B90B, #BA7517)' : 'transparent',
                color: billing === b ? '#412402' : '#8E92A8',
                border: 'none',
                borderRadius: 999,
                fontSize: 11,
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              {b === 'monthly' ? 'Monthly' : 'Yearly · −20%'}
            </button>
          ))}
        </div>

        {/* Current status */}
        {current && (
          <div
            style={{
              marginTop: 14,
              padding: '10px 16px',
              background: '#13162A',
              border: '1px solid rgba(240,185,11,0.3)',
              borderRadius: 12,
              display: 'inline-flex',
              gap: 12,
              fontSize: 11,
              color: '#fff',
              alignItems: 'center',
            }}
          >
            <span>Current: <b style={{ color: '#F0B90B' }}>L{current.effectiveLevel} {current.effectivePlanName}</b></span>
            <span style={{ color: '#8E92A8' }}>·</span>
            <span>
              Quota: {current.quotaDaily === -1 ? 'Unlimited' : `${current.remaining}/${current.quotaDaily}`}
            </span>
            {current.trialActive && (
              <>
                <span style={{ color: '#8E92A8' }}>·</span>
                <span style={{ color: '#4DAB7E' }}>Trial: {current.trialDaysLeft}d left</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Plan grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 12,
        }}
      >
        {AI_PLANS.map((plan) => (
          <PlanCard
            key={plan.level}
            plan={plan}
            billing={billing}
            isCurrent={current?.effectiveLevel === plan.level}
            isLoading={loading === plan.level}
            onUpgrade={() => upgrade(plan.level)}
          />
        ))}
      </div>

      <div style={{ marginTop: 18, textAlign: 'center', fontSize: 10, color: '#8E92A8' }}>
        New users get free {TRIAL_DAYS}-day God Mode trial · auto-reverts to Free after trial
      </div>
    </div>
  );
}

function PlanCard({
  plan,
  billing,
  isCurrent,
  isLoading,
  onUpgrade,
}: {
  plan: AiPlan;
  billing: 'monthly' | 'yearly';
  isCurrent: boolean;
  isLoading: boolean;
  onUpgrade: () => void;
}) {
  const monthlyPrice = plan.priceUsd;
  const yearlyMonthly = plan.priceUsd * 0.8;
  const displayPrice = billing === 'yearly' ? yearlyMonthly : monthlyPrice;
  const isFree = plan.priceUsd === 0;

  return (
    <div
      style={{
        position: 'relative',
        background: `linear-gradient(135deg, ${plan.gradientFrom}, ${plan.gradientTo})`,
        borderRadius: 14,
        padding: 16,
        color: plan.textColor,
        boxShadow: plan.highlight
          ? `0 4px 20px ${plan.gradientFrom}80`
          : `0 4px 14px ${plan.gradientFrom}40`,
        border: isCurrent ? '2px solid #F0B90B' : '1px solid rgba(255,255,255,0.15)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '30%',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.18), transparent)',
          pointerEvents: 'none',
        }}
      />

      {plan.badge && (
        <div
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            padding: '2px 8px',
            background: 'rgba(0,0,0,0.4)',
            color: '#F0B90B',
            fontSize: 9,
            fontWeight: 500,
            borderRadius: 999,
          }}
        >
          {plan.badge}
        </div>
      )}

      <div style={{ position: 'relative' }}>
        <div style={{ fontSize: 10, opacity: 0.7, letterSpacing: 1, marginBottom: 4 }}>
          AI L{plan.level}
        </div>
        <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 8 }}>{plan.name}</div>

        <div style={{ marginBottom: 10 }}>
          {isFree ? (
            <div style={{ fontSize: 22, fontWeight: 500 }}>Free</div>
          ) : (
            <div>
              <span style={{ fontSize: 22, fontWeight: 500 }}>${Math.round(displayPrice)}</span>
              <span style={{ fontSize: 11, opacity: 0.7 }}>/mo</span>
              {billing === 'yearly' && (
                <div style={{ fontSize: 9, opacity: 0.7 }}>
                  ${plan.priceUsd * 12 * 0.8}/year (save ${plan.priceUsd * 12 * 0.2})
                </div>
              )}
            </div>
          )}
          <div style={{ fontSize: 10, opacity: 0.85, marginTop: 4 }}>
            {quotaText(plan.level)} · {plan.modes.join(' + ')}
          </div>
        </div>

        <ul style={{ margin: 0, padding: 0, listStyle: 'none', fontSize: 11, lineHeight: 1.5, marginBottom: 10 }}>
          {plan.features.slice(0, 4).map((f, i) => (
            <li key={i} style={{ opacity: 0.9 }}>
              ✓ {f}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onUpgrade}
          disabled={isCurrent || isLoading}
          style={{
            width: '100%',
            padding: '8px 12px',
            background: isCurrent ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.18)',
            color: plan.textColor,
            border: '1px solid rgba(255,255,255,0.25)',
            borderRadius: 8,
            fontSize: 11,
            fontWeight: 500,
            cursor: isCurrent || isLoading ? 'default' : 'pointer',
          }}
        >
          {isLoading ? 'Processing…' : isCurrent ? '✓ Current plan' : isFree ? 'Switch to Free' : 'Upgrade'}
        </button>
      </div>
    </div>
  );
}
                                                                                                                                                                                                                                                                                                                                                                                                              