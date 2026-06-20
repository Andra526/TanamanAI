import { useState, useCallback, useRef } from 'react';
import type { RoomPrediction, LevelType, LokasiType } from '../types';

declare global {
  interface Window {
    tf: typeof import('@tensorflow/tfjs') | undefined;
  }
}

const LIGHT_CLASSES: LevelType[] = ['Rendah', 'Sedang', 'Tinggi'];
const LOCATION_CLASSES: LokasiType[] = ['Indoor', 'Outdoor'];

interface UsePredictionResult {
  predict: (imageElement: HTMLImageElement) => Promise<RoomPrediction>;
  isModelReady: boolean;
  isUsingFallback: boolean;
  loadError: string | null;
}

/**
 * Menganalisis rata-rata brightness gambar secara langsung dari piksel kanvas.
 * Dipakai sebagai fallback ketika model TensorFlow.js belum tersedia di /public/models,
 * sehingga aplikasi tetap dapat didemonstrasikan tanpa harus menjalankan training CNN terlebih dahulu.
 */
function analyzeImageFallback(img: HTMLImageElement): RoomPrediction {
  const canvas = document.createElement('canvas');
  const size = 64; // downscale untuk performa
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return { cahaya: 'Sedang', cahaya_confidence: 0.5, lokasi: 'Indoor', lokasi_confidence: 0.5 };
  }

  ctx.drawImage(img, 0, 0, size, size);
  const { data } = ctx.getImageData(0, 0, size, size);

  let totalBrightness = 0;
  let totalSaturation = 0;
  let blueGreenSum = 0;
  let warmSum = 0;
  const pixelCount = size * size;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    // Brightness perceptual (ITU-R BT.601)
    const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
    totalBrightness += brightness;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    totalSaturation += max === 0 ? 0 : (max - min) / max;

    blueGreenSum += g + b;
    warmSum += r;
  }

  const avgBrightness = totalBrightness / pixelCount; // 0-255
  const avgSaturation = totalSaturation / pixelCount; // 0-1
  const warmth = warmSum / (blueGreenSum + warmSum + 1e-6); // proporsi warna hangat vs sejuk

  // Klasifikasi cahaya berdasarkan brightness rata-rata
  let cahaya: LevelType;
  let cahayaConfidence: number;
  if (avgBrightness < 95) {
    cahaya = 'Rendah';
    cahayaConfidence = 0.6 + (95 - avgBrightness) / 95 * 0.35;
  } else if (avgBrightness < 170) {
    cahaya = 'Sedang';
    cahayaConfidence = 0.55 + (1 - Math.abs(avgBrightness - 132.5) / 37.5) * 0.3;
  } else {
    cahaya = 'Tinggi';
    cahayaConfidence = 0.6 + (avgBrightness - 170) / 85 * 0.35;
  }
  cahayaConfidence = Math.min(0.95, Math.max(0.5, cahayaConfidence));

  // Heuristik indoor/outdoor: saturasi tinggi + dominasi hijau/biru (langit, dedaunan) -> outdoor
  const outdoorScore = avgSaturation * 0.6 + (1 - warmth) * 0.4;
  const lokasi: LokasiType = outdoorScore > 0.42 ? 'Outdoor' : 'Indoor';
  const lokasiConfidence = Math.min(0.92, Math.max(0.55, 0.5 + Math.abs(outdoorScore - 0.42)));

  return {
    cahaya,
    cahaya_confidence: Math.round(cahayaConfidence * 100) / 100,
    lokasi,
    lokasi_confidence: Math.round(lokasiConfidence * 100) / 100,
  };
}

/**
 * Hook untuk memprediksi kondisi ruangan (cahaya & lokasi) dari foto yang diunggah pengguna.
 * Mencoba memuat model TensorFlow.js dari /models/ (hasil export notebook Colab Bagian 1).
 * Jika model tidak ditemukan, otomatis menggunakan fallback analisis piksel agar UI tetap berfungsi.
 */
export function usePrediction(): UsePredictionResult {
  const [isModelReady, setIsModelReady] = useState(false);
  const [isUsingFallback, setIsUsingFallback] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const modelsRef = useRef<{
    light: import('@tensorflow/tfjs').LayersModel;
    location: import('@tensorflow/tfjs').LayersModel;
  } | null>(null);
  const loadAttempted = useRef(false);

  const ensureModelsLoaded = useCallback(async () => {
    if (loadAttempted.current) return;
    loadAttempted.current = true;

    try {
      const tf = await import('@tensorflow/tfjs');
      const [lightModel, locationModel] = await Promise.all([
        tf.loadLayersModel('/models/light_model/model.json'),
        tf.loadLayersModel('/models/location_model/model.json'),
      ]);
      modelsRef.current = { light: lightModel, location: locationModel };
      setIsModelReady(true);
      setIsUsingFallback(false);
    } catch (err) {
      // Model belum tersedia di /public/models (notebook belum dijalankan / hasil belum disalin).
      // Aplikasi tetap berjalan menggunakan fallback analisis piksel.
      setIsUsingFallback(true);
      setLoadError(
        err instanceof Error
          ? `Model CNN belum tersedia (${err.message}). Menggunakan mode analisis cepat.`
          : 'Model CNN belum tersedia. Menggunakan mode analisis cepat.'
      );
    }
  }, []);

  const predict = useCallback(
    async (imageElement: HTMLImageElement): Promise<RoomPrediction> => {
      await ensureModelsLoaded();

      if (modelsRef.current) {
        try {
          const tf = await import('@tensorflow/tfjs');
          const tensor = tf.browser
            .fromPixels(imageElement)
            .resizeNearestNeighbor([224, 224])
            .toFloat()
            .div(255.0)
            .expandDims(0);

          const lightPred = modelsRef.current.light.predict(tensor) as import('@tensorflow/tfjs').Tensor;
          const locationPred = modelsRef.current.location.predict(tensor) as import('@tensorflow/tfjs').Tensor;

          const lightProbs: number[] = Array.from(await lightPred.data());
          const locationProbs: number[] = Array.from(await locationPred.data());

          tensor.dispose();
          lightPred.dispose();
          locationPred.dispose();

          const lightIdx = lightProbs.indexOf(Math.max(...lightProbs));
          const locationIdx = locationProbs.indexOf(Math.max(...locationProbs));

          return {
            cahaya: LIGHT_CLASSES[lightIdx] ?? 'Sedang',
            cahaya_confidence: Math.round(lightProbs[lightIdx] * 100) / 100,
            lokasi: LOCATION_CLASSES[locationIdx] ?? 'Indoor',
            lokasi_confidence: Math.round(locationProbs[locationIdx] * 100) / 100,
          };
        } catch {
          return analyzeImageFallback(imageElement);
        }
      }

      // Fallback: analisis piksel langsung tanpa model CNN
      return analyzeImageFallback(imageElement);
    },
    [ensureModelsLoaded]
  );

  return { predict, isModelReady, isUsingFallback, loadError };
}
