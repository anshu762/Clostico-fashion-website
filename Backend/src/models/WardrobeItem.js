import mongoose from 'mongoose';

const wardrobeItemSchema = new mongoose.Schema({
  clerkUserId: {
    type: String,
    required: true,
    index: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['tops', 'bottoms', 'dresses', 'outerwear', 'shoes', 'accessories', 'other'],
  },
  color: {
    type: String,
    trim: true,
  },
  brand: {
    type: String,
    trim: true,
  },
  season: {
    type: String,
    enum: ['spring', 'summer', 'fall', 'winter', 'all-season'],
    default: 'all-season',
  },
  occasion: {
    type: [String], // ['casual', 'formal', 'party', 'work', 'sport']
    default: [],
  },
  imageUrl: {
    type: String,
    default: null,
  },
  notes: {
    type: String,
    trim: true,
  },
  favorite: {
    type: Boolean,
    default: false,
  },
  tags: {
    type: [String],
    default: [],
  },
}, {
  timestamps: true,
});

// Index for faster queries
wardrobeItemSchema.index({ clerkUserId: 1, category: 1 });

export const WardrobeItem = mongoose.model('WardrobeItem', wardrobeItemSchema);
