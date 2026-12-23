// Jalankan: npx tsx src/lib/quiz.check.ts
import assert from "node:assert/strict";
import { DATA_VER, kanjiData } from "@/data/kanjiData";
import {
  answerOf,
  answerQuestion,
  byId,
  calcScore,
  createSession,
  formatRemaining,
  isSessionValid,
  makeOptions,
  TIME_LIMIT_MS,
  timeoutSession,
  toWrongDetails,
  type Target,
} from "./quiz";

// 1. Integritas data: 600 kanji unik, semua punya arti unik & hiragana valid
assert.equal(kanjiData.length, 600);
assert.equal(new Set(kanjiData.map((k) => k.id)).size, kanjiData.length, "id duplikat");
assert.equal(new Set(kanjiData.map((k) => k.kanji)).size, kanjiData.length, "kanji duplikat");
assert.equal(new Set(kanjiData.map((k) => k.arti.toLowerCase())).size, kanjiData.length, "arti identik/ambigu");
assert(DATA_VER.length > 0);
assert.equal(byId.get(1)!.hiragana, "いち, ひとつ");
assert.equal(byId.get(686)!.kanji, "門");
assert.equal(byId.get(686)!.hiragana, "もん, かど");

for (const k of kanjiData) {
  assert(k.kanji.length >= 1 && k.arti, `baris rusak: ${k.id} ${k.kanji}`);
  assert(/^[\u3041-\u3096, ]+$/.test(k.hiragana), `hiragana tidak valid: ${k.id} ${k.kanji} -> ${k.hiragana}`);
}

// 2. makeOptions untuk kedua mode (arti & hiragana) tanpa pengecoh duplikat
const targets: Target[] = ["arti", "hiragana"];
for (const t of targets) {
  for (const sample of kanjiData) {
    const opts = makeOptions(sample, t);
    assert.equal(opts.length, 4);
    assert.equal(new Set(opts).size, 4);
    assert(opts.includes(answerOf(sample, t)));
  }
}

// 3. 1 paket acak 600 soal + batas waktu 60 menit
const t0 = 1_700_000_000_000;
const s1 = createSession("arti", t0);
const s2 = createSession("arti", t0);
assert.equal(s1.questions.length, 600);
assert.equal(s1.expiresAt - s1.startedAt, TIME_LIMIT_MS);
assert.equal(TIME_LIMIT_MS, 3_600_000);
assert(
  s1.questions.some((q, i) => q.id !== s2.questions[i].id),
  "urutan soal harus acak per sesi",
);
assert(isSessionValid(s1));
assert(!isSessionValid({ ...s1, ver: "stale" }));

// 4. Jawab soal langsung lanjut ke soal berikutnya & catat salah + pilihan
const q0 = s1.questions[0];
const k0 = byId.get(q0.id)!;
const right0 = answerOf(k0, "arti");
const wrong0 = q0.options.find((o) => o !== right0)!;

const afterRight = answerQuestion(s1, right0);
assert.equal(afterRight.index, 1);
assert.equal(afterRight.correct, 1);
assert.equal(afterRight.wrong.length, 0);
assert.equal(afterRight.finished, false);

const q1 = afterRight.questions[1];
const k1 = byId.get(q1.id)!;
const right1 = answerOf(k1, "arti");
const wrong1 = q1.options.find((o) => o !== right1)!;

const afterWrong = answerQuestion(afterRight, wrong1);
assert.equal(afterWrong.index, 2);
assert.equal(afterWrong.correct, 1);
assert.equal(afterWrong.wrong.length, 1);
assert.deepEqual(afterWrong.wrong[0], { id: k1.id, chosen: wrong1 });

// 5. Waktu habis otomatis submit & menandai sisa soal sebagai tidak dijawab
const timed = timeoutSession(afterWrong);
assert.equal(timed.finished, true);
assert.equal(timed.timedOut, true);
assert.equal(timed.endReason, "time");
assert.equal(timeoutSession(afterWrong, "away").endReason, "away");
assert.equal(timed.index, 600);
assert.equal(timed.wrong.length, 599); // 1 dijawab salah + 598 belum dijawab
const details = toWrongDetails(timed);
assert.equal(details.length, 599);
assert.deepEqual(details[0], { kanji: k1.kanji, chosen: wrong1, correct: right1 });
assert.equal(details[1].chosen, null);

// 6. Jawab sampai soal terakhir selesai tanpa timedOut
let small = { ...s1, questions: [q0] };
small = answerQuestion(small, wrong0);
assert.equal(small.finished, true);
assert.equal(small.timedOut, false);
assert.equal(small.correct, 0);
assert.equal(small.wrong.length, 1);

// 7. Helper nilai & format timer
assert.equal(calcScore(300, 600), 50);
assert.equal(calcScore(600, 600), 100);
assert.equal(formatRemaining(TIME_LIMIT_MS), "60:00");
assert.equal(formatRemaining(61_000), "01:01");
assert.equal(formatRemaining(0), "00:00");
assert.equal(formatRemaining(-500), "00:00");

console.log("total kanji:", kanjiData.length);
console.log("ok");
