interface AnalyzingViewProps {
  previewUrl: string;
}

export default function AnalyzingView({ previewUrl }: AnalyzingViewProps) {
  return (
    <div className="flex flex-col items-center gap-6 py-8">
      <div className="relative h-48 w-48">
        <img
          src={previewUrl}
          alt="Ruangan yang diunggah"
          className="h-full w-full rounded-full object-cover shadow-card"
        />
        <svg className="absolute inset-0 h-full w-full -rotate-90 animate-spin" style={{ animationDuration: '2.2s' }} viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r="94"
            fill="none"
            stroke="rgba(116, 165, 127, 0.25)"
            strokeWidth="5"
          />
          <circle
            cx="100"
            cy="100"
            r="94"
            fill="none"
            stroke="#C97B5C"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="590"
            strokeDashoffset="440"
          />
        </svg>
      </div>

      <div className="text-center">
        <p className="font-display text-2xl text-forest-800">Menganalisis ruangan Anda&hellip;</p>
        <p className="mt-2 text-sm text-charcoal-800/60">
          Model AI sedang membaca tingkat pencahayaan dan jenis lokasi dari foto
        </p>
      </div>

      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2 w-2 rounded-full bg-forest-500"
            style={{
              animation: 'pulse 1.4s ease-in-out infinite',
              animationDelay: `${i * 0.18}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
