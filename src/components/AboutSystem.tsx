const steps = [
  {
    title: 'Unggah foto ruangan',
    desc: 'Satu foto sudah cukup. Diproses sepenuhnya di perangkat Anda, tidak diunggah ke server mana pun.',
    icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M4 8h.01M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z',
  },
  {
    title: 'Model CNN membaca kondisi',
    desc: 'Convolutional Neural Network memprediksi tingkat pencahayaan dan jenis lokasi dari piksel foto.',
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
  {
    title: 'Lengkapi kondisi tambahan',
    desc: 'Tambahkan kelembapan, luas area, dan preferensi tingkat perawatan dalam beberapa ketukan.',
    icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  },
  {
    title: 'Cosine similarity mencocokkan',
    desc: 'Setiap tanaman diberi skor kemiripan terhadap kondisi rumah Anda, lalu diurutkan dari paling cocok.',
    icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
  },
];

export default function AboutSystem() {
  return (
    <section id="tentang" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 max-w-xl">
          <p className="font-display text-sm uppercase tracking-[0.18em] text-clay-600">Cara kerja sistem</p>
          <h2 className="mt-3 text-balance font-display text-3xl text-forest-900 sm:text-4xl">
            Dua lapis kecerdasan buatan, satu rekomendasi yang masuk akal
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="relative rounded-3xl border border-forest-100 bg-white/60 p-6 transition-colors duration-300 hover:border-forest-300"
            >
              <span className="font-display text-xs text-charcoal-800/35">{String(i + 1).padStart(2, '0')}</span>
              <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-forest-700 text-cream-50">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d={step.icon} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="mt-4 font-display text-base text-forest-800">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-800/65">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
