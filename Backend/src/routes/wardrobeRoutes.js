import express from 'express';
import { requireClerkAuth } from '../middleware/authClerk.js';
import {
  getWardrobeItems,
  getWardrobeItem,
  createWardrobeItem,
  updateWardrobeItem,
  deleteWardrobeItem,
  getWardrobeStats,
} from '../controllers/wardrobeController.js';

const router = express.Router();

// All routes require authentication
router.get('/', requireClerkAuth, getWardrobeItems);
router.get('/stats', requireClerkAuth, getWardrobeStats);
router.get('/:id', requireClerkAuth, getWardrobeItem);
router.post('/', requireClerkAuth, createWardrobeItem);
router.put('/:id', requireClerkAuth, updateWardrobeItem);
router.delete('/:id', requireClerkAuth, deleteWardrobeItem);

export default router;
