import { Router } from 'express';
import { getSettings, updateSettings } from '../controllers/settingsController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    await getSettings(req, res);
  } catch (err) {
    next(err);
  }
});

router.put('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    await updateSettings(req, res);
  } catch (err) {
    next(err);
  }
});

export default router;
