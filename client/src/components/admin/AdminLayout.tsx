import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Package, FolderOpen, Star, Settings, LogOut, Menu, X,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Logo from '../common/Logo';
import { AdminViewSiteLink } from './AdminActionButton';

const sidebarLinks = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, desc: 'Overview & stats' },
  { name: 'Products', path: '/admin/products', icon: Package, desc: 'Manage jewellery' },
  { name: 'Collections', path: '/admin/collections', icon: FolderOpen, desc: 'Categories' },
  { name: 'Reviews', path: '/admin/reviews', icon: Star, desc: 'Customer feedback' },
  { name: 'Settings', path: '/admin/settings', icon: Settings, desc: 'Site configuration' },
];

export default function AdminLayout() {
  const { isAuthenticated, isLoading, logout, user } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (isLoading) return <LoadingSpinner fullScreen />;

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const currentPage = sidebarLinks.find((l) =>
    l.path === '/admin'
      ? location.pathname === '/admin'
      : location.pathname.startsWith(l.path)
  );

  return (
    <div className="min-h-screen bg-[#f4f0f0]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="md:grid md:grid-cols-[288px_1fr] min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-72 h-screen bg-text text-white flex flex-col transition-transform duration-200 md:relative md:translate-x-0 md:z-auto ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          }`}
        >
          <div className="p-6 border-b border-white/10 shrink-0">
            <Logo size="sm" className="mb-3 brightness-110" />
            <p className="text-white/50 text-xs uppercase tracking-widest">Admin Panel</p>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {sidebarLinks.map((link) => {
              const isActive =
                link.path === '/admin'
                  ? location.pathname === '/admin'
                  : location.pathname.startsWith(link.path);

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-md'
                      : 'text-white/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <link.icon size={20} className="shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{link.name}</p>
                    <p className={`text-xs ${isActive ? 'text-white/70' : 'text-white/40'}`}>
                      {link.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/10 space-y-1 shrink-0">
            <AdminViewSiteLink />
            <div className="px-4 py-2 text-xs text-white/40 truncate">{user?.email}</div>
            <button
              onClick={logout}
              className="flex items-center gap-3 px-4 py-3 w-full text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-colors text-sm"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </aside>

        <div className="min-w-0 flex flex-col min-h-screen w-full">
          <header className="bg-white border-b border-gray-100 px-5 md:px-8 py-4 flex items-center gap-4 sticky top-0 z-20">
            <button
              className="md:hidden p-2 hover:bg-gray-100 rounded-xl"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle menu"
            >
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <div>
              <h1 className="font-heading text-lg md:text-xl text-text">
                {currentPage?.name || 'Admin'}
              </h1>
              {currentPage?.desc && (
                <p className="text-text-light text-xs hidden sm:block">{currentPage.desc}</p>
              )}
            </div>
          </header>

          <main className="flex-1 p-5 md:p-8 max-w-6xl w-full">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
