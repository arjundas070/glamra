import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
import { Building2, Palette, Search } from 'lucide-react';
import api from '../../services/api';
import type { WebsiteSettings } from '../../types';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import AdminToast from '../../components/admin/AdminToast';
import { AdminField, AdminInput, AdminTextarea } from '../../components/admin/AdminFormField';
import ImageUpload from '../../components/admin/ImageUpload';

type SettingsTab = 'business' | 'branding' | 'seo';

const tabs: { key: SettingsTab; label: string; icon: typeof Building2 }[] = [
  { key: 'business', label: 'Business', icon: Building2 },
  { key: 'branding', label: 'Branding', icon: Palette },
  { key: 'seo', label: 'SEO', icon: Search },
];

export default function AdminSettingsPage() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<SettingsTab>('business');
  const [logoUrl, setLogoUrl] = useState('');
  const [heroBannerUrl, setHeroBannerUrl] = useState('');
  const [faviconUrl, setFaviconUrl] = useState('');
  const [toast, setToast] = useState('');

  const { data: settings, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: async () => {
      const { data } = await api.get<WebsiteSettings>('/settings');
      return data;
    },
  });

  const { register, handleSubmit, reset } = useForm<WebsiteSettings>();

  const updateMutation = useMutation({
    mutationFn: (data: Partial<WebsiteSettings>) => api.put('/settings', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
      setToast('Settings saved successfully');
      setTimeout(() => setToast(''), 3000);
    },
  });

  useEffect(() => {
    if (settings) {
      reset(settings);
      setLogoUrl(settings.logoUrl || '');
      setHeroBannerUrl(settings.heroBannerUrl || '');
      setFaviconUrl(settings.faviconUrl || '');
    }
  }, [settings, reset]);

  if (isLoading) return <LoadingSpinner fullScreen />;

  const onSubmit = (data: WebsiteSettings) => {
    updateMutation.mutate({
      ...data,
      logoUrl: logoUrl || null,
      heroBannerUrl: heroBannerUrl || null,
      faviconUrl: faviconUrl || null,
    });
  };

  return (
    <div className="max-w-3xl">
      {toast && <AdminToast message={toast} />}

      <AdminPageHeader
        title="Settings"
        description="Configure your business details, branding, and SEO for the public website."
      />

      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === tab.key
                ? 'bg-primary text-white'
                : 'bg-white border border-gray-200 text-text-light hover:border-primary/30'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {activeTab === 'business' && (
          <section className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-5">
            <h2 className="font-heading text-lg text-text mb-1">Business Information</h2>
            <p className="text-text-light text-sm mb-4">Contact details shown on the website and used for WhatsApp orders.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <AdminField label="Business Name">
                <AdminInput {...register('businessName')} placeholder="Glamra Jewellery" />
              </AdminField>
              <AdminField label="WhatsApp Number" hint="Country code without +, e.g. 974XXXXXXXX">
                <AdminInput {...register('whatsappNumber')} placeholder="974XXXXXXXX" />
              </AdminField>
              <AdminField label="Contact Email">
                <AdminInput {...register('contactEmail')} type="email" placeholder="hello@glamra.com" />
              </AdminField>
              <AdminField label="Instagram URL">
                <AdminInput {...register('instagramUrl')} placeholder="https://instagram.com/glamra" />
              </AdminField>
              <AdminField label="Business Location">
                <AdminInput {...register('businessLocation')} placeholder="Doha, Qatar" />
              </AdminField>
              <AdminField label="Business Hours">
                <AdminInput {...register('businessHours')} placeholder="Sun–Thu, 10am – 8pm" />
              </AdminField>
            </div>
          </section>
        )}

        {activeTab === 'branding' && (
          <section className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-heading text-lg text-text mb-1">Branding</h2>
            <p className="text-text-light text-sm mb-6">Upload or paste URLs for your logo, hero banner, and favicon.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ImageUpload value={logoUrl} onChange={setLogoUrl} label="Website Logo" folder="glamra/branding" />
              <ImageUpload value={heroBannerUrl} onChange={setHeroBannerUrl} label="Hero Banner" folder="glamra/branding" />
              <ImageUpload value={faviconUrl} onChange={setFaviconUrl} label="Favicon" folder="glamra/branding" />
            </div>
          </section>
        )}

        {activeTab === 'seo' && (
          <section className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-5">
            <h2 className="font-heading text-lg text-text mb-1">Search Engine Optimization</h2>
            <p className="text-text-light text-sm mb-4">How your site appears in Google and browser tabs.</p>
            <AdminField label="Website Title" hint="Shown in browser tab and search results">
              <AdminInput {...register('seoTitle')} placeholder="Glamra Jewellery | Premium Stainless Steel" />
            </AdminField>
            <AdminField label="Meta Description" hint="Short summary for search engines (150–160 characters)">
              <AdminTextarea
                {...register('seoDescription')}
                rows={3}
                placeholder="Discover elegant stainless steel jewellery in Qatar..."
              />
            </AdminField>
          </section>
        )}

        <div className="sticky bottom-0 bg-background/95 backdrop-blur-sm py-4 mt-6 border-t border-gray-100 -mx-4 px-4 md:-mx-8 md:px-8">
          <Button type="submit" loading={updateMutation.isPending}>
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
