// Jalankan: npx tsx src/lib/quiz.check.ts
import assert from "node:assert/strict";
import { DATA_VER, kanjiData, LEVELS } from "@/data/kanjiData";
import {
  answerOf,
  byId,
  checkTyped,
  createSession,
  eligibleFor,
  isSessionValid,
  makeOptions,
  packs,
  recordStat,
  weakKanji,
  type Target,
} from "./quiz";

// 1. Integritas data: 500 kanji unik pas (N5=100, N4=200, N4+=200)
assert.equal(kanjiData.length, 500);
assert.equal(packs.length, 10);
assert.equal(new Set(kanjiData.map((k) => k.id)).size, kanjiData.length, "id duplikat");
assert.equal(new Set(kanjiData.map((k) => k.kanji)).size, kanjiData.length, "kanji duplikat");
assert.equal(new Set(kanjiData.map((k) => k.arti.toLowerCase())).size, kanjiData.length, "arti identik/ambigu");
assert(DATA_VER.length > 0);
assert.equal(byId.get(220)!.kanji, "家");
assert.equal(byId.get(267)!.kanji, "気持ち");
assert.equal(byId.get(500)!.onyomi, "ム");
assert.equal(byId.get(500)!.kunyomi, "ゆめ");

const sora = byId.get(93)!; // 空 digabung dari id 93 (N5) + id 436 (N4+)
assert.equal(sora.kanji, "空");
assert(checkTyped(sora, "arti", "langit") && checkTyped(sora, "arti", "terbuka"));
assert(checkTyped(sora, "kunyomi", "aku") && checkTyped(sora, "kunyomi", "そら"));

for (const k of kanjiData) {
  assert(k.kanji.length >= 1 && /^[a-z, ]+$/.test(k.romaji) && k.arti, `baris rusak: ${k.id} ${k.kanji}`);
  assert(!k.onyomi || /^[\u30a1-\u30f6, ]+$/.test(k.onyomi), `onyomi bukan katakana: ${k.id} ${k.kanji}`);
  assert(!k.kunyomi || /^[\u3041-\u3096(), ]+$/.test(k.kunyomi), `kunyomi bukan hiragana: ${k.id} ${k.kanji}`);
  if (k.kanji.length === 1) assert(k.contohKata?.kata && k.contohKata.bacaan && k.contohKata.arti, `tanpa contoh: ${k.kanji}`);
}

// 2. checkTyped untuk semua 5 target
const nichi = byId.get(15)!;
assert(checkTyped(nichi, "bacaan", "Nichi"));
assert(checkTyped(nichi, "bacaan", "にち"));
assert(checkTyped(nichi, "onyomi", "ニチ") && checkTyped(nichi, "onyomi", "nichi"));
assert(!checkTyped(nichi, "onyomi", "hi"));
assert(checkTyped(nichi, "kunyomi", "ひ") && checkTyped(nichi, "kunyomi", "hi"));
assert(!checkTyped(nichi, "kunyomi", "nichi"));
assert(checkTyped(nichi, "arti", " Matahari "));
assert(!checkTyped(nichi, "arti", "bulan"));
assert(checkTyped(nichi, "kanji", "日"));
assert(checkTyped(byId.get(1)!, "bacaan", "ひとつ"));
assert(checkTyped(byId.get(13)!, "arti", "puluh ribu"));
assert(checkTyped(byId.get(207)!, "arti", "panas"));
assert(checkTyped(byId.get(259)!, "arti", "turun"));
assert(!checkTyped(byId.get(259)!, "arti", "hujan")); // tidak salah pecah '/' dalam kurung
assert.equal(byId.get(347)!.romaji, "shusseki");

// 3. makeOptions & filter target tanpa duplikat pengecoh
const targets: Target[] = ["arti", "bacaan", "onyomi", "kunyomi", "kanji"];
for (const t of targets) {
  const pool = eligibleFor(kanjiData, t);
  assert(pool.length >= 250, `pool ${t} terlalu kecil`);
  for (const sample of pool) {
    const opts = makeOptions(sample, t);
    assert.equal(opts.length, 4);
    assert.equal(new Set(opts).size, 4);
    assert(opts.includes(answerOf(sample, t)));
  }
}

// 4. Validasi sesi basi
const s = createSession(kanjiData, "pg", "arti", "x");
assert(isSessionValid(s));
assert(!isSessionValid({ ...s, ver: "stale" }));
assert(!isSessionValid({ ...s, questions: [{ id: nichi.id, options: ["a", "b", "c", "d"] }] }));

// 5. Pelacakan kanji lemah
let st = recordStat(undefined, nichi.id, false);
assert.equal(weakKanji(st).length, 1);
st = recordStat(st, nichi.id, true);
assert.equal(weakKanji(st).length, 0);

console.log("total kanji:", kanjiData.length, LEVELS.map((l) => `${l}=${kanjiData.filter((k) => k.level === l).length}`).join(" "));
console.log("ok");
