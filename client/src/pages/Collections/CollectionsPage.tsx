import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';
import type { Collection } from '../../types';
import CollectionCard from '../../components/collection/CollectionCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import PageContainer, { PageHeader } from '../../components/layout/PageContainer';

export default function CollectionsPage() {
  const { data: collections, isLoading } = useQuery({
    queryKey: ['collections'],
    queryFn: async () => {
      const { data } = await api.get<Collection[]>('/collections');
      return data;
    },
  });

  return (
    <PageContainer>
      <PageHeader
        title="Our Collections"
        subtitle="Discover our exquisite range of premium stainless steel jewellery, crafted for the modern woman."
      />

      {isLoading ? (
        <LoadingSpinner fullScreen />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {collections?.map((col, i) => (
            <CollectionCard key={col.id} collection={col} index={i} />
          ))}
        </div>
      )}
    </PageContainer>
  );
}
