import { motion } from 'framer-motion';
import { LazyImage } from '../common/LazyImage';
import Button from '../common/Button';
import type { Collection } from '../../types';

interface CollectionCardProps {
  collection: Collection;
  index?: number;
}

export default function CollectionCard({ collection, index = 0 }: CollectionCardProps) {
  const image =
    collection.coverImage ||
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group"
    >
      <div className="relative rounded-2xl overflow-hidden luxury-shadow-lg aspect-[3/4]">
        <LazyImage
          src={image}
          alt={collection.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="font-heading text-2xl mb-3">{collection.name}</h3>
          <Button to={`/collections/${collection.slug}`} variant="secondary" size="sm" className="self-start">
            View Collection
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
