import { useForm } from 'react-hook-form';
import { MapPin, Clock, Mail, MessageCircle, Send } from 'lucide-react';
import InstagramIcon from '../../components/common/InstagramIcon';
import { useSettings } from '../../context/SettingsContext';
import { generateWhatsAppUrl, generateContactMessage } from '../../utils/helpers';
import FadeIn from '../../components/common/FadeIn';
import Button from '../../components/common/Button';
import PageContainer, { PageHeader } from '../../components/layout/PageContainer';

interface ContactFormData {
  name: string;
  phone: string;
  message: string;
}

const inputClass =
  'w-full px-5 py-4 rounded-2xl border border-primary/10 bg-background text-text placeholder:text-text-light/60 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200';

const labelClass = 'block text-sm font-medium text-text mb-2.5';

export default function ContactPage() {
  const { settings } = useSettings();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    if (!settings?.whatsappNumber) return;

    const message = generateContactMessage(data.name, data.phone, data.message);
    const url = generateWhatsAppUrl(settings.whatsappNumber, message);
    window.open(url, '_blank');
  };

  const contactItems = [
    settings?.whatsappNumber && {
      icon: MessageCircle,
      iconBg: 'bg-[#25D366]/10',
      iconColor: 'text-[#25D366]',
      label: 'WhatsApp',
      value: `+${settings.whatsappNumber}`,
      href: generateWhatsAppUrl(settings.whatsappNumber),
    },
    settings?.instagramUrl && {
      icon: InstagramIcon,
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
      label: 'Instagram',
      value: '@glamra',
      href: settings.instagramUrl,
      isCustomIcon: true,
    },
    settings?.contactEmail && {
      icon: Mail,
      iconBg: 'bg-accent-gold/10',
      iconColor: 'text-accent-gold',
      label: 'Email',
      value: settings.contactEmail,
    },
    settings?.businessLocation && {
      icon: MapPin,
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
      label: 'Location',
      value: settings.businessLocation,
    },
    settings?.businessHours && {
      icon: Clock,
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
      label: 'Business Hours',
      value: settings.businessHours,
    },
  ].filter(Boolean) as Array<{
    icon: React.ComponentType<{ className?: string; size?: number }>;
    iconBg: string;
    iconColor: string;
    label: string;
    value: string;
    href?: string;
    isCustomIcon?: boolean;
  }>;

  return (
    <PageContainer>
      <PageHeader
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out via WhatsApp or send us a message using the form below."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
        {/* Contact Info */}
        <FadeIn className="lg:col-span-2">
          <div className="space-y-5">
            <h2 className="font-heading text-2xl text-text mb-6">Get In Touch</h2>
            {contactItems.map((item) => {
              const content = (
                <>
                  <div className={`w-14 h-14 rounded-2xl ${item.iconBg} flex items-center justify-center shrink-0`}>
                    <item.icon className={`w-6 h-6 ${item.iconColor}`} size={24} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-text mb-0.5">{item.label}</p>
                    <p className="text-text-light text-sm leading-relaxed break-words">{item.value}</p>
                  </div>
                </>
              );

              if (item.href) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-5 bg-card rounded-2xl p-6 luxury-shadow hover:luxury-shadow-lg transition-all duration-300 group"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-5 bg-card rounded-2xl p-6 luxury-shadow"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* Contact Form */}
        <FadeIn delay={0.15} className="lg:col-span-3">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-card rounded-3xl p-8 md:p-12 luxury-shadow-lg border border-primary/5"
          >
            <div className="mb-10">
              <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent-gold rounded-full mb-6" />
              <h2 className="font-heading text-2xl md:text-3xl text-text mb-3">Send a Message</h2>
              <p className="text-text-light text-sm leading-relaxed">
                Fill in your details and we&apos;ll open WhatsApp with your message ready to send.
              </p>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Full Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="name"
                    {...register('name', { required: 'Name is required' })}
                    className={inputClass}
                    placeholder="e.g. Fatima Al-Thani"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-2">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone Number <span className="text-primary">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register('phone', { required: 'Phone is required' })}
                    className={inputClass}
                    placeholder="e.g. +974 1234 5678"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-2">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  Your Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="message"
                  {...register('message', { required: 'Message is required' })}
                  rows={5}
                  className={`${inputClass} resize-none min-h-[140px]`}
                  placeholder="Tell us what you're looking for — a specific piece, gift ideas, or any questions..."
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-2">{errors.message.message}</p>
                )}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-primary/10">
              <Button
                type="submit"
                variant="whatsapp"
                size="lg"
                loading={isSubmitting}
                className="min-w-[220px]"
              >
                <Send className="w-5 h-5" />
                Send via WhatsApp
              </Button>
              <p className="text-text-light text-xs mt-4 leading-relaxed">
                You&apos;ll be redirected to WhatsApp to send your message directly to our team.
              </p>
            </div>
          </form>
        </FadeIn>
      </div>
    </PageContainer>
  );
}
