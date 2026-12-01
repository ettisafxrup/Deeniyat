// A heading with a small gold star ornament, used across pages for a consistent look.
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const isCenter = align === 'center';
  return (
    <div className={`mb-10 ${isCenter ? 'text-center' : 'text-left'}`}>
      {eyebrow && (
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-accent mb-2">{eyebrow}</p>
      )}
      <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-brand-primary leading-tight">{title}</h2>

      <div className={`flex items-center gap-3 mt-4 ${isCenter ? 'justify-center' : 'justify-start'}`}>
        <span className="h-px w-12 bg-brand-accent/60" />
        <svg width="14" height="14" viewBox="0 0 24 24" className="text-brand-accent" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 1l2.6 6.4L21 4.5l-2.9 6.4L23 12l-4.9 1.1L21 19.5l-6.4-2.9L12 23l-2.6-6.4L3 19.5l2.9-6.4L1 12l4.9-1.1L3 4.5l6.4 2.9z"
          />
        </svg>
        <span className="h-px w-12 bg-brand-accent/60" />
      </div>

      {subtitle && (
        <p className={`mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-2xl ${isCenter ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
