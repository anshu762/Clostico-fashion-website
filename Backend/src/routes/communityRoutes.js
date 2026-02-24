import express from 'express';
import { requireClerkAuth } from '../middleware/authClerk.js';
import {
  getPosts,
  createPost,
  updatePost,
  likePost,
  addComment,
  updateComment,
  likeComment,
  deletePost,
  deleteComment,
} from '../controllers/communityController.js';

const router = express.Router();

// Public routes
router.get('/', getPosts);

// Protected routes (require authentication)
router.post('/', requireClerkAuth, createPost);
router.put('/:id', requireClerkAuth, updatePost);
router.post('/:id/like', requireClerkAuth, likePost);
router.post('/:id/comment', requireClerkAuth, addComment);
router.put('/:id/comment/:commentId', requireClerkAuth, updateComment);
router.post('/:id/comment/:commentId/like', requireClerkAuth, likeComment);
router.delete('/:id', requireClerkAuth, deletePost);
router.delete('/:id/comment/:commentId', requireClerkAuth, deleteComment);

export default router;
