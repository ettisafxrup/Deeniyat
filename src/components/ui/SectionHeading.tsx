import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="text-[clamp(2.15rem,4.2vw,3.5rem)] leading-[1.02] text-forest">{title}</h2>
      {intro && (
        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft sm:text-base">{intro}</p>
      )}
    </div>
  );
}
