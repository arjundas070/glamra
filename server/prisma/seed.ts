import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const COLLECTION_IMAGES = {
  rings: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
  necklaces: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
  bracelets: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
  earrings: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
  'gift-sets': 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
};

async function main() {
  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || 'admin123',
    12
  );

  await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@glamra.com' },
    update: {},
    create: {
      name: process.env.ADMIN_NAME || 'Glamra Admin',
      email: process.env.ADMIN_EMAIL || 'admin@glamra.com',
      password: hashedPassword,
      role: 'admin',
    },
  });

  await prisma.websiteSettings.upsert({
    where: { id: 'default-settings' },
    update: {},
    create: {
      id: 'default-settings',
      businessName: 'Glamra Jewellery',
      whatsappNumber: '97400000000',
      instagramUrl: 'https://instagram.com/glamra',
      contactEmail: 'hello@glamra.com',
      businessLocation: 'Doha, Qatar',
      businessHours: 'Sat - Thu: 10:00 AM - 8:00 PM',
      seoTitle: 'Glamra Jewellery | Premium Stainless Steel Jewellery in Qatar',
      seoDescription:
        'Discover premium stainless steel jewellery designed for everyday luxury. Shop rings, necklaces, bracelets, and more at Glamra Jewellery, Qatar.',
      heroBannerUrl:
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&q=80',
    },
  });

  const collections = [
    { name: 'Rings', slug: 'rings', coverImage: COLLECTION_IMAGES.rings },
    { name: 'Necklaces', slug: 'necklaces', coverImage: COLLECTION_IMAGES.necklaces },
    { name: 'Bracelets', slug: 'bracelets', coverImage: COLLECTION_IMAGES.bracelets },
    { name: 'Earrings', slug: 'earrings', coverImage: COLLECTION_IMAGES.earrings },
    { name: 'Gift Sets', slug: 'gift-sets', coverImage: COLLECTION_IMAGES['gift-sets'] },
  ];

  for (const col of collections) {
    await prisma.collection.upsert({
      where: { slug: col.slug },
      update: { coverImage: col.coverImage },
      create: col,
    });
  }

  const rings = await prisma.collection.findUnique({ where: { slug: 'rings' } });
  const necklaces = await prisma.collection.findUnique({ where: { slug: 'necklaces' } });
  const bracelets = await prisma.collection.findUnique({ where: { slug: 'bracelets' } });
  const earrings = await prisma.collection.findUnique({ where: { slug: 'earrings' } });

  const products = [
    {
      name: 'Rose Gold Eternity Ring',
      slug: 'rose-gold-eternity-ring',
      categoryId: rings!.id,
      price: 89,
      description:
        'A stunning rose gold plated stainless steel ring featuring a delicate eternity band design. Perfect for everyday wear or special occasions.',
      material: 'Premium Stainless Steel',
      colors: ['Rose Gold', 'Gold'],
      images: [
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
        'https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&q=80',
      ],
      featured: true,
      displayOrder: 1,
    },
    {
      name: 'Minimalist Band Ring',
      slug: 'minimalist-band-ring',
      categoryId: rings!.id,
      price: 59,
      description:
        'Clean, minimalist design in polished stainless steel. A timeless piece that complements any outfit.',
      material: 'Premium Stainless Steel',
      colors: ['Silver', 'Gold'],
      images: ['https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&q=80'],
      featured: true,
      displayOrder: 2,
    },
    {
      name: 'Pearl Pendant Necklace',
      slug: 'pearl-pendant-necklace',
      categoryId: necklaces!.id,
      price: 120,
      description:
        'Elegant pearl pendant on a delicate stainless steel chain. A classic piece that adds sophistication to any look.',
      material: 'Premium Stainless Steel',
      colors: ['Silver', 'Gold'],
      images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80'],
      featured: true,
      displayOrder: 1,
    },
    {
      name: 'Layered Chain Necklace',
      slug: 'layered-chain-necklace',
      categoryId: necklaces!.id,
      price: 95,
      description:
        'Trendy layered chain necklace in rose gold finish. Multiple chains create a luxurious layered effect.',
      material: 'Premium Stainless Steel',
      colors: ['Rose Gold'],
      images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80'],
      featured: false,
      displayOrder: 2,
    },
    {
      name: 'Crystal Tennis Bracelet',
      slug: 'crystal-tennis-bracelet',
      categoryId: bracelets!.id,
      price: 110,
      description:
        'Sparkling crystal tennis bracelet with secure clasp. Adds glamour to evening wear and special events.',
      material: 'Premium Stainless Steel',
      colors: ['Silver', 'Rose Gold'],
      images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80'],
      featured: true,
      displayOrder: 1,
    },
    {
      name: 'Hoop Earrings Set',
      slug: 'hoop-earrings-set',
      categoryId: earrings!.id,
      price: 75,
      description:
        'Set of three hoop earrings in different sizes. Versatile pieces for casual and formal occasions.',
      material: 'Premium Stainless Steel',
      colors: ['Gold', 'Silver', 'Rose Gold'],
      images: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80'],
      featured: true,
      displayOrder: 1,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }

  const eternityRing = await prisma.product.findUnique({
    where: { slug: 'rose-gold-eternity-ring' },
  });

  if (eternityRing) {
    const reviews = [
      {
        productId: eternityRing.id,
        customerName: 'Fatima Al-Thani',
        rating: 5,
        review:
          'Absolutely beautiful! The quality is amazing and it has not tarnished at all. Highly recommend Glamra!',
        approved: true,
      },
      {
        productId: eternityRing.id,
        customerName: 'Sarah M.',
        rating: 5,
        review:
          'Love my new ring! Fast delivery via WhatsApp order and excellent customer service.',
        approved: true,
      },
    ];

    for (const review of reviews) {
      const existing = await prisma.review.findFirst({
        where: {
          productId: review.productId,
          customerName: review.customerName,
        },
      });

      if (!existing) {
        await prisma.review.create({ data: review });
      }
    }
  }

  console.log('Seed completed successfully');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
