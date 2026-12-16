import { DATA_VER, kanjiData, PACK_SIZE, type Kanji } from "@/data/kanjiData";

export type Mode = "pg" | "ketik";
export type Target = "arti" | "bacaan" | "onyomi" | "kunyomi" | "kanji";
export type Question = { id: number; options: string[] };
export type Session = {
  ver?: string;
  mode: Mode;
  target: Target;
  label: string;
  questions: Question[];
  index: number;
  correct: number;
  streak: number;
  bestStreak: number;
  wrong: number[];
  answer: { correct: boolean; choice?: string } | null;
};
export type KanjiStat = { ok: number; ng: number; miss: number };
export type History = {
  answered: number;
  correct: number;
  bestStreak: number;
  sessions: number;
  stats?: Record<number, KanjiStat>;
};

export const EMPTY_HISTORY: History = { answered: 0, correct: 0, bestStreak: 0, sessions: 0, stats: {} };

export const byId = new Map(kanjiData.map((k) => [k.id, k]));

export const packsOf = (list: Kanji[]): Kanji[][] =>
  Array.from({ length: Math.ceil(list.length / PACK_SIZE) }, (_, i) => list.slice(i * PACK_SIZE, (i + 1) * PACK_SIZE));

export const packs: Kanji[][] = packsOf(kanjiData);

export function eligibleFor(list: Kanji[], t: Target): Kanji[] {
  if (t === "onyomi") return list.filter((k) => k.onyomi);
  if (t === "kunyomi") return list.filter((k) => k.kunyomi);
  return list;
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function answerOf(k: Kanji, t: Target): string {
  switch (t) {
    case "arti":
      return k.arti;
    case "bacaan":
      return k.romaji;
    case "onyomi":
      return k.onyomi;
    case "kunyomi":
      return k.kunyomi;
    case "kanji":
      return k.kanji;
  }
}

// Katakana → hiragana, buang spasi/titik/strip/kurung agar "ニチ", "にち", "ひと(つ)", "Puluh Ribu" cocok.
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[.\-()/\s]/g, "");

const splitOutsideParens = (s: string) => s.split(/[,;/、](?![^()]*\))/);
const tokens = (s: string) => splitOutsideParens(s).map(norm).filter(Boolean);
const meaningTokens = (s: string) => [...new Set([...tokens(s), ...tokens(s.replace(/\([^)]*\)/g, ""))])];

const overlapTokens = (k: Kanji, t: Target) => {
  if (t === "arti" || t === "kanji") return meaningTokens(k.arti);
  if (t === "onyomi") return tokens(k.onyomi);
  if (t === "kunyomi") return tokens(k.kunyomi);
  return tokens(k.romaji);
};

export function makeOptions(k: Kanji, t: Target): string[] {
  const right = answerOf(k, t);
  const rt = new Set(overlapTokens(k, t));
  const others = [
    ...new Set(
      eligibleFor(kanjiData, t)
        .filter((x) => answerOf(x, t) !== right && !overlapTokens(x, t).some((tok) => rt.has(tok)))
        .map((x) => answerOf(x, t)),
    ),
  ];
  return shuffle([right, ...shuffle(others).slice(0, 3)]);
}

export function createSession(list: Kanji[], mode: Mode, target: Target, label: string): Session {
  const pool = eligibleFor(list, target);
  return {
    ver: DATA_VER,
    mode,
    target,
    label,
    questions: shuffle(pool).map((k) => ({ id: k.id, options: mode === "pg" ? makeOptions(k, target) : [] })),
    index: 0,
    correct: 0,
    streak: 0,
    bestStreak: 0,
    wrong: [],
    answer: null,
  };
}

export function isSessionValid(s: Session): boolean {
  if (s.ver !== DATA_VER || !s.questions.length) return false;
  return s.questions.every((q) => {
    const k = byId.get(q.id);
    if (!k) return false;
    const right = answerOf(k, s.target);
    return !!right && (s.mode !== "pg" || q.options.includes(right));
  });
}

export function checkTyped(k: Kanji, t: Target, input: string): boolean {
  const pool =
    t === "arti"
      ? meaningTokens(k.arti)
      : t === "onyomi"
        ? [...tokens(k.onyomi), ...tokens(k.onyomiRomaji)]
        : t === "kunyomi"
          ? [...tokens(k.kunyomi), ...tokens(k.kunyomiRomaji)]
          : t === "kanji"
            ? [norm(k.kanji)]
            : [...tokens(k.romaji), ...tokens(k.onyomi), ...tokens(k.kunyomi)];
  return pool.includes(norm(input));
}

export function recordStat(
  stats: Record<number, KanjiStat> | undefined,
  id: number,
  correct: boolean,
): Record<number, KanjiStat> {
  const prev = stats?.[id] ?? { ok: 0, ng: 0, miss: 0 };
  return {
    ...stats,
    [id]: {
      ok: prev.ok + (correct ? 1 : 0),
      ng: prev.ng + (correct ? 0 : 1),
      miss: correct ? Math.max(0, prev.miss - 1) : prev.miss + 1,
    },
  };
}

export const weakKanji = (stats?: Record<number, KanjiStat>): Kanji[] =>
  kanjiData.filter((k) => (stats?.[k.id]?.miss ?? 0) > 0);

export const primaryReading = (k: Kanji) =>
  k.kanji.length > 1
    ? k.kanji
    : (k.kunyomi.split(",")[0] || k.onyomi.split(",")[0] || k.kanji).replace(/[()]/g, "").trim();

export function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  window.speechSynthesis.speak(u);
}
