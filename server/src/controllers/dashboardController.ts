import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/errorHandler.js';

const prisma = new PrismaClient();

export const getDashboardStats = async (_req: Request, res: Response): Promise<void> => {
  const [totalProducts, totalCollections, featuredProducts, totalReviews, recentProducts] =
    await Promise.all([
      prisma.product.count(),
      prisma.collection.count(),
      prisma.product.count({ where: { featured: true } }),
      prisma.review.count(),
      prisma.product.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { category: { select: { name: true } } },
      }),
    ]);

  res.json({
    totalProducts,
    totalCollections,
    featuredProducts,
    totalReviews,
    recentProducts,
  });
};
