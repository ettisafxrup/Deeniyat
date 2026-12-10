import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';

type LogoProps = {
  inverse?: boolean;
  variant?: 'mark' | 'full';
  className?: string;
};

export function Logo({ inverse = false, variant = 'mark', className }: LogoProps) {
  if (variant === 'full') {
    return (
      <Link to="/" aria-label="Deeniyat home" className={cn('inline-flex', className)}>
        <img
          src={inverse ? '/media/brand/logo-full-cream.webp' : '/media/brand/logo-full.webp'}
          alt="Deeniyat"
          decoding="async"
          className="h-14 w-auto"
          width={240}
          height={175}
        />
      </Link>
    );
  }

  return (
    <Link
      to="/"
      aria-label="Deeniyat home"
      className={cn('inline-flex items-center gap-2.5', className)}
    >
      <img
        src={inverse ? '/media/brand/logo-mark-cream.webp' : '/media/brand/logo-mark.webp'}
        alt=""
        decoding="async"
        className="h-9 w-9 object-contain sm:h-10 sm:w-10"
        width={128}
        height={128}
      />
      <span
        className={cn(
          'font-display text-[19px] font-medium tracking-[0.16em] sm:text-[21px]',
          inverse ? 'text-paper' : 'text-forest',
        )}
      >
        DEENIYAT
      </span>
    </Link>
  );
}
