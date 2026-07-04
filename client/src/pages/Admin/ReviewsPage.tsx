import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, Star, Check, XCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import type { Review, Product, ReviewFormData } from '../../types';
import { formatDate } from '../../utils/helpers';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import StarRating from '../../components/common/StarRating';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import AdminModal from '../../components/admin/AdminModal';
import AdminEmptyState from '../../components/admin/AdminEmptyState';
import AdminToast from '../../components/admin/AdminToast';
import { AdminIconButton } from '../../components/admin/AdminActionButton';
import { AdminField, AdminInput, AdminTextarea, AdminSelect, AdminCheckbox } from '../../components/admin/AdminFormField';

export default function AdminReviewsPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Review | null>(null);
  const [filter, setFilter] = useState<'all' | 'approved' | 'pending'>('all');
  const [toast, setToast] = useState('');

  const { register, handleSubmit, reset, setValue } = useForm<ReviewFormData>();

  const { data: reviews, isLoading } = useQuery({
    queryKey: ['adminReviews'],
    queryFn: async () => {
      const { data } = await api.get<Review[]>('/reviews');
      return data;
    },
  });

  const { data: products } = useQuery({
    queryKey: ['adminProducts'],
    queryFn: async () => {
      const { data } = await api.get<Product[]>('/products');
      return data;
    },
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const createMutation = useMutation({
    mutationFn: (data: ReviewFormData) => api.post('/reviews', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminReviews'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      closeModal();
      showToast('Review added successfully');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ReviewFormData> }) =>
      api.put(`/reviews/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminReviews'] });
      showToast('Review updated');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/reviews/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminReviews'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      showToast('Review deleted');
    },
  });

  const closeModal = () => {
    setModalOpen(false);
    setEditing(null);
    reset();
  };

  const openCreate = () => {
    closeModal();
    setModalOpen(true);
  };

  const openEdit = (review: Review) => {
    setEditing(review);
    setValue('productId', review.productId);
    setValue('customerName', review.customerName);
    setValue('rating', review.rating);
    setValue('review', review.review);
    setValue('approved', review.approved);
    setModalOpen(true);
  };

  const onSubmit = (data: ReviewFormData) => {
    const payload = { ...data, rating: Number(data.rating) };
    if (editing) {
      updateMutation.mutate({ id: editing.id, data: payload });
      closeModal();
    } else {
      createMutation.mutate(payload);
    }
  };

  const toggleApproval = (review: Review) => {
    updateMutation.mutate({
      id: review.id,
      data: { approved: !review.approved },
    });
    showToast(review.approved ? 'Review unapproved' : 'Review approved');
  };

  const filtered = reviews?.filter((r) => {
    if (filter === 'approved') return r.approved;
    if (filter === 'pending') return !r.approved;
    return true;
  });

  const pendingCount = reviews?.filter((r) => !r.approved).length || 0;

  if (isLoading) return <LoadingSpinner fullScreen />;

  const filterTabs = [
    { key: 'all' as const, label: 'All', count: reviews?.length || 0 },
    { key: 'approved' as const, label: 'Approved', count: (reviews?.length || 0) - pendingCount },
    { key: 'pending' as const, label: 'Pending', count: pendingCount },
  ];

  return (
    <div>
      {toast && <AdminToast message={toast} />}

      <AdminPageHeader
        title="Reviews"
        description="Manage customer testimonials shown on your website."
        count={reviews?.length}
        countLabel="reviews"
        action={
          <Button onClick={openCreate} size="sm">
            <Plus size={18} /> Add Review
          </Button>
        }
      />

      {reviews && reviews.length > 0 && (
        <div className="flex gap-2 mb-6">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                filter === tab.key
                  ? 'bg-primary text-white'
                  : 'bg-white border border-gray-200 text-text-light hover:border-primary/30'
              }`}
            >
              {tab.label}
              <span className="ml-1.5 opacity-70">({tab.count})</span>
            </button>
          ))}
        </div>
      )}

      {!reviews?.length ? (
        <AdminEmptyState
          icon={Star}
          title="No reviews yet"
          description="Add customer testimonials to build trust on your homepage."
          action={
            <Button onClick={openCreate}>
              <Plus size={18} /> Add Review
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {filtered?.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-5 md:p-6 border border-gray-100 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <StarRating rating={review.rating} />
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        review.approved
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {review.approved ? 'Approved' : 'Pending'}
                    </span>
                  </div>
                  <p className="text-text italic leading-relaxed">&ldquo;{review.review}&rdquo;</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="font-medium text-text">{review.customerName}</span>
                    <span className="text-text-light">·</span>
                    <span className="text-text-light">{review.product?.name}</span>
                    <span className="text-text-light">·</span>
                    <span className="text-text-light">{formatDate(review.createdAt)}</span>
                  </div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <AdminIconButton
                    onClick={() => toggleApproval(review)}
                    title={review.approved ? 'Unapprove' : 'Approve'}
                    variant={review.approved ? 'primary' : 'ghost'}
                  >
                    {review.approved ? <Check size={16} /> : <XCircle size={16} />}
                  </AdminIconButton>
                  <AdminIconButton onClick={() => openEdit(review)} title="Edit" variant="primary">
                    <Pencil size={16} />
                  </AdminIconButton>
                  <AdminIconButton
                    onClick={() => {
                      if (confirm('Delete this review?')) deleteMutation.mutate(review.id);
                    }}
                    title="Delete"
                    variant="danger"
                  >
                    <Trash2 size={16} />
                  </AdminIconButton>
                </div>
              </div>
            </div>
          ))}
          {filtered?.length === 0 && (
            <p className="text-center text-text-light py-8 text-sm">No {filter} reviews</p>
          )}
        </div>
      )}

      <AdminModal
        open={modalOpen}
        onClose={closeModal}
        title={editing ? 'Edit Review' : 'Add Review'}
        subtitle={editing ? `Editing review by ${editing.customerName}` : 'Add a customer testimonial'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <AdminField label="Product" required>
            <AdminSelect {...register('productId', { required: true })}>
              <option value="">Select a product</option>
              {products?.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </AdminSelect>
          </AdminField>
          <AdminField label="Customer Name" required>
            <AdminInput {...register('customerName', { required: true })} placeholder="Customer name" />
          </AdminField>
          <AdminField label="Rating" required>
            <AdminSelect {...register('rating', { required: true })}>
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>{r} Star{r > 1 ? 's' : ''}</option>
              ))}
            </AdminSelect>
          </AdminField>
          <AdminField label="Review Text" required>
            <AdminTextarea
              {...register('review', { required: true })}
              rows={4}
              placeholder="What did the customer say?"
            />
          </AdminField>
          <AdminCheckbox
            id="approved"
            label="Show on website"
            hint="Approved reviews appear on the homepage"
            {...register('approved')}
          />

          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <Button type="submit" loading={createMutation.isPending || updateMutation.isPending}>
              {editing ? 'Save Changes' : 'Add Review'}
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
