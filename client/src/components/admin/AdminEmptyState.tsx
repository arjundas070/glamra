import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface AdminEmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
}

export default function AdminEmptyState({
  icon: Icon,
  title,
  description,
  action,
}: AdminEmptyStateProps) {
  return (
    <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-12 md:p-16 text-center">
      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
        <Icon className="w-7 h-7 text-primary" />
      </div>
      <h3 className="font-heading text-lg text-text mb-2">{title}</h3>
      <p className="text-text-light text-sm max-w-sm mx-auto mb-6">{description}</p>
      {action}
    </div>
  );
}
