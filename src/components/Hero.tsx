interface HeroProps {
  onStart: () => void;
}

export default function Hero({ onStart }: HeroProps) {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-16 sm:pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sage-400/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-clay-400/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-white/70 px-4 py-1.5 text-xs font-medium text-forest-700">
          <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
          Computer Vision + Content-Based Filtering
        </span>

        <h1 className="mt-6 text-balance font-display text-4xl font-medium leading-[1.1] text-forest-900 sm:text-5xl md:text-6xl">
          Temukan tanaman hias yang benar&#8209;benar cocok untuk rumah Anda
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-charcoal-800/70 sm:text-lg">
          Unggah satu foto ruangan. AI kami membaca cahaya dan jenis lokasinya,
          lalu mencocokkannya dengan 60 tanaman hias menggunakan kemiripan karakteristik &mdash;
          bukan tebakan acak.
        </p>

        <button
          onClick={onStart}
          className="group mt-9 inline-flex items-center gap-2.5 rounded-full bg-forest-700 px-7 py-3.5 font-display text-base text-cream-50 shadow-card transition-all duration-200 hover:scale-105 hover:bg-forest-800 active:scale-100"
        >
          Mulai analisis ruangan
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="transition-transform duration-200 group-hover:translate-y-0.5"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
