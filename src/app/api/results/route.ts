import { createHash, timingSafeEqual } from "node:crypto";
import { neon } from "@neondatabase/serverless";

type WrongItem = { kanji: string; chosen: string | null; correct: string };

const MAX_TOTAL = 1000;
const FAIL_LIMIT = 10;
const FAIL_WINDOW_MS = 15 * 60 * 1000;

const sha256 = (s: string) => createHash("sha256").update(s).digest();

// Batas percobaan login per IP per instance (best-effort untuk serverless).
const failures = new Map<string, { count: number; resetAt: number }>();

function clientKey(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
}

function blockedFor(key: string): number {
  const f = failures.get(key);
  if (!f) return 0;
  if (Date.now() >= f.resetAt) {
    failures.delete(key);
    return 0;
  }
  return f.count >= FAIL_LIMIT ? Math.ceil((f.resetAt - Date.now()) / 1000) : 0;
}

function recordFailure(key: string) {
  const now = Date.now();
  const f = failures.get(key);
  if (!f || now >= f.resetAt) failures.set(key, { count: 1, resetAt: now + FAIL_WINDOW_MS });
  else f.count += 1;
}

function isAuthorized(req: Request, user: string, pass: string): boolean {
  const h = req.headers.get("authorization");
  if (!h?.startsWith("Basic ")) return false;
  const decoded = Buffer.from(h.slice(6).trim(), "base64").toString("utf8");
  return timingSafeEqual(sha256(decoded), sha256(`${user}:${pass}`));
}

function parseWrong(raw: unknown, maxWrong: number): WrongItem[] | null {
  if (!Array.isArray(raw) || raw.length !== maxWrong) return null;
  const out: WrongItem[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const { kanji, chosen, correct } = item as Record<string, unknown>;
    if (typeof kanji !== "string" || !kanji.trim() || typeof correct !== "string" || !correct.trim()) return null;
    if (chosen !== null && typeof chosen !== "string") return null;
    const cleanKanji = kanji.trim().slice(0, 30);
    if (seen.has(cleanKanji)) return null;
    seen.add(cleanKanji);
    out.push({
      kanji: cleanKanji,
      chosen: chosen === null ? null : chosen.slice(0, 200),
      correct: correct.trim().slice(0, 200),
    });
  }
  return out;
}

// DDL dijalankan sekali per URL database, bukan tiap request, agar tidak memicu lock contention.
let schemaInit: { url: string; promise: Promise<void> } | null = null;

function openDb(url: string) {
  const sql = neon(url);
  if (!schemaInit || schemaInit.url !== url) {
    const promise = (async () => {
      await sql`CREATE TABLE IF NOT EXISTS results (
        id SERIAL PRIMARY KEY, name TEXT NOT NULL, label TEXT NOT NULL,
        score INT NOT NULL, total INT NOT NULL, wrong_items JSONB NOT NULL DEFAULT '[]'::jsonb,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
      await sql`ALTER TABLE results ADD COLUMN IF NOT EXISTS wrong_items JSONB NOT NULL DEFAULT '[]'::jsonb`;
    })();
    schemaInit = { url, promise };
    promise.catch(() => {
      if (schemaInit?.promise === promise) schemaInit = null;
    });
  }
  return { sql, ready: schemaInit.promise };
}

// ponytail: DDL idempoten sekali per instance; pindah ke migrasi jika skema berkembang. Tanpa auth: nama hanya label.
export async function POST(req: Request) {
  const url = process.env.DATABASE_URL;
  if (!url) return Response.json({ error: "DATABASE_URL belum diset" }, { status: 500 });

  const b = await req.json().catch(() => null);
  const name = typeof b?.name === "string" ? b.name.trim().slice(0, 50) : "";
  const label = typeof b?.label === "string" ? b.label.trim().slice(0, 100) : "";
  const { score, total } = b ?? {};
  if (
    !name ||
    !label ||
    !Number.isInteger(score) ||
    !Number.isInteger(total) ||
    total < 1 ||
    total > MAX_TOTAL ||
    score < 0 ||
    score > total
  )
    return Response.json({ error: "data tidak valid" }, { status: 400 });

  const wrong = parseWrong(b?.wrong, total - score);
  if (!wrong) return Response.json({ error: "detail salah tidak valid" }, { status: 400 });

  try {
    const { sql, ready } = openDb(url);
    await ready;
    await sql`INSERT INTO results (name, label, score, total, wrong_items)
      VALUES (${name}, ${label}, ${score}, ${total}, ${JSON.stringify(wrong)}::jsonb)`;
    return Response.json({ ok: true });
  } catch (err) {
    console.error("POST /api/results gagal:", err);
    return Response.json({ error: "Gagal menyimpan hasil" }, { status: 500 });
  }
}

// ponytail: ambil 200 baris nilai tertinggi; detail salah diambil lazy per id agar response tidak melebihi batas payload.
export async function GET(req: Request) {
  const { DATABASE_URL: url, ADMIN_USER: user, ADMIN_PASS: pass } = process.env;
  if (!user || !pass) return Response.json({ error: "ADMIN_USER / ADMIN_PASS belum diset" }, { status: 500 });

  const key = clientKey(req);
  const retryAfter = blockedFor(key);
  if (retryAfter > 0) {
    return Response.json(
      { error: "Terlalu banyak percobaan. Coba lagi nanti." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }
  if (!isAuthorized(req, user, pass)) {
    recordFailure(key);
    return Response.json({ error: "Username atau password salah" }, { status: 401 });
  }
  failures.delete(key);

  const params = new URL(req.url).searchParams;
  const detailParam = params.get("detail");
  const mode = params.get("mode");
  if (mode !== null && mode !== "arti" && mode !== "hiragana") {
    return Response.json({ error: "mode tidak valid" }, { status: 400 });
  }
  let detailId: number | null = null;
  if (detailParam !== null) {
    if (!/^\d+$/.test(detailParam)) return Response.json({ error: "id tidak valid" }, { status: 400 });
    detailId = Number(detailParam);
    if (!Number.isSafeInteger(detailId) || detailId < 1) return Response.json({ error: "id tidak valid" }, { status: 400 });
  }

  if (!url) return Response.json({ error: "DATABASE_URL belum diset" }, { status: 500 });

  try {
    const { sql, ready } = openDb(url);
    await ready;

    if (detailId !== null) {
      const found = await sql`SELECT wrong_items FROM results WHERE id = ${detailId} LIMIT 1`;
      if (!found.length) return Response.json({ error: "Hasil tidak ditemukan" }, { status: 404 });
      return Response.json(
        { wrong_items: Array.isArray(found[0].wrong_items) ? found[0].wrong_items : [] },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    const rows =
      mode === "hiragana"
        ? await sql`SELECT id, name, label, score, total, created_at FROM results WHERE label LIKE 'Tebak Hiragana%' ORDER BY (score::float / total) DESC, score DESC, created_at ASC LIMIT 200`
        : mode === "arti"
          ? await sql`SELECT id, name, label, score, total, created_at FROM results WHERE label LIKE 'Tebak Arti%' ORDER BY (score::float / total) DESC, score DESC, created_at ASC LIMIT 200`
          : await sql`SELECT id, name, label, score, total, created_at FROM results ORDER BY (score::float / total) DESC, score DESC, created_at ASC LIMIT 200`;
    return Response.json({ rows }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("GET /api/results gagal:", err);
    return Response.json({ error: "Gagal memuat data" }, { status: 500 });
  }
}
