SINWA STUDIO — SIGN IN VISUAL UPDATE 02

Patch ini merupakan revisi dari Sign In Visual Update 01. Patch tidak mengaktifkan Firebase Authentication dan tidak mengirim/menyimpan username atau access code.

File yang diperbarui:
- src/App.tsx
- src/sections/SignInExperience.tsx
- src/styles.css (stylesheet lengkap dari Sign In Visual Update 01 beserta revisi di bagian akhir)

Perubahan:
1. Hero homepage (kicker, judul, deskripsi, ikon akademik, dan scroll cue) benar-benar memudar sampai opacity 0, lalu visibility disembunyikan sebelum konten bento mengambil fokus. Aturan scroll dibuat lebih spesifik daripada aturan umum data-reveal agar tidak tertimpa.
2. Efek scroll tetap menghormati prefers-reduced-motion; pada mode tersebut fade berjalan tanpa blur atau pergeseran animasi.
3. Tombol Back menjadi ikon panah saja, berbentuk lingkaran, alignment center di bagian atas layar.
4. Panel gelap di belakang form Sign In dihilangkan. Video background menjadi lebih gelap melalui overlay dan filter video, sehingga teks tetap terbaca.
5. Tombol Sign Up ditambahkan di sebelah Continue. Untuk tahap visual, klik Sign Up hanya menampilkan informasi bahwa registrasi akan tersedia pada tahap berikutnya.

Cara memasang:
1. Pastikan Sign In Visual Update 01 sudah terpasang.
2. Upload ZIP ini ke root folder Codespaces, sejajar dengan package.json.
3. Jalankan:
   unzip -o SINWA_STUDIO_SignIn_Visual_Update_02.zip -d .
4. Jalankan:
   npm run build
5. Buka preview port 5173. Uji scroll sampai bento, buka Sign In, tombol Back, Continue, dan Sign Up.

Jangan commit/push sebelum build dan preview diperiksa.
