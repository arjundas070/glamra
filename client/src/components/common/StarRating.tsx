import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: number;
  showValue?: boolean;
}

export default function StarRating({ rating, size = 16, showValue = false }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= Math.round(rating)
              ? 'fill-accent-gold text-accent-gold'
              : 'fill-gray-200 text-gray-200'
          }
        />
      ))}
      {showValue && (
        <span className="text-sm text-text-light ml-1">({rating.toFixed(1)})</span>
      )}
    </div>
  );
}
