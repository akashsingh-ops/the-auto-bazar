import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  disabled?: boolean;
  onChange: (next: number) => void;
}

export function QuantityStepper({
  value,
  min = 1,
  max = 20,
  disabled = false,
  onChange,
}: QuantityStepperProps) {
  return (
    <div
      className={`inline-flex items-center rounded-xl border border-line bg-white ${
        disabled ? 'opacity-50 pointer-events-none' : ''
      }`}
      role="group"
      aria-label="Quantity selector"
    >
      <button
        type="button"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-l-xl text-navy-brand hover:bg-canvas disabled:opacity-35 transition-colors cursor-pointer"
        aria-label="Decrease quantity"
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="min-w-[36px] text-center text-[15px] font-semibold text-navy-brand tabular-nums">
        {value}
      </span>
      <button
        type="button"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-r-xl text-navy-brand hover:bg-canvas disabled:opacity-35 transition-colors cursor-pointer"
        aria-label="Increase quantity"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}
