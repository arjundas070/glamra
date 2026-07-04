import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  Shield, Heart, Sparkles, Gem, MapPin, MessageCircle,
} from 'lucide-react';
import InstagramIcon from '../../components/common/InstagramIcon';
import api from '../../services/api';
import type { Collection, Product, Review } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import FadeIn from '../../components/common/FadeIn';
import Button from '../../components/common/Button';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import Logo from '../../components/common/Logo';
import ProductCard from '../../components/product/ProductCard';
import CollectionCard from '../../components/collection/CollectionCard';
import StarRating from '../../components/common/StarRating';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { LazyImage } from '../../components/common/LazyImage';
import { formatDate } from '../../utils/helpers';

const whyChooseItems = [
  { icon: Shield, title: 'Premium Stainless Steel', desc: 'High-quality materials that last' },
  { icon: Heart, title: 'Skin Friendly', desc: 'Hypoallergenic and safe for all skin types' },
  { icon: Sparkles, title: 'Long Lasting Shine', desc: 'Maintains its beauty over time' },
  { icon: Gem, title: 'Affordable Luxury', desc: 'Premium look without the premium price' },
  { icon: MapPin, title: 'Trusted Local Brand', desc: 'Proudly based in Qatar' },
  { icon: MessageCircle, title: 'Fast WhatsApp Support', desc: 'Quick and personal service' },
];

const instagramImages = [
  'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80',
  'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80',
  'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80',
  'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80',
  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80',
  'https://images.unsplash.com/photo-1603561596112-0a132b757442?w=400&q=80',
];

export default function HomePage() {
  const { settings } = useSettings();

  const { data: collections, isLoading: collectionsLoading } = useQuery({
    queryKey: ['collections'],
    queryFn: async () => {
      const { data } = await api.get<Collection[]>('/collections');
      return data;
    },
  });

  const { data: featuredProducts } = useQuery({
    queryKey: ['featuredProducts'],
    queryFn: async () => {
      const { data } = await api.get<Product[]>('/products/featured');
      return data;
    },
  });

  const { data: testimonials } = useQuery({
    queryKey: ['testimonials'],
    queryFn: async () => {
      const { data } = await api.get<Review[]>('/reviews/testimonials');
      return data;
    },
  });

  const heroImage =
    settings?.heroBannerUrl ||
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&q=80';

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <LazyImage
            src={heroImage}
            alt="Glamra Jewellery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Logo size="lg" className="mb-8" />
            <h1 className="font-heading text-4xl md:text-6xl text-text mb-4 leading-tight">
              Elegance that Defines You
            </h1>
            <p className="text-lg md:text-xl text-text-light mb-8 max-w-xl mx-auto">
              Premium stainless steel jewellery designed for everyday luxury.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center max-w-md sm:max-w-none mx-auto">
              <Button to="/collections" size="lg" className="sm:min-w-[180px]">
                View Collection
              </Button>
              <WhatsAppButton size="lg" className="sm:min-w-[180px]" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="section-block">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-text mb-4">
              Featured Collections
            </h2>
            <p className="text-text-light max-w-lg mx-auto">
              Explore our curated collections of premium stainless steel jewellery
            </p>
          </FadeIn>

          {collectionsLoading ? (
            <LoadingSpinner fullScreen />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {collections?.map((col, i) => (
                <CollectionCard key={col.id} collection={col} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts && featuredProducts.length > 0 && (
        <section className="section-block gradient-soft">
          <div className="max-w-7xl mx-auto">
            <FadeIn className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl text-text mb-4">
                Featured Products
              </h2>
              <p className="text-text-light text-lg">Handpicked pieces our customers love</p>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Glamra */}
      <section className="section-block">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-text mb-4">
              Why Choose Glamra
            </h2>
            <p className="text-text-light text-lg max-w-xl mx-auto">
              Crafted with care, designed for everyday elegance
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {whyChooseItems.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="bg-card rounded-2xl p-10 luxury-shadow text-center hover:luxury-shadow-lg transition-shadow h-full">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl mb-3">{item.title}</h3>
                  <p className="text-text-light text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-block bg-white">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="text-center bg-background rounded-3xl p-10 md:p-16 luxury-shadow">
            <h2 className="font-heading text-3xl md:text-4xl text-text mb-6">
              About Glamra
            </h2>
            <p className="text-text-light leading-relaxed mb-10 text-lg max-w-2xl mx-auto">
              Born in the heart of Qatar, Glamra Jewellery was created with a vision to make
              luxury accessible. We craft exquisite stainless steel pieces that combine
              timeless elegance with modern design, perfect for the woman who appreciates
              quality without compromise.
            </p>
            <Button to="/about" variant="outline">
              Learn More
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials && testimonials.length > 0 && (
        <section className="section-block gradient-soft">
          <div className="max-w-7xl mx-auto">
            <FadeIn className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl text-text mb-4">
                What Our Customers Say
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((review, i) => (
                <FadeIn key={review.id} delay={i * 0.1}>
                  <div className="bg-card rounded-2xl p-8 luxury-shadow h-full flex flex-col">
                    <StarRating rating={review.rating} />
                    <p className="text-text-light my-4 flex-1 italic">
                      &ldquo;{review.review}&rdquo;
                    </p>
                    <div>
                      <p className="font-medium text-text">{review.customerName}</p>
                      <p className="text-xs text-text-light">{formatDate(review.createdAt)}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Instagram Gallery */}
      <section className="section-block">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-text mb-4">
              Follow Us on Instagram
            </h2>
            {settings?.instagramUrl && (
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mt-2"
              >
                <InstagramIcon size={20} />
                @glamra
              </a>
            )}
          </FadeIn>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {instagramImages.map((img, i) => (
              <FadeIn key={i} delay={i * 0.05} className="h-full">
                <div className="aspect-square rounded-2xl overflow-hidden luxury-shadow">
                  <LazyImage
                    src={img}
                    alt={`Instagram ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-block pb-12 md:pb-16">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="gradient-primary rounded-3xl px-8 py-12 md:px-14 md:py-16 text-center text-white">
              <h2 className="font-heading text-3xl md:text-4xl lg:text-[2.75rem] mb-6 max-w-xl mx-auto text-balance leading-tight">
                Ready to Find Your Perfect&nbsp;Piece?
              </h2>
              <p className="text-white/90 mb-10 text-base md:text-lg max-w-md mx-auto leading-relaxed">
                Chat with us on WhatsApp for personalized recommendations and easy ordering.
              </p>
              <div className="flex justify-center px-4">
                <WhatsAppButton size="lg" variant="cta" className="min-w-[200px] px-8">
                  Contact Us
                </WhatsAppButton>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
