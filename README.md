# Aplikasi Mobile Statistika & Probabilitas (React Native / Expo)

Aplikasi mobile berbasis **React Native (Expo SDK 58)** untuk analisis statistik deskriptif dan kalkulator probabilitas (Probabilitas Dasar & Teorema Bayes), siap di-build menjadi file installer aplikasi Android (`.apk` / `.aab`) maupun iOS (`.ipa` / simulator build).

---

## 📱 Fitur Utama Aplikasi

### 1. Statistik Deskriptif
- **Metode Input Fleksibel**:
  - **Input Manual**: Masukkan data numerik dipisahkan koma, spasi, atau titik koma.
  - **Upload Berkas CSV**: Dukungan memilih berkas `.csv` dari memori perangkat (menggunakan `expo-document-picker` dan `expo-file-system`).
  - **Tombol Muat Contoh**: Pilihan data preset atau simulasi membaca `Book1.csv`.
- **14 Metrik Statistik Otomatis**:
  1. Jumlah Data ($n$)
  2. Total Nilai ($\Sigma x$)
  3. Mean (Rata-rata)
  4. Median (Nilai Tengah)
  5. Modus (dengan penanganan jika tidak ada modus)
  6. Nilai Minimum
  7. Nilai Maksimum
  8. Range (Jangkauan)
  9. Varians Sampel ($s^2$ dengan pembagi $n - 1$)
  10. Standar Deviasi ($s$)
  11. Kuartil 1 ($Q_1$)
  12. Kuartil 3 ($Q_3$)
  13. Interquartile Range ($IQR$)
  14. Deteksi Outlier (Otomatis ditandai alert merah jika ada data di luar batas pagar)
- **Visualisasi Grafik Mobile**:
  - **Boxplot (Deteksi Outlier)**: Visualisasi whisker (min-max), kotak IQR ($Q_1$ s/d $Q_3$), garis median, dan titik merah outlier.
  - **Histogram Frekuensi**: Pembagian kelas interval data dengan batang vertikal proporsional dan label frekuensi.

### 2. Kalkulator Probabilitas
- **Bagian A: Probabilitas Dasar**
  - Input $P(A)$ dan $P(B)$ dalam rentang $0.0 - 1.0$.
  - Pilihan hubungan: *Saling Lepas (Mutually Exclusive)* vs *Independen (Saling Bebas)*.
  - Perhitungan $P(A)$, Komplemen $P(A')$, Irisan $P(A \cap B)$, dan Gabungan $P(A \cup B)$ dilengkapi rumus dan penjelasan.
  - Tombol cepat *Muat Contoh Kasus Soal*.
- **Bagian B: Probabilitas Bersyarat & Teorema Bayes**
  - Input Prior / Prevalensi $P(A)$ dalam $\%$.
  - Input Sensitivitas / True Positive $P(B|A)$ dalam $\%$.
  - Input False Positive $P(B|A')$ dalam $\%$.
  - Output Total Probabilitas $P(B)$, Probabilitas Bersyarat Posterior $P(A|B)$, serta interpretasi naratif otomatis.
  - Tombol cepat *Muat Kasus Phishing*.

---

## 🚀 Panduan Menjalankan & Menguji Aplikasi

### 1. Menjalankan di Perangkat HP (Paling Cepat & Mudah)
1. Pasang aplikasi **Expo Go** dari Google Play Store (Android) atau App Store (iOS).
2. Jalankan perintah di terminal:
   ```bash
   npx expo start
   ```
3. Scan kode QR yang muncul di terminal menggunakan:
   - **Android**: Buka aplikasi Expo Go > pilih "Scan QR Code".
   - **iOS**: Buka kamera bawaan iPhone > klik banner Expo Go.

### 2. Menjalankan di Browser (Web Mode)
```bash
npx expo start --web
```

---

## 📦 Cara Build Menjadi Aplikasi (APK / Android / iOS)

### Opsi A: Build Cloud Menggunakan EAS Build (Rekomendasi Resmi)
Dengan EAS Build, Anda tidak perlu menginstall Android Studio atau Xcode di komputer lokal:

1. Buat akun gratis di [expo.dev](https://expo.dev) jika belum punya.
2. Login EAS di terminal:
   ```bash
   npx eas-cli login
   ```
3. **Build APK Android Langsung (Bisa langsung diinstall di HP Android)**:
   ```bash
   npx eas-cli build -p android --profile preview
   ```
   *Setelah build selesai di cloud, Anda akan diberikan tautan langsung untuk mengunduh file `.apk`.*

4. **Build untuk iOS**:
   ```bash
   npx eas-cli build -p ios --profile preview
   ```

---

### Opsi B: Generate Project Native (Prebuild Lokal)
Jika ingin memodifikasi native code langsung atau membuka di Android Studio:
```bash
npx expo prebuild
```
Perintah ini akan membuat folder `android/` dan `ios/` standar, sehingga Anda dapat membukanya di Android Studio untuk generate signed APK/AAB atau di Xcode (macOS).

---

## 📂 Struktur Direktori

```
Statistika/
├── App.js                         # Root layout & tab navigator
├── app.json                       # Konfigurasi aplikasi Expo (paket ID Android & iOS)
├── eas.json                       # Konfigurasi profil build APK/iOS EAS
├── package.json                   # Dependencies project
├── src/
│   ├── components/
│   │   ├── BoxPlotChart.js        # Komponen grafik boxplot responsive
│   │   ├── HistogramChart.js      # Komponen grafik histogram responsive
│   │   └── MetricCard.js          # Kartu metrik 14 statistik
│   ├── screens/
│   │   ├── DescriptiveStatsScreen.js # Layar statistik deskriptif
│   │   └── ProbabilityScreen.js      # Layar probabilitas & Bayes
│   └── utils/
│       ├── probability.js         # Rumus probabilitas dasar & teorema Bayes
│       └── statistics.js          # Rumus 14 metrik & pengelompokan histogram
└── web_version/                   # Cadangan kode web lama (index.html, script.js, style.css)
```
