"use client";
import { BookA, Clock, Languages, Play } from "lucide-react";
import { kanjiData } from "@/data/kanjiData";
import { TARGET_LABEL, type Target } from "@/lib/quiz";

type Props = {
  name: string;
  onChangeName: () => void;
  onStart: (target: Target) => void;
};

const MODES: { target: Target; desc: string; Icon: typeof BookA }[] = [
  { target: "arti", desc: "Pilih arti bahasa Indonesia yang sesuai", Icon: BookA },
  { target: "hiragana", desc: "Pilih bacaan hiragana yang sesuai", Icon: Languages },
];

export default function ModeSelector({ name, onChangeName, onStart }: Props) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white p-4 text-sm shadow-sm dark:bg-slate-900">
        <div>
          <p className="font-semibold">Halo, {name}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="size-3.5" /> 1 paket ({kanjiData.length} soal acak) · waktu 60 menit · auto-submit saat habis atau keluar halaman &gt; 15 detik
          </p>
        </div>
        <button
          type="button"
          onClick={onChangeName}
          className="rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          Ganti nama
        </button>
      </div>

      <section className="space-y-3">
        <h2 className="font-semibold">Pilih mode kuis</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {MODES.map(({ target, desc, Icon }) => (
            <button
              key={target}
              type="button"
              onClick={() => onStart(target)}
              className="flex flex-col items-start gap-2 rounded-2xl border-2 border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-indigo-500 hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/30"
            >
              <div className="flex w-full items-center justify-between">
                <Icon className="size-6 text-indigo-600 dark:text-indigo-400" />
                <span className="flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <Play className="size-3.5" /> Mulai
                </span>
              </div>
              <span className="text-lg font-bold">{TARGET_LABEL[target]}</span>
              <span className="text-xs text-slate-500">{desc}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
