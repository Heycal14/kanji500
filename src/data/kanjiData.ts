import raw from "./kanji_n5_n4_500.json";

export type Kanji = {
  id: number;
  kanji: string;
  hiragana: string; // semua bacaan (onyomi + kunyomi) dalam hiragana
  arti: string;
};

const toHiragana = (s: string) =>
  s
    .replace(/[()]/g, "")
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

export const kanjiData: Kanji[] = raw.map((k) => ({
  id: k.id,
  kanji: k.kanji,
  hiragana: [...new Set([...k.onyomi.map(toHiragana), ...k.kunyomi.map(toHiragana)])].join(", "),
  arti: k.meaning,
}));

// Sidik jari deterministik dataset untuk mendeteksi sesi localStorage yang basi saat data berubah.
let h = 2166136261;
for (const k of kanjiData) {
  const s = `${k.id}|${k.kanji}|${k.arti}|${k.hiragana};`;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
}
export const DATA_VER = (h >>> 0).toString(36);
