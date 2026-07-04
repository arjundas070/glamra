import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  fullScreen?: boolean;
  size?: number;
}

export default function LoadingSpinner({ fullScreen = false, size = 40 }: LoadingSpinnerProps) {
  const spinner = (
    <Loader2
      className="animate-spin text-primary"
      size={size}
      aria-label="Loading"
    />
  );

  if (fullScreen) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        {spinner}
      </div>
    );
  }

  return spinner;
}
