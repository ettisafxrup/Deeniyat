import { cn } from '../../lib/cn';

export type ChoiceOption<T extends string> = {
  id: T;
  label: string;
  hint?: string;
  disabled?: boolean;
};

type OptionGroupProps<T extends string> = {
  label: string;
  options: ChoiceOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

export function OptionGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: OptionGroupProps<T>) {
  return (
    <fieldset className={className}>
      <legend className="mb-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-olive">
        {label}
      </legend>
      <div className="grid grid-cols-2 gap-2">
        {options.map((option) => {
          const selected = option.id === value;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              disabled={option.disabled}
              onClick={() => onChange(option.id)}
              className={cn(
                'flex min-h-11 flex-col items-start justify-center rounded-[2px] border px-3.5 py-2 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40',
                selected
                  ? 'border-forest bg-forest text-paper'
                  : 'border-line bg-white text-ink hover:border-forest/50',
              )}
            >
              <span className="text-[13px] font-semibold leading-tight">{option.label}</span>
              {option.hint && (
                <span
                  className={cn(
                    'mt-0.5 text-[11px] leading-tight',
                    selected ? 'text-paper/80' : 'text-ink-soft',
                  )}
                >
                  {option.hint}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
