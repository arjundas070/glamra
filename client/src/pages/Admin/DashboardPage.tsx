import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Package, FolderOpen, Star, TrendingUp, Plus, ArrowRight } from 'lucide-react';
import api from '../../services/api';
import type { DashboardStats } from '../../types';
import { formatPrice } from '../../utils/helpers';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import Button from '../../components/common/Button';

export default function AdminDashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const { data } = await api.get<DashboardStats>('/dashboard');
      return data;
    },
  });

  if (isLoading) return <LoadingSpinner fullScreen />;

  const statCards = [
    { label: 'Products', value: stats?.totalProducts || 0, icon: Package, color: 'bg-primary/10 text-primary' },
    { label: 'Collections', value: stats?.totalCollections || 0, icon: FolderOpen, color: 'bg-amber-100 text-amber-700' },
    { label: 'Featured', value: stats?.featuredProducts || 0, icon: TrendingUp, color: 'bg-green-100 text-green-700' },
    { label: 'Reviews', value: stats?.totalReviews || 0, icon: Star, color: 'bg-purple-100 text-purple-700' },
  ];

  const quickActions = [
    { label: 'Add Product', to: '/admin/products', icon: Plus },
    { label: 'Manage Collections', to: '/admin/collections', icon: FolderOpen },
    { label: 'Site Settings', to: '/admin/settings', icon: ArrowRight },
  ];

  return (
    <div>
      <AdminPageHeader
        title="Welcome back"
        description="Here's an overview of your Glamra store. Use the quick actions below to manage content."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        {statCards.map((card) => (
          <div key={card.label} className="bg-white rounded-2xl p-5 md:p-6 border border-gray-100 shadow-sm">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${card.color}`}>
              <card.icon size={22} />
            </div>
            <p className="text-2xl md:text-3xl font-bold text-text">{card.value}</p>
            <p className="text-text-light text-sm mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {quickActions.map((action) => (
          <Link
            key={action.to}
            to={action.to}
            className="flex items-center justify-between bg-white rounded-2xl p-5 border border-gray-100 hover:border-primary/30 hover:shadow-md transition-all group"
          >
            <span className="font-medium text-text text-sm">{action.label}</span>
            <action.icon size={18} className="text-primary opacity-60 group-hover:opacity-100" />
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-heading text-lg text-text">Recent Products</h2>
          <Button to="/admin/products" size="sm" variant="outline">
            View All
          </Button>
        </div>

        {stats?.recentProducts && stats.recentProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-text-light bg-gray-50/80">
                  <th className="px-6 py-3.5 font-medium">Product</th>
                  <th className="px-6 py-3.5 font-medium hidden sm:table-cell">Category</th>
                  <th className="px-6 py-3.5 font-medium">Price</th>
                  <th className="px-6 py-3.5 font-medium hidden md:table-cell">Featured</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentProducts.map((product) => (
                  <tr key={product.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                    <td className="px-6 py-4 font-medium text-text">{product.name}</td>
                    <td className="px-6 py-4 text-text-light hidden sm:table-cell">
                      {product.category?.name}
                    </td>
                    <td className="px-6 py-4 text-primary font-medium">{formatPrice(product.price)}</td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      {product.featured ? (
                        <span className="px-2.5 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                          Featured
                        </span>
                      ) : (
                        <span className="text-text-light">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-12 text-center">
            <p className="text-text-light mb-4">No products yet</p>
            <Button to="/admin/products" size="sm">
              <Plus size={16} /> Add Your First Product
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
