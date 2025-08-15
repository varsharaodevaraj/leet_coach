import mongoose from 'mongoose';

const SessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  platform: { type: String, default: 'leetcode' },
  problemTitle: String,
  difficulty: String,
  tags: [String],
  startedAt: Date,
  endedAt: Date,
  durationSec: Number,
  hintsUsed: { type: Number, default: 0 },
  hintSnapshots: [
    {
      atSec: Number,
      hint: String
    }
  ],
  outcome: { type: String, enum: ['solved', 'unsolved', 'ended'], default: 'ended' }
}, { timestamps: true });

export default mongoose.model('Session', SessionSchema);