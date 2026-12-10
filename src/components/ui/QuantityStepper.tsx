import { Minus, Plus } from 'lucide-react';
import { cn } from '../../lib/cn';

type QuantityStepperProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label?: string;
  className?: string;
};

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 20,
  label = 'Quantity',
  className,
}: QuantityStepperProps) {
  return (
    <div className={cn('inline-flex items-center rounded-[2px] border border-line bg-white', className)}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className="flex h-10 w-10 items-center justify-center text-forest transition-colors hover:bg-paper-2 disabled:cursor-not-allowed disabled:opacity-35"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span aria-live="polite" className="w-8 text-center text-[13px] font-semibold tabular-nums">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
        className="flex h-10 w-10 items-center justify-center text-forest transition-colors hover:bg-paper-2 disabled:cursor-not-allowed disabled:opacity-35"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
