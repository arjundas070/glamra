import { DEFAULT_LOGO } from './branding';
import type { WebsiteSettings } from '../types';

export const DEFAULT_SETTINGS: WebsiteSettings = {
  id: 'default',
  businessName: 'Glamra Jewellery',
  whatsappNumber: '97400000000',
  instagramUrl: 'https://instagram.com/glamra',
  contactEmail: 'hello@glamra.com',
  businessLocation: 'Doha, Qatar',
  businessHours: 'Sat - Thu: 10:00 AM - 8:00 PM',
  logoUrl: DEFAULT_LOGO,
  heroBannerUrl: null,
  faviconUrl: null,
  seoTitle: 'Glamra Jewellery | Premium Stainless Steel Jewellery in Qatar',
  seoDescription:
    'Discover premium stainless steel jewellery designed for everyday luxury. Shop rings, necklaces, bracelets, and more at Glamra Jewellery, Qatar.',
};

export const getSettings = (
  settings: WebsiteSettings | undefined
): WebsiteSettings => settings ?? DEFAULT_SETTINGS;
