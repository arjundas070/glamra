import { useSettings } from '../../context/SettingsContext';
import { generateWhatsAppUrl } from '../../utils/helpers';
import Button from '../common/Button';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  message?: string;
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'gold' | 'whatsapp' | 'cta';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function WhatsAppButton({
  message,
  children = 'Chat With Us',
  variant = 'whatsapp',
  size = 'md',
  className = '',
}: WhatsAppButtonProps) {
  const { settings } = useSettings();
  const url = generateWhatsAppUrl(settings.whatsappNumber, message);

  return (
    <Button
      href={url}
      external
      variant={variant}
      size={size}
      className={className}
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span>{children}</span>
    </Button>
  );
}
