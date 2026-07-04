import type { ReactNode } from 'react';

interface AdminPageHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  count?: number;
  countLabel?: string;
}

export default function AdminPageHeader({
  title,
  description,
  action,
  count,
  countLabel = 'items',
}: AdminPageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div>
        <h1 className="font-heading text-2xl md:text-3xl text-text">{title}</h1>
        {description && (
          <p className="text-text-light text-sm md:text-base mt-1.5 max-w-xl">{description}</p>
        )}
        {count !== undefined && (
          <p className="text-xs text-text-light mt-2 uppercase tracking-wider">
            {count} {countLabel}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
