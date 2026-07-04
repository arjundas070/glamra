import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, FolderOpen } from 'lucide-react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import type { Collection, CollectionFormData } from '../../types';
import { slugify } from '../../utils/helpers';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import AdminModal from '../../components/admin/AdminModal';
import AdminEmptyState from '../../components/admin/AdminEmptyState';
import AdminToast from '../../components/admin/AdminToast';
import { AdminIconButton } from '../../components/admin/AdminActionButton';
import { AdminField, AdminInput } from '../../components/admin/AdminFormField';
import ImageUpload from '../../components/admin/ImageUpload';

export default function AdminCollectionsPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Collection | null>(null);
  const [coverImage, setCoverImage] = useState('');
  const [toast, setToast] = useState('');

  const { register, handleSubmit, reset, setValue, watch } = useForm<CollectionFormData>();

  const { data: collections, isLoading } = useQuery({
    queryKey: ['collections'],
    queryFn: async () => {
      const { data } = await api.get<Collection[]>('/collections');
      return data;
    },
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const createMutation = useMutation({
    mutationFn: (data: CollectionFormData) => api.post('/collections', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      closeModal();
      showToast('Collection created successfully');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CollectionFormData }) =>
      api.put(`/collections/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
      closeModal();
      showToast('Collection updated successfully');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/collections/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      showToast('Collection deleted');
    },
  });

  const closeModal = () => {
    setModalOpen(false);
    setEditing(null);
    reset();
    setCoverImage('');
  };

  const openCreate = () => {
    closeModal();
    setModalOpen(true);
  };

  const openEdit = (col: Collection) => {
    setEditing(col);
    setValue('name', col.name);
    setValue('slug', col.slug);
    setCoverImage(col.coverImage || '');
    setModalOpen(true);
  };

  const onSubmit = (data: CollectionFormData) => {
    const payload = { ...data, coverImage };
    if (editing) {
      updateMutation.mutate({ id: editing.id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const nameValue = watch('name');

  useEffect(() => {
    if (nameValue && !editing) {
      setValue('slug', slugify(nameValue));
    }
  }, [nameValue, editing, setValue]);

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <div>
      {toast && <AdminToast message={toast} />}

      <AdminPageHeader
        title="Collections"
        description="Organize your jewellery into themed collections for the storefront."
        count={collections?.length}
        countLabel="collections"
        action={
          <Button onClick={openCreate} size="sm">
            <Plus size={18} /> Add Collection
          </Button>
        }
      />

      {!collections?.length ? (
        <AdminEmptyState
          icon={FolderOpen}
          title="No collections yet"
          description="Create your first collection to group products on the website."
          action={
            <Button onClick={openCreate}>
              <Plus size={18} /> Add Collection
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {collections.map((col) => (
            <div
              key={col.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="relative h-44 bg-gray-50">
                {col.coverImage ? (
                  <img src={col.coverImage} alt={col.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FolderOpen size={32} className="text-text-light/40" />
                  </div>
                )}
                <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <AdminIconButton onClick={() => openEdit(col)} title="Edit" variant="primary">
                    <Pencil size={16} />
                  </AdminIconButton>
                  <AdminIconButton
                    onClick={() => {
                      if (confirm(`Delete "${col.name}" and all its products? This cannot be undone.`)) {
                        deleteMutation.mutate(col.id);
                      }
                    }}
                    title="Delete"
                    variant="danger"
                  >
                    <Trash2 size={16} />
                  </AdminIconButton>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg text-text">{col.name}</h3>
                <p className="text-text-light text-sm mt-1">
                  {col._count?.products || 0} product{(col._count?.products || 0) !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <AdminModal
        open={modalOpen}
        onClose={closeModal}
        title={editing ? 'Edit Collection' : 'Add Collection'}
        subtitle={editing ? `Editing ${editing.name}` : 'Create a new product collection'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <AdminField label="Collection Name" required>
            <AdminInput {...register('name', { required: true })} placeholder="e.g. Rings & Bands" />
          </AdminField>
          <AdminField label="URL Slug" required hint="Auto-generated from name">
            <AdminInput {...register('slug', { required: true })} placeholder="rings-and-bands" />
          </AdminField>
          <ImageUpload value={coverImage} onChange={setCoverImage} label="Cover Image" folder="glamra/collections" />

          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <Button type="submit" loading={createMutation.isPending || updateMutation.isPending}>
              {editing ? 'Save Changes' : 'Create Collection'}
            </Button>
            <Button type="button" variant="outline" onClick={closeModal}>
              Cancel
            </Button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
