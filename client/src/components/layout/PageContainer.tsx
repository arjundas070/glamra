import type { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
  narrow?: boolean;
  className?: string;
}

export default function PageContainer({
  children,
  narrow = false,
  className = '',
}: PageContainerProps) {
  return (
    <div className={`pt-28 pb-20 md:pb-28 lg:pb-32 px-5 sm:px-8 lg:px-10 ${className}`}>
      <div className={`mx-auto w-full ${narrow ? 'max-w-3xl' : 'max-w-7xl'}`}>
        {children}
      </div>
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="text-center mb-14 md:mb-20 px-2">
      <h1 className="font-heading text-4xl md:text-5xl text-text mb-6">{title}</h1>
      {subtitle && (
        <p className="text-text-light text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
