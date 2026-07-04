import { Request, Response } from 'express';
import { PrismaClient, Prisma } from '@prisma/client';
import { AppError } from '../middleware/errorHandler.js';

const prisma = new PrismaClient();

const asStringArray = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.filter((v): v is string => typeof v === 'string');
  return [];
};

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  const { search, category, color, featured, sort } = req.query;

  const where: Prisma.ProductWhereInput = {};

  if (search && typeof search === 'string') {
    where.name = { contains: search };
  }

  if (category && typeof category === 'string') {
    where.category = { slug: category };
  }

  if (featured === 'true') {
    where.featured = true;
  }

  let orderBy: Prisma.ProductOrderByWithRelationInput = { displayOrder: 'asc' };

  if (sort === 'price-asc') orderBy = { price: 'asc' };
  else if (sort === 'price-desc') orderBy = { price: 'desc' };
  else if (sort === 'name') orderBy = { name: 'asc' };
  else if (sort === 'newest') orderBy = { createdAt: 'desc' };

  let products = await prisma.product.findMany({
    where,
    orderBy,
    include: {
      category: { select: { id: true, name: true, slug: true } },
      reviews: { where: { approved: true } },
    },
  });

  if (color && typeof color === 'string') {
    products = products.filter((p) => asStringArray(p.colors).includes(color));
  }

  res.json(products);
};

export const getFeaturedProducts = async (_req: Request, res: Response): Promise<void> => {
  const products = await prisma.product.findMany({
    where: { featured: true },
    orderBy: { displayOrder: 'asc' },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      reviews: { where: { approved: true } },
    },
  });

  res.json(products);
};

export const getProductBySlug = async (req: Request, res: Response): Promise<void> => {
  const slug = req.params.slug as string;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      reviews: { where: { approved: true }, orderBy: { createdAt: 'desc' } },
    },
  });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  const avgRating =
    product.reviews.length > 0
      ? product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
      : 0;

  res.json({ ...product, avgRating });
};

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  const {
    name,
    slug,
    categoryId,
    price,
    description,
    material,
    colors,
    images,
    featured,
    displayOrder,
  } = req.body;

  if (!name || !slug || !categoryId || price === undefined) {
    throw new AppError('Required fields missing', 400);
  }

  const product = await prisma.product.create({
    data: {
      name,
      slug,
      categoryId,
      price: parseFloat(price),
      description: description || '',
      material: material || 'Stainless Steel',
      colors: colors || [],
      images: images || [],
      featured: featured || false,
      displayOrder: displayOrder || 0,
    },
    include: { category: true },
  });

  res.status(201).json(product);
};

export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  const id = req.params.id as string;
  const {
    name,
    slug,
    categoryId,
    price,
    description,
    material,
    colors,
    images,
    featured,
    displayOrder,
  } = req.body;

  const product = await prisma.product.update({
    where: { id },
    data: {
      name,
      slug,
      categoryId,
      price: price !== undefined ? parseFloat(price) : undefined,
      description,
      material,
      colors,
      images,
      featured,
      displayOrder,
    },
    include: { category: true },
  });

  res.json(product);
};

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  const id = req.params.id as string;
  await prisma.product.delete({ where: { id } });
  res.json({ message: 'Product deleted' });
};

export const getProductColors = async (_req: Request, res: Response): Promise<void> => {
  const products = await prisma.product.findMany({ select: { colors: true } });
  const colors = [...new Set(products.flatMap((p) => asStringArray(p.colors)))].sort();
  res.json(colors);
};
