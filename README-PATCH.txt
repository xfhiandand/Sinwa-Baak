SINWA STUDIO — SIGN IN EXPERIENCE (VISUAL PREVIEW)

Patch ini menambahkan pengalaman layar Sign In visual. Ini BELUM mengaktifkan Firebase Authentication, API login, penyimpanan kredensial, atau pemeriksaan username/kode.

File yang diperbarui:
- src/App.tsx
- src/sections/SiteHeader.tsx
- src/sections/SignInExperience.tsx (file baru)
- src/styles.css (stylesheet lengkap Design Update 05 + tambahan Sign In Experience)

Interaksi:
- Klik Sign In untuk membuka layar Sign In.
- Seluruh header dan landing page memudar/blur dan disembunyikan.
- Video background tetap tampil; opacity dinaikkan ke 100% dan brightness/saturation ditingkatkan secara halus.
- Judul, informasi, dua input berdampingan, tombol Continue, dekorasi ambient, dan elemen footer muncul dengan animasi bertahap.
- Username dapat diisi; Access Code dapat ditampilkan/disembunyikan.
- Continue hanya menampilkan pemberitahuan bahwa autentikasi akan dihubungkan pada tahap berikutnya. Tidak ada data yang dikirim atau disimpan.
- Back to home atau tombol Escape menutup layar Sign In.
- Pada layar mobile, input ditumpuk agar tetap nyaman.
- prefers-reduced-motion dihormati.

Cara memasang:
1. Upload ZIP ke root folder Codespaces (sejajar dengan package.json).
2. Ekstrak: unzip -o SINWA_STUDIO_SignIn_Visual_Update_01.zip -d .
3. Build: npm run build
4. Buka Preview port 5173 dan uji Sign In, Back to home, Escape, input, toggle SHOW/HIDE, serta ukuran mobile.

Jangan commit/push sebelum build dan preview diperiksa.
