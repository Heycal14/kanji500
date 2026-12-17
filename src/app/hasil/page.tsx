"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, LogOut, RefreshCw } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

type Row = { id: number; name: string; label: string; score: number; total: number; created_at: string };

const toBase64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const fmtTime = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", { dateStyle: "short", timeStyle: "short" }).format(new Date(iso));

export default function HasilPage() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [auth, setAuth] = useState("");
  const [rows, setRows] = useState<Row[] | null>(null);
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
      setRows(data.rows ?? []);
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
          <h1 className="text-xl font-bold">Hasil Kuis</h1>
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
            <div className="overflow-x-auto rounded-2xl bg-white shadow-sm dark:bg-slate-900">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Nama</th>
                    <th className="px-4 py-3">Sesi</th>
                    <th className="px-4 py-3">Skor</th>
                    <th className="px-4 py-3">Waktu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {rows.map((r) => (
                    <tr key={r.id}>
                      <td className="px-4 py-2.5 font-semibold">{r.name}</td>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{r.label}</td>
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        {r.score}/{r.total} ({Math.round((r.score / r.total) * 100)}%)
                      </td>
                      <td className="px-4 py-2.5 whitespace-nowrap text-xs text-slate-500">{fmtTime(r.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
