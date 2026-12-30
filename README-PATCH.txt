SINWA STUDIO — Responsive Navbar Color Fix

Tujuan:
- Menyamakan warna navbar desktop dan mobile.
- Menghilangkan background putih/border/shadow yang sebelumnya masih tertinggal pada .site-nav di breakpoint mobile.
- Menjadikan .site-header__shell sebagai satu-satunya kapsul dark-glass.
- Memastikan warna teks menu tetap putih dengan kontras yang konsisten.
- Mempertahankan warna tombol Sign In dan styling saat header scroll.

File yang diperbarui:
- src/styles.css (stylesheet LENGKAP dari baseline Sign In Visual Update 02 ditambah override responsif di bagian paling bawah).

Cara memasang:
1. Upload ZIP ke root folder Codespaces, sejajar dengan package.json.
2. Jalankan:
   unzip -o SINWA_STUDIO_Navbar_Mobile_Fix.zip -d .
3. Jalankan:
   npm run build
4. Buka preview port 5173 dan lakukan hard refresh.

Catatan:
- Tidak mengubah komponen React/TSX.
- Tidak mengubah video, animasi scroll, Sign In, Firebase, dependencies, atau konfigurasi Vercel.
- Patch menyertakan stylesheet lengkap, bukan file CSS parsial. Pastikan patch ini dipasang pada baseline SINWA_STUDIO_SignIn_Visual_Update_02.
- Jangan commit/push sebelum preview desktop dan mobile diperiksa.
