import { lazy, Suspense, type ReactNode } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function LazyImage({ src, alt, className = '' }: LazyImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
    />
  );
}

export function LazyLoadWrapper({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<LoadingSpinner fullScreen />}>
      {children}
    </Suspense>
  );
}

export const lazyPage = (importFn: () => Promise<{ default: React.ComponentType }>) =>
  lazy(importFn);
