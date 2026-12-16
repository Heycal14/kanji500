"use client";
import { useState } from "react";
import { ArrowRight, Check, Eye, X } from "lucide-react";
import type { Kanji } from "@/data/kanjiData";
import { answerOf, checkTyped, type Mode, type Session, type Target } from "@/lib/quiz";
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

export default function QuizCard({ k, mode, target, options, answer, onAnswer, onNext }: Props) {
  const [typed, setTyped] = useState("");
  const [revealed, setRevealed] = useState(false);
  const right = answerOf(k, target);
  const prompt = target === "arti" ? "Apa arti kanji ini?" : "Bagaimana cara bacanya? (romaji/hiragana)";

  const optClass = (o: string) => {
    if (!answer) return "border-slate-200 hover:border-indigo-400 dark:border-slate-700";
    if (o === right) return "border-green-500 bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200";
    if (o === answer.choice) return "border-red-500 bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200";
    return "border-slate-200 opacity-50 dark:border-slate-700";
  };

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm sm:p-8 dark:bg-slate-900">
      <p className="text-center text-sm text-slate-500">{prompt}</p>
      <div
        lang="ja"
        className={`my-4 select-none text-center leading-none font-bold ${
          k.kanji.length > 1 ? "text-[6rem] sm:text-[9rem]" : "text-[9rem] sm:text-[12rem]"
        }`}
      >
        {k.kanji}
      </div>

      {mode === "pg" && (
        <div className="grid gap-2 sm:grid-cols-2">
          {options.map((o) => (
            <button
              key={o}
              disabled={!!answer}
              onClick={() => onAnswer(o === right, o)}
              className={`rounded-xl border-2 p-3 text-left font-medium ${optClass(o)}`}
            >
              {o}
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
          <KanjiDetail k={k} />
          <p className="text-center text-sm text-slate-500">Apakah tebakanmu benar?</p>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => onAnswer(true)} className={`${btn} bg-green-600 text-white hover:bg-green-700`}>
              <Check className="size-5" /> Benar
            </button>
            <button onClick={() => onAnswer(false)} className={`${btn} bg-red-600 text-white hover:bg-red-700`}>
              <X className="size-5" /> Salah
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
