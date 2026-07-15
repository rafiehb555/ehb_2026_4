import mongoose from 'mongoose';

/** Immutable-style audit trail for sensitive actions (e.g. founder API access). */
const AuditSchema = new mongoose.Schema(
  {
    actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    actorEmail: { type: String, index: true },
    kind: { type: String, required: true, index: true },
    path: String,
    method: String,
    ip: String,
    ts: { type: Date, default: Date.now, index: true },
    meta: mongoose.Schema.Types.Mixed,
  },
  { timestamps: false }
);

AuditSchema.index({ kind: 1, ts: -1 });

export const Audit =
  mongoose.models.Audit || mongoose.model('Audit', AuditSchema);

export default Audit;
