import mongoose from 'mongoose';

const preferenceSchema = new mongoose.Schema({
  styleVibe: {
    type: String,
    enum: ['minimal', 'street', 'luxury', 'boho', 'casual', 'formal'],
    default: 'casual',
  },
  colorsLoved: [{ type: String }],
  colorsAvoid: [{ type: String }],
  sizes: {
    top: String,
    bottom: String,
    shoe: String,
  },
  budgetRange: { type: String }, // e.g. "₹", "₹₹", "₹₹₹"
}, { _id: false });

const wardrobeItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true }, // dress, blazer, sneakers, etc.
  imageUrl: { type: String },
  color: { type: String },
  season: { type: String }, // summer, winter, all-season
  occasions: [{ type: String }], // wedding, work, casual, etc.
}, { timestamps: true });

const userProfileSchema = new mongoose.Schema({
  clerkUserId: { type: String, required: true, unique: true }, // from Clerk
  email: { type: String },
  name: { type: String },

  avatarUrl: { type: String },

  preferences: {
    type: preferenceSchema,
    default: () => ({}),
  },

  favoriteOutfits: [{
    outfitId: String,         // could be an ID from your frontend or future DB
    title: String,
    imageUrl: String,
    tags: [String],
  }],

  wardrobe: [wardrobeItemSchema],

}, { timestamps: true });

export const UserProfile = mongoose.model('UserProfile', userProfileSchema);
