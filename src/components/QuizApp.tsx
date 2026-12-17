"use client";
import { useState } from "react";
import { BookOpen, Flame, GraduationCap, X } from "lucide-react";
import type { Kanji } from "@/data/kanjiData";
import {
  byId,
  createSession,
  EMPTY_HISTORY,
  isSessionValid,
  recordStat,
  type History,
  type Mode,
  type Session,
  type Target,
} from "@/lib/quiz";
import { useHydrated, useStored } from "@/lib/useStored";
import KanjiList from "./KanjiList";
import NameGate from "./NameGate";
import ModeSelector from "./ModeSelector";
import ProgressBar from "./ProgressBar";
import QuizCard from "./QuizCard";
import ResultSummary from "./ResultSummary";

export default function QuizApp() {
  const hydrated = useHydrated();
  const [tab, setTab] = useState<"kuis" | "daftar">("kuis");
  const [session, setSession] = useStored<Session | null>("kanji-session", null);
  const [history, setHistory] = useStored<History>("kanji-history", EMPTY_HISTORY);
  const [name, setName] = useStored<string>("kanji-name", "");

  if (!hydrated) return null; // hindari kedipan menu sebelum sesi tersimpan terbaca
  if (!name) return <NameGate onSubmit={setName} />;

  const start = (list: Kanji[], mode: Mode, target: Target, label: string) => {
    const next = createSession(list, mode, target, label);
    if (next.questions.length) setSession(next);
  };

  const resetHistory = () => {
    if (window.confirm("Reset semua riwayat dan daftar kanji lemah?")) setHistory(EMPTY_HISTORY);
  };

  if (!session) {
    return (
      <div className="space-y-5">
        <nav className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-200/70 p-1 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setTab("kuis")}
            className={`flex items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold transition ${
              tab === "kuis" ? "bg-white shadow-sm dark:bg-slate-800" : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <GraduationCap className="size-4" /> Kuis
          </button>
          <button
            type="button"
            onClick={() => setTab("daftar")}
            className={`flex items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold transition ${
              tab === "daftar" ? "bg-white shadow-sm dark:bg-slate-800" : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <BookOpen className="size-4" /> Daftar Kanji
          </button>
        </nav>

        {tab === "kuis" ? (
          <ModeSelector history={history} onStart={start} onResetHistory={resetHistory} />
        ) : (
          <KanjiList stats={history.stats} onQuiz={(list, label) => start(list, "pg", "arti", label)} />
        )}
      </div>
    );
  }

  const home = () => setSession(null);

  if (!isSessionValid(session)) {
    return (
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm dark:bg-slate-900">
        <p className="mb-3 text-sm text-slate-600 dark:text-slate-400">
          Data kanji berubah sejak sesi terakhir disimpan.
        </p>
        <button onClick={home} className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">
          Kembali ke menu
        </button>
      </div>
    );
  }

  const total = session.questions.length;

  if (session.index >= total) {
    const ids = (list: number[]) => list.map((id) => byId.get(id)!).filter(Boolean);
    return (
      <ResultSummary
        session={session}
        onRetryWrong={() => start(ids(session.wrong), session.mode, session.target, `${session.label} (ulang salah)`)}
        onRestart={() => start(ids(session.questions.map((q) => q.id)), session.mode, session.target, session.label)}
        onHome={home}
      />
    );
  }

  const q = session.questions[session.index];
  const k = byId.get(q.id)!;
  const answered = session.index + (session.answer ? 1 : 0);
  const acc = answered ? Math.round((session.correct / answered) * 100) : 0;

  const confirmExit = () => {
    if (answered === 0 || window.confirm("Keluar dari sesi? Progres sesi ini akan dihapus.")) home();
  };

  const onAnswer = (correct: boolean, choice?: string) => {
    const streak = correct ? session.streak + 1 : 0;
    const bestStreak = Math.max(session.bestStreak, streak);
    setSession({
      ...session,
      answer: { correct, choice },
      correct: session.correct + (correct ? 1 : 0),
      streak,
      bestStreak,
      wrong: correct ? session.wrong : [...session.wrong, k.id],
    });
    setHistory({
      ...history,
      answered: history.answered + 1,
      correct: history.correct + (correct ? 1 : 0),
      bestStreak: Math.max(history.bestStreak, bestStreak),
      stats: recordStat(history.stats, k.id, correct),
    });
  };

  const onNext = () => {
    const index = session.index + 1;
    setSession({ ...session, index, answer: null });
    if (index >= total) {
      setHistory({ ...history, sessions: history.sessions + 1 });
      // ponytail: tanpa retry/antrean offline; hasil hilang jika request gagal.
      fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, label: session.label, score: session.correct, total }),
      }).catch(() => {});
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold">
          Soal {session.index + 1} / {total}
        </span>
        <span className="flex items-center gap-3 text-slate-500">
          <span>Skor {session.correct}</span>
          <span>{acc}%</span>
          <span className="flex items-center gap-1 text-orange-500">
            <Flame className="size-4" /> {session.streak}
          </span>
          <button
            onClick={confirmExit}
            aria-label="Keluar ke menu"
            className="rounded-full p-1 hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            <X className="size-4" />
          </button>
        </span>
      </div>
      <ProgressBar value={answered} max={total} />
      <QuizCard
        key={session.index}
        k={k}
        mode={session.mode}
        target={session.target}
        options={q.options}
        answer={session.answer}
        onAnswer={onAnswer}
        onNext={onNext}
      />
    </div>
  );
}
