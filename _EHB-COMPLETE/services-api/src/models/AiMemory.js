import mongoose from 'mongoose';

/**
 * AI Memory Model — long-term conversation history per user
 *
 * Spec: ehb-info/10-ai-system/AI-MEMORY-SYSTEM.md
 * Phase 2 Step 1: Redis (last 20, fast) + MongoDB (full history, persistent).
 *
 * Storage strategy:
 *  - Recent 20 turns: Redis under key `ai:memory:{user_id}` (TTL 30 days)
 *  - All turns: Mongo (no TTL, user can export/delete via privacy controls)
 *
 * AUTO-SAVE: Any change here MUST update AI-MEMORY-SYSTEM.md.
 */

const TurnSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ['user', 'ai', 'system'], required: true },
    text: { type: String, required: true, maxlength: 8000 },
    industry: { type: String, default: null },
    module: { type: String, default: null },
    confidence: { type: Number, default: null },
    mode: { type: String, enum: ['assistant', 'agent', 'robot'], default: 'assistant' },
    tokens: { type: Number, default: 0 },
    sources: { type: [String], default: [] },
    timestamp: { type: Date, default: Date.now, index: true },
  },
  { _id: false }
);

const AiMemorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },

    // Full conversation history (capped to last 500 to control DB growth)
    turns: { type: [TurnSchema], default: [] },

    // Aggregated user preferences (computed periodically)
    preferredIndustries: { type: [String], default: [] }, // top-3
    preferredModules: { type: [String], default: [] },
    totalTurns: { type: Number, default: 0 },

    // Privacy
    privacy: {
      memoryEnabled: { type: Boolean, default: true },
      lastExportedAt: { type: Date, default: null },
      lastClearedAt: { type: Date, default: null },
    },
  },
  { timestamps: true }
);

const TURN_CAP = 500;
const RETENTION_DAYS = 180; // FOUNDER-DECISIONS-FINAL §L

/** Append a new turn, capping at TURN_CAP and dropping turns older than retention window. */
AiMemorySchema.methods.appendTurn = function (turn) {
  if (!this.privacy.memoryEnabled) return this;
  this.turns.push(turn);

  // Drop turns older than RETENTION_DAYS (180 days default)
  const cutoff = Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000;
  this.turns = this.turns.filter((t) => {
    const ts = t.timestamp instanceof Date ? t.timestamp.getTime() : Number(t.timestamp) || Date.now();
    return ts >= cutoff;
  });

  // Cap at TURN_CAP after retention filter
  if (this.turns.length > TURN_CAP) {
    this.turns = this.turns.slice(-TURN_CAP);
  }
  this.totalTurns += 1;
  return this;
};

/** Re-compute preferred industries from recent turns. */
AiMemorySchema.methods.recomputePreferences = function () {
  const recent = this.turns.slice(-100);
  const counts = {};
  for (const t of recent) {
    if (t.industry) counts[t.industry] = (counts[t.industry] || 0) + 1;
  }
  this.preferredIndustries = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([k]) => k);
  return this;
};

const AiMemory = mongoose.models.AiMemory || mongoose.model('AiMemory', AiMemorySchema);

export default AiMemory;
export { TURN_CAP, RETENTION_DAYS };
