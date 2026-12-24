import { X } from 'lucide-react';
import type { ReactNode } from 'react';

interface BottomSheetProps {
  open: boolean;
  title: string;
  onClose: () => void;
  footer?: ReactNode;
  children: ReactNode;
}

export function BottomSheet({ open, title, onClose, footer, children }: BottomSheetProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end md:items-center md:justify-center animate-fade-in">
      <div
        className="absolute inset-0 bg-navy-brand/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative w-full md:max-w-lg max-h-[86vh] bg-white rounded-t-3xl md:rounded-2xl shadow-[var(--shadow-sheet)] flex flex-col animate-sheet-up"
      >
        <div className="md:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-slate-300" />
        </div>
        <div className="px-5 py-3 flex items-center justify-between border-b border-line">
          <h2 className="text-base font-bold text-navy-brand">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-navy-brand hover:bg-canvas cursor-pointer -mr-2"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>

        {footer && (
          <div className="px-5 py-4 border-t border-line bg-white">{footer}</div>
        )}
      </div>
    </div>
  );
}
