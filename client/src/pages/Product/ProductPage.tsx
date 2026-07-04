import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, MessageCircle } from 'lucide-react';
import api from '../../services/api';
import type { Product } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { formatPrice, formatDate, generateWhatsAppUrl, generateProductOrderMessage } from '../../utils/helpers';
import FadeIn from '../../components/common/FadeIn';
import StarRating from '../../components/common/StarRating';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import { LazyImage } from '../../components/common/LazyImage';
import PageContainer from '../../components/layout/PageContainer';

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { settings } = useSettings();
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', slug],
    queryFn: async () => {
      const { data } = await api.get<Product>(`/products/${slug}`);
      return data;
    },
    enabled: !!slug,
  });

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (error || !product) return <ErrorMessage message="Product not found" />;

  const whatsappUrl = settings?.whatsappNumber
    ? generateWhatsAppUrl(
        settings.whatsappNumber,
        generateProductOrderMessage(product.name)
      )
    : '#';

  return (
    <PageContainer>
      <Link
        to={product.category ? `/collections/${product.category.slug}` : '/collections'}
        className="inline-flex items-center gap-1.5 text-text-light hover:text-primary transition-colors mb-10"
      >
        <ChevronLeft size={18} />
        Back to {product.category?.name || 'Collections'}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <FadeIn>
          <div className="space-y-5">
            <div className="aspect-square rounded-3xl overflow-hidden luxury-shadow-lg bg-background">
              <LazyImage
                src={product.images[selectedImage] || '/placeholder.jpg'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <LazyImage src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="lg:py-4">
            {product.category && (
              <Link
                to={`/collections/${product.category.slug}`}
                className="text-sm text-primary uppercase tracking-wider hover:underline"
              >
                {product.category.name}
              </Link>
            )}
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-text mt-3 mb-5">
              {product.name}
            </h1>

            {product.avgRating !== undefined && product.avgRating > 0 && (
              <div className="flex items-center gap-2 mb-6">
                <StarRating rating={product.avgRating} showValue />
                <span className="text-sm text-text-light">
                  ({product.reviews?.length} review{product.reviews?.length !== 1 ? 's' : ''})
                </span>
              </div>
            )}

            <p className="text-3xl font-semibold text-primary mb-8">
              {formatPrice(product.price)}
            </p>

            <p className="text-text-light leading-relaxed mb-8 text-lg">{product.description}</p>

            <div className="space-y-5 mb-10 p-6 bg-card rounded-2xl luxury-shadow">
              <div className="flex gap-3">
                <span className="font-medium min-w-[90px] text-text">Material</span>
                <span className="text-text-light">{product.material}</span>
              </div>
              {product.colors.length > 0 && (
                <div className="flex gap-3 items-start">
                  <span className="font-medium min-w-[90px] text-text">Colors</span>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <span
                        key={color}
                        className="px-4 py-1.5 bg-background rounded-full text-sm text-text-light"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

              <Button href={whatsappUrl} external variant="whatsapp" size="lg" className="min-w-[220px]">
              <MessageCircle className="w-5 h-5" />
              Order on WhatsApp
            </Button>
          </div>
        </FadeIn>
      </div>

      {product.reviews && product.reviews.length > 0 && (
        <section className="mt-24 md:mt-32 pt-16 border-t border-primary/10">
          <FadeIn>
            <h2 className="font-heading text-2xl md:text-3xl text-text mb-10">
              Customer Reviews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {product.reviews.map((review) => (
                <div key={review.id} className="bg-card rounded-2xl p-8 luxury-shadow">
                  <StarRating rating={review.rating} />
                  <p className="text-text-light my-4 italic leading-relaxed">&ldquo;{review.review}&rdquo;</p>
                  <div className="flex justify-between items-center">
                    <p className="font-medium text-text">{review.customerName}</p>
                    <p className="text-xs text-text-light">{formatDate(review.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>
      )}
    </PageContainer>
  );
}
