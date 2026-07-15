/**
 * AiFeedback — minimal Mongo model for 👍 / 👎 micro-feedback.
 *
 * Validation phase only · used by /api/learn/feedback POST + stats GET.
 */
import mongoose from 'mongoose';

const AiFeedbackSchema = new mongoose.Schema(
  {
    userId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    handlerId: {
      type: String,
      required: true,
      index: true,
    },
    helpful:   { type: Boolean, required: true },
    query:     { type: String, maxlength: 500 },
    note:      { type: String, maxlength: 500 },
  },
  { timestamps: true }
);

AiFeedbackSchema.index({ handlerId: 1, createdAt: -1 });
AiFeedbackSchema.index({ handlerId: 1, helpful: 1 });

export default mongoose.models.AiFeedback || mongoose.model('AiFeedback', AiFeedbackSchema);
