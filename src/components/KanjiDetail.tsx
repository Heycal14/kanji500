import type { Kanji } from "@/data/kanjiData";

export default function KanjiDetail({ k }: { k: Kanji }) {
  const rows = [
    ["Arti", k.arti],
    ["Onyomi", k.onyomi || "–"],
    ["Kunyomi", k.kunyomi || "–"],
    ["Romaji", k.romaji],
  ];
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
      {rows.map(([label, val]) => (
        <div key={label} className="contents">
          <dt className="text-slate-500">{label}</dt>
          <dd className="font-medium">{val}</dd>
        </div>
      ))}
    </dl>
  );
}
