import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import AdminLayout from '../components/admin/AdminLayout';

const HomePage = lazy(() => import('../pages/Home/HomePage'));
const AboutPage = lazy(() => import('../pages/About/AboutPage'));
const CollectionsPage = lazy(() => import('../pages/Collections/CollectionsPage'));
const CollectionDetailPage = lazy(() => import('../pages/Collections/CollectionDetailPage'));
const ProductPage = lazy(() => import('../pages/Product/ProductPage'));
const ContactPage = lazy(() => import('../pages/Contact/ContactPage'));
const AdminLoginPage = lazy(() => import('../pages/Admin/LoginPage'));
const AdminDashboardPage = lazy(() => import('../pages/Admin/DashboardPage'));
const AdminProductsPage = lazy(() => import('../pages/Admin/ProductsPage'));
const AdminCollectionsPage = lazy(() => import('../pages/Admin/CollectionsPage'));
const AdminReviewsPage = lazy(() => import('../pages/Admin/ReviewsPage'));
const AdminSettingsPage = lazy(() => import('../pages/Admin/SettingsPage'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'collections', element: <CollectionsPage /> },
      { path: 'collections/:slug', element: <CollectionDetailPage /> },
      { path: 'products/:slug', element: <ProductPage /> },
      { path: 'contact', element: <ContactPage /> },
    ],
  },
  {
    path: '/admin/login',
    element: <AdminLoginPage />,
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboardPage /> },
      { path: 'products', element: <AdminProductsPage /> },
      { path: 'collections', element: <AdminCollectionsPage /> },
      { path: 'reviews', element: <AdminReviewsPage /> },
      { path: 'settings', element: <AdminSettingsPage /> },
    ],
  },
]);
