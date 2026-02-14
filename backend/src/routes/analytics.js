import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { getAnalytics } from '../services/chatService.js';

const router = express.Router();

/**
 * GET /api/analytics
 * Get analytics data (protected route)
 */
router.get('/', authenticateToken, async (req, res, next) => {
  try {
    const analytics = await getAnalytics();
    res.json(analytics);
  } catch (error) {
    next(error);
  }
});

export default router;
