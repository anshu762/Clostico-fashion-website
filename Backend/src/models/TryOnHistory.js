import mongoose from 'mongoose';

const tryOnHistorySchema = new mongoose.Schema({
  clerkUserId: {
    type: String,
    required: true,
    index: true,
  },
  username: {
    type: String,
    default: 'Anonymous',
  },
  personImageUrl: {
    type: String,
    required: true,
  },
  garmentImageUrl: {
    type: String,
    required: true,
  },
  resultImageUrl: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

export const TryOnHistory = mongoose.model('TryOnHistory', tryOnHistorySchema);
