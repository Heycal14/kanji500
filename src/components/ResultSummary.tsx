import { Clock, Home, RotateCcw, Trophy } from "lucide-react";
import { calcScore, toWrongDetails, type Session } from "@/lib/quiz";

type Props = {
  session: Session;
  submitting: boolean;
  submitError: string;
  onRetrySubmit: () => void;
  onRestart: () => void;
  onHome: () => void;
};

const btn = "flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold transition";

export default function ResultSummary({ session, submitting, submitError, onRetrySubmit, onRestart, onHome }: Props) {
  const total = session.questions.length;
  const nilai = calcScore(session.correct, total);
  const wrong = toWrongDetails(session);

  return (
    <div className="space-y-6 rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-900">
      <div className="text-center">
        {session.timedOut ? (
          <Clock className="mx-auto size-10 text-red-500" />
        ) : (
          <Trophy className="mx-auto size-10 text-amber-500" />
        )}
        <h2 className="mt-2 text-2xl font-bold">
          {session.endReason === "away"
            ? "Keluar halaman > 15 detik — Jawaban tersubmit"
            : session.timedOut
              ? "Waktu habis — Jawaban tersubmit"
              : `Sesi selesai — ${session.label}`}
        </h2>
        <p className="mt-2 text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">Nilai: {nilai}</p>
        <p className="mt-1 text-sm text-slate-500">
          Benar {session.correct} / {total} · Salah / tidak dijawab {wrong.length}
        </p>
      </div>

      {submitting && !session.submitted ? (
        <p className="text-center text-sm font-medium text-indigo-600 dark:text-indigo-400">
          Menyimpan hasil ke server…
        </p>
      ) : session.submitted ? (
        <p className="text-center text-sm font-medium text-green-600 dark:text-green-400">
          Hasil tersimpan di server.
        </p>
      ) : null}

      {submitError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200"
        >
          <span>Hasil belum terkirim ke server ({submitError}).</span>
          <button
            type="button"
            disabled={submitting}
            onClick={onRetrySubmit}
            className="rounded-lg bg-amber-600 px-3 py-1 text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-50"
          >
            {submitting ? "Mengirim…" : "Kirim ulang"}
          </button>
        </div>
      )}

      {wrong.length > 0 ? (
        <div>
          <h3 className="mb-2 font-semibold">Detail yang salah ({wrong.length})</h3>
          <ul className="max-h-96 space-y-2 overflow-y-auto pr-1">
            {wrong.map((w, i) => (
              <li
                key={`${w.kanji}-${i}`}
                className="flex items-start gap-3 rounded-xl bg-red-50 p-3 dark:bg-red-950/60"
              >
                <span lang="ja" className="shrink-0 text-3xl leading-none font-bold">
                  {w.kanji}
                </span>
                <div className="min-w-0 flex-1 text-sm">
                  <p className="text-red-700 dark:text-red-300">
                    Jawaban kamu:{" "}
                    <span lang={session.target === "hiragana" ? "ja" : undefined} className="font-medium">
                      {w.chosen ?? "(tidak dijawab)"}
                    </span>
                  </p>
                  <p className="text-green-700 dark:text-green-300">
                    Seharusnya:{" "}
                    <span lang={session.target === "hiragana" ? "ja" : undefined} className="font-semibold">
                      {w.correct}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-center font-semibold text-green-600">Sempurna! Semua jawaban benar.</p>
      )}

      <div className="grid gap-2 sm:grid-cols-2">
        <button type="button" onClick={onRestart} className={`${btn} bg-indigo-600 text-white hover:bg-indigo-700`}>
          <RotateCcw className="size-5" /> Mulai Ulang (Acak Baru)
        </button>
        <button
          type="button"
          onClick={onHome}
          className={`${btn} bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700`}
        >
          <Home className="size-5" /> Menu
        </button>
      </div>
    </div>
  );
}
