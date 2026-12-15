"use client";
import { useState } from "react";
import { Keyboard, ListChecks, Play, Shuffle } from "lucide-react";
import { kanjiData, type Kanji } from "@/data/kanjiData";
import { packs, type History, type Mode, type Target } from "@/lib/quiz";

type Props = {
  history: History;
  onStart: (list: Kanji[], mode: Mode, target: Target, label: string) => void;
};

const opt = (on: boolean) =>
  `flex items-center gap-2 rounded-xl border-2 p-3 text-left transition ${
    on ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950" : "border-slate-200 hover:border-slate-300 dark:border-slate-800"
  }`;

export default function ModeSelector({ history, onStart }: Props) {
  const [mode, setMode] = useState<Mode>("pg");
  const [target, setTarget] = useState<Target>("arti");
  const acc = history.answered ? Math.round((history.correct / history.answered) * 100) : 0;

  return (
    <div className="space-y-6">
      {history.answered > 0 && (
        <p className="rounded-xl bg-white p-3 text-sm shadow-sm dark:bg-slate-900">
          Riwayat: {history.sessions} sesi · {history.answered} soal · akurasi {acc}% · streak terbaik {history.bestStreak}
        </p>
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
        <div className="grid grid-cols-2 gap-2">
          <button className={opt(target === "arti")} onClick={() => setTarget("arti")}>
            Arti (Indonesia)
          </button>
          <button className={opt(target === "bacaan")} onClick={() => setTarget("bacaan")}>
            Cara baca (Romaji)
          </button>
        </div>
      </section>

      <section>
        <h2 className="mb-2 font-semibold">3. Pilih paket</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {packs.map((p, i) => (
            <button key={i} className={opt(false)} onClick={() => onStart(p, mode, target, `Paket ${i + 1}`)}>
              <Play className="size-4 shrink-0 text-indigo-500" />
              <span className="flex-1">Paket {i + 1}</span>
              <span className="text-lg">{p.slice(0, 3).map((k) => k.kanji).join("")}…</span>
              <span className="text-xs text-slate-500">{p.length}</span>
            </button>
          ))}
          <button
            className={`${opt(false)} sm:col-span-2`}
            onClick={() => onStart(kanjiData, mode, target, "Acak Semua")}
          >
            <Shuffle className="size-4 shrink-0 text-indigo-500" />
            <span className="flex-1">Acak Semua ({kanjiData.length} Kanji)</span>
          </button>
        </div>
      </section>
    </div>
  );
}
