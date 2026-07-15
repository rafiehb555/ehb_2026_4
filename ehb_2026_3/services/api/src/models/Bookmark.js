/**
 * Bookmark · saved items (chapters · pages · AI responses)
 *
 * Per Production Blueprint §17 (V1 NEW collection)
 */
import mongoose from 'mongoose';

const BookmarkSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    type: {
      type: String,
      enum: ['chapter', 'page', 'ai-response', 'quiz-question'],
      default: 'chapter',
    },
    refId: { type: String, required: true }, // e.g., chapterId · pageId · responseId
    label: { type: String, maxlength: 200 },
    chapterId: { type: String, index: true },
    subjectId: { type: String, index: true },
    pageNumber: Number,
    note: { type: String, maxlength: 500 },
  },
  { timestamps: true }
);

BookmarkSchema.index({ userId: 1, createdAt: -1 });
BookmarkSchema.index({ userId: 1, type: 1, refId: 1 }, { unique: true });

export default mongoose.models.Bookmark ||
  mongoose.model('Bookmark', BookmarkSchema);
