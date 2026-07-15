import AiSubscription from '../models/AiSubscription.js';

/**
 * AI Subscription Service — business logic for plans
 *
 * Spec: ehb-info/10-ai-system/AI-LEVEL-SYSTEM.md
 *
 * AUTO-SAVE: Any change here MUST update AI-LEVEL-SYSTEM.md.
 */

const PLAN_CATALOG = [
  { level: 0,  name: 'Free',     priceUsd: 0,    quotaDaily: 3 },
  { level: 1,  name: 'Starter',  priceUsd: 10,   quotaDaily: 10 },
  { level: 2,  name: 'Basic',    priceUsd: 20,   quotaDaily: 25 },
  { level: 3,  name: 'Standard', priceUsd: 30,   quotaDaily: 50 },
  { level: 4,  name: 'Advanced', priceUsd: 50,   quotaDaily: 100 },
  { level: 5,  name: 'Pro',      priceUsd: 80,   quotaDaily: 250 },
  { level: 6,  name: 'Expert',   priceUsd: 120,  quotaDaily: 500 },
  { level: 7,  name: 'Elite',    priceUsd: 200,  quotaDaily: 1000 },
  { level: 8,  name: 'Master',   priceUsd: 300,  quotaDaily: 2500 },
  { level: 9,  name: 'Ultra',    priceUsd: 500,  quotaDaily: -1 },
  { level: 10, name: 'God Mode', priceUsd: 1000, quotaDaily: -1 },
];

const TRIAL_DAYS = 15;

/**
 * Get or create a subscription for user.
 * New users start at L0 with optional 15-day L10 trial.
 */
export async function getOrCreate(userId, opts = {}) {
  let sub = await AiSubscription.findOne({ userId });
  if (!sub) {
    const useTrial = opts.startTrial !== false; // default ON for new users
    const now = new Date();
    sub = await AiSubscription.create({
      userId,
      aiLevel: 0,
      planName: 'Free',
      paymentMethod: 'free',
      ...(useTrial && {
        trialActive: true,
        trialStart: now,
        trialEnd: new Date(now.getTime() + TRIAL_DAYS * 24 * 60 * 60 * 1000),
      }),
    });
  } else {
    // Check trial expiry
    if (sub.trialActive && sub.trialEnd && new Date() >= sub.trialEnd) {
      sub.trialActive = false;
      sub.trialUsed = true;
      // Don't change aiLevel — they revert to whatever they paid for (or L0)
      await sub.save();
    }
  }
  return sub;
}

/**
 * Upgrade user to a new plan.
 * Charges payment, sets level, returns updated subscription.
 *
 * @param userId
 * @param targetLevel 0-10
 * @param paymentMethod 'wallet' | 'stripe' | 'jazzcash' | 'easypaisa'
 * @param months 1 | 3 | 6 | 12
 */
export async function upgrade(userId, targetLevel, paymentMethod = 'wallet', months = 1) {
  if (targetLevel < 0 || targetLevel > 10) throw new Error('Invalid AI level');
  const plan = PLAN_CATALOG[targetLevel];
  const sub = await getOrCreate(userId, { startTrial: false });

  const fromLevel = sub.aiLevel;
  const fromName = sub.planName;
  const amount = plan.priceUsd * months * (months >= 12 ? 0.8 : 1); // 20% off yearly

  // TODO: integrate real payment processing here
  // For now mark as paid

  sub.aiLevel = targetLevel;
  sub.planName = plan.name;
  sub.startDate = new Date();
  sub.paidUntil = new Date(Date.now() + months * 30 * 24 * 60 * 60 * 1000);
  sub.paymentMethod = paymentMethod;
  sub.amountPaid = amount;
  sub.currency = 'USD';
  sub.autoRenew = true;

  // End trial if active (user paid, no need for trial)
  if (sub.trialActive) {
    sub.trialActive = false;
    sub.trialUsed = true;
  }

  await sub.save();

  // TODO: write to ai_subscription_history collection
  return { ok: true, sub, fromLevel, fromName, toLevel: targetLevel, toName: plan.name, amount };
}

/**
 * Downgrade or cancel — drops to L0 Free at next billing cycle.
 */
export async function cancel(userId) {
  const sub = await AiSubscription.findOne({ userId });
  if (!sub) throw new Error('No subscription found');
  sub.autoRenew = false;
  // Don't immediately drop level — let them use what they paid for until paidUntil
  await sub.save();
  return { ok: true, sub, willEndAt: sub.paidUntil };
}

/**
 * Force-revert to L0 Free.
 */
export async function downgradeToFree(userId) {
  const sub = await AiSubscription.findOne({ userId });
  if (!sub) return null;
  sub.aiLevel = 0;
  sub.planName = 'Free';
  sub.paymentMethod = 'free';
  sub.paidUntil = null;
  sub.autoRenew = true;
  await sub.save();
  return sub;
}

/**
 * Check if user has access to a service (combined AI Level + STL gate).
 * Returns { allowed, reason, upgradeHint }.
 */
export async function checkAccess({ userId, userStl, service, requiredAiLevel, requiredStl, industryFilter, userIndustry }) {
  const sub = await getOrCreate(userId);
  const effLevel = sub.effectiveLevel();

  if (effLevel < requiredAiLevel) {
    return {
      allowed: false,
      reason: 'upgrade_plan',
      message: `Service "${service}" requires AI Level L${requiredAiLevel}. You are L${effLevel}.`,
      upgrade: '/ai-subscription',
    };
  }
  if (userStl < requiredStl) {
    return {
      allowed: false,
      reason: 'low_trust',
      message: `Reach EHB STL L${requiredStl} to unlock this service.`,
      boost: '/dmo/stl',
    };
  }
  if (industryFilter && userIndustry !== industryFilter) {
    return {
      allowed: false,
      reason: 'wrong_industry',
      message: `Service "${service}" is for ${industryFilter} industry only.`,
    };
  }
  if (!sub.hasQuota()) {
    return {
      allowed: false,
      reason: 'quota_exhausted',
      message: `Daily quota of ${sub.getDailyQuota()} reached. Upgrade or wait until tomorrow.`,
      upgrade: '/ai-subscription',
    };
  }
  return { allowed: true, sub };
}

/**
 * Record an AI call (decrement quota + analytics).
 */
export async function recordCall(userId, service) {
  const sub = await AiSubscription.findOne({ userId });
  if (!sub) return null;
  sub.useCall(service);
  await sub.save();
  return sub;
}

/**
 * Get subscription summary for UI.
 */
export async function getSummary(userId) {
  const sub = await getOrCreate(userId);
  const plan = PLAN_CATALOG[sub.aiLevel];
  const effLevel = sub.effectiveLevel();
  const effPlan = PLAN_CATALOG[effLevel];
  return {
    aiLevel: sub.aiLevel,
    planName: sub.planName,
    effectiveLevel: effLevel,
    effectivePlanName: effPlan.name,
    quotaDaily: effPlan.quotaDaily,
    usedToday: sub.usage.usedToday,
    remaining: effPlan.quotaDaily === -1 ? -1 : Math.max(0, effPlan.quotaDaily - sub.usage.usedToday),
    trialActive: sub.trialActive,
    trialEnd: sub.trialEnd,
    trialDaysLeft: sub.trialEnd ? Math.max(0, Math.ceil((sub.trialEnd - new Date()) / (24 * 60 * 60 * 1000))) : 0,
    paidUntil: sub.paidUntil,
    autoRenew: sub.autoRenew,
    plans: PLAN_CATALOG,
  };
}

export const PLANS = PLAN_CATALOG;
export const TRIAL_DAYS_CONST = TRIAL_DAYS;
