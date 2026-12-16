"use client";
import { Volume2 } from "lucide-react";
import type { Kanji } from "@/data/kanjiData";
import { primaryReading, speakJa } from "@/lib/quiz";

export default function KanjiDetail({ k }: { k: Kanji }) {
  const rows = [
    ["Level", k.level],
    ["Arti", k.arti],
    ["Onyomi", k.onyomi || "–"],
    ["Kunyomi", k.kunyomi || "–"],
    ["Romaji", k.romaji],
  ];
  return (
    <div className="space-y-3 text-sm">
      <div className="flex items-start justify-between gap-2">
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          {rows.map(([label, val]) => (
            <div key={label} className="contents">
              <dt className="text-slate-500">{label}</dt>
              <dd className="font-medium">{val}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={() => speakJa(primaryReading(k))}
          aria-label="Dengar bacaan"
          className="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800"
        >
          <Volume2 className="size-4" />
        </button>
      </div>
      {k.contohKata && (
        <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-100 px-3 py-2 dark:bg-slate-800">
          <p>
            <span lang="ja" className="text-lg font-bold">{k.contohKata.kata}</span>{" "}
            <span lang="ja" className="text-slate-500">({k.contohKata.bacaan})</span> — {k.contohKata.arti}
          </p>
          <button
            type="button"
            onClick={() => speakJa(k.contohKata!.kata)}
            aria-label="Dengar contoh kata"
            className="shrink-0 rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 hover:text-indigo-600 dark:hover:bg-slate-700"
          >
            <Volume2 className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
