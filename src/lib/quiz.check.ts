// Jalankan: npx tsx src/lib/quiz.check.ts
import assert from "node:assert/strict";
import { kanjiData } from "@/data/kanjiData";
import { byId, checkTyped, createSession, makeOptions, packs } from "./quiz";

assert.equal(kanjiData.length, 500);
assert.equal(packs.length, 10);

const nichi = byId.get(15)!;
assert.equal(nichi.kanji, "日");
assert(checkTyped(nichi, "bacaan", "Nichi"));
assert(checkTyped(nichi, "bacaan", "にち")); // onyomi katakana diterima sebagai hiragana
assert(checkTyped(nichi, "arti", " Matahari "));
assert(!checkTyped(nichi, "arti", "bulan"));
assert(checkTyped(byId.get(1)!, "bacaan", "ひとつ")); // kunyomi dengan kurung okurigana
assert(checkTyped(byId.get(1)!, "bacaan", "hitotsu"));
assert(checkTyped(byId.get(13)!, "arti", "puluh ribu"));
assert(checkTyped(byId.get(207)!, "arti", "panas")); // arti dengan keterangan dalam kurung
assert.equal(byId.get(347)!.romaji, "shusseki"); // sokuon katakana

const opts = makeOptions(nichi, "arti");
assert.equal(opts.length, 4);
assert.equal(new Set(opts).size, 4);
assert(opts.includes(nichi.arti));

const s = createSession(kanjiData, "pg", "bacaan", "x");
assert.equal(s.questions.length, kanjiData.length);
assert.equal(new Set(s.questions.map((q) => q.id)).size, kanjiData.length);

assert.equal(new Set(kanjiData.map((k) => k.id)).size, kanjiData.length, "id kanji duplikat");
for (const k of kanjiData) {
  assert(k.kanji.length >= 1 && /^[a-z, ]+$/.test(k.romaji) && k.arti, `baris rusak: ${k.id} ${k.kanji} (${k.romaji})`);
}
console.log("total kanji:", kanjiData.length, ["N5", "N4", "N4+"].map((l) => `${l}=${kanjiData.filter((k) => k.level === l).length}`).join(" "));
console.log("ok");
