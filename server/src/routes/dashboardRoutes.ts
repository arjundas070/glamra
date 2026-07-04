import { Router } from 'express';
import { getDashboardStats } from '../controllers/dashboardController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, requireAdmin, async (_req, res, next) => {
  try {
    await getDashboardStats(_req, res);
  } catch (err) {
    next(err);
  }
});

export default router;
