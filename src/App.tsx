import { useCallback, useRef, useState } from 'react';
import type { AppStep, RoomPrediction, UserConditionInput, PlantRecommendation } from './types';
import { usePrediction } from './hooks/usePrediction';
import { recommendPlants } from './utils/recommendationEngine';

import Hero from './components/Hero';
import AboutSystem from './components/AboutSystem';
import ImageUploader from './components/ImageUploader';
import AnalyzingView from './components/AnalyzingView';
import PredictionResultCard from './components/PredictionResultCard';
import ConditionForm from './components/ConditionForm';
import PlantCard from './components/PlantCard';
import StepIndicator from './components/StepIndicator';
import Footer from './components/Footer';

const DEFAULT_CONDITION: UserConditionInput = {
  kelembapan: 'Sedang',
  luas_area: 'Sedang',
  perawatan: 'Mudah',
};

function App() {
  const [step, setStep] = useState<AppStep>('upload');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<RoomPrediction | null>(null);
  const [condition, setCondition] = useState<UserConditionInput>(DEFAULT_CONDITION);
  const [recommendations, setRecommendations] = useState<PlantRecommendation[]>([]);
  const imgElRef = useRef<HTMLImageElement | null>(null);

  const { predict, isUsingFallback } = usePrediction();

  const sectionRef = useRef<HTMLDivElement>(null);

  const scrollToSection = useCallback(() => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleImageSelected = useCallback(
    async (file: File, url: string) => {
      setPreviewUrl(url);
      setStep('analyzing');

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = url;
      await new Promise<void>((resolve) => {
        img.onload = () => resolve();
      });
      imgElRef.current = img;

      // beri jeda agar transisi UI loading terlihat halus, bukan berkedip instan
      const [result] = await Promise.all([predict(img), new Promise((r) => setTimeout(r, 900))]);

      setPrediction(result);
      setStep('form');
      void file;
    },
    [predict]
  );

  const handleGetRecommendations = useCallback(() => {
    if (!prediction) return;
    const results = recommendPlants(
      {
        cahaya: prediction.cahaya,
        lokasi: prediction.lokasi,
        ...condition,
      },
      5
    );
    setRecommendations(results);
    setStep('result');
  }, [prediction, condition]);

  const handleReset = useCallback(() => {
    setStep('upload');
    setPreviewUrl(null);
    setPrediction(null);
    setCondition(DEFAULT_CONDITION);
    setRecommendations([]);
  }, []);

  return (
    <div className="min-h-screen">
      <header className="px-6 py-5">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="26" height="26" viewBox="0 0 32 32">
              <rect width="32" height="32" rx="8" fill="#1B4332" />
              <path d="M16 26C16 26 8 21 8 13C8 8 11 6 16 6C21 6 24 8 24 13C24 21 16 26 16 26Z" fill="#74A57F" />
            </svg>
            <span className="font-display text-lg text-forest-800">Akar</span>
          </div>
          <a
            href="#tentang"
            className="text-sm font-medium text-forest-700/80 transition-colors hover:text-forest-900"
          >
            Tentang Sistem
          </a>
        </div>
      </header>

      <Hero onStart={scrollToSection} />
      <AboutSystem />

      <section ref={sectionRef} id="mulai" className="px-6 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-10">
            <StepIndicator current={step} />
          </div>

          <div className="rounded-[2rem] border border-forest-100 bg-cream-50/70 p-6 shadow-soft backdrop-blur-sm sm:p-10">
            {step === 'upload' && <ImageUploader onImageSelected={handleImageSelected} />}

            {step === 'analyzing' && previewUrl && <AnalyzingView previewUrl={previewUrl} />}

            {step === 'form' && prediction && previewUrl && (
              <div className="space-y-8">
                <PredictionResultCard prediction={prediction} previewUrl={previewUrl} isUsingFallback={isUsingFallback} />
                <div className="h-px bg-forest-100" />
                <ConditionForm value={condition} onChange={setCondition} onSubmit={handleGetRecommendations} />
              </div>
            )}

            {step === 'result' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-sm uppercase tracking-wide text-clay-600">Top 5 Rekomendasi</p>
                    <h2 className="font-display text-2xl text-forest-900">Tanaman terbaik untuk ruangan Anda</h2>
                  </div>
                  <button
                    onClick={handleReset}
                    className="shrink-0 rounded-full border border-forest-200 px-4 py-2 text-xs font-medium text-forest-700 transition-colors hover:bg-forest-50"
                  >
                    Coba foto lain
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {recommendations.map((plant, i) => (
                    <PlantCard key={plant.id} plant={plant} rank={i + 1} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
