import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  clerkUserId: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
  },
  userImage: String,
  text: {
    type: String,
    required: true,
    maxlength: 500,
  },
  likes: [{
    type: String, // Clerk user IDs who liked the comment
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const communityPostSchema = new mongoose.Schema({
  clerkUserId: {
    type: String,
    required: true,
    index: true,
  },
  username: {
    type: String,
    required: true,
  },
  userImage: {
    type: String,
    default: null,
  },
  caption: {
    type: String,
    required: true,
    maxlength: 1000,
  },
  imageUrl: {
    type: String,
    default: null,
  },
  tags: {
    type: [String],
    default: [],
  },
  likes: [{
    type: String, // Clerk user IDs
  }],
  comments: [commentSchema],
}, {
  timestamps: true,
});

// Indexes for performance
communityPostSchema.index({ createdAt: -1 });
communityPostSchema.index({ 'likes': 1 });

export const CommunityPost = mongoose.model('CommunityPost', communityPostSchema);
