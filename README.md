# Mathesis — LMS dengan Classroom ala Dicoding

React 19 + Vite + Tailwind 4 + motion, server Express (tutor AI opsional).

## Menjalankan
```
npm install
npm run dev        # http://localhost:3000
npm run build
npm start          # produksi
npm test           # unit test logika kurikulum
```
Opsional: buat `.env` dengan `GEMINI_API_KEY=...` (dan `GEMINI_MODEL`, default `gemini-2.5-flash`). Tanpa kunci, tutor tetap menjawab dari materi kelas (mode luring).

## Fitur
- Katalog kelas, halaman ringkasan kelas, dan Classroom (sidebar kurikulum, daftar isi, pencarian, fokus mode, pintasan ← → [ F, Ctrl+K).
- Materi: tujuan belajar, contoh soal bertahap, kode contoh, lab interaktif (16 mode), latihan, kartu istilah, catatan, diskusi.
- Tes & ujian akhir: timer, navigator soal, tandai ragu, review, riwayat percobaan, gerbang kelulusan (KKM).
- Proyek dengan rubrik, glosarium, sertifikat PNG/cetak.
- Dasbor: XP, level, streak, heatmap, lencana.
- Progres, catatan, diskusi, dan sertifikat tersimpan di browser (localStorage). Toggle "Mode demo" di pengaturan Classroom membuka semua gerbang.

## Rute
`/courses`, `/courses/:slug`, `/courses/:slug/learn[/:itemId]`, `/dashboard`
