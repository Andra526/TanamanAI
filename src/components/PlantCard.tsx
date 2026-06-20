import type { PlantRecommendation } from '../types';

interface PlantCardProps {
  plant: PlantRecommendation;
  rank: number;
}

const CIRCUMFERENCE = 2 * Math.PI * 26;

function MatchRing({ percentage }: { percentage: number }) {
  const offset = CIRCUMFERENCE - (percentage / 100) * CIRCUMFERENCE;
  const color = percentage >= 85 ? '#1B4332' : percentage >= 65 ? '#5A8865' : '#C97B5C';

  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
      <svg width="64" height="64" viewBox="0 0 64 64" className="-rotate-90">
        <circle cx="32" cy="32" r="26" fill="none" stroke="#EFEBDF" strokeWidth="5" />
        <circle
          cx="32"
          cy="32"
          r="26"
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
        />
      </svg>
      <span className="absolute font-display text-sm font-semibold text-forest-800">
        {Math.round(percentage)}%
      </span>
    </div>
  );
}

const careDots: Record<string, number> = { Mudah: 1, Sedang: 2, Sulit: 3 };

export default function PlantCard({ plant, rank }: PlantCardProps) {
  return (
    <article
      className="group relative flex flex-col gap-4 rounded-3xl border border-forest-100 bg-white/80 p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift animate-fadeInUp"
      style={{ animationDelay: `${rank * 80}ms`, animationFillMode: 'backwards' }}
    >
      <span className="absolute -top-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full bg-clay-500 font-display text-sm text-cream-50 shadow-soft">
        {rank}
      </span>

      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl leading-tight text-forest-800">{plant.nama_tanaman}</h3>
          <p className="mt-0.5 text-xs italic text-charcoal-800/50">{plant.nama_latin}</p>
        </div>
        <MatchRing percentage={plant.matchPercentage} />
      </div>

      <p className="text-sm leading-relaxed text-charcoal-800/75">{plant.deskripsi}</p>

      <div className="flex flex-wrap gap-2 border-t border-forest-100 pt-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-3 py-1 text-xs font-medium text-forest-700">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeLinecap="round" />
          </svg>
          Cahaya {plant.cahaya}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-400/15 px-3 py-1 text-xs font-medium text-forest-700">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0L12 2.69z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {plant.kelembapan}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-clay-400/15 px-3 py-1 text-xs font-medium text-clay-600">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12l9-9 9 9M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {plant.lokasi}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-cream-200 px-3 py-1 text-xs font-medium text-charcoal-800/70">
          Perawatan
          <span className="ml-1 flex gap-0.5">
            {[1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full ${i <= careDots[plant.perawatan] ? 'bg-clay-500' : 'bg-charcoal-800/15'}`}
              />
            ))}
          </span>
        </span>
      </div>

      <p className="rounded-2xl bg-cream-100 px-4 py-3 text-xs leading-relaxed text-forest-700/90">
        <span className="font-semibold">Mengapa cocok: </span>
        {plant.alasanRekomendasi}
      </p>
    </article>
  );
}
