import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';
import type { Collection, Product } from '../../types';
import ProductCard from '../../components/product/ProductCard';
import ProductFilters from '../../components/product/ProductFilters';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import PageContainer, { PageHeader } from '../../components/layout/PageContainer';

export default function CollectionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('displayOrder');
  const [selectedColor, setSelectedColor] = useState('');
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const { data: collection, isLoading, error } = useQuery({
    queryKey: ['collection', slug],
    queryFn: async () => {
      const { data } = await api.get<Collection>(`/collections/${slug}`);
      return data;
    },
    enabled: !!slug,
  });

  const { data: allColors } = useQuery({
    queryKey: ['productColors'],
    queryFn: async () => {
      const { data } = await api.get<string[]>('/products/colors');
      return data;
    },
  });

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (error || !collection) return <ErrorMessage message="Collection not found" />;

  let products = collection.products || [];

  if (search) {
    products = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (selectedColor) {
    products = products.filter((p) => p.colors.includes(selectedColor));
  }

  if (featuredOnly) {
    products = products.filter((p) => p.featured);
  }

  products = [...products].sort((a: Product, b: Product) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'name') return a.name.localeCompare(b.name);
    if (sort === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return a.displayOrder - b.displayOrder;
  });

  return (
    <PageContainer>
      <PageHeader
        title={collection.name}
        subtitle={`${products.length} product${products.length !== 1 ? 's' : ''} in this collection`}
      />

      <div className="mb-10">
        <ProductFilters
          search={search}
          onSearchChange={setSearch}
          sort={sort}
          onSortChange={setSort}
          colors={allColors || []}
          selectedColor={selectedColor}
          onColorChange={setSelectedColor}
          featuredOnly={featuredOnly}
          onFeaturedChange={setFeaturedOnly}
        />
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-text-light text-lg">No products found matching your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </PageContainer>
  );
}
