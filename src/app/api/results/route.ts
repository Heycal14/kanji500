import { neon } from "@neondatabase/serverless";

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

  const sql = neon(url);
  await sql`CREATE TABLE IF NOT EXISTS results (
    id SERIAL PRIMARY KEY, name TEXT NOT NULL, label TEXT NOT NULL,
    score INT NOT NULL, total INT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
  await sql`INSERT INTO results (name, label, score, total) VALUES (${name}, ${label}, ${score}, ${total})`;
  return Response.json({ ok: true });
}
