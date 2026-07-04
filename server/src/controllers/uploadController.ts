import { Request, Response } from 'express';
import multer from 'multer';
import { uploadToCloudinary } from '../services/cloudinaryService.js';
import { AppError } from '../middleware/errorHandler.js';

const storage = multer.memoryStorage();
export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

export const uploadImage = async (req: Request, res: Response): Promise<void> => {
  if (!req.file) {
    throw new AppError('No file uploaded', 400);
  }

  const folder = (req.body.folder as string) || 'glamra';

  try {
    const url = await uploadToCloudinary(req.file.buffer, folder);
    res.json({ url });
  } catch {
    throw new AppError('Image upload failed. Check Cloudinary configuration.', 500);
  }
};

export const uploadMultipleImages = async (req: Request, res: Response): Promise<void> => {
  const files = req.files as Express.Multer.File[];

  if (!files?.length) {
    throw new AppError('No files uploaded', 400);
  }

  const folder = (req.body.folder as string) || 'glamra';

  try {
    const urls = await Promise.all(
      files.map((file) => uploadToCloudinary(file.buffer, folder))
    );
    res.json({ urls });
  } catch {
    throw new AppError('Image upload failed. Check Cloudinary configuration.', 500);
  }
};
