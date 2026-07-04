import { useSettings } from '../../context/SettingsContext';
import { DEFAULT_LOGO } from '../../utils/branding';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = {
  sm: 'h-10',
  md: 'h-14',
  lg: 'h-32 md:h-40',
};

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  const { settings } = useSettings();
  const logoSrc = settings.logoUrl || DEFAULT_LOGO;
  const alt = settings.businessName;

  return (
    <img
      src={logoSrc}
      alt={alt}
      className={`${sizes[size]} w-auto object-contain ${className}`}
    />
  );
}
