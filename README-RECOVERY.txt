SINWA STUDIO — RECOVERY PATCH FOR DESIGN UPDATE 04

PENYEBAB
Design Update 04 sebelumnya berisi file src/styles.css hanya sebagai CSS tambahan/override, tetapi ketika diekstrak file tersebut menimpa stylesheet dasar lengkap dari Design Update 03. Akibatnya aturan layout dasar hilang, termasuk pembatas ukuran dan object-fit video background.

PATCH INI MEMPERBAIKI
1. Mengembalikan seluruh stylesheet lengkap Design Update 03.
2. Menambahkan seluruh override visual Design Update 04 di bagian akhir stylesheet (bukan menggantinya).
3. Merapikan aria-controls pada tombol Sign In; menghilangkan aria-haspopup="status" yang tidak valid di React TypeScript.

CARA MEMASANG
1. Upload ZIP ini ke root folder Codespaces, sejajar dengan package.json.
2. Ekstrak dengan: unzip -o SINWA_STUDIO_Recovery_Design_Update_04.zip -d .
3. Jalankan: npm run build
4. Refresh preview port 5173 (hard refresh: Ctrl+Shift+R).

PATCH INI HANYA MENIMPA
- src/styles.css
- src/sections/SiteHeader.tsx

Tidak mengubah video di public/videos, BackgroundVideo.tsx, App.tsx, Firebase, package.json, GitHub, atau Vercel.

JANGAN commit/push sebelum hasil preview diperiksa.
