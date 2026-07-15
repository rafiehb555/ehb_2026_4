/**
 * refunds queue processor
 *
 * Job payload: { orderId, amount, currency, gateway, userId, reason }
 *
 * Routes by gateway → Stripe Refund OR JazzCash Reverse OR EHBGC unlock.
 * Updates Order + WalletTransaction + emits user notification.
 */

async function refundStripe(payload) {
  // Phase 4 backend: stripe.refunds.create({ payment_intent, amount })
  return { gateway: 'stripe', refundId: 're_' + Date.now(), status: 'succeeded', amount: payload.amount };
}
async function refundJazzCash(payload) {
  // Phase 4 backend: jazzCashAdapter.reverseTransaction(orderId)
  return { gateway: 'jazzcash', reversalRef: 'rev_' + Date.now(), status: 'succeeded', amount: payload.amount };
}
async function unlockEhbgc(payload) {
  // Phase 4 backend: walletService.unlock(userId, amount * EHBGC_PER_USD)
  return { gateway: 'ehbgc', unlocked: payload.amount, status: 'succeeded' };
}

export default async function processRefund(job) {
  const { gateway, orderId, amount, userId, reason } = job.data;

  await job.updateProgress(20);

  let result;
  switch (gateway) {
    case 'stripe':   result = await refundStripe(job.data);   break;
    case 'jazzcash': result = await refundJazzCash(job.data); break;
    case 'ehbgc':    result = await unlockEhbgc(job.data);    break;
    default:         throw new Error(`unknown_gateway:${gateway}`);
  }

  await job.updateProgress(70);
  // Phase 4 backend: Order.findOneAndUpdate({ _id: orderId }, { status: 'refunded', refundedAt: new Date() })
  // Phase 4 backend: WalletTransaction.create({ userId, kind: 'refund', amount, ref: result })
  await job.updateProgress(90);
  // Phase 4 backend: notifications.send(userId, 'refund_processed', { amount, reason })
  await job.updateProgress(100);

  return { orderId, userId, amount, reason, refundedAt: new Date().toISOString(), ...result };
}
