# Kuis 500 Kanji

```bash
npm install
npm run dev        # http://localhost:3000
npx tsx src/lib/quiz.check.ts   # self-check logika kuis
```

## Data kanji

500 kanji (N5=104, N4=182, N3=214) ada di `src/data/kanjiData.ts`, satu baris per kanji:

```
上|ジョウ|うえ, あ.がる|jou, ue, agaru|atas, naik|上手|じょうず|pandai
```

Urutan kolom: `kanji|onyomi|kunyomi|romaji|arti|contoh kata|bacaan|arti contoh`.

- `id` diberikan otomatis sesuai urutan. Paket dibentuk per 50 kanji (`PACK_SIZE`).
- Beberapa arti/bacaan dipisah koma. Semua bagian diterima di mode ketik.
- Setelah mengedit, jalankan self-check untuk mendeteksi kanji ganda atau baris rusak.
