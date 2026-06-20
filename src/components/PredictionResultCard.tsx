import type { RoomPrediction } from '../types';

interface PredictionResultProps {
  prediction: RoomPrediction;
  previewUrl: string;
  isUsingFallback: boolean;
}

const lightIcon: Record<string, string> = {
  Rendah: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.36 6.36l-.7-.7M6.34 6.34l-.7-.7m12.02 0l-.7.7M6.34 17.66l-.7.7M12 7a5 5 0 100 10 5 5 0 000-10z',
};

export default function PredictionResultCard({ prediction, previewUrl, isUsingFallback }: PredictionResultProps) {
  return (
    <div className="animate-fadeInUp">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <img
          src={previewUrl}
          alt="Ruangan yang dianalisis"
          className="h-32 w-32 shrink-0 rounded-2xl object-cover shadow-soft sm:h-28 sm:w-28"
        />

        <div className="flex-1 space-y-3">
          <p className="font-display text-lg text-forest-800">Hasil Analisis AI</p>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2.5 rounded-2xl bg-sage-400/15 px-4 py-2.5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5A8865" strokeWidth="1.8">
                <path d={lightIcon.Rendah} strokeLinecap="round" />
              </svg>
              <div>
                <p className="text-[11px] uppercase tracking-wide text-forest-700/70">Cahaya</p>
                <p className="text-sm font-semibold text-forest-800">{prediction.cahaya}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl bg-clay-400/15 px-4 py-2.5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#AD6347" strokeWidth="1.8">
                <path d="M3 12l9-9 9 9M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <p className="text-[11px] uppercase tracking-wide text-clay-600/80">Lokasi</p>
                <p className="text-sm font-semibold text-clay-600">{prediction.lokasi}</p>
              </div>
            </div>
          </div>

          {isUsingFallback && (
            <p className="text-xs text-charcoal-800/50">
              Mode analisis cepat aktif &mdash; sambungkan model CNN hasil training untuk prediksi berbasis deep learning.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
