import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/errorHandler.js';

const prisma = new PrismaClient();

export const getReviews = async (req: Request, res: Response): Promise<void> => {
  const { productId, approved } = req.query;

  const where: { productId?: string; approved?: boolean } = {};

  if (productId && typeof productId === 'string') {
    where.productId = productId;
  }

  if (approved === 'true') {
    where.approved = true;
  }

  const reviews = await prisma.review.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: {
      product: { select: { id: true, name: true, slug: true } },
    },
  });

  res.json(reviews);
};

export const getApprovedTestimonials = async (_req: Request, res: Response): Promise<void> => {
  const reviews = await prisma.review.findMany({
    where: { approved: true },
    orderBy: { createdAt: 'desc' },
    take: 6,
    include: {
      product: { select: { name: true } },
    },
  });

  res.json(reviews);
};

export const createReview = async (req: Request, res: Response): Promise<void> => {
  const { productId, customerName, rating, review, approved } = req.body;

  if (!productId || !customerName || !rating || !review) {
    throw new AppError('Required fields missing', 400);
  }

  const newReview = await prisma.review.create({
    data: {
      productId,
      customerName,
      rating: parseInt(rating),
      review,
      approved: approved || false,
    },
    include: { product: { select: { name: true } } },
  });

  res.status(201).json(newReview);
};

export const updateReview = async (req: Request, res: Response): Promise<void> => {
  const id = req.params.id as string;
  const { customerName, rating, review, approved } = req.body;

  const updated = await prisma.review.update({
    where: { id },
    data: {
      customerName,
      rating: rating !== undefined ? parseInt(rating) : undefined,
      review,
      approved,
    },
  });

  res.json(updated);
};

export const deleteReview = async (req: Request, res: Response): Promise<void> => {
  const id = req.params.id as string;
  await prisma.review.delete({ where: { id } });
  res.json({ message: 'Review deleted' });
};
