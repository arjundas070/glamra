import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';

interface AdminActionButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'danger' | 'ghost';
  title?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const variants = {
  primary: 'p-2.5 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors',
  danger: 'p-2.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-colors',
  ghost: 'p-2.5 rounded-xl text-text-light hover:bg-gray-100 hover:text-text transition-colors',
};

export function AdminIconButton({
  onClick,
  children,
  variant = 'ghost',
  title,
  type = 'button',
  disabled,
}: AdminActionButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      title={title}
      disabled={disabled}
      className={`${variants[variant]} disabled:opacity-50`}
    >
      {children}
    </button>
  );
}

export function AdminViewSiteLink() {
  return (
    <Link
      to="/"
      target="_blank"
      className="flex items-center gap-2 px-4 py-2.5 mx-4 mb-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors text-sm"
    >
      <ExternalLink size={16} />
      View Website
    </Link>
  );
}
