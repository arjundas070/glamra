import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/errorHandler.js';

const prisma = new PrismaClient();

export const getCollections = async (req: Request, res: Response): Promise<void> => {
  const collections = await prisma.collection.findMany({
    orderBy: { name: 'asc' },
    include: { _count: { select: { products: true } } },
  });
  res.json(collections);
};

export const getCollectionBySlug = async (req: Request, res: Response): Promise<void> => {
  const slug = req.params.slug as string;
  const collection = await prisma.collection.findUnique({
    where: { slug },
    include: {
      products: {
        orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
        include: {
          reviews: { where: { approved: true } },
        },
      },
    },
  });

  if (!collection) {
    throw new AppError('Collection not found', 404);
  }

  res.json(collection);
};

export const createCollection = async (req: Request, res: Response): Promise<void> => {
  const { name, slug, coverImage } = req.body;

  if (!name || !slug) {
    throw new AppError('Name and slug are required', 400);
  }

  const collection = await prisma.collection.create({
    data: { name, slug, coverImage },
  });

  res.status(201).json(collection);
};

export const updateCollection = async (req: Request, res: Response): Promise<void> => {
  const id = req.params.id as string;
  const { name, slug, coverImage } = req.body;

  const collection = await prisma.collection.update({
    where: { id },
    data: { name, slug, coverImage },
  });

  res.json(collection);
};

export const deleteCollection = async (req: Request, res: Response): Promise<void> => {
  const id = req.params.id as string;
  await prisma.collection.delete({ where: { id } });
  res.json({ message: 'Collection deleted' });
};
