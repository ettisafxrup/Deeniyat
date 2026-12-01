// A row of pill buttons for choosing one option (size, bottle type…)
export default function OptionToggle({ label, options, value, onChange }) {
  return (
    <div>
      <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 block mb-1.5">{label}</span>
      <div className="flex gap-1.5">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            aria-pressed={value === opt.id}
            onClick={() => onChange(opt.id)}
            className={`flex-1 text-[11px] font-semibold py-1.5 px-2 rounded-full border transition-all cursor-pointer ${
              value === opt.id
                ? 'bg-brand-primary text-white border-brand-primary shadow-sm'
                : 'bg-white text-zinc-600 border-zinc-200 hover:border-brand-accent'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
