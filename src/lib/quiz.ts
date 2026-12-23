import { DATA_VER, kanjiData, type Kanji } from "@/data/kanjiData";

export type Target = "arti" | "hiragana";
export type Question = { id: number; options: string[] };
export type WrongRecord = { id: number; chosen: string | null };
export type WrongDetail = { kanji: string; chosen: string | null; correct: string };

export type Session = {
  ver: string;
  target: Target;
  label: string;
  startedAt: number;
  expiresAt: number;
  questions: Question[];
  index: number;
  correct: number;
  wrong: WrongRecord[];
  finished: boolean;
  timedOut: boolean;
  endReason?: "time" | "away";
  submitted?: boolean;
};

export const TIME_LIMIT_MS = 60 * 60 * 1000;
export const AWAY_LIMIT_MS = 15 * 1000;

export const TARGET_LABEL: Record<Target, string> = {
  arti: "Tebak Arti",
  hiragana: "Tebak Hiragana",
};

export const byId = new Map(kanjiData.map((k) => [k.id, k]));

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const answerOf = (k: Kanji, t: Target): string => (t === "arti" ? k.arti : k.hiragana);

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[.\-()/\s]/g, "");

const splitOutsideParens = (s: string) => s.split(/[,;/、](?![^()]*\))/);
const tokens = (s: string) => splitOutsideParens(s).map(norm).filter(Boolean);
const meaningTokens = (s: string) => [...new Set([...tokens(s), ...tokens(s.replace(/\([^)]*\)/g, ""))])];
const overlapTokens = (k: Kanji, t: Target) => (t === "arti" ? meaningTokens(k.arti) : tokens(k.hiragana));

export function makeOptions(k: Kanji, t: Target): string[] {
  const right = answerOf(k, t);
  const rt = new Set(overlapTokens(k, t));
  const others = [
    ...new Set(
      kanjiData
        .filter((x) => answerOf(x, t) !== right && !overlapTokens(x, t).some((tok) => rt.has(tok)))
        .map((x) => answerOf(x, t)),
    ),
  ];
  return shuffle([right, ...shuffle(others).slice(0, 3)]);
}

export function createSession(target: Target, now = Date.now()): Session {
  return {
    ver: DATA_VER,
    target,
    label: TARGET_LABEL[target],
    startedAt: now,
    expiresAt: now + TIME_LIMIT_MS,
    questions: shuffle(kanjiData).map((k) => ({ id: k.id, options: makeOptions(k, target) })),
    index: 0,
    correct: 0,
    wrong: [],
    finished: false,
    timedOut: false,
    submitted: false,
  };
}

export function answerQuestion(s: Session, choice: string): Session {
  if (s.finished || s.index >= s.questions.length) return s;
  const q = s.questions[s.index];
  const k = byId.get(q.id);
  if (!k) return s;
  const ok = choice === answerOf(k, s.target);
  const index = s.index + 1;
  return {
    ...s,
    index,
    correct: s.correct + (ok ? 1 : 0),
    wrong: ok ? s.wrong : [...s.wrong, { id: k.id, chosen: choice }],
    finished: index >= s.questions.length,
  };
}

export function timeoutSession(s: Session, reason: "time" | "away" = "time"): Session {
  if (s.finished) return s;
  const unanswered: WrongRecord[] = s.questions.slice(s.index).map((q) => ({ id: q.id, chosen: null }));
  return {
    ...s,
    index: s.questions.length,
    wrong: [...s.wrong, ...unanswered],
    finished: true,
    timedOut: true,
    endReason: reason,
  };
}

export function toWrongDetails(s: Session): WrongDetail[] {
  const out: WrongDetail[] = [];
  for (const w of s.wrong) {
    const k = byId.get(w.id);
    if (k) out.push({ kanji: k.kanji, chosen: w.chosen, correct: answerOf(k, s.target) });
  }
  return out;
}

export const calcScore = (correct: number, total: number): number => (total > 0 ? Math.round((correct / total) * 100) : 0);

export function formatRemaining(ms: number): string {
  const sec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function isSessionValid(s: Session): boolean {
  if (
    s.ver !== DATA_VER ||
    (s.target !== "arti" && s.target !== "hiragana") ||
    typeof s.expiresAt !== "number" ||
    !Array.isArray(s.questions) ||
    !s.questions.length ||
    !Array.isArray(s.wrong)
  )
    return false;
  return s.questions.every((q) => {
    const k = byId.get(q.id);
    return !!k && Array.isArray(q.options) && q.options.includes(answerOf(k, s.target));
  });
}
