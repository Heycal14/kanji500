import { Home, RotateCcw, Trophy } from "lucide-react";
import { byId, type Session } from "@/lib/quiz";

type Props = { session: Session; onRetryWrong: () => void; onRestart: () => void; onHome: () => void };

const btn = "flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold transition";

export default function ResultSummary({ session, onRetryWrong, onRestart, onHome }: Props) {
  const total = session.questions.length;
  const acc = Math.round((session.correct / total) * 100);
  const wrong = session.wrong.map((id) => byId.get(id)!).filter(Boolean);

  return (
    <div className="space-y-6 rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-900">
      <div className="text-center">
        <Trophy className="mx-auto size-10 text-amber-500" />
        <h2 className="mt-2 text-2xl font-bold">Sesi selesai — {session.label}</h2>
        <p className="mt-1 text-slate-500">
          Skor {session.correct} / {total} · Akurasi {acc}% · Streak terbaik {session.bestStreak}
        </p>
      </div>

      {wrong.length > 0 ? (
        <div>
          <h3 className="mb-2 font-semibold">Kanji yang salah ({wrong.length})</h3>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {wrong.map((k) => (
              <li key={k.id} className="rounded-xl bg-red-50 p-3 dark:bg-red-950">
                <span lang="ja" className="text-3xl font-bold">{k.kanji}</span>
                <p className="text-sm">{k.arti}</p>
                <p className="text-xs text-slate-500">{k.romaji}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-center font-semibold text-green-600">Sempurna! Semua jawaban benar.</p>
      )}

      <div className="grid gap-2 sm:grid-cols-3">
        {wrong.length > 0 && (
          <button onClick={onRetryWrong} className={`${btn} bg-red-600 text-white hover:bg-red-700`}>
            <RotateCcw className="size-5" /> Ulangi yang Salah
          </button>
        )}
        <button onClick={onRestart} className={`${btn} bg-indigo-600 text-white hover:bg-indigo-700`}>
          <RotateCcw className="size-5" /> Ulangi Sesi
        </button>
        <button onClick={onHome} className={`${btn} bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700`}>
          <Home className="size-5" /> Menu
        </button>
      </div>
    </div>
  );
}
