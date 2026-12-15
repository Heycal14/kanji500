"use client";
import { Flame, X } from "lucide-react";
import type { Kanji } from "@/data/kanjiData";
import { byId, createSession, EMPTY_HISTORY, type History, type Mode, type Session, type Target } from "@/lib/quiz";
import { useHydrated, useStored } from "@/lib/useStored";
import ModeSelector from "./ModeSelector";
import ProgressBar from "./ProgressBar";
import QuizCard from "./QuizCard";
import ResultSummary from "./ResultSummary";

export default function QuizApp() {
  const hydrated = useHydrated();
  const [session, setSession] = useStored<Session | null>("kanji-session", null);
  const [history, setHistory] = useStored<History>("kanji-history", EMPTY_HISTORY);

  if (!hydrated) return null; // hindari kedipan menu sebelum sesi tersimpan terbaca

  const start = (list: Kanji[], mode: Mode, target: Target, label: string) =>
    setSession(createSession(list, mode, target, label));

  if (!session) return <ModeSelector history={history} onStart={start} />;

  const total = session.questions.length;
  const home = () => setSession(null);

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
  const k = byId.get(q.id);
  if (!k)
    return (
      <button onClick={home} className="underline">
        Data kanji berubah sejak sesi disimpan. Kembali ke menu.
      </button>
    );

  const answered = session.index + (session.answer ? 1 : 0);
  const acc = answered ? Math.round((session.correct / answered) * 100) : 0;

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
    });
  };

  const onNext = () => {
    const index = session.index + 1;
    setSession({ ...session, index, answer: null });
    if (index >= total) setHistory({ ...history, sessions: history.sessions + 1 });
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
          <button onClick={home} aria-label="Keluar ke menu" className="rounded-full p-1 hover:bg-slate-200 dark:hover:bg-slate-800">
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
