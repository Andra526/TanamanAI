export default function Footer() {
  return (
    <footer className="border-t border-forest-100 px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 text-center">
        <div className="flex items-center gap-2">
          <svg width="20" height="20" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="8" fill="#1B4332" />
            <path d="M16 26C16 26 8 21 8 13C8 8 11 6 16 6C21 6 24 8 24 13C24 21 16 26 16 26Z" fill="#74A57F" />
          </svg>
          <span className="font-display text-base text-forest-800">Akar</span>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-charcoal-800/50">
          Proyek tugas mata kuliah Pengantar Kecerdasan Buatan &mdash; Sistem Rekomendasi Tanaman Hias
          menggunakan Computer Vision (CNN) dan Content-Based Filtering (Cosine Similarity).
        </p>
      </div>
    </footer>
  );
}
