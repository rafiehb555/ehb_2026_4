/**
 * daily-brief queue processor
 *
 * Job payload: { date: 'YYYY-MM-DD' }
 *
 * Aggregates previous 24h from Mongo collections:
 *   - new signups · top countries
 *   - per-module 👍 rate trend
 *   - franchise applications received
 *   - fraud signals
 *   - payment health (Stripe + JazzCash failure rate)
 *
 * Outputs 5 bullets to DailyBrief collection.
 * Notifies founder via WhatsApp + email.
 */

async function fetchSignups(_date) {
  // Phase 4 backend: User.aggregate by createdAt + country
  return { total: 47, byCountry: { PK: 38, AE: 9 } };
}
async function fetchAiQuality(_date) {
  // Phase 4 backend: AiFeedback.aggregate by module
  return [
    { module: 'OLS', upRate: 68, delta: -8, severity: 'high' },
    { module: 'WMS', upRate: 88, delta:  1, severity: 'good' },
  ];
}
async function fetchFranchiseApps(_date) {
  return { received: 3, readyToApprove: 1 };
}
async function fetchFraudSignals(_date) {
  return { count: 1, top: { sellerId: 'L4-stub', reason: 'Refund abuse pattern', amount: 1200 } };
}
async function fetchPaymentHealth(_date) {
  return { stripe: { failed: 0 }, jazzcash: { failed: 0 } };
}

export default async function processDailyBrief(job) {
  const { date } = job.data;

  const [signups, quality, fr, fraud, payments] = await Promise.all([
    fetchSignups(date),
    fetchAiQuality(date),
    fetchFranchiseApps(date),
    fetchFraudSignals(date),
    fetchPaymentHealth(date),
  ]);

  const worstQuality = quality.find((q) => q.severity === 'high');
  const bullets = [
    { kind: 'win',      icon: '✓', text: `+${signups.total} new signups overnight (PK ${signups.byCountry.PK} · UAE ${signups.byCountry.AE})` },
    worstQuality
      ? { kind: 'alert', icon: '⚡', text: `${worstQuality.module} module 👍 rate dropped to ${worstQuality.upRate}% (${worstQuality.delta}%) — needs prompt fix` }
      : { kind: 'health', icon: '✓', text: 'All modules 👍 rate above target' },
    { kind: 'pipeline', icon: '✓', text: `${fr.received} franchise applications received · ${fr.readyToApprove} ready to approve` },
    fraud.count > 0
      ? { kind: 'risk', icon: '!', text: `Fraud signal: ${fraud.top.reason} · $${fraud.top.amount} outstanding` }
      : { kind: 'health', icon: '✓', text: 'No fraud signals overnight' },
    payments.stripe.failed === 0 && payments.jazzcash.failed === 0
      ? { kind: 'health', icon: '✓', text: 'Stripe + JazzCash both healthy · 0 failed payments' }
      : { kind: 'alert', icon: '⚡', text: `Payment failures: Stripe ${payments.stripe.failed} · JazzCash ${payments.jazzcash.failed}` },
  ];

  // Phase 4 backend: DailyBrief.findOneAndUpdate({ date }, { bullets, generatedAt: new Date() }, { upsert: true })
  // Phase 4 backend: send WhatsApp + email to founder allow-list

  return { date, bullets, generatedAt: new Date().toISOString(), notifiedFounders: 1 };
}
