"use client";
import { useState } from "react";

export default function NameGate({ onSubmit }: { onSubmit: (name: string) => void }) {
  const [v, setV] = useState("");
  return (
    <form
      className="space-y-3 rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-900"
      onSubmit={(e) => {
        e.preventDefault();
        if (v.trim()) onSubmit(v.trim());
      }}
    >
      <h2 className="text-lg font-bold">Masukkan nama</h2>
      <input
        autoFocus
        required
        maxLength={50}
        value={v}
        onChange={(e) => setV(e.target.value)}
        placeholder="Nama kamu…"
        aria-label="Nama"
        className="w-full rounded-xl border-2 border-slate-200 bg-transparent p-3 outline-none focus:border-indigo-500 dark:border-slate-700"
      />
      <button type="submit" className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700">
        Mulai
      </button>
    </form>
  );
}
