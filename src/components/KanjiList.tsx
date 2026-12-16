"use client";
import { useState } from "react";
import { Play, Search, Volume2 } from "lucide-react";
import { kanjiData, LEVELS, type Kanji, type Level } from "@/data/kanjiData";
import { primaryReading, speakJa, type KanjiStat } from "@/lib/quiz";

type Props = {
  stats?: Record<number, KanjiStat>;
  onQuiz: (list: Kanji[], label: string) => void;
};

const PAGE_SIZE = 60;

const pill = (on: boolean) =>
  `rounded-full px-3 py-1 text-sm font-medium transition ${
    on
      ? "bg-indigo-600 text-white"
      : "bg-slate-200/70 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
  }`;

export default function KanjiList({ stats, onQuiz }: Props) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Level | "all" | "weak">("all");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const weakCount = kanjiData.filter((k) => (stats?.[k.id]?.miss ?? 0) > 0).length;
  const q = query.trim().toLowerCase();

  const filtered = kanjiData.filter((k) => {
    if (filter === "weak" && !(stats?.[k.id]?.miss)) return false;
    if (filter !== "all" && filter !== "weak" && k.level !== filter) return false;
    if (!q) return true;
    return (
      k.kanji.includes(q) ||
      k.arti.toLowerCase().includes(q) ||
      k.romaji.toLowerCase().includes(q) ||
      k.onyomi.toLowerCase().includes(q) ||
      k.kunyomi.toLowerCase().includes(q) ||
      (k.contohKata?.kata.includes(q) ?? false) ||
      (k.contohKata?.arti.toLowerCase().includes(q) ?? false)
    );
  });

  const shown = filtered.slice(0, limit);
  const selectFilter = (next: Level | "all" | "weak") => {
    setFilter(next);
    setLimit(PAGE_SIZE);
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(PAGE_SIZE);
          }}
          placeholder="Cari kanji, arti, atau bacaan…"
          aria-label="Cari kanji"
          className="w-full rounded-xl border-2 border-slate-200 bg-white py-2.5 pr-4 pl-10 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button type="button" className={pill(filter === "all")} onClick={() => selectFilter("all")}>
            Semua ({kanjiData.length})
          </button>
          {LEVELS.map((l) => (
            <button key={l} type="button" className={pill(filter === l)} onClick={() => selectFilter(l)}>
              {l}
            </button>
          ))}
          {weakCount > 0 && (
            <button type="button" className={pill(filter === "weak")} onClick={() => selectFilter("weak")}>
              Lemah ({weakCount})
            </button>
          )}
        </div>

        {filtered.length > 0 && (
          <button
            type="button"
            onClick={() => onQuiz(filtered, q ? `Cari "${query.trim()}"` : filter === "all" ? "Acak Semua" : `Daftar ${filter}`)}
            className="flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Play className="size-3.5" /> Latih ({filtered.length})
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl bg-white p-6 text-center text-sm text-slate-500 dark:bg-slate-900">
          Tidak ada kanji yang cocok.
        </p>
      ) : (
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {shown.map((k) => {
            const miss = stats?.[k.id]?.miss ?? 0;
            return (
              <li key={k.id} className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900">
                <div className="flex items-start gap-3">
                  <span lang="ja" className="shrink-0 text-4xl leading-none font-bold">
                    {k.kanji}
                  </span>
                  <div className="min-w-0 flex-1 space-y-0.5 text-sm">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate font-semibold">{k.arti}</span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {[k.onyomi, k.kunyomi].filter(Boolean).join(" · ")}
                    </p>
                    <p className="text-xs text-slate-400">{k.romaji}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <div className="flex items-center gap-1">
                      {miss > 0 && (
                        <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-200">
                          Lemah
                        </span>
                      )}
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {k.level}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJa(primaryReading(k))}
                      aria-label={`Dengar ${k.kanji}`}
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800"
                    >
                      <Volume2 className="size-4" />
                    </button>
                  </div>
                </div>
                {k.contohKata && (
                  <p className="mt-2 truncate rounded-lg bg-slate-100 px-2.5 py-1 text-xs dark:bg-slate-800">
                    <span lang="ja" className="font-semibold">{k.contohKata.kata}</span>{" "}
                    <span lang="ja" className="text-slate-500">({k.contohKata.bacaan})</span> — {k.contohKata.arti}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {filtered.length > limit && (
        <button
          type="button"
          onClick={() => setLimit((n) => n + PAGE_SIZE)}
          className="w-full rounded-xl bg-slate-200/70 py-2.5 text-sm font-semibold hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
        >
          Tampilkan lebih banyak ({filtered.length - limit} tersisa)
        </button>
      )}
    </div>
  );
}
