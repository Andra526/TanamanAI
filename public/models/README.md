# Folder Model TensorFlow.js

Letakkan hasil konversi model CNN dari Google Colab (Bagian 1, langkah 1.9) di sini dengan struktur:

```
public/models/
├── light_model/
│   ├── model.json
│   └── group1-shard1of1.bin   (nama file bobot bisa lebih dari satu shard)
└── location_model/
    ├── model.json
    └── group1-shard1of1.bin
```

Cara mendapatkan folder ini:
1. Jalankan seluruh notebook `Sistem_Rekomendasi_Tanaman_Hias.ipynb` di Google Colab sampai Bagian 1.9.
2. Unduh `tfjs_models_output.zip` yang otomatis ter-download di akhir Bagian 1.9.
3. Ekstrak ZIP tersebut, lalu salin folder `light_model/` dan `location_model/` ke dalam folder ini (`react-app/public/models/`).

**Jika folder ini kosong**, aplikasi React tetap dapat berjalan normal — sistem akan otomatis menggunakan mode analisis cepat berbasis piksel (lihat `src/hooks/usePrediction.ts`) sebagai fallback, sehingga seluruh alur aplikasi (upload, form, rekomendasi) tetap bisa didemonstrasikan.
