import express from 'express';
import { requireClerkAuth } from '../middleware/authClerk.js';
import {
  getMyProfile,
  updatePreferences,
  addFavoriteOutfit,
  removeFavoriteOutfit,
  addWardrobeItem,
  removeWardrobeItem,
} from '../controllers/profileController.js';

const router = express.Router();

// All routes require Clerk auth
router.use(requireClerkAuth);

// GET profile
router.get('/me', getMyProfile);

// Style preferences
router.put('/preferences', updatePreferences);

// Favorites
router.post('/favorites', addFavoriteOutfit);
router.delete('/favorites/:outfitId', removeFavoriteOutfit);

// Wardrobe
router.post('/wardrobe', addWardrobeItem);
router.delete('/wardrobe/:itemId', removeWardrobeItem);

export default router;
