# Akar — Sistem Rekomendasi Tanaman Hias

Website React + TypeScript untuk merekomendasikan tanaman hias berdasarkan kondisi rumah, menggunakan prediksi kondisi ruangan (CNN/TensorFlow.js) dan rekomendasi Content-Based Filtering (Cosine Similarity) — **seluruhnya berjalan di sisi klien, tanpa backend**.

## Cara Menjalankan

### 1. Prasyarat
- Node.js versi 18 ke atas
- npm (terpasang otomatis bersama Node.js)

### 2. Instalasi
```bash
cd react-app
npm install
```

### 3. Menjalankan mode pengembangan
```bash
npm run dev
```
Buka `http://localhost:5173` di browser.

### 4. Build untuk produksi
```bash
npm run build
npm run preview
```

## (Opsional) Mengaktifkan Prediksi CNN Sungguhan

Secara default, aplikasi menggunakan **mode analisis cepat** (heuristik brightness/saturasi piksel) agar tetap bisa didemonstrasikan tanpa training model terlebih dahulu.

Untuk mengaktifkan prediksi berbasis **CNN/Deep Learning sungguhan**:
1. Jalankan notebook `colab/Sistem_Rekomendasi_Tanaman_Hias.ipynb` di Google Colab sampai selesai Bagian 1.
2. Unduh hasil `tfjs_models_output.zip`.
3. Ekstrak dan salin folder `light_model/` & `location_model/` ke `react-app/public/models/`.
4. Refresh aplikasi — sistem akan otomatis mendeteksi dan memakai model CNN tersebut.

## Struktur Folder

```
react-app/
├── public/
│   ├── favicon.svg
│   └── models/              # tempat model TensorFlow.js hasil training (opsional)
├── src/
│   ├── components/          # seluruh komponen UI
│   ├── data/
│   │   └── plantsDataset.json   # 60 data tanaman + feature vector
│   ├── hooks/
│   │   └── usePrediction.ts     # logika prediksi gambar (TFJS + fallback)
│   ├── types/
│   │   └── index.ts             # semua definisi tipe TypeScript
│   ├── utils/
│   │   └── recommendationEngine.ts  # Content-Based Filtering + Cosine Similarity
│   ├── App.tsx               # alur utama aplikasi (wizard 4 langkah)
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Alur Aplikasi

1. **Upload** — pengguna mengunggah/drag-drop foto ruangan.
2. **Analisis** — AI memprediksi tingkat cahaya (Rendah/Sedang/Tinggi) dan lokasi (Indoor/Outdoor).
3. **Form Kondisi** — pengguna melengkapi kelembapan, luas area, dan tingkat perawatan yang diinginkan.
4. **Rekomendasi** — sistem menampilkan Top 5 tanaman dengan skor kecocokan (cosine similarity), deskripsi, dan alasan rekomendasi.

## Teknologi

- React 18 + TypeScript + Vite
- Tailwind CSS
- TensorFlow.js (prediksi gambar di browser)
- Content-Based Filtering dengan Cosine Similarity (TypeScript murni, tanpa library ML tambahan)
