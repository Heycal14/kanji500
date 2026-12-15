import type { Kanji } from "@/data/kanjiData";

export default function KanjiDetail({ k }: { k: Kanji }) {
  const rows = [
    ["Arti", k.arti],
    ["Onyomi", k.onyomi || "–"],
    ["Kunyomi", k.kunyomi || "–"],
    ["Romaji", k.romaji],
  ];
  return (
    <div className="space-y-3 text-sm">
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        {rows.map(([label, val]) => (
          <div key={label} className="contents">
            <dt className="text-slate-500">{label}</dt>
            <dd className="font-medium">{val}</dd>
          </div>
        ))}
      </dl>
      <p className="rounded-lg bg-slate-100 px-3 py-2 dark:bg-slate-800">
        <span className="text-lg font-bold">{k.contohKata.kata}</span>{" "}
        <span className="text-slate-500">({k.contohKata.bacaan})</span> — {k.contohKata.arti}
      </p>
    </div>
  );
}
