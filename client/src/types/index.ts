export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  coverImage: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: { products: number };
  products?: Product[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  category?: { id: string; name: string; slug: string };
  price: number;
  description: string;
  material: string;
  colors: string[];
  images: string[];
  featured: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
  reviews?: Review[];
  avgRating?: number;
}

export interface Review {
  id: string;
  productId: string;
  product?: { id: string; name: string; slug: string };
  customerName: string;
  rating: number;
  review: string;
  approved: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WebsiteSettings {
  id: string;
  businessName: string;
  whatsappNumber: string;
  instagramUrl: string;
  contactEmail: string;
  businessLocation: string;
  businessHours: string;
  logoUrl: string | null;
  heroBannerUrl: string | null;
  faviconUrl: string | null;
  seoTitle: string;
  seoDescription: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalCollections: number;
  featuredProducts: number;
  totalReviews: number;
  recentProducts: Product[];
}

export interface ProductFormData {
  name: string;
  slug: string;
  categoryId: string;
  price: number;
  description: string;
  material: string;
  colors: string[];
  images: string[];
  featured: boolean;
  displayOrder: number;
}

export interface CollectionFormData {
  name: string;
  slug: string;
  coverImage: string;
}

export interface ReviewFormData {
  productId: string;
  customerName: string;
  rating: number;
  review: string;
  approved: boolean;
}
