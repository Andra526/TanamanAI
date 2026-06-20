import type { LevelType, LuasAreaType, PerawatanType, UserConditionInput } from '../types';

interface ConditionFormProps {
  value: UserConditionInput;
  onChange: (value: UserConditionInput) => void;
  onSubmit: () => void;
}

const kelembapanOptions: { value: LevelType; label: string; desc: string }[] = [
  { value: 'Rendah', label: 'Rendah', desc: 'Cenderung kering' },
  { value: 'Sedang', label: 'Sedang', desc: 'Normal' },
  { value: 'Tinggi', label: 'Tinggi', desc: 'Lembap, dekat kamar mandi/dapur' },
];

const luasOptions: { value: LuasAreaType; label: string; desc: string }[] = [
  { value: 'Kecil', label: 'Kecil', desc: 'Meja, rak, sudut sempit' },
  { value: 'Sedang', label: 'Sedang', desc: 'Lantai, sudut ruangan' },
  { value: 'Besar', label: 'Besar', desc: 'Halaman, taman, ruang luas' },
];

const perawatanOptions: { value: PerawatanType; label: string; desc: string }[] = [
  { value: 'Mudah', label: 'Mudah', desc: 'Jarang disiram, tahan banting' },
  { value: 'Sedang', label: 'Sedang', desc: 'Perawatan rutin standar' },
  { value: 'Sulit', label: 'Sulit', desc: 'Butuh perhatian khusus' },
];

function OptionGroup<T extends string>({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: { value: T; label: string; desc: string }[];
  selected: T;
  onSelect: (v: T) => void;
}) {
  return (
    <div>
      <p className="mb-3 font-display text-base text-forest-800">{label}</p>
      <div className="grid grid-cols-3 gap-2.5">
        {options.map((opt) => {
          const isActive = opt.value === selected;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onSelect(opt.value)}
              aria-pressed={isActive}
              className={`rounded-2xl border px-3 py-3 text-left transition-all duration-200
                ${
                  isActive
                    ? 'border-forest-600 bg-forest-700 text-cream-50 shadow-soft'
                    : 'border-forest-200 bg-white/70 text-charcoal-900 hover:border-forest-400 hover:bg-forest-50'
                }`}
            >
              <span className="block text-sm font-semibold">{opt.label}</span>
              <span className={`mt-0.5 block text-[11px] leading-snug ${isActive ? 'text-cream-100/80' : 'text-charcoal-800/55'}`}>
                {opt.desc}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ConditionForm({ value, onChange, onSubmit }: ConditionFormProps) {
  return (
    <form
      className="space-y-7 animate-fadeInUp"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <OptionGroup
        label="Tingkat kelembapan ruangan"
        options={kelembapanOptions}
        selected={value.kelembapan}
        onSelect={(v) => onChange({ ...value, kelembapan: v })}
      />
      <OptionGroup
        label="Luas area penempatan"
        options={luasOptions}
        selected={value.luas_area}
        onSelect={(v) => onChange({ ...value, luas_area: v })}
      />
      <OptionGroup
        label="Tingkat perawatan yang diinginkan"
        options={perawatanOptions}
        selected={value.perawatan}
        onSelect={(v) => onChange({ ...value, perawatan: v })}
      />

      <button
        type="submit"
        className="group relative mt-2 w-full overflow-hidden rounded-2xl bg-forest-700 px-6 py-4 font-display text-lg text-cream-50 shadow-card transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          Dapatkan Rekomendasi
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="absolute inset-0 -translate-x-full bg-clay-500 transition-transform duration-300 group-hover:translate-x-0" />
      </button>
    </form>
  );
}
