import express from 'express';
import multer from 'multer';
import path from 'path';
import { requireClerkAuth } from '../middleware/authClerk.js';
import { virtualTryOn, getTryOnHistory } from '../controllers/tryonController.js';

const router = express.Router();

// Configure multer for memory storage (no disk writes)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files (JPEG, PNG, WebP) are allowed!'));
    }
  },
});

// Virtual Try-On endpoint
router.post(
  '/generate',
  requireClerkAuth,
  upload.fields([
    { name: 'person', maxCount: 1 },
    { name: 'garment', maxCount: 1 },
  ]),
  virtualTryOn
);

// Get user's try-on history
router.get('/history', requireClerkAuth, getTryOnHistory);

export default router;
