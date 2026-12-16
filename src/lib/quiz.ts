import { kanjiData, PACK_SIZE, type Kanji } from "@/data/kanjiData";

export type Mode = "pg" | "ketik";
export type Target = "arti" | "bacaan";
export type Question = { id: number; options: string[] };
export type Session = {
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
export type History = { answered: number; correct: number; bestStreak: number; sessions: number };

export const EMPTY_HISTORY: History = { answered: 0, correct: 0, bestStreak: 0, sessions: 0 };

export const byId = new Map(kanjiData.map((k) => [k.id, k]));

export const packs: Kanji[][] = Array.from({ length: Math.ceil(kanjiData.length / PACK_SIZE) }, (_, i) =>
  kanjiData.slice(i * PACK_SIZE, (i + 1) * PACK_SIZE),
);

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const answerOf = (k: Kanji, t: Target) => (t === "arti" ? k.arti : k.romaji);

export function makeOptions(k: Kanji, t: Target): string[] {
  const right = answerOf(k, t);
  const others = [...new Set(kanjiData.map((x) => answerOf(x, t)))].filter((v) => v !== right);
  return shuffle([right, ...shuffle(others).slice(0, 3)]);
}

export function createSession(list: Kanji[], mode: Mode, target: Target, label: string): Session {
  return {
    mode,
    target,
    label,
    questions: shuffle(list).map((k) => ({ id: k.id, options: mode === "pg" ? makeOptions(k, target) : [] })),
    index: 0,
    correct: 0,
    streak: 0,
    bestStreak: 0,
    wrong: [],
    answer: null,
  };
}

// Katakana → hiragana, buang spasi/titik/strip/kurung agar "ニチ", "にち", "ひと(つ)", "Puluh Ribu" cocok.
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[.\-()\s]/g, "");
const tokens = (s: string) => s.split(/[,;/、]/).map(norm).filter(Boolean);

export function checkTyped(k: Kanji, t: Target, input: string): boolean {
  const pool =
    t === "arti"
      ? [...tokens(k.arti), ...tokens(k.arti.replace(/\([^)]*\)/g, ""))]
      : [...tokens(k.romaji), ...tokens(k.onyomi), ...tokens(k.kunyomi)];
  return pool.includes(norm(input));
}
