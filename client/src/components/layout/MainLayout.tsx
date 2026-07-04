import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useSettings } from '../../context/SettingsContext';
import { useEffect } from 'react';

export default function MainLayout() {
  const { settings } = useSettings();

  useEffect(() => {
    if (settings) {
      document.title = settings.seoTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', settings.seoDescription);
      }
      if (settings.faviconUrl) {
        const link = document.querySelector("link[rel='icon']") as HTMLLinkElement;
        if (link) link.href = settings.faviconUrl;
      }
    }
  }, [settings]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <div className="footer-spacer" aria-hidden="true" />
      <Footer />
    </div>
  );
}
