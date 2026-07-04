import { Link } from 'react-router-dom';
import { MapPin, MessageCircle } from 'lucide-react';
import InstagramIcon from '../common/InstagramIcon';
import Logo from '../common/Logo';
import { useSettings } from '../../context/SettingsContext';
import { generateWhatsAppUrl } from '../../utils/helpers';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Collections', path: '/collections' },
  { name: 'Contact', path: '/contact' },
];

export default function Footer() {
  const { settings } = useSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-text text-white/90 pt-16 md:pt-20 pb-10 -mt-px">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <Logo className="mb-4 brightness-110" size="md" />
            <p className="text-white/70 text-sm leading-relaxed mt-4">
              Premium stainless steel jewellery designed for everyday luxury.
              Based in Qatar.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-4 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/70 hover:text-accent-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-4 text-white">Connect With Us</h4>
            <div className="space-y-4">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 hover:text-accent-gold transition-colors text-sm group"
              >
                <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/15 transition-colors">
                  <InstagramIcon size={16} />
                </span>
                Instagram
              </a>
              <a
                href={generateWhatsAppUrl(settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 hover:text-accent-gold transition-colors text-sm group"
              >
                <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/15 transition-colors">
                  <MessageCircle size={16} />
                </span>
                WhatsApp
              </a>
              <p className="flex items-center gap-3 text-white/70 text-sm">
                <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin size={16} />
                </span>
                {settings.businessLocation}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/50 text-sm">
            &copy; {year} {settings.businessName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
