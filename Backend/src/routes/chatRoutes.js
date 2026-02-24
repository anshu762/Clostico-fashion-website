import express from 'express';
import { chat } from '../controllers/chatController.js';
import { requireClerkAuth } from '../middleware/authClerk.js';

const router = express.Router();

// Optional auth middleware - extracts user if authenticated, allows anonymous access
const optionalAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  // If no auth header, continue without user context
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    req.auth = null; // Set auth to null explicitly
    return next();
  }

  // Try to authenticate if header exists
  try {
    await requireClerkAuth(req, res, next);
  } catch (err) {
    // If auth fails, continue without user context
    console.log('Optional auth failed, continuing as guest:', err.message);
    req.auth = null;
    next();
  }
};

router.post('/', optionalAuth, chat);

export default router;













// import express from 'express';
// import { chat } from '../controllers/chatController.js';

// const router = express.Router();

// router.post('/', chat);

// export default router;
