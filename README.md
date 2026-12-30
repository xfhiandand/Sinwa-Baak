# SINWA STUDIO — Starter Landing Page

Fondasi awal aplikasi Sistem Informasi Akademik SINWA STUDIO. Starter ini menggunakan React, TypeScript, Vite, dan Firebase Web SDK modular. Landing page dapat berjalan tanpa konfigurasi Firebase.

## 1. Kebutuhan awal

- Node.js 20.19+ (disarankan Node.js LTS terbaru yang didukung Vite).
- Git.
- Visual Studio Code (disarankan untuk mengedit file).
- Akun GitHub, Vercel, dan Firebase.

## 2. Menjalankan project di komputer

1. Ekstrak ZIP project ini.
2. Buka folder `sinwa-studio` di Visual Studio Code.
3. Buka menu **Terminal → New Terminal**.
4. Jalankan perintah berikut satu per satu:

```bash
npm install
npm run dev
```

5. Buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`).
6. Untuk menghentikan server lokal, klik terminal lalu tekan `Ctrl + C`.

Untuk memeriksa hasil build produksi:

```bash
npm run build
```

Hasil build akan dibuat di folder `dist/`.

## 3. Menyiapkan Firebase (boleh dilakukan setelah landing page diperiksa)

1. Buka [Firebase Console](https://console.firebase.google.com/).
2. Buat project baru dengan nama `SINWA STUDIO` (atau nama project yang Anda pilih).
3. Tambahkan aplikasi jenis **Web** dari halaman Project Overview.
4. Salin konfigurasi Firebase Web App yang diberikan Firebase.
5. Di folder project, salin `.env.example` menjadi `.env.local`.
6. Isi variabel `VITE_FIREBASE_...` pada `.env.local` sesuai konfigurasi Web App Firebase.
7. Simpan, lalu jalankan ulang `npm run dev` bila server lokal sedang berjalan.

File `.env.local` sudah masuk `.gitignore`, sehingga tidak ikut dikirim ke GitHub. Konfigurasi Firebase untuk aplikasi web memang digunakan di sisi browser; keamanan data tetap harus diatur melalui Firebase Authentication dan Firestore/Storage Security Rules. **Jangan pernah memasukkan Firebase Admin SDK private key atau service-account JSON ke project frontend.**

Pada tahap ini, kode hanya menyiapkan koneksi dasar ke Firebase Auth, Firestore, dan Storage. Belum ada login, database collection, maupun proses penyimpanan data yang diaktifkan.

## 4. Mengunggah project ke GitHub

1. Buat repository baru di [GitHub](https://github.com/new) dengan nama `sinwa-studio`.
2. Untuk cara termudah, buat repository kosong tanpa menambahkan README, `.gitignore`, atau License karena file tersebut sudah tersedia di project ini.
3. Di terminal VS Code yang sedang berada di folder project, jalankan:

```bash
git init
git add .
git commit -m "chore: initial SINWA STUDIO landing page"
git branch -M main
git remote add origin https://github.com/USERNAME/sinwa-studio.git
git push -u origin main
```

4. Ganti `USERNAME` dengan username GitHub Anda.
5. Setelah perintah berhasil, periksa repository GitHub. File project seharusnya sudah terlihat di sana.

Jika Git meminta identitas pertama kali, atur nama dan email Git:

```bash
git config --global user.name "Nama Anda"
git config --global user.email "email-github-anda@example.com"
```

Gunakan email yang sesuai dengan pengaturan GitHub Anda.

## 5. Deploy ke Vercel

1. Buka [Vercel](https://vercel.com/) dan masuk menggunakan GitHub.
2. Pilih **Add New → Project**.
3. Import repository `sinwa-studio`.
4. Pastikan pengaturan project terdeteksi sebagai berikut:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Root Directory: `./`
5. Klik **Deploy**.
6. Setelah selesai, Vercel memberikan URL untuk membuka landing page.

Setiap push baru ke branch produksi (`main`, secara default) akan memicu deployment baru. Branch lain dapat digunakan untuk preview sebelum perubahan digabungkan ke `main`.

Jika konfigurasi Firebase sudah diisi, tambahkan variabel `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, dan `VITE_FIREBASE_APP_ID` melalui **Vercel → Project → Settings → Environment Variables**, lalu lakukan redeploy.

## 6. Struktur folder

```text
sinwa-studio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── BrandMark.tsx
│   │   ├── LineIcon.tsx
│   │   └── SectionHeading.tsx
│   ├── data/
│   │   └── landing.ts
│   ├── lib/
│   │   └── firebase.ts
│   ├── sections/
│   │   ├── ClosingSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── IntroSection.tsx
│   │   ├── ModulesSection.tsx
│   │   └── SiteHeader.tsx
│   ├── App.tsx
│   ├── main.tsx
│   ├── styles.css
│   └── vite-env.d.ts
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vercel.json
├── vite.config.ts
└── tsconfig*.json
```

### Aturan modular project

- `components/`: komponen kecil yang bisa digunakan berulang.
- `sections/`: bagian besar halaman, misalnya header, hero, dan footer.
- `data/`: teks dan daftar konten agar mudah diperbarui tanpa mengubah susunan komponen.
- `lib/`: koneksi layanan eksternal seperti Firebase.
- `features/` (akan ditambahkan saat modul pertama dibuat): fitur aplikasi, misalnya autentikasi, mahasiswa, dosen, jadwal, dan nilai. Setiap fitur nantinya dapat memiliki komponen, service, hook, dan tipe datanya sendiri.

## 7. Cakupan tahap pertama

Yang sudah tersedia:
- Landing page responsif untuk desktop dan ponsel.
- Navigasi halaman dan menu mobile.
- Pengenalan SINWA STUDIO.
- Gambaran ruang lingkup modul akademik.
- Identitas visual awal, favicon, dan metadata dasar.
- Kerangka inisialisasi Firebase modular yang opsional.
- Konfigurasi dasar untuk GitHub dan Vercel.

Belum dibuat pada tahap ini:
- Login dan hak akses pengguna.
- Dashboard mahasiswa, dosen, dan administrator.
- Firestore collections dan Security Rules.
- Pengelolaan data akademik.
- Formulir, transaksi, laporan, dan notifikasi.

## 8. Catatan sebelum publikasi

- Nama institusi, logo resmi, warna identitas, alamat, dan informasi kontak masih menunggu keputusan.
- Jangan pernah mengunggah `.env.local`, service-account JSON, atau private key ke GitHub.
- Sebelum menyimpan data sungguhan, siapkan autentikasi, aturan akses, validasi, dan backup database.
