import { Router } from 'express';
import {
  getReviews,
  getApprovedTestimonials,
  createReview,
  updateReview,
  deleteReview,
} from '../controllers/reviewController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/testimonials', async (req, res, next) => {
  try {
    await getApprovedTestimonials(req, res);
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    await getReviews(req, res);
  } catch (err) {
    next(err);
  }
});

router.post('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    await createReview(req, res);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    await updateReview(req, res);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    await deleteReview(req, res);
  } catch (err) {
    next(err);
  }
});

export default router;
