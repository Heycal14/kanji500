# Kuis Kanji N5–N4

Website kuis kanji berisi 600 kanji (N5/N4) dengan dua mode: menebak arti dan membaca hiragana.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build
npx tsx src/lib/quiz.check.ts     # self-check logika & integritas data kuis
npx tsx src/lib/results.check.ts  # self-check validasi API hasil
```

## Fitur

- 1 paket berisi 600 soal acak per sesi, timer 60 menit.
- Auto-submit saat waktu habis atau meninggalkan halaman lebih dari 15 detik.
- Input nama peserta disimpan di localStorage; hasil dikirim ke Neon Postgres.
- Halaman admin `/hasil` untuk melihat ranking, top 5 peserta unik, filter mode, dan detail jawaban salah (dimuat lazy per peserta).

## Data kanji

Sumber data: `src/data/kanji_n5_n4_500.json` (600 kanji; nama file dipertahankan dari versi sebelumnya).

Struktur tiap item: `id`, `kanji`, `onyomi`, `kunyomi`, `meaning`, `level`.

- `src/data/kanjiData.ts` mengubah onyomi/kunyomi katakana menjadi hiragana dan menyusun arti.
- `DATA_VER` adalah sidik jari dataset untuk mendeteksi sesi localStorage yang basi.
- Setelah mengedit data, jalankan `npx tsx src/lib/quiz.check.ts` untuk mendeteksi kanji duplikat atau baris rusak.

## Environment variables

```env
DATABASE_URL=postgres://...
ADMIN_USER=...
ADMIN_PASS=...
```
