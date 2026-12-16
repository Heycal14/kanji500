"use client";
import { useState } from "react";
import { AlertCircle, Keyboard, ListChecks, Play, RotateCcw, Shuffle } from "lucide-react";
import { kanjiData, LEVELS, type Kanji, type Level } from "@/data/kanjiData";
import { eligibleFor, packsOf, weakKanji, type History, type Mode, type Target } from "@/lib/quiz";

type Props = {
  history: History;
  onStart: (list: Kanji[], mode: Mode, target: Target, label: string) => void;
  onResetHistory: () => void;
};

const opt = (on: boolean) =>
  `flex items-center gap-2 rounded-xl border-2 p-3 text-left transition ${
    on ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950" : "border-slate-200 hover:border-slate-300 dark:border-slate-800"
  }`;

const pill = (on: boolean) =>
  `rounded-full px-3 py-1 text-sm font-medium transition ${
    on
      ? "bg-indigo-600 text-white"
      : "bg-slate-200/70 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
  }`;

const TARGETS: [Target, string][] = [
  ["arti", "Arti (ID)"],
  ["bacaan", "Cara baca (Romaji)"],
  ["onyomi", "Onyomi (Katakana)"],
  ["kunyomi", "Kunyomi (Hiragana)"],
  ["kanji", "Tebak Kanji (Balik)"],
];

export default function ModeSelector({ history, onStart, onResetHistory }: Props) {
  const [mode, setMode] = useState<Mode>("pg");
  const [target, setTarget] = useState<Target>("arti");
  const [level, setLevel] = useState<Level | "all">("all");

  const acc = history.answered ? Math.round((history.correct / history.answered) * 100) : 0;
  const byLevel = level === "all" ? kanjiData : kanjiData.filter((k) => k.level === level);
  const pool = eligibleFor(byLevel, target);
  const visiblePacks = packsOf(pool);
  const weakAll = weakKanji(history.stats);
  const weakPool = eligibleFor(weakAll, target);
  const lvlTag = level === "all" ? "" : ` ${level}`;

  return (
    <div className="space-y-6">
      {history.answered > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-3 text-sm shadow-sm dark:bg-slate-900">
          <p>
            Riwayat: {history.sessions} sesi · {history.answered} soal · akurasi {acc}% · streak terbaik{" "}
            {history.bestStreak}
          </p>
          <button
            type="button"
            onClick={onResetHistory}
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
          >
            <RotateCcw className="size-3.5" /> Reset
          </button>
        </div>
      )}

      {weakPool.length > 0 && (
        <button
          onClick={() => onStart(weakPool, mode, target, "Kanji Lemah")}
          className="flex w-full items-center gap-2 rounded-xl border-2 border-amber-400 bg-amber-50 p-3 text-left font-semibold text-amber-900 transition hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-100"
        >
          <AlertCircle className="size-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <span className="flex-1">Latih Kanji Lemah ({weakPool.length} kanji)</span>
          <span lang="ja" className="text-lg">
            {weakPool
              .slice(0, 3)
              .map((k) => k.kanji)
              .join("")}
          </span>
        </button>
      )}

      <section>
        <h2 className="mb-2 font-semibold">1. Mode permainan</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          <button className={opt(mode === "pg")} onClick={() => setMode("pg")}>
            <ListChecks className="size-5 shrink-0" /> Pilihan Ganda
          </button>
          <button className={opt(mode === "ketik")} onClick={() => setMode("ketik")}>
            <Keyboard className="size-5 shrink-0" /> Ketik / Flashcard
          </button>
        </div>
      </section>

      <section>
        <h2 className="mb-2 font-semibold">2. Yang ditebak</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {TARGETS.map(([t, label]) => (
            <button key={t} className={opt(target === t)} onClick={() => setTarget(t)}>
              {label}
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">3. Pilih paket</h2>
          <div className="flex flex-wrap gap-1.5">
            <button type="button" className={pill(level === "all")} onClick={() => setLevel("all")}>
              Semua
            </button>
            {LEVELS.map((l) => (
              <button key={l} type="button" className={pill(level === l)} onClick={() => setLevel(l)}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {visiblePacks.map((p, i) => (
            <button key={i} className={opt(false)} onClick={() => onStart(p, mode, target, `Paket${lvlTag} ${i + 1}`)}>
              <Play className="size-4 shrink-0 text-indigo-500" />
              <span className="flex-1">
                Paket{lvlTag} {i + 1}
              </span>
              <span lang="ja" className="text-lg">
                {p
                  .slice(0, 3)
                  .map((k) => k.kanji)
                  .join("")}
                …
              </span>
              <span className="text-xs text-slate-500">{p.length}</span>
            </button>
          ))}
          <button
            className={`${opt(false)} sm:col-span-2`}
            disabled={pool.length === 0}
            onClick={() => onStart(pool, mode, target, `Acak${lvlTag || " Semua"}`)}
          >
            <Shuffle className="size-4 shrink-0 text-indigo-500" />
            <span className="flex-1">
              Acak{lvlTag || " Semua"} ({pool.length} Kanji)
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
