import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message?: string;
}

export default function ErrorMessage({
  message = 'Something went wrong. Please try again.',
}: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4 text-center px-4">
      <AlertCircle className="w-12 h-12 text-primary" />
      <p className="text-text-light text-lg">{message}</p>
    </div>
  );
}
