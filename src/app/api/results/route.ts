import { createHash, timingSafeEqual } from "node:crypto";
import { neon } from "@neondatabase/serverless";

const sha256 = (s: string) => createHash("sha256").update(s).digest();

function isAuthorized(req: Request, user: string, pass: string): boolean {
  const h = req.headers.get("authorization");
  if (!h?.startsWith("Basic ")) return false;
  const decoded = Buffer.from(h.slice(6).trim(), "base64").toString("utf8");
  return timingSafeEqual(sha256(decoded), sha256(`${user}:${pass}`));
}

async function openDb(url: string) {
  const sql = neon(url);
  await sql`CREATE TABLE IF NOT EXISTS results (
    id SERIAL PRIMARY KEY, name TEXT NOT NULL, label TEXT NOT NULL,
    score INT NOT NULL, total INT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
  return sql;
}

// ponytail: CREATE TABLE IF NOT EXISTS tiap request; pindah ke migrasi jika skema berkembang. Tanpa auth: nama hanya label.
export async function POST(req: Request) {
  const url = process.env.DATABASE_URL;
  if (!url) return Response.json({ error: "DATABASE_URL belum diset" }, { status: 500 });

  const b = await req.json().catch(() => null);
  const name = typeof b?.name === "string" ? b.name.trim().slice(0, 50) : "";
  const label = typeof b?.label === "string" ? b.label.slice(0, 100) : "";
  const { score, total } = b ?? {};
  if (!name || !Number.isInteger(score) || !Number.isInteger(total) || total < 1 || score < 0 || score > total)
    return Response.json({ error: "data tidak valid" }, { status: 400 });

  const sql = await openDb(url);
  await sql`INSERT INTO results (name, label, score, total) VALUES (${name}, ${label}, ${score}, ${total})`;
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
  const rows = await sql`SELECT id, name, label, score, total, created_at FROM results ORDER BY created_at DESC LIMIT 200`;
  return Response.json({ rows }, { headers: { "Cache-Control": "no-store" } });
}
