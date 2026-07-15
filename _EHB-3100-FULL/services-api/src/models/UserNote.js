/**
 * UserNote · personal saved notes per user
 *
 * Per Production Blueprint §17 (V1 NEW collection)
 * AI-generated notes also saved here · with `source: 'ai'` flag.
 */
import mongoose from 'mongoose';

const UserNoteSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    text: { type: String, required: true, maxlength: 2000 },
    chapterId: { type: String, index: true },
    subjectId: { type: String, index: true },
    source: { type: String, enum: ['user', 'ai'], default: 'user' },
    aiMode: { type: String }, // if source=ai · which mode generated
    pinned: { type: Boolean, default: false },
  },
  { timestamps: true }
);

UserNoteSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.models.UserNote ||
  mongoose.model('UserNote', UserNoteSchema);
