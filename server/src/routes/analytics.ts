import { Router, Request, Response } from 'express';
import { getDatabase } from '../db/database.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { calculateAnalytics } from '../services/analyticsService.js';

const router = Router();

/**
 * GET /api/analytics
 * Get comprehensive analytics dashboard data
 */
router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const db = getDatabase();

    // Calculate all analytics using the analytics service
    const analyticsData = calculateAnalytics(db);

    res.status(200).json({
      success: true,
      data: analyticsData,
    });
  })
);

export default router;
