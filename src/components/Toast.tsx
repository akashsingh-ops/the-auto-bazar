import { Check, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
  actionLabel?: string;
  onAction?: () => void;
}

export function Toast({ message, onDismiss, actionLabel, onAction }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-4 right-4 md:left-auto md:right-6 bottom-20 md:bottom-6 z-50 md:max-w-sm animate-fade-in"
    >
      <div className="bg-navy-brand text-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
        <Check className="w-4 h-4 text-teal-brand shrink-0" strokeWidth={2.5} />
        <span className="text-sm font-medium flex-1 min-w-0 truncate">{message}</span>
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="text-xs font-bold text-[#6CE2EE] hover:text-white whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            {actionLabel}
          </button>
        )}
        <button
          type="button"
          onClick={onDismiss}
          className="text-slate-300 hover:text-white shrink-0 cursor-pointer p-1"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
