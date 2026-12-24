"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, ChevronUp, Download, Lock, LogOut, RefreshCw, Trophy } from "lucide-react";
import type { Row as ExcelRow } from "write-excel-file/browser";
import ThemeToggle from "@/components/ThemeToggle";

type WrongItem = { kanji: string; chosen: string | null; correct: string };
type Row = {
  id: number;
  name: string;
  label: string;
  score: number;
  total: number;
  created_at: string;
};
type ModeFilter = "all" | "arti" | "hiragana";

const MODE_OPTIONS: { value: ModeFilter; label: string }[] = [
  { value: "all", label: "Semua Mode" },
  { value: "arti", label: "Tebak Arti" },
  { value: "hiragana", label: "Tebak Hiragana" },
];

const toBase64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const fmtTime = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", { dateStyle: "short", timeStyle: "short" }).format(new Date(iso));
const nilaiOf = (r: Row) => (r.total > 0 ? Math.round((r.score / r.total) * 100) : 0);
const ratioOf = (r: Row) => (r.total > 0 ? r.score / r.total : 0);
const compareRows = (a: Row, b: Row) =>
  ratioOf(b) - ratioOf(a) || b.score - a.score || a.created_at.localeCompare(b.created_at);

const safeFileName = (s: string) => s.replace(/[\\/:*?"<>|]+/g, "_").trim() || "hasil";

async function downloadWrongExcel(row: Row, items: WrongItem[]) {
  const { default: writeXlsxFile } = await import("write-excel-file/browser");
  const rows: ExcelRow[] = [
    ["No", "Kanji", "Jawaban Salah", "Jawaban Benar"].map((value) => ({ value, fontWeight: "bold" as const })),
    ...items.map((w, i) => [
      { type: Number, value: i + 1 },
      { type: String, value: w.kanji },
      { type: String, value: w.chosen ?? "(tidak dijawab)" },
      { type: String, value: w.correct },
    ]),
  ];
  const fileName = `${safeFileName(row.name)} - ${safeFileName(row.label)} - Jawaban Salah.xlsx`;
  await writeXlsxFile(rows, {
    sheet: "Jawaban Salah",
    columns: [{ width: 6 }, { width: 12 }, { width: 32 }, { width: 32 }],
  }).toFile(fileName);
}

export default function HasilPage() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [auth, setAuth] = useState("");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [openId, setOpenId] = useState<number | null>(null);
  const [details, setDetails] = useState<Record<number, WrongItem[]>>({});
  const [loadingDetail, setLoadingDetail] = useState<number | null>(null);
  const [detailErrors, setDetailErrors] = useState<Record<number, string>>({});
  const [exportingId, setExportingId] = useState<number | null>(null);
  const [exportErrors, setExportErrors] = useState<Record<number, string>>({});
  const [modeFilter, setModeFilter] = useState<ModeFilter>("all");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function load(header: string, mode: ModeFilter = modeFilter) {
    setLoading(true);
    setError("");
    try {
      const query = mode === "all" ? "" : `?mode=${mode}`;
      const res = await fetch(`/api/results${query}`, { headers: { Authorization: header }, cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Gagal memuat data");
        if (res.status === 401) {
          setAuth("");
          setRows(null);
          setOpenId(null);
          setDetails({});
          setDetailErrors({});
          setExportErrors({});
          setPass("");
          setModeFilter("all");
        }
        return;
      }
      setAuth(header);
      setPass("");
      setModeFilter(mode);
      setOpenId(null);
      setDetails({});
      setDetailErrors({});
      setExportErrors({});
      const list = ((data.rows ?? []) as Row[]).sort(compareRows);
      setRows(list);
    } catch {
      setError("Koneksi gagal");
    } finally {
      setLoading(false);
    }
  }

  async function loadDetail(id: number, header: string) {
    setLoadingDetail(id);
    setDetailErrors((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
    try {
      const res = await fetch(`/api/results?detail=${id}`, { headers: { Authorization: header }, cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status === 401) {
          setAuth("");
          setRows(null);
          setOpenId(null);
          setDetails({});
          setDetailErrors({});
          setExportErrors({});
          setPass("");
          setModeFilter("all");
        }
        setDetailErrors((prev) => ({ ...prev, [id]: data.error ?? "Gagal memuat detail kesalahan" }));
        return;
      }
      const items = Array.isArray(data.wrong_items) ? (data.wrong_items as WrongItem[]) : [];
      setDetails((prev) => ({ ...prev, [id]: items }));
    } catch {
      setDetailErrors((prev) => ({ ...prev, [id]: "Koneksi gagal memuat detail kesalahan" }));
    } finally {
      setLoadingDetail((cur) => (cur === id ? null : cur));
    }
  }

  async function exportWrong(r: Row) {
    if (exportingId !== null) return;
    setExportingId(r.id);
    setExportErrors((prev) => {
      if (!(r.id in prev)) return prev;
      const next = { ...prev };
      delete next[r.id];
      return next;
    });
    try {
      let items = details[r.id];
      if (!items) {
        const res = await fetch(`/api/results?detail=${r.id}`, {
          headers: { Authorization: auth },
          cache: "no-store",
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          if (res.status === 401) {
            setAuth("");
            setRows(null);
            setOpenId(null);
            setDetails({});
            setDetailErrors({});
            setExportErrors({});
            setPass("");
            setModeFilter("all");
            return;
          }
          throw new Error(data.error ?? "Gagal memuat detail kesalahan");
        }
        const list = Array.isArray(data.wrong_items) ? (data.wrong_items as WrongItem[]) : [];
        items = list;
        setDetails((prev) => ({ ...prev, [r.id]: list }));
      }
      if (items.length === 0) {
        setExportErrors((prev) => ({
          ...prev,
          [r.id]: "Detail salah belum tersimpan untuk sesi lama ini.",
        }));
        return;
      }
      await downloadWrongExcel(r, items);
    } catch (err) {
      setExportErrors((prev) => ({
        ...prev,
        [r.id]:
          err instanceof Error && err.message && !/fetch/i.test(err.message)
            ? err.message
            : "Koneksi gagal mengekspor data",
      }));
    } finally {
      setExportingId((cur) => (cur === r.id ? null : cur));
    }
  }

  const top5: Row[] = [];
  if (rows) {
    const seen = new Set<string>();
    for (const r of rows) {
      const key = r.name.trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      top5.push(r);
      if (top5.length === 5) break;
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
            <span className="font-semibold">{rows.length} hasil (nilai tertinggi)</span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={loading}
                onClick={() => load(auth, modeFilter)}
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
                  setDetails({});
                  setDetailErrors({});
                  setExportErrors({});
                  setModeFilter("all");
                }}
                className="flex items-center gap-1 rounded-lg px-3 py-1.5 font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
              >
                <LogOut className="size-4" /> Keluar
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {MODE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={modeFilter === opt.value}
                disabled={loading}
                onClick={() => {
                  if (opt.value !== modeFilter) void load(auth, opt.value);
                }}
                className={`rounded-lg px-3 py-1.5 font-medium transition disabled:opacity-50 ${
                  modeFilter === opt.value
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700 dark:bg-red-950 dark:text-red-200">
              {error}
            </p>
          )}

          {rows.length === 0 ? (
            <p className="rounded-2xl bg-white p-6 text-center text-sm text-slate-500 dark:bg-slate-900">
              Belum ada data hasil kuis{modeFilter === "all" ? "" : " untuk mode ini"}.
            </p>
          ) : (
            <>
              <section className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 shadow-sm dark:border-amber-900/60 dark:bg-amber-950/30">
                <h2 className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
                  <Trophy className="size-5 text-amber-500" />
                  Selamat kepada 5 Peserta Nilai Tertinggi!
                </h2>
                <ol className="mt-3 space-y-2">
                  {top5.map((r, i) => (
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
                  const wrongCount = r.total - r.score;
                  const expanded = openId === r.id;
                  const wrongs = details[r.id];
                  const detailError = detailErrors[r.id];
                  const loadingThis = loadingDetail === r.id;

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
                        <div className="flex flex-wrap items-center justify-end gap-3">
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
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  if (expanded) {
                                    setOpenId(null);
                                    return;
                                  }
                                  setOpenId(r.id);
                                  if (!details[r.id] && loadingDetail !== r.id) void loadDetail(r.id, auth);
                                }}
                                aria-expanded={expanded}
                                className="flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
                              >
                                Detail salah ({wrongCount})
                                {expanded ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
                              </button>
                              <button
                                type="button"
                                disabled={exportingId !== null}
                                onClick={() => void exportWrong(r)}
                                title="Unduh jawaban salah dalam format Excel"
                                className="flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100 disabled:opacity-50 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
                              >
                                <Download className="size-3.5" />
                                {exportingId === r.id ? "Menyiapkan…" : "Export Excel"}
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      {exportErrors[r.id] && (
                        <p
                          role="alert"
                          className="border-t border-red-100 bg-red-50 px-4 py-2 text-xs font-medium text-red-700 dark:border-red-950 dark:bg-red-950/40 dark:text-red-300"
                        >
                          {exportErrors[r.id]}
                        </p>
                      )}

                      {expanded && (
                        <div className="border-t border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40">
                          {loadingThis ? (
                            <p className="text-sm text-slate-500">Memuat detail kesalahan…</p>
                          ) : detailError ? (
                            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-red-600 dark:text-red-400">
                              <span>{detailError}</span>
                              <button
                                type="button"
                                onClick={() => void loadDetail(r.id, auth)}
                                className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700"
                              >
                                Coba lagi
                              </button>
                            </div>
                          ) : !wrongs ? (
                            <p className="text-sm text-slate-500">Detail belum dimuat.</p>
                          ) : wrongs.length === 0 ? (
                            <p className="text-sm text-slate-500">Detail salah belum tersimpan untuk sesi lama ini.</p>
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
