"use client";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Eye, Volume2, X } from "lucide-react";
import type { Kanji } from "@/data/kanjiData";
import { answerOf, checkTyped, primaryReading, speakJa, type Mode, type Session, type Target } from "@/lib/quiz";
import KanjiDetail from "./KanjiDetail";

type Props = {
  k: Kanji;
  mode: Mode;
  target: Target;
  options: string[];
  answer: Session["answer"];
  onAnswer: (correct: boolean, choice?: string) => void;
  onNext: () => void;
};

const btn = "flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold transition";

const PROMPTS: Record<Target, Record<Mode, string>> = {
  arti: { pg: "Apa arti kanji ini?", ketik: "Apa arti kanji ini?" },
  bacaan: { pg: "Bagaimana cara bacanya?", ketik: "Ketik salah satu bacaannya (romaji/hiragana)" },
  onyomi: { pg: "Apa onyomi kanji ini?", ketik: "Ketik onyomi (katakana/hiragana/romaji)" },
  kunyomi: { pg: "Apa kunyomi kanji ini?", ketik: "Ketik kunyomi (hiragana/romaji)" },
  kanji: { pg: "Pilih kanji yang sesuai artinya", ketik: "Tebak atau ketik kanjinya" },
};

export default function QuizCard({ k, mode, target, options, answer, onAnswer, onNext }: Props) {
  const [typed, setTyped] = useState("");
  const [revealed, setRevealed] = useState(false);
  const right = answerOf(k, target);
  const isReverse = target === "kanji";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target;
      if (el instanceof HTMLElement && ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return;
      if (el instanceof HTMLButtonElement && (e.key === "Enter" || e.key === " ")) return;

      if (answer) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onNext();
        }
        return;
      }
      if (mode === "pg") {
        const i = Number(e.key) - 1;
        if (i >= 0 && i < options.length) {
          e.preventDefault();
          onAnswer(options[i] === right, options[i]);
        }
      } else if (!revealed && e.key === " ") {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed) {
        if (e.key === "1") {
          e.preventDefault();
          onAnswer(true);
        } else if (e.key === "2") {
          e.preventDefault();
          onAnswer(false);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answer, mode, options, revealed, right, onAnswer, onNext]);

  const optClass = (o: string) => {
    if (!answer) return "border-slate-200 hover:border-indigo-400 dark:border-slate-700";
    if (o === right) return "border-green-500 bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200";
    if (o === answer.choice) return "border-red-500 bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200";
    return "border-slate-200 opacity-50 dark:border-slate-700";
  };

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm sm:p-8 dark:bg-slate-900">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold dark:bg-slate-800">{k.level}</span>
        <span>{PROMPTS[target][mode]}</span>
        {target === "arti" ? (
          <button
            type="button"
            onClick={() => speakJa(primaryReading(k))}
            aria-label="Dengar bacaan"
            className="rounded-full p-1 hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800"
          >
            <Volume2 className="size-4" />
          </button>
        ) : (
          <span className="w-6" />
        )}
      </div>

      {isReverse ? (
        <div className="my-8 select-none text-center text-3xl font-bold sm:text-4xl">{k.arti}</div>
      ) : (
        <div
          lang="ja"
          className={`my-4 select-none text-center leading-none font-bold ${
            k.kanji.length > 1 ? "text-[6rem] sm:text-[9rem]" : "text-[9rem] sm:text-[12rem]"
          }`}
        >
          {k.kanji}
        </div>
      )}

      {mode === "pg" && (
        <div className="grid gap-2 sm:grid-cols-2">
          {options.map((o, i) => (
            <button
              key={o}
              disabled={!!answer}
              onClick={() => onAnswer(o === right, o)}
              className={`flex items-center gap-3 rounded-xl border-2 p-3 text-left font-medium ${optClass(o)}`}
            >
              <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-400 dark:bg-slate-800">
                {i + 1}
              </span>
              <span lang={isReverse || target === "onyomi" || target === "kunyomi" ? "ja" : undefined} className={isReverse ? "text-3xl font-bold" : ""}>
                {o}
              </span>
            </button>
          ))}
        </div>
      )}

      {mode === "ketik" && !answer && !revealed && (
        <form
          className="space-y-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (typed.trim()) onAnswer(checkTyped(k, target, typed), typed.trim());
          }}
        >
          <input
            autoFocus
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder="Ketik jawaban…"
            aria-label="Jawaban"
            className="w-full rounded-xl border-2 border-slate-200 bg-transparent p-3 outline-none focus:border-indigo-500 dark:border-slate-700"
          />
          <div className="grid grid-cols-2 gap-2">
            <button type="submit" className={`${btn} bg-indigo-600 text-white hover:bg-indigo-700`}>
              <Check className="size-5" /> Periksa
            </button>
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className={`${btn} bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700`}
            >
              <Eye className="size-5" /> Lihat Jawaban
            </button>
          </div>
        </form>
      )}

      {mode === "ketik" && !answer && revealed && (
        <div className="space-y-4">
          {isReverse && (
            <div lang="ja" className="text-center text-6xl font-bold">
              {k.kanji}
            </div>
          )}
          <KanjiDetail k={k} />
          <p className="text-center text-sm text-slate-500">Apakah tebakanmu benar?</p>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => onAnswer(true)} className={`${btn} bg-green-600 text-white hover:bg-green-700`}>
              <Check className="size-5" /> Benar (1)
            </button>
            <button onClick={() => onAnswer(false)} className={`${btn} bg-red-600 text-white hover:bg-red-700`}>
              <X className="size-5" /> Salah (2)
            </button>
          </div>
        </div>
      )}

      {answer && (
        <div className="mt-5 space-y-4">
          <div
            role="status"
            className={`flex items-center gap-2 rounded-xl p-3 font-semibold ${
              answer.correct
                ? "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200"
                : "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200"
            }`}
          >
            {answer.correct ? <Check className="size-5" /> : <X className="size-5" />}
            {answer.correct ? "Benar!" : `Salah. Jawaban: ${right}`}
          </div>
          <KanjiDetail k={k} />
          <button autoFocus onClick={onNext} className={`${btn} w-full bg-indigo-600 text-white hover:bg-indigo-700`}>
            Lanjut <ArrowRight className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
