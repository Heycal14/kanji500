"use client";
import { useEffect } from "react";
import type { Kanji } from "@/data/kanjiData";
import type { Target } from "@/lib/quiz";

type Props = {
  k: Kanji;
  target: Target;
  options: string[];
  onAnswer: (choice: string) => void;
};

const PROMPT: Record<Target, string> = {
  arti: "Pilih arti kanji ini",
  hiragana: "Pilih bacaan hiragana kanji ini",
};

export default function QuizCard({ k, target, options, onAnswer }: Props) {
  const len = k.kanji.length;
  const sizeClass =
    len <= 1
      ? "text-[9rem] sm:text-[12rem]"
      : len === 2
        ? "text-[5.5rem] sm:text-[8.5rem]"
        : len === 3
          ? "text-[3.5rem] sm:text-[5rem]"
          : "text-[2.5rem] sm:text-[3.75rem]";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const i = Number(e.key) - 1;
      if (i >= 0 && i < options.length) {
        e.preventDefault();
        onAnswer(options[i]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [options, onAnswer]);

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm sm:p-8 dark:bg-slate-900">
      <p className="text-xs text-slate-500">{PROMPT[target]}</p>

      <div
        lang="ja"
        className={`my-6 text-center leading-none font-bold whitespace-nowrap select-none ${sizeClass}`}
      >
        {k.kanji}
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o, i) => (
          <button
            key={o}
            type="button"
            onClick={() => onAnswer(o)}
            className="flex items-center gap-3 rounded-xl border-2 border-slate-200 p-3 text-left font-medium transition hover:border-indigo-400 active:scale-[0.99] dark:border-slate-700 dark:hover:border-indigo-500"
          >
            <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-400 dark:bg-slate-800">
              {i + 1}
            </span>
            <span lang={target === "hiragana" ? "ja" : undefined}>{o}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
