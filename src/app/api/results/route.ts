import { createHash, timingSafeEqual } from "node:crypto";
import { neon } from "@neondatabase/serverless";

type WrongItem = { kanji: string; chosen: string | null; correct: string };

const sha256 = (s: string) => createHash("sha256").update(s).digest();

function isAuthorized(req: Request, user: string, pass: string): boolean {
  const h = req.headers.get("authorization");
  if (!h?.startsWith("Basic ")) return false;
  const decoded = Buffer.from(h.slice(6).trim(), "base64").toString("utf8");
  return timingSafeEqual(sha256(decoded), sha256(`${user}:${pass}`));
}

function parseWrong(raw: unknown, total: number): WrongItem[] | null {
  if (raw === undefined) return [];
  if (!Array.isArray(raw) || raw.length > Math.min(total, 1000)) return null;
  const out: WrongItem[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const { kanji, chosen, correct } = item as Record<string, unknown>;
    if (typeof kanji !== "string" || !kanji.trim() || typeof correct !== "string" || !correct.trim()) return null;
    if (chosen !== null && typeof chosen !== "string") return null;
    out.push({
      kanji: kanji.trim().slice(0, 30),
      chosen: chosen === null ? null : chosen.slice(0, 200),
      correct: correct.trim().slice(0, 200),
    });
  }
  return out;
}

async function openDb(url: string) {
  const sql = neon(url);
  await sql`CREATE TABLE IF NOT EXISTS results (
    id SERIAL PRIMARY KEY, name TEXT NOT NULL, label TEXT NOT NULL,
    score INT NOT NULL, total INT NOT NULL, wrong_items JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
  await sql`ALTER TABLE results ADD COLUMN IF NOT EXISTS wrong_items JSONB NOT NULL DEFAULT '[]'::jsonb`;
  return sql;
}

// ponytail: DDL idempoten tiap request; pindah ke migrasi jika skema berkembang. Tanpa auth: nama hanya label.
export async function POST(req: Request) {
  const url = process.env.DATABASE_URL;
  if (!url) return Response.json({ error: "DATABASE_URL belum diset" }, { status: 500 });

  const b = await req.json().catch(() => null);
  const name = typeof b?.name === "string" ? b.name.trim().slice(0, 50) : "";
  const label = typeof b?.label === "string" ? b.label.trim().slice(0, 100) : "";
  const { score, total } = b ?? {};
  if (!name || !Number.isInteger(score) || !Number.isInteger(total) || total < 1 || score < 0 || score > total)
    return Response.json({ error: "data tidak valid" }, { status: 400 });

  const wrong = parseWrong(b?.wrong, total);
  if (!wrong) return Response.json({ error: "detail salah tidak valid" }, { status: 400 });

  const sql = await openDb(url);
  await sql`INSERT INTO results (name, label, score, total, wrong_items)
    VALUES (${name}, ${label}, ${score}, ${total}, ${JSON.stringify(wrong)}::jsonb)`;
  return Response.json({ ok: true });
}

// ponytail: ambil 200 baris terbaru tanpa pagination/filter; tambah query param jika data > 200.
export async function GET(req: Request) {
  const { DATABASE_URL: url, ADMIN_USER: user, ADMIN_PASS: pass } = process.env;
  if (!user || !pass) return Response.json({ error: "ADMIN_USER / ADMIN_PASS belum diset" }, { status: 500 });
  if (!isAuthorized(req, user, pass))
    return Response.json({ error: "Username atau password salah" }, { status: 401 });
  if (!url) return Response.json({ error: "DATABASE_URL belum diset" }, { status: 500 });

  const sql = await openDb(url);
  const rows =
    await sql`SELECT id, name, label, score, total, wrong_items, created_at FROM results ORDER BY (score::float / total) DESC, score DESC, created_at ASC LIMIT 200`;
  return Response.json({ rows }, { headers: { "Cache-Control": "no-store" } });
}
