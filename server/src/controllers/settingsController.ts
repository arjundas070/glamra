import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/errorHandler.js';

const prisma = new PrismaClient();

export const getSettings = async (_req: Request, res: Response): Promise<void> => {
  let settings = await prisma.websiteSettings.findFirst();

  if (!settings) {
    settings = await prisma.websiteSettings.create({ data: {} });
  }

  res.json(settings);
};

export const updateSettings = async (req: Request, res: Response): Promise<void> => {
  const {
    businessName,
    whatsappNumber,
    instagramUrl,
    contactEmail,
    businessLocation,
    businessHours,
    logoUrl,
    heroBannerUrl,
    faviconUrl,
    seoTitle,
    seoDescription,
  } = req.body;

  let settings = await prisma.websiteSettings.findFirst();

  if (!settings) {
    settings = await prisma.websiteSettings.create({
      data: {
        businessName,
        whatsappNumber,
        instagramUrl,
        contactEmail,
        businessLocation,
        businessHours,
        logoUrl,
        heroBannerUrl,
        faviconUrl,
        seoTitle,
        seoDescription,
      },
    });
  } else {
    settings = await prisma.websiteSettings.update({
      where: { id: settings.id },
      data: {
        businessName,
        whatsappNumber,
        instagramUrl,
        contactEmail,
        businessLocation,
        businessHours,
        logoUrl,
        heroBannerUrl,
        faviconUrl,
        seoTitle,
        seoDescription,
      },
    });
  }

  res.json(settings);
};
