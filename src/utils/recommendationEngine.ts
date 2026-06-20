import plantsData from '../data/plantsDataset.json';
import type {
  Plant,
  PlantRecommendation,
  FullUserCondition,
  LevelType,
  PerawatanType,
  LuasAreaType,
} from '../types';

const plants = plantsData as Plant[];

// Mapping ordinal, harus identik dengan encoding yang dipakai saat membangun plantsDataset.json di Colab
const LEVEL_MAP: Record<LevelType, number> = { Rendah: 0, Sedang: 1, Tinggi: 2 };
const PERAWATAN_MAP: Record<PerawatanType, number> = { Mudah: 0, Sedang: 1, Sulit: 2 };
const LUAS_MAP: Record<LuasAreaType, number> = { Kecil: 0, Sedang: 1, Besar: 2 };

/**
 * Mengubah kondisi rumah pengguna menjadi feature vector 6 dimensi,
 * dengan skema encoding yang identik dengan dataset tanaman:
 * [cahaya, kelembapan, perawatan, luas_area, lokasi_indoor, lokasi_outdoor]
 */
export function encodeUserCondition(condition: FullUserCondition): number[] {
  return [
    LEVEL_MAP[condition.cahaya] / 2,
    LEVEL_MAP[condition.kelembapan] / 2,
    PERAWATAN_MAP[condition.perawatan] / 2,
    LUAS_MAP[condition.luas_area] / 2,
    condition.lokasi === 'Indoor' ? 1 : 0,
    condition.lokasi === 'Outdoor' ? 1 : 0,
  ];
}

/**
 * Menghitung cosine similarity antara dua vektor numerik berdimensi sama.
 * cosine_similarity(A, B) = (A . B) / (||A|| * ||B||)
 */
export function cosineSimilarity(vecA: number[], vecB: number[]): number {
  if (vecA.length !== vecB.length) {
    throw new Error('Vektor harus memiliki dimensi yang sama untuk menghitung cosine similarity');
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  if (normA === 0 || normB === 0) return 0;

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * Menghasilkan kalimat alasan rekomendasi berdasarkan atribut mana saja
 * dari tanaman yang persis cocok dengan kondisi rumah pengguna.
 */
function generateReason(plant: Plant, condition: FullUserCondition): string {
  const reasons: string[] = [];

  if (plant.cahaya === condition.cahaya) {
    reasons.push(`kebutuhan cahaya ${plant.cahaya.toLowerCase()} sesuai dengan kondisi ruangan Anda`);
  }
  if (plant.kelembapan === condition.kelembapan) {
    reasons.push(`kebutuhan kelembapan ${plant.kelembapan.toLowerCase()} cocok dengan ruangan Anda`);
  }
  if (plant.lokasi === condition.lokasi) {
    reasons.push(`cocok ditempatkan di ${plant.lokasi.toLowerCase()}`);
  }
  if (plant.perawatan === condition.perawatan) {
    reasons.push(`tingkat perawatan ${plant.perawatan.toLowerCase()} sesuai preferensi Anda`);
  }
  if (plant.luas_area === condition.luas_area) {
    reasons.push(`ukuran tanaman sesuai luas area ${plant.luas_area.toLowerCase()} yang Anda miliki`);
  }

  if (reasons.length === 0) {
    return 'Memiliki karakteristik yang secara keseluruhan paling mendekati kondisi rumah Anda.';
  }

  return `Direkomendasikan karena ${reasons.join(', ')}.`;
}

/**
 * Fungsi utama: mengembalikan Top-N tanaman yang paling sesuai dengan kondisi rumah pengguna,
 * diurutkan berdasarkan skor cosine similarity tertinggi.
 */
export function recommendPlants(
  condition: FullUserCondition,
  topN: number = 5
): PlantRecommendation[] {
  const userVector = encodeUserCondition(condition);

  const ranked = plants
    .map((plant) => ({
      plant,
      similarity: cosineSimilarity(userVector, plant.feature_vector),
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, topN);

  return ranked.map(({ plant, similarity }) => ({
    ...plant,
    matchPercentage: Math.round(similarity * 1000) / 10, // 1 desimal
    alasanRekomendasi: generateReason(plant, condition),
  }));
}

export function getAllPlants(): Plant[] {
  return plants;
}

export function getPlantCount(): number {
  return plants.length;
}
