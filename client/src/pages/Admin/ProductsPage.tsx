import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, Search, Package } from 'lucide-react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import type { Product, Collection, ProductFormData } from '../../types';
import { slugify, formatPrice } from '../../utils/helpers';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import AdminModal from '../../components/admin/AdminModal';
import AdminEmptyState from '../../components/admin/AdminEmptyState';
import AdminToast from '../../components/admin/AdminToast';
import { AdminIconButton } from '../../components/admin/AdminActionButton';
import { AdminField, AdminInput, AdminTextarea, AdminSelect, AdminCheckbox } from '../../components/admin/AdminFormField';
import { MultiImageUpload } from '../../components/admin/ImageUpload';

export default function AdminProductsPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [colorsInput, setColorsInput] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState('');

  const { register, handleSubmit, reset, setValue, watch } = useForm<ProductFormData>();

  const { data: products, isLoading } = useQuery({
    queryKey: ['adminProducts'],
    queryFn: async () => {
      const { data } = await api.get<Product[]>('/products');
      return data;
    },
  });

  const { data: collections } = useQuery({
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
    mutationFn: (data: ProductFormData) => api.post('/products', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      closeModal();
      showToast('Product created successfully');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: ProductFormData }) =>
      api.put(`/products/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
      closeModal();
      showToast('Product updated successfully');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/products/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      showToast('Product deleted');
    },
  });

  const closeModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
    reset();
    setColorsInput('');
    setImages([]);
  };

  const openCreate = () => {
    closeModal();
    setModalOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setValue('name', product.name);
    setValue('slug', product.slug);
    setValue('categoryId', product.categoryId);
    setValue('price', product.price);
    setValue('description', product.description);
    setValue('material', product.material);
    setValue('featured', product.featured);
    setValue('displayOrder', product.displayOrder);
    setColorsInput(product.colors.join(', '));
    setImages(product.images);
    setModalOpen(true);
  };

  const onSubmit = (data: ProductFormData) => {
    const payload = {
      ...data,
      price: Number(data.price),
      colors: colorsInput.split(',').map((c) => c.trim()).filter(Boolean),
      images,
      displayOrder: Number(data.displayOrder) || 0,
    };

    if (editingProduct) {
      updateMutation.mutate({ id: editingProduct.id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const nameValue = watch('name');

  useEffect(() => {
    if (nameValue && !editingProduct) {
      setValue('slug', slugify(nameValue));
    }
  }, [nameValue, editingProduct, setValue]);

  const filtered = products?.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <div>
      {toast && <AdminToast message={toast} />}

      <AdminPageHeader
        title="Products"
        description="Add, edit, and organize your jewellery catalogue."
        count={products?.length}
        countLabel="products"
        action={
          <Button onClick={openCreate} size="sm">
            <Plus size={18} /> Add Product
          </Button>
        }
      />

      {products && products.length > 0 && (
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-light" />
          <input
            type="text"
            placeholder="Search products by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none"
          />
        </div>
      )}

      {!products?.length ? (
        <AdminEmptyState
          icon={Package}
          title="No products yet"
          description="Start building your catalogue by adding your first jewellery piece."
          action={
            <Button onClick={openCreate}>
              <Plus size={18} /> Add Product
            </Button>
          }
        />
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-text-light bg-gray-50/80">
                  <th className="px-5 py-3.5 font-medium">Product</th>
                  <th className="px-5 py-3.5 font-medium hidden md:table-cell">Category</th>
                  <th className="px-5 py-3.5 font-medium">Price</th>
                  <th className="px-5 py-3.5 font-medium hidden sm:table-cell">Status</th>
                  <th className="px-5 py-3.5 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered?.map((product) => (
                  <tr key={product.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {product.images[0] ? (
                          <img
                            src={product.images[0]}
                            alt=""
                            className="w-11 h-11 rounded-xl object-cover border border-gray-100"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center">
                            <Package size={18} className="text-text-light" />
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-text">{product.name}</p>
                          <p className="text-xs text-text-light md:hidden">{product.category?.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-text-light hidden md:table-cell">
                      {product.category?.name}
                    </td>
                    <td className="px-5 py-4 font-medium text-primary">{formatPrice(product.price)}</td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      {product.featured ? (
                        <span className="px-2.5 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                          Featured
                        </span>
                      ) : (
                        <span className="text-text-light text-xs">Standard</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-1 justify-end">
                        <AdminIconButton onClick={() => openEdit(product)} title="Edit" variant="primary">
                          <Pencil size={16} />
                        </AdminIconButton>
                        <AdminIconButton
                          onClick={() => {
                            if (confirm(`Delete "${product.name}"? This cannot be undone.`)) {
                              deleteMutation.mutate(product.id);
                            }
                          }}
                          title="Delete"
                          variant="danger"
                        >
                          <Trash2 size={16} />
                        </AdminIconButton>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered?.length === 0 && search && (
            <p className="text-center text-text-light py-8 text-sm">No products match &ldquo;{search}&rdquo;</p>
          )}
        </div>
      )}

      <AdminModal
        open={modalOpen}
        onClose={closeModal}
        wide
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
        subtitle={editingProduct ? `Editing ${editingProduct.name}` : 'Fill in the details below'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminField label="Product Name" required>
              <AdminInput {...register('name', { required: true })} placeholder="e.g. Rose Gold Eternity Ring" />
            </AdminField>
            <AdminField label="URL Slug" required hint="Auto-generated from name">
              <AdminInput {...register('slug', { required: true })} placeholder="rose-gold-eternity-ring" />
            </AdminField>
            <AdminField label="Collection" required>
              <AdminSelect {...register('categoryId', { required: true })}>
                <option value="">Choose a collection</option>
                {collections?.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </AdminSelect>
            </AdminField>
            <AdminField label="Price (QAR)" required>
              <AdminInput type="number" step="1" {...register('price', { required: true })} placeholder="89" />
            </AdminField>
          </div>

          <AdminField label="Description">
            <AdminTextarea {...register('description')} rows={4} placeholder="Describe the product..." />
          </AdminField>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminField label="Material" hint="Default: Premium Stainless Steel">
              <AdminInput {...register('material')} defaultValue="Premium Stainless Steel" />
            </AdminField>
            <AdminField label="Colors" hint="Separate with commas">
              <AdminInput
                value={colorsInput}
                onChange={(e) => setColorsInput(e.target.value)}
                placeholder="Gold, Silver, Rose Gold"
              />
            </AdminField>
            <AdminField label="Display Order" hint="Lower numbers appear first">
              <AdminInput type="number" {...register('displayOrder')} defaultValue={0} />
            </AdminField>
          </div>

          <AdminCheckbox
            id="featured"
            label="Featured Product"
            hint="Show on the homepage featured section"
            {...register('featured')}
          />

          <MultiImageUpload value={images} onChange={setImages} />

          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <Button type="submit" loading={createMutation.isPending || updateMutation.isPending}>
              {editingProduct ? 'Save Changes' : 'Create Product'}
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
