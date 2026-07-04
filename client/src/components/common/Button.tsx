import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'gold' | 'whatsapp' | 'cta';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  external?: boolean;
  fullWidth?: boolean;
}

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark shadow-md hover:shadow-lg',
  secondary: 'bg-white text-text hover:bg-background luxury-shadow border border-white/80',
  outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white bg-transparent',
  gold: 'bg-accent-gold text-white hover:opacity-90 shadow-md',
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#20BD5A] shadow-md',
  cta: 'bg-white text-text hover:bg-white/95 shadow-lg hover:shadow-xl border border-white/30',
};

const sizes = {
  sm: 'px-5 py-2.5 text-sm min-h-[40px]',
  md: 'px-7 py-3 text-base min-h-[48px]',
  lg: 'px-9 py-4 text-base md:text-lg min-h-[52px]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  onClick,
  type = 'button',
  disabled = false,
  loading = false,
  className = '',
  external = false,
  fullWidth = false,
}: ButtonProps) {
  const classes = [
    'inline-flex items-center justify-center gap-2.5',
    'font-medium leading-none rounded-full',
    'transition-all duration-300 cursor-pointer select-none',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'flex-nowrap shrink-0 no-underline',
    variants[variant],
    sizes[size],
    fullWidth ? 'w-full' : 'w-auto max-w-full',
    className,
  ].join(' ');

  const content = (
    <span className="inline-flex items-center justify-center gap-2.5 flex-nowrap">
      {loading && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
      {children}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {content}
    </button>
  );
}
