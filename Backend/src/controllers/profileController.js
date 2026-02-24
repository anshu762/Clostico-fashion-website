import { UserProfile } from '../models/UserProfile.js';

// Ensure a profile exists for this Clerk user
const getOrCreateProfile = async (clerkUserId, basicData = {}) => {
  let profile = await UserProfile.findOne({ clerkUserId });

  if (!profile) {
    profile = await UserProfile.create({
      clerkUserId,
      email: basicData.email,
      name: basicData.name,
      avatarUrl: basicData.avatarUrl,
    });
  }

  return profile;
};

// GET /api/profile/me
export const getMyProfile = async (req, res) => {
  try {
    const clerkUserId = req.auth.userId;

    const profile = await getOrCreateProfile(clerkUserId);

    return res.json(profile);
  } catch (err) {
    console.error('getMyProfile error:', err);
    return res.status(500).json({ error: 'Failed to load profile' });
  }
};

// PUT /api/profile/preferences
export const updatePreferences = async (req, res) => {
  try {
    const clerkUserId = req.auth.userId;
    const { preferences } = req.body;

    const profile = await getOrCreateProfile(clerkUserId);

    profile.preferences = {
      ...profile.preferences.toObject(),
      ...preferences,
    };

    await profile.save();

    return res.json(profile);
  } catch (err) {
    console.error('updatePreferences error:', err);
    return res.status(500).json({ error: 'Failed to update preferences' });
  }
};

// POST /api/profile/favorites
export const addFavoriteOutfit = async (req, res) => {
  try {
    const clerkUserId = req.auth.userId;
    const { outfitId, title, imageUrl, tags } = req.body;

    if (!outfitId) {
      return res.status(400).json({ error: 'outfitId is required' });
    }

    const profile = await getOrCreateProfile(clerkUserId);

    const exists = profile.favoriteOutfits.some(f => f.outfitId === outfitId);
    if (!exists) {
      profile.favoriteOutfits.push({
        outfitId,
        title,
        imageUrl,
        tags: tags || [],
      });
      await profile.save();
    }

    return res.json(profile.favoriteOutfits);
  } catch (err) {
    console.error('addFavoriteOutfit error:', err);
    return res.status(500).json({ error: 'Failed to add favorite outfit' });
  }
};

// DELETE /api/profile/favorites/:outfitId
export const removeFavoriteOutfit = async (req, res) => {
  try {
    const clerkUserId = req.auth.userId;
    const { outfitId } = req.params;

    const profile = await getOrCreateProfile(clerkUserId);

    profile.favoriteOutfits = profile.favoriteOutfits.filter(
      (f) => f.outfitId !== outfitId
    );

    await profile.save();

    return res.json(profile.favoriteOutfits);
  } catch (err) {
    console.error('removeFavoriteOutfit error:', err);
    return res.status(500).json({ error: 'Failed to remove favorite outfit' });
  }
};

// POST /api/profile/wardrobe
export const addWardrobeItem = async (req, res) => {
  try {
    const clerkUserId = req.auth.userId;
    const { name, category, imageUrl, color, season, occasions } = req.body;

    if (!name || !category) {
      return res.status(400).json({ error: 'name and category are required' });
    }

    const profile = await getOrCreateProfile(clerkUserId);

    profile.wardrobe.push({
      name,
      category,
      imageUrl,
      color,
      season,
      occasions: occasions || [],
    });

    await profile.save();

    return res.json(profile.wardrobe);
  } catch (err) {
    console.error('addWardrobeItem error:', err);
    return res.status(500).json({ error: 'Failed to add wardrobe item' });
  }
};

// DELETE /api/profile/wardrobe/:itemId
export const removeWardrobeItem = async (req, res) => {
  try {
    const clerkUserId = req.auth.userId;
    const { itemId } = req.params;

    const profile = await getOrCreateProfile(clerkUserId);

    profile.wardrobe = profile.wardrobe.filter(
      (item) => item._id.toString() !== itemId
    );

    await profile.save();

    return res.json(profile.wardrobe);
  } catch (err) {
    console.error('removeWardrobeItem error:', err);
    return res.status(500).json({ error: 'Failed to remove wardrobe item' });
  }
};
