// Jalankan: npx tsx src/lib/quiz.check.ts
import assert from "node:assert/strict";
import { kanjiData } from "@/data/kanjiData";
import { byId, checkTyped, createSession, makeOptions } from "./quiz";

const nichi = byId.get(15)!;
assert(checkTyped(nichi, "bacaan", "Nichi"));
assert(checkTyped(nichi, "bacaan", "にち")); // onyomi katakana diterima sebagai hiragana
assert(checkTyped(nichi, "arti", " Matahari "));
assert(!checkTyped(nichi, "arti", "bulan"));
assert(checkTyped(byId.get(13)!, "arti", "sepuluh ribu"));

const opts = makeOptions(nichi, "arti");
assert.equal(opts.length, 4);
assert.equal(new Set(opts).size, 4);
assert(opts.includes(nichi.arti));

const s = createSession(kanjiData, "pg", "bacaan", "x");
assert.equal(s.questions.length, kanjiData.length);
assert.equal(new Set(s.questions.map((q) => q.id)).size, kanjiData.length);

assert.equal(new Set(kanjiData.map((k) => k.id)).size, kanjiData.length, "id kanji duplikat");
const seen = new Set<string>();
for (const k of kanjiData) {
  assert(!seen.has(k.kanji), `kanji duplikat: ${k.kanji}`);
  seen.add(k.kanji);
  assert(k.kanji.length === 1 && k.romaji && k.arti && k.contohKata.arti, `baris rusak: ${k.kanji}`);
}
console.log("total kanji:", kanjiData.length, ["N5", "N4", "N3"].map((l) => `${l}=${kanjiData.filter((k) => k.level === l).length}`).join(" "));
console.log("ok");
