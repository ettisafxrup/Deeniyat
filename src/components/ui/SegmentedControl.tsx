import { cn } from '../../lib/cn';

export type Segment<T extends string> = {
  id: T;
  label: string;
  disabled?: boolean;
};

type SegmentedControlProps<T extends string> = {
  label: string;
  segments: Segment<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

/**
 * A pill track with a highlight that slides to the chosen option
 * (like the Sale / Cost switch the team uses in their sales sheet).
 */
export function SegmentedControl<T extends string>({
  label,
  segments,
  value,
  onChange,
  className,
}: SegmentedControlProps<T>) {
  const index = Math.max(
    0,
    segments.findIndex((segment) => segment.id === value),
  );
  const count = segments.length;

  return (
    <div className={className}>
      <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-olive">{label}</p>
      <div
        role="radiogroup"
        aria-label={label}
        className="relative grid rounded-[6px] border border-line bg-paper-2 p-1"
        style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
      >
        <span
          aria-hidden="true"
          className="absolute bottom-1 left-1 top-1 rounded-[4px] bg-forest shadow-sm transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{
            width: `calc((100% - 0.5rem) / ${count})`,
            transform: `translateX(${index * 100}%)`,
          }}
        />
        {segments.map((segment) => {
          const selected = segment.id === value;
          return (
            <button
              key={segment.id}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={segment.disabled}
              onClick={() => onChange(segment.id)}
              onKeyDown={(event) => {
                if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
                event.preventDefault();
                const step = event.key === 'ArrowRight' ? 1 : -1;
                for (let i = 1; i <= count; i += 1) {
                  const next = segments[(index + step * i + count) % count];
                  if (!next.disabled) {
                    onChange(next.id);
                    break;
                  }
                }
              }}
              className={cn(
                'relative z-[1] min-h-10 whitespace-nowrap rounded-[4px] px-1 text-[12.5px] font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-35 sm:text-[13px]',
                selected ? 'text-paper' : 'text-ink-soft hover:text-forest',
              )}
            >
              {segment.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
