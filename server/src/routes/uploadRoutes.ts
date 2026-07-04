import { Router } from 'express';
import {
  upload,
  uploadImage,
  uploadMultipleImages,
} from '../controllers/uploadController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.post(
  '/',
  authenticate,
  requireAdmin,
  upload.single('image'),
  async (req, res, next) => {
    try {
      await uploadImage(req, res);
    } catch (err) {
      next(err);
    }
  }
);

router.post(
  '/multiple',
  authenticate,
  requireAdmin,
  upload.array('images', 10),
  async (req, res, next) => {
    try {
      await uploadMultipleImages(req, res);
    } catch (err) {
      next(err);
    }
  }
);

export default router;
