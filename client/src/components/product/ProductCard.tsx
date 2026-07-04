import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LazyImage } from '../common/LazyImage';
import { formatPrice } from '../../utils/helpers';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0] || '/placeholder.jpg';
  const avgRating =
    product.reviews && product.reviews.length > 0
      ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length
      : 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Link to={`/products/${product.slug}`}>
        <div className="bg-card rounded-2xl overflow-hidden luxury-shadow hover:luxury-shadow-lg transition-shadow duration-300">
          <div className="aspect-square overflow-hidden bg-background">
            <LazyImage
              src={image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-5">
            {product.category && (
              <p className="text-xs text-primary uppercase tracking-wider mb-1">
                {product.category.name}
              </p>
            )}
            <h3 className="font-heading text-lg text-text mb-2 line-clamp-1">
              {product.name}
            </h3>
            <div className="flex items-center justify-between">
              <p className="text-primary font-semibold">{formatPrice(product.price)}</p>
              {avgRating > 0 && (
                <span className="text-xs text-text-light">
                  ★ {avgRating.toFixed(1)}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
