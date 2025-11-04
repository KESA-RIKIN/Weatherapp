import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="flex items-center gap-3 bg-red-500/90 backdrop-blur-sm text-white px-6 py-4 rounded-2xl shadow-lg animate-fadeIn">
      <AlertCircle className="w-6 h-6 flex-shrink-0" />
      <span className="text-lg">{message}</span>
    </div>
  );
}
