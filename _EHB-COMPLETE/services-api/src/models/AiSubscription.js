import mongoose from 'mongoose';

/**
 * AI Subscription — 11-tier plan model (L0 Free → L10 God Mode)
 *
 * Spec: ehb-info/10-ai-system/AI-LEVEL-SYSTEM.md
 *
 * STL ≠ AI Level — they are independent dimensions:
 *  - STL = trust score (earned)
 *  - AI Level = power level (purchased)
 *
 * Both gates must pass for a service call to be allowed.
 *
 * AUTO-SAVE: Any change here MUST update AI-LEVEL-SYSTEM.md.
 */

const AiSubscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },

    // Current plan
    aiLevel: { type: Number, default: 0, min: 0, max: 10 }, // L0 — L10
    planName: {
      type: String,
      enum: ['Free', 'Starter', 'Basic', 'Standard', 'Advanced', 'Pro', 'Expert', 'Elite', 'Master', 'Ultra', 'God Mode'],
      default: 'Free',
    },

    // Billing
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, default: null }, // null = ongoing
    paidUntil: { type: Date, default: null },
    autoRenew: { type: Boolean, default: true },
    paymentMethod: { type: String, enum: ['wallet', 'stripe', 'jazzcash', 'easypaisa', 'free'], default: 'free' },
    amountPaid: { type: Number, default: 0 },
    currency: { type: String, default: 'USD' },

    // Trial (15-day L10 trial for new users)
    trialActive: { type: Boolean, default: false },
    trialStart: { type: Date, default: null },
    trialEnd: { type: Date, default: null },
    trialUsed: { type: Boolean, default: false },

    // Daily usage counters
    usage: {
      date: { type: String, default: () => new Date().toISOString().slice(0, 10) },
      usedToday: { type: Number, default: 0 },
      serviceDaily: { type: mongoose.Schema.Types.Mixed, default: {} },
      monthly: { type: mongoose.Schema.Types.Mixed, default: {} },
    },

    // Total lifetime stats (for analytics)
    totalCallsAllTime: { type: Number, default: 0 },
    lastCallAt: { type: Date, default: null },
  },
  { timestamps: true }
);

/**
 * Returns the daily quota for this subscription's level.
 * -1 means unlimited.
 */
AiSubscriptionSchema.methods.getDailyQuota = function () {
  const QUOTA = [3, 10, 25, 50, 100, 250, 500, 1000, 2500, -1, -1];
  return QUOTA[this.aiLevel] ?? 3;
};

/**
 * Resets daily counter if last `usage.date` is from a previous day.
 */
AiSubscriptionSchema.methods.maybeResetDaily = function () {
  const today = new Date().toISOString().slice(0, 10);
  if (this.usage.date !== today) {
    this.usage.date = today;
    this.usage.usedToday = 0;
    this.usage.serviceDaily = {};
  }
};

/**
 * Check if trial is still active and apply effective level.
 * Returns the level the user should currently have access to.
 */
AiSubscriptionSchema.methods.effectiveLevel = function () {
  if (this.trialActive && this.trialEnd && new Date() < this.trialEnd) {
    return 10; // God Mode during trial
  }
  // If trial expired but still flagged active, this controller should mark it ended
  return this.aiLevel;
};

/**
 * Check if user has remaining quota today.
 */
AiSubscriptionSchema.methods.hasQuota = function () {
  this.maybeResetDaily();
  const cap = this.getDailyQuota();
  if (cap === -1) return true; // unlimited
  return this.usage.usedToday < cap;
};

/**
 * Decrement quota for today. Returns remaining count.
 */
AiSubscriptionSchema.methods.useCall = function (service) {
  this.maybeResetDaily();
  this.usage.usedToday += 1;
  this.totalCallsAllTime += 1;
  this.lastCallAt = new Date();
  if (service) {
    this.usage.serviceDaily[service] = (this.usage.serviceDaily[service] || 0) + 1;
    const month = new Date().toISOString().slice(0, 7);
    const k = `${service}:${month}`;
    this.usage.monthly[k] = (this.usage.monthly[k] || 0) + 1;
  }
  const cap = this.getDailyQuota();
  return cap === -1 ? -1 : Math.max(0, cap - this.usage.usedToday);
};

const AiSubscription = mongoose.models.AiSubscription || mongoose.model('AiSubscription', AiSubscriptionSchema);

export default AiSubscription;
