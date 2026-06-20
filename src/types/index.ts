// Tingkatan kategori yang dipakai berulang di seluruh aplikasi
export type LevelType = 'Rendah' | 'Sedang' | 'Tinggi';
export type PerawatanType = 'Mudah' | 'Sedang' | 'Sulit';
export type LuasAreaType = 'Kecil' | 'Sedang' | 'Besar';
export type LokasiType = 'Indoor' | 'Outdoor';

// Struktur satu entri tanaman pada dataset (hasil export dari Colab)
export interface Plant {
  id: number;
  nama_tanaman: string;
  nama_latin: string;
  cahaya: LevelType;
  kelembapan: LevelType;
  luas_area: LuasAreaType;
  perawatan: PerawatanType;
  lokasi: LokasiType;
  suhu_min: number;
  suhu_max: number;
  deskripsi: string;
  gambar: string;
  feature_vector: number[];
}

// Hasil prediksi model CNN dari foto ruangan
export interface RoomPrediction {
  cahaya: LevelType;
  cahaya_confidence: number;
  lokasi: LokasiType;
  lokasi_confidence: number;
}

// Input tambahan yang diisi pengguna melalui form
export interface UserConditionInput {
  kelembapan: LevelType;
  luas_area: LuasAreaType;
  perawatan: PerawatanType;
}

// Gabungan seluruh kondisi (hasil CNN + input form) yang dipakai sebagai query rekomendasi
export interface FullUserCondition extends UserConditionInput {
  cahaya: LevelType;
  lokasi: LokasiType;
}

// Hasil akhir rekomendasi tanaman, lengkap dengan skor kecocokan dan alasan
export interface PlantRecommendation extends Plant {
  matchPercentage: number;
  alasanRekomendasi: string;
}

// Status alur aplikasi (wizard step)
export type AppStep = 'upload' | 'analyzing' | 'form' | 'result';

// Status loading model TensorFlow.js
export interface ModelLoadStatus {
  isLoading: boolean;
  isReady: boolean;
  error: string | null;
}
