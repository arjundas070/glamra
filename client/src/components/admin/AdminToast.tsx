interface AdminToastProps {
  message: string;
  type?: 'success' | 'error';
  onClose?: () => void;
}

export default function AdminToast({ message, type = 'success' }: AdminToastProps) {
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-xl shadow-lg text-sm font-medium animate-in fade-in slide-in-from-bottom-4 ${
        type === 'success'
          ? 'bg-green-600 text-white'
          : 'bg-red-600 text-white'
      }`}
    >
      {message}
    </div>
  );
}
