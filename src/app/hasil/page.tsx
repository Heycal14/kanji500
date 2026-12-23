"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, ChevronUp, Lock, LogOut, RefreshCw, Trophy } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

type WrongItem = { kanji: string; chosen: string | null; correct: string };
type Row = {
  id: number;
  name: string;
  label: string;
  score: number;
  total: number;
  wrong_items?: WrongItem[];
  created_at: string;
};

const toBase64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const fmtTime = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", { dateStyle: "short", timeStyle: "short" }).format(new Date(iso));
const nilaiOf = (r: Row) => (r.total > 0 ? Math.round((r.score / r.total) * 100) : 0);

export default function HasilPage() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [auth, setAuth] = useState("");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [openId, setOpenId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function load(header: string) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/results", { headers: { Authorization: header }, cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Gagal memuat data");
        if (res.status === 401) {
          setAuth("");
          setRows(null);
        }
        return;
      }
      setAuth(header);
      const list = (data.rows ?? []) as Row[];
      list.sort((a, b) => nilaiOf(b) - nilaiOf(a) || b.score - a.score);
      setRows(list);
    } catch {
      setError("Koneksi gagal");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-6">
      <header className="mb-6 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="size-4" /> Kuis
          </Link>
          <h1 className="text-xl font-bold">Hasil Kuis (Admin)</h1>
        </div>
        <ThemeToggle />
      </header>

      {rows === null ? (
        <form
          className="space-y-3 rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-900"
          onSubmit={(e) => {
            e.preventDefault();
            load(`Basic ${toBase64(`${user}:${pass}`)}`);
          }}
        >
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Lock className="size-5 text-indigo-600" /> Masuk Admin
          </h2>
          <input
            autoFocus
            required
            autoComplete="username"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            placeholder="Username"
            aria-label="Username"
            className="w-full rounded-xl border-2 border-slate-200 bg-transparent p-3 outline-none focus:border-indigo-500 dark:border-slate-700"
          />
          <input
            required
            type="password"
            autoComplete="current-password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Password"
            aria-label="Password"
            className="w-full rounded-xl border-2 border-slate-200 bg-transparent p-3 outline-none focus:border-indigo-500 dark:border-slate-700"
          />
          {error && (
            <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Memeriksa…" : "Masuk"}
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-2xl bg-white p-3 text-sm shadow-sm dark:bg-slate-900">
            <span className="font-semibold">{rows.length} hasil terbaru</span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={loading}
                onClick={() => load(auth)}
                className="flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 font-medium hover:bg-slate-200 disabled:opacity-50 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} /> Muat ulang
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuth("");
                  setPass("");
                  setRows(null);
                  setOpenId(null);
                }}
                className="flex items-center gap-1 rounded-lg px-3 py-1.5 font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
              >
                <LogOut className="size-4" /> Keluar
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700 dark:bg-red-950 dark:text-red-200">
              {error}
            </p>
          )}

          {rows.length === 0 ? (
            <p className="rounded-2xl bg-white p-6 text-center text-sm text-slate-500 dark:bg-slate-900">
              Belum ada data hasil kuis.
            </p>
          ) : (
            <>
              <section className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 shadow-sm dark:border-amber-900/60 dark:bg-amber-950/30">
                <h2 className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
                  <Trophy className="size-5 text-amber-500" />
                  Selamat kepada 5 Peserta Nilai Tertinggi!
                </h2>
                <ol className="mt-3 space-y-2">
                  {rows.slice(0, 5).map((r, i) => (
                    <li
                      key={r.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-white/90 px-3 py-2 text-sm dark:bg-slate-900/80"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                          {i + 1}
                        </span>
                        <span className="truncate font-semibold">{r.name}</span>
                      </span>
                      <span className="shrink-0 font-semibold text-indigo-600 dark:text-indigo-400">
                        Benar {r.score}/{r.total} · Nilai {nilaiOf(r)}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>

              <ul className="space-y-3">
                {rows.map((r, idx) => {
                  const nilai = nilaiOf(r);
                  const wrongs = Array.isArray(r.wrong_items) ? r.wrong_items : [];
                  const wrongCount = r.total - r.score;
                  const expanded = openId === r.id;

                  return (
                    <li key={r.id} className="overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-slate-900">
                      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                        <div className="min-w-0">
                          <p className="font-bold">
                            <span className="mr-1.5 text-xs font-semibold text-slate-400">#{idx + 1}</span>
                            {r.name}
                          </p>
                        <p className="text-xs text-slate-500">
                          {r.label} · {fmtTime(r.created_at)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">Nilai {nilai}</p>
                          <p className="text-xs text-slate-500">
                            Benar {r.score}/{r.total} · Salah {wrongCount}
                          </p>
                        </div>
                        {wrongCount === 0 ? (
                          <span className="rounded-lg bg-green-100 px-2.5 py-1.5 text-xs font-semibold text-green-700 dark:bg-green-950 dark:text-green-300">
                            Sempurna
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setOpenId(expanded ? null : r.id)}
                            aria-expanded={expanded}
                            className="flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
                          >
                            Detail salah ({wrongCount})
                            {expanded ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
                          </button>
                        )}
                      </div>
                    </div>

                    {expanded && (
                      <div className="border-t border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40">
                        {wrongs.length === 0 ? (
                          <p className="text-sm text-slate-500">
                            {wrongCount === 0
                              ? "Tidak ada kesalahan."
                              : "Detail salah belum tersimpan untuk sesi lama ini."}
                          </p>
                        ) : (
                          <ul className="max-h-80 space-y-2 overflow-y-auto pr-1">
                            {wrongs.map((w, i) => (
                              <li
                                key={`${r.id}-${w.kanji}-${i}`}
                                className="flex items-start gap-3 rounded-xl bg-white p-2.5 text-sm shadow-2xs dark:bg-slate-900"
                              >
                                <span lang="ja" className="shrink-0 text-2xl leading-none font-bold">
                                  {w.kanji}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <p className="text-red-600 dark:text-red-400">
                                    Dijawab: <span className="font-medium">{w.chosen ?? "(tidak dijawab)"}</span>
                                  </p>
                                  <p className="text-green-700 dark:text-green-400">
                                    Benar: <span className="font-semibold">{w.correct}</span>
                                  </p>
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            </>
          )}
        </div>
      )}
    </main>
  );
}
