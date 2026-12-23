"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Clock, X } from "lucide-react";
import {
  answerQuestion,
  byId,
  createSession,
  formatRemaining,
  AWAY_LIMIT_MS,
  isSessionValid,
  TIME_LIMIT_MS,
  timeoutSession,
  toWrongDetails,
  type Session,
  type Target,
} from "@/lib/quiz";
import { useHydrated, useStored } from "@/lib/useStored";
import ModeSelector from "./ModeSelector";
import NameGate from "./NameGate";
import ProgressBar from "./ProgressBar";
import QuizCard from "./QuizCard";
import ResultSummary from "./ResultSummary";

export default function QuizApp() {
  const hydrated = useHydrated();
  const [session, setSession] = useStored<Session | null>("kanji-session", null);
  const [name, setName] = useStored<string>("kanji-name", "");
  const [now, setNow] = useState(0);
  const [submitError, setSubmitError] = useState("");
  const submittingRef = useRef<number | null>(null);
  const sessionRef = useRef(session);
  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  const valid = !!session && isSessionValid(session);

  const submitResult = useCallback(
    async (s: Session) => {
      if (!name || s.submitted || submittingRef.current === s.startedAt) return;
      submittingRef.current = s.startedAt;
      try {
        const res = await fetch("/api/results", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            label: s.endReason === "away" ? `${s.label} (Keluar Halaman)` : s.timedOut ? `${s.label} (Waktu Habis)` : s.label,
            score: s.correct,
            total: s.questions.length,
            wrong: toWrongDetails(s),
          }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          setSubmitError(data.error ?? `HTTP ${res.status}`);
          return;
        }
        setSubmitError("");
        setSession({ ...s, submitted: true });
      } catch {
        setSubmitError("koneksi gagal");
      } finally {
        submittingRef.current = null;
      }
    },
    [name, setSession],
  );

  // Timer 60 menit; otomatis submit ketika waktu habis (termasuk setelah reload).
  const activeStart = hydrated && valid && session && !session.finished ? session.startedAt : null;
  useEffect(() => {
    if (activeStart === null) return;
    const tick = () => {
      const cur = sessionRef.current;
      if (!cur || cur.finished) return;
      const t = Date.now();
      setNow(t);
      if (t >= cur.expiresAt) setSession(timeoutSession(cur));
    };
    const init = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(init);
      window.clearInterval(id);
    };
  }, [activeStart, setSession]);

  // Anti-curang: keluar tab/jendela >= 15 detik -> auto submit. Waktu keluar disimpan agar reload/tutup tab tidak lolos.
  useEffect(() => {
    if (activeStart === null) return;
    const KEY = "kanji-left";
    let timer: number | undefined;
    const finish = () => {
      const cur = sessionRef.current;
      if (cur && !cur.finished) setSession(timeoutSession(cur, "away"));
    };
    const readLeft = () => {
      try {
        return Number(localStorage.getItem(KEY)) || 0;
      } catch {
        return 0;
      }
    };
    const check = () => {
      const away = document.hidden || !document.hasFocus();
      let left = readLeft();
      if (away) {
        if (!left) {
          left = Date.now();
          try {
            localStorage.setItem(KEY, String(left));
          } catch {}
        }
        if (Date.now() - left >= AWAY_LIMIT_MS) return finish();
        window.clearTimeout(timer);
        timer = window.setTimeout(finish, Math.max(0, AWAY_LIMIT_MS - (Date.now() - left)));
      } else {
        window.clearTimeout(timer);
        if (left && Date.now() - left >= AWAY_LIMIT_MS) return finish();
        try {
          localStorage.removeItem(KEY);
        } catch {}
      }
    };
    const init = window.setTimeout(check, 0);
    document.addEventListener("visibilitychange", check);
    window.addEventListener("blur", check);
    window.addEventListener("focus", check);
    return () => {
      window.clearTimeout(init);
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("blur", check);
      window.removeEventListener("focus", check);
      try {
        localStorage.removeItem(KEY);
      } catch {}
    };
  }, [activeStart, setSession]);

  // Kirim hasil sekali setelah sesi selesai (baik selesai menjawab maupun waktu habis).
  const finishedUnposted = hydrated && valid && session && session.finished && !session.submitted ? session.startedAt : null;
  useEffect(() => {
    if (finishedUnposted === null || !sessionRef.current) return;
    void submitResult(sessionRef.current);
  }, [finishedUnposted, submitResult]);

  if (!hydrated) return null;
  if (!name) return <NameGate onSubmit={setName} />;

  const start = (target: Target) => {
    setSubmitError("");
    const next = createSession(target);
    setNow(next.startedAt);
    setSession(next);
  };

  const home = () => {
    setSubmitError("");
    setSession(null);
  };

  if (!session) {
    return <ModeSelector name={name} onChangeName={() => setName("")} onStart={start} />;
  }

  if (!valid) {
    return (
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm dark:bg-slate-900">
        <p className="mb-3 text-sm text-slate-600 dark:text-slate-400">
          Format atau data kuis berubah sejak sesi terakhir disimpan.
        </p>
        <button type="button" onClick={home} className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">
          Kembali ke menu
        </button>
      </div>
    );
  }

  if (session.finished || session.index >= session.questions.length) {
    return (
      <ResultSummary
        session={session}
        submitError={submitError}
        onRetrySubmit={() => submitResult(session)}
        onRestart={() => start(session.target)}
        onHome={home}
      />
    );
  }

  const total = session.questions.length;
  const q = session.questions[session.index];
  const k = byId.get(q.id)!;
  const remainingMs = now ? Math.max(0, session.expiresAt - now) : Math.max(0, session.expiresAt - session.startedAt || TIME_LIMIT_MS);
  const lowTime = remainingMs <= 5 * 60 * 1000;

  const confirmExit = () => {
    if (session.index === 0 || window.confirm("Keluar dari kuis? Progres sesi ini akan dihapus.")) home();
  };

  const onAnswer = (choice: string) => {
    if (Date.now() >= session.expiresAt) {
      setSession(timeoutSession(session));
      return;
    }
    setSession(answerQuestion(session, choice));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold">
          {session.label} · Soal {session.index + 1} / {total}
        </span>
        <span className="flex items-center gap-3">
          <span
            className={`flex items-center gap-1 font-mono font-semibold ${
              lowTime ? "text-red-600 dark:text-red-400" : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <Clock className="size-4" /> {formatRemaining(remainingMs)}
          </span>
          <button
            type="button"
            onClick={confirmExit}
            aria-label="Keluar ke menu"
            className="rounded-full p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            <X className="size-4" />
          </button>
        </span>
      </div>
      <ProgressBar value={session.index} max={total} />
      <QuizCard key={session.index} k={k} target={session.target} options={q.options} onAnswer={onAnswer} />
    </div>
  );
}
