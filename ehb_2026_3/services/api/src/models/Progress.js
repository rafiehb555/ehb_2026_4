/**
 * Progress · per-user per-subject per-chapter learning progress
 *
 * Per Production Blueprint §17 (V1 NEW collection)
 * Per Integration Plan §8.4 (STL display data flow)
 */
import mongoose from 'mongoose';

const ProgressSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    subjectId: { type: String, required: true, index: true },
    chapterId: { type: String, required: true },
    pageNumber: { type: Number, default: 0 },
    completedPct: { type: Number, default: 0, min: 0, max: 100 },
    timeSpentSeconds: { type: Number, default: 0 },
    lastActiveAt: { type: Date, default: Date.now },
    weakTopics: { type: [String], default: [] }, // e.g., ["fractions"]
    quizScores: {
      type: [
        {
          quizId: String,
          score: Number,
          attemptedAt: { type: Date, default: Date.now },
        },
      ],
      default: [],
    },
    sessionsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ProgressSchema.index({ userId: 1, subjectId: 1, chapterId: 1 }, { unique: true });

export default mongoose.models.Progress ||
  mongoose.model('Progress', ProgressSchema);
